import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
const assets = readdirSync('.next/static', { recursive: true })
  .filter((n) => /\.(js|woff2|css)$/.test(n))
  .map((n) => '/_next/static/' + n.replaceAll('\\', '/'))
const files = readdirSync('public', { withFileTypes: true }).flatMap((entry) => {
  if (entry.isDirectory() && entry.name === 'media') {
    return readdirSync('public/media', { withFileTypes: true })
      .filter((file) => file.isFile() && /\.(webp|vtt)$/i.test(file.name))
      .map((file) => '/media/' + file.name)
  }
  if (!entry.isFile() || entry.name === 'sw.js' || /\.(mp4|mp3)$/i.test(entry.name)) return []
  return ['/' + entry.name]
})
// Vercel and local builds can store prerendered routes in different locations.
const sections = JSON.parse(readFileSync('src/content/routes.json', 'utf8')).map((n) => '/' + n)
const stamp = createHash('sha256')
  .update(readFileSync('.next/BUILD_ID'))
  .update(JSON.stringify(assets))
  .digest('hex')
  .slice(0, 14)
const script = readFileSync('scripts/worker.js', 'utf8')
writeFileSync(
  'public/sw.js',
  script
    .replace('__CACHE_ID__', stamp)
    .replace('/*URLS*/[]', JSON.stringify(['/', ...sections, ...assets, ...files])),
)
console.log(
  'Material local ' +
    stamp +
    ' · ' +
    (assets.length + files.length + sections.length + 1) +
    ' recursos.',
)
