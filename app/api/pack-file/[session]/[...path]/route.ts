import path from 'node:path'
import { NextResponse } from 'next/server'
import { verifyCart } from '@/lib/cart-orders'
import { PACK_TYPES, openPackFile } from '@/lib/pack-files'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

/** /api/pack-file/<session>/<slug>/index.html (and its pictures) or /<slug>.zip, only for packs in that paid order. */
export async function GET(_request: Request, { params }: { params: Promise<{ session: string; path: string[] }> }) {
  const { session, path: raw } = await params
  const parts = raw.map(part => { try { return decodeURIComponent(part) } catch { return '' } })
  const result = await verifyCart(session)
  if (!result.ok) return new NextResponse(null, { status: result.reason === 'unavailable' ? 503 : 404 })
  const slug = parts.length === 1 ? parts[0].replace(/\.zip$/, '') : parts[0]
  if (!result.order.packs.some(pack => pack.slug === slug)) return new NextResponse(null, { status: 404 })
  const file = await openPackFile(parts)
  if (!file) return new NextResponse(null, { status: 404 })
  if ('url' in file) return NextResponse.redirect(file.url, 303)
  return new NextResponse(file.body, { headers: { 'Content-Type': PACK_TYPES[path.extname(parts[parts.length - 1])], 'Cache-Control': 'private, no-store', 'X-Robots-Tag': 'noindex', 'Referrer-Policy': 'no-referrer' } })
}
