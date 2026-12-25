'use client'

import Link from 'next/link'
import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'
import { cartTotal, removeFromCart, useCart, type CartLine } from '@/lib/cart'

export function CartRow({ line, onRemove }: { line: CartLine; onRemove?: () => void }) {
  return (
    <li className="flex items-center gap-4 py-3">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {line.image ? <img src={line.image} alt="" className="h-20 w-16 shrink-0 rounded-xl object-cover object-top" /> : <span className="h-20 w-16 shrink-0 rounded-xl bg-[var(--ink)]" />}
      <span className="min-w-0 flex-1"><b className="block text-[16px] leading-snug">{line.name}</b><span className="text-[14px] text-[var(--ink-2)]">{line.note}</span></span>
      <b className="shrink-0 text-[16px]">NT${line.price}</b>
      {onRemove && <button type="button" onClick={onRemove} aria-label={`拿掉 ${line.name}`} className="-mr-2 flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-[var(--ink-2)] hover:bg-[var(--tile)]"><X size={18} aria-hidden="true" /></button>}
    </li>
  )
}

export default function CartDrawer() {
  const dialog = useRef<HTMLDialogElement>(null)
  const lines = useCart()
  useEffect(() => {
    const open = () => { if (!dialog.current?.open) dialog.current?.showModal() }
    window.addEventListener('cart:open', open)
    return () => window.removeEventListener('cart:open', open)
  }, [])
  const close = () => dialog.current?.close()
  return (
    <dialog ref={dialog} aria-label="購物車" className="cart-panel bg-white p-0 text-[var(--ink)]" onClick={event => { if (event.target === dialog.current) close() }}>
      <div className="flex h-full flex-col px-5 pb-5 pt-3">
        <div className="flex items-center justify-between"><h2 className="text-[22px] font-black">購物車</h2><button type="button" onClick={close} aria-label="關閉購物車" className="-mr-2 flex h-11 w-11 items-center justify-center rounded-full hover:bg-[var(--tile)]"><X size={22} aria-hidden="true" /></button></div>
        {lines.length === 0 ? <p className="m-auto text-[17px] text-[var(--ink-2)]">還沒有東西</p> : (
          <>
            <ul className="mt-2 flex-1 divide-y divide-[var(--rule)] overflow-y-auto">{lines.map(line => <CartRow key={line.slug} line={line} onRemove={() => removeFromCart(line.slug)} />)}</ul>
            <div className="border-t border-[var(--rule)] pt-4">
              <p className="flex items-baseline justify-between"><span className="font-bold">合計</span><b className="text-[28px] font-black">NT${cartTotal(lines)}</b></p>
              <Link href="/checkout" onClick={close} className="mt-3 flex min-h-14 items-center justify-center rounded-full bg-[var(--buy)] text-[18px] font-black text-white hover:brightness-110">去結帳</Link>
              <button type="button" onClick={close} className="mt-1 min-h-11 w-full text-[15px] font-bold text-[var(--ink-2)]">再逛一下</button>
            </div>
          </>
        )}
      </div>
    </dialog>
  )
}
