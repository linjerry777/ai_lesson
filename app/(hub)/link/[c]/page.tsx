import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import LinkPage from '@/components/site/LinkPage'
import { LINK_CHANNELS, LINK_KEYS } from '@/lib/link-channels'
import { getShopItems } from '@/lib/shop'
import { SITE } from '@/lib/site'

export const revalidate = 1800
export const dynamicParams = false
export const generateStaticParams = () => LINK_KEYS.map(c => ({ c }))

const find = (key: string) => LINK_CHANNELS.find(channel => channel.key === key)

export async function generateMetadata({ params }: { params: Promise<{ c: string }> }): Promise<Metadata> {
  const channel = find((await params).c)
  return channel ? { title: `${channel.name} | ${SITE.name}`, description: channel.line, alternates: { canonical: '/link' } } : {}
}

export default async function Page({ params }: { params: Promise<{ c: string }> }) {
  const channel = find((await params).c)
  if (!channel) notFound()
  return <LinkPage channel={channel} items={getShopItems()} />
}
