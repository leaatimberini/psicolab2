import type { Metadata, Viewport } from 'next'
import '@fontsource-variable/dm-sans/index.css'
import './globals.css'
import './study.css'
import './media.css'
const title = 'PsicoLab II · Teorías y Sistemas Psicológicos II'
const description =
  'Aprendé, comprendé y conectá. Módulos, historias y simulacros independientes para preparar tu parcial de Psicología.'
export const metadata: Metadata = {
  title,
  description,
  manifest: '/manifest.webmanifest',
  icons: { icon: '/logo.svg', apple: '/apple.png' },
  openGraph: { title, description, locale: 'es_AR', type: 'website' },
  appleWebApp: { capable: true, title: 'PsicoLab II' },
}
export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#6946eb',
}
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-AR" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "if(location.hash.length>1&&(location.pathname!=='/'||location.hash!=='#inicio'))document.documentElement.dataset.entry='deep'",
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
