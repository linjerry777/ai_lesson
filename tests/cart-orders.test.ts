import { describe, expect, it } from 'vitest'
import type Stripe from 'stripe'
import { cartPacks, checkCartSession, sessionParams } from '@/lib/cart-orders'
import { openPackFile, safeParts, storageKey } from '@/lib/pack-files'
import { packPrice } from '@/lib/video-packs'

const session = (over: Partial<Stripe.Checkout.Session> = {}) => ({
  id: 'cs_test_a1B2c3D4e5F6', status: 'complete', payment_status: 'paid', amount_total: 24800, currency: 'twd', livemode: false, created: 1,
  customer_details: { email: 'buyer@example.com' }, metadata: { app_id: 'ai-lesson', order_kind: 'cart', slugs: 'cat-33,history-chibi' }, ...over,
}) as unknown as Stripe.Checkout.Session

describe('cart checkout', () => {
  it('takes only known packs, once each', () => {
    expect(cartPacks(['cat-33', 'cat-33'])?.map(pack => pack.slug)).toEqual(['cat-33'])
    for (const bad of [[], ['nope'], ['cat-33', 5], 'cat-33', null, Array(21).fill('cat-33')]) expect(cartPacks(bad)).toBeNull()
  })
  it('charges the server price in TWD', () => {
    const packs = cartPacks(['cat-33', 'history-chibi'])!
    const params = sessionParams(packs, 'http://localhost:3012')
    expect(params.line_items!.map(line => line.price_data!.unit_amount)).toEqual(packs.map(pack => packPrice(pack) * 100))
    expect(params.success_url).toBe('http://localhost:3012/thanks?session_id={CHECKOUT_SESSION_ID}')
    expect(params.metadata!.slugs).toBe('cat-33,history-chibi')
  })
  it('opens only paid cart sessions of this site', () => {
    const good = checkCartSession(session())
    expect(good.ok && good.order.packs.map(pack => pack.slug).sort()).toEqual(['cat-33', 'history-chibi'])
    expect(checkCartSession(session({ payment_status: 'unpaid' }))).toEqual({ ok: false, reason: 'unpaid' })
    expect(checkCartSession(session({ status: 'open' }))).toEqual({ ok: false, reason: 'unpaid' })
    expect(checkCartSession(session({ metadata: {} })).ok).toBe(false)
    expect(checkCartSession(session({ metadata: { app_id: 'other', order_kind: 'cart', slugs: 'cat-33' } })).ok).toBe(false)
  })
})

describe('pack files', () => {
  it('stays inside the pack', async () => {
    for (const bad of [['..', 'x.html'], ['cat-33', '../cat-07.zip'], ['cat-33', '..\\x.png'], ['cat-33', 'pack.json'], []]) {
      expect(safeParts(bad)).toBe(false)
      expect(await openPackFile(bad)).toBeNull()
    }
  })
  it('gives ASCII storage keys', () => {
    expect(storageKey(['cat-33', 'index.html'])).toBe('packs/cat-33/index.html')
    expect(storageKey(['history-chibi', '圖片', '01-船.png'])).toMatch(/^packs\/history-chibi\/x[0-9a-f]+\/x[0-9a-f]+\.png$/)
  })
})
