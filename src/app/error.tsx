'use client'
import Link from 'next/link'
export default function Problem({ reset }: { reset: () => void }) {
  return (
    <main className="panel">
      <h1>No se pudo abrir la actividad</h1>
      <p>Comprobá la conexión si es la primera visita.</p>
      <button className="btn" onClick={reset}>
        Reintentar
      </button>{' '}
      <Link href="/">Volver al inicio</Link>
    </main>
  )
}
