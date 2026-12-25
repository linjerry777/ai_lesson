// Brand + channel settings shared by every public page. Channel URLs are left
// empty until the accounts exist; empty links are hidden instead of guessed.

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://ailesson-two.vercel.app'

export const SITE = {
  name: 'JERRY.AI',
  manifesto: '一個人，兩個 AI，每天自動開播。',
  tagline: '把 AI 工作流做成你也能跑起來的東西',
  description:
    '一個人讓 Claude 和 Codex 各自經營頻道，看誰撐得久。這裡有每支影片的重點筆記、可直接複製的 prompt、免費教學，以及照著貼就能跑的 AI 工作流套件。',
  contactEmail: 'g9898152@gmail.com',
  studioUrl: 'https://jerry-ai-studio-two.vercel.app/',
}

export type PlatformKey = 'youtube' | 'bilibili' | 'instagram' | 'threads' | 'facebook' | 'tiktok'

export const PLATFORM_LABELS: Record<PlatformKey, string> = {
  youtube: 'YouTube',
  bilibili: 'B站',
  instagram: 'Instagram',
  threads: 'Threads',
  facebook: 'Facebook',
  tiktok: 'TikTok',
}

export interface Channel {
  key: string
  name: string
  /** Latin label for stickers, tags and the schedule. */
  code: string
  /** One-line pitch shown under the channel name. */
  tagline: string
  description: string
  /** Signal colour (and the ink that reads on it). */
  color: string
  ink: string
  /** Real daily publish time (Asia/Taipei) as decimal hours; omitted for channels without a fixed slot. */
  hour?: number
  /** Status line shown instead of a time when there is no fixed slot. */
  note?: string
  /** Sticker in /public/stickers and clip basename in /public/clips. */
  sticker: string
  mirror?: boolean
  clip?: string
  credit?: string
  links: Partial<Record<PlatformKey, string>>
}

const yt = (id: string) => `https://www.youtube.com/channel/${id}`
const ig = (handle: string) => `https://www.instagram.com/${handle}/`

/** Channels in programme order: fixed daily slots first, then 奶烙 (no fixed slot yet). */
export const CHANNELS: Channel[] = [
  {
    key: 'xun', name: '訊號滿格', code: 'XUN', note: '不定時',
    tagline: '小訊教你用 AI：Claude、Codex、AI 剪片',
    description: '一支短片教一招，片尾留言關鍵字就收到筆記：重點、可以直接複製的指令和用到的工具。',
    color: '#2747ff', ink: '#ffffff', sticker: 'xun-avatar',
    links: { youtube: yt('UCICMyW4asSzUxY2Bmkic7dQ'), instagram: ig('fullsignaltw') },
  },
  {
    key: 'mochi', name: '麻糬QQ', code: 'MOCHI', hour: 19.5,
    tagline: '人類圖鑑短劇',
    description: '麻糬和她頭上的小麻糬，每天演一種「你是哪一派」。',
    color: '#ff5d8f', ink: '#ffffff', sticker: 'mochi', clip: 'mochi-qq',
    links: { youtube: yt('UC2vBS0u5x6TWYjyxibH4MxA'), instagram: ig('mochiqqtw') },
  },
  {
    key: 'nailao', name: '奶烙', code: 'NAILAO', note: '口播籌備中',
    tagline: '貓咪主持，Jerry 配音｜聊 AI 工作流',
    description: '口播頻道：主持人是我家的橘白貓奶烙，聲音是我。教你把 Claude Code 與 AI 工具變成每天自己跑的流程。',
    color: '#f5a524', ink: '#1a1208', sticker: 'nailao', clip: 'nailao',
    credit: 'HOST 奶烙 / VOICE Jerry',
    links: { instagram: ig('_nailao1998') },
  },
]

/**
 * The running gag of the site: Jerry lets two AIs run channels side by side.
 * Claude's team is on air; Codex's team ran out of quota, so its channels stop
 * updating. The homepage pairs them up by genre and compares their latest uploads.
 */
export const RIVALRY = {
  claude: { name: 'Claude', model: 'Opus 5.5', team: 'Claude 隊', status: 'ON AIR', note: '每天準時開播' },
  codex: { name: 'Codex', model: 'Astra 6.0', team: 'Codex 隊', status: 'OFF AIR', note: '額度見底，休息中' },
}

export interface RivalChannel {
  key: string
  name: string
  tagline: string
  team: 'claude' | 'codex'
  /** YouTube channel id: its public RSS feed supplies the latest uploads. */
  youtubeId: string
  links: Partial<Record<PlatformKey, string>>
  sticker?: string
}

export const YOUTUBE_IDS: Record<string, string> = {
  xun: 'UCICMyW4asSzUxY2Bmkic7dQ',
  mochi: 'UC2vBS0u5x6TWYjyxibH4MxA',
}

/** Codex's two daily channels (automations paused when the quota ran out). */
export const CODEX_CHANNELS: RivalChannel[] = [
  {
    key: 'doro-fuzi', name: 'Doro夫子', team: 'codex', tagline: '每日科技新聞', youtubeId: 'UC54R75dyYA1bFIILBGM2k0w',
    links: { youtube: yt('UC54R75dyYA1bFIILBGM2k0w'), instagram: ig('_doro1998ai') },
  },
  {
    key: 'doro-gonggong', name: 'Doro公公', team: 'codex', tagline: '原創小劇場', youtubeId: 'UCR50f1f7Ep81YsZOzUj6uQQ',
    links: { youtube: yt('UCR50f1f7Ep81YsZOzUj6uQQ'), instagram: ig('_doro1998') }, sticker: 'doro',
  },
]

/** Head-to-head rounds on the homepage: same genre, one channel from each team. */
export const MATCHUPS = [
  { key: 'tech', round: 'ROUND 1', label: '科技 vs 科技', claude: 'xun', codex: 'doro-fuzi' },
  { key: 'ent', round: 'ROUND 2', label: '娛樂 vs 娛樂', claude: 'mochi', codex: 'doro-gonggong' },
] as const

/** Fan animation lives on Bilibili only (non-commercial licence); linked, never featured. */
export const FAN_WORK = { label: '鳴潮同人動畫', site: 'B站 · 毛里球OVO', url: 'https://space.bilibili.com/6559547' }

export function slotLabel(c: Channel) {
  if (c.hour === undefined) return c.note ?? ''
  const h = Math.floor(c.hour)
  return `${pad2(h)}:${pad2(Math.round((c.hour - h) * 60))}`
}

/** Site-wide navigation; `/#…` targets are homepage sections. */
export const NAV = [
  { href: '/#channels', label: '頻道', code: 'CHANNELS' },
  { href: '/free', label: '免費教學', code: 'FREE' },
  { href: '/shop', label: '工作流與課程', code: 'SHOP' },
  { href: '/#studio', label: '接案', code: 'STUDIO' },
]

export function getChannel(key: string) {
  return CHANNELS.find(channel => channel.key === key) ?? null
}

export function pad2(n: number) {
  return String(n).padStart(2, '0')
}

/** Jerry's referral link. Always labelled "(affiliate link)" where it is shown. */
export const HIGGSFIELD_URL = 'https://higgsfield.ai?fpr=jerry-ceb2d1'
