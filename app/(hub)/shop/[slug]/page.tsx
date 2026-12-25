import Link from 'next/link'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import PromptCard from '@/components/site/PromptCard'
import Showcase from '@/components/site/Showcase'
import ClipVideo from '@/components/store/ClipVideo'
import PackHow from '@/components/store/PackHow'
import ProductMedia from '@/components/store/ProductMedia'
import ProductPage, { type ProductView } from '@/components/store/ProductPage'
import { getPublishedResources, getPublishedVideos } from '@/lib/content'
import { PRODUCTS, canBuy, compareLabel, getProduct, priceLabel, type Product } from '@/lib/products'
import { SITE } from '@/lib/site'
import { showcaseFor } from '@/lib/showcase'
import { getPack, getPacks, packClip, packContents, packPrice, type Pack, type PackCategory } from '@/lib/video-packs'

export function generateStaticParams() {
  return [...new Set([...PRODUCTS, ...getPacks()].map(item => item.slug))].map(slug => ({ slug }))
}
export const dynamicParams = false

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const pack = getPack(slug)
  const product = getProduct(slug)
  const [name, description] = pack ? [pack.name, `${pack.name}：${packContents(pack)}，NT$${packPrice(pack)}。`]
    : product ? [product.name, product.description] : ['', '']
  return name ? { title: `${name} | ${SITE.name}`, description, alternates: { canonical: `/shop/${slug}` } } : {}
}

const youtubeLink = (id: string) => ({ href: `https://www.youtube.com/watch?v=${id}`, label: 'YouTube 原片' })
const Lines = ({ items }: { items: string[] }) => <ul className="space-y-1">{items.map(item => <li key={item}>{item}</li>)}</ul>

const FACTS: Record<PackCategory, { sound: string; level: string; need: string; learn: string }> = {
  cat: { sound: '教你配音效', level: '最簡單', learn: '想點子、做貓、讓牠動、挑錯、剪接', need: '你要有 Claude，和一個「圖片變影片」的工具。做出來是你自己的貓。' },
  history: { sound: '教你配音', level: '中等', learn: '查資料、寫台詞、做人物、配音、上字幕', need: '你要有 Claude、「圖片變影片」的工具，和錄音或配音工具。' },
  anime: { sound: '教你配樂', level: '最難', learn: '派子代理研究、設計角色、導演挑錯、讓 Claude 剪', need: '你要有付費版 Claude（用電腦版）、能畫圖的 AI，和做影片的 Higgsfield（可能要買點數）。角色是你自己的，建議先做 15 秒。' },
  avatar: { sound: '教你配音', level: '中等', learn: '做臉、寫稿、配音、對嘴、剪接', need: '你要有 Claude、能畫圖的 AI，和「用聲音對嘴」的影片工具。' },
}

function packView(pack: Pack): ProductView {
  const { sound, level, need, learn } = FACTS[pack.category]
  const example = pack.pictures > 0 ? `範例：${pack.pictures} 張${pack.category === 'anime' ? '場景' : ''}原圖和指令` : pack.category === 'avatar' ? '做臉和對嘴的完整指令' : '範例：這支片用過的指令（不附圖）'
  return {
    slug: pack.slug, name: pack.name, priceLabel: `NT$${packPrice(pack)}`, need,
    facts: [{ label: '成片', value: pack.category === 'avatar' ? '約 30 秒' : `${pack.seconds} 秒` }, { label: '聲音', value: sound }, { label: '難度', value: level }],
    inside: [`${pack.steps.length} 段對話，照順序貼給 Claude`, learn, `${pack.fixes} 句「卡住了」救援`, example],
    watch: [...(pack.category === 'anime' ? [{ href: '/free/tools', label: '要裝什麼（免費教學）' }] : []), { ...youtubeLink(pack.youtube), ...(pack.category === 'avatar' && { label: 'YouTube 示範' }) }, ...(pack.instagram ? [{ href: pack.instagram, label: pack.category === 'avatar' ? 'IG 示範' : 'IG 原片' }] : [])],
    details: [],
  }
}

function packMedia(pack: Pack) {
  if (pack.category === 'avatar') return <div className="relative mx-auto aspect-[4/5] w-full max-w-[620px] overflow-hidden rounded-[22px] bg-black"><ClipVideo clip={packClip(pack)} label="兩位數字人在說話" className="absolute inset-0 h-full w-full object-cover" control /></div>
  const place = (name: string) => pack.order.indexOf(name)
  return <ProductMedia name={pack.name} youtube={pack.youtube} images={pack.images.filter(image => place(image.alt) >= 0).sort((a, b) => place(a.alt) - place(b.alt))} numbered wide={pack.category === 'anime'} />
}

function productView(product: Product): ProductView {
  const runs = showcaseFor(product.slug)
  const details: ProductView['details'] = []
  if (product.includes.length) details.push({ title: '全部內容', body: <ul className="space-y-3">{product.includes.map(item => <li key={item.title}><b className="block">{item.title}</b><span className="text-[var(--ink-2)]">{item.text}</span></li>)}</ul> })
  if (product.samples?.length) details.push({ title: '免費試一段', body: <div className="space-y-5">{product.samples.map((sample, index) => <PromptCard key={sample.name} index={`試用 ${index + 1}`} name={sample.name} prompt={sample.prompt} example={sample.example} exampleImage={sample.exampleImage} />)}</div> })
  if (product.sampleOutput) details.push({ title: 'AI 會回你這樣的東西', body: <div className="overflow-x-auto"><table className="w-full min-w-[420px] text-left text-[14px] leading-6"><thead><tr>{product.sampleOutput.columns.map(column => <th key={column} className="border-b border-[var(--ink)] py-2 pr-3">{column}</th>)}</tr></thead><tbody>{product.sampleOutput.rows.map(row => <tr key={row[0]} className="border-b border-[var(--rule)] align-top">{row.map((cell, i) => <td key={i} className="py-2 pr-3">{cell}</td>)}</tr>)}</tbody></table></div> })
  if (runs.length) details.push({ title: `實際跑過的 ${runs.length} 個例子`, body: <div className="space-y-5">{runs.map((scenario, index) => <Showcase key={scenario.title} scenario={scenario} index={index} />)}</div> })
  if (product.steps.length) details.push({ title: '拿到之後怎麼做', body: <ol className="list-decimal space-y-1 pl-5">{product.steps.map(step => <li key={step}>{step}</li>)}</ol> })
  if (product.excluded.length) details.push({ title: '不包含什麼', body: <Lines items={product.excluded} /> })
  if (product.audience) details.push({ title: '適合誰、不適合誰', body: <><b>適合</b><Lines items={product.audience.yes} /><b className="mt-3 block">先別買</b><Lines items={product.audience.no} /></> })
  if (product.faq) details.push({ title: '常見問題', body: <dl className="space-y-3">{product.faq.map(item => <div key={item.q}><dt className="font-bold">{item.q}</dt><dd className="text-[var(--ink-2)]">{item.a}</dd></div>)}</dl> })
  const intro = getPublishedVideos().find(video => video.cta.kind === 'product' && video.cta.slug === product.slug)
  return {
    slug: product.slug, name: product.name, priceLabel: priceLabel(product), compare: compareLabel(product),
    inside: product.highlights ?? product.includes.slice(0, 3).map(item => item.title),
    need: product.requirements.length ? `你要有：${product.requirements.join('、')}` : product.tagline,
    link: canBuy(product) ? product.paymentLink : undefined,
    watch: intro ? [...(intro.platforms.youtube ? [youtubeLink(intro.platforms.youtube)] : [])] : [],
    details,
  }
}

export default async function ShopItemPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const resource = getPublishedResources()[0] ?? null
  const pack = getPack(slug)
  if (pack) return <ProductPage view={packView(pack)} resource={resource} media={packMedia(pack)} how={<PackHow pack={pack} />} />

  const product = getProduct(slug)
  if (!product) notFound()
  const intro = getPublishedVideos().find(video => video.cta.kind === 'product' && video.cta.slug === slug && video.platforms.youtube)
  const images = [...(product.gallery ?? []), ...(product.previews ?? []).map(preview => ({ src: preview.poster, alt: preview.label }))]
  return (
    <ProductPage view={productView(product)} resource={resource} media={(
      <ProductMedia name={product.name} youtube={intro?.platforms.youtube} images={images} whole>
        {images.length === 0 && !intro ? <Link href="/shop" className="flex h-[320px] items-center justify-center text-[18px] font-bold">製作中</Link> : undefined}
      </ProductMedia>
    )} />
  )
}
