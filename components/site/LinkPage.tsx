import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import ClipVideo from '@/components/store/ClipVideo'
import { getPublishedResources } from '@/lib/content'
import { HOME_THEME, LINK_CHANNELS, type LinkChannel } from '@/lib/link-channels'
import type { ShopItem } from '@/lib/shop-item'
import { HIGGSFIELD_URL, SITE } from '@/lib/site'
import { channelVideos, type LatestVideo } from '@/lib/youtube'

const BUTTON = 'flex min-h-14 items-center justify-between gap-3 rounded-full bg-[var(--btn)] px-6 py-3 text-[17px] font-black text-[var(--btn-ink)] transition active:scale-[.98] motion-safe:hover:-translate-y-0.5'
const H2 = 'mt-12 text-[22px] font-black'
const cover = (id: string) => `https://i.ytimg.com/vi/${id}/oardefault.jpg`
/** "Title｜show name #Shorts" reads better without the tail. */
const short = (title: string) => title.replace(/#\S+/g, '').split('｜')[0].trim()

/** Link-in-bio page. Each channel gets its own colour, film and newest uploads; without a channel it shows one film from each. */
export default async function LinkPage({ channel, items }: { channel?: LinkChannel; items: ShopItem[] }) {
  const resource = getPublishedResources()[0]
  const en = channel?.english
  const theme = channel?.theme ?? HOME_THEME
  const videos: (LatestVideo & { from?: string })[] = channel
    ? await channelVideos(channel.youtubeId, 6, channel.since)
    : (await Promise.all(LINK_CHANNELS.map(async c => (await channelVideos(c.youtubeId, 1, c.since)).map(video => ({ ...video, from: c.name }))))).flat()
  const goods = channel
    ? channel.shelves.flatMap(shelf => items.filter(item => item.category === shelf)).slice(0, 4)
    : ['anime', 'cat', 'history', 'avatar'].flatMap(shelf => items.find(item => item.category === shelf) ?? [])
  const clip = channel ? channel.clip : '/shop/clips/anime-fight'
  const vars = { background: theme.bg, color: theme.ink, '--btn': theme.button, '--btn-ink': theme.buttonInk } as React.CSSProperties

  return (
    <main lang={en ? 'en' : undefined} style={vars} className="pb-20">
      <div className="mx-auto max-w-[480px]">
        <header className="relative aspect-[4/5] overflow-hidden">
          {clip
            ? <ClipVideo clip={clip} label={channel?.name ?? SITE.name} first control className="absolute inset-0 h-full w-full object-cover" />
            // eslint-disable-next-line @next/next/no-img-element
            : videos[0] && <img src={cover(videos[0].id)} alt="" className="absolute inset-0 h-full w-full object-cover object-top" />}
          <div className="absolute inset-x-0 bottom-0 h-3/5" style={{ background: `linear-gradient(to top, ${theme.bg} ${clip ? 12 : 48}%, transparent)` }} aria-hidden="true" />
          <div className="absolute inset-x-0 bottom-0 flex items-end gap-4 px-5 pb-1">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {channel?.avatar && <img src={channel.avatar} alt="" width={72} height={72} className="h-[72px] w-[72px] shrink-0 rounded-full" />}
            <div className="min-w-0">
              <h1 className={channel ? 'text-[28px] font-black leading-tight' : 'font-display text-[52px] leading-none'}>{channel?.name ?? 'JERRY.AI'}</h1>
              <p className="mt-1 text-[16px] font-bold">{channel?.line ?? '影片你也能做'}</p>
            </div>
          </div>
        </header>

        <div className="px-5">
          <div className="mt-6 space-y-3">
            <a href={HIGGSFIELD_URL} target="_blank" rel="sponsored noopener" className={BUTTON}>Higgsfield (affiliate link) <ArrowUpRight size={18} className="shrink-0" aria-hidden="true" /></a>
            <a href={SITE.studioUrl} target="_blank" rel="noopener noreferrer" className={BUTTON}>{en ? 'Work with me: Jerry AI Studio' : '接案合作：Jerry AI Studio'} <ArrowUpRight size={18} className="shrink-0" aria-hidden="true" /></a>
            {resource && channel?.shelves.length !== 0 && <Link href={`/free/${resource.slug}`} className={BUTTON}>{en ? 'Free prompt pack (in Chinese)' : '免費下載 AI 短影音 Prompt'} <ArrowRight size={18} className="shrink-0" aria-hidden="true" /></Link>}
          </div>

          {videos.length > 0 && (
            <section>
              <h2 className={H2}>{en ? 'Latest videos' : '最新影片'}</h2>
              <ul className="mt-4 grid grid-cols-2 gap-x-3 gap-y-5">
                {videos.map(video => (
                  <li key={video.id}>
                    <a href={video.url} target="_blank" rel="noopener noreferrer" className="group block">
                      <span className="block aspect-[4/5] overflow-hidden rounded-[18px] bg-black/20">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={cover(video.id)} alt="" loading="lazy" className="h-full w-full object-cover object-top transition duration-500 motion-safe:group-hover:scale-[1.04]" />
                      </span>
                      <span className="mt-2 line-clamp-2 text-[15px] font-bold leading-snug">{short(video.title)}</span>
                      {video.from && <span className="mt-0.5 block text-[13px] opacity-80">{video.from}</span>}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {goods.length > 0 && (
            <section>
              <h2 className={H2}>{en ? 'Make your own (in Chinese)' : '換你做一支'}</h2>
              <ul className="mt-4 grid grid-cols-2 gap-x-3 gap-y-5">
                {goods.map(item => (
                  <li key={item.slug}>
                    <Link href={`/shop/${item.slug}`} className="group block">
                      <span className="relative block aspect-[4/5] overflow-hidden rounded-[18px] bg-black/20">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={`${item.clip}.webp`} alt="" loading="lazy" className="h-full w-full object-cover transition duration-500 motion-safe:group-hover:scale-[1.04]" />
                        <b className="absolute bottom-2 left-2 rounded-full bg-white px-3 py-1 text-[14px] text-[#17171b]">NT${item.price}</b>
                      </span>
                      <span lang="zh-Hant" className="mt-2 block text-[15px] font-bold leading-snug">{item.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link href="/shop" className={`${BUTTON} mt-6 !justify-center`}>{en ? 'See the shop' : '逛商店'} <ArrowRight size={18} aria-hidden="true" /></Link>
            </section>
          )}

          <h2 className={H2}>{en ? 'My other channels' : channel ? '其他頻道' : '我的頻道'}</h2>
          <ul className="mt-3">
            {LINK_CHANNELS.filter(other => other !== channel).map(other => (
              <li key={other.key}>
                <a href={`https://www.youtube.com/channel/${other.youtubeId}`} target="_blank" rel="noopener noreferrer" className="flex min-h-14 items-center gap-3 text-[16px] font-bold hover:underline">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  {other.avatar ? <img src={other.avatar} alt="" width={40} height={40} loading="lazy" className="h-10 w-10 rounded-full" /> : <span className="flex h-10 w-10 items-center justify-center rounded-full text-[17px] font-black text-white" style={{ background: other.theme.bg }} aria-hidden="true">台</span>}
                  {other.name} <ArrowUpRight size={16} className="ml-auto shrink-0" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </main>
  )
}
