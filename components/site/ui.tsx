import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

/** Only the retired home sections (components/home) still use this. */
export function Kicker({ children, className = '' }: { children: React.ReactNode; color?: string; className?: string }) {
  return <p className={`text-[14px] font-bold ${className}`}>{children}</p>
}

export function PageTitle({ children }: { children: React.ReactNode }) {
  return <h1 className="mt-4 text-balance text-[clamp(32px,4.4vw,56px)] font-black leading-[1.2]">{children}</h1>
}

export function Lede({ children }: { children: React.ReactNode }) {
  return <p className="mt-4 max-w-2xl text-[17px] leading-8 text-[var(--ink-2)]">{children}</p>
}

export function BackLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="inline-flex min-h-11 items-center gap-1.5 text-[15px] font-bold hover:underline">
      <ArrowLeft size={14} aria-hidden="true" />{children}
    </Link>
  )
}

/** White rounded card. */
export function Card({ as: Tag = 'div', className = '', children }: { as?: 'div' | 'aside' | 'article' | 'section'; className?: string; children: React.ReactNode }) {
  return <Tag className={`rounded-[22px] border border-[var(--rule)] bg-white ${className}`}>{children}</Tag>
}
