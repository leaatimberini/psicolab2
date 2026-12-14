import { useApp, Bar, Tile } from './common'
import {
  BookOpen,
  CirclePlay,
  Clock3,
  ArrowRight,
  ChevronRight,
  Layers,
  Target,
  Check,
  RotateCcw,
  Sparkles,
  CalendarDays,
  BrainCircuit,
  FlaskConical,
  Network,
  GraduationCap,
  Orbit,
  Library,
  MessagesSquare,
  Lightbulb,
} from 'lucide-react'
import { byId, topic, concepts, modules } from '@/content/catalog'
import { xp, due, recommend, mastery } from '@/lib/learning'
const actions = [
  ['Flashcards', 'Repasá conceptos', 'tarjetas'],
  ['Laboratorio', 'Experimentá', 'laboratorio'],
  ['Juegos', 'Practicá jugando', 'juegos'],
  ['Simulacros', 'Ponete a prueba', 'examenes'],
]
const symbols = [
  Orbit,
  Lightbulb,
  GraduationCap,
  BrainCircuit,
  MessagesSquare,
  FlaskConical,
  Library,
  Network,
]
export function ModuleList({ limit = 8 }: { limit?: number }) {
  const { p } = useApp()
  return (
    <div className="list">
      {modules.slice(0, limit).map(([author, title], i) => {
        const items = topic(i + 1)
        const n = items.filter((x) => p.read.includes(x.id)).length
        const percent = Math.round((n * 100) / items.length)
        const Icon = symbols[i]
        return (
          <a className="tile module" key={i} href={'#estudiar/' + (i + 1)}>
            <span className={'badge color' + (i % 4)}>
              <Icon />
            </span>
            <div className="grow">
              <small>
                Módulo {i + 1} · {author}
              </small>
              <strong>{title}</strong>
            </div>
            <div className="modulebar">
              <small>{percent}%</small>
              <Bar value={percent} />
            </div>
            <ChevronRight size={17} />
          </a>
        )
      })}
    </div>
  )
}
export default function Home() {
  const { p } = useApp()
  const last = byId(p.last)!
  const c = p.read.includes(last.id)
    ? concepts.find((v) => !p.read.includes(v.id) && v.m === last.m) ||
      concepts.find((v) => !p.read.includes(v.id)) ||
      last
    : last
  const list = topic(c.m),
    read = list.filter((v) => p.read.includes(v.id)).length
  const pending = concepts.filter((v) => due(p, v)),
    weak = recommend(p).filter((v) => mastery(p, v.id) === 'Necesita refuerzo')
  const percent = Math.round((100 * p.read.length) / concepts.length)
  const today = new Date().toDateString()
  const events = p.attempts.filter((e) => new Date(e.date).toDateString() === today)
  const done = [
    Object.entries(p.milestones).some(
      ([k, v]) => k.startsWith('lectura') && new Date(v).toDateString() === today,
    ),
    events.filter((e) => e.q.startsWith('flash')).length >= 5,
    events.some((e) => e.applied),
  ]
  const tasks = [
    ['Estudiá un concepto', c.term, 'tema/' + c.id, BookOpen, '5 min'],
    [
      'Repasá 5 flashcards',
      pending.length ? pending.length + ' pendientes' : 'Recuperación activa',
      pending.length ? 'tarjetas/pendientes' : 'tarjetas',
      Layers,
      '3 min',
    ],
    ['Resolvé un caso', weak[0]?.term || 'Aplicá la teoría', 'sesion/casos', Target, '5 min'],
  ] as const
  return (
    <>
      <article className="hero">
        <div className="heroArt" />
        <div className="heroContent">
          <div className="row kicker">
            <span>
              <BookOpen size={15} />
              Módulo {c.m}
            </span>
            <i />
            {c.author}
          </div>
          <h2>{c.title}</h2>
          <div className="row metrics">
            <span>
              <Layers size={16} />
              {read ? read + ' de ' : ''}
              {list.length} conceptos
            </span>
            <span>
              <Clock3 size={16} />
              {Math.max(1, list.length - read) * 3} min aprox.
            </span>
          </div>
          <div className="row heroButtons">
            <a href={'#tema/' + c.id} className="btn heroCta">
              {p.read.length || p.last !== '1-1' ? 'Continuar estudiando' : 'Empezar a estudiar'}{' '}
              <ArrowRight size={19} />
            </a>
            <a className="btn secondary heroVideo" href={'#videos/' + c.m}>
              <CirclePlay size={20} /> Ver video
            </a>
          </div>
        </div>
      </article>
      <div className="sectionTitle">
        <h2>Accesos rápidos</h2>
      </div>
      <div className="shortcuts">
        {actions.map(([name, desc, to], i) => (
          <a className="shortcut" key={name} href={'#' + to}>
            <i className={'art art' + i} />
            <span>
              <strong>{name}</strong>
              <small>{desc}</small>
            </span>
            <ChevronRight size={17} />
          </a>
        ))}
      </div>
      <div className="two homebottom">
        <section className="panel">
          <div className="row between">
            <h2>Misiones de hoy</h2>
            <a className="link" href="#plan">
              Ver plan <ArrowRight size={15} />
            </a>
          </div>
          <div className="missions">
            {tasks.map(([title, sub, to, Icon, time], i) => (
              <a className="task" key={title} href={'#' + to}>
                <span className={'badge color' + i}>{done[i] ? <Check /> : <Icon />}</span>
                <span className="grow">
                  <strong>{title}</strong>
                  <small>{done[i] ? 'Completada' : sub}</small>
                </span>
                <small>
                  <Clock3 size={14} />
                  {time}
                </small>
                <ChevronRight size={16} />
              </a>
            ))}
          </div>
        </section>
        <section className="panel">
          <div className="row between">
            <h2>Tu progreso</h2>
            <a href="#progreso" className="link">
              Ver detalle <ArrowRight size={15} />
            </a>
          </div>
          <div className="progresspreview">
            <div
              className="donut"
              style={{
                background: 'conic-gradient(var(--primary) ' + percent + '%,var(--soft) 0)',
              }}
            >
              <strong>{percent}%</strong>
            </div>
            <div>
              <strong>
                {p.read.length} de {concepts.length} conceptos
              </strong>
              <small>Recorrido general</small>
              <b className="xp">
                <Sparkles size={15} /> Nivel {1 + Math.floor(xp(p) / 150)} · {xp(p)} XP
              </b>
            </div>
          </div>
          <a className="metricline" href="#tarjetas/pendientes">
            <RotateCcw size={17} />
            Repasos pendientes <b>{pending.length}</b>
          </a>
          <a className="metricline" href="#progreso">
            <Target size={17} />
            Para reforzar <b>{weak.length}</b>
          </a>
        </section>
      </div>
      {p.exam && !p.exam.delivered && (
        <Tile title="Continuar el simulacro en curso" href="examenes" />
      )}
      <div className="sectionTitle">
        <h2>Tus módulos</h2>
        <a className="link" href="#estudiar">
          Ver todos <ArrowRight size={16} />
        </a>
      </div>
      <ModuleList />
      <div className="sectionTitle">
        <h2>Recomendación del día</h2>
      </div>
      <Tile
        title={
          weak.length
            ? 'Volvé a practicar ' + weak[0].term
            : pending.length
              ? 'Es hora de recordar ' + pending[0].term
              : 'Probá explicar ' + c.term + ' con tus palabras'
        }
        subtitle={
          weak.length
            ? 'Tu último intento mostró una dificultad.'
            : pending.length
              ? 'Ya se cumplió el intervalo de repaso.'
              : 'Empezá con un ejemplo y después recuperá el término académico.'
        }
        href={
          weak.length
            ? 'sesion/refuerzo'
            : pending.length
              ? 'tarjetas/pendientes'
              : 'tema/' + c.id + '/6'
        }
        icon={<Sparkles />}
      />
      <Tile
        title={
          p.date
            ? 'Parcial · ' + new Date(p.date).toLocaleString('es-AR')
            : 'Configurar fecha del parcial'
        }
        subtitle="Organizá tus próximos repasos"
        href="plan"
        icon={<CalendarDays />}
      />
    </>
  )
}
