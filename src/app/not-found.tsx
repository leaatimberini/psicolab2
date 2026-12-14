import Link from 'next/link'
export default function Missing() {
  return (
    <main className="panel">
      <h1>Esta página no existe</h1>
      <Link href="/#inicio">Volver a PsicoLab II</Link>
    </main>
  )
}
