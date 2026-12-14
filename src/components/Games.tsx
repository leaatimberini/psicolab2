'use client'

import { useRef, useState } from 'react'
import {
  ArrowRight,
  BadgeCheck,
  Brain,
  Check,
  CircleHelp,
  CircleX,
  Combine,
  GitCompare,
  Grip,
  Lightbulb,
  MessageSquareQuote,
  Puzzle,
  Repeat,
  SearchCheck,
  Trophy,
  WholeWord,
  Zap,
} from 'lucide-react'
import { type Concept, concepts, byId, shuffle } from '@/content/catalog'
import { argumentsGame, duels, games, gaps, ideas, sequences } from '@/content/games'
import { attempt, record, recommend, type Profile } from '@/lib/learning'
import { Bar, Head, Info, Tile, useApp } from './common'
import './games.css'

const icons = [
  MessageSquareQuote,
  GitCompare,
  Combine,
  BadgeCheck,
  WholeWord,
  Grip,
  Brain,
  SearchCheck,
  Puzzle,
  Zap,
  Trophy,
]
type Result = { c: Concept; ok: boolean }
type Round = {
  c: Concept
  prompt: string
  choices?: string[]
  right?: string
  note?: string
  steps?: string[]
  slots?: string[][]
}
type CheckAnswer = (ok: boolean) => void

function rounds(id: number, p: Profile): Round[] {
  if (id === 1) {
    const authors = Array.from(new Set(ideas.map((i) => i[1])))
    return shuffle(ideas)
      .slice(0, 6)
      .map(([key, right, prompt]) => ({
        c: byId(key)!,
        right,
        prompt,
        choices: shuffle([right, ...shuffle(authors.filter((a) => a !== right)).slice(0, 3)]),
      }))
  }
  if (id === 2)
    return shuffle(duels).map((pair) => {
      const [c, other] = shuffle(pair).map((key) => byId(key)!)
      return {
        c,
        prompt: c.application,
        right: c.term,
        choices: shuffle([c.term, other.term]),
        note: other.term + '. ' + other.easy,
      }
    })
  if (id === 5)
    return shuffle(gaps)
      .slice(0, 6)
      .map(([key, prompt]) => {
        const c = byId(key)!
        const alternatives = gaps.map((g) => byId(g[0])!).filter((x) => x.id !== c.id)
        const others = [
          ...shuffle(alternatives.filter((x) => x.m === c.m)),
          ...shuffle(alternatives.filter((x) => x.m !== c.m)),
        ].slice(0, 3)
        return {
          c,
          prompt,
          right: c.term,
          choices: shuffle([c.term, ...others.map((x) => x.term)]),
        }
      })
  if (id === 6)
    return shuffle(sequences).map((r) => ({
      c: byId(r.id)!,
      prompt: r.title,
      note: r.note,
      steps: r.steps,
    }))
  if (id === 9)
    return shuffle(argumentsGame).map((r) => ({
      c: byId(r.id)!,
      prompt: r.prompt,
      slots: r.slots,
    }))
  return shuffle(recommend(p).slice(0, 30))
    .slice(0, 5)
    .map((c) => ({ c, prompt: c.error }))
}

function End({ results, restart }: { results: Result[]; restart: () => void }) {
  const failed = results.filter((r) => !r.ok)
  return (
    <section className="panel stack" aria-live="polite">
      <div className="row">
        <Trophy color="var(--primary)" />
        <h2>Ronda completa</h2>
      </div>
      <Bar value={100} />
      <strong>
        {results.length - failed.length} de {results.length} objetivos logrados
      </strong>
      <p>
        {failed.length
          ? 'Elegí una idea para volver a practicar con otro ejemplo.'
          : 'Buen trabajo. Probá explicar una de estas ideas sin mirar el apunte.'}
      </p>
      {!!failed.length && (
        <div className="list">
          {failed.map(({ c }) => (
            <Tile key={c.id} title={c.term} subtitle={c.author} href={'tema/' + c.id} />
          ))}
        </div>
      )}
      <div className="row">
        <button className="btn" onClick={restart}>
          <Repeat size={18} /> Jugar otra vez
        </button>
        <a className="btn secondary" href="#juegos">
          Otros juegos
        </a>
      </div>
    </section>
  )
}

function Order({ steps, respond, done }: { steps: string[]; respond: CheckAnswer; done: boolean }) {
  const [picked, setPicked] = useState<number[]>([])
  const [pool] = useState(() => {
    const indices = shuffle(steps.map((_, i) => i))
    if (indices.every((v, i) => i === v)) indices.reverse()
    return indices
  })
  return (
    <>
      <p>
        Elegí los pasos en el orden en que ocurren en esta escena. Es un recorrido posible, no una
        secuencia universal.
      </p>
      <div className="ga-options">
        {pool
          .filter((i) => !picked.includes(i))
          .map((i) => (
            <button key={i} onClick={() => setPicked([...picked, i])}>
              {steps[i]}
            </button>
          ))}
      </div>
      <h3>
        Tu recorrido · {picked.length} de {steps.length}
      </h3>
      {!!picked.length && (
        <ol className="ga-list">
          {picked.map((i, j) => (
            <li key={i}>
              {steps[i]} {done && (i === j ? '✓' : '· Revisar posición')}
            </li>
          ))}
        </ol>
      )}
      {!done && (
        <div className="row">
          <button
            className="btn secondary"
            disabled={!picked.length}
            onClick={() => setPicked(picked.slice(0, -1))}
          >
            Deshacer
          </button>
          <button
            className="btn"
            disabled={picked.length !== steps.length}
            onClick={() => respond(picked.every((v, i) => i === v))}
          >
            Comprobar orden
          </button>
        </div>
      )}
    </>
  )
}

function Argument({
  slots,
  respond,
  done,
}: {
  slots: string[][]
  respond: CheckAnswer
  done: boolean
}) {
  const [order] = useState(() => slots.map((slot) => shuffle(slot)))
  const [picked, setPicked] = useState<Record<number, string>>({})
  const labels = ['Concepto central', 'Relación argumentada', 'Ejemplo']
  return (
    <>
      <p>Armá una respuesta coherente con una frase de cada grupo.</p>
      {order.map((options, i) => (
        <fieldset key={i} className="ga-options" disabled={done}>
          <legend>{labels[i]}</legend>
          {options.map((text) => (
            <button
              key={text}
              aria-pressed={picked[i] === text}
              onClick={() => setPicked({ ...picked, [i]: text })}
            >
              {text}
            </button>
          ))}
        </fieldset>
      ))}
      <Info>
        <strong>Tu respuesta</strong>
        <p>{slots.map((_, i) => picked[i] ?? '…').join(' ')}</p>
      </Info>
      {!done && (
        <button
          className="btn"
          disabled={Object.keys(picked).length !== slots.length}
          onClick={() => respond(slots.every((s, i) => picked[i] === s[0]))}
        >
          Revisar argumento
        </button>
      )}
    </>
  )
}

function Detective({ c, respond, done }: { c: Concept; respond: CheckAnswer; done: boolean }) {
  const [text, setText] = useState('')
  const [show, setShow] = useState(false)
  const [checked, setChecked] = useState<number[]>([])
  return (
    <>
      <label>
        ¿Qué está mal y cómo lo corregirías?
        <textarea
          value={text}
          maxLength={2500}
          onChange={(e) => setText(e.target.value)}
          readOnly={show}
        />
      </label>
      {!show ? (
        <button className="btn" disabled={!text.trim()} onClick={() => setShow(true)}>
          Comparar con la teoría
        </button>
      ) : (
        <>
          <Info>
            <strong>{c.term}</strong>
            <p>{c.theory}</p>
            <p>Ejemplo · {c.example}</p>
          </Info>
          <h3>Autoevaluación</h3>
          <p>
            Marcá lo que lograste en tu versión. Tu respuesta queda a tu criterio y el texto se
            descarta al avanzar.
          </p>
          {[
            'Identifiqué la afirmación problemática.',
            'Expliqué por qué contradice la teoría.',
            'La reescribí con el vocabulario adecuado.',
          ].map((goal, i) => (
            <label key={goal} className="ga-check">
              <input
                disabled={done}
                type="checkbox"
                checked={checked.includes(i)}
                onChange={(e) =>
                  setChecked(e.target.checked ? [...checked, i] : checked.filter((x) => x !== i))
                }
              />
              {goal}
            </label>
          ))}
          {!done && (
            <button className="btn" onClick={() => respond(checked.length === 3)}>
              {checked.length === 3 ? 'Registrar logro' : 'Registrar para repasar'}
            </button>
          )}
        </>
      )}
    </>
  )
}

function Question({
  item,
  id,
  result,
  respond,
}: {
  item: Round
  id: number
  result?: Result
  respond: CheckAnswer
}) {
  const [selected, setSelected] = useState('')
  const c = item.c
  return (
    <>
      {id === 1 && <small>Paráfrasis didáctica de una idea. No es una cita textual.</small>}
      {id === 8 && <strong className="bad">Respuesta deliberadamente incorrecta</strong>}
      <h2>{item.prompt}</h2>
      {item.choices && (
        <div className="ga-options">
          {item.choices.map((option) => (
            <button
              key={option}
              aria-pressed={selected === option}
              disabled={!!result}
              onClick={() => {
                setSelected(option)
                respond(option === item.right)
              }}
            >
              {option}
            </button>
          ))}
        </div>
      )}
      {item.steps && <Order steps={item.steps} done={!!result} respond={respond} />}
      {item.slots && <Argument slots={item.slots} done={!!result} respond={respond} />}
      {id === 8 && <Detective c={c} done={!!result} respond={respond} />}
      {result && (
        <div className={'stack feedback' + (result.ok ? '' : ' wrong')} role="status">
          <strong className="row">
            {result.ok ? (
              <>
                <Check size={20} /> Objetivo logrado
              </>
            ) : (
              <>
                <CircleX size={20} /> Para seguir practicando
              </>
            )}
          </strong>
          {item.right && (
            <p>
              <strong>{item.right}. </strong>
              {c.easy}
            </p>
          )}
          {item.steps && !result.ok && (
            <ol className="ga-list">
              {item.steps.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
          )}
          {item.slots && <p>{item.slots.map((s) => s[0]).join(' ')}</p>}
          {item.note && <p>{item.note}</p>}
          {id === 8 && <p>{c.link}</p>}
          <a className="link" href={'#tema/' + c.id}>
            {c.term} · {c.ref}
            <ArrowRight size={15} />
          </a>
        </div>
      )}
    </>
  )
}

function Session({ id, restart }: { id: number; restart: () => void }) {
  const { p, save } = useApp()
  const [items] = useState(() => rounds(id, p))
  const [at, setAt] = useState(0)
  const [results, setResults] = useState<Result[]>([])
  const heading = useRef<HTMLDivElement>(null)
  const item = items[at]
  function answer(ok: boolean) {
    if (results[at]) return
    const c = item.c
    const level = id === 1 ? 1 : id === 5 ? 2 : id === 9 ? 4 : 3
    save((old) => record(old, attempt(c, ok, 'juego-' + id, level, ok ? 2 : 0, level >= 3)))
    setResults([...results, { c, ok }])
  }
  if (!item) return <End results={results} restart={restart} />
  return (
    <section className="stack panel">
      <div tabIndex={-1} ref={heading} className="row between">
        <span className="eyebrow">
          Actividad {at + 1} de {items.length}
        </span>
        <small>{results.filter((r) => r.ok).length} logradas</small>
      </div>
      <Bar value={Math.round((100 * results.length) / items.length)} />
      <Question key={at} item={item} respond={answer} id={id} result={results[at]} />
      {results[at] && (
        <button
          className="btn"
          onClick={() => {
            heading.current?.focus()
            setAt(at + 1)
          }}
        >
          {at + 1 === items.length ? 'Ver resultados' : 'Siguiente'}
          <ArrowRight size={18} />
        </button>
      )}
    </section>
  )
}

function Pairs({ memory, restart }: { memory: boolean; restart: () => void }) {
  const { save } = useApp()
  const [deck] = useState(() => {
    const topics = shuffle([1, 2, 3, 4, 5, 6, 7]).slice(0, 4)
    const selected = topics.map((m) => shuffle(concepts.filter((c) => c.m === m))[0])
    const cards = selected.flatMap((c) => [
      { c, kind: 'concept', text: c.term },
      { c, kind: 'context', text: memory ? c.easy : c.example },
    ])
    return memory
      ? shuffle(cards)
      : [
          ...shuffle(cards.filter((b) => b.kind === 'concept')),
          ...shuffle(cards.filter((b) => b.kind === 'context')),
        ]
  })
  const [first, setFirst] = useState<number>()
  const [second, setSecond] = useState<number>()
  const [results, setResults] = useState<Result[]>([])
  const [misses, setMisses] = useState<string[]>([])
  const [done, setDone] = useState(false)
  const a = first === undefined ? undefined : deck[first]
  const b = second === undefined ? undefined : deck[second]
  const ok = a && b && a.c.id === b.c.id
  function pick(i: number) {
    if (second !== undefined) return
    if (first === i) {
      setFirst(undefined)
      return
    }
    const card = deck[i]
    if (!a || (!memory && a.kind === card.kind)) {
      setFirst(i)
      return
    }
    setSecond(i)
    if (card.c.id === a.c.id) {
      const c = a.c
      const matched = !misses.includes(c.id)
      setResults([...results, { c, ok: matched }])
      save((old) =>
        record(
          old,
          attempt(
            c,
            matched,
            'juego-' + (memory ? 7 : 3),
            memory ? 2 : 3,
            matched ? 2 : 0,
            !memory,
          ),
        ),
      )
    } else setMisses([...new Set([...misses, a.c.id, card.c.id])])
  }
  function button(i: number) {
    const { c, kind, text } = deck[i]
    const active = i === first || i === second
    const found = results.some(({ c: match }) => match.id === c.id)
    const open = active || found || !memory
    return (
      <button
        key={i}
        className={'ga-card' + (memory ? ' ga-face' : '') + (found ? ' ga-found' : '')}
        aria-pressed={active}
        disabled={found || second !== undefined}
        onClick={() => pick(i)}
      >
        {!open ? (
          <>
            <CircleHelp size={25} />
            Ficha {i + 1}
          </>
        ) : (
          <>
            <small>
              {found ? '✓ Pareja · ' : ''}
              {kind === 'concept' ? c.author : memory ? 'Definición' : 'Ejemplo'}
            </small>
            {text}
          </>
        )}
      </button>
    )
  }
  if (done) return <End results={results} restart={restart} />
  return (
    <section className="stack panel">
      <div className="row between">
        <span className="eyebrow">{results.length} de 4 parejas</span>
        <small>Se cuentan los aciertos al primer intento.</small>
      </div>
      <Bar value={25 * results.length} />
      <p>
        {memory
          ? 'Destapá dos fichas por vez. Buscá cada concepto y su definición.'
          : 'Elegí un concepto y después su ejemplo. Podés cambiar la selección antes de conectar.'}
      </p>
      {memory ? (
        <div className="ga-board">{deck.map((_, i) => button(i))}</div>
      ) : (
        <div className="ga-board">
          <div className="ga-column">{[0, 1, 2, 3].map(button)}</div>
          <div className="ga-column">{[4, 5, 6, 7].map(button)}</div>
        </div>
      )}
      <div className="stack" aria-live="polite">
        {a && b ? (
          <>
            <div className={'feedback' + (ok ? '' : ' wrong')}>
              <strong>{ok ? '¡Encontraste la pareja!' : 'Todavía no coinciden.'}</strong>
              <p>
                {ok
                  ? a.c.term + '. ' + a.c.easy + ' ' + a.c.ref
                  : 'Revisá la función o el proceso que describe cada ficha. Probá otra combinación.'}
              </p>
            </div>
            <button
              className="btn"
              onClick={() => {
                setFirst(undefined)
                setSecond(undefined)
                if (results.length === 4) setDone(true)
              }}
            >
              {results.length === 4 ? 'Ver resultados' : 'Seguir jugando'}
            </button>
          </>
        ) : (
          a && (
            <p className="row">
              <Lightbulb size={17} />
              Elegiste {a.text}
            </p>
          )
        )}
      </div>
    </section>
  )
}

export default function Games() {
  const { path } = useApp()
  const [run, setRun] = useState(0)
  const id = Number(path.split('/')[1])
  const game = games[id - 1]
  function restart() {
    setRun(run + 1)
  }
  if (!game || game[2])
    return (
      <>
        <Head
          title="Juegos"
          sub="Probá otra forma de estudiar. Cada intento te ayuda a elegir qué repasar."
          back="practicar"
          label="Practicar"
        />
        <div className="grid ga-catalog">
          {games.map(([name, sub, mode], i) => {
            const Icon = icons[i]
            return (
              <Tile
                key={name}
                title={name}
                subtitle={sub}
                icon={<Icon />}
                href={mode ? 'sesion/' + mode : 'juegos/' + (i + 1)}
              />
            )
          })}
        </div>
      </>
    )
  return (
    <div className="ga-reader" key={path + '-' + run}>
      <Head title={game[0]} sub={game[1]} back="juegos" label="Juegos" />
      {id === 3 || id === 7 ? (
        <Pairs memory={id === 7} restart={restart} />
      ) : (
        <Session id={id} restart={restart} />
      )}
    </div>
  )
}
