import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
const assets = readdirSync('.next/static', { recursive: true })
  .filter((n) => /\.(js|woff2|css)$/.test(n))
  .map((n) => '/_next/static/' + n.replaceAll('\\', '/'))
const files = readdirSync('public')
  .filter((n) => n !== 'sw.js')
  .map((f) => '/' + f)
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
