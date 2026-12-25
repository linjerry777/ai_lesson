import type { Metadata } from 'next'
import CopyButton from '@/components/site/CopyButton'
import { BackLink, PageTitle } from '@/components/site/ui'
import { getPromptVideos } from '@/lib/content'
import { SITE } from '@/lib/site'

export const metadata: Metadata = { title: `影片裡的指令 | ${SITE.name}`, robots: { index: false, follow: true } }

/** Copy-and-paste prompts of the videos whose private messages link here (/v/x9 … /v/x19). */
export default function PromptsPage() {
  const videos = getPromptVideos()
  return (
    <main className="px-5 pb-28 pt-6 sm:px-8 sm:pt-10">
      <div className="mx-auto max-w-[760px]">
        <BackLink href="/free">全部免費教學</BackLink>
        <PageTitle>影片裡的指令</PageTitle>
        <p className="mt-3 text-[17px] text-[var(--ink-2)]">按複製，貼給 Claude 就能用。</p>
        <nav aria-label="選影片" className="mt-6 flex flex-col">
          {videos.map(video => <a key={video.code} href={`#${video.code}`} className="flex min-h-11 items-center border-b border-[var(--rule)] py-2 text-[16px] font-bold hover:underline">{video.title}</a>)}
        </nav>
        {videos.map(video => (
          <section key={video.code} id={video.code} className="mt-14 scroll-mt-10">
            <h2 className="text-[26px] font-black leading-snug">{video.title}</h2>
            <div className="mt-5 space-y-3">
              {video.prompts.map((prompt, index) => (
                <details key={prompt.title} open={index === 0} className="rounded-[22px] bg-[var(--tile)] px-5">
                  <summary className="flex min-h-14 cursor-pointer items-center py-3 text-[17px] font-black leading-snug">{prompt.title}</summary>
                  <p className="whitespace-pre-line break-words text-[15px] leading-7">{prompt.text}</p>
                  <div className="py-5"><CopyButton text={prompt.text} /></div>
                </details>
              ))}
            </div>
          </section>
        ))}
      </div>
    </main>
  )
}
