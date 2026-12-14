'use client'

import { useEffect, useRef, useState } from 'react'
import {
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  GitCompare,
  MessagesSquare,
  Minus,
  Network,
  Plus,
  RotateCcw,
  Send,
  Rows3,
} from 'lucide-react'
import { byId, concepts, normal, search, topic, type Concept } from '@/content/catalog'
import { mastery } from '@/lib/learning'
import { Head, TopicSelect, Info, useApp, Favorite } from './common'
import './tools.css'

import { aliases, tie, neighbors } from '@/content/connections'

function Compare({ a, b }: { a: Concept; b: Concept }) {
  const relation = tie(a, b)
  return (
    <section className="stack">
      <div className="grid">
        {[a, b].map((c) => (
          <div key={c.id} className="pt-contrast stack">
            <small>
              {c.author} · {c.ref}
            </small>
            <h3>{c.term}</h3>
            <p>{c.easy}</p>
            <p>
              <strong>Ejemplo original. </strong>
              {c.example}
            </p>
            <a className="link" href={'#tema/' + c.id}>
              Ver explicación <ArrowUpRight size={16} />
            </a>
          </div>
        ))}
      </div>
      <Info>
        <strong>{relation.kind}</strong>
        <p>{relation.text}</p>
      </Info>
    </section>
  )
}

function MindMap({ start }: { start: Concept }) {
  const { p } = useApp()
  const [c, select] = useState(start)
  const [q, query] = useState('')
  const [m, filter] = useState(0)
  const [cards, showCards] = useState(false)
  useEffect(() => {
    showCards(window.innerWidth < 750)
  }, [])
  const [zoom, scale] = useState(100)
  const [compare, choose] = useState('')
  const board = useRef<HTMLDivElement>(null)
  const down = useRef<{
    x: number
    y: number
    left: number
    top: number
  } | null>(null)
  const connections = neighbors(c)
  const shown = search(q, topic(m))
  const partner = byId(compare) ?? connections[0]
  const studied = (v: Concept) => p.read.includes(v.id) || p.attempts.some((t) => t.id === v.id)
  function jump(v: Concept) {
    select(v)
    choose('')
    filter(0)
    query('')
  }
  function reset() {
    const el = board.current
    if (el)
      el.scrollTo(
        Math.max(0, (el.scrollWidth - el.clientWidth) / 2),
        Math.max(0, (el.scrollHeight - el.clientHeight) / 2),
      )
  }
  useEffect(reset, [c, zoom, cards])
  return (
    <>
      <Head
        title="Todo está conectado"
        sub="Elegí un concepto y seguí sus vínculos. Cada línea propone un recorrido de lectura."
      />
      <div className="stack">
        <div className="pt-filter">
          <input
            type="search"
            aria-label="Buscar en el mapa"
            placeholder="Buscar conceptos"
            value={q}
            onChange={(e) => query(e.target.value)}
          />
          <TopicSelect value={m} onChange={filter} />
          <button className="btn secondary" onClick={() => showCards(!cards)}>
            {cards ? <Network size={18} /> : <Rows3 size={18} />}{' '}
            {cards ? 'Ver red' : 'Ver tarjetas'}
          </button>
        </div>
        {q.trim() || m > 0 ? (
          <div className="list pt-results">
            <div className="row between">
              <strong role="status">
                {shown.length ? shown.length + ' resultados' : 'Sin resultados. Probá otro tema.'}
              </strong>
              <button
                className="link"
                onClick={() => {
                  query('')
                  filter(0)
                }}
              >
                Limpiar filtros
              </button>
            </div>
            {shown.map((v) => (
              <button className="pt-choice" key={v.id} onClick={() => jump(v)}>
                {v.term}
                <small>
                  {v.author} · {mastery(p, v.id)}
                </small>
              </button>
            ))}
          </div>
        ) : null}
        <div className="two">
          <div className="list pt-view">
            {!cards && (
              <div className="row between pt-toolbar">
                <small>Arrastrá el fondo o usá las flechas</small>
                <div className="row">
                  <button
                    className="icon"
                    disabled={zoom <= 80}
                    aria-label="Alejar"
                    onClick={() => scale(zoom - 20)}
                  >
                    <Minus />
                  </button>
                  <output>{zoom}%</output>
                  <button
                    className="icon"
                    disabled={zoom >= 180}
                    aria-label="Acercar"
                    onClick={() => scale(zoom + 20)}
                  >
                    <Plus />
                  </button>
                  <button
                    className="icon"
                    aria-label="Centrar y restablecer zoom"
                    onClick={() => {
                      scale(100)
                      reset()
                    }}
                  >
                    <RotateCcw />
                  </button>
                </div>
              </div>
            )}
            <div
              ref={board}
              className={cards ? 'pt-flat' : 'pt-board'}
              tabIndex={cards ? undefined : 0}
              role="region"
              aria-label="Conexiones del mapa"
              onPointerDown={(e) => {
                if (
                  cards ||
                  e.pointerType !== 'mouse' ||
                  e.button !== 0 ||
                  (e.target as HTMLElement).closest('button')
                )
                  return
                const box = e.currentTarget
                box.setPointerCapture(e.pointerId)
                down.current = {
                  x: e.clientX,
                  y: e.clientY,
                  left: box.scrollLeft,
                  top: box.scrollTop,
                }
              }}
              onPointerMove={(e) => {
                const d = down.current
                if (d) e.currentTarget.scrollTo(d.left + d.x - e.clientX, d.top + d.y - e.clientY)
              }}
              onLostPointerCapture={() => {
                down.current = null
              }}
            >
              <div className="pt-net" style={cards ? undefined : { fontSize: zoom + '%' }}>
                <div className="pt-main">
                  <span>{c.author}</span>
                  <strong>{c.term}</strong>
                  {studied(c) && (
                    <span>
                      <CheckCircle2 size={14} /> Estudiado
                    </span>
                  )}
                </div>
                {connections.slice(0, 4).map((v, i) => (
                  <button key={v.id} className={'pt-node pt-n' + i} onClick={() => jump(v)}>
                    <span>{tie(c, v).kind}</span>
                    <strong>{v.term}</strong>
                    <span>{v.author}</span>
                    {studied(v) && (
                      <span className="good">
                        <CheckCircle2 size={14} /> Estudiado
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <article className="panel stack" aria-live="polite">
            <div className="row between">
              <span className="eyebrow">
                Módulo {c.m} · {c.author}
              </span>
              <Favorite c={c} />
            </div>
            <h2>{c.term}</h2>
            <small>
              {mastery(p, c.id)} · {c.ref}
            </small>
            <p>{c.theory}</p>
            <Info>
              <strong>Ejemplo original</strong>
              <p>{c.example}</p>
            </Info>
            <p>{c.link}</p>
            <details>
              <summary>Pregunta de parcial</summary>
              {c.question}
            </details>
            <div className="row">
              <a className="btn" href={'#tema/' + c.id}>
                <BookOpen size={18} /> Estudiar
              </a>
              <a className="link" href={'#tutor/' + c.id}>
                Consultar al tutor
              </a>
            </div>
          </article>
        </div>
        <div className="panel stack">
          <h2>
            <GitCompare size={22} /> Compará dos conceptos
          </h2>
          <label>
            Comparar «{c.term}» con
            <select value={partner.id} onChange={(e) => choose(e.target.value)}>
              <optgroup label="Vínculos del mapa">
                {connections.map((v) => (
                  <option key={v.id} value={v.id}>
                    {v.term}
                  </option>
                ))}
              </optgroup>
              <optgroup label="Otros conceptos">
                {concepts
                  .filter((v) => v !== c && !connections.includes(v))
                  .map((v) => (
                    <option key={v.id} value={v.id}>
                      {v.m} · {v.term}
                    </option>
                  ))}
              </optgroup>
            </select>
          </label>
          <Compare a={c} b={partner} />
          <button className="link" onClick={() => jump(partner)}>
            Explorar «{partner.term}» en el mapa <Network size={17} />
          </button>
        </div>
      </div>
    </>
  )
}

const actions = [
  'No entendí este concepto',
  'Explicámelo de otra manera',
  'Dame un ejemplo cotidiano',
  'Explicámelo mediante una historia',
  'Comparalo con otro autor',
  'Haceme preguntas',
  'Tomame un oral',
  'Mostrame cómo responderlo en el parcial',
  'Ayudame a relacionar estos conceptos',
]
const phrases = [...concepts.map((v) => [normal(v.term), v.id]), ...Object.entries(aliases)].sort(
  (a, b) => b[0].length - a[0].length,
)
function findTerms(q: string) {
  const hits: { index: number; c: Concept; author: boolean }[] = []
  let rest = ' ' + normal(q) + ' '
  for (const [word, id] of phrases) {
    const index = rest.indexOf(' ' + word + ' ')
    if (index < 0) continue
    rest = rest.slice(0, index + 1) + ' '.repeat(word.length) + rest.slice(index + 1 + word.length)
    const c = byId(id)
    const author =
      /^(morin|pozo|chamorro|colombo|wertsch|kuhn|klimovsky|v[iy]gotsk[iy]|searle|piaget|fodor)$/.test(
        word,
      )
    if (c && !hits.some((h) => h.c === c)) hits.push({ index, c, author })
  }
  const meaningful = normal(q)
    .split(' ')
    .filter(
      (t) =>
        t.length >= 4 &&
        !/^(como|para|entre|donde|explica.*|conta.*|puedes|puedo|saber|sobre|concepto.*|teoria.*|compar.*|diferencia.*|relaci.*|necesito|quiero|tiene|tengo|dame|ayuda.*|parcial|ejemplo.*|estudi.*|entiendo|entendi|esto|este|esta|cual.*)$/.test(
          t,
        ),
    )
  if (hits.length) {
    const terms = hits.filter((h) => !h.author)
    const selected = terms.length ? terms : hits
    return selected.sort((a, b) => a.index - b.index).map((x) => x.c)
  }
  return meaningful.length
    ? search(meaningful.join(' '))
        .filter((v) => meaningful.some((w) => normal(v.term).includes(w)))
        .slice(0, 1)
    : []
}
function intent(s: string) {
  const q = normal(s)
  if (/oral|voz alta/.test(q)) return 6
  if (/preguntame|preguntas|practic|evaluame/.test(q)) return 5
  if (/compar|diferenc|distingu|versus| vs /.test(q)) return 4
  if (/relacion|conect|vincul/.test(q)) return 8
  if (/una historia|historieta|cuento|relato/.test(q)) return 3
  if (/parcial|examen|respuest|rendir/.test(q)) return 7
  if (/ejempli|ejemplo|caso/.test(q)) return 2
  if (/otra manera|otra forma|de nuevo|distinto/.test(q)) return 1
  if (/entend|facil|sencill|simple|entiendo|resumi/.test(q)) return 0
  return -1
}
type Turn = { question: string; mode: number; c: Concept; other?: Concept }
function Reply({ question, mode, c, other }: Turn) {
  const compare = mode === 4 || mode === 8
  const quiz = mode === 5 || mode === 6
  return (
    <article className="stack pt-turn">
      <p className="pt-user">{question}</p>
      {mode === -2 ? (
        <Info>
          No encontré una coincidencia clara en el apunte. Probá con el nombre de un autor o de un
          concepto, como «interiorización».
        </Info>
      ) : (
        <>
          <div>
            <strong>{c.term}</strong>
            <small>
              {c.author} · {c.ref}
            </small>
          </div>
          {compare && other ? (
            <Compare a={c} b={other} />
          ) : quiz ? (
            <>
              <p>
                {mode === 6
                  ? 'Respondé en voz alta. Intentá definir, explicar y aplicar el concepto.'
                  : 'Probá sin mirar el apunte.'}
              </p>
              <strong>
                {mode === 6
                  ? c.question
                  : c.application +
                    (c.application.endsWith('?')
                      ? ''
                      : ' ¿Cómo aplicarías la idea en esta escena?')}
              </strong>
              <details>
                <summary>Ver orientación para corregirme</summary>
                <p>{c.theory}</p>
                <p>{c.link}</p>
                <p>
                  Revisá si usaste el término preciso, justificaste el vínculo con el ejemplo y
                  marcaste una diferencia.
                </p>
              </details>
              <a href={mode === 6 ? '#sesion/oral' : '#sesion/tema/' + c.id} className="link">
                {mode === 6 ? 'Seguir con un oral general' : 'Practicar este tema'}{' '}
                <ArrowUpRight size={16} />
              </a>
            </>
          ) : mode === 7 ? (
            <>
              <strong>{c.question}</strong>
              <p>
                Empezá por la definición y el autor. Desarrollá el mecanismo y cerrá con una
                aplicación propia.
              </p>
              <Info>
                <strong>Respuesta orientativa</strong>
                <p>{c.theory}</p>
                <p>{c.example}</p>
              </Info>
              <p>Para distinguirlo de otras ideas, podés agregar esta precisión. {c.link}</p>
            </>
          ) : mode === 3 ? (
            <>
              <p>
                <strong>Escena hipotética. </strong>
                {c.example}
              </p>
              <p>
                Imaginá que Sofía tiene que explicar la escena a un compañero. ¿Qué detalle le
                conviene rescatar?
              </p>
              <details>
                <summary>Leer una pista</summary>
                {c.easy}
              </details>
              <a className="link" href={'#historias/' + c.story}>
                Abrir una PsicoHistoria relacionada <ArrowUpRight size={16} />
              </a>
            </>
          ) : mode === 1 || mode === 2 ? (
            <>
              <p>
                <strong>Ejemplo didáctico original. </strong>
                {c.example}
              </p>
              <p>{mode === 2 ? c.easy : c.link}</p>
              {mode === 1 && (
                <Info>
                  Para comprobar si quedó claro, intentá explicarlo en una frase sin usar el nombre
                  del concepto.
                </Info>
              )}
            </>
          ) : (
            <>
              <p>{mode === 0 ? c.easy : c.theory}</p>
              {mode === 0 ? (
                <p>
                  <strong>Ejemplo original. </strong>
                  {c.example}
                </p>
              ) : (
                <p>{c.link}</p>
              )}
            </>
          )}
          <div className="row">
            <a className="link" href={'#tema/' + c.id}>
              Ver lección
            </a>
            <a className="link" href={'#mapa/' + c.id}>
              Abrir mapa
            </a>
          </div>
        </>
      )}
    </article>
  )
}

function Tutor({ start }: { start: Concept }) {
  const [c, select] = useState(start)
  const [partner, second] = useState('')
  const [history, add] = useState<Turn[]>([])
  const [question, type] = useState('')
  const log = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = log.current
    if (el && history.length) {
      const response = el.lastElementChild as HTMLElement
      el.scrollTop = response.offsetTop - 12
      el.scrollIntoView({ block: 'nearest' })
    }
  }, [history])
  function ask(input: string, quick?: number) {
    if (!input.trim()) return
    const found = quick === undefined ? findTerms(input) : []
    const request = quick ?? intent(input)
    const missingTopic =
      quick === undefined &&
      !found.length &&
      (/\b(de|sobre|con|entre)\s+(?!otra|otro|este|esta|nuevo|el tema|ejemplo|una historia|los dos)\w{3,}/.test(
        normal(input),
      ) ||
        request === -1)
    const mode = missingTopic
      ? -2
      : found.length > 1 && (request === -1 || request === 8 || request === 4)
        ? 4
        : request
    const current = found[0] ?? c
    const linked = neighbors(current)
    const other =
      found[1] ??
      (current === c ? byId(partner) : undefined) ??
      (mode === 4 ? linked.find((v) => v.author !== current.author) : undefined) ??
      linked[0]
    const question = quick === undefined ? input : input + ' · ' + current.term
    add((all) => [...all.slice(-19), { question, c: current, mode, other }])
    if (quick === undefined) type('')
    select(current)
    if (current !== c || found[1]) second(found[1]?.id ?? '')
  }
  return (
    <>
      <Head
        title="PsicoTutor"
        sub="Consultá la biblioteca local con tus palabras. Las respuestas son guías de estudio preparadas a partir del apunte."
      />
      <div className="pt-tutor">
        <section className="panel stack">
          <div className="row between">
            <h2>
              <MessagesSquare size={22} /> Tu consulta
            </h2>
            {history.length > 0 && (
              <button
                className="link"
                onClick={() => {
                  add([])
                  type('')
                  select(start)
                  second('')
                }}
              >
                Nueva consulta
              </button>
            )}
          </div>
          <div
            ref={log}
            className="pt-log"
            role="log"
            aria-label="Conversación con PsicoTutor"
            tabIndex={0}
          >
            {history.length ? (
              history.map((v, i) => <Reply key={i + '-' + v.question} {...v} />)
            ) : (
              <div className="stack">
                <h3>Empecemos con {c.term}</h3>
                <p>{c.easy}</p>
                <small>
                  {c.author} · {c.ref}
                </small>
                <Info>Escribí una duda o probá una de estas preguntas.</Info>
                {[
                  '¿Qué es la complejidad?',
                  '¿Qué diferencia hay entre interiorización y ZDP?',
                  '¿Cómo explico la habitación china en el parcial?',
                ].map((s) => (
                  <button key={s} className="pt-choice" onClick={() => ask(s)}>
                    {s}
                  </button>
                ))}
              </div>
            )}
          </div>
          <form
            className="pt-ask"
            onSubmit={(e) => {
              e.preventDefault()
              ask(question)
            }}
          >
            <input
              maxLength={500}
              value={question}
              onChange={(e) => type(e.target.value)}
              placeholder="Escribí tu duda…"
              aria-label="Pregunta para PsicoTutor"
            />
            <button
              type="submit"
              className="btn"
              disabled={!question.trim()}
              aria-label="Enviar pregunta"
            >
              <Send size={18} />
            </button>
          </form>
          <small>
            Conversación temporal en este dispositivo. Evitá incluir datos personales. No hay
            revisión docente en vivo.
          </small>
        </section>
        <aside className="stack panel">
          <h2>Acciones rápidas</h2>
          <label>
            Tema actual
            <select
              value={c.id}
              onChange={(e) => {
                select(byId(e.target.value)!)
                second('')
              }}
            >
              {concepts.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.m} · {v.term}
                </option>
              ))}
            </select>
          </label>
          <label>
            Segundo tema para relacionar
            <select value={partner} onChange={(e) => second(e.target.value)}>
              <option value="">Sugerir un vínculo</option>
              {concepts
                .filter((v) => v !== c)
                .map((v) => (
                  <option key={v.id} value={v.id}>
                    {v.m} · {v.term}
                  </option>
                ))}
            </select>
          </label>
          <div className="pt-buttons">
            {actions.map((s, i) => (
              <button className="pt-choice" key={s} onClick={() => ask(s, i)}>
                {s}
              </button>
            ))}
          </div>
        </aside>
      </div>
    </>
  )
}

export default function Tools() {
  const { p, path } = useApp()
  const [view, id] = path.split('/')
  const start = byId(id) || byId(p.last) || concepts[0]
  return view === 'tutor' ? <Tutor start={start} /> : <MindMap start={start} />
}
