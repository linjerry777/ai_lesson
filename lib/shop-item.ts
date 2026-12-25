// Shop shelf shapes that client components can import (no file reading here).
import type { CartLine } from './cart'
import type { PackCategory } from './video-packs'

export type ShopCategory = PackCategory

export const SHOP_CATEGORIES: { key: ShopCategory; label: string }[] = [
  { key: 'cat', label: '貓片' },
  { key: 'history', label: '穿越訪問' },
  { key: 'anime', label: '動漫打戲' },
  { key: 'avatar', label: '數字人分身' },
]

export interface ShopItem {
  slug: string
  category: ShopCategory
  name: string
  /** One short line under the picture: what is inside. */
  note: string
  price: number
  /** YYYY-MM-DD of the video. */
  date: string
  /** Path of the 5-second loop, without the extension. */
  clip: string
}

export const toCartLine = ({ slug, name, note, price, clip }: ShopItem): CartLine => ({ slug, name, note, price, image: `${clip}.webp` })
