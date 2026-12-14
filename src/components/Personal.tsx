import { useRef, useState } from 'react'
import {
  Award,
  BookOpen,
  CalendarDays,
  Check,
  Clock3,
  Download,
  FlaskConical,
  Layers,
  Moon,
  Printer,
  RotateCcw,
  Sun,
  Target,
  Upload,
} from 'lucide-react'
import { useApp, Head, Tile, Bar, Info, TopicSelect, levelNames } from './common'
import {
  withDate,
  decode,
  initial,
  xp,
  due,
  mastery,
  recommend,
  type Profile,
} from '@/lib/learning'
import { concepts, topic, byId, type Concept } from '@/content/catalog'
import { guides } from '@/content/guides'
import './personal.css'

const options = [
  ['auto', 'Según mi fecha'],
  ['m15', 'Tengo 15 minutos'],
  ['m30', 'Tengo 30 minutos'],
  ['m60', 'Tengo una hora'],
  ['d7', 'Me quedan siete días'],
  ['d3', 'Me quedan tres días'],
  ['d1', 'Rindo mañana'],
  ['d0', 'Rindo hoy'],
]
const dayNumber = (d: Date) => Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000
const stamp = (n: number) =>
  new Date(n).toLocaleString('es-AR', {
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  })
const states = [
  'Sin estudiar',
  'En exploración',
  'En aprendizaje',
  'Necesita refuerzo',
  'Comprendido',
  'Consolidado',
]

type Task = [string, string, string]
function itinerary(
  p: Profile,
  focus: Concept,
  mix: Concept[],
  mins: number,
  left: number | undefined,
  pending: boolean,
  weak: boolean,
) {
  const lesson: Task = ['Leé y explicá', focus.term, 'tema/' + focus.id]
  const apply: Task = ['Probá sin mirar', focus.question, 'tema/' + focus.id + '/6']
  const cards: Task = [
    'Recuperá de memoria',
    pending
      ? 'Empezá por las tarjetas pendientes.'
      : 'Recordá la respuesta antes de dar vuelta cada tarjeta.',
    pending ? 'tarjetas/pendientes' : 'tarjetas',
  ]
  const errors: Task = weak
    ? ['Revisá los errores', 'Explicá qué dato te faltó reconocer.', 'sesion/refuerzo']
    : [
        'Contrastá respuestas',
        focus.term + ' · Compará tu explicación con el modelo.',
        'tema/' + focus.id + '/5',
      ]
  const compare: Task = [
    'Compará dos teorías',
    'Contrastá cómo entiende el cambio cada perspectiva.',
    'laboratorio/9',
  ]
  const links: Task = [
    'Conectá a los autores',
    'Elegí un eje y defendé una conexión en voz alta.',
    'biblioteca/8',
  ]
  const test: Task =
    p.exam && !p.exam.delivered
      ? ['Retomá tu simulacro', p.exam.name, 'examenes']
      : ['Hacé un simulacro breve', 'Diez preguntas para ubicar qué repasar.', 'examenes/rapido']
  const work: Task = [
    'Aplicá lo aprendido',
    'Analizá una situación nueva y justificá tu respuesta.',
    'sesion/casos',
  ]
  const other: Task[] = mix.map((c) => [
    'Vinculá con ' + c.author,
    c.title + ' · Buscá una diferencia y una coincidencia.',
    'biblioteca/' + c.m,
  ])
  const normal: Task[] = [
    lesson,
    apply,
    cards,
    work,
    [
      'Explorá otra explicación',
      'Recorré una PsicoHistoria del módulo.',
      'historias/' + focus.story,
    ],
    errors,
  ]
  const tasks: Task[] =
    left === 0
      ? [['Repasá lo esencial', focus.title, 'biblioteca/' + focus.m], errors, compare, links]
      : left === 1
        ? [weak ? errors : links, mins < 10 ? apply : test, weak ? links : compare, cards, errors]
        : left
          ? [lesson, ...other, cards, left === 2 ? work : apply, work, errors]
          : normal
  const count = Math.min(tasks.length, mins <= 10 ? 2 : mins <= 20 ? 3 : mins <= 35 ? 4 : 6)
  const chosen = Array.from(new Set(tasks)).slice(0, count)
  const weights = chosen.map((t) => (t === test ? 3 : t === lesson ? 2 : 1))
  const total = weights.reduce<number>((s, n) => s + n, 0)
  let spent = 0
  return chosen.map(([title, sub, href], i) => {
    const minutes = i === chosen.length - 1 ? mins - spent : Math.floor((mins * weights[i]) / total)
    spent += minutes
    return { title, sub, href, minutes }
  })
}

function Planner() {
  const { p, save } = useApp()
  const now = new Date(),
    today = dayNumber(now)
  const [key = 'auto', start] = p.plan.split('|')
  const mode = options.some((o) => o[0] === key) ? key : 'auto'
  const custom = mode.startsWith('d')
  const exact = mode === 'auto' && !!p.date
  const exam = new Date(p.date)
  const expired = exact && exam <= now
  const remaining = custom
    ? Math.max(0, Number(mode.slice(1)) - Math.max(0, today - (Math.floor(Number(start)) || today)))
    : exact && !expired
      ? dayNumber(exam) - today
      : undefined
  const time = mode.startsWith('m') ? Number(mode.slice(1)) : p.minutes
  const available =
    exact && !expired ? Math.max(0, Math.floor((exam.getTime() - now.getTime()) / 60000)) : Infinity
  const mins = Math.floor(Math.min(time, remaining === 0 ? 20 : 60, available))
  const days = Math.min(7, Math.max(1, remaining ?? 1))
  const pool = recommend(p)
  const hard = pool.filter((c) => mastery(p, c.id) === 'Necesita refuerzo' || due(p, c))
  const pending = hard.some((c) => due(p, c))
  const weak = hard.some((c) => mastery(p, c.id) === 'Necesita refuerzo')
  const featured = pool.filter(
    (c) => guides[c.m - 1].keys.includes(c.index + 1) && !p.read.includes(c.id),
  )
  const rotation = [[8], [6], [7], [5], [4], [3], [1, 2]]
  const intensive = mode === 'd3' || (mode === 'auto' && days <= 3)
  const plan = Array.from({ length: days }, (_, i) => {
    const when = new Date(now)
    when.setDate(now.getDate() + i)
    const left = remaining === undefined ? undefined : remaining - i
    const order =
      intensive && left === 3
        ? [1, 2, 3]
        : intensive && left === 2
          ? [4, 5, 7, 6]
          : left
            ? rotation[(left - 1) % 7]
            : [8]
    const selected = order.map(
      (m) => featured.find((c) => c.m === m) || pool.find((c) => c.m === m)!,
    )
    const focus = hard[i] || (left === undefined ? featured[0] : selected[0]) || pool[0]
    const mix = selected.filter((c) => focus.m !== c.m)
    return { when, focus, tasks: itinerary(p, focus, mix, mins, left, pending, weak) }
  })
  const change = (next: string) => save({ plan: next + '|' + today })
  return (
    <>
      <Head
        title="Mi plan de estudio"
        sub="Elegí un recorrido para hoy o distribuí la práctica hasta el parcial."
      >
        <button className="btn secondary" onClick={() => window.print()}>
          <Printer size={17} />
          Imprimir plan
        </button>
      </Head>
      <div className="two personal-plan">
        <div className="stack noprint">
          <section className="panel stack">
            <h2 className="row">
              <CalendarDays />
              Mi parcial
            </h2>
            <label>
              Fecha y hora local
              <input
                type="datetime-local"
                value={p.date}
                onChange={(e) => {
                  const value = e.target.value
                  save((old) => withDate(old, value))
                }}
              />
            </label>
            <label>
              Tiempo diario · {p.minutes} min
              <input
                type="range"
                min="5"
                max="60"
                step="5"
                value={Math.min(60, p.minutes)}
                onChange={(e) =>
                  save({ minutes: +e.target.value, plan: mode.startsWith('m') ? 'auto' : p.plan })
                }
              />
            </label>
            {p.date && (
              <button className="link" onClick={() => save({ date: '', plan: 'auto' })}>
                Quitar fecha
              </button>
            )}
            <small>
              La fecha del parcial también ajusta los intervalos de repaso. Los recorridos rápidos
              mantienen esa fecha.
            </small>
          </section>
          <section className="panel stack">
            <h2 className="row">
              <Clock3 />
              Recorridos rápidos
            </h2>
            <div className="personal-picks">
              {options.map(([id, name]) => (
                <button
                  key={id}
                  className="btn secondary"
                  aria-pressed={id === mode}
                  onClick={() => change(id)}
                >
                  {name}
                </button>
              ))}
            </div>
            {custom && (
              <small>
                Este recorrido cuenta los días desde que lo elegiste. Tocá su botón para empezar de
                nuevo.
              </small>
            )}
          </section>
        </div>
        <div className="stack">
          {expired && (
            <Info>
              La fecha elegida ya pasó. Te dejamos una sesión libre hasta que la actualices.
            </Info>
          )}
          {mins < 5 ? (
            <Info>Quedan menos de cinco minutos. Hacé una pausa para llegar con calma.</Info>
          ) : (
            <>
              <div className="panel stack">
                <span className="eyebrow">
                  {remaining === undefined
                    ? 'Sesión libre'
                    : remaining === 0
                      ? 'Rindo hoy'
                      : remaining === 1
                        ? 'El día anterior'
                        : 'Faltan ' + remaining + ' días'}{' '}
                  · {mins} min para hoy
                </span>
                <h2>
                  {remaining === 0
                    ? 'Un último repaso'
                    : remaining === 1
                      ? 'Integración y práctica'
                      : plan[0].focus.term}
                </h2>
                <p>
                  {remaining === 0
                    ? 'Recuperá ideas conocidas y revisá solo las dudas centrales.'
                    : remaining === 1
                      ? 'Concentrate en las relaciones entre autores. Si tenés diez minutos o más, probá el simulacro. Reservá tiempo para descansar.'
                      : hard.length
                        ? 'Empezá por los repasos vencidos y los conceptos que te costaron.'
                        : 'Empezá por un concepto central. Después, cerrá el apunte y tratá de explicarlo.'}
                </p>
                <div className="list">
                  {plan[0].tasks.map((t, i) => (
                    <Tile
                      key={i}
                      icon={i + 1}
                      href={t.href}
                      title={t.title + ' · ' + t.minutes + ' min'}
                      subtitle={t.sub}
                    />
                  ))}
                </div>
                <small>
                  Los tiempos son orientativos. {mins >= 30 ? 'Hacé una pausa entre bloques. ' : ''}
                  Podés dejar una actividad pendiente y retomarla cuando quieras.
                </small>
              </div>
              {days > 1 && (
                <>
                  <h2>Los próximos días</h2>
                  {plan.slice(1).map(({ when, focus, tasks }) => (
                    <details key={when.getTime()}>
                      <summary>
                        {when.toLocaleDateString('es-AR', {
                          weekday: 'long',
                          day: 'numeric',
                          month: 'short',
                        })}{' '}
                        · {focus.author}
                      </summary>
                      <div className="stack">
                        <b>{focus.term}</b>
                        <div className="list">
                          {tasks.map((t, i) => (
                            <Tile
                              key={i}
                              title={t.title + ' · ' + t.minutes + ' min'}
                              subtitle={t.sub}
                              href={t.href}
                            />
                          ))}
                        </div>
                      </div>
                    </details>
                  ))}
                  <small>
                    {(remaining ?? 0) > 7 ? 'Mostramos una semana por vez. ' : ''}La propuesta se
                    recalcula según tus avances y repasos. Revisala cada día.
                  </small>
                </>
              )}
            </>
          )}
        </div>
      </div>
    </>
  )
}

function Progress() {
  const { p } = useApp()
  const [module, setModule] = useState(0),
    [stage, setStage] = useState(''),
    [count, more] = useState(8)
  const all = topic(module)
  const stateById = new Map(concepts.map((c) => [c.id, mastery(p, c.id)]))
  const ranked = recommend(p, all)
  const stats = ranked.filter((c) => !stage || stateById.get(c.id) === stage)
  const pending = all.filter((c) => due(p, c))
  const weak = all.filter((c) => stateById.get(c.id) === states[3])
  const points = xp(p)
  const finished = Array.from(stateById.values()).filter((s) => s === states[5]).length
  const awards = [
    ['Primer paso', 'Leé un concepto.', p.read.length > 0],
    [
      'Puente entre autores',
      'Estudiá una relación del módulo 8.',
      p.read.some((id) => id.startsWith('8-')),
    ],
    [
      'Recuperación activa',
      'Repasá cinco tarjetas.',
      p.attempts.filter((e) => e.q.startsWith('flash')).length >= 5,
    ],
    [
      'De la teoría al caso',
      'Resolvé una aplicación correctamente.',
      p.attempts.some((e) => e.applied && e.ok),
    ],
    ['Una idea que perdura', 'Consolidá un concepto.', finished > 0],
    ['Ensayo general', 'Entregá un simulacro.', p.history.length > 0],
  ] as const
  const errors = p.attempts.filter((a) => !a.ok).reverse()
  return (
    <>
      <Head title="Mi progreso" sub="Revisá tus avances y elegí qué practicar a continuación." />
      <div className="two">
        <div className="stack">
          <section className="panel stack">
            <div className="row between">
              <h2>Dominio por concepto</h2>
              <TopicSelect
                value={module}
                onChange={(m) => {
                  setModule(m)
                  more(8)
                  setStage('')
                }}
              />
            </div>
            <label>
              Estado del aprendizaje
              <select
                value={stage}
                onChange={(e) => {
                  setStage(e.target.value)
                  more(8)
                }}
              >
                <option value="">Todos ({all.length})</option>
                {states.map((s) => (
                  <option key={s} value={s}>
                    {s} ({all.filter((c) => stateById.get(c.id) === s).length})
                  </option>
                ))}
              </select>
            </label>
            <div className="row">
              <small>{pending.length} repasos pendientes</small>
              <small>{weak.length} para reforzar</small>
            </div>
            {stats.length > 0 ? (
              <div className="list">
                {stats.slice(0, count).map((c) => {
                  const attempts = p.attempts.filter((e) => e.id === c.id)
                  const latest = attempts.at(-1)
                  const dueDate = p.schedule[c.id]?.due
                  return (
                    <Tile
                      key={c.id}
                      title={c.term}
                      href={'tema/' + c.id}
                      subtitle={[
                        c.author,
                        stateById.get(c.id),
                        latest &&
                          [
                            attempts.filter((e) => e.ok).length +
                              '/' +
                              attempts.length +
                              ' aciertos',
                            'Último intento el ' + stamp(latest.date),
                            'Confianza ' + ['muy baja', 'baja', 'media', 'alta'][latest.confidence],
                          ].join(' · '),
                        dueDate && (due(p, c) ? 'Repasar ahora' : 'Repasar el ' + stamp(dueDate)),
                      ]
                        .filter(Boolean)
                        .join(' · ')}
                    />
                  )
                })}
              </div>
            ) : (
              <Info>Todavía no hay conceptos en este estado para la selección actual.</Info>
            )}
            {count < stats.length && (
              <button className="btn secondary" onClick={() => more((n) => n + 10)}>
                Ver más conceptos
              </button>
            )}
            <details>
              <summary>Cómo surgen las recomendaciones</summary>
              <p>
                Priorizamos los repasos vencidos, los errores y los aciertos con baja confianza. Una
                lectura inicia la exploración. Dos aciertos con confianza separados por al menos
                diez minutos indican comprensión. Para consolidar buscamos tres aciertos, una
                aplicación correcta y al menos un día entre el primero y el último.
              </p>
              <p>
                El próximo repaso puede programarse para dentro de diez minutos o de uno, tres,
                siete o catorce días. Los errores, la confianza y la cercanía del parcial ajustan el
                intervalo.
              </p>
            </details>
          </section>
          <div className="row">
            {weak.length > 0 && (
              <a className="btn" href="#sesion/refuerzo">
                <Target size={17} />
                Reforzar conceptos
              </a>
            )}
            <a
              className="btn secondary"
              href={pending.length ? '#tarjetas/pendientes' : '#tarjetas'}
            >
              <Layers size={17} />
              Repasar tarjetas
            </a>
          </div>
        </div>
        <div className="stack">
          <section className="panel stack">
            <div className="row between">
              <h2>Nivel {1 + Math.floor(points / 150)}</h2>
              <b className="good">{points} XP</b>
            </div>
            <Bar value={Math.round(((points % 150) / 150) * 100)} />
            <small>
              Faltan {150 - (points % 150)} XP para el próximo nivel. Los puntos reflejan actividad.
              Para evaluar tu comprensión, consultá el dominio por concepto.
            </small>
            <h3>
              Logros · {awards.filter((a) => a[2]).length} de {awards.length}
            </h3>
            <div>
              {awards.map(([name, sub, ok]) => (
                <div key={name} className="task">
                  <span className={'badge ' + (ok ? 'color1' : '')}>
                    {ok ? <Check /> : <Award />}
                  </span>
                  <span className="grow">
                    <strong>{name}</strong>
                    <small>
                      {ok ? 'Conseguido · ' : ''}
                      {sub}
                    </small>
                  </span>
                </div>
              ))}
            </div>
          </section>
          <details>
            <summary>Últimos errores ({errors.length})</summary>
            {errors.length ? (
              <div className="list">
                {errors.slice(0, 20).map((a, i) => (
                  <Tile
                    key={i}
                    href={'sesion/tema/' + a.id}
                    title={byId(a.id)!.term}
                    subtitle={stamp(a.date) + ' · ' + levelNames[a.level] + ' · Volver a practicar'}
                  />
                ))}
              </div>
            ) : (
              <p>Cuando una respuesta necesite revisión, vas a poder retomarla desde acá.</p>
            )}
          </details>
          <details>
            <summary>Laboratorio y PsicoHistorias</summary>
            <p>
              {Object.keys(p.milestones).filter((k) => k.startsWith('historia-')).length} de 6
              historias con cierre correcto ·{' '}
              {Object.keys(p.milestones).filter((k) => k.startsWith('laboratorio-')).length} de 9
              experiencias resueltas.
            </p>
            <h3>Zona de desarrollo próximo</h3>
            <p>Así resolviste cada desafío. Se conservan los dos modos si repetiste la tarea.</p>
            {[1, 2, 3].map((n) => (
              <p key={n}>
                <b>Tarea {n}</b> ·{' '}
                {['independiente', 'asistida']
                  .filter((k) => p.milestones['zdp-' + n + '-' + k])
                  .join(' y ') || 'Por resolver'}
              </p>
            ))}
            <a className="link" href="#laboratorio/7">
              Entrar a la simulación
            </a>
          </details>
          <details>
            <summary>Simulacros entregados ({p.history.length})</summary>
            {p.history.length ? (
              <div>
                {[...p.history]
                  .sort((a, b) => b.date - a.date)
                  .map((h, i) => (
                    <p key={i}>
                      <strong>
                        {h.name} · {h.score}%
                      </strong>
                      <small>
                        {stamp(h.date)} · {h.total} preguntas
                      </small>
                    </p>
                  ))}
              </div>
            ) : (
              <a className="link" href="#examenes">
                Elegir un simulacro
              </a>
            )}
          </details>
          <Tile href="plan" icon={<CalendarDays />} title="Organizar el próximo repaso" />
        </div>
      </div>
    </>
  )
}

function Settings() {
  const { p, save, cached, offline } = useApp()
  const file = useRef<HTMLInputElement>(null)
  const [message, notify] = useState(''),
    [busy, wait] = useState(false)
  function backup() {
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob([JSON.stringify(p)], { type: 'application/json' }))
    a.download = 'PsicoLab-II-' + new Date().toISOString().slice(0, 10) + '.json'
    document.body.append(a)
    a.click()
    a.remove()
    setTimeout(() => URL.revokeObjectURL(a.href), 30000)
    notify('Se solicitó la descarga. Verificá que el archivo JSON aparezca en tus descargas.')
  }
  async function restore(blob: File) {
    wait(true)
    notify('Verificando el respaldo…')
    try {
      if (blob.size > 8 * 1024 * 1024) throw Error('Tamaño')
      const raw = await blob.text()
      const { validQuestion } = await import('@/lib/bank')
      const profile = decode(raw, validQuestion)
      if (
        !window.confirm(
          'Este respaldo contiene ' +
            profile.read.length +
            ' conceptos leídos y ' +
            profile.attempts.length +
            ' intentos. ¿Reemplazar los datos y preferencias de este dispositivo?',
        )
      ) {
        notify('Importación cancelada. Se conservaron los datos.')
        return
      }
      save(profile)
      notify('Respaldo importado. Revisá tus preferencias y progreso.')
    } catch {
      notify(
        'No se pudo importar. Elegí un respaldo JSON válido de PsicoLab II de hasta 8 MB. Se conservaron los datos actuales.',
      )
    } finally {
      wait(false)
    }
  }
  function reset() {
    if (
      !window.confirm(
        '¿Reiniciar todo el progreso, los simulacros y la configuración en este navegador? Esta acción no se puede deshacer.',
      )
    )
      return
    save({ ...initial })
    notify('Se reiniciaron el progreso y las preferencias de este navegador.')
  }
  return (
    <>
      <Head
        title="Configuración"
        sub="Personalizá la lectura y administrá los datos de este navegador."
      />
      <div className="grid personal-settings">
        <div className="stack">
          <section className="panel stack">
            <h2>Perfil y apariencia</h2>
            <label>
              Nombre o apodo opcional
              <input
                autoComplete="off"
                value={p.name}
                placeholder="Estudiante"
                maxLength={32}
                onChange={(e) => save({ name: e.target.value })}
              />
            </label>
            <div className="row" role="group" aria-label="Tema">
              {(
                [
                  ['light', 'Claro', Sun],
                  ['dark', 'Oscuro', Moon],
                  ['paper', 'Lectura', BookOpen],
                ] as const
              ).map(([id, title, Icon]) => (
                <button
                  className="btn secondary"
                  key={id}
                  aria-pressed={p.theme === id}
                  onClick={() => save({ theme: id })}
                >
                  <Icon size={16} />
                  {title}
                </button>
              ))}
            </div>
            <label>
              Tamaño del texto · {p.size}%
              <input
                type="range"
                min="90"
                max="145"
                step="5"
                value={p.size}
                onChange={(e) => save({ size: +e.target.value })}
              />
            </label>
            <div>
              <label>
                <input
                  type="checkbox"
                  checked={p.focus}
                  onChange={(e) => save({ focus: e.target.checked })}
                />
                Modo concentración
              </label>
              <small>Oculta las barras de navegación. Podés salir desde el botón superior.</small>
            </div>
            <div>
              <label>
                <input
                  type="checkbox"
                  checked={!p.motion}
                  onChange={(e) => save({ motion: !e.target.checked })}
                />
                Reducir animaciones
              </label>
              <small>También se respeta la preferencia del sistema.</small>
            </div>
          </section>
          <Tile
            href="plan"
            title="Fecha y hora del parcial"
            subtitle={p.date ? stamp(Date.parse(p.date)) : 'Configurá tu plan de estudio'}
            icon={<CalendarDays />}
          />
        </div>
        <div className="stack">
          <section className="panel stack">
            <h2>Mi respaldo</h2>
            <p>
              Tu progreso se guarda automáticamente en este navegador. Si borrás sus datos o el
              dispositivo libera espacio, podés perderlo. Para cambiar de dispositivo, exportá una
              copia e importala en el otro. No hay sincronización automática.
            </p>
            <small>
              El archivo incluye preferencias, respuestas y exámenes en curso. Guardalo en un lugar
              privado.
            </small>
            <div className="row">
              <button className="btn" onClick={backup}>
                <Download size={17} />
                Exportar progreso
              </button>
              <button
                className="btn secondary"
                disabled={busy}
                onClick={() => file.current?.click()}
              >
                <Upload size={17} />
                Importar progreso
              </button>
              <input
                hidden
                type="file"
                aria-label="Archivo de respaldo"
                accept=".json,application/json"
                ref={file}
                onChange={(e) => {
                  const blob = e.currentTarget.files?.[0]
                  e.currentTarget.value = ''
                  if (blob) void restore(blob)
                }}
              />
            </div>
            <div role="status">{message && <Info>{message}</Info>}</div>
            <button className="link personal-reset" disabled={busy} onClick={reset}>
              <RotateCcw size={16} />
              Reiniciar progreso
            </button>
          </section>
          <section className="panel stack">
            <h2>Estudio sin conexión</h2>
            <div className="row">
              <span className="badge">
                <FlaskConical />
              </span>
              <strong>{offline ? 'Sin conexión' : 'Con conexión'}</strong>
            </div>
            <p>
              {cached
                ? 'El servicio local está activo. El acceso sin conexión requiere haber descargado los materiales y que el navegador conserve la copia.'
                : 'Abrí la versión publicada con conexión para que se descarguen los materiales en un navegador compatible.'}
            </p>
            <small>
              Las láminas y los textos están incluidos en la descarga inicial. Los audios y videos
              se guardan a medida que los reproducís, si hay espacio. Las referencias externas
              requieren internet. En Safari podés usar Compartir y agregar la app a la pantalla de
              inicio. Conviene exportar una copia antes de cambiar de navegador o empezar a usar la
              app instalada.
            </small>
          </section>
        </div>
      </div>
    </>
  )
}

export default function Personal() {
  const { path } = useApp()
  const route = path.split('/')[0]
  return route === 'plan' ? <Planner /> : route === 'progreso' ? <Progress /> : <Settings />
}
