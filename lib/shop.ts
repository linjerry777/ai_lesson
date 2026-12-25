// What is on the shop shelf: one item per video pack. The older prompt packs, kits and
// single prompts are off the shelf (Jerry, 2026-12-24) until they are reworked; their
// pages still open for people who follow an old link.
import type { ShopItem } from './shop-item'
import { getPacks, packClip, packContents, packPrice } from './video-packs'

export const getShopItems = (): ShopItem[] => getPacks().map(pack => ({
  slug: pack.slug, category: pack.category, name: pack.name, note: packContents(pack), price: packPrice(pack), date: pack.publishedAt, clip: packClip(pack),
}))

export const getShopItem = (slug: string) => getShopItems().find(item => item.slug === slug) ?? null

/** Same shelf first, then the rest. */
export function relatedItems(slug: string, count = 4): ShopItem[] {
  const items = getShopItems()
  const own = items.find(item => item.slug === slug)?.category
  const others = items.filter(item => item.slug !== slug)
  return [...others.filter(item => item.category === own), ...others.filter(item => item.category !== own)].slice(0, count)
}
