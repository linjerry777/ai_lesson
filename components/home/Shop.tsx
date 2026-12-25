import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import ClipVideo from '@/components/store/ClipVideo'
import { getShopItems } from '@/lib/shop'
import { SHOP_CATEGORIES } from '@/lib/shop-item'

/** One moving card per shelf. Hidden while nothing is for sale. */
export default function Shop() {
  const items = getShopItems()
  const picks = SHOP_CATEGORIES.flatMap(shelf => items.find(item => item.category === shelf.key) ?? [])
  if (picks.length === 0) return null
  return (
    <section id="shop" className="scroll-mt-16 border-t-2 border-[var(--ink)] bg-white px-4 py-16 sm:px-8 lg:py-20" aria-labelledby="shop-title">
      <div className="mx-auto max-w-[1440px]">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 id="shop-title" className="text-[clamp(32px,4.4vw,64px)] font-black leading-[1.1]">影片你也能做</h2>
          <Link href="/shop" className="inline-flex min-h-12 items-center gap-2 bg-[var(--ink)] px-6 font-bold text-white transition hover:bg-[var(--red)]">逛商店 <ArrowRight size={18} aria-hidden="true" /></Link>
        </div>
        <ul className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">{picks.map(item => (
          <li key={item.slug} className="relative">
            <div className="relative aspect-[4/5] overflow-hidden border-2 border-[var(--ink)] bg-[var(--ink)]"><ClipVideo clip={item.clip} label={item.name} className="absolute inset-0 h-full w-full object-cover" /></div>
            <Link href={`/shop/${item.slug}`} className="mt-3 block text-[17px] font-black leading-snug after:absolute after:inset-0">{item.name}</Link>
            <p className="font-bold">NT${item.price}</p>
          </li>
        ))}</ul>
      </div>
    </section>
  )
}
