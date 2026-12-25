'use client'

import { useEffect, useState } from 'react'
import { X } from 'lucide-react'
import ProductCard from './ProductCard'
import type { ShopCategory, ShopItem } from '@/lib/shop-item'

const PAGE = 12
type Sort = 'default' | 'low' | 'high'

/** Shelves, sorting and search results. `/shop?c=cat` opens one shelf, `/shop?q=貓` searches. */
export default function ShopBrowser({ items, categories }: { items: ShopItem[]; categories: { key: ShopCategory; label: string }[] }) {
  const [category, setCategory] = useState<ShopCategory | null>(null)
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState<Sort>('default')
  const [shown, setShown] = useState(PAGE)

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    /* eslint-disable react-hooks/set-state-in-effect -- the URL is only known in the browser */
    setCategory(categories.find(entry => entry.key === params.get('c'))?.key ?? null)
    setQuery(params.get('q') ?? '')
    /* eslint-enable react-hooks/set-state-in-effect */
  }, [categories])

  function sync(key: 'c' | 'q', value: string | null) {
    setShown(PAGE)
    const url = new URL(window.location.href)
    if (value) url.searchParams.set(key, value); else url.searchParams.delete(key)
    window.history.replaceState(window.history.state, '', url)
  }

  const words = query.trim().toLowerCase()
  const labelOf = (key: ShopCategory) => categories.find(entry => entry.key === key)?.label ?? ''
  const found = items.filter(item => (!category || item.category === category) && (!words || `${item.name}${item.note}${labelOf(item.category)}`.toLowerCase().includes(words)))
  if (sort !== 'default') found.sort((a, b) => sort === 'low' ? a.price - b.price : b.price - a.price)
  const newest = new Set([...items].filter(item => item.date).sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3).map(item => item.slug))
  const shelves = [{ key: null, label: '全部' }, ...categories.filter(entry => items.some(item => item.category === entry.key))]

  return (
    <section id="items" aria-label="商品" className="scroll-mt-32">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
        <div className="store-strip -mx-5 flex flex-1 basis-full gap-2 overflow-x-auto px-5 sm:mx-0 sm:basis-0 sm:px-0" role="group" aria-label="分類">
          {shelves.map(entry => {
            const on = category === entry.key
            const cover = entry.key && items.find(item => item.category === entry.key)
            return (
              <button key={entry.label} type="button" aria-pressed={on} onClick={() => { setCategory(entry.key); sync('c', entry.key) }} className={`flex h-12 shrink-0 items-center gap-2 rounded-full text-[15px] font-bold transition ${cover ? 'pl-1.5 pr-5' : 'px-5'} ${on ? 'bg-[var(--ink)] text-white' : 'bg-[var(--tile)] hover:bg-[#e8e8ea]'}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {cover && <img src={`${cover.clip}.webp`} alt="" className="h-9 w-9 rounded-full object-cover" />}
                {entry.label}
              </button>
            )
          })}
        </div>
        <label className="ml-auto flex items-center gap-1 text-[15px]"><span className="text-[var(--ink-2)]">排序</span>
          <select value={sort} onChange={event => setSort(event.target.value as Sort)} className="h-11 rounded-full bg-transparent px-1 text-[16px] font-bold">
            <option value="default">最新</option><option value="low">便宜的先</option><option value="high">貴的先</option>
          </select>
        </label>
      </div>
      {words && <p className="mt-6 flex items-center gap-2 text-[17px] font-bold">「{query}」找到 {found.length} 個<button type="button" onClick={() => { setQuery(''); sync('q', null) }} className="inline-flex min-h-11 items-center gap-1 rounded-full px-3 text-[15px] text-[var(--ink-2)] hover:bg-[var(--tile)]"><X size={16} aria-hidden="true" />清掉</button></p>}
      <ul className="mt-6 grid grid-cols-2 gap-x-3.5 gap-y-8 sm:gap-x-6 sm:gap-y-10 md:grid-cols-3 lg:grid-cols-4">{found.slice(0, shown).map(item => <li key={item.slug}><ProductCard item={item} fresh={newest.has(item.slug)} /></li>)}</ul>
      {found.length > shown && <button type="button" onClick={() => setShown(value => value + PAGE)} className="mx-auto mt-12 flex min-h-12 items-center rounded-full border-2 border-[var(--ink)] px-8 text-[16px] font-black transition hover:bg-[var(--ink)] hover:text-white">看更多</button>}
    </section>
  )
}
