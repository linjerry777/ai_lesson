// Gapless background loop. An <audio loop> leaves a small hole at the join, so the
// file is decoded and looped by sample. Call startLoop from a click: browsers block sound otherwise.
export interface MusicLoop { src: string; /** Seconds: loop from `start` for `length`. */ start: number; length: number }
export interface LoopPlayer { ready: Promise<boolean>; play: () => void; pause: () => void; close: () => void }

/** Made by jerry-ai-kits/scripts/shop_music.py (our own sounds, no licence needed). */
export const FIGHT_MUSIC: MusicLoop = { src: '/shop/clips/hero-fight.mp3', start: 0.1, length: 27.03964 }

const VOLUME = 0.5

export function startLoop({ src, start, length }: MusicLoop): LoopPlayer {
  const audio = new AudioContext()
  const gain = audio.createGain()
  gain.gain.value = 0
  gain.connect(audio.destination)
  let closed = false
  let timer: ReturnType<typeof setTimeout> | undefined
  const fade = (to: number, seconds: number) => {
    gain.gain.cancelScheduledValues(audio.currentTime)
    gain.gain.setTargetAtTime(to, audio.currentTime, seconds / 3)
  }
  const load = async () => {
    try {
      const response = await fetch(src)
      if (!response.ok) return false
      const buffer = await audio.decodeAudioData(await response.arrayBuffer())
      if (closed) return false
      const source = audio.createBufferSource()
      source.buffer = buffer
      source.loop = true
      source.loopStart = start
      source.loopEnd = start + length
      source.connect(gain)
      source.start(0, start)
      return true
    } catch { return false }
  }
  return {
    ready: load(),
    play() { clearTimeout(timer); if (closed) return; void audio.resume(); fade(VOLUME, 0.25) },
    pause() { clearTimeout(timer); if (closed) return; fade(0, 0.2); timer = setTimeout(() => { if (!closed) void audio.suspend() }, 350) },
    close() { closed = true; clearTimeout(timer); void audio.close() },
  }
}
