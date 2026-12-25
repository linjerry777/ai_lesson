// One video, one small product. Nothing is listed by hand: a published note
// that has a `card` (the before/after picture) is in the shop, newest first.
// A note without a real result picture is not sold.
import { getPublishedVideos, type VideoCard, type VideoNote } from './content'
import { getProduct, type Product } from './products'

export const DROP_PRICE = 99

export interface Drop {
  /** Last part of /shop/<slug>: the video code, or the ready-made kit this video sells. */
  slug: string
  card: VideoCard
  video: VideoNote
  kit: Product | null
}

export function toDrop(video: VideoNote): Drop | null {
  if (!video.card) return null
  const kit = video.card.kit && video.cta.kind === 'product' ? getProduct(video.cta.slug) : null
  if (video.card.kit && kit?.price !== DROP_PRICE) return null
  if (!kit && video.prompts.length === 0) return null
  return { slug: kit?.slug ?? video.code, card: video.card, video, kit }
}

export function getDrops(): Drop[] {
  return getPublishedVideos().map(toDrop).filter((drop): drop is Drop => drop !== null)
}

export const getDrop = (slug: string) => getDrops().find(drop => drop.slug === slug) ?? null
