'use client'
import { useState, useEffect, useRef } from 'react'
import dynamic from 'next/dynamic'
import Image from 'next/image'
import {
  House,
  Clapperboard,
  BookOpen,
  Gamepad2,
  ClipboardList,
  ChartNoAxesColumn,
  FlaskConical,
  LibraryBig,
  Network,
  MessagesSquare,
  Settings,
  Menu,
  X,
  Search,
  Moon,
  Sun,
  CalendarDays,
  ChevronDown,
  PanelLeftOpen,
  CloudOff,
  Sparkles,
  CalendarPlus,
  CalendarCheck2,
} from 'lucide-react'
import { initial, storageKey, decode, type Profile } from '@/lib/learning'
import { App, Tile } from './common'
import Home from './Home'
import { search, byId } from '@/content/catalog'
const Videos = dynamic(() => import('@/media/Videos'))
const Learn = dynamic(() => import('./Learn'))
const Tools = dynamic(() => import('./Tools'))
const Practice = dynamic(() => import('./Practice'))
const Exam = dynamic(() => import('./Exam'))
const Personal = dynamic(() => import('./Personal'))
const Experiences = dynamic(() => import('@/interactive/Experiences'))
const nav = [
  ['inicio', 'Inicio', House],
  ['estudiar', 'Estudiar', BookOpen],
  ['practicar', 'Practicar', Gamepad2],
  ['examenes', 'Exámenes', ClipboardList],
  ['progreso', 'Mi progreso', ChartNoAxesColumn],
  ['videos', 'Videoclases', Clapperboard],
  ['laboratorio', 'Laboratorio', FlaskConical],
  ['historias', 'PsicoHistorias', MessagesSquare],
  ['mapa', 'Mapa mental', Network],
  ['biblioteca', 'Biblioteca', LibraryBig],
  ['tutor', 'PsicoTutor', Sparkles],
  ['plan', 'Mi plan', CalendarDays],
  ['ajustes', 'Configuración', Settings],
] as const
function Brand() {
  return (
    <a className="brand" href="#inicio">
      <Image unoptimized src="/logo.svg" alt="" width={40} height={40} />
      <span>
        PsicoLab <b>II</b>
      </span>
    </a>
  )
}
export default function Shell({ start = 'inicio' }: { start?: string }) {
  const [p, set] = useState(initial),
    [ready, loaded] = useState(false),
    [warning, warn] = useState(''),
    [path, route] = useState(start),
    [modal, show] = useState(''),
    [q, query] = useState(''),
    [offline, net] = useState(false),
    [cached, cache] = useState(false),
    [update, offer] = useState<ServiceWorker | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const [page, arg] = path.split('/')
  const active = ['juegos', 'tarjetas', 'casos', 'sesion'].includes(page)
    ? 'practicar'
    : page === 'tema'
      ? 'estudiar'
      : page
  const save = (patch: Partial<Profile> | ((old: Profile) => Profile)) => {
    if (typeof patch !== 'function' && patch.version === 2) loaded(true)
    set((old) => (typeof patch === 'function' ? patch(old) : { ...old, ...patch }))
  }
  const go = (to: string) => {
    show('')
    location.hash = to
  }
  useEffect(() => {
    let subscribed = true
    function readLocation() {
      const hash = location.hash.slice(1)
      const supported = hash.length <= 130 && /^[a-z]+(?:\/[a-z0-9-]+){0,2}$/.test(hash)
      route(!hash ? start : supported ? hash : 'desconocido')
      show('')
      window.scrollTo(0, 0)
      document.getElementById('contenido')?.focus({ preventScroll: true })
    }
    function keys(e: KeyboardEvent) {
      if (e.key.toLowerCase() === 'k' && (e.ctrlKey || e.metaKey)) {
        e.preventDefault()
        show('search')
      }
    }
    function online() {
      net(!navigator.onLine)
    }
    async function init() {
      try {
        const raw = localStorage.getItem(storageKey)
        if (raw) {
          const getOptions = /"exam"\s*:\s*\{/.test(raw)
            ? (await import('@/lib/bank')).validQuestion
            : undefined
          const previous = decode(raw, getOptions)
          if (!subscribed) return
          set(previous)
        }
        loaded(true)
      } catch {
        warn(
          'No se pudo leer el respaldo local. Se pausó el guardado. Importá una copia o reiniciá desde Configuración.',
        )
      }
    }
    init()
    readLocation()
    online()
    window.addEventListener('hashchange', readLocation)
    window.addEventListener('keydown', keys)
    window.addEventListener('online', online)
    window.addEventListener('offline', online)
    if (process.env.NODE_ENV === 'production' && 'serviceWorker' in navigator) {
      navigator.serviceWorker
        .register('/sw.js')
        .then((reg) => {
          if (reg.waiting && navigator.serviceWorker.controller) offer(reg.waiting)
          reg.onupdatefound = () => {
            const w = reg.installing
            if (w)
              w.onstatechange = () => {
                if (w.state === 'installed' && navigator.serviceWorker.controller) offer(w)
              }
          }
          navigator.serviceWorker.ready.then(() => cache(true))
        })
        .catch(() => cache(false))
    }
    return () => {
      subscribed = false
      window.removeEventListener('hashchange', readLocation)
      window.removeEventListener('keydown', keys)
      window.removeEventListener('online', online)
      window.removeEventListener('offline', online)
    }
  }, [start])
  useEffect(() => {
    const root = document.documentElement
    root.dataset.theme = p.theme
    root.dataset.motion = p.motion ? 'on' : 'off'
    root.style.fontSize = p.size + '%'
    if (!ready) return
    try {
      localStorage.setItem(storageKey, JSON.stringify({ ...p, route: path }))
      warn('')
    } catch {
      warn('El navegador no pudo guardar los cambios. Exportá tu progreso desde Configuración.')
    }
  }, [p, ready, path])
  useEffect(() => {
    if (modal) dialog.current?.showModal()
    else {
      dialog.current?.close()
      query('')
    }
  }, [modal])
  const links = (start: number, end: number) =>
    nav.slice(start, end).map(([id, label, Icon]) => (
      <a
        key={id}
        href={'#' + id}
        aria-current={active === id ? 'page' : undefined}
        onClick={() => show('')}
      >
        <Icon size={21} />
        {label}
      </a>
    ))
  const date = p.date
    ? new Date(p.date).toLocaleString('es-AR', {
        day: 'numeric',
        month: 'short',
        hour: '2-digit',
        minute: '2-digit',
      })
    : ''
  const primary = (
    <>
      <nav aria-label="Principal">{links(0, 5)}</nav>
      <div className="divider" />
      <div className="navtitle">Explorar</div>
      <nav aria-label="Recursos">{links(5, 11)}</nav>
    </>
  )
  const menu = (
    <>
      <div className="side-top">
        <Brand />
      </div>
      {primary}
      <div className="side-end">
        <a className="datebox" href="#plan" onClick={() => show('')}>
          <span>
            <CalendarDays size={19} />
            Mi parcial
          </span>
          <small>{date || 'Organizá tu tiempo de estudio'}</small>
          <b>
            {date ? <CalendarCheck2 size={16} /> : <CalendarPlus size={16} />}
            {date ? 'Ver mi plan' : 'Configurar fecha'}
          </b>
        </a>
        <nav>{links(12, 13)}</nav>
      </div>
    </>
  )
  const results = q.trim() ? search(q).slice(0, 25) : []
  const c = byId(p.last)!
  let screen
  if (page === 'inicio') screen = <Home />
  else if (page === 'videos') screen = <Videos id={Number(arg)} />
  else if (['estudiar', 'tema', 'biblioteca'].includes(page)) screen = <Learn />
  else if (['tutor', 'mapa'].includes(page)) screen = <Tools />
  else if (['practicar', 'tarjetas', 'casos', 'sesion', 'juegos'].includes(page))
    screen = <Practice />
  else if (page === 'examenes') screen = <Exam />
  else if (['progreso', 'ajustes', 'plan'].includes(page)) screen = <Personal />
  else if (
    (page === 'historias' || page === 'laboratorio') &&
    (!arg || (+arg >= 1 && +arg <= (page === 'historias' ? 6 : 9) && Number.isInteger(+arg)))
  )
    screen = (
      <Experiences
        kind={page}
        index={arg ? +arg : undefined}
        go={go}
        complete={(id, m, ok) => {
          if (ok) save((old) => ({ ...old, milestones: { ...old.milestones, [id]: Date.now() } }))
        }}
      />
    )
  else screen = <Tile title="No encontramos esa actividad. Volvé a Inicio" href="inicio" />
  return (
    <App.Provider value={{ p, save, go, path, offline, cached }}>
      <div
        data-boot={!ready && !warning ? 'pending' : undefined}
        className={'site' + (p.focus ? ' focused' : '')}
      >
        <a
          className="skip"
          href="#contenido"
          onClick={(e) => {
            e.preventDefault()
            document.getElementById('contenido')?.focus()
          }}
        >
          Saltar al contenido
        </a>
        <aside className="sidebar" aria-label="Menú de navegación">
          {menu}
        </aside>
        <div className="workspace">
          <div className="top">
            <div className="mobilebrand">
              <button className="icon" aria-label="Abrir menú" onClick={() => show('menu')}>
                <Menu />
              </button>
              <Brand />
            </div>
            {p.focus ? (
              <button className="btn secondary" onClick={() => save({ focus: false })}>
                <PanelLeftOpen size={18} />
                Salir de concentración
              </button>
            ) : page === 'inicio' ? (
              <div className="greeting">
                <h1>
                  ¡Hola, {p.name || 'estudiante'}! <span aria-hidden="true">👋</span>
                </h1>
                <p>Teorías y Sistemas Psicológicos II</p>
              </div>
            ) : (
              <div className="crumb">
                <a href="#inicio">Inicio</a> /{' '}
                <b>{nav.find((v) => v[0] === active)?.[1] || 'PsicoLab II'}</b>
              </div>
            )}
            <div className="actions">
              <button
                className="find"
                aria-label="Buscar temas y autores"
                onClick={() => show('search')}
              >
                <Search size={18} />
                <span>Buscar temas, autores...</span>
                <kbd>Ctrl K</kbd>
              </button>
              <button
                className="icon theme"
                aria-label={p.theme === 'dark' ? 'Modo claro' : 'Modo oscuro'}
                onClick={() => save({ theme: p.theme === 'dark' ? 'light' : 'dark' })}
              >
                {p.theme === 'dark' ? <Sun /> : <Moon />}
              </button>
              <button
                className="avatar"
                aria-label="Perfil y preferencias"
                onClick={() => show('profile')}
              >
                <Image src="/avatar.svg" alt="" width={39} height={39} unoptimized />
                <ChevronDown size={16} />
              </button>
            </div>
          </div>
          <main id="contenido" tabIndex={-1}>
            {offline && (
              <div className="notice">
                <CloudOff size={17} />
                Sin conexión. Las referencias externas requieren internet.
              </div>
            )}
            {warning && (
              <div role="alert" className="notice">
                {warning}{' '}
                <button className="link" onClick={() => go('ajustes')}>
                  Configuración
                </button>
                {!ready && (
                  <button
                    className="link"
                    onClick={() => {
                      if (confirm('¿Reemplazar el archivo ilegible con el progreso actual?'))
                        loaded(true)
                    }}
                  >
                    Reactivar guardado
                  </button>
                )}
              </div>
            )}
            {update && (
              <button
                className="btn secondary"
                onClick={() => {
                  navigator.serviceWorker.addEventListener(
                    'controllerchange',
                    () => location.reload(),
                    { once: true },
                  )
                  update.postMessage('activate')
                }}
              >
                Actualizar materiales
              </button>
            )}
            {page === 'inicio' && !p.focus && (
              <div className="greeting mobilegreet">
                <h1>
                  ¡Hola, {p.name || 'estudiante'}! <span aria-hidden="true">👋</span>
                </h1>
                <p>Teorías y Sistemas Psicológicos II</p>
              </div>
            )}
            <div className="screen" key={path}>
              {ready || warning || page === start ? (
                screen
              ) : (
                <p role="status">Recuperando tu sesión…</p>
              )}
            </div>
          </main>
          <footer>
            PsicoLab II · Aprendé, comprendé y conectá.
            <br />
            Apoyo independiente para estudiantes de Psicología. Sin afiliación oficial con la UAI.{' '}
            <a href="#biblioteca/fuentes">Fuentes y alcance</a>
            <div className="developerCredit">
              <span>
                Desarrollado por: <strong>Leandro Emanuel Timberini</strong>
              </span>
              <a
                href="https://www.instagram.com/leaa.emanuel/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none">
                  <rect
                    x="3"
                    y="3"
                    width="18"
                    height="18"
                    rx="5"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                  <circle cx="12" cy="12" r="4.25" stroke="currentColor" strokeWidth="2" />
                  <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" />
                </svg>
                Instagram: @leaa.emanuel
              </a>
            </div>
          </footer>
        </div>
        <nav className="bottom" aria-label="Navegación móvil">
          {links(0, 5)}
        </nav>
        <dialog
          aria-label={modal === 'search' ? 'Buscar' : modal === 'profile' ? 'Perfil' : 'Menú'}
          className={'dialog ' + modal}
          ref={dialog}
          onCancel={() => show('')}
          onClick={(e) => {
            if (e.target === e.currentTarget) show('')
          }}
        >
          <div
            className="dialogbody"
            onClick={(e) => {
              if ((e.target as HTMLElement).closest('a')) show('')
            }}
          >
            <button className="icon close" aria-label="Cerrar" onClick={() => show('')}>
              <X />
            </button>
            {modal === 'menu' ? (
              menu
            ) : modal === 'profile' ? (
              <div className="stack">
                <h2>{p.name || 'Estudiante'}</h2>
                <Tile title="Perfil y preferencias" href="ajustes" />
                <Tile title="Mi plan" href="plan" />
                <Tile title="Favoritos" href="biblioteca/favoritos" />
                <button
                  className="btn secondary"
                  onClick={() => {
                    save({ focus: !p.focus })
                    show('')
                  }}
                >
                  {p.focus ? 'Salir de concentración' : 'Modo concentración'}
                </button>
              </div>
            ) : modal === 'search' ? (
              <div className="stack">
                <h2>Buscar</h2>
                <input
                  autoFocus
                  type="search"
                  aria-label="Buscar"
                  placeholder="Autor, actividad o concepto"
                  value={q}
                  onChange={(e) => query(e.target.value)}
                />
                <div className="list">
                  {!q.trim() && (
                    <Tile title={c.term} subtitle="Tu punto de partida" href={'tema/' + c.id} />
                  )}
                  {nav
                    .filter(([, l]) => l.toLowerCase().includes(q.toLowerCase()))
                    .map(([id, label]) => (
                      <Tile key={id} href={id} title={label} />
                    ))}
                  {results.map((v) => (
                    <Tile key={v.id} title={v.term} subtitle={v.author} href={'tema/' + v.id} />
                  ))}
                  {q.trim() && !results.length && (
                    <small>Sin conceptos coincidentes. Probá con otro término.</small>
                  )}
                </div>
              </div>
            ) : null}
          </div>
        </dialog>
      </div>
    </App.Provider>
  )
}
