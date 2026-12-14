import Image from 'next/image'
import { useRef, useState, useSyncExternalStore } from 'react'
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  CirclePlay,
  Clapperboard,
  Headphones,
  Maximize,
  Play,
  Subtitles,
  Volume2,
  VolumeX,
} from 'lucide-react'
import { Head, useApp } from '@/components/common'
import { byId, modules } from '@/content/catalog'
import { clips, type Clip } from '@/content/clips'
import timing from '@/content/timing.json'
import { attempt, record } from '@/lib/learning'
import { clock, usePlayback } from './Help'

const cover = [0, 1, 0, 2, 3, 2, 1, 1]
const still = (id: number, step: number) => '/media/m' + id + '-' + step + '.webp'
const predictions = [
  'Si Sofía sigue pensando en los errores al acostarse, ¿qué podría pasar al día siguiente?',
  'Antes de reenviar el aviso, ¿con qué otra fuente lo compararías?',
  'Si nadar no alcanza para clasificar a la ballena, ¿qué dato usarías?',
  'Si la respuesta es correcta, ¿la persona podría traducir la pregunta? ¿Por qué?',
  '¿Qué podría hacer el nene la próxima vez que quiera la pelota?',
  '¿Una medición inesperada alcanza para abandonar un paradigma? ¿Qué más tendría que pasar?',
  '¿Qué número sigue después de 18? ¿Qué cambió con la pregunta de la docente?',
  '¿Qué idea sobre cómo aprendemos podría seguir vigente pese al cambio de modelo?',
]
function watchMotion(listener: () => void) {
  const media = window.matchMedia('(prefers-reduced-motion: reduce)')
  media.addEventListener('change', listener)
  return () => media.removeEventListener('change', listener)
}

function Credits() {
  return (
    <details className="prose videoCredits">
      <summary>Acerca de los audios y el uso sin conexión</summary>
      <p>
        Las narraciones de las fichas y los videos se generaron con la voz sintética argentina{' '}
        <a
          href="https://huggingface.co/rhasspy/piper-voices/blob/main/es/es_AR/daniela/high/MODEL_CARD"
          target="_blank"
          rel="noreferrer"
        >
          Daniela de Piper
        </a>
        , entrenada por larcanio con el conjunto{' '}
        <a href="https://www.openslr.org/61/" target="_blank" rel="noreferrer">
          OpenSLR 61
        </a>{' '}
        (
        <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">
          CC BY-SA 4.0
        </a>
        ). Puede haber variaciones de pronunciación.
      </p>
      <p>
        Los ejemplos y dibujos son didácticos. Podés recorrer las imágenes y leer el guion sin
        reproducir los archivos. Al reproducir un audio o video con conexión, la aplicación intenta
        conservarlo en este navegador. El espacio disponible y las actualizaciones pueden afectar la
        copia.
      </p>
    </details>
  )
}
function Catalog() {
  const { p } = useApp()
  return (
    <>
      <Head
        title="Videoclases"
        sub="Ocho casos animados para entender la teoría. Elegí uno, explorá las escenas y probá lo que aprendiste."
      />
      <div className="filmGrid">
        {clips.map(({ id, title, intro }) => {
          const solved = p.attempts.some((a) => a.q === 'video-' + id && a.ok)
          return (
            <a key={id} href={'#videos/' + id} className="film">
              <div className="filmCover">
                <Image unoptimized width={780} height={520} src={still(id, cover[id - 1])} alt="" />
                <span className="filmTime">
                  <Play size={12} fill="currentColor" /> {clock(Math.ceil(timing[id - 1][5]))}
                </span>
              </div>
              <div className="filmCopy">
                <small>
                  Módulo {id} · {modules[id - 1][0]}
                </small>
                <h2>{title}</h2>
                <p>{intro}</p>
                <strong className="link">
                  {solved ? (
                    <>
                      <CheckCircle2 size={18} /> Desafío resuelto
                    </>
                  ) : (
                    <>
                      <CirclePlay size={18} /> Ver clase
                    </>
                  )}
                </strong>
              </div>
            </a>
          )
        })}
      </div>
      <Credits />
    </>
  )
}

const takeaways = [
  'El error de hoy puede aumentar la preocupación de esta noche. Esa preocupación vuelve a afectar el sueño y, con él, la atención de mañana.',
  'Mateo pasa de repetir un titular a justificar a quién le corresponde el aviso. La fecha, el lugar y la fuente cambian lo que puede afirmar.',
  'Sumar peces mantiene el criterio inicial. Reclasificar a la ballena exige cambiarlo y permite explicar también el caso del delfín.',
  'Desde afuera vemos una respuesta correcta. Desde adentro, lo único que podemos confirmar es que se siguieron reglas para combinar signos.',
  'La mano extendida empieza como un intento de agarrar. La respuesta del adulto permite que el nene la use después para comunicar un pedido.',
  'Revisar una medición mantiene el paradigma. Una crisis puede abrirse cuando la comunidad empieza a dudar del marco que guía esas mediciones.',
  'Compará lo que Sofía resolvió sola con lo que pudo resolver con una pista. La distancia entre esos desempeños indica su zona de desarrollo próximo.',
  'La computadora introduce operaciones internas en la explicación. Para Pozo, en el modelo analizado persiste la idea de aprender por asociación.',
]
const compareSteps = [
  [0, 3],
  [1, 4],
  [1, 3],
  [2, 3],
  [0, 3],
  [2, 3],
  [1, 3],
  [0, 4],
]

function Comparison({ clip }: { clip: Clip }) {
  const { id, frames } = clip
  return (
    <details className="comparison">
      <summary>Compará dos escenas</summary>
      <div className="paired">
        {compareSteps[id - 1].map((i) => (
          <figure key={i}>
            <Image width={300} height={200} unoptimized src={still(id, i)} alt="" />
            <figcaption>
              <small>Escena {i + 1}</small>
              {frames[i].cue}
            </figcaption>
          </figure>
        ))}
      </div>
      <p>{takeaways[id - 1]}</p>
    </details>
  )
}

function Challenge({ clip }: { clip: Clip }) {
  const { save } = useApp()
  const [response, choose] = useState<number>()
  const { id, check, related } = clip
  const correct = response === check.correct
  return (
    <section className="panel stack" id="desafio" tabIndex={-1}>
      <span className="eyebrow">Desafío · Aplicá la idea</span>
      <h2>{check.prompt}</h2>
      <div className="stack options">
        {check.options.map((option, i) => (
          <button
            key={option}
            className={
              'option' +
              (response === undefined
                ? ''
                : i === check.correct
                  ? ' right'
                  : response === i
                    ? ' miss'
                    : '')
            }
            disabled={response !== undefined}
            onClick={() => {
              choose(i)
              const ok = i === check.correct
              const event = attempt(byId(related[0])!, ok, 'video-' + id, 3, ok ? 2 : 1, true)
              save((prev) => record(prev, event))
            }}
          >
            <b>{String.fromCharCode(65 + i)}</b>
            {option}
          </button>
        ))}
      </div>
      {response !== undefined && (
        <div role="status" className={'feedback' + (correct ? '' : ' wrong')}>
          <b>
            {correct
              ? '¡Bien pensado!'
              : 'Revisá la opción ' + String.fromCharCode(65 + check.correct) + '.'}
          </b>
          <p>{check.explain}</p>
        </div>
      )}
      <div className="row between">
        <a className="link" href={'#estudiar/' + id}>
          <BookOpen size={18} /> Estudiar módulo {id}
        </a>
        {id < clips.length ? (
          <a className="btn" href={'#videos/' + (id + 1)}>
            Siguiente video <ArrowRight size={18} />
          </a>
        ) : (
          <a className="btn" href="#practicar">
            Seguir practicando <ArrowRight size={18} />
          </a>
        )}
      </div>
    </section>
  )
}

function Player({ clip }: { clip: Clip }) {
  const { p } = useApp()
  const { id, frames } = clip
  const starts = timing[id - 1]
  const duration = starts[frames.length]
  const preferStatic = useSyncExternalStore(
    watchMotion,
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    () => false,
  )
  const [choice, setChoice] = useState<boolean>()
  const video = choice ?? (p.motion && !preferStatic)
  const [muted, mute] = useState(false)
  const [captions, caption] = useState(false)
  const [guide, guideMe] = useState(false)
  const [thinking, think] = useState(false)
  const [jumped, jump] = useState(false)
  const start = '/media/m' + id
  const playback = usePlayback(duration, start + (video ? '.mp4' : '.mp3'))
  const { events, time, playing, play, controls, seek, prepare, media, error } = playback
  const stage = useRef<HTMLDivElement>(null)
  const step = Math.min(frames.length - 1, starts.filter((v) => v <= time).length - 1)
  const frame = frames[step]
  const askAt = starts[3] - 0.32
  const changeMode = (v: boolean) => {
    if (v === video) return
    prepare()
    setChoice(v)
    jump(true)
  }
  const goTo = (n: number) => {
    think(false)
    jump(!playing)
    seek(starts[n] + 0.02)
  }
  const track = {
    ...events,
    muted,
    onPlay: () => {
      events.onPlay()
      jump(false)
      think(false)
    },
    onTimeUpdate: (e: React.SyntheticEvent<HTMLMediaElement>) => {
      const el = e.currentTarget
      if (
        guide &&
        !el.paused &&
        !el.seeking &&
        time < askAt &&
        el.currentTime >= askAt &&
        el.currentTime < askAt + 1
      ) {
        el.pause()
        seek(askAt)
        think(true)
        return
      }
      events.onTimeUpdate(e)
    },
  }
  const expand = () => {
    if (document.fullscreenElement) {
      void document.exitFullscreen()
      return
    }
    if (stage.current?.requestFullscreen) void stage.current.requestFullscreen().catch(() => {})
    else
      (
        media.current as HTMLVideoElement & { webkitEnterFullscreen?: () => void }
      )?.webkitEnterFullscreen?.()
  }
  return (
    <>
      <div className="two cinema">
        <div className="stack">
          <div className="movie" ref={stage}>
            <div className="moviePicture">
              {video ? (
                <video {...track} playsInline poster={still(id, 0)} aria-label={clip.title}>
                  <track kind="captions" srcLang="es" src={start + '.vtt'} label="Español" />
                </video>
              ) : (
                <audio {...track} aria-label={clip.title} />
              )}
              {(!video || jumped || error) && (
                <Image unoptimized width={780} height={520} src={still(id, step)} alt={frame.cue} />
              )}
              <button
                className="movieTap"
                aria-label={playing ? 'Pausar clase' : 'Reproducir clase'}
                onClick={() => play()}
              >
                {!playing && (
                  <span>
                    <Play size={25} fill="currentColor" aria-hidden="true" />
                  </span>
                )}
              </button>
              {thinking && (
                <div role="status" className="pauseCard">
                  <strong>Antes de seguir…</strong>
                  <p>{predictions[id - 1]}</p>
                  <button className="btn" onClick={() => play()}>
                    Descubrir qué pasa <ArrowRight size={18} />
                  </button>
                </div>
              )}
            </div>
            {captions && <div className="movieSub">{frame.line}</div>}
            <div
              className="movieControls"
              onChange={(e) => {
                if ((e.target as HTMLInputElement).type === 'range') {
                  think(false)
                  jump(!playing)
                }
              }}
            >
              {controls}
              <div className="row between">
                <div className="modeSwitch">
                  <button onClick={() => changeMode(true)} aria-pressed={video}>
                    <Clapperboard size={16} />
                    Video
                  </button>
                  <button onClick={() => changeMode(false)} aria-pressed={!video}>
                    <Headphones size={16} />
                    Audio y láminas
                  </button>
                </div>
                <div className="movieExtras">
                  <button
                    aria-label={muted ? 'Activar sonido' : 'Silenciar'}
                    title={muted ? 'Activar sonido' : 'Silenciar'}
                    onClick={() => mute(!muted)}
                  >
                    {muted ? <VolumeX /> : <Volume2 />}
                  </button>
                  <button
                    aria-label="Subtítulos"
                    title="Subtítulos"
                    aria-pressed={captions}
                    onClick={() => caption(!captions)}
                  >
                    <Subtitles />
                  </button>
                  <button aria-label="Pantalla completa" title="Pantalla completa" onClick={expand}>
                    <Maximize />
                  </button>
                </div>
              </div>
            </div>
          </div>
          {error && (
            <div className="notice" role="status">
              No se pudo reproducir. Probá con conexión o seguí con las láminas y el texto.
            </div>
          )}
          <div className="panel stack movieText">
            <div className="row between">
              <span className="eyebrow">
                Escena {step + 1} de {frames.length}
              </span>
              <div className="row">
                <button
                  className="icon"
                  disabled={step === 0}
                  aria-label="Escena anterior"
                  onClick={() => goTo(step - 1)}
                >
                  <ChevronLeft />
                </button>
                <button
                  className="icon"
                  disabled={step === frames.length - 1}
                  aria-label="Escena siguiente"
                  onClick={() => goTo(step + 1)}
                >
                  <ChevronRight />
                </button>
              </div>
            </div>
            <h2>{frame.cue}</h2>
            <p>{frame.line}</p>
          </div>
        </div>
        <div className="stack">
          <section className="panel chapters">
            <div className="row between">
              <h2>Escenas</h2>
              <small>{Math.ceil(duration)} s</small>
            </div>
            {frames.map((f, i) => (
              <button
                key={f.title}
                onClick={() => {
                  goTo(i)
                  if (stage.current && stage.current.getBoundingClientRect().bottom < 120)
                    stage.current.scrollIntoView({ block: 'center' })
                }}
                aria-current={step === i ? 'step' : undefined}
              >
                <Image unoptimized width={75} height={50} alt="" src={still(id, i)} />
                <span>
                  <small>{clock(starts[i])}</small>
                  <strong>{f.title}</strong>
                </span>
              </button>
            ))}
            <label>
              <input
                type="checkbox"
                checked={guide}
                onChange={(e) => {
                  guideMe(e.target.checked)
                  think(false)
                }}
              />{' '}
              Pausa para pensar al final de la escena 3
            </label>
          </section>
          <button
            className={'btn ' + (time < duration ? 'secondary' : '')}
            onClick={() => {
              media.current?.pause()
              document.getElementById('desafio')?.focus()
            }}
          >
            Resolver el desafío <ArrowRight size={18} />
          </button>
          <details>
            <summary>Transcripción completa</summary>
            <div className="stack">
              {frames.map((f, i) => (
                <div key={f.title}>
                  <button
                    className="link"
                    onClick={() => {
                      goTo(i)
                      stage.current?.scrollIntoView({ block: 'center' })
                    }}
                  >
                    {clock(starts[i])} · {f.title}
                  </button>
                  <p>{f.line}</p>
                </div>
              ))}
            </div>
          </details>
        </div>
      </div>
    </>
  )
}

export default function Videos({ id }: { id: number }) {
  const clip = clips[id - 1]
  if (!clip) return <Catalog />
  return (
    <>
      <Head back="videos" label="Todas las videoclases" title={clip.title} sub={clip.intro}>
        <a className="pill" href={'#estudiar/' + id}>
          Módulo {id} · {modules[id - 1][0]}
        </a>
      </Head>
      <Player clip={clip} />
      <div className="two application">
        <Challenge clip={clip} />
        <section className="panel stack">
          <h2>Ideas del video</h2>
          <Comparison clip={clip} />
          <div className="row">
            {clip.related.map((ref) => (
              <a className="pill" href={'#tema/' + ref} key={ref}>
                {byId(ref)!.term}
              </a>
            ))}
          </div>
          <a className="link" href="#videos">
            Explorar las videoclases <ArrowRight size={16} />
          </a>
        </section>
      </div>
      <Credits />
    </>
  )
}
