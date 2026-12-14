import { useState, useEffect } from 'react'
import {
  BookOpen,
  Clock,
  Flag,
  Mic,
  Network,
  NotebookPen,
  SlidersHorizontal,
  Timer,
} from 'lucide-react'
import { modules, shuffle } from '@/content/catalog'
import {
  bank,
  lookup,
  grade,
  makeExam,
  pick,
  applied,
  types,
  correct,
  type Kind,
  type Item,
} from '@/lib/bank'
import { type Exam as Run, attempt, record, toggle } from '@/lib/learning'
import { responseText } from '@/lib/oral'
import { models } from '@/content/models'
import { Answers, Prompt, Review } from './Question'
import { useApp, Head, Bar, Info, levelNames, LevelSelect, TopicSelect } from './common'
const modes = [
  ['rapido', 'Simulacro rápido', '10 preguntas adaptadas a tus dificultades', Timer],
  ['autor', 'Por autor', 'Un módulo a elección', BookOpen],
  ['integrador', 'Integrador', 'Relaciones entre autores y perspectivas', Network],
  ['desarrollo', 'Desarrollo', 'Respuestas escritas con rúbrica', NotebookPen],
  ['oral', 'Simulacro oral', 'Grabá, transcribí y verificá tu respuesta', Mic],
  ['completo', 'Parcial completo', '10 modelos y configuración personalizada', SlidersHorizontal],
] as const
function Setup({
  mode,
  close,
  start,
}: {
  mode: string
  close: () => void
  start: (e: Run) => void
}) {
  const { p } = useApp()
  const full = mode === 'completo',
    fast = mode === 'rapido'
  const [selected, model] = useState(0),
    [count, num] = useState(fast ? 10 : full ? models[0][1] : mode === 'autor' ? 10 : 5),
    [level, setLevel] = useState(0),
    [minutes, time] = useState(full ? models[0][2] : 0),
    [pass, goal] = useState(60),
    [scale, setScale] = useState(10)
  const [ms, choose] = useState(mode === 'autor' ? [1] : modules.map((_, i) => i + 1))
  const [kinds, select] = useState<Kind[]>(
    full
      ? models[0][3]
      : mode === 'integrador'
        ? ['relation']
        : mode === 'desarrollo'
          ? ['essay']
          : mode === 'oral'
            ? ['oral']
            : ['mc', 'vf'],
  )
  const pool = bank.filter(
    (q) => ms.includes(q.c.m) && (!level || q.level === level) && kinds.includes(q.kind),
  )
  const name = modes.find((m) => m[0] === mode)![1]
  function run() {
    const seeds: Item[] = []
    function include(list: Item[]) {
      if (list.length && seeds.length < count) seeds.push(pick(list, 1, p)[0])
    }
    if (!fast) {
      for (const m of shuffle(ms)) include(pool.filter((q) => q.c.m === m))
      for (const k of kinds)
        if (!seeds.some((q) => q.kind === k)) include(pool.filter((q) => q.kind === k))
    }
    const rest = pick(
      pool.filter((q) => !seeds.includes(q)),
      count - seeds.length,
      p,
      fast,
    )
    start(
      makeExam(
        full ? models[selected][0] : name,
        shuffle([...seeds, ...rest]),
        minutes,
        pass,
        scale,
      ),
    )
  }
  return (
    <form
      className="panel stack"
      onSubmit={(e) => {
        e.preventDefault()
        run()
      }}
    >
      <div className="row between">
        <h2>{name}</h2>
        <button className="link" type="button" onClick={close}>
          Cambiar modalidad
        </button>
      </div>
      {mode === 'autor' && <TopicSelect all={false} value={ms[0]} onChange={(v) => choose([v])} />}
      {full && (
        <>
          <label>
            Modelo
            <select
              value={selected}
              onChange={(e) => {
                const i = +e.target.value
                model(i)
                num(models[i][1])
                time(models[i][2])
                select(models[i][3])
                choose(modules.map((_, j) => j + 1))
                setLevel(0)
              }}
            >
              {models.map(([n], i) => (
                <option value={i} key={n}>
                  {i + 1}. {n}
                </option>
              ))}
            </select>
          </label>
          <fieldset>
            <legend>Módulos</legend>
            <div className="grid">
              {modules.map(([m], i) => (
                <label key={i}>
                  <input
                    type="checkbox"
                    checked={ms.includes(i + 1)}
                    onChange={() =>
                      choose(ms.includes(i + 1) ? ms.filter((n) => n !== i + 1) : [...ms, i + 1])
                    }
                  />
                  {i + 1} · {m}
                </label>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend>Tipos de pregunta</legend>
            <div className="grid">
              {(Object.keys(types) as Kind[]).map((k) => (
                <label key={k}>
                  <input
                    type="checkbox"
                    checked={kinds.includes(k)}
                    onChange={() =>
                      select(kinds.includes(k) ? kinds.filter((v) => v !== k) : [...kinds, k])
                    }
                  />
                  {types[k]}
                </label>
              ))}
            </div>
          </fieldset>
          <LevelSelect value={level} onChange={setLevel} />
        </>
      )}
      <div className="grid fields">
        {!fast && (
          <label>
            Preguntas
            <input
              type="number"
              min={1}
              max={Math.min(pool.length, 100)}
              value={count || ''}
              required
              onChange={(e) => num(+e.target.value)}
            />
          </label>
        )}
        <label>
          Minutos · 0 sin límite
          <input
            type="number"
            min={0}
            max={180}
            value={minutes}
            onChange={(e) => time(+e.target.value)}
          />
        </label>
        <label>
          Objetivo de aciertos (%)
          <input
            type="number"
            required
            min={1}
            max={100}
            value={pass || ''}
            onChange={(e) => goal(+e.target.value)}
          />
        </label>
        <label>
          Nota máxima
          <input
            type="number"
            required
            min={1}
            max={100}
            value={scale || ''}
            onChange={(e) => setScale(+e.target.value)}
          />
        </label>
      </div>
      {kinds.includes('oral') && (
        <Info>
          <strong>¿Cómo se corrige el oral?</strong>
          <p>
            Grabá y transcribí tu respuesta o escribila. Antes de entregar, revisá el texto. Se
            compara con tres ideas clave por pregunta y se señalan posibles contradicciones. La
            corrección es orientativa y puede equivocarse.
          </p>
          <p>
            La app guarda el texto en este navegador. El audio es temporal y no se envía a ningún
            servidor.
          </p>
        </Info>
      )}
      <small>
        {pool.length} preguntas disponibles.{' '}
        {kinds.some((k) => !['oral', 'mc', 'vf'].includes(k)) &&
          'Las preguntas abiertas escritas requieren autoevaluación después de entregar. '}
        Cada consigna tiene el mismo peso. La nota es proporcional a tus aciertos.
      </small>
      {(pool.length < count || !pool.length) && (
        <Info>
          Ampliá los filtros o reducí la cantidad. No se repiten consignas en un mismo intento.
        </Info>
      )}
      {full && count < ms.length && (
        <Info>La cantidad elegida no alcanza para incluir todos los módulos.</Info>
      )}
      <button className="btn" disabled={!pool.length || count > pool.length || !count}>
        Comenzar simulacro
      </button>
    </form>
  )
}
type Tracks = Record<string, Blob | undefined>
function Test({
  e,
  recordings,
  store,
}: {
  e: Run
  recordings: Tracks
  store: (id: string, blob?: Blob) => void
}) {
  const [busy, onBusy] = useState(false)
  const { save } = useApp()
  const [ask, confirmEnd] = useState(false),
    [now, tick] = useState(Date.now)
  const q = lookup.get(e.ids[e.current])!
  const left = Math.max(0, Math.ceil((e.end - now) / 1000))
  function change(patch: Partial<Run>) {
    if (e.end && Date.now() >= e.end) {
      save({ exam: { ...e, delivered: true } })
      return
    }
    save({ exam: { ...e, ...patch } })
  }
  const jump = (i: number) => {
    change({ current: i })
    confirmEnd(false)
    window.scrollTo(0, 0)
  }
  useEffect(() => {
    if (!e.end) return
    const timer = setInterval(() => tick(Date.now()), 500)
    return () => clearInterval(timer)
  }, [e.end])
  useEffect(() => {
    if (e.end && left === 0)
      save((p) =>
        p.exam && !p.exam.delivered ? { ...p, exam: { ...p.exam, delivered: true } } : p,
      )
  }, [e.end, left, save])
  const hasText = (id: string) =>
    id.startsWith('oral-') ? responseText(e.answers[id]).trim() : e.answers[id]?.trim()
  const answered = e.ids.filter(hasText).length
  const untranscribed = e.ids.filter((id) => recordings[id] && !hasText(id)).length
  return (
    <div className="two exam">
      <section className="panel stack">
        <div className="row between">
          <h2>
            Pregunta {e.current + 1} de {e.ids.length}
          </h2>
          {!!e.end && (
            <b>
              <Clock size={18} /> {Math.floor(left / 60)}:{String(left % 60).padStart(2, '0')}
            </b>
          )}
        </div>
        <Bar value={Math.round((100 * answered) / e.ids.length)} />
        <Prompt q={q} />
        <Answers
          q={q}
          answer={q.kind === 'oral' ? responseText(e.answers[q.id]) : e.answers[q.id] || ''}
          voice={{ audio: recordings[q.id], storeAudio: (blob) => store(q.id, blob), onBusy }}
          options={e.options[q.id]}
          select={(answer) => change({ answers: { ...e.answers, [q.id]: answer } })}
        />
        <button
          className="btn secondary"
          disabled={busy}
          aria-pressed={e.marked.includes(q.id)}
          onClick={() => change({ marked: toggle(e.marked, q.id) })}
        >
          <Flag size={16} />
          {e.marked.includes(q.id) ? 'Quitar marca' : 'Marcar para revisar'}
        </button>
        <div className="row between">
          <button
            className="btn secondary"
            disabled={busy || e.current === 0}
            onClick={() => jump(e.current - 1)}
          >
            Anterior
          </button>
          {e.current === e.ids.length - 1 ? (
            <button
              className="btn"
              disabled={busy}
              onClick={() => {
                confirmEnd(true)
                requestAnimationFrame(() =>
                  document.getElementById('entrega')?.scrollIntoView({ block: 'nearest' }),
                )
              }}
            >
              Finalizar
            </button>
          ) : (
            <button className="btn" disabled={busy} onClick={() => jump(e.current + 1)}>
              Siguiente
            </button>
          )}
        </div>
      </section>
      <section id="entrega" className="panel stack">
        <h3>
          {answered} respondidas · {e.marked.length} marcadas
        </h3>
        <div className="row">
          {e.ids.map((id, i) => (
            <button
              className="btn secondary number"
              disabled={busy}
              key={id}
              aria-label={
                'Pregunta ' +
                (i + 1) +
                (e.marked.includes(id) ? ' marcada' : '') +
                (hasText(id) ? ' respondida' : '')
              }
              aria-current={e.current === i ? 'step' : undefined}
              onClick={() => jump(i)}
            >
              {i + 1}
              {e.marked.includes(id) ? ' ⚑' : hasText(id) ? ' ✓' : ''}
            </button>
          ))}
        </div>
        <small>Se guarda en este navegador. El reloj sigue corriendo si salís.</small>
        {q.kind === 'oral' && !!e.end && (
          <small>Al vencer el tiempo, se corrige el texto guardado hasta ese momento.</small>
        )}
        {untranscribed > 0 && (
          <div className="oralNote" role="status">
            Hay {untranscribed} {untranscribed === 1 ? 'audio sin texto' : 'audios sin texto'}.
            Transcribí antes de entregar para que se puedan evaluar.
          </div>
        )}
        {ask ? (
          <Info>
            <p>
              Hay {e.ids.length - answered} sin responder. Después de entregar ya no podrás
              modificar el texto.
            </p>
            <div className="row">
              <button
                className="btn"
                disabled={busy}
                onClick={() => {
                  change({ delivered: true })
                  window.scrollTo(0, 0)
                }}
              >
                Confirmar entrega
              </button>
              <button className="link" onClick={() => confirmEnd(false)}>
                Seguir
              </button>
            </div>
          </Info>
        ) : (
          <button className="btn" disabled={busy} onClick={() => confirmEnd(true)}>
            Entregar simulacro
          </button>
        )}
      </section>
    </div>
  )
}
function Results({ e, recordings, reset }: { e: Run; recordings: Tracks; reset: () => void }) {
  const { p, save } = useApp()
  const { items, right, missing, score } = grade(e)
  const wrong = items.filter((q) => !correct(e, q))
  const first = missing[0]
  useEffect(() => {
    if (missing.length || p.history.some((h) => h.date === e.started)) return
    save((old) => {
      if (old.history.some((h) => h.date === e.started)) return old
      return record(
        {
          ...old,
          history: [
            { name: e.name, total: items.length, score, date: e.started },
            ...old.history,
          ].slice(0, 200),
        },
        ...items.map((q) =>
          attempt(q.c, correct(e, q), q.id, q.level, correct(e, q) ? 2 : 0, applied(q)),
        ),
      )
    })
  }, [missing.length, p.history, e, items, score, save])
  if (first)
    return (
      <section className="panel reading stack">
        <h2>Autoevaluación · {missing.length} pendientes</h2>
        <Prompt q={first} />
        <Review
          q={first}
          answer={e.answers[first.id]}
          assess={(v) => {
            save({
              exam: {
                ...e,
                grades: { ...e.grades, [first.id]: v && !!e.answers[first.id]?.trim() },
              },
            })
            window.scrollTo(0, 0)
          }}
        />
        <small>
          Las respuestas en blanco se registran como pendientes de refuerzo. No se evalúan
          coincidencias de palabras.
        </small>
      </section>
    )
  function group(label: string, key: (q: Item) => string) {
    return (
      <details>
        <summary>{label}</summary>
        {[...new Set(items.map(key))].map((v) => {
          const list = items.filter((q) => key(q) === v)
          return (
            <p key={v}>
              {v} ·{' '}
              <b>
                {list.filter((q) => correct(e, q)).length} de {list.length}
              </b>
            </p>
          )
        })}
      </details>
    )
  }
  return (
    <div className="stack">
      <div className="grid">
        <section className="panel stack">
          <h2>Resultado · {score}%</h2>
          <Bar value={score} />
          <b>
            {right} correctas · {wrong.length} incorrectas o en blanco
          </b>
          <p>
            Nota orientativa {((right / items.length) * e.scale).toFixed(1)} de {e.scale}.{' '}
            {(right * 100) / items.length >= e.pass ? 'Alcanzaste' : 'Todavía no alcanzaste'} tu
            objetivo de {e.pass}%.
          </p>
          {items.some((q) => q.kind === 'oral') && (
            <small>
              En el oral se cuenta un acierto si se detectan las tres ideas sin contradicciones.
              Revisá la evidencia y el modelo debajo.
            </small>
          )}
          {group('Por autor y módulo', (q) => q.c.m + ' · ' + q.c.author)}
          {group('Por dificultad', (q) => levelNames[q.level])}
          {group('Por concepto', (q) => q.c.term)}
        </section>
        <section className="panel stack">
          <h2>Plan de recuperación</h2>
          {wrong.length ? (
            <>
              <p>
                Hoy, revisá estos temas y volvé a resolver un ejemplo sin mirar. Luego, consultá las
                tarjetas pendientes para repetir la práctica.
              </p>
              {[...new Set(wrong.map((q) => q.c))].map((c) => (
                <a className="link" key={c.id} href={'#tema/' + c.id}>
                  {c.term} →
                </a>
              ))}
              <a className="btn" href="#sesion/errores">
                Practicar dificultades
              </a>
            </>
          ) : (
            <p>
              Probá explicar los conceptos en voz alta. Volvé a las tarjetas cuando se cumpla tu
              intervalo.
            </p>
          )}
          <button
            className="btn secondary"
            onClick={() => {
              reset()
              save({ exam: null })
            }}
          >
            Nuevo simulacro
          </button>
        </section>
      </div>
      <h2>Revisión pregunta por pregunta</h2>
      {items.map((q, i) => (
        <details
          key={q.id}
          open={q.kind === 'oral' && i === items.findIndex((item) => item.kind === 'oral')}
        >
          <summary>
            {i + 1}. {q.c.term} · {correct(e, q) ? 'Correcta' : 'A reforzar'}
          </summary>
          <div className="stack">
            <Prompt q={q} />
            <Review q={q} answer={e.answers[q.id]} ok={correct(e, q)} audio={recordings[q.id]} />
          </div>
        </details>
      ))}
    </div>
  )
}
export default function Exam() {
  const { p, path, go, save } = useApp()
  const [recordings, setRecordings] = useState<Tracks>({})
  const param = path.split('/')[1]
  const [mode, select] = useState(modes.some((v) => v[0] === param) ? param : '')
  const e = p.exam
  return (
    <>
      <Head
        title={e ? e.name : 'Estoy listo para rendir'}
        sub="Simulacros de práctica independientes. El formato y la nota no representan criterios oficiales de la UAI."
      />
      {e ? (
        e.delivered ? (
          <Results e={e} recordings={recordings} reset={() => setRecordings({})} />
        ) : (
          <Test
            e={e}
            recordings={recordings}
            store={(id, blob) => setRecordings((prev) => ({ ...prev, [id]: blob }))}
          />
        )
      ) : mode ? (
        <Setup
          mode={mode}
          close={() => {
            select('')
            go('examenes')
          }}
          start={(exam) => {
            save({ exam })
            select('')
            window.scrollTo(0, 0)
          }}
        />
      ) : (
        <div className="grid">
          {modes.map(([id, label, desc, Icon]) => (
            <button key={id} className="choice panel clickable" onClick={() => select(id)}>
              <span className="badge">
                <Icon />
              </span>
              <span>
                <strong>{label}</strong>
                <small>{desc}</small>
              </span>
            </button>
          ))}
        </div>
      )}
    </>
  )
}
