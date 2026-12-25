import Link from 'next/link'
import ClipVideo from './ClipVideo'
import ShopBrowser from './ShopBrowser'
import { FIGHT_MUSIC } from '@/lib/music-loop'
import { getShopItems } from '@/lib/shop'
import { SHOP_CATEGORIES } from '@/lib/shop-item'
import { getPacks, packClip, packContents, packPrice } from '@/lib/video-packs'

/** The shop window: one big film, then the shelves. Used by the home page and /shop. */
export default function ShopFront({ children }: { children?: React.ReactNode }) {
  const packs = getPacks()
  const fight = packs.find(pack => pack.slug === 'anime-fight')
  const star = fight ?? packs[0]
  return (
    <main className="mx-auto min-h-[70svh] max-w-[1360px] px-5 pb-24 pt-4 sm:px-8 sm:pt-6">
      {star ? (
        <section aria-label={star.name} className="group relative mb-7 h-[460px] overflow-hidden rounded-[28px] bg-black text-white sm:mb-10 sm:h-[min(560px,62svh)] sm:min-h-[420px]">
          <ClipVideo clip={fight ? '/shop/clips/hero-fight' : packClip(star)} small={packClip(star)} label={`${star.name} 影片`} className="absolute inset-0 h-full w-full object-cover" control first music={fight ? FIGHT_MUSIC : undefined} />
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,.92),rgba(0,0,0,.62)_38%,transparent_72%)] sm:bg-[linear-gradient(to_right,rgba(0,0,0,.72),rgba(0,0,0,.2)_45%,transparent_65%)]" />
          <div className="absolute inset-x-0 bottom-0 p-6 sm:p-12">
            <h1 className="text-[clamp(36px,5.4vw,76px)] font-black leading-[1.1]"><span className="block">{fight ? '這場打戲' : '這支影片'}</span><span className="block">換你來做</span></h1>
            <p className="mt-2 text-[16px] font-medium sm:mt-3 sm:text-[19px]">{star.name}<span className="hidden sm:inline">・{packContents(star)}</span></p>
            <Link href={`/shop/${star.slug}`} className="mt-4 inline-flex min-h-12 items-center rounded-full bg-white px-7 text-[17px] font-black text-[var(--ink)] transition after:absolute after:inset-0 group-hover:bg-[var(--buy)] group-hover:text-white sm:mt-6">NT${packPrice(star)} 看看</Link>
          </div>
        </section>
      ) : <h1 className="mb-8 text-[clamp(32px,5vw,60px)] font-black">商店</h1>}
      <ShopBrowser items={getShopItems()} categories={SHOP_CATEGORIES} />
      {children}
    </main>
  )
}
