import type { Decision } from "./stories"

type Lab = {
  title: string
  intro: string
  author: string
  module: number
  page: string
  scope: string
  closing: string
}

export const labs: Lab[] = [
  {
    title: "La máquina de la complejidad",
    intro:
      "Modificá el contexto de un grupo de estudio y seguí el efecto en la red.",
    author: "Edgar Morin",
    module: 1,
    page: "1–2",
    scope:
      "Los valores son índices ficticios para visualizar interdependencias. Las relaciones se eligieron para ilustrar un circuito y no permiten predecir el rendimiento.",
    closing:
      "En una retroacción, el efecto vuelve a modificar una condición de partida. Una explicación centrada sólo en el tiempo disponible perdería el papel de la colaboración y de las dudas acumuladas.",
  },
  {
    title: "El todo y las partes",
    intro:
      "Armá un pequeño ensamble y descubrí qué gana y qué pierde cada integrante.",
    author: "Edgar Morin",
    module: 1,
    page: "1",
    scope:
      "Las marcas en la partitura representan entradas de instrumentos. La analogía se limita a la coordinación y deja afuera la riqueza de una interpretación musical.",
    closing:
      "El todo es más por la propiedad emergente del conjunto, y menos por las posibilidades que se inhiben en sus componentes. La clave es cómo se organizan las relaciones.",
  },
  {
    title: "Programa versus estrategia",
    intro:
      "Guiá a tu grupo hasta la entrega de un trabajo cuando cambia el plan.",
    author: "Edgar Morin",
    module: 1,
    page: "1–2",
    scope:
      "El recorrido reduce la incertidumbre a tres situaciones. En la práctica pueden coexistir rutinas programadas y decisiones estratégicas.",
    closing:
      "Un programa resulta útil en condiciones estables. La estrategia incorpora nuevos datos, conserva el propósito y revisa el camino cuando las condiciones cambian.",
  },
  {
    title: "Construí tu conocimiento",
    intro:
      "Poné a prueba tu regla para reconocer qué figuras pertenecen al club.",
    author: "Juan Ignacio Pozo",
    module: 3,
    page: "3–4",
    scope:
      "La clasificación es ficticia y tiene una regla conocida por el club. Las transformaciones conceptuales reales pueden ser graduales y admitir varias hipótesis.",
    closing:
      "Acumular ejemplos puede sostener una reestructuración. La diferencia está en si cambió el criterio que organiza los casos.",
  },
  {
    title: "La habitación china",
    intro:
      "Traducí mensajes con una regla de sustitución, sin conocer su significado.",
    author: "Searle en la lectura de Pozo",
    module: 4,
    page: "4",
    scope:
      "Adaptación de un experimento mental filosófico. Usamos figuras y una regla simple por accesibilidad. Esta tarea no decide el debate sobre la comprensión de las máquinas.",
    closing:
      "Seguir una instrucción sobre formas es una operación sintáctica. La objeción de Searle pregunta si eso basta para atribuir comprensión semántica.",
  },
  {
    title: "Herramientas y signos",
    intro:
      "Un mismo objeto cambia de papel según para qué se use. Identificá su función.",
    author: "Vygotsky según Colombo",
    module: 5,
    page: "5",
    scope:
      "Aislamos la función principal en cada escena. En una actividad cotidiana pueden intervenir herramientas y signos simultáneamente.",
    closing:
      "La herramienta orienta la acción hacia la transformación material. El signo media la regulación de la conducta propia o ajena.",
  },
  {
    title: "Zona de desarrollo próximo",
    intro: "Probá tres desafíos sin ayuda y pedí pistas cuando las necesites.",
    author: "Vygotsky según Wertsch",
    module: 7,
    page: "7",
    scope:
      "Las pistas prediseñadas imitan una parte de la guía de otra persona. Los resultados sólo describen esta sesión. No miden tu desarrollo ni sustituyen la interacción social.",
    closing:
      "Compará qué resolviste de forma independiente y qué pudiste hacer con mediación. Haría falta otra tarea sin ayuda para observar si la operación se volvió autónoma.",
  },
  {
    title: "Revolución científica",
    intro:
      "Decidí cómo responde una comunidad ficticia a observaciones inesperadas.",
    author: "Kuhn en la lectura de Klimovsky",
    module: 6,
    page: "6",
    scope:
      "Es una comunidad imaginaria. Las votaciones condensan procesos históricos largos. La cantidad de anomalías no fija automáticamente el comienzo de una crisis.",
    closing:
      "Las dificultades pueden resolverse dentro de un paradigma o erosionar la confianza en él. Incluso en crisis, otra propuesta debe ser adoptada por la comunidad para hablar de cambio de paradigma.",
  },
  {
    title: "Mecanicismo y organicismo",
    intro:
      "Explorá las seis dimensiones del cuadro de Pozo y reconstruí las columnas.",
    author: "Juan Ignacio Pozo",
    module: 4,
    page: "5",
    scope:
      "El cuadro del apunte compara tendencias generales. Cada autor requiere matices. La cercanía dentro de una columna no convierte las teorías en equivalentes.",
    closing:
      "Según la crítica de Pozo, el procesamiento de información cambia estímulo y respuesta por entrada y salida e incorpora estructuras mediadoras. Sin embargo, la descomposición en unidades y su combinación por reglas formales conservan un núcleo asociacionista. Esto limita la explicación del origen de nuevos significados.",
  },
]

export type Round = Decision & { stage: string; situation: string }

export const route: Round[] = [
  {
    stage: "Biblioteca",
    situation:
      "El grupo necesita consultar un capítulo, comparar dos autores y entregar una síntesis. Llegaron a horario y el libro está disponible.",
    prompt: "¿Qué hacés con la primera parte del programa?",
    choices: [
      "Consultar el capítulo como estaba previsto.",
      "Cambiar el tema del trabajo por si algo se complica.",
    ],
    answer: 0,
    feedback: [
      "El paso previsto cumple su propósito en estas condiciones.",
      "Todavía no hay motivos para abandonar el tema. Una estrategia también puede incluir pasos programados.",
    ],
  },
  {
    stage: "Sala de estudio",
    situation:
      "La biblioteca cierra antes de tiempo. Ya tienen apuntes del capítulo y quedan cuarenta minutos. El programa indicaba debatir en la sala hasta el cierre habitual.",
    prompt: "¿Cómo sostenés el objetivo de comparar autores?",
    choices: [
      "Esperar que la sala vuelva a abrir mañana.",
      "Comparar los apuntes por audio y revisar por escrito las diferencias.",
    ],
    answer: 1,
    feedback: [
      "Esperar conserva el lugar, pero pone en riesgo el plazo.",
      "El grupo usa la nueva información para revisar los medios y conservar el propósito.",
    ],
  },
  {
    stage: "Entrega",
    situation:
      "Faltan quince minutos. Dos personas usaron la misma palabra con sentidos distintos. Habían reservado este rato para dar formato al texto.",
    prompt: "¿Qué decisión estratégica prioriza la coherencia?",
    choices: [
      "Dejar la contradicción y elegir la tipografía acordada.",
      "Eliminar la comparación para evitar diferencias.",
      "Aclarar ambos sentidos con los apuntes y simplificar el formato.",
    ],
    answer: 2,
    feedback: [
      "Seguir el orden original deja una contradicción importante.",
      "Una síntesis sin comparación pierde parte de la consigna.",
      "Se modifica una tarea secundaria para cuidar la meta principal.",
    ],
  },
]

const ruleActions = [
  "Mantener el esquema sin agregar casos.",
  "Incorporar el caso al esquema disponible.",
  "Reorganizar la regla que define el grupo.",
]
export const construction: Round[] = [
  {
    stage: "La primera hipótesis",
    situation:
      "Tu regla inicial es «entran todas y sólo las figuras azules». Revisás la misma tarjeta azul que ya tenías aceptada, sin información nueva.",
    prompt: "¿Qué operación alcanza para conservar tu registro?",
    choices: ruleActions,
    answer: 0,
    feedback: [
      "La tarjeta ya estaba clasificada y no cuestiona el criterio.",
      "No hay otro caso para incorporar.",
      "Todavía no se presentó una contradicción que exija revisar el criterio.",
    ],
  },
  {
    stage: "Un caso más",
    situation:
      "El club acepta un cuadrado azul que nunca habías visto. Ya tenías un círculo azul entre los admitidos.",
    prompt:
      "¿Cómo sumarías este ejemplo sin alterar innecesariamente el criterio?",
    choices: ruleActions,
    answer: 1,
    feedback: [
      "El caso es nuevo y hace falta registrarlo.",
      "El esquema disponible permite asimilarlo. Ampliaste el repertorio.",
      "Con los datos actuales todavía alcanza el criterio de color.",
    ],
  },
  {
    stage: "El contraejemplo",
    situation:
      "Aceptan un círculo rojo y rechazan un triángulo azul. Al mirar todas las tarjetas descubrís que las admitidas llevan un punto en el centro y las rechazadas no.",
    prompt:
      "¿Qué operación permite dar cuenta de los nuevos datos y revisar los anteriores?",
    choices: ruleActions,
    answer: 2,
    feedback: [
      "La regla del color falla en los dos casos nuevos.",
      "Acumular tarjetas sin modificar la regla mantiene la contradicción.",
      "Pasás del color a la marca central como criterio provisional. La relación entre los casos se reorganiza.",
    ],
  },
]

const instruments = [
  [
    "Una regla",
    "Con su borde, marcás un pliegue en una hoja de cartón.",
    0,
    "El borde permite transformar el cartón.",
  ],
  [
    "Una cinta roja",
    "La atás a la mochila para acordarte de devolver un libro.",
    1,
    "El color adquiere un significado que orienta tu memoria.",
  ],
  [
    "La misma cinta",
    "La usás para sujetar dos partes sueltas de una maqueta.",
    0,
    "Ahora la cinta modifica la unión material de las piezas.",
  ],
  [
    "Un dibujo",
    "Trazás una flecha para indicar a otra persona dónde debe empezar a leer.",
    1,
    "La flecha dirige la atención de quien lee.",
  ],
  [
    "Una palabra",
    "Antes de responder, te decís en voz baja «revisá» para frenar el impulso de contestar.",
    1,
    "El habla orienta tu propia conducta.",
  ],
] as const

export const mediation: Round[] = instruments.map(
  ([stage, situation, answer, because]) => ({
    stage,
    situation,
    answer,
    prompt: "¿Qué función predomina en esta acción?",
    choices: ["Herramienta", "Signo"],
    feedback: [0, 1].map(
      (choice) =>
        (choice === answer
          ? ""
          : answer
            ? "Acá predomina el signo. "
            : "Acá predomina la herramienta. ") + because,
    ),
  }),
)

export const code = ["◇", "○", "△", "□"]
export const inputs = [
  [0, 2],
  [1, 3, 1],
  [2, 0, 3, 2],
]

export const tasks = [
  {
    problem: "4, 9, 14, 19, …",
    question: "En cada paso sumás la misma cantidad. ¿Qué número sigue?",
    hints: [
      "Buscá la distancia entre los dos primeros términos.",
      "De 4 a 9 hay 5. Sumá ese mismo salto a 19.",
    ],
    answer: 24,
    reason: "Cada salto suma 5. De 19 llegás a 24.",
  },
  {
    problem: "2, 6, 18, 54, …",
    question:
      "Se multiplica siempre por el mismo número entero. ¿Cómo continúa?",
    hints: [
      "En vez de restar, dividí un número por el anterior.",
      "Seis dividido dos da tres. Multiplicá 54 por ese factor.",
    ],
    answer: 162,
    reason: "Cada término es el triple del anterior. 54 × 3 = 162.",
  },
  {
    problem: "3, 5, 9, 17, …",
    question:
      "Aplicá siempre la misma regla de multiplicar por un entero y restar una cantidad fija. ¿Qué sigue?",
    hints: [
      "Observá cuánto crecen los saltos. Primero 2, luego 4 y después 8.",
      "Duplicá y restá una unidad. Probá con 9 para verificar la regla y después usala con 17.",
    ],
    answer: 33,
    reason: "El doble de 17 es 34. Al restarle 1 queda 33.",
  },
]

export const science = [
  {
    stage: "Ciencia normal",
    situation:
      "En la isla ficticia de Nara, los equipos predicen el brillo de unas rocas según su tamaño. Comparten instrumentos, tablas de referencia y ejemplos resueltos.",
    prompt: "Una muestra brilla menos de lo esperado. ¿Qué decide tu equipo?",
    choices: ["Calibrar el medidor", "Repetir con muestras nuevas"],
    feedback: [
      "El aparato estaba desajustado. La anomalía inicial se resuelve dentro del marco.",
      "El patrón reaparece en otra muestra. La dificultad persiste, pero aún confían en el marco.",
    ],
  },
  {
    stage: "Una anomalía resistente",
    situation:
      "Meses después, distintos equipos registran un desajuste sistemático con rocas del sur, incluso con aparatos calibrados. Un grupo sugiere considerar la composición mineral.",
    prompt: "¿Qué hará la comunidad en la próxima reunión?",
    choices: [
      "Intentar ampliar las tablas vigentes",
      "Abrir el debate sobre los supuestos",
    ],
    feedback: [
      "Las nuevas tablas también fallan en pruebas decisivas. Aumenta el desacuerdo y varios equipos cuestionan el criterio de tamaño.",
      "Los equipos empiezan a discutir qué variables son legítimas y qué cuenta como una buena explicación.",
    ],
  },
  {
    stage: "Crisis",
    situation:
      "Se ha debilitado la confianza colectiva. Una propuesta basada en composición reemplaza las categorías de tamaño y exige formar a los equipos en otros métodos.",
    prompt: "¿Qué salida toma la comunidad en tu versión de la historia?",
    choices: [
      "Adopta el nuevo marco y cambia sus modelos de investigación",
      "Mantiene la discusión abierta y compara ambas propuestas",
      "Encuentra un ajuste satisfactorio sin abandonar el marco anterior",
    ],
    feedback: [
      "Revolución científica. Se transforman los problemas, las clasificaciones y las formas de resolverlos. Comienza otra etapa de ciencia normal.",
      "La crisis continúa. Que exista una alternativa no significa que ya haya sido adoptada.",
      "La crisis cede y se retoma la ciencia normal en el marco previo. Una crisis no obliga a una revolución.",
    ],
  },
]

export const dimensions = [
  [
    "Epistemología",
    "Realismo / empirismo",
    "Constructivismo / racionalismo",
    "El cuadro contrapone la reproducción de lo dado y el aporte organizador del sujeto. Racionalismo y constructivismo se distinguen al preguntar por el origen de lo nuevo.",
  ],
  [
    "Enfoque",
    "Elementismo",
    "Holismo",
    "Un enfoque descompone en unidades. El otro estudia totalidades cuyas propiedades dependen de su organización.",
  ],
  [
    "Sujeto",
    "Reproductivo / estático",
    "Productivo / dinámico",
    "Imaginá la diferencia entre reproducir un patrón ofrecido y elaborar una regla que cambia cómo se lo interpreta.",
  ],
  [
    "Origen del cambio",
    "Externo",
    "Interno",
    "El cuadro distingue la determinación ambiental y la dinámica propia del organismo. En Vygotsky, actividad del sujeto y mediación social se articulan.",
  ],
  [
    "Naturaleza del cambio",
    "Cuantitativa",
    "Cualitativa",
    "Sumar respuestas al repertorio y reconstruir un esquema son cambios de distinta naturaleza.",
  ],
  [
    "Aprendizaje",
    "Asociación",
    "Reestructuración",
    "Vincular unidades difiere de reorganizar la estructura. Pozo también explica cómo se integran estos procesos.",
  ],
]
