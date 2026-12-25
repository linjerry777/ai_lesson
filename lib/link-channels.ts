// The six channels of the link-in-bio page. Profiles point at /link?s=<platform>&c=<key>
// (older ones at /link?s=<key>); next.config.mjs maps both to /link/<key>.
export type ShopCategory = 'cat' | 'history' | 'anime' | 'avatar'

export interface LinkChannel {
  key: string
  name: string
  line: string
  /** Followers read English. */
  english?: boolean
  youtubeId: string
  /** Uploads before this date belong to an older show on the same account. */
  since?: string
  avatar?: string
  /** Five-second loop at the top; without one the newest cover is used. */
  clip?: string
  /** Shop shelves that match what the channel shows. */
  shelves: ShopCategory[]
  theme: LinkTheme
}
export interface LinkTheme { bg: string; ink: string; button: string; buttonInk: string }

const DARK = { ink: '#ffffff', button: '#ffffff', buttonInk: '#17171b' }

export const HOME_THEME: LinkTheme = { bg: '#17171b', ...DARK }

export const LINK_CHANNELS: LinkChannel[] = [
  { key: 'nailao', name: '奶烙出任務', line: 'Tiny cats, big missions', english: true, youtubeId: 'UCbDC2PxMoBh7jkOHEKU-aeQ', avatar: '/channels/nailao.webp', clip: '/shop/clips/cat-07', shelves: ['cat'], theme: { bg: '#ffb52e', ink: '#1f1404', button: '#1f1404', buttonInk: '#ffffff' } },
  { key: 'mochi', name: '麻糬QQ', line: '穿越回去，直接問當事人', youtubeId: 'UC2vBS0u5x6TWYjyxibH4MxA', avatar: '/channels/mochi.webp', clip: '/shop/clips/history-chibi', shelves: ['history'], theme: { bg: '#b3261e', ...DARK } },
  { key: 'xun', name: '訊號滿格', line: '小訊教你用 AI', youtubeId: 'UCICMyW4asSzUxY2Bmkic7dQ', avatar: '/channels/xun.webp', clip: '/shop/clips/anime-fight', shelves: ['anime', 'avatar'], theme: { bg: '#10264f', ...DARK } },
  { key: 'ada', name: 'Jerry AI Builds', line: '打字就能做的片，做給你看', youtubeId: 'UCo1BMdLRqk8m9CZIzPTy2jQ', avatar: '/channels/ada.webp', clip: '/shop/clips/avatar', shelves: ['avatar', 'anime'], theme: { bg: '#3b1f52', ...DARK } },
  { key: 'rivals', name: 'Prompt Rivals', line: 'Two AIs. You pick.', english: true, youtubeId: 'UCR50f1f7Ep81YsZOzUj6uQQ', since: '2026-12-01', avatar: '/channels/rivals.webp', clip: '/shop/clips/anime-fight', shelves: ['anime'], theme: { bg: '#4a2bb8', ...DARK } },
  { key: 'tw', name: 'Taiwan Mandarin To Go', line: 'Mandarin you can use in Taiwan today', english: true, youtubeId: 'UCqO1CtlghI8pqQ1P-uy6ObA', shelves: [], theme: { bg: '#1d6b4a', ...DARK } },
]
export const LINK_KEYS = LINK_CHANNELS.map(channel => channel.key)
