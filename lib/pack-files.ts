// Files of a paid pack. Locally they come from ../jerry-ai-kits/dist/video-packs; in production from
// the private R2 bucket (scripts/upload-packs.mjs), under packs/<slug>/… (storage keys are ASCII, so other names are hex-encoded).
import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { packUrl } from './r2'

export const PACK_TYPES: Record<string, string> = { '.html': 'text/html; charset=utf-8', '.png': 'image/png', '.webp': 'image/webp', '.zip': 'application/zip' }

const ascii = (part: string) => {
  const ext = path.extname(part)
  return /^[\w.-]+$/.test(part) ? part : `x${Buffer.from(part.slice(0, part.length - ext.length)).toString('hex')}${ext}`
}
export const storageKey = (parts: string[]) => ['packs', ...parts.map(ascii)].join('/')

/** Only plain names below the pack: no "..", no slashes hidden in a part. */
export const safeParts = (parts: string[]) => parts.length > 0 && parts.every(part => part !== '' && !/^\.+$/.test(part) && !/[\\/\0:]/.test(part)) && path.extname(parts[parts.length - 1]) in PACK_TYPES

export type PackFile = { body: Uint8Array<ArrayBuffer> } | { url: string } | null

export async function openPackFile(parts: string[]): Promise<PackFile> {
  if (!safeParts(parts)) return null
  if (process.env.NODE_ENV !== 'production' && !process.env.R2_PACKS_SECRET) {
    try { return { body: new Uint8Array(await readFile(path.resolve(/* turbopackIgnore: true */ process.cwd(), '../jerry-ai-kits/dist/video-packs', ...parts))) } } catch { return null }
  }
  const key = storageKey(parts)
  const url = packUrl(key, key.endsWith('.zip') ? parts[parts.length - 1] : undefined)
  if (!url || !key.endsWith('.html')) return url ? { url } : null
  // The page itself is served from this site, so its pictures resolve to checked links too.
  const response = await fetch(url, { cache: 'no-store' })
  return response.ok ? { body: new Uint8Array(await response.arrayBuffer()) } : null
}
