import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import ShopFront from '@/components/store/ShopFront'
import { getPublishedResources } from '@/lib/content'

/** The home page is the shop, plus one free thing for people who are not ready to buy. */
export default function Home() {
  const resource = getPublishedResources()[0]
  return (
    <ShopFront>
      {resource && (
        <Link href={`/free/${resource.slug}`} className="group mt-16 flex flex-wrap items-center justify-between gap-5 rounded-[28px] bg-[var(--tile)] p-7 sm:p-10 lg:mt-20">
          <span><span className="block text-[26px] font-black leading-tight lg:text-[32px]">先拿免費的試試</span><span className="mt-2 block text-[17px] text-[var(--ink-2)]">{resource.title}</span></span>
          <span className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[var(--ink)] px-7 text-[17px] font-black text-white transition group-hover:bg-[var(--buy)]">免費下載 <ArrowRight size={18} aria-hidden="true" /></span>
        </Link>
      )}
    </ShopFront>
  )
}
