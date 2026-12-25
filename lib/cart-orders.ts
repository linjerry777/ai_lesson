// Cart orders: the store's own Stripe Checkout, one session for everything in the cart.
//
// /api/cart-checkout creates the session with prices read on the server; Stripe sends the
// buyer back to /thanks?session_id=…, which re-reads the session before it opens anything.
// Older single products keep their Payment Links (lib/kit-orders.ts).
import Stripe from 'stripe'
import { MAX_ITEMS } from './checkout'
import { isSessionId } from './kit-orders'
import { PLATFORM_APP_ID } from './platform'
import { SITE } from './site'
import { getPack, packPrice, readPacks, type Pack } from './video-packs'

const KIND = 'cart'
type SessionParams = NonNullable<Parameters<Stripe['checkout']['sessions']['create']>[0]>

/** STRIPE_KIT_KEY needs "Checkout Sessions: write" to open the cart. Locally the sandbox key is enough. */
function cartStripe(): Stripe | null {
  const local = process.env.NODE_ENV !== 'production'
  const sandbox = process.env.STRIPE_SECRET_KEY?.trim()
  const key = local ? (sandbox?.startsWith('sk_test_') ? sandbox : undefined) : process.env.STRIPE_KIT_KEY?.trim()
  if (!key) return null
  const port = local ? process.env.STRIPE_MOCK_PORT : undefined
  return new Stripe(key, port ? { host: '127.0.0.1', port, protocol: 'http' } : {})
}

export interface CartOrder { sessionId: string; packs: Pack[]; email: string | null; amountTotal: number; currency: string; livemode: boolean; createdAt: number }
export type CartResult = { ok: true; order: CartOrder } | { ok: false; reason: 'invalid' | 'unpaid' | 'unavailable' }

/** What the buyer asked for, or null when anything is unknown or off the shelf. */
export function cartPacks(slugs: unknown): Pack[] | null {
  if (!Array.isArray(slugs) || slugs.length === 0 || slugs.length > MAX_ITEMS) return null
  const packs = [...new Set(slugs)].map(slug => (typeof slug === 'string' ? getPack(slug) : null))
  return packs.every(pack => pack !== null) ? packs : null
}

export function sessionParams(packs: Pack[], origin: string): SessionParams {
  const metadata = { app_id: PLATFORM_APP_ID, order_kind: KIND, slugs: packs.map(pack => pack.slug).join(','), digital_consent: 'yes' }
  return {
    mode: 'payment',
    locale: 'zh-TW',
    line_items: packs.map(pack => ({ quantity: 1, price_data: { currency: 'twd', unit_amount: packPrice(pack) * 100, product_data: { name: pack.name } } })),
    metadata,
    payment_intent_data: { metadata, description: `${SITE.name}。找回商品：${origin}/orders` },
    success_url: `${origin}/thanks?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${origin}/checkout`,
  }
}

export async function startCheckout(packs: Pack[], origin: string): Promise<string | null> {
  const stripe = cartStripe()
  if (!stripe) return null
  try {
    return (await stripe.checkout.sessions.create(sessionParams(packs, origin))).url
  } catch (error) {
    console.error('[cart-orders] checkout failed', error instanceof Stripe.errors.StripeError ? error.code ?? error.type : '')
    return null
  }
}

export const isCartSession = (metadata: Stripe.Metadata | null | undefined) => metadata?.app_id === PLATFORM_APP_ID && metadata.order_kind === KIND

export function checkCartSession(session: Stripe.Checkout.Session): CartResult {
  if (!isCartSession(session.metadata)) return { ok: false, reason: 'invalid' }
  if (session.status !== 'complete' || !['paid', 'no_payment_required'].includes(session.payment_status)) return { ok: false, reason: 'unpaid' }
  // A pack taken off the shelf later still belongs to the people who paid for it.
  const slugs = session.metadata!.slugs?.split(',') ?? []
  const packs = readPacks().filter(pack => slugs.includes(pack.slug))
  if (!packs.length) return { ok: false, reason: 'invalid' }
  return { ok: true, order: { sessionId: session.id, packs, email: session.customer_details?.email ?? null, amountTotal: session.amount_total ?? 0, currency: session.currency ?? 'twd', livemode: session.livemode, createdAt: session.created } }
}

// One pack page asks for a dozen pictures; remember a paid session briefly instead of asking Stripe each time.
const paid = new Map<string, { until: number; order: CartOrder }>()

export async function verifyCart(sessionId: string): Promise<CartResult> {
  if (!isSessionId(sessionId)) return { ok: false, reason: 'invalid' }
  const known = paid.get(sessionId)
  if (known && known.until > Date.now()) return { ok: true, order: known.order }
  const stripe = cartStripe()
  if (!stripe) return { ok: false, reason: 'unavailable' }
  try {
    const result = checkCartSession(await stripe.checkout.sessions.retrieve(sessionId))
    if (result.ok) {
      if (paid.size > 500) paid.clear()
      paid.set(sessionId, { until: Date.now() + 600_000, order: result.order })
    }
    return result
  } catch (error) {
    return { ok: false, reason: error instanceof Stripe.errors.StripeInvalidRequestError ? 'invalid' : 'unavailable' }
  }
}

/** Paid cart orders of a verified email, newest first; null when Stripe cannot be read. */
export async function cartOrdersForEmail(email: string): Promise<CartOrder[] | null> {
  const stripe = cartStripe()
  if (!stripe) return null
  try {
    const pages = await Promise.all([...new Set([email, email.toLowerCase()])].map(value => stripe.checkout.sessions.list({ customer_details: { email: value }, limit: 100 })))
    const sessions = new Map(pages.flatMap(page => page.data).map(session => [session.id, session]))
    return [...sessions.values()].sort((a, b) => b.created - a.created).map(checkCartSession).flatMap(result => (result.ok ? [result.order] : []))
  } catch { return null }
}
