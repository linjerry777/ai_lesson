// Saves the newest uploads of each /link channel to content/channel-videos.json, the fallback
// for when YouTube's feed answers 503. Run by hand: node scripts/save-channel-videos.mjs
import { readFileSync, writeFileSync, existsSync } from 'node:fs'

const FILE = new URL('../content/channel-videos.json', import.meta.url)
const saved = existsSync(FILE) ? JSON.parse(readFileSync(FILE, 'utf8')) : {}
const ids = [...readFileSync(new URL('../lib/link-channels.ts', import.meta.url), 'utf8').matchAll(/youtubeId: '([^']+)'/g)].map(match => match[1])
const pick = (entry, pattern) => entry.match(pattern)?.[1]

await Promise.all(ids.map(async id => {
  for (let attempt = 0; attempt < 6; attempt++) {
    const res = await fetch(`https://www.youtube.com/feeds/videos.xml?channel_id=${id}`).catch(() => null)
    if (res?.ok) {
      saved[id] = ((await res.text()).match(/<entry>[\s\S]*?<\/entry>/g) ?? []).map(entry => ({ id: pick(entry, /<yt:videoId>([^<]+)</), title: pick(entry, /<title>([^<]*)</), publishedAt: pick(entry, /<published>([^<]+)</) }))
      return console.log(id, saved[id].length)
    }
    await new Promise(done => setTimeout(done, 5000))
  }
  console.log(id, 'feed failed, kept', saved[id]?.length ?? 0)
}))
writeFileSync(FILE, JSON.stringify(saved, null, 1) + '\n')
