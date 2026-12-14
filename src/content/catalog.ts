import { examplesFirst } from './examplesFirst'
import { examplesLast } from './examplesLast'
import { first, refsFirst } from './first'
import { last, refsLast } from './last'

export const modules = [
  [
    'Edgar Morin',
    'Epistemología de la complejidad',
    '¿Qué perdemos si explicamos un fenómeno por una sola causa?',
    1,
    1,
  ],
  [
    'Martín Chamorro',
    'La influencia de Morin en Pozo',
    '¿Cómo se pasa de repetir información a construir una cultura de la comprensión?',
    1,
    3,
  ],
  [
    'Juan Ignacio Pozo',
    'Aprendices y maestros',
    '¿Qué cambia cuando aprendemos algo nuevo? · Capítulo 2',
    2,
    4,
  ],
  [
    'Juan Ignacio Pozo',
    'Teorías cognitivas del aprendizaje',
    '¿Procesar símbolos alcanza para comprender? · Capítulo 3',
    3,
    5,
  ],
  [
    'María Elena Colombo',
    'La emergencia de las funciones psicológicas superiores',
    '¿Cómo llega un gesto a tener un significado compartido?',
    4,
    6,
  ],
  [
    'Gregorio Klimovsky y Thomas Kuhn',
    'Las desventuras del conocimiento científico',
    '¿Cuándo una dificultad lleva a revisar las reglas de la ciencia?',
    5,
    8,
  ],
  [
    'James V. Wertsch',
    'Vygotsky y la formación social de la mente',
    '¿Qué nos enseña la diferencia entre actuar a solas y con ayuda?',
    6,
    7,
  ],
  [
    'Relaciones entre autores',
    'Cuatro ejes de integración',
    'Complejidad, aprendizaje, cultura y cambio científico.',
    5,
    9,
  ],
] as const
export const refs = [...refsFirst, ...refsLast]
export const normal = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
export const concepts = [...first, ...last].map(
  ([m, page, term, easy, theory, example, application, error, question, link], i, arr) => {
    const index = arr.slice(0, i).filter((r) => r[0] === m).length
    const [author, title, goal, story, lab] = modules[m - 1]
    const id = m + '-' + (index + 1)
    const axis =
      m === 8
        ? ['Complejidad', 'Aprendizaje', 'Historia y cultura', 'Epistemología'][
            Math.floor(index / 4)
          ]
        : undefined
    return {
      m,
      page,
      term,
      easy,
      theory,
      example,
      second: examplesFirst[id] ?? examplesLast[id],
      application,
      error,
      question,
      link,
      index,
      author,
      title,
      story,
      goal,
      lab,
      id,
      axis,
      ref: 'Apunte · pág. ' + page,
      level:
        m === 8
          ? 4
          : index === 0
            ? 1
            : /frente| vs|integra|cambio|principio|ley |dinámica/i.test(term)
              ? 3
              : 2,
    }
  },
)
export type Concept = (typeof concepts)[number]
export const byId = (id: string) => concepts.find((c) => c.id === id)
export const topic = (m: number) => concepts.filter((c) => !m || c.m === m)
export function search(q: string, list = concepts) {
  const query = normal(q)
  if (!query) return list
  const words = query.split(' ').filter((s) => s.length > 2)
  return list
    .map((c) => {
      const title = normal(c.term)
      const all = normal([c.author, c.title, c.easy, c.theory, c.axis].join(' '))
      const score =
        title === query
          ? 1000
          : title.includes(query)
            ? 200
            : all.includes(query)
              ? 100
              : words.reduce((s, w) => s + (title.includes(w) ? 6 : all.includes(w) ? 1 : 0), 0)
      return { c, score }
    })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((r) => r.c)
}
export function related(c: Concept) {
  const other = concepts.filter((v) => v.id !== c.id)
  const rank = (pool: Concept[]) =>
    pool
      .map((v) => ({
        v,
        score:
          normal(v.term)
            .split(' ')
            .filter((w) => w.length > 4 && normal(c.link + ' ' + c.theory).includes(w)).length *
            4 +
          (normal(c.link).includes(normal(v.author.split(' ').at(-1)!)) ? 2 : 0),
      }))
      .sort((a, b) => b.score - a.score)
  const same = rank(other.filter((v) => v.m === c.m))
  const diff = rank(other.filter((v) => v.m !== c.m))
  return [same[0].v, same[1].v, diff[0].v, diff.find((x) => x.v.m !== diff[0].v.m)!.v]
}
export function shuffle<T>(items: T[], random = Math.random) {
  const copy = items.slice()
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}
