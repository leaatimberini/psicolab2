import { it, expect, describe } from 'vitest'
import { concepts, topic, modules, byId, search, refs, shuffle } from '../src/content/catalog'
import { bank, pick, grade, makeExam, validQuestion } from '../src/lib/bank'
import {
  withDate,
  initial,
  decode,
  attempt,
  record,
  mastery,
  due,
  recommend,
} from '../src/lib/learning'
import { models } from '../src/content/models'
import { guides } from '../src/content/guides'
const c = concepts[0]
describe('Cobertura y consignas', () => {
  it('cubre módulos, ejes, nueve páginas y autores', () => {
    expect(new Set(concepts.map((c) => c.page)).size).toBe(9)
    expect(new Set(topic(8).map((c) => c.axis)).size).toBe(4)
    expect(new Set(concepts.map((c) => c.id)).size).toBe(concepts.length)
    expect(concepts.length).toBeGreaterThanOrEqual(150)
    modules.forEach((_, i) => {
      expect(refs.some((r) => r.module === i + 1 && r.url.startsWith('https://'))).toBe(true)
      expect(guides[i].keys.every((j) => byId(i + 1 + '-' + j))).toBe(true)
      expect(topic(i + 1).length).toBeGreaterThan(9)
    })
    for (const v of concepts) {
      expect(
        [
          v.term,
          v.easy,
          v.example,
          v.second,
          v.theory,
          v.application,
          v.link,
          v.error,
          v.question,
        ].every((s) => s.trim().length > 3),
      ).toBe(true)
      expect(v.example).not.toBe(v.application)
    }
  })
  it('alcanza los mínimos de cada tipo sin repetir consignas', () => {
    for (const [kind, n] of Object.entries({
      mc: 280,
      vf: 100,
      case: 25,
      essay: 50,
      error: 30,
      relation: 40,
      oral: 20,
    })) {
      const a = bank.filter((q) => q.kind === kind)
      expect(a.length).toBeGreaterThanOrEqual(n)
      expect(new Set(a.map((q) => q.prompt)).size).toBe(a.length)
    }
    expect(new Set(bank.map((q) => q.id)).size).toBe(bank.length)
  })
  it('mantiene opciones, claves, fundamentos y posiciones válidas', () => {
    const hits = [0, 0, 0, 0]
    for (const q of bank) {
      expect(q.c.id && q.correct && q.why && q.c.error && q.review && q.ref && q.skill).toBeTruthy()
      if (!q.options.length) continue
      expect(q.options.length).toBe(q.kind === 'mc' ? 4 : 2)
      expect(new Set(q.options).size).toBe(q.options.length)
      expect(q.options).toContain(q.correct)
      expect(q.options.every((v) => q.notes[v])).toBe(true)
      if (q.kind === 'mc') hits[q.options.indexOf(q.correct)]++
    }
    expect(hits.every((n) => n > 45 && n < 125)).toBe(true)
  })
  it('encuentra términos incluso sin tildes', () => {
    expect(search('interiorizacion')[0].id).toBe('5-16')
  })
})
describe('Aprendizaje', () => {
  const t = 1720000000000
  const event = (time: number, ok = true, transfer = false, confidence = 2) =>
    attempt(c, ok, 'test', 3, confidence, transfer, t + time)
  it('exige recuperación demorada y transferencia', () => {
    let p = record(initial, event(0))
    expect(mastery(p, c.id)).toBe('En aprendizaje')
    expect(p.schedule[c.id].due).toBe(t + 86400000)
    p = record(p, event(600000))
    expect(mastery(p, c.id)).toBe('Comprendido')
    p = record(p, event(86400000))
    expect(mastery(p, c.id)).toBe('Comprendido')
    p = record(p, event(86400001, true, true))
    expect(mastery(p, c.id)).toBe('Consolidado')
    p = record(p, event(86400002, false))
    expect(mastery(p, c.id)).toBe('Necesita refuerzo')
    expect(due(p, c, t + 86400003)).toBe(false)
    expect(due(p, c, t + 87400000)).toBe(true)
  })
  it('ajusta por confianza y fecha del parcial', () => {
    expect(record(initial, event(0, true, false, 1)).schedule[c.id].due).toBe(t + 600000)
    expect(
      record({ ...initial, date: new Date(t + 7200000).toISOString() }, event(0)).schedule[c.id]
        .due,
    ).toBe(t + 3600000)
  })
  it('adelanta repasos previos si se acerca la fecha del parcial', () => {
    const p = record(initial, event(0))
    const near = withDate(p, new Date(t + 7200000).toISOString(), t)
    expect(near.schedule[c.id].due).toBe(t + 3600000)
    expect(p.schedule[c.id].due).toBe(t + 86400000)
  })
  it('prioriza una dificultad previa', () => {
    const p = record(initial, attempt(concepts[42], false, 'q'))
    expect(recommend(p)[0]).toBe(concepts[42])
    expect(pick(bank, 1, p, true)[0].c).toBe(concepts[42])
  })
})
describe('Exámenes y respaldo', () => {
  it('selecciona sin duplicar, mezcla sin alterar los datos', () => {
    const arr = [1, 2, 3, 4]
    expect(shuffle(arr, () => 0)).not.toEqual(arr)
    expect(arr).toEqual([1, 2, 3, 4])
    expect(models).toHaveLength(10)
    for (const [, n, , kinds] of models)
      expect(
        new Set(
          pick(
            bank.filter((q) => kinds.includes(q.kind)),
            n,
            initial,
          ).map((v) => v.id),
        ).size,
      ).toBe(n)
  })
  it('distingue corrección automática y rúbrica', () => {
    const a = bank[0],
      b = bank.find((q) => q.kind === 'essay')!
    const e = makeExam('Modelo', [a, b], 5, 60, 10)
    e.answers[a.id] = a.correct
    expect(grade(e).score).toBe(50)
    expect(grade(e).missing).toHaveLength(1)
    e.answers[b.id] = 'Mi explicación'
    e.grades[b.id] = true
    expect(grade(e).score).toBe(100)
    expect(decode(JSON.stringify({ ...initial, exam: e }), validQuestion).exam).toEqual(e)
    e.options[a.id] = ['Respuesta que no pertenece al banco']
    expect(() => decode(JSON.stringify({ ...initial, exam: e }), validQuestion)).toThrow()
  })
  it('rechaza perfiles corruptos y migra la versión anterior', () => {
    expect(() => decode('texto')).toThrow()
    expect(() => decode(JSON.stringify({ ...initial, read: ['999'] }))).toThrow()
    expect(() => decode(JSON.stringify({ ...initial, version: 99 }))).toThrow()
    expect(decode(JSON.stringify({ ...initial, version: 1, plan: undefined }))).toEqual(initial)
  })
})
