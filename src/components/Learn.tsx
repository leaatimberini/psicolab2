import { useEffect, useState } from 'react'
import {
  Check,
  Clapperboard,
  ArrowRight,
  BookOpen,
  MessagesSquare,
  FlaskConical,
  Network,
  Printer,
  Lightbulb,
  LibraryBig,
  NotebookPen,
  Link2,
  Target,
  GraduationCap,
} from 'lucide-react'
import { useApp, Head, Tile, Info, Favorite, Bar, TopicSelect } from './common'
import { Narration, VideoLink } from '@/media/Help'
import { ModuleList } from './Home'
import {
  concepts,
  modules,
  topic,
  search,
  refs,
  related,
  byId,
  type Concept,
} from '@/content/catalog'
import { guides, evidence } from '@/content/guides'
import { mastery } from '@/lib/learning'
import { Question } from './Question'
import { lookup } from '@/lib/bank'
const labels = ['En fácil', 'Teoría', 'Ejemplos', 'Conexiones', 'En el parcial', 'Aplicá']
const icons = [Lightbulb, BookOpen, MessagesSquare, Link2, GraduationCap, Target]
function Sources({ m = 0 }: { m?: number }) {
  return (
    <div className="stack prose">
      <h3>Ampliaciones verificadas</h3>
      <small>
        Los enlaces externos necesitan conexión. Cada nota distingue la precisión bibliográfica del
        contenido del apunte.
      </small>
      {[...refs, ...evidence]
        .filter((r) => !m || r.module === m)
        .map((r) => (
          <div key={r.module + r.url + r.title}>
            <a href={r.url} target="_blank" rel="noreferrer">
              <b>{r.title} ↗</b>
            </a>
            <p>{r.note}</p>
          </div>
        ))}
    </div>
  )
}
function Module({ m }: { m: number }) {
  const { p } = useApp()
  const list = topic(m),
    first = list[0],
    n = list.filter((c) => p.read.includes(c.id)).length
  return (
    <>
      <Head
        back="estudiar"
        label="Todos los módulos"
        title={first.title}
        sub={'Módulo ' + m + ' · ' + first.author}
      />
      <div className="two">
        <div className="stack">
          <Info>
            <strong>{first.goal}</strong>
            <p>{guides[m - 1].summary}</p>
          </Info>
          <VideoLink m={m} />
          <div className="row between">
            <h2>Conceptos</h2>
            <small>
              {n} de {list.length} leídos
            </small>
          </div>
          <Bar value={Math.round((n * 100) / list.length)} />
          <div className="list">
            {list.map((c) => (
              <Tile
                key={c.id}
                icon={p.read.includes(c.id) ? <Check /> : c.index + 1}
                href={'tema/' + c.id}
                title={c.term}
                subtitle={[c.axis, mastery(p, c.id)].filter(Boolean).join(' · ')}
              />
            ))}
          </div>
        </div>
        <div className="stack">
          <a
            className="btn"
            href={'#tema/' + (list.find((v) => !p.read.includes(v.id)) || first).id}
          >
            {n ? 'Seguir estudiando' : 'Empezar módulo'} <ArrowRight size={18} />
          </a>
          <Tile
            title="Resumen y cuadro comparativo"
            icon={<LibraryBig />}
            href={'biblioteca/' + m}
          />
          <Tile title="Practicar este módulo" icon={<Target />} href={'sesion/modulo/' + m} />
          <Tile
            title="PsicoHistorias"
            icon={<MessagesSquare />}
            href={'historias/' + first.story}
          />
          <Tile
            title={m === 4 ? 'Mecanicismo y organicismo' : 'Experimentar en el laboratorio'}
            icon={<FlaskConical />}
            href={'laboratorio/' + (m === 4 ? 9 : first.lab)}
          />
          <details>
            <summary>Bibliografía y precisiones</summary>
            <Sources m={m} />
          </details>
        </div>
      </div>
    </>
  )
}
function Lesson({ c, step }: { c: Concept; step: number }) {
  const { save, go, p } = useApp()
  const [reason, setReason] = useState('')
  useEffect(() => {
    if (p.last !== c.id) save({ last: c.id })
  }, [c.id, p.last, save])
  const next = byId(c.m + '-' + (c.index + 2))
  const done = () => {
    save((old) => ({
      ...old,
      read: [...new Set([...old.read, c.id])],
      milestones: { ...old.milestones, ['lectura-' + c.id]: Date.now() },
    }))
    go(next ? 'tema/' + next.id : 'estudiar/' + c.m)
  }
  const items = topic(c.m)
  return (
    <>
      <Head
        back={'estudiar/' + c.m}
        label={'Módulo ' + c.m + ' · ' + c.author}
        title={c.term}
        sub={
          'Concepto ' +
          (c.index + 1) +
          ' de ' +
          items.length +
          ' · ' +
          c.ref +
          (c.axis ? ' · Eje de ' + c.axis : '')
        }
      >
        <Favorite c={c} />
      </Head>
      <div className="two">
        <div className="stack">
          <div className="steps">
            {labels.map((l, i) => {
              const Icon = icons[i]
              return (
                <a
                  key={l}
                  aria-current={step === i + 1 ? 'step' : undefined}
                  href={'#tema/' + c.id + '/' + (i + 1)}
                >
                  <Icon size={17} />
                  {l}
                </a>
              )
            })}
          </div>
          <article className="panel prose stack">
            <div className="eyebrow">
              {step} de 6 ·{' '}
              {
                [
                  'Lectura del apunte',
                  'Contenido del apunte',
                  'Ejemplo didáctico original',
                  'Comparación pedagógica',
                  'Guía de respuesta',
                  'Transferencia',
                ][step - 1]
              }
            </div>
            {step === 1 ? (
              <>
                <h2>Explicámelo fácil</h2>
                <Narration c={c} />
                <details>
                  <summary>Probá explicarlo con tus palabras</summary>Tapá el texto e intentá
                  explicárselo a alguien que nunca cursó la materia. Si te falta una palabra, volvé
                  a la teoría y armá una nueva explicación.
                </details>
              </>
            ) : step === 2 ? (
              <>
                <h2>Ahora entendamos la teoría</h2>
                <p>{c.theory}</p>
                <Info>
                  <b>Para distinguirlo</b>
                  <p>{c.link}</p>
                </Info>
                <details>
                  <summary>Precisiones bibliográficas del módulo</summary>
                  <Sources m={c.m} />
                </details>
              </>
            ) : step === 3 ? (
              <>
                <h2>Veamos un ejemplo</h2>
                <p>{c.example}</p>
                <Info>{c.easy}</Info>
                <h3>¿Y si cambia la situación?</h3>
                <p>{c.second}</p>
                <details>
                  <summary>Interpretar el caso</summary>
                  <b>{c.term}.</b> {c.theory}
                </details>
                <Tile
                  href={'historias/' + c.story}
                  title="Recorré una situación relacionada"
                  subtitle="Ficción educativa del módulo"
                />
              </>
            ) : step === 4 ? (
              <>
                <h2>Conectemos los conceptos</h2>
                <p>{c.link}</p>
                <h3>Para comparar</h3>
                {related(c)
                  .slice(0, 3)
                  .map((r) => (
                    <Tile key={r.id} title={r.term} subtitle={r.easy} href={'tema/' + r.id} />
                  ))}
                <a className="link" href={'#mapa/' + c.id}>
                  Abrir mapa mental <Network size={18} />
                </a>
              </>
            ) : step === 5 ? (
              <>
                <h2>{c.question}</h2>
                <p>
                  Ensayá primero sin mirar el modelo. Presentá el concepto, desarrollá su mecanismo
                  y justificá tu ejemplo.
                </p>
                <details>
                  <summary>Respuesta breve</summary>
                  {c.easy}
                </details>
                <details>
                  <summary>Modelo desarrollado</summary>
                  {c.theory} {c.example} {c.link}
                </details>
                <Info>
                  <b>Para corregirte</b>
                  <p>
                    ¿Ubicaste «{c.term}» en el marco de {c.author}? ¿Explicaste el rasgo central y
                    por qué tu ejemplo lo muestra? ¿Evitaste esta afirmación incorrecta?
                  </p>
                  <p className="bad">«{c.error}»</p>
                </Info>
              </>
            ) : (
              <>
                <h2>Demostrá que lo entendiste</h2>
                <p>
                  Señalá dos pistas del caso que fundamenten la elección. Explicá qué cambiarías
                  para que correspondiera otra opción.
                </p>
                <textarea
                  placeholder="Escribí tu justificación o explicala en voz alta"
                  aria-label="Justificación"
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                />
                <Question q={lookup.get('ap-' + c.id)!} />
                <details>
                  <summary>Revisá tu justificación</summary>
                  <p>
                    ¿Señalaste qué rasgo de la situación ejemplifica esta idea? {c.easy} Revisá
                    además si tu contraste evita este error frecuente.
                  </p>
                  <p>«{c.error}»</p>
                </details>
              </>
            )}
            <div className="row between">
              {step > 1 ? (
                <a className="link" href={'#tema/' + c.id + '/' + (step - 1)}>
                  Anterior
                </a>
              ) : (
                <span />
              )}
              {step < 6 ? (
                <a className="btn" href={'#tema/' + c.id + '/' + (step + 1)}>
                  Siguiente <ArrowRight size={17} />
                </a>
              ) : (
                <button className="btn" onClick={done}>
                  Marcar leído y seguir <Check size={18} />
                </button>
              )}
            </div>
          </article>
        </div>
        <div className="stack">
          <div className="panel stack">
            <h3>{c.title}</h3>
            <small>{mastery(p, c.id)}</small>
            <Bar value={Math.round((step * 100) / 6)} />
            <button className="btn secondary" onClick={done}>
              <Check size={17} />
              {p.read.includes(c.id) ? 'Seguir con el recorrido' : 'Marcar como leído'}
            </button>
          </div>
          <VideoLink m={c.m} />
          <Tile href={'tutor/' + c.id} title="Preguntale a PsicoTutor" icon={<MessagesSquare />} />
          <Tile
            href={'sesion/tema/' + c.id}
            title="Practicar este concepto"
            icon={<NotebookPen />}
          />
          <Tile
            href={'laboratorio/' + c.lab}
            title="Laboratorio del módulo"
            icon={<FlaskConical />}
          />
        </div>
      </div>
    </>
  )
}
function Guide({ m }: { m: number }) {
  const g = guides[m - 1]
  return (
    <article className="panel stack">
      <span className="eyebrow">
        Módulo {m} · {modules[m - 1][0]}
      </span>
      <h2>{modules[m - 1][1]}</h2>
      <p>{g.summary}</p>
      <div className="row">
        {g.keys.map((n) => {
          const c = byId(m + '-' + n)!
          return (
            <a className="pill" key={n} href={'#tema/' + c.id}>
              {c.term}
            </a>
          )
        })}
      </div>
      <h3>Distinciones clave</h3>
      {g.contrast.map(([a, b]) => (
        <div key={a}>
          <strong>{a}</strong>
          <p>{b}</p>
        </div>
      ))}
      <a className="link noprint" href={'#estudiar/' + m}>
        Ver todas las explicaciones <ArrowRight size={16} />
      </a>
    </article>
  )
}
function Library({ arg }: { arg?: string }) {
  const { p, go } = useApp()
  const [q, query] = useState(''),
    [m, choose] = useState(0)
  const id = Number(arg) || 0
  const fav = arg === 'favoritos'
  const print = arg === 'completo' || id > 0
  const list = search(q, topic(m || id)).filter((c) => !fav || p.stars.includes(c.id))
  return (
    <>
      <Head
        title={
          arg === 'fuentes'
            ? 'Fuentes y alcance'
            : fav
              ? 'Mis favoritos'
              : arg === 'glosario'
                ? 'Glosario académico'
                : print
                  ? 'Guía de estudio'
                  : 'Biblioteca'
        }
        back={arg ? 'biblioteca' : undefined}
        label="Biblioteca"
        sub="Resúmenes, comparaciones y preguntas orientativas."
      >
        {arg && (
          <button className="btn secondary" onClick={() => window.print()}>
            <Printer size={16} />
            Imprimir o guardar PDF
          </button>
        )}
      </Head>
      {arg === 'fuentes' ? (
        <div className="stack panel">
          <p>
            Fuente principal · resumen parcial- tysp2.docx.pdf, 9 páginas. Las páginas indicadas en
            las fichas corresponden a ese archivo. Sus referencias numeradas carecen de lista
            bibliográfica y las ediciones citadas en los ejes no están identificadas por completo.
          </p>
          <p>
            Las explicaciones son paráfrasis para estudiar. Los ejemplos, casos hipotéticos,
            ejercicios y diálogos son originales. Los casos documentados enlazan su fuente. Las
            conexiones pedagógicas no implican equivalencia teórica. No contamos con revisión
            docente ni con un programa oficial de esta comisión.
          </p>
          <Sources />
        </div>
      ) : !arg ? (
        <div className="stack">
          <div className="grid">
            <Tile
              title="Resumen completo"
              subtitle="Los ocho módulos · versión imprimible"
              icon={<LibraryBig />}
              href="biblioteca/completo"
            />
            <Tile
              title="Glosario académico"
              subtitle={concepts.length + ' conceptos'}
              icon={<BookOpen />}
              href="biblioteca/glosario"
            />
            <Tile
              title="Mis favoritos"
              subtitle={p.stars.length + ' guardados'}
              href="biblioteca/favoritos"
            />
            <Tile
              title="Cuadro interactivo"
              subtitle="Mecanicismo y organicismo"
              href="laboratorio/9"
            />
            <Tile title="Mapa mental" href="mapa" />
            <Tile title="Fuentes y alcance" href="biblioteca/fuentes" />
          </div>
          <h2>Resúmenes por autor y capítulo</h2>
          <div className="list">
            {modules.map(([a, t], i) => (
              <Tile key={i} title={t} subtitle={a} href={'biblioteca/' + (i + 1)} />
            ))}
          </div>
        </div>
      ) : (
        <div className="stack">
          {print && (
            <>
              <div className="noprint">
                <TopicSelect value={id} onChange={(v) => go('biblioteca/' + (v || 'completo'))} />
              </div>
              {modules.map((_, i) => (!id || i + 1 === id ? <Guide key={i} m={i + 1} /> : null))}
              <div className="panel stack">
                <h2>Línea de tiempo orientativa</h2>
                <p>
                  <b>Antigüedad griega</b> · Platón y Aristóteles, dos referencias para el problema
                  del origen del conocimiento.
                </p>
                <p>
                  <b>Década de 1920</b> · Debates metodológicos en la psicología soviética y
                  elaboración del enfoque histórico-cultural.
                </p>
                <p>
                  <b>1956</b> · Hito convencional de la revolución cognitiva según el recorrido de
                  Pozo.
                </p>
                <small>
                  Apunte, págs. 3–5. Los hitos no indican una sucesión lineal entre teorías.
                </small>
              </div>
            </>
          )}
          <h2>{print ? 'Ejemplos, errores y modelos' : 'Conceptos'}</h2>
          <div className="row noprint">
            <input
              type="search"
              aria-label="Filtrar conceptos"
              value={q}
              placeholder="Buscar en el glosario"
              onChange={(e) => query(e.target.value)}
            />
            {!id && <TopicSelect value={m} onChange={choose} />}
          </div>
          {list.length === 0 && (
            <Info>
              {fav
                ? 'Guardá fichas con el marcador que aparece al lado del título.'
                : 'Probá con otro término.'}
            </Info>
          )}
          {list.map((c) => (
            <article key={c.id} className="panel stack">
              <div className="row between">
                <a className="link" href={'#tema/' + c.id}>
                  <h3>{c.term}</h3>
                </a>
                <Favorite c={c} />
              </div>
              <small>
                {c.author} · {c.ref}
              </small>
              <p>{c.easy}</p>
              {print ? (
                <>
                  <p>
                    <b>{c.question}</b> {c.theory}
                  </p>
                  <p>
                    <b>Ejemplos.</b> {c.example} {c.second}
                  </p>
                  <p>
                    <b>Error a evitar.</b> {c.error}
                  </p>
                </>
              ) : (
                <details>
                  <summary>Ejemplo y modelo de parcial</summary>
                  {c.question} {c.theory} {c.example}
                </details>
              )}
            </article>
          ))}
        </div>
      )}
    </>
  )
}
export default function Learn() {
  const { path } = useApp()
  const [page, arg, step] = path.split('/')
  const m = Number(arg)
  if (page === 'biblioteca')
    return (
      <Library
        arg={
          Number(arg) > 8 || Number(arg) < 0 || (+arg && !Number.isInteger(+arg)) ? undefined : arg
        }
      />
    )
  if (page === 'tema' && byId(arg))
    return (
      <Lesson
        c={byId(arg)!}
        step={+step >= 1 && +step <= 6 && Number.isInteger(+step) ? +step : 1}
      />
    )
  if (modules[m - 1]) return <Module m={m} />
  return (
    <>
      <Head
        title="Estudiar"
        sub="Siete módulos bibliográficos y un recorrido para conectar autores."
      />
      <Tile
        href="videos"
        title="Videoclases"
        icon={<Clapperboard />}
        subtitle="Ocho casos animados con audio y escenas para repasar"
      />
      <div className="sectionTitle">
        <h2>Módulos</h2>
      </div>
      <ModuleList />
      <div className="sectionTitle">
        <h2>Otros recorridos</h2>
      </div>
      <Tile href="plan" title="Organizá tu tiempo" />
      <Tile href="biblioteca" title="Consultá los resúmenes y el glosario" />
    </>
  )
}
