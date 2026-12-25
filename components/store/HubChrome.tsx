'use client'

import { usePathname } from 'next/navigation'

/** The link-in-bio page has its own logo and colours, so it skips the site header and uses the store footer. */
export default function HubChrome({ header, footer, linkFooter, children }: { header: React.ReactNode; footer: React.ReactNode; linkFooter: React.ReactNode; children: React.ReactNode }) {
  return usePathname().startsWith('/link') ? <div className="store">{children}{linkFooter}</div> : <>{header}{children}{footer}</>
}
