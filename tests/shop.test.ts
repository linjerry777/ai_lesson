import { describe, expect, it } from 'vitest'
import { existsSync } from 'node:fs'
import path from 'node:path'
import { isListed, readPacks } from '@/lib/video-packs'
import { getShopItems } from '@/lib/shop'

describe('shop shelf', () => {
  it('has unique links, and a clip for every item', () => {
    const items = getShopItems()
    expect(new Set(items.map(item => item.slug)).size).toBe(items.length)
    for (const item of items) {
      for (const ext of ['mp4', 'webp']) expect(existsSync(path.join('public', `${item.clip}.${ext}`)), `${item.clip}.${ext}`).toBe(true)
    }
  })

  it('hides packs from production until they are approved', () => {
    const [pack] = readPacks()
    expect(isListed({ ...pack, approved: false }, 'production')).toBe(false)
    expect(isListed({ ...pack, approved: true }, 'production')).toBe(true)
  })

  it('sells the talk: steps and rescue lines in every pack, pictures only from our own films', () => {
    for (const pack of readPacks()) {
      expect(pack.steps.length, pack.slug).toBeGreaterThanOrEqual(7)
      expect(pack.fixes, pack.slug).toBeGreaterThanOrEqual(pack.steps.length)
      if (pack.origin === 'remake' || pack.category === 'avatar') expect(pack.pictures, pack.slug).toBe(0)
      else expect(pack.pictures, pack.slug).toBeGreaterThanOrEqual(3)
      for (const image of pack.images) expect(existsSync(path.join('public', image.src)), image.src).toBe(true)
      expect(pack.slug).not.toMatch(/^host-/)
    }
  })

  it('keeps simple cats at NT$99', () => {
    for (const item of getShopItems().filter(entry => entry.category === 'cat')) expect(item.price).toBe(99)
  })

  it('keeps the prompts out of this public repo', () => {
    for (const pack of readPacks()) {
      expect(JSON.stringify(pack), pack.slug).not.toMatch(/貼給|handheld|9:16/)
      for (const step of pack.steps) expect(step.length, step).toBeLessThanOrEqual(20)
    }
  })
})
