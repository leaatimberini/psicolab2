import { concepts, byId, topic, shuffle, type Concept } from '../content/catalog'
import { oral, real, applications, recognition, contrasts, assertions } from '../content/extra'
import { checkOral } from './oral'
import { oralAnswers } from '../content/oralAnswers'
import { cases } from '../content/cases'
import { relations } from '../content/relations'
import { priority, type Profile, type Exam } from './learning'
export const types = {
  mc: 'Opción múltiple',
  vf: 'Verdadero o falso',
  essay: 'Desarrollo',
  oral: 'Oral',
  relation: 'Relación entre autores',
  case: 'Casos',
  error: 'Corrección de errores',
}
export type Kind = keyof typeof types
export type Item = {
  id: string
  c: Concept
  kind: Kind
  level: number
  prompt: string
  options: string[]
  correct: string
  why: string
  notes: Record<string, string>
  ref: string
  skill: string
  tags: string[]
  review: string
  title?: string
  source?: string
}
const data: Item[] = []
function add(
  c: Concept,
  kind: Kind,
  level: number,
  prompt: string,
  correct: string,
  extra: Partial<Item> = {},
) {
  data.push({
    id: kind + '-' + c.id,
    c,
    kind,
    level,
    prompt,
    correct,
    options: [],
    notes: {},
    why: c.theory,
    ref: c.ref,
    skill: ['', 'Reconocer', 'Explicar', 'Aplicar', 'Integrar y analizar'][level],
    tags: [c.term, c.author, c.axis || c.title],
    review: 'Control de estructura · sin validación docente',
    ...extra,
  })
}
// Mezcla reproducible por concepto. Se difunden los bits de la semilla
// antes de cada extracción para evitar ciclos cortos entre índices vecinos.
function rand(seed: number) {
  return () => {
    seed = (seed + 0x9e3779b9) >>> 0
    let x = seed
    x = Math.imul(x ^ (x >>> 16), 0x21f0aaad)
    x = Math.imul(x ^ (x >>> 15), 0x735a2d97)
    return ((x ^ (x >>> 15)) >>> 0) / 4294967296
  }
}
export function distractors(c: Concept, seed: number) {
  const pool = contrasts[c.id]
  if (!pool)
    return shuffle(
      topic(c.m).filter((x) => x.id !== c.id),
      rand(seed),
    ).slice(0, 3)
  const ids = [pool[0], pool[1], shuffle(pool.slice(2), rand(seed))[0]]
  return ids.map((index) => {
    const item = byId(c.m + '-' + index)
    if (!item) throw Error('Falta contraste para ' + c.id)
    return item
  })
}
concepts.forEach((c, i) => {
  const seed = 45178 + c.m * 1000 + c.index
  for (const apply of [false, true]) {
    const choices = [c, ...distractors(c, seed + (apply ? 981 : 0))]
    const situation = applications[c.id] ?? c.application
    const application =
      situation +
      (situation.endsWith('?') ? '' : ' ¿Qué concepto permite interpretar mejor esta situación?')
    const isAuthor =
      (c.m === 4 && [3, 4, 5, 6].includes(c.index + 1)) ||
      (c.m === 5 && [2, 4, 5, 6, 7].includes(c.index + 1))
    const lead = isAuthor
      ? '¿A quién se atribuye este aporte?'
      : [
          '¿Qué concepto expresa esta idea?',
          '¿Qué término corresponde a la descripción?',
          '¿Qué noción se está definiendo?',
        ][i % 3]
    const prompt = apply ? application : lead + ' ' + (recognition[c.id] ?? c.easy)
    add(c, 'mc', apply ? (c.m === 8 ? 4 : 3) : 1, prompt, c.term, {
      id: (apply ? 'ap-' : 'mc-') + c.id,
      options: shuffle(
        choices.map((v) => v.term),
        rand(seed * 341 + (apply ? 971 : 0)),
      ),
      notes: Object.fromEntries(choices.map((x) => [x.term, x.easy])),
    })
  }
  const [truth, claim] = assertions[c.id]
  add(c, 'vf', 2, claim, truth ? 'Verdadero' : 'Falso', {
    options: ['Verdadero', 'Falso'],
    notes: {
      Verdadero: truth
        ? c.easy
        : 'La afirmación contradice la distinción central de «' + c.term + '».',
      Falso: truth ? 'La afirmación se ajusta al concepto de «' + c.term + '».' : c.easy,
    },
  })
  add(c, 'essay', c.m === 8 ? 4 : 2, c.question, c.theory + ' ' + c.example)
  add(
    c,
    'error',
    3,
    'Detectá el problema y reformulá esta afirmación. «' + c.error + '»',
    c.easy + ' ' + c.theory,
  )
})
for (const [id, prompt] of oral) {
  const c = byId(id)!
  add(c, 'oral', c.m === 8 ? 4 : 3, prompt, oralAnswers[id])
}
function find(m: number, t: string) {
  const c = topic(m).find((c) => c.term === t)
  if (!c) throw Error('Falta concepto ' + m + ' ' + t)
  return c
}
relations.forEach(([m, term, prompt, answer], i) =>
  add(find(m, term), 'relation', 4, prompt, answer, { id: 'rel-' + (i + 1) }),
)
cases.forEach(([m, t, title, scene, prompt, answer], i) =>
  add(find(m, t), 'case', 3, scene + '\n\n' + prompt, answer, { id: 'caso-' + (i + 1), title }),
)
real.forEach(({ id, ref, situation, prompt, title, url, answer }, i) =>
  add(byId(id)!, 'case', 4, situation + '\n\n' + prompt, answer, {
    id: 'estudio-' + (i + 1),
    title,
    source: url,
    ref,
  }),
)
export const bank = data
export const lookup = new Map(data.map((v) => [v.id, v]))
export const validQuestion = (id: string) => lookup.get(id)?.options
export const applied = (q: Item) => q.id.startsWith('ap-') || ['case', 'relation'].includes(q.kind)
export function pick(pool: Item[], n: number, p: Profile, adaptive = false) {
  const mix = shuffle(pool)
  if (adaptive) {
    const scores = new Map(concepts.map((c) => [c.id, priority(p, c)]))
    mix.sort((a, b) => scores.get(b.c.id)! - scores.get(a.c.id)!)
  }
  const seen = new Set<string>()
  const first = mix.filter((q) => {
    if (seen.has(q.c.id)) return false
    seen.add(q.c.id)
    return true
  })
  const unique = new Set(first)
  return [...first, ...mix.filter((q) => !unique.has(q))].slice(0, n)
}
export function makeExam(
  name: string,
  items: Item[],
  minutes: number,
  pass: number,
  scale: number,
): Exam {
  const started = Date.now()
  return {
    name,
    ids: items.map((q) => q.id),
    started,
    end: minutes ? started + minutes * 60000 : 0,
    answers: {},
    options: Object.fromEntries(
      items.map((q) => [q.id, q.kind === 'mc' ? shuffle(q.options) : q.options]),
    ),
    marked: [],
    current: 0,
    delivered: false,
    grades: {},
    pass,
    scale,
  }
}
export function correct(e: Exam, q: Item) {
  if (q.kind === 'oral') return checkOral(q.c.id, e.answers[q.id]).ok
  return q.options.length ? e.answers[q.id] === q.correct : !!e.grades[q.id]
}
export function grade(e: Exam) {
  const items = e.ids.map((id) => lookup.get(id)!)
  const right = items.filter((q) => correct(e, q)).length
  return {
    items,
    right,
    score: Math.round((100 * right) / items.length),
    missing: items.filter(
      (q) => !q.options.length && q.kind !== 'oral' && e.grades[q.id] === undefined,
    ),
  }
}
