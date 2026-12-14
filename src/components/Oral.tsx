import { useEffect, useRef, useState } from 'react'
import {
  CheckCircle2,
  CircleDashed,
  FileAudio,
  LockKeyhole,
  Mic,
  Square,
  Trash2,
  TriangleAlert,
} from 'lucide-react'
import { checkOral } from '@/lib/oral'
import { transcribe } from '@/lib/transcribe'
import type { Item } from '@/lib/bank'

export function Recording({ audio }: { audio: Blob }) {
  const audioRef = useRef<HTMLAudioElement>(null)
  useEffect(() => {
    const player = audioRef.current
    if (!player) return
    const url = URL.createObjectURL(audio)
    player.src = url
    return () => {
      player.pause()
      player.removeAttribute('src')
      URL.revokeObjectURL(url)
    }
  }, [audio])
  return (
    <audio
      className="oralAudio"
      aria-label="Escuchar mi grabación"
      ref={audioRef}
      controls
      preload="metadata"
    />
  )
}

type Phase = 'idle' | 'request' | 'recording' | 'saving' | 'transcribing'
export type OralControls = {
  audio?: Blob
  storeAudio: (blob?: Blob) => void
  onBusy: (value: boolean) => void
}

function elapsed(seconds: number) {
  return Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0')
}

export function OralInput({
  audio,
  storeAudio,
  onBusy,
  answer,
  select,
}: OralControls & {
  answer: string
  select: (text: string) => void
}) {
  const [phase, change] = useState<Phase>('idle')
  const [seconds, count] = useState(0)
  const [warn, notify] = useState('')
  const [percent, progress] = useState(-1)
  const [draft, preview] = useState('')
  const session = useRef<AbortController | null>(null)
  const recorder = useRef<MediaRecorder | null>(null)
  const busy = phase !== 'idle'
  useEffect(() => {
    onBusy(busy || !!draft)
  }, [busy, draft, onBusy])
  function cancel() {
    session.current?.abort()
    session.current = null
    recorder.current = null
    change('idle')
  }
  useEffect(
    () => () => {
      session.current?.abort()
    },
    [],
  )
  useEffect(() => {
    if (phase !== 'recording') return
    const start = Date.now()
    const timer = window.setInterval(() => count(Math.floor((Date.now() - start) / 1000)), 500)
    return () => window.clearInterval(timer)
  }, [phase])
  async function record() {
    notify('')
    if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) {
      notify('Este navegador no permite grabar aquí. Podés escribir o usar el dictado del teclado.')
      return
    }
    const job = new AbortController()
    session.current = job
    change('request')
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const release = () =>
        stream.getTracks().forEach((track) => {
          if (track.readyState === 'live') track.stop()
        })
      if (job.signal.aborted) {
        release()
        return
      }
      job.signal.addEventListener('abort', release, { once: true })
      const writer = new MediaRecorder(stream)
      recorder.current = writer
      const chunks: Blob[] = []
      writer.ondataavailable = ({ data }) => {
        if (!job.signal.aborted && data.size) chunks.push(data)
      }
      writer.onerror = () => {
        if (job.signal.aborted) return
        cancel()
        notify('Se interrumpió la grabación. Intentá otra vez o escribí la respuesta.')
      }
      writer.onstop = () => {
        if (job.signal.aborted) return
        const blob = new Blob(chunks, { type: chunks[0]?.type || writer.mimeType })
        if (blob.size) storeAudio(blob)
        else notify('La grabación quedó vacía. Volvé a intentarlo.')
        cancel()
      }
      writer.start()
      count(0)
      change('recording')
    } catch (error) {
      if (job.signal.aborted) return
      cancel()
      const denied = error instanceof DOMException && error.name === 'NotAllowedError'
      notify(
        denied
          ? 'El micrófono está bloqueado. Permití el acceso en los ajustes del sitio o escribí tu respuesta.'
          : 'No se pudo abrir el micrófono. Revisá que esté conectado y disponible. También podés escribir.',
      )
    }
  }
  function insert(text: string) {
    select(text.slice(0, 4000))
    preview('')
    notify(
      text.length > 4000
        ? 'Se alcanzó el límite de 4000 caracteres. Revisá el final del texto.'
        : 'Transcripción lista. Revisá los nombres y las palabras antes de entregar.',
    )
  }
  async function convert() {
    if (!audio) return
    const job = new AbortController()
    session.current = job
    progress(-1)
    notify('')
    change('transcribing')
    try {
      const text = await transcribe(audio, job.signal, progress)
      if (job.signal.aborted) return
      if (!text)
        notify(
          'No se reconocieron palabras. Escuchá el audio y volvé a grabar o escribí lo que dijiste.',
        )
      else if (answer.trim()) preview(text)
      else insert(text)
    } catch {
      if (!job.signal.aborted)
        notify(
          'No se pudo transcribir. Revisá la conexión y el espacio disponible o escuchá el audio y escribí tu respuesta.',
        )
    } finally {
      if (!job.signal.aborted) cancel()
    }
  }
  return (
    <div className="stack oralAnswer">
      <div className="oralBox">
        <div className="row between">
          <strong className="row">
            <Mic size={19} /> Tu respuesta oral
          </strong>
          {phase === 'recording' && (
            <strong className="oralTime">
              <span /> Grabando · {elapsed(seconds)}
            </strong>
          )}
        </div>
        {phase === 'idle' && !audio && (
          <>
            <button className="btn" onClick={record}>
              <Mic size={18} /> Grabar respuesta
            </button>
            <small>
              Grabá y después tocá «Transcribir». También podés escribir directamente en el
              recuadro.
            </small>
          </>
        )}
        {phase === 'request' && (
          <div className="row">
            <span role="status">Esperando permiso del micrófono…</span>
            <button className="link" onClick={cancel}>
              Cancelar
            </button>
          </div>
        )}
        {phase === 'recording' && (
          <div className="row">
            <button
              className="btn"
              onClick={() => {
                const writer = recorder.current
                if (writer?.state === 'recording') {
                  change('saving')
                  writer.stop()
                  writer.stream.getTracks().forEach((track) => track.stop())
                }
              }}
            >
              <Square size={15} fill="currentColor" /> Detener grabación
            </button>
            <button className="link" onClick={cancel}>
              Descartar
            </button>
          </div>
        )}
        {phase === 'saving' && <span role="status">Preparando el audio…</span>}
        {audio && (
          <>
            <Recording audio={audio} />
            {phase === 'transcribing' ? (
              <>
                <div role="status">
                  {percent < 0
                    ? 'Preparando el reconocimiento de voz…'
                    : 'Transcribiendo · ' + percent + '%'}
                </div>
                <progress
                  value={percent < 0 ? undefined : percent}
                  max={100}
                  aria-label="Transcripción"
                />
                <button className="link" onClick={cancel}>
                  Cancelar transcripción
                </button>
              </>
            ) : draft ? (
              <div className="stack">
                <strong>Transcripción para revisar</strong>
                <p>{draft}</p>
                <div className="row">
                  <button className="btn" onClick={() => insert(answer.trim() + ' ' + draft)}>
                    Agregar al final
                  </button>
                  <button className="btn secondary" onClick={() => insert(draft)}>
                    Reemplazar texto
                  </button>
                  <button className="link" onClick={() => preview('')}>
                    Descartar transcripción
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="row between">
                  <button className="btn" onClick={convert}>
                    <FileAudio size={18} />
                    Transcribir
                  </button>
                  <button
                    className="link"
                    onClick={() => {
                      storeAudio(undefined)
                      notify('')
                    }}
                  >
                    <Trash2 size={16} /> Borrar audio
                  </button>
                </div>
                <small>
                  La primera transcripción descarga el motor de voz en español (aprox. 44 MB).
                </small>
              </>
            )}
          </>
        )}
        {warn && (
          <div role="status" className="oralNote">
            {warn}
          </div>
        )}
        <small className="voicePrivacy">
          <LockKeyhole size={15} /> El audio se procesa en tu dispositivo y se descarta al salir de
          la actividad o recargar.
        </small>
      </div>
      <label className="oralField">
        Tu respuesta
        <textarea
          value={answer}
          aria-label="Tu respuesta"
          disabled={busy || !!draft}
          maxLength={4000}
          onChange={(e) => select(e.target.value)}
          placeholder="Tu transcripción aparecerá acá. Podés escribir o corregir el texto antes de entregar."
        />
      </label>
      <div className="row between">
        <small>Solo se evalúa el texto del recuadro.</small>
        <small>{answer.length} / 4000</small>
      </div>
      {audio && !answer.trim() && !busy && (
        <p className="oralNote">
          Falta transcribir o escribir tu respuesta. Si entregás ahora, quedará en blanco.
        </p>
      )}
    </div>
  )
}

export function OralReport({ q, answer }: { q: Item; answer: string }) {
  const result = checkOral(q.c.id, answer)
  return (
    <section className="stack oralReport">
      <div className="row between">
        <h3>Revisión del oral</h3>
        <b>{result.found} de 3 ideas detectadas</b>
      </div>
      {result.blank ? (
        <div className="notice">
          No hay texto para evaluar. Grabá y transcribí o escribí tu explicación.
        </div>
      ) : result.copied ? (
        <div className="notice">
          El texto repite la pregunta. Explicá la relación con tus palabras.
        </div>
      ) : null}
      {result.conflict && (
        <div className="feedback wrong">
          <strong className="row">
            <TriangleAlert size={18} /> Posible contradicción
          </strong>
          <p>«{result.conflict}»</p>
          <p>Contrastá esta afirmación con el modelo. La respuesta queda para reforzar.</p>
        </div>
      )}
      {result.criteria.map(({ idea, evidence, tip }) => (
        <div className={'oralPoint' + (evidence ? ' present' : '')} key={idea}>
          {evidence ? <CheckCircle2 size={20} /> : <CircleDashed size={20} />}
          <div>
            <small>{evidence ? 'Detectada' : 'Por revisar'}</small>
            <strong>{idea}</strong>
            <p>{evidence ? '«' + evidence + '»' : tip}</p>
          </div>
        </div>
      ))}
      <small>
        La verificación busca relaciones y expresiones previstas para esta pregunta. Se alcanza el
        objetivo con las tres ideas y sin contradicciones detectadas. Puede omitir paráfrasis o
        interpretar mal una frase. Compará la devolución con el modelo.
      </small>
    </section>
  )
}
