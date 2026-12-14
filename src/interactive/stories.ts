export const names = [
  "Sofía",
  "Mateo",
  "Valentina",
  "Prof. Irene",
  "Narración",
] as const

export type Decision = {
  prompt: string
  choices: string[]
  answer: number
  feedback: string[]
}

type Scene = {
  art: string
  left: number
  right: number
  label: string
  description: string
  dialogue: [speaker: number, text: string][]
  decision?: Decision
}

export type Story = {
  title: string
  subtitle: string
  author: string
  module: number
  lab: number
  page: string
  scenes: Scene[]
  theory: string
  concepts: string[]
  exam: string
  model: string
}

export const stories: Story[] = [
  {
    title: "El problema de Sofía",
    subtitle: "Después de un mal resultado, ¿por dónde empezarías?",
    author: "Edgar Morin",
    module: 1,
    lab: 1,
    page: "1–2",
    scenes: [
      {
        art: "grade",
        left: 0,
        right: 2,
        label: "A la salida del aula",
        description: "Sofía y Valentina miran el tres en la hoja del parcial.",
        dialogue: [
          [
            0,
            "Desaprobé. Estudié hasta las tres de la mañana. ¿Será que me faltaron horas?",
          ],
          [
            2,
            "Pará, Sofi. También trabajaste toda la semana. ¿Cómo llegaste al examen?",
          ],
        ],
      },
      {
        art: "moon",
        left: 0,
        right: 3,
        label: "El día anterior",
        description:
          "Sofía le cuenta a la profesora cómo fueron sus noches de estudio.",
        dialogue: [
          [
            0,
            "Volví tarde del trabajo y releí todo de corrido. No entendía bien qué era un esquema y cada vez me ponía más nerviosa.",
          ],
          [
            3,
            "Pensemos juntas. ¿Cómo se relacionan el tiempo disponible, el descanso y lo que ya sabías?",
          ],
        ],
        decision: {
          prompt: "¿Qué le preguntarías a Sofía para investigar esa relación?",
          choices: [
            "¿Cuántas páginas totales tiene el apunte?",
            "¿Qué hacías cuando el cansancio te impedía entender un término?",
            "¿Cómo podrías agregar otra hora a cada noche?",
          ],
          answer: 1,
          feedback: [
            "Saber la extensión sirve para organizarse, pero deja fuera el descanso y la forma de estudiar.",
            "La pregunta conecta las condiciones de estudio con las decisiones de Sofía y sus conocimientos previos.",
            "Más tiempo de lectura podría restarle descanso. Conviene averiguar primero cómo se relacionan ambos factores.",
          ],
        },
      },
      {
        art: "loop",
        left: 0,
        right: 2,
        label: "Un efecto que vuelve",
        description: "Dos flechas forman un circuito entre las estudiantes.",
        dialogue: [
          [
            0,
            "Cuando algo no me salía, volvía a leer todo. Me atrasaba, dormía menos y al día siguiente me costaba más.",
          ],
          [
            2,
            "Probemos otra cosa. A la salida del trabajo nos grabamos una explicación corta y mañana revisamos las dudas.",
          ],
        ],
      },
      {
        art: "notes",
        left: 0,
        right: 3,
        label: "Una semana después",
        description:
          "Sofía y la profesora comparan un plan inicial con uno revisado.",
        dialogue: [
          [
            0,
            "Pude explicar dos temas y detecté una duda. Todavía no sé cómo me va a ir, pero ya sé qué ajustar.",
          ],
          [3, "¿Reconocés alguna retroacción en lo que pasaba antes?"],
        ],
        decision: {
          prompt: "¿Dónde vuelve un efecto sobre sus propias condiciones?",
          choices: [
            "En la lista de materias que cursa Sofía.",
            "En el hecho de que el examen fue el lunes.",
            "En cómo el cansancio dificultaba entender y eso prolongaba el estudio nocturno.",
          ],
          answer: 2,
          feedback: [
            "Una lista identifica elementos. Para pensar una retroacción hay que mostrar cómo se afectan.",
            "La fecha sitúa el episodio, pero falta un efecto que vuelva sobre el proceso.",
            "El tiempo extra reduce el descanso, lo que puede dificultar la próxima sesión y prolongarla otra vez.",
          ],
        },
      },
    ],
    theory:
      "Para Morin, decir que algo es complejo señala una dificultad que hay que investigar. En este caso, el trabajo, los saberes previos, la preocupación, la técnica y el descanso se combinan. Una acción cambia las condiciones de acciones posteriores. La estrategia se revisa con información nueva y admite incertidumbre.",
    concepts: ["Interacciones", "Retroacciones", "Estrategia"],
    exam: "¿Por qué explicar el resultado de Sofía únicamente por las horas de estudio sería reduccionista?",
    model:
      "Se aislaría una variable de la organización que le da sentido. Estudiar más tarde puede disminuir el descanso y alimentar la dificultad que se intentaba resolver. Una explicación compleja reconstruye esas relaciones y reconoce que desconocemos el peso de cada una.",
  },
  {
    title: "Memorizar no siempre es comprender",
    subtitle: "Mateo recuerda todas las palabras. El caso nuevo lo descoloca.",
    author: "Juan Ignacio Pozo",
    module: 3,
    lab: 4,
    page: "3–4",
    scenes: [
      {
        art: "notes",
        left: 1,
        right: 2,
        label: "Tarjetas al día",
        description: "Mateo repasa tarjetas con Valentina.",
        dialogue: [
          [
            1,
            "Asimilación, acomodación… Te puedo recitar las definiciones sin mirar.",
          ],
          [
            2,
            "A ver. Para mí, aprender siempre era sumar datos. Después entendí que también puedo cambiar mi manera de ordenarlos. ¿Qué pasó ahí?",
          ],
        ],
      },
      {
        art: "question",
        left: 1,
        right: 3,
        label: "Una pausa incómoda",
        description: "Mateo duda ante la pregunta de la profesora.",
        dialogue: [
          [1, "Me suenan las dos. En las dos aprendés algo."],
          [3, "¿Qué necesitás mirar para distinguirlas?"],
        ],
        decision: {
          prompt: "Elegí una pista para Mateo.",
          choices: [
            "Compará la idea que organizaba los datos antes y después.",
            "Contá cuántas palabras tiene la definición más larga.",
          ],
          answer: 0,
          feedback: [
            "Si cambia el criterio de organización, hay un indicio de transformación cualitativa.",
            "La extensión de una definición no permite saber si cambió el esquema.",
          ],
        },
      },
      {
        art: "sort",
        left: 2,
        right: 1,
        label: "El cajón de los ejemplos",
        description: "Las figuras pasan de estar mezcladas a quedar agrupadas.",
        dialogue: [
          [
            2,
            "Sumar un ejemplo a la categoría que ya tenía es una cosa. Cambiar el criterio para clasificar todos los casos es otra.",
          ],
          [
            1,
            "¡Claro! Voy a ordenar mis tarjetas por el tipo de cambio y a defender cada decisión.",
          ],
        ],
      },
      {
        art: "notes",
        left: 1,
        right: 3,
        label: "Un nuevo desafío",
        description: "Mateo compara dos tarjetas con la profesora.",
        dialogue: [
          [
            3,
            "Antes clasificabas cualquier cambio como aumento de cantidad. Ahora distinguís entre ampliar un repertorio y modificar su estructura.",
          ],
          [1, "Entonces… ¿para qué me sirvió memorizar los términos?"],
        ],
        decision: {
          prompt:
            "¿Qué explicación se acerca a la integración jerárquica de Pozo?",
          choices: [
            "La repetición, por sí sola, ya reorganizó el esquema.",
            "La acumulación aportó material para una reorganización que exigió otra actividad.",
            "Al comprender, Mateo eliminó todo aprendizaje asociativo.",
          ],
          answer: 1,
          feedback: [
            "Mateo ya recordaba los términos y aún confundía ejemplos.",
            "Retener información y transformar relaciones pueden colaborar, con funciones diferentes.",
            "Sigue usando las palabras que había memorizado. Su función cambió al integrarlas.",
          ],
        },
      },
    ],
    theory:
      "Pozo vincula los procesos asociativos, que permiten acumular y estabilizar información, con los constructivos, que pueden reorganizar el conocimiento. La asimilación incorpora una novedad al esquema disponible. La acomodación modifica el esquema ante aquello que no encaja.",
    concepts: ["Asimilación", "Acomodación", "Integración jerárquica"],
    exam: "¿En qué sentido pueden colaborar asociación y reestructuración?",
    model:
      "La repetición estabiliza datos que pueden integrarse en una estructura nueva. Cambiar la regla de clasificación es una transformación cualitativa. Por eso disponer de más información puede servir de base para reorganizarla sin garantizar que la reorganización ocurra.",
  },
  {
    title: "La habitación misteriosa",
    subtitle: "Un manual, una ranura y mensajes en un código desconocido.",
    author: "John Searle, en la lectura de Pozo",
    module: 4,
    lab: 5,
    page: "4",
    scenes: [
      {
        art: "door",
        left: 0,
        right: 3,
        label: "Una puerta cerrada",
        description:
          "Se ve una puerta con una ranura para recibir instrucciones.",
        dialogue: [
          [
            3,
            "Imaginá que recibís mensajes en un idioma que desconocés. Sólo tenés un manual para devolver símbolos.",
          ],
          [0, "¿Puedo seguir las reglas sin saber qué me preguntan? Probemos."],
        ],
      },
      {
        art: "symbols",
        left: 0,
        right: 1,
        label: "Un mensaje bajo la puerta",
        description: "En la tarjeta de entrada aparecen un rombo y un círculo.",
        dialogue: [
          [
            1,
            "La tarjeta dice «◇ ○». El manual pide reemplazar cada rombo por un círculo y cada círculo por un triángulo, sin alterar el orden.",
          ],
          [0, "Cambio los dos símbolos una sola vez. ¿Qué envío?"],
        ],
        decision: {
          prompt: "Convertí la entrada «◇ ○».",
          choices: ["△ ○", "○ ○", "○ △"],
          answer: 2,
          feedback: [
            "Invertiste el orden. El rombo va primero y se convierte en círculo.",
            "Falta cambiar el círculo original por un triángulo.",
            "La secuencia respeta el manual. Todavía ignorás qué significa el mensaje.",
          ],
        },
      },
      {
        art: "check",
        left: 1,
        right: 0,
        label: "Del otro lado",
        description: "Mateo recibe una respuesta que coincide con el manual.",
        dialogue: [
          [1, "Recibí «○ △». Desde afuera diría que entendiste mi pregunta."],
          [0, "¿Era una pregunta? ¡Ni siquiera sabía eso!"],
        ],
      },
      {
        art: "question",
        left: 0,
        right: 3,
        label: "La objeción",
        description:
          "Sofía reflexiona con la profesora sobre lo que consiguió.",
        dialogue: [
          [
            3,
            "La habitación china de Searle es un experimento mental filosófico. Acá reemplazamos los caracteres por figuras.",
          ],
          [0, "Mi respuesta coincidió con la esperada. ¿Qué puedo concluir?"],
        ],
        decision: {
          prompt:
            "Según la objeción de Searle, ¿qué permite afirmar el acierto?",
          choices: [
            "Que seguí reglas formales, sin demostrar por eso comprensión.",
            "Que conozco el significado de todos los símbolos.",
          ],
          answer: 0,
          feedback: [
            "La sintaxis organiza las formas. La semántica introduce la cuestión del significado.",
            "El manual nunca te enseñó lo que representa cada símbolo.",
          ],
        },
      },
    ],
    theory:
      "En la discusión que presenta Pozo, el argumento de Searle cuestiona que ejecutar un programa formal alcance para comprender. La paradoja aparece al atribuir significado a representaciones y postular operaciones puramente sintácticas. El relato ilustra una objeción filosófica debatida, sin valor de prueba experimental.",
    concepts: ["Sintaxis", "Semántica", "Metáfora computacional"],
    exam: "¿Cómo se vincula la habitación china con la paradoja del significado?",
    model:
      "La persona puede entregar respuestas adecuadas atendiendo sólo a la forma de los signos. Si el sistema se describe exclusivamente mediante operaciones de ese tipo, queda por explicar cómo surge la comprensión semántica que le atribuimos.",
  },
  {
    title: "Aprender a señalar",
    subtitle:
      "Una mano extendida cambia de función en el encuentro con otra persona.",
    author: "Vygotsky, según María Elena Colombo",
    module: 5,
    lab: 6,
    page: "5",
    scenes: [
      {
        art: "reach",
        left: 0,
        right: 3,
        label: "Fuera de alcance",
        description: "Nico abre la mano e intenta alcanzar una pelota lejana.",
        dialogue: [
          [
            4,
            "Nico estira el brazo hacia la pelota. Sus dedos se abren y se cierran en el aire.",
          ],
          [
            0,
            "Parece que intenta agarrarla. Todavía no sabemos si quiere decirle algo a alguien.",
          ],
        ],
      },
      {
        art: "interpret",
        left: 0,
        right: 3,
        label: "Alguien responde",
        description:
          "Una persona adulta mira la mano extendida y se acerca a la pelota.",
        dialogue: [
          [
            4,
            "Su papá sigue el movimiento de la mano y le pregunta «¿Querés la pelota?». Después se la acerca.",
          ],
          [
            3,
            "En este momento, ¿quién le da al movimiento el sentido de un pedido?",
          ],
        ],
        decision: {
          prompt:
            "Elegí la interpretación mejor apoyada por lo que observaste.",
          choices: [
            "El objeto, por ser llamativo.",
            "El adulto, que interpreta el movimiento y actúa en consecuencia.",
            "Nico, que ya dominaba el gesto desde el principio.",
          ],
          answer: 1,
          feedback: [
            "El atractivo del objeto puede orientar la acción. La respuesta social es lo que la transforma aquí.",
            "El movimiento adquiere sentido para otra persona antes de ser usado intencionalmente por el niño.",
            "Eso supondría desde el comienzo la capacidad cuyo desarrollo buscamos explicar.",
          ],
        },
      },
      {
        art: "give",
        left: 0,
        right: 3,
        label: "Un intercambio que se repite",
        description: "La persona adulta le entrega la pelota a Nico.",
        dialogue: [
          [
            4,
            "En otros encuentros, la familia vuelve a responder a la mano extendida. Nico empieza a alternar la mirada entre el objeto y su papá.",
          ],
          [0, "Ahora la acción también organiza lo que hacen entre los dos."],
        ],
      },
      {
        art: "point",
        left: 0,
        right: 3,
        label: "Una nueva intención",
        description: "Nico extiende el índice hacia la pelota para pedirla.",
        dialogue: [
          [
            4,
            "Tiempo después, Nico mira a su papá y señala la pelota. Espera su respuesta.",
          ],
          [
            3,
            "El gesto sigue siendo visible. ¿Qué se reconstruyó internamente?",
          ],
        ],
        decision: {
          prompt: "¿Qué cambió desde el intento de asir?",
          choices: [
            "El niño se apropió del sentido social del gesto y lo usa deliberadamente.",
            "La acción se hizo invisible para las demás personas.",
            "Sólo aumentó la fuerza del brazo.",
          ],
          answer: 0,
          feedback: [
            "Hay una nueva función comunicativa y un cambio en quién regula la acción.",
            "La interiorización puede expresarse en una acción observable y voluntaria.",
            "El cambio central es de significado y función, no de fuerza muscular.",
          ],
        },
      },
    ],
    theory:
      "En la doble formación, una función aparece primero entre personas, en el plano interpsicológico. Al reconstruir esa relación, el niño puede regular su propia acción en el plano intrapsicológico. El intento de asir se transforma en un signo dirigido a otra persona. Esta secuencia didáctica simplifica una historia de intercambios.",
    concepts: ["Doble formación", "Interiorización", "Regulación voluntaria"],
    exam: "¿Por qué interiorizar el gesto de señalar supone una transformación?",
    model:
      "Al principio el movimiento está orientado a un objeto. La interpretación del adulto lo convierte en parte de una acción compartida. Cuando el niño se apropia de esa relación, puede usar el movimiento como signo para dirigir la atención de otra persona.",
  },
  {
    title: "Los anteojos de la ciencia",
    subtitle: "Un hallazgo inesperado pone a prueba las reglas de un equipo.",
    author: "Thomas Kuhn, según Gregorio Klimovsky",
    module: 6,
    lab: 8,
    page: "6",
    scenes: [
      {
        art: "glasses",
        left: 2,
        right: 3,
        label: "El equipo de los ecos",
        description:
          "Unos anteojos simbolizan la manera de mirar de un grupo de investigación ficticio.",
        dialogue: [
          [
            3,
            "En este observatorio imaginario todos usamos la distancia para anticipar cuándo vuelve un eco. Compartimos ejemplos, instrumentos y problemas.",
          ],
          [
            2,
            "Como esos anteojos que usás sin darte cuenta de que los llevás puestos.",
          ],
        ],
      },
      {
        art: "wave",
        left: 2,
        right: 1,
        label: "Algo suena distinto",
        description: "Dos trazos de una señal aparecen desfasados.",
        dialogue: [
          [1, "En el túnel norte el eco llega antes de lo previsto."],
          [
            2,
            "¿El reloj estará adelantado? ¿O nuestro marco deja algo afuera?",
          ],
        ],
        decision: {
          prompt: "¿Qué haría un equipo en ciencia normal?",
          choices: [
            "Anunciar una revolución por un registro inesperado.",
            "Descartar cualquier dato que no encaje.",
            "Revisar la medición e intentar resolver el problema dentro del marco.",
          ],
          answer: 2,
          feedback: [
            "Una discrepancia aislada puede resolverse sin que cambie el paradigma.",
            "Un resultado inesperado puede ser un enigma fértil para la investigación.",
            "El equipo trabaja con los compromisos compartidos mientras revisa la dificultad.",
          ],
        },
      },
      {
        art: "question",
        left: 1,
        right: 3,
        label: "Otra forma de preguntar",
        description:
          "La profesora propone estudiar el medio por el que viaja el sonido.",
        dialogue: [
          [
            1,
            "Años de controles y el patrón sigue. Varios equipos dudan ya de cómo definimos el problema.",
          ],
          [
            3,
            "Otro grupo empieza por las propiedades del medio. Cambian las preguntas, los instrumentos y los ejemplos de una buena solución.",
          ],
        ],
      },
      {
        art: "glasses",
        left: 2,
        right: 3,
        label: "Dos miradas",
        description:
          "Valentina y la profesora comparan maneras de interpretar el mismo problema.",
        dialogue: [
          [
            2,
            "Una cosa es discutir las reglas y otra que la comunidad adopte nuevas reglas.",
          ],
          [
            3,
            "Exactamente. ¿Qué indicaría una revolución en el sentido de Kuhn?",
          ],
        ],
        decision: {
          prompt: "¿Qué dato buscarías en esta ficción?",
          choices: [
            "Un único error de registro.",
            "Que cambien los compromisos compartidos y los modelos de solución de la comunidad.",
          ],
          answer: 1,
          feedback: [
            "Un error corregible no exige revisar la matriz disciplinar.",
            "La adopción colectiva de un marco diferente excede una mera corrección local.",
          ],
        },
      },
    ],
    theory:
      "En la exposición de Klimovsky, el paradigma orienta la ciencia normal. Una anomalía persistente y relevante puede erosionar la confianza y abrir una crisis. La revolución implica un cambio de marco en la comunidad. El símil de los ecos condensa debates históricos mucho más complejos.",
    concepts: ["Paradigma", "Anomalía", "Crisis", "Revolución"],
    exam: "¿Qué diferencia hay entre corregir una predicción y cambiar de paradigma?",
    model:
      "La corrección puede preservar las reglas del trabajo normal. Un cambio de paradigma reorganiza los problemas legítimos, los ejemplos de solución y los criterios compartidos. La existencia de dificultades no determina por sí sola ese desenlace.",
  },
  {
    title: "La tarea imposible",
    subtitle: "Sofía prueba primero sola y después con algunas pistas.",
    author: "Vygotsky, según James V. Wertsch",
    module: 7,
    lab: 7,
    page: "7",
    scenes: [
      {
        art: "numbers",
        left: 0,
        right: 2,
        label: "La serie",
        description:
          "Una tarjeta muestra los números dos, cinco, once y veintitrés.",
        dialogue: [
          [
            0,
            "La consigna dice que para pasar al siguiente número se multiplica y se suma siempre lo mismo. Con 2, 5, 11, 23 me perdí.",
          ],
          [2, "Ya probaste sola. ¿Te doy una pista sin decirte el resultado?"],
        ],
      },
      {
        art: "question",
        left: 2,
        right: 0,
        label: "Una ayuda justa",
        description:
          "Valentina dirige la atención de Sofía a la relación entre los términos.",
        dialogue: [
          [
            2,
            "Probá duplicar cada número. ¿Cuánto falta para llegar al que sigue?",
          ],
          [
            0,
            "Dos por dos da cuatro, me falta uno. Cinco por dos da diez… ¡otra vez uno!",
          ],
        ],
        decision: {
          prompt: "Aplicá la pista de Valentina a 23.",
          choices: ["47", "46", "24"],
          answer: 0,
          feedback: [
            "Duplicaste 23 y sumaste uno. La ayuda dejó la última operación en tus manos.",
            "Falta el paso que lleva de cuatro a cinco y de diez a once. Sumá uno al doble.",
            "Sumaste uno sin duplicar. La regla completa es multiplicar por dos y sumar uno.",
          ],
        },
      },
      {
        art: "check",
        left: 0,
        right: 3,
        label: "Una serie nueva",
        description: "Sofía resuelve un nuevo ejemplo sin ayuda.",
        dialogue: [
          [
            0,
            "Con Vale pude seguir. Hoy probé la misma regla con 3, 7, 15 y obtuve 31 sin ayuda.",
          ],
          [
            3,
            "Anotemos qué pudiste hacer en cada momento y con qué colaboración.",
          ],
        ],
      },
      {
        art: "notes",
        left: 0,
        right: 2,
        label: "La diferencia importa",
        description:
          "Dos fichas registran el intento inicial y la resolución con ayuda.",
        dialogue: [
          [
            2,
            "¿Te acordás del primer intento? ¿Qué hubiera pasado si te decía la respuesta directamente?",
          ],
          [
            0,
            "No sabríamos si podía seguir el razonamiento con algo de orientación.",
          ],
        ],
        decision: {
          prompt:
            "Para explorar la zona de desarrollo próximo en el primer encuentro, ¿qué comparás?",
          choices: [
            "La rapidez de Sofía con el promedio de la clase.",
            "El desempeño independiente con lo que logró mediante una guía pertinente.",
            "La cantidad de consignas impresas con la cantidad de respuestas.",
          ],
          answer: 1,
          feedback: [
            "La velocidad relativa no describe la resolución con ayuda.",
            "La comparación permite explorar capacidades en desarrollo en esa actividad.",
            "El conteo de consignas omite el papel de la mediación.",
          ],
        },
      },
    ],
    theory:
      "La zona de desarrollo próximo refiere a la distancia entre el nivel de resolución independiente y el que se alcanza con guía o colaboración competente. La enseñanza puede orientar procesos en formación. Para saber si una capacidad se sostiene hace falta observar nuevas situaciones sin ayuda.",
    concepts: ["Nivel real", "Nivel potencial", "Mediación social"],
    exam: "¿Por qué resolver con ayuda y haber interiorizado una operación son afirmaciones distintas?",
    model:
      "La primera describe lo que la persona logra en colaboración. La segunda supone una reconstrucción interna que permite regular la operación. Conviene observar su uso autónomo en nuevas situaciones antes de inferir esa transformación.",
  },
]
