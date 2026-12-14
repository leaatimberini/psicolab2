import { useState } from 'react'
import {
  BookOpen,
  Layers,
  Gamepad2,
  Search,
  BrainCircuit,
  Unplug,
  Mic,
  FlaskConical,
  NotebookPen,
  MessagesSquare,
  Target,
} from 'lucide-react'
import {
  useApp,
  Head,
  Bar,
  Favorite,
  Info,
  LevelSelect,
  TopicSelect,
  Tile,
  levelNames,
} from './common'
import { attempt, due, recommend, record, mastery } from '@/lib/learning'
import { bank, pick, types, lookup, type Kind, type Item } from '@/lib/bank'
import { byId, topic, modules, concepts, shuffle } from '@/content/catalog'
import { Question } from './Question'
import Games from './Games'
function Flash({ pending }: { pending: boolean }) {
  const { p, save } = useApp()
  const [m, mod] = useState(0),
    [lev, level] = useState(0),
    [only, filter] = useState(pending),
    [show, reveal] = useState(false),
    [done, set] = useState<string[]>([])
  const pool = recommend(
    p,
    topic(m).filter((c) => (!lev || c.level === lev) && (!only || due(p, c))),
  )
  const c = pool.find((c) => !done.includes(c.id))
  const reset = () => {
    reveal(false)
    set([])
  }
  return (
    <>
      <Head
        back="practicar"
        title="Flashcards"
        sub="Intentá recordar antes de dar vuelta la tarjeta. Tu valoración ajusta el próximo repaso."
      />
      <div className="stack">
        <div className="row">
          <TopicSelect
            value={m}
            onChange={(v) => {
              mod(v)
              reset()
            }}
          />
          <LevelSelect
            value={lev}
            onChange={(v) => {
              level(v)
              reset()
            }}
          />
          <label>
            <input
              type="checkbox"
              checked={only}
              onChange={() => {
                filter(!only)
                reset()
              }}
            />
            Solo pendientes
          </label>
        </div>
        {!c ? (
          <Info>
            <h2>{done.length ? '¡Terminaste esta tanda!' : 'No hay tarjetas para este filtro'}</h2>
            <p>
              {only
                ? 'Los próximos repasos aparecerán al cumplirse su intervalo.'
                : 'Cambiá de tema o dificultad para seguir.'}
            </p>
            <button
              className="btn"
              onClick={() => {
                mod(0)
                level(0)
                filter(false)
                reset()
              }}
            >
              Ver todas las tarjetas
            </button>
          </Info>
        ) : (
          <article className="panel stack flash" key={c.id}>
            <div className="row between">
              <span className="eyebrow">
                Módulo {c.m} · {c.author}
              </span>
              <Favorite c={c} />
            </div>
            <small>
              {levelNames[c.level]} · {c.ref} · {done.length} repasadas en esta tanda
            </small>
            <h2>{c.term}</h2>
            <p>{c.question}</p>
            {!show ? (
              <button className="btn" onClick={() => reveal(true)}>
                Mostrar respuesta
              </button>
            ) : (
              <div className="stack flip">
                <p>
                  <b>{c.easy}</b>
                </p>
                <p>{c.theory}</p>
                <Info>{c.example}</Info>
                <details>
                  <summary>Otro ejemplo</summary>
                  {c.second}
                </details>
                <h3>¿Cómo te fue?</h3>
                <div className="row">
                  {['No lo recordaba', 'Me costó', 'Lo recordé', 'Puedo explicarlo'].map((l, i) => (
                    <button
                      className="btn secondary"
                      key={l}
                      onClick={() => {
                        save((old) => record(old, attempt(c, i > 0, 'flash-' + c.id, c.level, i)))
                        set([...done, c.id])
                        reveal(false)
                        window.scrollTo(0, 0)
                      }}
                    >
                      {l}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </article>
        )}
      </div>
    </>
  )
}
function CaseLibrary() {
  const [m, mod] = useState(0)
  return (
    <>
      <Head
        back="practicar"
        title="Detective de la Psicología"
        sub="Leé cada escena, elegí un marco y defendé tu interpretación antes de mirar el modelo."
      />
      <div className="stack">
        <TopicSelect value={m} onChange={mod} />
        <div className="grid">
          {bank
            .filter((q) => q.kind === 'case' && (!m || m === q.c.m))
            .sort((a, b) => Number(!!b.source) - Number(!!a.source))
            .map((q) => (
              <Tile
                key={q.id}
                href={'sesion/item/' + q.id}
                title={q.title!}
                subtitle={
                  (q.source ? 'Estudio documentado' : 'Caso hipotético') + ' · ' + q.c.author
                }
                icon={<Search />}
              />
            ))}
        </div>
      </div>
    </>
  )
}
const modes: Record<string, string> = {
  contraste: 'Interiorización y ZDP',
  errores: 'Recuperar el simulacro',
  vf: 'Verdadero o falso',
  rapido: 'Desafío rápido',
  batalla: 'Batalla final',
  refuerzo: 'Repaso de dificultades',
  tema: 'Práctica por concepto',
  modulo: 'Práctica por módulo',
  casos: 'Aplicá lo aprendido',
  item: 'Detective de la Psicología',
  oral: 'Ensayo oral',
}
function Session({ mode, arg }: { mode: string; arg: string }) {
  const { p, go } = useApp()
  const [items, change] = useState<Item[]>(() => {
    const closed = bank.filter((q) => q.kind === 'mc' || q.kind === 'vf')
    if (mode === 'contraste')
      return shuffle(closed.filter((q) => ['5-16', '7-16'].includes(q.c.id)))
    if (mode === 'errores' && p.exam?.delivered) {
      const failed = new Set(
        p.exam.ids
          .filter((id) => {
            const item = lookup.get(id)!
            return item.options.length ? p.exam!.answers[id] !== item.correct : !p.exam!.grades[id]
          })
          .map((id) => lookup.get(id)!.c.id),
      )
      return pick(
        closed.filter((q) => failed.has(q.c.id)),
        Math.min(failed.size, 10),
        p,
        true,
      )
    }
    if (mode === 'item') return lookup.has(arg) ? [lookup.get(arg)!] : []
    if (mode === 'batalla')
      return shuffle(
        modules.flatMap((_, i) =>
          pick(
            closed.filter((q) => q.c.m === i + 1),
            2,
            p,
          ),
        ),
      )
    if (mode === 'tema')
      return bank.filter(
        (q) => q.c.id === arg && !['essay', 'case', 'relation', 'oral'].includes(q.kind),
      )
    if (mode === 'modulo')
      return pick(
        closed.filter((q) => q.c.m === +arg),
        10,
        p,
        true,
      )
    if (mode === 'refuerzo')
      return pick(
        bank.filter((q) => q.kind === 'mc' && mastery(p, q.c.id) === 'Necesita refuerzo'),
        10,
        p,
        true,
      )
    if (mode === 'rapido') return pick(closed, 6, p, true)
    if (mode === 'casos')
      return pick(
        bank.filter((q) => q.kind === 'case'),
        3,
        p,
        true,
      )
    if (Object.hasOwn(types, mode))
      return pick(
        bank.filter((q) => q.kind === mode),
        6,
        p,
        true,
      )
    return pick(closed, 8, p, true)
  })
  const [results, answer] = useState<boolean[]>([])
  const i = results.length,
    q = items[i]
  const title = Object.hasOwn(modes, mode)
    ? modes[mode]
    : Object.hasOwn(types, mode)
      ? types[mode as Kind]
      : 'Práctica intercalada'
  return (
    <>
      <Head
        back={mode === 'item' ? 'casos' : 'practicar'}
        title={title}
        sub={q ? i + 1 + ' de ' + items.length + ' · ' + q.c.author : undefined}
      />
      {q ? (
        <article className="panel stack reading">
          <Bar value={Math.round((i * 100) / items.length)} />
          {q.title && <h2>{q.title}</h2>}
          <Question
            key={q.id}
            q={q}
            next={(ok) => {
              answer([...results, ok])
              window.scrollTo(0, 0)
            }}
          />
        </article>
      ) : (
        <div className="stack panel">
          <h2>
            {!i
              ? 'No tenés ejercicios pendientes'
              : results.filter(Boolean).length + ' de ' + i + ' logrados'}
          </h2>
          {items.map(
            (v, j) =>
              !results[j] && (
                <Tile
                  key={v.id}
                  href={'tema/' + v.c.id}
                  title={v.c.term}
                  subtitle={'Revisá la explicación · ' + v.c.author}
                />
              ),
          )}
          <div className="row">
            {!!i && (
              <button
                className="btn secondary"
                onClick={() => {
                  answer([])
                  change(shuffle(items))
                }}
              >
                Reintentar
              </button>
            )}
            <button className="btn" onClick={() => go(mode === 'item' ? 'casos' : 'practicar')}>
              {mode === 'item' ? 'Ver más casos' : 'Volver a practicar'}
            </button>
          </div>
        </div>
      )}
    </>
  )
}
export default function Practice() {
  const { path, p } = useApp()
  const [page, mode, arg] = path.split('/')
  if (page === 'tarjetas') return <Flash pending={mode === 'pendientes'} />
  if (page === 'juegos') return <Games />
  if (page === 'casos') return <CaseLibrary />
  if (page === 'sesion') return <Session mode={mode} arg={arg} />
  const difficult = recommend(p).find((c) => mastery(p, c.id) === 'Necesita refuerzo')
  return (
    <>
      <Head
        title="Practicar"
        sub="Elegí una actividad corta o combiná conceptos de distintos autores."
      />
      <div className="grid">
        <Tile
          title="Flashcards"
          icon={<Layers />}
          href="tarjetas"
          subtitle={
            concepts.length +
            ' tarjetas · ' +
            concepts.filter((v) => due(p, v)).length +
            ' pendientes'
          }
        />
        <Tile
          title="Juegos"
          icon={<Gamepad2 />}
          href="juegos"
          subtitle="11 formas de poner a prueba lo que sabés"
        />
        <Tile
          title="Detective de la Psicología"
          icon={<Search />}
          href="casos"
          subtitle="Casos hipotéticos y estudios documentados"
        />
        <Tile
          title="PsicoHistorias"
          icon={<MessagesSquare />}
          href="historias"
          subtitle="Seis ficciones para tomar decisiones"
        />
        <Tile
          title="Laboratorio"
          icon={<FlaskConical />}
          href="laboratorio"
          subtitle="Simulaciones y cuadros interactivos"
        />
        <Tile
          title="Desafío rápido"
          icon={<Target />}
          href="sesion/rapido"
          subtitle="Práctica adaptativa de 3 a 5 minutos"
        />
      </div>
      <div className="sectionTitle">
        <h2>Banco de preguntas</h2>
      </div>
      <div className="list">
        {difficult && (
          <Tile
            href="sesion/refuerzo"
            icon={<BrainCircuit />}
            title="Reforzar dificultades"
            subtitle={difficult.term}
          />
        )}
        {(Object.keys(types) as Kind[]).map((k, i) => {
          const Icon = [NotebookPen, Unplug, BookOpen, Mic, BrainCircuit, Search, Target][i]
          return (
            <Tile
              title={types[k]}
              href={k === 'case' ? 'casos' : 'sesion/' + k}
              icon={<Icon />}
              key={k}
              subtitle={bank.filter((q) => q.kind === k).length + ' consignas'}
            />
          )
        })}
      </div>
      <div className="sectionTitle">
        <h2>Retomá tu módulo</h2>
      </div>
      <Tile href={'sesion/modulo/' + byId(p.last)!.m} title={byId(p.last)!.title} />
    </>
  )
}
