import { createContext, useContext } from 'react'
import { ChevronRight, ArrowLeft, Bookmark } from 'lucide-react'
import { modules, type Concept } from '@/content/catalog'
import { type Profile, initial, toggle } from '@/lib/learning'
type Store = {
  p: Profile
  save: (next: Partial<Profile> | ((prev: Profile) => Profile)) => void
  go: (path: string) => void
  path: string
  offline: boolean
  cached: boolean
}
export const App = createContext<Store>({
  p: initial,
  save: () => {},
  go: () => {},
  path: 'inicio',
  offline: false,
  cached: false,
})
export const useApp = () => useContext(App)
export function Head({
  back,
  label,
  title,
  sub,
  children,
}: {
  back?: string
  label?: string
  title: string
  sub?: string
  children?: React.ReactNode
}) {
  return (
    <header className="head">
      {back && (
        <a className="link" href={'#' + back}>
          <ArrowLeft size={17} />
          {label || 'Volver'}
        </a>
      )}
      <div className="row between">
        <h1>{title}</h1>
        {children}
      </div>
      {sub && <p>{sub}</p>}
    </header>
  )
}
export function Bar({ value }: { value: number }) {
  return (
    <div
      className="bar"
      role="progressbar"
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label="Progreso"
    >
      <i style={{ width: value + '%' }} />
    </div>
  )
}
export function Favorite({ c }: { c: Concept }) {
  const { p, save } = useApp()
  const has = p.stars.includes(c.id)
  return (
    <button
      className="icon"
      aria-pressed={has}
      aria-label={has ? 'Quitar de favoritos' : 'Guardar en favoritos'}
      onClick={() => save({ stars: toggle(p.stars, c.id) })}
    >
      <Bookmark fill={has ? 'currentColor' : 'none'} />
    </button>
  )
}
export function TopicSelect({
  value,
  onChange,
  all = true,
}: {
  value: number
  onChange: (n: number) => void
  all?: boolean
}) {
  return (
    <select
      aria-label="Módulo o autor"
      value={value}
      onChange={(e) => onChange(Number(e.target.value))}
    >
      {all && <option value={0}>Todos los módulos</option>}
      {modules.map(([a], i) => (
        <option value={i + 1} key={i}>
          {i + 1} · {a}
        </option>
      ))}
    </select>
  )
}
export function Tile({
  href,
  title,
  subtitle,
  icon,
}: {
  href: string
  title: string
  subtitle?: string
  icon?: React.ReactNode
}) {
  return (
    <a className="tile" href={'#' + href}>
      {icon && <span className="badge">{icon}</span>}
      <span className="grow">
        <strong>{title}</strong>
        {subtitle && <small>{subtitle}</small>}
      </span>
      <ChevronRight size={18} />
    </a>
  )
}
export const levelNames = [
  '',
  'Reconocimiento',
  'Comprensión',
  'Aplicación',
  'Integración y análisis',
]
export function LevelSelect({ value, onChange }: { value: number; onChange: (n: number) => void }) {
  return (
    <select aria-label="Dificultad" value={value} onChange={(e) => onChange(+e.target.value)}>
      {levelNames.map((n, i) => (
        <option key={i} value={i}>
          {n || 'Toda dificultad'}
        </option>
      ))}
    </select>
  )
}
export function Info({ children }: { children: React.ReactNode }) {
  return <div className="info">{children}</div>
}
