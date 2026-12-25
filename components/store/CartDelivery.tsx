'use client'

import Link from 'next/link'
import { useEffect } from 'react'
import { ArrowUpRight, Check, Download } from 'lucide-react'
import { removeFromCart } from '@/lib/cart'

export interface DeliveredItem { slug: string; name: string; note: string; image: string }

/** Right after paying: everything bought, ready to open. */
export default function CartDelivery({ sessionId, email, items }: { sessionId: string; email: string | null; items: DeliveredItem[] }) {
  useEffect(() => { items.forEach(item => removeFromCart(item.slug)) }, [items])
  const base = `/api/pack-file/${encodeURIComponent(sessionId)}`
  return (
    <main className="mx-auto min-h-[70svh] max-w-[760px] px-5 pb-24 pt-10 sm:pt-16">
      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#12805c] text-white"><Check size={30} strokeWidth={3} aria-hidden="true" /></span>
      <h1 className="mt-5 text-[clamp(32px,5vw,48px)] font-black leading-tight">買好了，直接打開</h1>
      <ul className="mt-7 space-y-4">
        {items.map(item => (
          <li key={item.slug} className="flex flex-wrap items-center gap-4 rounded-[22px] bg-[var(--tile)] p-4 sm:flex-nowrap">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={item.image} alt="" className="h-24 w-20 shrink-0 rounded-2xl object-cover object-top" />
            <span className="min-w-0 flex-1"><b className="block text-[19px] leading-snug">{item.name}</b><span className="text-[15px] text-[var(--ink-2)]">{item.note}</span></span>
            <span className="flex w-full gap-2 sm:w-auto">
              <a href={`${base}/${item.slug}/index.html`} target="_blank" rel="noreferrer" className="flex min-h-12 flex-1 items-center justify-center gap-1.5 rounded-full bg-[var(--ink)] px-6 text-[16px] font-black text-white"><ArrowUpRight size={18} aria-hidden="true" />打開</a>
              <a href={`${base}/${item.slug}.zip`} download aria-label={`下載 ${item.name}`} className="flex min-h-12 items-center justify-center gap-1.5 rounded-full border-2 border-[var(--ink)] px-5 text-[16px] font-black"><Download size={18} aria-hidden="true" />下載</a>
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-8 text-[16px] leading-8 text-[var(--ink-2)]">頁面關掉也沒關係，到 <Link href="/orders" className="font-bold text-[var(--ink)] underline">我買過的</Link> 用{email ? <> <b className="break-all text-[var(--ink)]">{email}</b> </> : '付款 Email '}找回。</p>
    </main>
  )
}
