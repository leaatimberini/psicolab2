import { mkdirSync, writeFileSync } from 'node:fs'
import { concepts } from '../../src/content/catalog'
import { clips } from '../../src/content/clips'

mkdirSync('tmp/media', { recursive: true })
mkdirSync('public/media', { recursive: true })
writeFileSync(
  'tmp/media/input.json',
  JSON.stringify({
    clips,
    lessons: concepts.map(({ id, easy, example }) => ({ id, easy, example })),
  }),
)
