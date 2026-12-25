// Talk packs: our making-of conversation with Claude, condensed into prompts the buyer
// pastes step by step, with one finished video as the example. Written by ../jerry-ai-kits/scripts/video_pack.py.
// This repo is public: only small previews and the step titles live here.
import fs from 'node:fs'
import path from 'node:path'

export type PackCategory = 'cat' | 'history' | 'anime' | 'avatar'

export interface Pack {
  slug: string
  category: PackCategory
  name: string
  publishedAt: string
  youtube: string
  instagram: string | null
  /** 'remake' follows the shot list of someone else's video; 'original' is our own idea. */
  origin: 'original' | 'remake'
  /** Production only lists packs Jerry has said yes to. */
  approved: boolean
  images: { src: string; alt: string; w: number; h: number }[]
  /** Full-size pictures in the pack; 0 when the film follows someone else's shot list. */
  pictures: number
  /** Length of the finished video. */
  seconds: number
  /** Picture names in the order of the film. */
  order: string[]
  /** One prompt for Claude per step. */
  steps: string[]
  /** Ready lines for when a step goes wrong. */
  fixes: number
}

const DIR = path.join(process.cwd(), 'content/packs')

export function readPacks(): Pack[] {
  if (!fs.existsSync(DIR)) return []
  return fs.readdirSync(DIR).filter(file => file.endsWith('.json'))
    .map(file => JSON.parse(fs.readFileSync(path.join(DIR, file), 'utf8')) as Pack)
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
}

export const isListed = (pack: Pack, env = process.env.NODE_ENV) => pack.approved || env !== 'production'
export const getPacks = () => readPacks().filter(pack => isListed(pack))
export const getPack = (slug: string) => getPacks().find(pack => pack.slug === slug) ?? null
/** Short silent loop: `${clip}.mp4`, with its first frame in `${clip}.webp` (jerry-ai-kits/scripts/video_clips.py). */
export const packClip = (pack: Pack) => `/shop/clips/${pack.slug}`
/** Prices approved by Jerry on 2026-12-25. */
const PRICES: Record<PackCategory, number> = { cat: 99, history: 149, anime: 299, avatar: 299 }
export const packPrice = (pack: Pack) => PRICES[pack.category]
/** The harder ones are sold as a tutorial. */
const isTutorial = (pack: Pack) => pack.category === 'anime' || pack.category === 'avatar'
export const packContents = (pack: Pack) => isTutorial(pack) ? `${pack.steps.length} 步教學＋Claude 對話` : `${pack.steps.length} 段 Claude 對話`
