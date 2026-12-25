/** Finished video first (muted, looping), then the pictures. A swipe strip on phones, a wall on desktop. */
export default function ProductMedia({ name, youtube, images, whole = false, numbered = false, wide = false, children }: {
  name: string
  youtube?: string | null
  images: { src: string; alt: string; w?: number; h?: number }[]
  /** Screenshots: never cropped. */
  whole?: boolean
  /** Show each picture's place in the video and its name. */
  numbered?: boolean
  /** The finished video is landscape. */
  wide?: boolean
  children?: React.ReactNode
}) {
  const player = youtube && `https://www.youtube-nocookie.com/embed/${youtube}?autoplay=1&mute=1&loop=1&playlist=${youtube}&playsinline=1&rel=0`
  return (
    <div className={`store-strip -mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 lg:mx-0 lg:grid lg:items-start lg:gap-4 lg:overflow-visible lg:px-0 ${player && !wide ? 'lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]' : ''}`}>
      {player && (
        <div className={`relative shrink-0 snap-center overflow-hidden rounded-[22px] bg-black bg-cover bg-center lg:h-auto lg:w-full ${wide ? 'aspect-video w-[calc(100vw-40px)] self-center' : 'aspect-[9/16] h-[430px]'}`} style={images[0] && !whole ? { backgroundImage: `url(${images[0].src})` } : undefined}>
          <iframe src={player} title={`${name} 成片`} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen className="absolute inset-0 h-full w-full" />
        </div>
      )}
      <div className={`contents lg:grid lg:gap-4 ${children || images.length < 2 ? '' : wide ? 'lg:grid-cols-4' : 'lg:grid-cols-2'}`}>
        {children && <div className="w-[84vw] shrink-0 snap-center self-center overflow-hidden rounded-[22px] bg-[var(--tile)] lg:w-full">{children}</div>}
        {images.map((image, index) => (
          <figure key={image.src} className={`relative shrink-0 snap-center lg:w-full ${whole && index === 0 && images.length > 1 ? 'lg:col-span-2' : ''}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={image.src} alt={image.alt} className={`h-[430px] rounded-[22px] bg-[var(--tile)] lg:h-auto lg:w-full lg:max-w-none ${whole ? 'w-[84vw] object-contain' : 'max-w-[84vw] object-cover'} ${wide ? '!h-[240px] lg:!h-[180px]' : ''}`} />
            {numbered && <figcaption className={`absolute bottom-2.5 left-2.5 flex max-w-[calc(100%-20px)] items-center gap-1.5 rounded-full bg-white/95 py-1 pl-1 pr-3 text-[13px] font-bold leading-5 ${wide || (image.w ?? 0) > (image.h ?? 0) ? 'lg:static lg:mt-1 lg:max-w-none lg:bg-transparent lg:px-0' : ''}`}><span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--ink)] text-white">{index + 1}</span><span className="truncate">{image.alt.replace(/^第 \d+ 段：/, '')}</span></figcaption>}
          </figure>
        ))}
      </div>
    </div>
  )
}
