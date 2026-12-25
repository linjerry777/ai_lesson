import Link from 'next/link'
import ClipVideo from './ClipVideo'
import { QuickAdd } from './BuyActions'
import { toCartLine, type ShopItem } from '@/lib/shop-item'

/** Shelf card: the video itself, name, price, one tap to the cart. */
export default function ProductCard({ item, fresh = false }: { item: ShopItem; fresh?: boolean }) {
  return (
    <article className="group relative">
      <div className="relative aspect-[4/5] overflow-hidden rounded-[20px] bg-[var(--tile)]">
        <ClipVideo clip={item.clip} label={item.name} className="absolute inset-0 h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.03]" />
        {fresh && <span className="absolute left-3 top-3 rounded-full bg-white px-3 py-1 text-[13px] font-black">新</span>}
        <QuickAdd line={toCartLine(item)} />
      </div>
      <h3 className="mt-3 text-[16px] font-bold leading-snug sm:text-[17px]"><Link href={`/shop/${item.slug}`} className="after:absolute after:inset-0">{item.name}</Link></h3>
      <p className="text-[14px] text-[var(--ink-2)]">{item.note}</p>
      <p className="mt-0.5 text-[17px] font-black">NT${item.price}</p>
    </article>
  )
}
