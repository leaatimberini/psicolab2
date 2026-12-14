import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
const assets = readdirSync('.next/static', { recursive: true })
  .filter((n) => /\.(js|woff2|css)$/.test(n))
  .map((n) => '/_next/static/' + n.replaceAll('\\', '/'))
const files = readdirSync('public')
  .filter((n) => n !== 'sw.js')
  .map((f) => '/' + f)
const sections = readdirSync('.next/server/app')
  .filter((n) => n.endsWith('.html') && !n.startsWith('_') && n !== 'index.html')
  .map((n) => '/' + n.slice(0, -5))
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
