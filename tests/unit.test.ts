import { readFileSync, statSync } from 'node:fs'
import { checkOral, oralRubrics } from '../src/lib/oral'
import { clips } from '../src/content/clips'
import timing from '../src/content/timing.json'
import audio from '../src/content/audio.json'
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

describe('Verificación de respuestas orales', () => {
  const items = bank.filter((q) => q.kind === 'oral')
  it('cubre cada consigna y rechaza confirmaciones vacías, copias y contradicciones', () => {
    expect(Object.keys(oralRubrics).sort()).toEqual(items.map((q) => q.c.id).sort())
    for (const q of items) {
      const check = (text: string) => checkOral(q.c.id, text)
      const report = check(q.correct)
      expect(report.ok, q.id).toBe(true)
      expect(report.criteria.every((c) => c.evidence && c.tip && c.idea)).toBe(true)
      for (const bad of [
        '',
        'Respondí en voz alta',
        q.prompt,
        q.c.error,
        'No me acuerdo, no sé qué responder.',
      ]) {
        expect(check(bad).ok, q.id).toBe(false)
      }
      expect(check(q.correct + ' ' + q.c.error).conflict, q.id).toBeTruthy()
      for (const wrong of items.filter((other) => other !== q)) {
        expect(check(wrong.correct).ok, q.id + ' ≠ ' + wrong.id).toBe(false)
      }
    }
  })
  it('acepta una paráfrasis y distingue lo incompleto de una inversión de niveles', () => {
    const partial = checkOral('7-16', 'Primero miro qué puede hacer solo.')
    expect(partial.found).toBe(1)
    const response =
      'Comparo lo que resuelve solo y lo que logra con ayuda. La diferencia entre ambos desempeños es la zona de desarrollo próximo.'
    expect(checkOral('7-16', response).ok).toBe(true)
    expect(checkOral('7-16', response + ' El nivel real es lo que hace con ayuda.').ok).toBe(false)
    expect(
      checkOral('7-16', response + ' Es falso que el nivel real es lo que hace con ayuda.').ok,
    ).toBe(true)
  })
  it('califica las orales por el texto en simulacros mixtos y conserva la autoevaluación escrita', () => {
    const q = items[0]
    const written = bank.find((x) => x.kind === 'essay')!
    const e = makeExam('Mixto', [q, written], 0, 60, 10)
    e.grades[q.id] = true
    e.answers[q.id] = 'Respondí en voz alta'
    expect(grade(e).score).toBe(0)
    expect(grade(e).missing).toEqual([written])
    e.answers[q.id] = q.correct
    expect(grade(e).score).toBe(50)
  })
})

describe('Material audiovisual', () => {
  it('incluye narración, ejemplo y punto de salto para cada ficha', () => {
    const tracks: Record<string, number[]> = audio
    expect(Object.keys(tracks)).toHaveLength(concepts.length)
    for (const c of concepts) {
      const [split, duration] = tracks[c.id]
      expect(split).toBeGreaterThan(0)
      expect(duration).toBeGreaterThan(split)
      expect(statSync('public/media/a' + c.id + '.mp3').size).toBeGreaterThan(1024)
    }
  })
  it('incluye un guion, un desafío distinto y una línea de tiempo por módulo', () => {
    expect(clips.map((clip) => clip.id)).toEqual(modules.map((_, index) => index + 1))
    expect(timing).toHaveLength(modules.length)
    expect(new Set(clips.map((clip) => clip.check.prompt)).size).toBe(modules.length)
  })

  it.each(clips)('vincula el video $id con su concepto central y un desafío válido', (clip) => {
    const { related, check } = clip
    expect(byId(related[0])?.m).toBe(clip.id)
    expect(new Set(related).size).toBe(related.length)
    for (const id of related) expect(byId(id), id).toBeDefined()
    expect(check.options).toHaveLength(3)
    expect(new Set(check.options.map((option) => option.trim())).size).toBe(3)
    expect([0, 1, 2]).toContain(check.correct)
    for (const text of [clip.title, clip.intro, check.prompt, check.explain, ...check.options]) {
      expect(text.trim()).not.toBe('')
    }
  })

  it.each(clips)('sincroniza las cinco escenas del video $id con sus subtítulos', (clip) => {
    const times = timing[clip.id - 1]
    const file = 'public/media/m' + clip.id
    for (const ext of ['.mp4', '.mp3', '-0.webp', '-1.webp', '-2.webp', '-3.webp', '-4.webp']) {
      expect(statSync(file + ext).size).toBeGreaterThan(1024)
    }
    expect(clip.frames).toHaveLength(5)
    expect(times).toHaveLength(clip.frames.length + 1)
    expect(times[0]).toBe(0)
    const timestamp = (seconds: number) =>
      new Date(Math.round(seconds * 1000)).toISOString().slice(11, 23)
    const subtitles = readFileSync(`public/media/m${clip.id}.vtt`, 'utf8')
      .trim()
      .replaceAll('\r\n', '\n')
      .split(/\n{2,}/)
    expect(subtitles[0]).toBe('WEBVTT')
    expect(subtitles).toHaveLength(clip.frames.length + 1)
    clip.frames.forEach(({ title, cue, line }, index) => {
      expect([title, cue, line].every((text) => text.trim().length > 0)).toBe(true)
      expect(times[index + 1]).toBeGreaterThan(times[index])
      const [interval, ...caption] = subtitles[index + 1].split('\n')
      expect(interval).toBe(`${timestamp(times[index])} --> ${timestamp(times[index + 1])}`)
      expect(caption.join(' ')).toBe(line)
    })
  })
})
