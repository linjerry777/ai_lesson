'use client'

import { useSyncExternalStore } from 'react'

export interface CartLine { slug: string; name: string; note: string; price: number; image: string | null }

const KEY = 'jerry-cart-3'
const EMPTY: CartLine[] = []
let lines: CartLine[] | null = null
const listeners = new Set<() => void>()

function read(): CartLine[] {
  if (lines) return lines
  try {
    const saved: unknown = JSON.parse(window.localStorage.getItem(KEY) ?? '[]')
    lines = Array.isArray(saved) ? saved.filter((line): line is CartLine => typeof line?.slug === 'string' && typeof line?.price === 'number') : []
  } catch { lines = [] }
  return lines
}
function write(next: CartLine[]) {
  lines = next
  try { window.localStorage.setItem(KEY, JSON.stringify(next)) } catch { /* private mode: keep it in memory */ }
  listeners.forEach(listener => listener())
}

/** Digital goods: one of each is enough. */
export const addToCart = (line: CartLine) => { if (!read().some(item => item.slug === line.slug)) write([...read(), line]) }
export const removeFromCart = (slug: string) => write(read().filter(line => line.slug !== slug))
export const clearCart = () => write([])
export const cartTotal = (items: CartLine[]) => items.reduce((sum, line) => sum + line.price, 0)
export const openCart = () => window.dispatchEvent(new Event('cart:open'))

export function useCart() {
  return useSyncExternalStore(listener => { listeners.add(listener); return () => { listeners.delete(listener) } }, read, () => EMPTY)
}
