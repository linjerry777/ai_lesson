import { afterEach, describe, expect, it, vi } from 'vitest'
import nextConfig from '../next.config.mjs'
import { LINK_CHANNELS, LINK_KEYS } from '@/lib/link-channels'
import { channelVideos } from '@/lib/youtube'

describe('link-in-bio channels', () => {
  it('next.config.mjs maps every channel key', async () => {
    const { beforeFiles } = await nextConfig.rewrites()
    for (const rule of beforeFiles) expect(rule.has[0].value).toBe(`(?<channel>${LINK_KEYS.join('|')})`)
  })

  afterEach(() => { vi.unstubAllGlobals() })
  it('still shows videos when the YouTube feed is down', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => new Response('', { status: 503 })))
    for (const channel of LINK_CHANNELS) expect((await channelVideos(channel.youtubeId, 6, channel.since)).length).toBeGreaterThan(0)
  })
})
