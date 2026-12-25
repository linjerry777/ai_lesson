import type { MetadataRoute } from 'next'
import { getPublishedResources } from '@/lib/content'
import { getPacks } from '@/lib/video-packs'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://ailesson-two.vercel.app'

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  const resources = getPublishedResources().map(resource => ({
    url: `${SITE_URL}/free/${resource.slug}`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.7,
  }))
  return [
    { url: `${SITE_URL}/free`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${SITE_URL}/free/tools`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITE_URL}/shop`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    ...getPacks().map(product => ({ url: `${SITE_URL}/shop/${product.slug}`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.8 })),
    ...resources,
    {
      url: `${SITE_URL}/`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${SITE_URL}/privacy`,
      lastModified: now,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/terms`,
      lastModified: now,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/refund`,
      lastModified: now,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/login`,
      lastModified: now,
      changeFrequency: 'yearly',
      priority: 0.4,
    },
  ]
}
