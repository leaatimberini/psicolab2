import { byId, type Concept } from './catalog'

// Los vínculos de comparación exponen su fundamento. Solo se etiqueta como
// influencia lo que está atribuido explícitamente en el material de estudio.
const contrasts: [string, string, string][] = [
  [
    '1-5',
    '1-7',
    'El polo empírico destaca las interdependencias observables. El lógico aparece cuando la deducción por sí sola no resuelve una contradicción.',
  ],
  [
    '1-11',
    '1-12',
    'Separar disciplinas y explicar un sistema solo por sus componentes son operaciones distintas del paradigma de la simplicidad.',
  ],
  [
    '1-14',
    '1-15',
    'Una organización habilita propiedades del conjunto y también limita posibilidades de las partes.',
  ],
  [
    '1-16',
    '1-17',
    'Compará la previsibilidad de la salida y la capacidad de aprovechar una perturbación.',
  ],
  [
    '1-20',
    '1-21',
    'El programa presupone condiciones estables. Una estrategia revisa el curso de acción ante lo imprevisto.',
  ],
  [
    '2-1',
    '2-2',
    'Reproducir información permite recuperarla. Comprender exige poder examinarla y explicar sus relaciones.',
  ],
  [
    '3-2',
    '3-5',
    'En la agenda griega, la prioridad del saber innato contrasta con el origen del conocimiento en la experiencia.',
  ],
  [
    '3-5',
    '3-7',
    'En la clasificación de Pozo, el constructivismo da un papel decisivo a la interacción entre experiencia y esquemas previos.',
  ],
  [
    '3-18',
    '3-19',
    'Preguntá si la información encaja en el esquema existente o exige reorganizarlo.',
  ],
  [
    '3-21',
    '3-22',
    'La acumulación conserva regularidades. Reestructurar exige revisar cómo se organiza el conocimiento.',
  ],
  [
    '3-23',
    '3-24',
    'Distinguí cuánto cambia una medida y qué se transforma en la organización.',
  ],
  [
    '4-9',
    '4-10',
    'La clave es qué alcance se atribuye a la equivalencia funcional entre mente y computadora.',
  ],
  [
    '4-14',
    '4-15',
    'Manipular símbolos por su forma difiere de comprender su significado.',
  ],
  [
    '4-17',
    '4-18',
    'El modelo computacional incluye operaciones internas entre la entrada y la salida.',
  ],
  [
    '4-24',
    '4-25',
    'La discusión enfrenta la descomposición en elementos con la explicación por totalidades organizadas.',
  ],
  [
    '4-26',
    '4-27',
    '¿La explicación parte de elementos o de la organización global que les da sentido?',
  ],
  [
    '4-28',
    '4-29',
    'Reproducir las regularidades recibidas y construir nuevas relaciones describen papeles distintos del sujeto.',
  ],
  [
    '5-2',
    '5-3',
    'El debate enfrenta el examen introspectivo de la conciencia con una explicación basada en respuestas observables.',
  ],
  [
    '5-11',
    '5-12',
    'La herramienta transforma un objeto. El signo orienta conductas mediante significados. Clasificá el uso concreto del instrumento.',
  ],
  [
    '5-14',
    '5-15',
    'La función tiene su origen entre personas y se reconstruye en el plano individual.',
  ],
  [
    '5-18',
    '5-19',
    'Ubicá quién regula la acción. La guía compartida puede dar paso a la autorregulación.',
  ],
  [
    '5-16',
    '7-16',
    'Interiorizar es reconstruir una operación compartida. La ZDP relaciona el desempeño independiente y el asistido.',
  ],
  [
    '6-5',
    '6-11',
    'La ciencia normal desarrolla el marco aceptado. La revolución transforma compromisos de fondo.',
  ],
  [
    '6-8',
    '6-9',
    'Una dificultad persistente puede coexistir con la confianza en el paradigma. La crisis implica que esa confianza se debilita.',
  ],
  [
    '6-14',
    '6-15',
    'Klimovsky distingue la descripción histórica de los cambios y las consecuencias radicales para la racionalidad científica.',
  ],
  [
    '7-8',
    '7-9',
    'Una escala se centra en la trayectoria individual y la otra reconstruye una operación durante un intervalo breve.',
  ],
  [
    '7-10',
    '7-11',
    'La maduración y la apropiación de medios culturales se distinguen analíticamente y se entrelazan en la vida individual.',
  ],
  [
    '7-12',
    '7-13',
    'Compará el control inmediato del entorno con la regulación voluntaria por medio de signos.',
  ],
  [
    '7-14',
    '7-15',
    'El habla cotidiana y la escritura permiten comparar las condiciones de apropiación de dos funciones superiores.',
  ],
  [
    '7-17',
    '7-18',
    'Observá si la persona resuelve por sí misma o necesita colaborar con alguien más competente en esa tarea.',
  ],
]
const influences: [string, string, string][] = [
  [
    '1-1',
    '2-6',
    'Chamorro sostiene que Pozo retoma la complejidad de Morin al estudiar el aprendizaje. Apunte, págs. 2 y 7.',
  ],
  [
    '1-1',
    '3-20',
    'Según la lectura de Chamorro, la complejidad de Morin influye en la integración de procesos que propone Pozo. Apunte, págs. 2 y 7.',
  ],
  [
    '5-7',
    '7-1',
    'Wertsch reconstruye la propuesta genética de Vygotsky. Apunte, págs. 6 y 7.',
  ],
  [
    '5-7',
    '7-16',
    'Wertsch expone la zona de desarrollo próximo de Vygotsky. Apunte, pág. 7.',
  ],
  [
    '5-13',
    '8-9',
    'Colombo y Wertsch exponen la ley genética del desarrollo cultural de Vygotsky. Apunte, pág. 8.',
  ],
  [
    '6-1',
    '8-13',
    'Klimovsky reconstruye la explicación del cambio científico de Kuhn. Apunte, págs. 6 y 8.',
  ],
]
// Recorridos temáticos de estudio. La vecindad no implica causalidad ni equivalencia.
const paths = [
  '1-1 1-2 1-3 1-4 1-5 1-6 1-7 1-8 1-9 1-1',
  '1-1 1-10 1-11 1-12 1-13 1-14 1-15 1-8 1-1',
  '1-13 1-16 1-17 1-18 1-19 1-2 1-20 1-21 1-2',
  '1-1 1-22 1-23 1-24 1-25 1-1',
  '2-1 2-2 2-3 2-13 2-14 2-1',
  '2-6 2-4 2-5 2-2 2-6 2-7 2-8 2-9 2-10 2-11 2-12 2-13 2-6',
  '3-1 3-2 3-3 3-4 3-1 3-5 3-6 3-13 3-1 3-7 3-8 3-9 3-1',
  '3-13 3-10 3-11 3-12 3-13 3-14 3-15 3-16 3-17 3-13',
  '3-7 3-18 3-19 3-20 3-21 3-23 3-24 3-22 3-20 3-7',
  '4-1 4-3 4-4 4-5 4-6 4-2 4-1',
  '4-2 4-7 4-8 4-9 4-10 4-7 4-11 4-12 4-13 4-2',
  '4-2 4-14 4-15 4-20 4-21 4-14 4-20 4-22 4-23 4-7',
  '4-16 4-17 4-18 4-19 4-16 4-24 4-26 4-28 4-29 4-27 4-25 4-24',
  '5-1 5-2 5-3 5-4 5-5 5-6 5-1 5-7 5-8 5-9 5-10 5-11 5-12 5-9 5-7',
  '5-13 5-14 5-15 5-16 5-13 5-17 5-18 5-19 5-16 5-12 5-21 5-20 5-13',
  '6-1 6-2 6-3 6-4 6-5 6-6 6-7 6-1 6-5 6-8 6-9 6-10 6-11 6-12 6-13 6-15 6-14 6-1',
  '7-1 7-2 7-3 7-4 7-5 7-6 7-7 7-4 7-8 7-9 7-4 7-1',
  '7-8 7-10 7-12 7-13 7-11 7-8',
  '7-13 7-14 7-15 7-13 7-16 7-17 7-18 7-19 7-20 7-21 7-16',
  '8-1 8-2 8-3 8-4 8-1',
  '8-5 8-6 8-7 8-8 8-5',
  '8-9 8-10 8-11 8-12 8-9',
  '8-13 8-14 8-15 8-16 8-13',
  '1-21 2-12',
  '7-14 7-11',
].map((list) => list.split(' '))
const bridges = [
  '8-1 1-1 1-3 1-10 1-11 1-12 2-3 2-6 2-10 3-1 3-13 3-14',
  '8-2 1-4 1-5 1-6 1-8 1-13 1-14 1-15 2-9 4-27',
  '8-3 1-7 1-22 1-23 2-7 2-8 3-2 3-3 3-5 3-6 3-7 3-8 3-9 3-10 3-11 3-12 3-20',
  '8-4 1-2 1-16 1-17 1-18 1-19 1-20 1-21 2-12 3-18 3-19 3-21 3-22',
  '8-5 3-15 3-16 3-17 4-7 4-8 4-11 4-12 4-13 4-17 4-24 4-26 5-3 5-4 5-5',
  '8-6 4-25 5-1 5-2 5-6 5-7 5-8 7-1 7-3',
  '8-7 4-28 4-29 5-9 5-11 5-12 5-17 5-18 5-19',
  '8-8 3-23 3-24 7-2 7-9 7-16 7-17 7-18 7-19',
  '8-9 5-13 5-14 5-15 5-20 5-21 7-20',
  '8-10 1-9 5-16 7-11',
  '8-11 2-1 2-2 2-4 2-5 2-13 2-14 7-6 7-7 7-14 7-15 7-21',
  '8-12 5-10 7-4 7-5 7-8 7-10 7-12 7-13',
  '8-13 6-1 6-2 6-3 6-4 6-5 6-6 6-8 6-9 6-10 6-11 6-12 6-13 6-14 6-15',
  '8-14 1-24 1-25 2-11 6-7',
  '8-15 4-1 4-2 4-3 4-4 4-5 4-6 4-9 4-10',
  '8-16 3-4 4-14 4-15 4-16 4-18 4-19 4-20 4-21 4-22 4-23',
].map((list) => list.split(' '))
export function tie(a: Concept, b: Concept) {
  const pair = ([x, y]: [string, string, string]) =>
    (x === a.id && y === b.id) || (x === b.id && y === a.id)
  const influence = influences.find(pair)
  if (influence)
    return { kind: 'Influencia documentada en el apunte', text: influence[2] }
  const contrast = contrasts.find(pair)
  if (contrast) return { kind: 'Diferencia teórica', text: contrast[2] }
  const bridge = bridges.find((g) => g.includes(a.id) && g.includes(b.id))
  return {
    kind: 'Relación pedagógica',
    text: bridge
      ? byId(bridge[0])!.theory
      : 'Contrastá los problemas que resuelve cada idea y el papel de los ejemplos. La selección de dos temas no demuestra una influencia histórica.',
  }
}
export function neighbors(c: Concept) {
  const direct = [...influences, ...contrasts].flatMap(([a, b]) =>
    a === c.id ? [b] : b === c.id ? [a] : [],
  )
  const bridge = bridges.flatMap((g) =>
    g[0] === c.id ? g.slice(1, 3) : g.includes(c.id) ? [g[0]] : [],
  )
  const close = paths.flatMap((g) =>
    g.filter((_, i) => g[i + 1] === c.id || g[i - 1] === c.id),
  )
  const group = paths.flatMap((g) =>
    g.filter((_, i) => g[i + 2] === c.id || g[i - 2] === c.id),
  )
  return [...new Set([...direct, ...bridge, ...close, ...group])]
    .map(byId)
    .filter((v): v is Concept => !!v && v !== c)
}

export const aliases: Record<string, string> = {
  zdp: '7-16',
  vigotsky: '5-7',
  vigotski: '5-7',
  vygotsky: '5-7',
  vygotski: '5-7',
  fps: '7-13',
  fpe: '7-12',
  'nivel real': '7-17',
  'nivel potencial': '7-18',
  'doble formacion': '5-13',
  'ley genetica': '5-13',
  interpsicologico: '5-14',
  intrapsicologico: '5-15',
  herramienta: '5-11',
  signo: '5-12',
  'aprendizaje asociativo': '3-21',
  asociacion: '3-21',
  reestructuracion: '3-22',
  acomodacion: '3-19',
  asimilacion: '3-18',
  kuhn: '6-1',
  klimovsky: '6-1',
  morin: '1-1',
  pozo: '3-20',
  chamorro: '2-6',
  colombo: '5-9',
  wertsch: '7-1',
  'habitacion china': '4-21',
  searle: '4-21',
  piaget: '3-8',
  fodor: '4-23',
  paradigmas: '6-1',
  'cambio de paradigma': '6-11',
  crisis: '6-9',
  'funciones superiores': '7-13',
  'funciones elementales': '7-12',
  'principio hologramatico': '1-9',
  'aprendizaje por reestructuracion': '3-22',
  'ley de doble formacion': '5-13',
}
