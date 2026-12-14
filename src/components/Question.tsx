import { useState } from 'react'
import { OralInput, OralReport, Recording, type OralControls } from './Oral'
import { checkOral, responseText } from '@/lib/oral'
import { useApp, levelNames, Info } from './common'
import { record, attempt } from '@/lib/learning'
import { applied, type Item, types } from '@/lib/bank'
export function Prompt({ q }: { q: Item }) {
  return (
    <>
      <div className="row">
        <span className="eyebrow">
          {types[q.kind]} · {levelNames[q.level]}
        </span>
        {q.kind === 'case' && <small>{q.source ? 'Estudio documentado' : 'Caso hipotético'}</small>}
      </div>
      <p className="lead" style={{ whiteSpace: 'pre-line' }}>
        {q.prompt}
      </p>
    </>
  )
}
export function Answers({
  q,
  answer,
  options,
  select,
  locked = false,
  voice,
}: {
  q: Item
  answer: string
  options: string[]
  select: (v: string) => void
  locked?: boolean
  voice?: OralControls
}) {
  if (q.kind === 'oral' && voice)
    return locked ? null : <OralInput key={q.id} {...voice} answer={answer} select={select} />
  return options.length ? (
    <div className="stack options">
      {options.map((v, i) => (
        <button
          key={v}
          disabled={locked}
          aria-pressed={answer === v}
          onClick={() => select(v)}
          className={
            'option' +
            (locked && v === q.correct ? ' right' : locked && answer === v ? ' miss' : '')
          }
        >
          <b>{String.fromCharCode(65 + i)}</b>
          <span>
            {v}
            {locked && v === q.correct ? ' · Correcta' : ''}
            {locked && answer === v ? ' · Tu respuesta' : ''}
          </span>
        </button>
      ))}
    </div>
  ) : (
    <div className="stack">
      <textarea
        disabled={locked}
        maxLength={4000}
        value={answer}
        aria-label="Tu respuesta"
        onChange={(e) => select(e.target.value)}
        placeholder="Desarrollá tu respuesta y justificá con un ejemplo"
      />
    </div>
  )
}
export function Review({
  q,
  answer,
  ok,
  assess,
  audio,
}: {
  q: Item
  answer: string
  ok?: boolean
  assess?: (value: boolean) => void
  audio?: Blob
}) {
  const open = !q.options.length
  const oral = q.kind === 'oral'
  return (
    <div className="stack review">
      <div className={'feedback' + (ok === false ? ' wrong' : '')} role="status">
        <h3>
          {ok === undefined
            ? 'Compará con el modelo'
            : oral
              ? ok
                ? 'Objetivo alcanzado según la rúbrica'
                : 'Respuesta para reforzar'
              : ok
                ? '¡Bien hecho!'
                : 'Este concepto necesita práctica'}
        </h3>
        <p>
          <b>Tu respuesta</b> · {(oral ? responseText(answer).trim() : answer) || 'Sin responder'}
        </p>
        {audio && <Recording audio={audio} />}
        <p>
          <b>{open ? 'Modelo orientativo' : 'Respuesta correcta'}</b> · {q.correct}
        </p>
      </div>
      {oral ? (
        <OralReport q={q} answer={answer} />
      ) : open ? (
        <Info>
          <h3>Rúbrica de autoevaluación</h3>
          <p>1. ¿Ubicaste {q.c.term} y su marco teórico sin confundir autores?</p>
          <p>2. ¿Explicaste con tus palabras la relación central del modelo?</p>
          <p>3. ¿Justificaste lo que afirmás con la situación o con un ejemplo pertinente?</p>
          <p>
            Marcá «Logrado» si cumpliste los tres criterios. Si faltó fundamentación, elegí
            reforzar.
          </p>
        </Info>
      ) : (
        <>
          <p>{q.why}</p>
          {q.options.map((v) => (
            <p key={v}>
              <b>
                {v === q.correct ? '✓' : '×'} {v}
              </b>{' '}
              · {q.notes[v]}
            </p>
          ))}
        </>
      )}
      {assess && !oral && (
        <div className="row">
          <button className="btn secondary" onClick={() => assess(false)}>
            Necesito reforzar
          </button>
          <button className="btn" onClick={() => assess(true)}>
            Logrado
          </button>
        </div>
      )}
      {ok === false && ['5-16', '7-16'].includes(q.c.id) && (
        <Info>
          <b>¿Interiorización o zona de desarrollo próximo?</b>
          <p>
            Si te preguntan cómo una consigna compartida llega a guiar la propia acción, explicá la
            interiorización. Si comparan qué logra alguien sin ayuda y con ella, identificá la ZDP.
          </p>
          <a className="link" href="#sesion/contraste">
            Practicar esta diferencia →
          </a>
        </Info>
      )}
      <details>
        <summary>Error frecuente y corrección</summary>
        <p>Evitar «{q.c.error}»</p>
        <p>{q.c.theory}</p>
      </details>
      <small>
        {q.c.author} ·{' '}
        {q.source ? (
          <a className="link" target="_blank" rel="noreferrer" href={q.source}>
            {q.ref} ↗
          </a>
        ) : (
          q.ref
        )}{' '}
        ·{' '}
        <a className="link" href={'#tema/' + q.c.id}>
          Revisar concepto
        </a>
      </small>
    </div>
  )
}
export function Question({ q, next }: { q: Item; next?: (ok: boolean) => void }) {
  const { save } = useApp()
  const [answer, choose] = useState(''),
    [show, reveal] = useState(false),
    [ok, mark] = useState<boolean>(),
    [conf, set] = useState(2)
  const [audio, storeAudio] = useState<Blob>()
  const [busy, onBusy] = useState(false)
  function score(good: boolean) {
    mark(good)
    save((p) => record(p, attempt(q.c, good, q.id, q.level, conf, applied(q))))
  }
  return (
    <div className="stack">
      <Prompt q={q} />
      <Answers
        q={q}
        options={q.options}
        select={choose}
        answer={answer}
        locked={show}
        voice={{ audio, storeAudio, onBusy }}
      />
      {!show ? (
        <>
          <label>
            Confianza
            <select value={conf} onChange={(e) => set(+e.target.value)}>
              <option value={0}>Estoy adivinando</option>
              <option value={1}>Tengo dudas</option>
              <option value={2}>Creo que lo sé</option>
              <option value={3}>Puedo explicarlo</option>
            </select>
          </label>
          <button
            className="btn"
            disabled={busy || !answer.trim()}
            onClick={() => {
              reveal(true)
              if (q.kind === 'oral') score(checkOral(q.c.id, answer).ok)
              else if (q.options.length) score(answer === q.correct)
            }}
          >
            {q.kind === 'oral'
              ? 'Verificar respuesta'
              : q.options.length
                ? 'Comprobar'
                : 'Ver respuesta modelo'}
          </button>
        </>
      ) : (
        <Review
          q={q}
          audio={audio}
          answer={answer}
          ok={ok}
          assess={ok === undefined ? score : undefined}
        />
      )}
      {ok !== undefined && next && (
        <button className="btn" onClick={() => next(ok)}>
          Continuar
        </button>
      )}
    </div>
  )
}
