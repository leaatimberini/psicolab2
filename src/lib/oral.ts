import { normal } from '../content/catalog'
import { oralFirst } from '../content/oralFirst'
import { oralLast } from '../content/oralLast'
import { oral } from '../content/extra'

export const oralRubrics = { ...oralFirst, ...oralLast }
const prompts = new Map(oral.map(([id, text]) => [id, normal(text)]))

// Una confirmación de las versiones anteriores no contiene una respuesta evaluable.
export function responseText(value = '') {
  return normal(value) === 'respondi en voz alta' ? '' : value
}

export function checkOral(id: string, answer = '') {
  const rubric = oralRubrics[id]
  const text = responseText(answer).trim().slice(0, 4000)
  const clean = normal(text)
  const blank = !clean
  const copied = clean === prompts.get(id)
  const parts = text
    .split(/[.!?;\n]+/)
    .map((s) => s.trim())
    .filter(Boolean)
  const fragments = parts
    .concat(parts.slice(1).map((s, i) => parts[i] + '. ' + s))
    .map((original) => ({ original, simple: normal(original) }))
  const criteria = rubric.criteria.map(({ idea, match, tip }) => {
    let evidence = ''
    if (!blank && !copied)
      for (const { original, simple } of fragments) {
        const hit = match.map((r) => r.exec(simple)).find(Boolean)
        if (!hit) continue
        if (original.length <= 215) evidence = original
        else {
          // El dictado suele producir un párrafo sin puntos. Mostrá la zona de la coincidencia.
          const words = original.split(/\s+/)
          const offset = simple.slice(0, hit.index).split(' ').length - 1
          const start = Math.max(0, offset - 6)
          const end = offset + hit[0].split(' ').length + 7
          evidence =
            (start ? '… ' : '') +
            words.slice(start, end).join(' ') +
            (end < words.length ? ' …' : '')
        }
        break
      }
    return { idea, tip, evidence }
  })
  const conflict = parts.find((s) => {
    const phrase = normal(s)
    return rubric.conflicts.some((r) => {
      const hit = r.exec(phrase)
      if (!hit) return false
      return !/(?:es falso|es incorrecto|es un error (?:decir|pensar)|no es cierto|no significa|no implica|no quiere decir) que (?:\w+ ){0,4}$/.test(
        phrase.slice(0, hit.index),
      )
    })
  })
  const found = criteria.filter((c) => c.evidence).length
  return { criteria, found, conflict, blank, copied, ok: !conflict && found === criteria.length }
}
