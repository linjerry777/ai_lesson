// Latest uploads from a channel's public YouTube RSS feed (no API key needed).
// Fetched on the server and cached for 30 minutes; a failed fetch returns [] so
// the page still renders.
import saved from '@/content/channel-videos.json'

export interface LatestVideo {
  id: string
  title: string
  publishedAt: string
  views: number | null
  url: string
  thumb: string
}

const decode = (text: string) =>
  text.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'")

export function parseFeed(xml: string, limit = 3): LatestVideo[] {
  const entries = xml.match(/<entry>[\s\S]*?<\/entry>/g) ?? []
  return entries.slice(0, limit).flatMap(entry => {
    const id = entry.match(/<yt:videoId>([^<]+)</)?.[1]
    const title = entry.match(/<title>([^<]*)</)?.[1]
    const publishedAt = entry.match(/<published>([^<]+)</)?.[1]
    if (!id || !title || !publishedAt) return []
    const views = entry.match(/views="(\d+)"/)?.[1]
    return [{
      id,
      title: decode(title),
      publishedAt,
      views: views ? Number(views) : null,
      url: `https://www.youtube.com/watch?v=${id}`,
      thumb: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
    }]
  })
}

export async function latestVideos(channelId: string, limit = 3): Promise<LatestVideo[]> {
  try {
    const res = await fetch(`https://www.youtube.com/feeds/videos.xml?channel_id=${channelId}`, { next: { revalidate: 1800 } })
    if (!res.ok) return []
    return parseFeed(await res.text(), limit)
  } catch {
    return []
  }
}

const savedVideos = (channelId: string): LatestVideo[] =>
  ((saved as Record<string, { id: string; title: string; publishedAt: string }[]>)[channelId] ?? []).map(video => ({
    ...video, title: decode(video.title), views: null, url: `https://www.youtube.com/watch?v=${video.id}`, thumb: `https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`,
  }))

/** Newest uploads without repeats (some films are posted twice), nothing older than `since`. */
export async function channelVideos(channelId: string, limit: number, since = ''): Promise<LatestVideo[]> {
  const seen = new Set<string>()
  let videos = await latestVideos(channelId, 15)
  // YouTube's feed often answers 503: ask once more, then use the saved list (scripts/save-channel-videos.mjs).
  if (videos.length === 0) videos = await latestVideos(channelId, 15)
  if (videos.length === 0) videos = savedVideos(channelId)
  return videos
    .filter(video => video.publishedAt >= since && !seen.has(video.title) && seen.add(video.title))
    .slice(0, limit)
}

/** "3 小時前" / "2 天前" relative to `now`. */
export function ago(iso: string, now = Date.now()) {
  const hours = Math.max(0, (now - new Date(iso).getTime()) / 3_600_000)
  if (hours < 1) return '剛剛'
  if (hours < 24) return `${Math.floor(hours)} 小時前`
  return `${Math.floor(hours / 24)} 天前`
}

export const daysSince = (iso: string, now = Date.now()) => (now - new Date(iso).getTime()) / 86_400_000

/** True for a YouTube Short (vertical): /shorts/<id> answers 200, a normal video redirects to /watch. */
export async function isYouTubeShort(id: string): Promise<boolean> {
  try {
    const res = await fetch(`https://www.youtube.com/shorts/${id}`, { method: 'HEAD', redirect: 'manual', next: { revalidate: 86400 } })
    return res.status === 200
  } catch {
    return false
  }
}
