import Link from 'next/link'
import { SITE } from '@/lib/site'

export default function StoreFooter() {
  return (
    <footer className="border-t border-[var(--rule)] bg-white px-5 py-10 text-[15px] sm:px-8">
      <div className="mx-auto flex max-w-[1360px] flex-wrap items-center gap-x-6 gap-y-1">
        <span className="font-display mr-auto text-[22px]">JERRY.AI</span>
        {[['/free', '免費教學'], ['/orders', '我買過的'], ['/refund', '退款說明'], ['/terms', '使用條款'], ['/privacy', '隱私權']].map(([href, label]) => <Link key={href} href={href} className="inline-flex min-h-11 items-center hover:underline">{label}</Link>)}
        <a href={SITE.studioUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center hover:underline">接案合作</a>
        <a href={`mailto:${SITE.contactEmail}`} className="inline-flex min-h-11 items-center hover:underline">聯絡我</a>
      </div>
    </footer>
  )
}
