import type { Metadata } from 'next'
import LinkPage from '@/components/site/LinkPage'
import { getShopItems } from '@/lib/shop'
import { SITE } from '@/lib/site'

export const revalidate = 1800
export const metadata: Metadata = {
  title: `${SITE.name}｜連結`,
  description: SITE.tagline,
  alternates: { canonical: '/link' },
}

export default function Page() {
  return <LinkPage items={getShopItems()} />
}
