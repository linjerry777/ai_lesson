'use client'

import { useEffect, useRef, useState } from 'react'
import { LoaderCircle, Pause, Play, Volume2, VolumeX } from 'lucide-react'
import { startLoop, type LoopPlayer, type MusicLoop } from '@/lib/music-loop'

const ROUND = 'flex h-11 w-11 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur transition hover:bg-black/70'

/** Silent loop that downloads only when it is about to be seen and stops when it is not.
 *  Reduced motion or data saver: the first frame stays a picture. */
export default function ClipVideo({ clip, small, label, className, control = false, first = false, music }: {
  /** Path without extension: `${clip}.mp4` and `${clip}.webp`. */
  clip: string
  /** Lighter clip for phones. */
  small?: string
  label: string
  className: string
  control?: boolean
  /** Top of the page: show the picture with the HTML, without waiting for scripts. */
  first?: boolean
  /** Adds a sound button. Nothing plays or downloads before it is pressed. */
  music?: MusicLoop
}) {
  const ref = useRef<HTMLVideoElement>(null)
  const stopped = useRef(false)
  const [playing, setPlaying] = useState(false)
  const [poster, setPoster] = useState<string | undefined>(first ? `${clip}.webp` : undefined)

  useEffect(() => {
    const video = ref.current
    if (!video) return
    const base = small && window.matchMedia('(max-width: 639px)').matches ? small : clip
    const saver = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData
    stopped.current = Boolean(saver) || window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const near = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      setPoster(`${base}.webp`)
      if (!stopped.current || control) video.dataset.src = `${base}.mp4`
      near.disconnect()
    }, { rootMargin: '300px' })
    const seen = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return video.pause()
      if (stopped.current) return
      if (!video.src) video.src = `${base}.mp4`
      video.play().catch(() => { /* autoplay blocked: the picture stays */ })
    }, { threshold: 0.25 })
    near.observe(video)
    seen.observe(video)
    return () => { near.disconnect(); seen.disconnect() }
  }, [clip, small, control])

  // The music follows the video: paused, scrolled away or in a background tab means silent.
  const player = useRef<LoopPlayer | null>(null)
  const [sound, setSound] = useState<'off' | 'loading' | 'on' | 'failed'>('off')
  useEffect(() => {
    const follow = () => { player.current?.[sound === 'on' && playing && !document.hidden ? 'play' : 'pause']() }
    follow()
    document.addEventListener('visibilitychange', follow)
    return () => document.removeEventListener('visibilitychange', follow)
  }, [sound, playing])
  useEffect(() => () => { player.current?.close(); player.current = null }, [])

  async function toggleSound() {
    if (!music || sound === 'loading') return
    if (sound === 'on') return setSound('off')
    if (ref.current?.paused) toggle()
    if (!player.current) {
      setSound('loading')
      player.current = startLoop(music)
      if (!await player.current.ready) { player.current?.close(); player.current = null; return setSound('failed') }
    }
    setSound('on')
  }

  function toggle() {
    const video = ref.current
    if (!video) return
    stopped.current = !video.paused
    if (!video.paused) return video.pause()
    if (!video.src && video.dataset.src) video.src = video.dataset.src
    video.play().catch(() => {})
  }

  return (
    <>
      <video ref={ref} poster={poster} muted loop playsInline preload="none" aria-label={label} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} className={className} />
      {(control || music) && (
        <div className="absolute right-3 top-3 z-20 flex gap-2 sm:right-5 sm:top-5">
          {music && (
            <button type="button" onClick={toggleSound} aria-pressed={sound === 'on'} aria-label={sound === 'on' ? '關掉音樂' : '打開音樂'} className={sound === 'on' ? ROUND : `${ROUND} !w-auto gap-2 px-4 text-[15px] font-bold`}>
              {sound === 'on' ? <Volume2 size={18} aria-hidden="true" /> : sound === 'loading' ? <LoaderCircle size={18} className="motion-safe:animate-spin" aria-hidden="true" /> : <VolumeX size={18} aria-hidden="true" />}
              {sound !== 'on' && <span>{sound === 'failed' ? '再試一次' : '開音樂'}</span>}
            </button>
          )}
          {control && <button type="button" onClick={toggle} aria-label={playing ? '暫停影片' : '播放影片'} className={ROUND}>{playing ? <Pause size={18} aria-hidden="true" /> : <Play size={18} aria-hidden="true" />}</button>}
        </div>
      )}
    </>
  )
}
