import { writeFileSync } from 'node:fs'
import { modules, topic, concepts, refs } from '../src/content/catalog'
import { lookup, bank, types } from '../src/lib/bank'
const esc = (s: string) => s.replaceAll('|', '\\|').replaceAll('\n', ' ')
const lines = [
  '# Matriz de cobertura',
  '',
  'Actualizable con `npm run coverage:content`. La página corresponde al PDF que aportó el estudiante. Los identificadores se resuelven en el catálogo y el banco. Para abrir una lección, agregá el fragmento indicado a la dirección de la aplicación. La actividad de transferencia tiene su propia situación, distinta de los ejemplos. Cada concepto también ofrece una ficha de recuperación, un error para corregir y una pregunta de desarrollo.',
  '',
  '| Recurso | Cantidad |',
  '|---|---:|',
  ...Object.entries(types).map(
    ([k, name]) => '| ' + name + ' | ' + bank.filter((i) => i.kind === k).length + ' |',
  ),
  '| Flashcards | ' + concepts.length + ' |',
  '',
  'Los textos de la columna de explicación son paráfrasis. La aplicación y las preguntas son ejercicios de elaboración propia. Consultá las fuentes complementarias por módulo para los matices bibliográficos.',
]
modules.forEach(([a, t], i) => {
  lines.push(
    '',
    '## ' + (i + 1) + ' · ' + a + ' · ' + t,
    '',
    '| Pág. | Lección | Explicación | Ejemplo | Actividad de aplicación | Pregunta y referencia |',
    '|---|---|---|---|---|---|',
  )
  for (const c of topic(i + 1)) {
    const q = lookup.get('ap-' + c.id)!
    lines.push(
      '| ' +
        [
          String(c.page),
          c.term + ' · `#tema/' + c.id + '`',
          c.theory,
          c.example,
          q.prompt + ' · `' + q.id + '`',
          c.question + ' · `essay-' + c.id + '` · ' + c.ref,
        ]
          .map(esc)
          .join(' | ') +
        ' |',
    )
  }
  lines.push(
    '',
    '### Ampliaciones consultables',
    '',
    ...refs.filter((v) => v.module === i + 1).map((v) => '- [' + v.title + '](' + v.url + ')'),
  )
})
writeFileSync('docs/CONTENT_COVERAGE.md', lines.join('\n') + '\n')
console.log(concepts.length, 'conceptos y', bank.length, 'consignas.')
