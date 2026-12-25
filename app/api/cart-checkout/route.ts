import { NextResponse, type NextRequest } from 'next/server'
import { cartPacks, startCheckout } from '@/lib/cart-orders'
import { CART_ENABLED } from '@/lib/checkout'
import { SITE_URL } from '@/lib/site'

export const runtime = 'nodejs'

/** POST { slugs, consent } → { url } of the Stripe payment page. Prices always come from the server. */
export async function POST(request: NextRequest) {
  if (!CART_ENABLED) return NextResponse.json({ error: '還沒開賣' }, { status: 404 })
  const body = await request.json().catch(() => null) as { slugs?: unknown; consent?: unknown } | null
  if (body?.consent !== true) return NextResponse.json({ error: '請先勾選同意' }, { status: 400 })
  const packs = cartPacks(body.slugs)
  if (!packs) return NextResponse.json({ error: '有商品下架了，請重新整理購物車' }, { status: 400 })
  const url = await startCheckout(packs, process.env.NODE_ENV === 'production' ? SITE_URL : request.nextUrl.origin)
  return url ? NextResponse.json({ url }) : NextResponse.json({ error: '付款頁暫時打不開，請稍後再試' }, { status: 503 })
}
