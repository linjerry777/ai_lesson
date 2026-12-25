// Content model for video notes and free resources.
//
// Source of truth: `content/videos/*.json` and `content/free/*.json`.
// The video pipeline (or Claude) writes these files; see docs/content-contract.md.
// Every file is validated on load so a bad file fails the build, not a visitor.

import { readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { getProduct } from './products'
import { CHANNELS, type PlatformKey } from './site'

export const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/
export const CODE_RE = /^[a-z0-9]{1,16}$/
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/
const YOUTUBE_ID_RE = /^[A-Za-z0-9_-]{11}$/
const BVID_RE = /^BV[0-9A-Za-z]{10}$/
/** Note images live in public/notes/<folder>/<file>; a test checks the file exists. */
export const NOTE_IMAGE_RE = /^\/notes\/[a-z0-9-]+\/[a-z0-9._-]+\.(?:jpg|jpeg|png|webp)$/

export type ContentStatus = 'draft' | 'published'

export interface VideoNote {
  slug: string
  code: string
  title: string
  channel: string
  publishedAt: string
  status: ContentStatus
  summary: string
  /** youtube = 11-char video id, bilibili = BV id, others = full https URLs. */
  platforms: Partial<Record<PlatformKey, string>>
  sections: { heading: string; body: string; image?: NoteImage }[]
  prompts: { title: string; text: string }[]
  tools: { name: string; url: string; note?: string }[]
  /** 'free' → a free resource (email-gated download); 'product' → a shop product page. */
  cta: { kind: 'free' | 'product'; slug: string; pitch?: string }
  /** Real before/after results. A note that has them uses the demo-first layout. */
  demo?: NoteDemo
  /** The product picture. A published note that has one is sold in /shop (lib/drops.ts). */
  card?: VideoCard
  /** What really went wrong while making it. */
  pitfalls: { title: string; body: string }[]
}

/** One audio take: `peaks` are bar heights (0–100) for the waveform. */
export interface AudioTake { label: string; src: string; seconds: number; peaks: number[]; note: string }
export interface NoteDemo {
  title: string
  /** Where the samples came from. */
  source: string
  /** `collapse`: the pauses fold away when switching to the second take. */
  audio: { title: string; collapse?: boolean; before: AudioTake; after: AudioTake }[]
  fixes?: { title: string; note: string; items: { before: string; heard: string; fixed: string; after: string }[] }
  image?: { title: string; src: string; alt: string; note: string }
}

/** One side of the product picture: an image or a few words. */
export interface CardSide { label: string; text?: string; src?: string; alt?: string }
export interface VideoCard { name: string; tool: string; gets?: string; /** Sells the cta product (a ready-made kit) instead of the note's prompts. */ kit?: boolean; before: CardSide; after: CardSide }

/** Shown under the section body, as wide as the text column. */
export interface NoteImage { src: string; alt: string; caption?: string }

export interface FreeResource {
  slug: string
  title: string
  summary: string
  status: ContentStatus
  format: string
  bullets: string[]
  /** Object path inside the private `ai-lesson-downloads` bucket. */
  file: { path: string; downloadName: string }
}

export class ContentError extends Error {}

type Raw = Record<string, unknown>

function fail(file: string, message: string): never {
  throw new ContentError(`${file}: ${message}`)
}
function str(raw: Raw, key: string, file: string, max = 2000): string {
  const value = raw[key]
  if (typeof value !== 'string' || !value.trim() || value.length > max) fail(file, `"${key}" must be a non-empty string ≤ ${max} chars`)
  return value.trim()
}
function optStr(raw: Raw, key: string, file: string, max = 2000): string | undefined {
  return raw[key] === undefined ? undefined : str(raw, key, file, max)
}
function arr(raw: Raw, key: string, file: string): Raw[] {
  const value = raw[key] ?? []
  if (!Array.isArray(value) || value.some(item => typeof item !== 'object' || item === null)) fail(file, `"${key}" must be an array of objects`)
  return value as Raw[]
}
function status(raw: Raw, file: string): ContentStatus {
  if (raw.status !== 'draft' && raw.status !== 'published') fail(file, '"status" must be draft or published')
  return raw.status
}
function httpsUrl(value: string, file: string, key: string) {
  try {
    if (new URL(value).protocol === 'https:') return value
  } catch { /* fall through */ }
  fail(file, `"${key}" must be an https URL`)
}

function parseNoteImage(input: unknown, file: string): NoteImage {
  if (typeof input !== 'object' || input === null || Array.isArray(input)) fail(file, '"sections.image" must be an object')
  const raw = input as Raw
  const src = str(raw, 'src', file, 200)
  if (!NOTE_IMAGE_RE.test(src) || src.includes('..')) fail(file, '"sections.image.src" must look like /notes/<folder>/<file>.jpg|png|webp')
  return { src, alt: str(raw, 'alt', file, 300), caption: optStr(raw, 'caption', file, 300) }
}

const DEMO_FILE_RE = /^\/(?:kits|notes)\/[a-z0-9-]+\/[a-z0-9._-]+\.(?:mp3|webp|jpg|png)$/

function obj(raw: Raw, key: string, file: string): Raw {
  const value = raw[key]
  if (typeof value !== 'object' || value === null || Array.isArray(value)) fail(file, `"${key}" must be an object`)
  return value as Raw
}
function demoFile(raw: Raw, file: string) {
  const src = str(raw, 'src', file, 200)
  if (!DEMO_FILE_RE.test(src) || src.includes('..')) fail(file, '"demo" files must look like /kits/<folder>/<file> or /notes/<folder>/<file>')
  return src
}
function parseTake(raw: Raw, file: string): AudioTake {
  const { seconds, peaks } = raw
  if (typeof seconds !== 'number' || !(seconds > 0)) fail(file, '"demo.audio.seconds" must be a positive number')
  if (!Array.isArray(peaks) || peaks.length < 20 || peaks.some(p => typeof p !== 'number' || p < 0 || p > 100)) fail(file, '"demo.audio.peaks" must be 20+ numbers 0–100')
  return { label: str(raw, 'label', file, 20), src: demoFile(raw, file), seconds, peaks: peaks as number[], note: str(raw, 'note', file, 200) }
}
function parseDemo(raw: Raw, file: string): NoteDemo {
  const fixes = raw.fixes === undefined ? undefined : obj(raw, 'fixes', file)
  const image = raw.image === undefined ? undefined : obj(raw, 'image', file)
  return {
    title: str(raw, 'title', file, 60),
    source: str(raw, 'source', file, 300),
    audio: arr(raw, 'audio', file).map(item => ({
      title: str(item, 'title', file, 60), collapse: item.collapse === true,
      before: parseTake(obj(item, 'before', file), file), after: parseTake(obj(item, 'after', file), file),
    })),
    ...(fixes && { fixes: {
      title: str(fixes, 'title', file, 60), note: str(fixes, 'note', file, 300),
      items: arr(fixes, 'items', file).map(item => ({
        before: typeof item.before === 'string' ? item.before : '', heard: str(item, 'heard', file, 40),
        fixed: str(item, 'fixed', file, 40), after: typeof item.after === 'string' ? item.after : '',
      })),
    } }),
    ...(image && { image: { title: str(image, 'title', file, 60), src: demoFile(image, file), alt: str(image, 'alt', file, 300), note: str(image, 'note', file, 300) } }),
  }
}

const CARD_IMAGE_RE = /^\/(?:notes|shop|kits)\/[a-z0-9-]+\/[a-z0-9._-]+\.(?:jpg|jpeg|png|webp)$/

function parseSide(raw: Raw, file: string): CardSide {
  const text = optStr(raw, 'text', file, 60)
  const src = optStr(raw, 'src', file, 200)
  if (Boolean(text) === Boolean(src)) fail(file, '"card" sides need either "text" or "src"')
  if (src && (!CARD_IMAGE_RE.test(src) || src.includes('..'))) fail(file, '"card" images must look like /notes/<folder>/<file>')
  return { label: str(raw, 'label', file, 12), text, src, alt: src ? str(raw, 'alt', file, 300) : undefined }
}
function parseCard(raw: Raw, file: string): VideoCard {
  return {
    name: str(raw, 'name', file, 16), tool: str(raw, 'tool', file, 30), gets: optStr(raw, 'gets', file, 30), kit: raw.kit === true,
    before: parseSide(obj(raw, 'before', file), file), after: parseSide(obj(raw, 'after', file), file),
  }
}

export function parseVideo(input: unknown, file: string): VideoNote {
  if (typeof input !== 'object' || input === null) fail(file, 'must be a JSON object')
  const raw = input as Raw
  const slug = str(raw, 'slug', file, 80)
  if (!SLUG_RE.test(slug)) fail(file, '"slug" must be kebab-case a-z0-9')
  const code = str(raw, 'code', file, 16).toLowerCase()
  if (!CODE_RE.test(code)) fail(file, '"code" must be 1–16 chars a-z0-9')
  const channel = str(raw, 'channel', file, 40)
  if (!CHANNELS.some(item => item.key === channel)) fail(file, `unknown channel "${channel}"`)
  // A draft may not have a date yet (the video is still unpublished).
  const publishedAt = raw.status === 'draft' && (raw.publishedAt === null || raw.publishedAt === '') ? '' : str(raw, 'publishedAt', file, 10)
  if (publishedAt && (!DATE_RE.test(publishedAt) || Number.isNaN(Date.parse(publishedAt)))) fail(file, '"publishedAt" must be YYYY-MM-DD')

  const platformsRaw = (raw.platforms ?? {}) as Raw
  if (typeof platformsRaw !== 'object' || Array.isArray(platformsRaw)) fail(file, '"platforms" must be an object')
  const platforms: VideoNote['platforms'] = {}
  for (const [key, value] of Object.entries(platformsRaw)) {
    if (value === '' || value === null) continue
    if (typeof value !== 'string') fail(file, `platforms.${key} must be a string`)
    if (key === 'youtube') {
      if (!YOUTUBE_ID_RE.test(value)) fail(file, 'platforms.youtube must be an 11-char video id')
    } else if (key === 'bilibili') {
      if (!BVID_RE.test(value)) fail(file, 'platforms.bilibili must be a BV id')
    } else if (['instagram', 'threads', 'facebook', 'tiktok'].includes(key)) {
      httpsUrl(value, file, `platforms.${key}`)
    } else fail(file, `unknown platform "${key}"`)
    platforms[key as PlatformKey] = value
  }

  const ctaRaw = raw.cta as Raw | undefined
  if (!ctaRaw || (ctaRaw.kind !== 'free' && ctaRaw.kind !== 'product')) fail(file, '"cta.kind" must be "free" or "product"')
  const ctaSlug = str(ctaRaw, 'slug', file, 80)

  return {
    slug, code, channel, publishedAt, status: status(raw, file),
    title: str(raw, 'title', file, 120),
    summary: str(raw, 'summary', file, 400),
    platforms,
    sections: arr(raw, 'sections', file).map(item => ({
      heading: str(item, 'heading', file, 120),
      body: str(item, 'body', file, 4000),
      ...(item.image !== undefined && { image: parseNoteImage(item.image, file) }),
    })),
    prompts: arr(raw, 'prompts', file).map(item => ({ title: str(item, 'title', file, 120), text: str(item, 'text', file, 6000) })),
    tools: arr(raw, 'tools', file).map(item => ({
      name: str(item, 'name', file, 80),
      url: httpsUrl(str(item, 'url', file, 500), file, 'tools.url'),
      note: optStr(item, 'note', file, 200),
    })),
    cta: { kind: ctaRaw.kind as 'free' | 'product', slug: ctaSlug, pitch: optStr(ctaRaw, 'pitch', file, 200) },
    ...(raw.demo !== undefined && { demo: parseDemo(obj(raw, 'demo', file), file) }),
    ...(raw.card !== undefined && { card: parseCard(obj(raw, 'card', file), file) }),
    pitfalls: arr(raw, 'pitfalls', file).map(item => ({ title: str(item, 'title', file, 80), body: str(item, 'body', file, 600) })),
  }
}

export function parseFreeResource(input: unknown, file: string): FreeResource {
  if (typeof input !== 'object' || input === null) fail(file, 'must be a JSON object')
  const raw = input as Raw
  const slug = str(raw, 'slug', file, 80)
  if (!SLUG_RE.test(slug)) fail(file, '"slug" must be kebab-case a-z0-9')
  const bullets = raw.bullets
  if (!Array.isArray(bullets) || !bullets.length || bullets.some(item => typeof item !== 'string' || !item.trim())) fail(file, '"bullets" must be non-empty strings')
  const fileRaw = raw.file as Raw | undefined
  if (!fileRaw) fail(file, '"file" is required')
  const objectPath = str(fileRaw, 'path', file, 200)
  if (!/^[a-z0-9-]+\/[A-Za-z0-9._-]+$/.test(objectPath) || objectPath.includes('..')) fail(file, '"file.path" must look like <slug>/<filename>')
  const downloadName = str(fileRaw, 'downloadName', file, 120)
  if (!/^[A-Za-z0-9._-]+$/.test(downloadName)) fail(file, '"file.downloadName" must be ASCII a-z0-9._-')
  return {
    slug, status: status(raw, file),
    title: str(raw, 'title', file, 120),
    summary: str(raw, 'summary', file, 400),
    format: str(raw, 'format', file, 80),
    bullets: (bullets as string[]).map(item => item.trim()),
    file: { path: objectPath, downloadName },
  }
}

const CONTENT_DIR = path.join(process.cwd(), 'content')

function readDir<T>(dir: string, parse: (raw: unknown, file: string) => T): T[] {
  const full = path.join(CONTENT_DIR, dir)
  return readdirSync(full)
    .filter(name => name.endsWith('.json'))
    .sort()
    .map(name => {
      const file = `content/${dir}/${name}`
      let raw: unknown
      try { raw = JSON.parse(readFileSync(path.join(full, name), 'utf8')) } catch { fail(file, 'invalid JSON') }
      return parse(raw, file)
    })
}

/** Cross-file checks: unique slugs/codes and CTA targets that exist. */
export function validateLibrary(videos: VideoNote[], resources: FreeResource[]) {
  const seen = new Set<string>()
  for (const video of videos) {
    for (const key of [`slug:${video.slug}`, `code:${video.code}`]) {
      if (seen.has(key)) throw new ContentError(`duplicate video ${key}`)
      seen.add(key)
    }
    if (video.cta.kind === 'product') {
      if (!getProduct(video.cta.slug)) throw new ContentError(`video ${video.slug}: cta product "${video.cta.slug}" is not in the shop`)
      continue
    }
    const target = resources.find(item => item.slug === video.cta.slug)
    if (!target) throw new ContentError(`video ${video.slug}: cta.slug "${video.cta.slug}" not found`)
    if (video.status === 'published' && target.status !== 'published') throw new ContentError(`video ${video.slug}: cta resource is not published`)
  }
  const resourceSlugs = new Set<string>()
  for (const resource of resources) {
    if (resourceSlugs.has(resource.slug)) throw new ContentError(`duplicate resource slug ${resource.slug}`)
    resourceSlugs.add(resource.slug)
  }
}

let cache: { videos: VideoNote[]; resources: FreeResource[] } | null = null

export function loadLibrary() {
  if (cache && process.env.NODE_ENV === 'production') return cache
  const videos = readDir('videos', parseVideo)
  const resources = readDir('free', parseFreeResource)
  validateLibrary(videos, resources)
  videos.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt) || a.slug.localeCompare(b.slug))
  cache = { videos, resources }
  return cache
}

export function getPublishedVideos() {
  return loadLibrary().videos.filter(video => video.status === 'published')
}
/** Every note, drafts included. A draft is reachable by its link (/v/<code>, /videos/<slug>) but never listed or indexed. */
export function getLinkableVideos() {
  return loadLibrary().videos
}
export function getVideo(slug: string) {
  return getLinkableVideos().find(video => video.slug === slug) ?? null
}
export function getVideoByCode(code: string) {
  const normalized = code.toLowerCase()
  return getLinkableVideos().find(video => video.code === normalized) ?? null
}
export function getPublishedResources() {
  return loadLibrary().resources.filter(resource => resource.status === 'published')
}
export function getResource(slug: string) {
  return getPublishedResources().find(resource => resource.slug === slug) ?? null
}

/** Private messages already sent out promise "prompts you can copy" for these videos, so their links keep that promise. */
const PROMISED = ['x9', 'x10', 'x12', 'x13', 'x14', 'x15', 'x16', 'x17', 'x18', 'x19']
export const getPromptVideos = () => getPublishedVideos().filter(video => PROMISED.includes(video.code) && video.prompts.length > 0)

/** Where a retired note page now leads: its prompts if they were promised, else the free download or product of that video. */
export const noteTarget = (video: VideoNote) =>
  PROMISED.includes(video.code) ? `/free/prompts#${video.code}` : `${video.cta.kind === 'free' ? '/free' : '/shop'}/${video.cta.slug}`
