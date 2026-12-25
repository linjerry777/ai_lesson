'use client'

import { usePathname } from 'next/navigation'

/** One shopping frame for the whole site. The link-in-bio page has its own logo, so it skips the header. */
export default function HubChrome({ header, footer, children }: { header: React.ReactNode; footer: React.ReactNode; children: React.ReactNode }) {
  return <div className="store">{usePathname().startsWith('/link') ? null : header}{children}{footer}</div>
}
