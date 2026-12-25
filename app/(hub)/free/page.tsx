import type { Metadata } from 'next'
import Link from 'next/link'
import { Lede, PageTitle } from '@/components/site/ui'
import { getPublishedResources } from '@/lib/content'
import { SITE } from '@/lib/site'

export const metadata: Metadata = {
  title: `免費教學 | ${SITE.name}`,
  description: '影片裡用到的 prompt 包、模板與檢查清單，留 Email 直接下載。',
  alternates: { canonical: '/free' },
}

export default function FreePage() {
  const resources = getPublishedResources()
  return (
    <main className="relative overflow-hidden px-4 pb-28 pt-8 sm:px-8 sm:pt-14">
      <div className="mx-auto max-w-[1200px]">
        <PageTitle>免費教學</PageTitle>
        <Lede>影片裡用到的完整資料都在這裡。要下載的留 Email 就能拿，之後有新版，用同一個 Email 再拿一次。</Lede>
        <div className="mt-14 grid gap-8 md:grid-cols-2">
          <Link href="/free/tools" className="group flex flex-col items-start rounded-[22px] bg-[var(--tile)] p-7">
            <h2 className="text-[24px] font-black leading-snug">做影片的工具怎麼裝</h2>
            <p className="mt-2 flex-1 text-[16px] leading-7 text-[var(--ink-2)]">Claude 電腦版、ffmpeg、Higgsfield。貼一段話，讓 Claude 幫你裝。</p>
            <span className="mt-6 inline-flex min-h-12 items-center rounded-full bg-[var(--ink)] px-6 text-[16px] font-black text-white transition group-hover:bg-[var(--buy)]">直接看，不用 Email</span>
          </Link>
          {resources.map(resource => (
            <Link key={resource.slug} href={`/free/${resource.slug}`} className="group flex flex-col items-start rounded-[22px] bg-[var(--tile)] p-7">
              <h2 className="text-[24px] font-black leading-snug">{resource.title}</h2>
              <p className="mt-2 flex-1 text-[16px] leading-7 text-[var(--ink-2)]">{resource.summary}</p>
              <span className="mt-6 inline-flex min-h-12 items-center rounded-full bg-[var(--ink)] px-6 text-[16px] font-black text-white transition group-hover:bg-[var(--buy)]">免費下載</span>
            </Link>
          ))}
        </div>
      </div>
    </main>
  )
}
