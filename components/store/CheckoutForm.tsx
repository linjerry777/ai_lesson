'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { Loader2, Lock } from 'lucide-react'
import { CartRow } from './CartDrawer'
import { cartTotal, removeFromCart, useCart } from '@/lib/cart'
import { DIGITAL_CONSENT } from '@/lib/checkout'

/** Check the list, tick, go to Stripe. Email and card are typed on Stripe's page, never here. */
export default function CheckoutForm() {
  const lines = useCart()
  const total = cartTotal(lines)
  const [state, setState] = useState<{ busy: boolean; error?: string }>({ busy: false })
  // Coming back from Stripe with the browser's back button restores this page as it was left.
  useEffect(() => {
    const reset = () => setState({ busy: false })
    window.addEventListener('pageshow', reset)
    return () => window.removeEventListener('pageshow', reset)
  }, [])

  async function pay(event: React.FormEvent) {
    event.preventDefault()
    setState({ busy: true })
    try {
      const response = await fetch('/api/cart-checkout', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ slugs: lines.map(line => line.slug), consent: true }) })
      const data = await response.json().catch(() => ({}))
      if (response.ok && typeof data.url === 'string') return window.location.assign(data.url)
      setState({ busy: false, error: typeof data.error === 'string' ? data.error : '付款頁暫時打不開，請稍後再試' })
    } catch { setState({ busy: false, error: '網路連線失敗，請再試一次' }) }
  }

  if (lines.length === 0) {
    return <main className="mx-auto flex min-h-[60svh] max-w-xl flex-col items-center justify-center px-5 text-center"><h1 className="text-[32px] font-black">購物車是空的</h1><Link href="/shop" className="mt-6 inline-flex min-h-14 items-center rounded-full bg-[var(--ink)] px-8 text-[17px] font-black text-white">去逛逛</Link></main>
  }
  return (
    <main className="mx-auto max-w-[560px] px-5 pb-24 pt-6 lg:pt-12">
      <h1 className="text-[clamp(30px,4vw,44px)] font-black">結帳</h1>
      <form onSubmit={pay} className="mt-5 rounded-[24px] bg-[var(--tile)] p-5 sm:p-7">
        <ul className="divide-y divide-[#dcdce0]">{lines.map(line => <CartRow key={line.slug} line={line} onRemove={() => removeFromCart(line.slug)} />)}</ul>
        <p className="flex items-baseline justify-between border-t border-[#dcdce0] pt-4"><span className="font-bold">合計</span><b className="text-[32px] font-black">NT${total}</b></p>
        <label className="mt-4 flex cursor-pointer gap-3 text-[15px] leading-6"><input type="checkbox" required className="mt-0.5 h-5 w-5 shrink-0 accent-[var(--ink)]" />{DIGITAL_CONSENT}</label>
        <button disabled={state.busy} className="mt-5 flex min-h-14 w-full items-center justify-center gap-2 rounded-full bg-[var(--buy)] text-[18px] font-black text-white transition hover:brightness-110 active:scale-[.98] disabled:opacity-60">{state.busy ? <Loader2 size={18} className="motion-safe:animate-spin" aria-hidden="true" /> : <Lock size={18} aria-hidden="true" />}{state.busy ? '開啟付款頁…' : `付 NT$${total}`}</button>
        {state.error && <p role="alert" className="mt-3 text-center text-[15px] font-bold text-[var(--buy)]">{state.error}</p>}
        <p className="mt-3 text-center text-[14px] text-[var(--ink-2)]">刷卡，由 Stripe 安全處理</p>
      </form>
    </main>
  )
}
