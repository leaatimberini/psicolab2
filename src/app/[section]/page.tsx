import Shell from '@/components/Shell'
import { notFound } from 'next/navigation'
const pages = [
  'estudiar',
  'practicar',
  'examenes',
  'historias',
  'laboratorio',
  'biblioteca',
  'tutor',
  'mapa',
]
export const dynamicParams = false
export function generateStaticParams() {
  return pages.map((section) => ({ section }))
}
export default async function Section({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params
  if (!pages.includes(section)) notFound()
  return <Shell start={section} />
}
