import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import CheckoutForm from '@/components/store/CheckoutForm'
import { CART_ENABLED } from '@/lib/checkout'
import { SITE } from '@/lib/site'

export const metadata: Metadata = { title: `結帳 | ${SITE.name}`, robots: { index: false, follow: false } }

export default function CheckoutPage() {
  if (!CART_ENABLED) notFound()
  return <CheckoutForm />
}
