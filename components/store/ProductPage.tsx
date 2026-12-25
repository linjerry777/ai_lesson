import Link from 'next/link'
import { Check, ChevronDown, ChevronRight } from 'lucide-react'
import BuyActions from './BuyActions'
import ProductCard from './ProductCard'
import { CART_ENABLED } from '@/lib/checkout'
import { getShopItem, relatedItems } from '@/lib/shop'
import { SHOP_CATEGORIES, toCartLine } from '@/lib/shop-item'

export interface ProductView {
  slug: string
  name: string
  priceLabel: string
  compare?: string | null
  /** What is in the box, one short line each. */
  inside: string[]
  /** What the buyer must already have. */
  need: string
  /** Three quick facts: length, sound, how hard. */
  facts?: { label: string; value: string }[]
  link?: string
  watch: { href: string; label: string }[]
  details: { title: string; body: React.ReactNode }[]
}

function More({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <details className="group border-b border-[var(--rule)]">
      <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between text-[17px] font-bold [&::-webkit-details-marker]:hidden">{title}<ChevronDown size={20} className="transition group-open:rotate-180" aria-hidden="true" /></summary>
      <div className="pb-6 text-[16px] leading-8">{children}</div>
    </details>
  )
}

export default function ProductPage({ view, media, how, resource }: { view: ProductView; media: React.ReactNode; how?: React.ReactNode; resource: { slug: string; title: string } | null }) {
  const item = getShopItem(view.slug)
  const line = item && toCartLine(item)
  const shelf = SHOP_CATEGORIES.find(entry => entry.key === item?.category)
  return (
    <main className="mx-auto max-w-[1360px] px-5 pb-32 pt-1 sm:px-8 lg:pb-24 lg:pt-4">
      <nav aria-label="目前位置" className="flex items-center gap-1 text-[14px] text-[var(--ink-2)]">
        <Link href="/shop" className="inline-flex min-h-11 items-center hover:underline">商店</Link>
        {shelf && <><ChevronRight size={14} aria-hidden="true" /><Link href={`/shop?c=${shelf.key}`} className="inline-flex min-h-11 items-center hover:underline">{shelf.label}</Link></>}
      </nav>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] lg:items-start lg:gap-14">
        <div className="min-w-0">{media}</div>
        <div className="min-w-0 lg:sticky lg:top-24">
          <h1 className="text-balance text-[clamp(30px,3.4vw,46px)] font-black leading-[1.2]">{view.name}</h1>
          <p className="mt-2 text-[28px] font-black leading-tight">{view.priceLabel}{view.compare && <s className="ml-3 text-[18px] font-normal text-[var(--ink-2)]">{view.compare}</s>}</p>
          {view.facts && <dl className="mt-5 grid grid-cols-3 divide-x divide-[var(--rule)] rounded-2xl border border-[var(--rule)] py-3 text-center">{view.facts.map(fact => <div key={fact.label} className="px-1"><dt className="text-[13px] text-[var(--ink-2)]">{fact.label}</dt><dd className="text-[16px] font-black">{fact.value}</dd></div>)}</dl>}
          <ul className="mt-5 space-y-2.5 text-[17px]">
            {view.inside.map(text => <li key={text} className="flex gap-2.5"><Check size={21} className="mt-1 shrink-0" aria-hidden="true" />{text}</li>)}
          </ul>
          <p className="mt-5 rounded-2xl bg-[var(--tile)] text-pretty px-4 py-3 text-[15px] leading-7">{view.need}</p>
          <div id="buy" className={`mt-6 scroll-mt-32 ${CART_ENABLED && line ? 'hidden lg:block' : ''}`}><BuyActions line={line} link={view.link} resource={resource} /></div>
          {view.watch.length > 0 && <p className="mt-4 flex flex-wrap gap-x-5 text-[15px]">{view.watch.map(entry => <a key={entry.href} href={entry.href} {...(entry.href.startsWith('/') ? {} : { target: '_blank', rel: 'noreferrer' })} className="inline-flex min-h-11 items-center underline underline-offset-4">{entry.label}</a>)}</p>}
          <div className="mt-4 border-t border-[var(--rule)]">
            <More title="付款後怎麼拿？">付完款馬上跳到領取頁，按「打開」就能用。頁面關掉了，到<Link href="/orders" className="underline">我買過的</Link>用付款 Email 找回。</More>
            <More title="可以退嗎？">數位商品打開後不退。打不開、檔案壞掉或重複扣款，我會補給你或全額退。<Link href="/refund" className="underline">看說明</Link></More>
            {view.details.map(entry => <More key={entry.title} title={entry.title}>{entry.body}</More>)}
          </div>
        </div>
      </div>
      {how}
      <section className="mt-16 lg:mt-20">
        <h2 className="text-[26px] font-black">也看看這些</h2>
        <ul className="mt-5 grid grid-cols-2 gap-x-3.5 gap-y-8 sm:gap-x-6 lg:grid-cols-4">{relatedItems(view.slug).map(other => <li key={other.slug}><ProductCard item={other} /></li>)}</ul>
      </section>
      {line && <div className="fixed inset-x-0 bottom-0 z-40 bg-white/95 px-5 py-3 shadow-[0_-1px_0_var(--rule)] backdrop-blur empty:hidden lg:hidden [&:not(:has(button))]:hidden"><BuyActions line={line} link={view.link} resource={resource} bar /></div>}
    </main>
  )
}
