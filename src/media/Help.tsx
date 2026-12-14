import { useCallback, useRef, useState, type SyntheticEvent } from 'react'
import Image from 'next/image'
import { ChevronRight, CirclePlay, Headphones, Pause, Play, RotateCcw } from 'lucide-react'
import { Info } from '@/components/common'
import type { Concept } from '@/content/catalog'
import { clips } from '@/content/clips'
import timing from '@/content/timing.json'
import audio from '@/content/audio.json'

export function clock(time: number) {
  const total = Math.floor(time)
  return Math.floor(total / 60) + ':' + String(total % 60).padStart(2, '0')
}
export function VideoLink({ m }: { m: number }) {
  const clip = clips[m - 1]
  return (
    <a className="videoLink noprint" href={'#videos/' + m}>
      <span className="miniScene">
        <Image unoptimized width={108} height={72} src={'/media/m' + m + '-0.webp'} alt="" />
        <CirclePlay size={26} />
      </span>
      <span>
        <small>Video del módulo · {clock(Math.ceil(timing[m - 1][5]))}</small>
        <strong>{clip.title}</strong>
      </span>
      <ChevronRight size={18} />
    </a>
  )
}

// Mantener el punto de lectura aun cuando se cambia el medio o no hay conexión.
export function usePlayback(duration: number, src: string) {
  const media = useRef<HTMLMediaElement | null>(null)
  // Algunos reproductores nativos evitan el service worker al pedir rangos.
  // Si ya existe una copia, usala también en esos navegadores.
  const [error, setError] = useState(false)
  const mount = useCallback(
    (node: HTMLMediaElement | null) => {
      if (!node) return
      media.current = node
      let local = ''
      let disposed = false
      const recover = async () => {
        if (local || !('caches' in window)) return
        const cached = await caches.match(src)
        if (!cached) return
        const blob = await cached.blob()
        if (disposed || !node.error) return
        local = URL.createObjectURL(blob)
        node.src = local
        await node.play()
        setError(false)
      }
      const fallback = () => {
        void recover().catch(() => setError(true))
      }
      node.addEventListener('error', fallback)
      return () => {
        disposed = true
        node.removeEventListener('error', fallback)
        node.pause()
        if (local) URL.revokeObjectURL(local)
        media.current = null
      }
    },
    [src],
  )
  const [time, setTime] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [speed, setSpeed] = useState(1)
  const pending = useRef<number | null>(null)
  const requested = useRef<string | null>(null)
  const ensureCopy = () => {
    if (requested.current === src || !('caches' in window) || !navigator.serviceWorker?.controller)
      return
    requested.current = src
    caches
      .match(src)
      .then(async (cached) => {
        if (!cached) {
          const response = await fetch(src)
          if (!response.ok) throw new Error('No se pudo guardar el archivo')
          await response.blob()
        }
      })
      .catch(() => {
        requested.current = null
      })
  }
  const seek = (value: number) => {
    const current = media.current
    setTime(value)
    if (current && current.readyState > 0 && !current.error) {
      pending.current = null
      current.currentTime = value
    } else pending.current = value
  }
  function prepare() {
    media.current?.pause()
    pending.current = time
    setPlaying(false)
    setError(false)
  }
  const play = (from?: number) => {
    const current = media.current
    if (!current) return
    if (!current.paused && !current.error) {
      current.pause()
      return
    }
    if (current.error) {
      pending.current = time
      current.load()
    }
    if (from !== undefined) seek(from)
    else if (time >= duration - 0.02 || current.ended) seek(0)
    ensureCopy()
    current.playbackRate = speed
    setError(false)
    current.play().catch((e) => {
      if (current === media.current && e.name !== 'AbortError') setError(true)
    })
  }
  const events = {
    preload: 'none',
    src,
    ref: mount,

    onPlay: () => setPlaying(true),
    onPause: () => setPlaying(false),
    onEnded: () => {
      setPlaying(false)
      setTime(duration)
    },
    onLoadedMetadata: ({ currentTarget: el }: SyntheticEvent<HTMLMediaElement>) => {
      if (pending.current !== null) {
        el.currentTime = pending.current
        pending.current = null
      }
      el.playbackRate = speed
    },
    onTimeUpdate: ({ currentTarget: el }: SyntheticEvent<HTMLMediaElement>) => {
      if (!el.paused) ensureCopy()
      if (pending.current === null) setTime(Math.min(duration, el.currentTime))
    },
    onError: () => {
      setError(true)
      setPlaying(false)
    },
  } as const
  const controls = (
    <div className="mediaBar">
      <button
        className="listen"
        onClick={() => play()}
        aria-label={playing ? 'Pausar' : time >= duration ? 'Volver a reproducir' : 'Reproducir'}
      >
        {playing ? (
          <Pause size={17} fill="currentColor" />
        ) : time >= duration ? (
          <RotateCcw size={18} />
        ) : (
          <Play size={17} fill="currentColor" />
        )}
      </button>
      <span>{clock(time)}</span>
      <input
        type="range"
        aria-label="Posición de reproducción"
        aria-valuetext={clock(time)}
        min={0}
        max={duration}
        step={0.01}
        value={time}
        onChange={(e) => seek(Number(e.target.value))}
      />
      <span>{clock(Math.ceil(duration))}</span>
      <select
        value={speed}
        aria-label="Velocidad de reproducción"
        onChange={(e) => {
          const value = Number(e.target.value)
          setSpeed(value)
          if (media.current) media.current.playbackRate = value
        }}
      >
        {[0.75, 1, 1.25, 1.5, 2].map((n) => (
          <option value={n} key={n}>
            {String(n).replace('.', ',')}×
          </option>
        ))}
      </select>
    </div>
  )
  return { time, playing, play, seek, prepare, events, controls, error, media }
}

const lengths: Record<string, number[]> = audio
export function Narration({ c }: { c: Concept }) {
  const [split, duration] = lengths[c.id]
  const playback = usePlayback(duration, '/media/a' + c.id + '.mp3')
  const { time, playing, events, controls, error } = playback
  return (
    <>
      <div className="voiceNote noprint">
        <button className="link" onClick={() => playback.play()}>
          <Headphones size={18} />
          {playing ? 'Pausar explicación' : 'Escuchar explicación'}
        </button>
        <audio {...events} aria-label={'Explicación de ' + c.term} />
        {controls}
        {error && (
          <small role="status">
            El audio no se pudo cargar. Volvé a intentar con conexión o seguí la lectura.
          </small>
        )}
      </div>
      <p className={'lead voiceText' + (playing && time < split ? ' speaking' : '')}>{c.easy}</p>
      <Info>
        <div className="row between">
          <b>Imaginate esta situación</b>
          <button
            className="link noprint"
            onClick={() => {
              if (playing) playback.seek(split)
              else playback.play(split)
            }}
          >
            <CirclePlay size={17} /> Escuchar ejemplo
          </button>
        </div>
        <p className={'voiceText' + (playing && time >= split ? ' speaking' : '')}>{c.example}</p>
      </Info>
    </>
  )
}
