import { describe, expect, it } from 'vitest'
import { existsSync } from 'node:fs'
import path from 'node:path'
import { getPublishedVideos } from '@/lib/content'
import { DROP_PRICE, getDrop, getDrops, toDrop } from '@/lib/drops'
import { PRODUCTS } from '@/lib/products'

describe('one video, one product', () => {
  it('lists exactly the published notes that have a card, on unique URLs', () => {
    const drops = getDrops()
    expect(drops.length).toBe(getPublishedVideos().filter(video => video.card).length)
    expect(new Set(drops.map(drop => drop.slug)).size).toBe(drops.length)
    for (const drop of drops.filter(item => !item.kit)) expect(PRODUCTS.some(product => product.slug === drop.slug), drop.slug).toBe(false)
  })

  it('does not sell a note without a result picture', () => {
    const bare = getPublishedVideos().find(video => !video.card)!
    expect(toDrop(bare)).toBeNull()
  })

  it('sends a video that has its own NT$99 kit to that kit', () => {
    expect(getDrop('editing-chores-kit')?.kit?.price).toBe(DROP_PRICE)
  })

  it('shows pictures that exist', () => {
    for (const { card } of getDrops()) for (const side of [card.before, card.after]) if (side.src) expect(existsSync(path.join('public', side.src)), side.src).toBe(true)
  })
})
