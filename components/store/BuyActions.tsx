'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { Plus } from 'lucide-react'
import LeadForm from '@/components/site/LeadForm'
import { addToCart, openCart, type CartLine } from '@/lib/cart'
import { CART_ENABLED, DIGITAL_CONSENT } from '@/lib/checkout'

const MAIN = 'flex min-h-14 w-full items-center justify-center rounded-full bg-[var(--buy)] px-6 text-[18px] font-black text-white transition hover:brightness-110 active:scale-[.98]'

export function QuickAdd({ line }: { line: CartLine }) {
  if (!CART_ENABLED) return null
  return <button type="button" onClick={() => { addToCart(line); openCart() }} aria-label={`把 ${line.name} 放進購物車`} className="absolute bottom-3 right-3 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white shadow-[0_2px_10px_rgba(0,0,0,.18)] transition hover:bg-[var(--ink)] hover:text-white active:scale-90"><Plus size={22} aria-hidden="true" /></button>
}

/** Cart flow when it is on; otherwise the product's own payment link, or an email form when it has none. */
export default function BuyActions({ line, link, resource, bar = false }: { line: CartLine | null; link?: string; resource: { slug: string; title: string } | null; bar?: boolean }) {
  const router = useRouter()
  const [agreed, setAgreed] = useState(false)
  if (CART_ENABLED && line) {
    return (
      <div className={bar ? 'flex gap-2' : 'grid gap-2.5'}>
        <button type="button" className={bar ? `${MAIN} order-2 !min-h-12` : MAIN} onClick={() => { addToCart(line); router.push('/checkout') }}>直接買</button>
        <button type="button" className={`flex w-full items-center justify-center rounded-full border-2 border-[var(--ink)] px-4 text-[17px] font-black transition hover:bg-[var(--ink)] hover:text-white active:scale-[.98] ${bar ? 'min-h-12' : 'min-h-14'}`} onClick={() => { addToCart(line); openCart() }}>放進購物車</button>
      </div>
    )
  }
  if (bar) return null
  if (link) {
    return (
      <div>
        <label className="mb-3 flex cursor-pointer gap-3 text-[15px] leading-6"><input type="checkbox" checked={agreed} onChange={event => setAgreed(event.target.checked)} className="mt-0.5 h-5 w-5 shrink-0 accent-[var(--ink)]" />{DIGITAL_CONSENT}</label>
        {agreed ? <a href={link} className={MAIN}>去付款</a> : <button type="button" disabled className={`${MAIN} cursor-not-allowed opacity-40`}>去付款</button>}
      </div>
    )
  }
  return <div className="rounded-2xl bg-[var(--tile)] p-4"><p className="mb-3 font-black">還沒開賣，留 Email 通知你</p>{resource && <LeadForm resource={resource.slug} title={resource.title} submitLabel="開賣通知我" />}</div>
}
