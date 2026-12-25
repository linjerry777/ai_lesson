import type { Metadata } from 'next'
import ShopFront from '@/components/store/ShopFront'
import { SITE } from '@/lib/site'

export const metadata: Metadata = {
  title: `商店 | ${SITE.name}`,
  description: '把這些影片做成你的：照順序貼給 Claude，一步一步做出來。貓片、穿越訪問、動漫打戲、數字人分身。',
  alternates: { canonical: '/shop' },
}

export default function ShopPage() {
  return <ShopFront />
}
