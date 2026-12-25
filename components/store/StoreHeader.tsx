'use client'

import Link from 'next/link'
import { Search, ShoppingBag, UserRound } from 'lucide-react'
import CartDrawer from './CartDrawer'
import { openCart, useCart } from '@/lib/cart'
import { CART_ENABLED } from '@/lib/checkout'

export default function StoreHeader() {
  const count = useCart().length
  return (
    <>
      <header className="sticky top-0 z-50 border-b border-[var(--rule)] bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-[1360px] flex-wrap items-center gap-x-6 px-5 sm:h-[72px] sm:flex-nowrap sm:px-8">
          <Link href="/" className="font-display flex h-14 items-center text-[26px] leading-none">JERRY<span className="text-[var(--buy)]">.</span>AI</Link>
          <form action="/shop" role="search" className="order-last mb-3 flex h-11 w-full items-center gap-2 rounded-full bg-[var(--tile)] px-4 focus-within:ring-2 focus-within:ring-[var(--ink)] sm:order-none sm:mx-auto sm:mb-0 sm:max-w-[520px]">
            <Search size={19} className="shrink-0 text-[var(--ink-2)]" aria-hidden="true" />
            <input type="search" name="q" placeholder="找商品，例如：貓" aria-label="找商品" className="h-full w-full min-w-0 bg-transparent text-[16px] outline-none placeholder:text-[var(--ink-2)]" />
          </form>
          <nav aria-label="商店選單" className="ml-auto flex shrink-0 items-center gap-1 whitespace-nowrap text-[15px] font-bold sm:ml-0">
            <Link href="/shop" className="hidden h-11 items-center rounded-full px-4 hover:bg-[var(--tile)] lg:flex">全部商品</Link>
            <Link href="/free" className="hidden h-11 items-center rounded-full px-4 hover:bg-[var(--tile)] lg:flex">免費教學</Link>
            <Link href="/orders" aria-label="我買過的" className="flex h-11 items-center gap-2 rounded-full px-3 hover:bg-[var(--tile)]"><UserRound size={22} aria-hidden="true" /><span className="hidden lg:inline">我買過的</span></Link>
            {CART_ENABLED && (
              <button type="button" onClick={openCart} aria-label={`購物車，${count} 件`} className="relative flex h-11 w-11 items-center justify-center rounded-full hover:bg-[var(--tile)]">
                <ShoppingBag size={23} aria-hidden="true" />
                {count > 0 && <span className="absolute right-0 top-0 flex h-5 min-w-5 items-center justify-center rounded-full bg-[var(--buy)] px-1 text-[12px] font-black text-white">{count}</span>}
              </button>
            )}
          </nav>
        </div>
      </header>
      {CART_ENABLED && <CartDrawer />}
    </>
  )
}
