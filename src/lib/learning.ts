import { z } from 'zod'
import { type Concept, concepts, byId } from '../content/catalog'
z.config({ jitless: true })
const key = z.string().max(100)
const validId = z.string().refine((s) => !!byId(s))
const item = z.object({
  id: validId,
  q: key,
  date: z.number().nonnegative(),
  ok: z.boolean(),
  confidence: z.int().min(0).max(3),
  level: z.int().min(1).max(4),
  applied: z.boolean(),
})
export type Attempt = z.infer<typeof item>
const exam = z.object({
  name: key,
  ids: z.array(key).min(1).max(100),
  answers: z.record(key, z.string().max(4000)),
  options: z.record(key, z.array(z.string().max(900)).max(8)),
  marked: z.array(key),
  current: z.int().nonnegative(),
  end: z.number(),
  delivered: z.boolean(),
  grades: z.record(key, z.boolean()),
  pass: z.number().min(1).max(100),
  scale: z.number().min(1).max(100),
  started: z.number(),
})
export type Exam = z.infer<typeof exam>
const schema = z.object({
  version: z.literal(2),
  name: z.string().max(32),
  date: z
    .string()
    .max(20)
    .refine((x) => !x || !isNaN(Date.parse(x))),
  minutes: z.number().min(5).max(120),
  theme: z.enum(['light', 'dark', 'paper']),
  motion: z.boolean(),
  size: z.number().min(90).max(145),
  focus: z.boolean(),
  read: z.array(validId),
  stars: z.array(validId),
  last: validId,
  attempts: z.array(item).max(5000),
  schedule: z.record(validId, z.object({ due: z.number(), box: z.number().min(0).max(4) })),
  milestones: z.record(key, z.number()),
  exam: exam.nullable(),
  history: z
    .array(z.object({ name: key, score: z.number(), total: z.number(), date: z.number() }))
    .max(200),
  plan: key,
  route: z.string().max(150),
})
export type Profile = z.infer<typeof schema>
export const initial: Profile = {
  version: 2,
  name: '',
  date: '',
  minutes: 30,
  theme: 'light',
  motion: true,
  size: 100,
  focus: false,
  read: [],
  stars: [],
  last: '1-1',
  attempts: [],
  schedule: {},
  milestones: {},
  exam: null,
  history: [],
  plan: '',
  route: 'inicio',
}
export function decode(raw: string, validQuestion?: (id: string) => string[] | undefined) {
  const data = JSON.parse(raw)
  if (data?.version === 1) {
    data.version = 2
    data.milestones ??= {}
    data.plan ??= ''
    data.route ??= 'inicio'
  }
  const p = schema.parse(data)
  const e = p.exam
  if (
    e &&
    (e.marked.some((id) => !e.ids.includes(id)) ||
      Object.keys(e.grades).some((id) => !e.ids.includes(id)) ||
      Object.keys(e.answers).some((id) => !e.ids.includes(id)))
  )
    throw Error('Respuestas sin pregunta')
  if (
    e &&
    (e.current >= e.ids.length ||
      new Set(e.ids).size !== e.ids.length ||
      e.ids.some((id) => {
        const expected = validQuestion?.(id)
        const opts = e.options[id]
        return (
          !expected ||
          !opts ||
          opts.length !== expected.length ||
          new Set(opts).size !== opts.length ||
          opts.some((x) => !expected.includes(x)) ||
          (expected.length && e.answers[id] && !opts.includes(e.answers[id]))
        )
      }))
  )
    throw Error('Simulacro incompatible')
  p.read = [...new Set(p.read)]
  p.stars = [...new Set(p.stars)]
  return p
}
export function attempt(
  c: Concept,
  ok: boolean,
  q: string,
  level = c.level,
  confidence = ok ? 2 : 0,
  applied = false,
  date = Date.now(),
): Attempt {
  return { id: c.id, q, ok, date, level, confidence, applied }
}
const day = 86400000
// Anticipar repasos ya programados al acercar la fecha del parcial.
export function withDate(p: Profile, date: string, now = Date.now()): Profile {
  const remaining = Date.parse(date) - now
  const schedule = { ...p.schedule }
  if (remaining > 0) {
    const target = now + Math.min(remaining * 0.8, Math.max(600000, remaining / 2))
    for (const [id, entry] of Object.entries(schedule)) {
      if (entry.due > target) schedule[id] = { ...entry, due: target }
    }
  }
  return { ...p, date, plan: 'auto', schedule }
}
export function record(p: Profile, ...events: Attempt[]): Profile {
  const schedule = { ...p.schedule }
  for (const e of events) {
    const box = !e.ok
      ? 0
      : e.confidence <= 1
        ? Math.max(0, (schedule[e.id]?.box ?? 0) - 1)
        : Math.min(4, (schedule[e.id]?.box ?? 0) + 1)
    const interval = [10 * 60000, day, 3 * day, 7 * day, 14 * day][box]
    const left = Date.parse(p.date) - e.date
    const due =
      e.date + (left > 0 ? Math.min(interval, left * 0.8, Math.max(600000, left / 2)) : interval)
    schedule[e.id] = { due, box }
  }
  return { ...p, schedule, attempts: [...p.attempts, ...events].slice(-5000) }
}
export function mastery(p: Profile, id: string) {
  const a = p.attempts.filter((e) => e.id === id)
  if (!a.length) return p.read.includes(id) ? 'En exploración' : 'Sin estudiar'
  if (!a.at(-1)!.ok || a.at(-1)!.confidence < 2) return 'Necesita refuerzo'
  const recent = a.slice(a.findLastIndex((e) => !e.ok) + 1).filter((e) => e.confidence >= 2)
  if (
    recent.length >= 3 &&
    recent.some((e) => e.applied) &&
    recent.at(-1)!.date - recent[0].date >= day
  )
    return 'Consolidado'
  if (recent.length >= 2 && recent.at(-1)!.date - recent[0].date >= 600000) return 'Comprendido'
  return 'En aprendizaje'
}
export const due = (p: Profile, c: Concept, now = Date.now()) =>
  !!p.schedule[c.id] && p.schedule[c.id].due <= now
export function priority(p: Profile, c: Concept, now = Date.now()) {
  return (
    (due(p, c, now) ? 12 : 0) +
    {
      'Necesita refuerzo': 10,
      'En exploración': 6,
      'En aprendizaje': 4,
      'Sin estudiar': 3,
      Comprendido: 1,
      Consolidado: 0,
    }[mastery(p, c.id)]
  )
}
export function recommend(p: Profile, pool = concepts) {
  const scores = pool.map((c) => ({ c, n: priority(p, c) }))
  return scores.sort((a, b) => b.n - a.n).map((x) => x.c)
}
export const xp = (p: Profile) =>
  p.read.length * 5 +
  p.attempts.reduce((n, e) => n + (e.ok ? 10 : 2), 0) +
  Object.keys(p.milestones).length * 15
export const toggle = (a: string[], k: string) =>
  a.includes(k) ? a.filter((v) => v !== k) : [...a, k]
export const storageKey = 'psicolab-v2'
