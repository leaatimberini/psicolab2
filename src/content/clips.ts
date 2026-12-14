export type Clip = {
  id: number
  title: string
  intro: string
  related: string[]
  frames: { title: string; cue: string; line: string }[]
  check: { prompt: string; options: string[]; correct: number; explain: string }
}

export const clips: Clip[] = [
  {
    id: 1,
    title: 'La noche que se repite',
    intro: '¿Cómo puede un error de la mañana cambiar la noche de Sofía?',
    related: ['1-4', '1-3', '1-1', '1-21'],
    frames: [
      {
        title: 'Una noche corta',
        cue: 'Sofía duerme poco',
        line: 'Anoche Sofía se quedó estudiando hasta tarde. Cuando sonó el despertador, apenas había dormido unas pocas horas.',
      },
      {
        title: 'Pierde el hilo',
        cue: 'Le cuesta sostener la atención',
        line: 'En clase, Sofía lee tres veces la misma consigna. El cansancio le dificulta seguir el hilo de lo que lee.',
      },
      {
        title: 'Dos errores',
        cue: 'La distracción afecta la tarea',
        line: 'Al entregar la tarea, descubre que se salteó una pregunta y contestó otra al revés. ¿Termina acá la historia?',
      },
      {
        title: 'Otra vez de noche',
        cue: 'Preocuparse le quita horas de sueño',
        line: 'Esa noche sigue pensando en los errores y duerme menos. Hay retroacción cuando un efecto modifica el proceso que lo produjo.',
      },
      {
        title: '¿Dónde intervenir?',
        cue: 'Revisar juntas puede cortar el ciclo',
        line: 'Sofía revisa los errores con una compañera antes de volver a casa. Si baja la preocupación, el circuito puede interrumpirse.',
      },
    ],
    check: {
      prompt:
        'En una cafetería, la demora genera reclamos. ¿Qué dato mostraría una retroacción que amplifica la demora?',
      options: [
        'Los reclamos se concentran al mediodía.',
        'Atender los reclamos retrasa aún más los pedidos.',
        'El encargado anota cuántos reclamos hubo.',
      ],
      correct: 1,
      explain:
        'La demora genera reclamos y responderlos aumenta la demora inicial. Seguí las flechas hasta ver si un efecto vuelve a actuar sobre su causa.',
    },
  },
  {
    id: 2,
    title: 'El titular que viajó de más',
    intro: '¿Qué se pierde cuando Mateo comparte una noticia sin abrirla?',
    related: ['2-2', '2-1', '2-13', '2-10', '2-11'],
    frames: [
      {
        title: 'Un aviso en el celular',
        cue: '«Mañana se suspenden las clases»',
        line: 'Mateo recibe una captura en el celular. El titular anuncia que mañana se suspenden las clases. ¿A quiénes alcanza la medida?',
      },
      {
        title: 'De un chat a otro',
        cue: 'Repetir el titular sin verificar',
        line: 'Mateo repite el aviso en el grupo del curso. Da por hecho que mañana nadie tiene que ir a clase.',
      },
      {
        title: 'Volver a la fuente',
        cue: '¿Cuándo y dónde se publicó?',
        line: 'Una compañera le pregunta de qué escuela hablan. Mateo busca la nota completa, revisa la fecha y ubica el barrio.',
      },
      {
        title: 'Relacionar las pistas',
        cue: 'La noticia y el comunicado escolar',
        line: 'Mateo compara la nota con el comunicado de la escuela. Ambos mencionan una reparación en un único edificio.',
      },
      {
        title: 'Un mensaje más preciso',
        cue: 'Distinguir lo confirmado de lo dudoso',
        line: 'Mateo aclara que la suspensión está confirmada para esa escuela. Ahora puede explicar qué sabe y qué le falta averiguar.',
      },
    ],
    check: {
      prompt:
        'Un gráfico afirma que ahora se lee menos. ¿Qué harías para comprender esa afirmación en contexto?',
      options: [
        'Buscar una versión del titular que sea más fácil de recordar.',
        'Contar cuántas cuentas compartieron el mismo gráfico.',
        'Averiguar a quiénes encuestaron y qué contaron como lectura en cada año.',
      ],
      correct: 2,
      explain:
        'Para comparar los años necesitás saber si cambiaron la población o la definición de lectura. Eso permite relacionar el dato con las condiciones en que se produjo.',
    },
  },
  {
    id: 3,
    title: '¿Una ballena es un pez?',
    intro: '¿Cuándo hace falta cambiar la regla que usamos para clasificar?',
    related: ['3-19', '3-18', '3-22', '3-24'],
    frames: [
      {
        title: 'Una regla inicial',
        cue: 'Si nada en el mar, es un pez',
        line: 'Imaginá que una nena ve una ballena y dice que es un pez. Su criterio es que nada en el mar.',
      },
      {
        title: 'Más ejemplos',
        cue: 'Asimilar a una categoría conocida',
        line: 'Después suma una sardina y un atún al grupo de los peces. Al incorporar ejemplos con la misma regla, está asimilando.',
      },
      {
        title: 'Algo no encaja',
        cue: 'Pulmones y leche para las crías',
        line: 'Pero la ballena sube a respirar aire con sus pulmones y amamanta a sus crías. ¿Cómo explicarlo con la regla inicial?',
      },
      {
        title: 'Cambiar el criterio',
        cue: 'Acomodación y reorganización',
        line: 'La nena separa el hábitat del tipo de animal y clasifica a la ballena como mamífero. Esa reorganización se llama acomodación.',
      },
      {
        title: '¿Y el delfín?',
        cue: 'Aplicar el criterio a otro animal',
        line: 'El delfín también amamanta a sus crías. Al reconocerlo como mamífero, la nena muestra que puede aplicar su nuevo criterio.',
      },
    ],
    check: {
      prompt:
        'Lucas cree que todo lo que vuela es un ave. ¿Qué respuesta suya muestra una reestructuración?',
      options: [
        '«Volar es una forma de moverse. Para reconocer aves voy a mirar si tienen plumas».',
        '«Agregué a la lista de aves tres gorriones que vi volar».',
        '«Aprendí de memoria que el murciélago es una excepción a mi regla».',
      ],
      correct: 0,
      explain:
        'Lucas separa el modo de desplazarse del criterio para clasificar. Sumar ejemplos o memorizar una excepción dejaría intacta la regla inicial.',
    },
  },
  {
    id: 4,
    title: 'La habitación china',
    intro: '¿Alcanza con responder bien para demostrar que entendés?',
    related: ['4-21', '4-14', '4-15', '4-20'],
    frames: [
      {
        title: 'Entran símbolos',
        cue: 'Una pregunta escrita en chino',
        line: 'Imaginá que estás en una habitación y te pasan una pregunta escrita en chino. Para vos, esos signos son desconocidos.',
      },
      {
        title: 'Un manual de reglas',
        cue: 'Comparar formas y elegir signos',
        line: 'Encontrás un manual en castellano. Según la forma y el orden de los signos que recibís, te indica cuáles devolver.',
      },
      {
        title: 'Una respuesta correcta',
        cue: 'Desde afuera, la respuesta encaja',
        line: 'Seguís las instrucciones y pasás una hoja con la respuesta. Quien la recibe afuera confirma que contestaste perfectamente.',
      },
      {
        title: '¿Qué te preguntaron?',
        cue: 'Quien responde desconoce el sentido',
        line: 'Ahora te piden que expliques la pregunta en castellano. Podés reconstruir cada paso que seguiste, pero seguís sin entender qué decía.',
      },
      {
        title: 'Forma y significado',
        cue: 'Sintaxis y semántica',
        line: 'La sintaxis organiza los signos. La semántica trata de su significado. El experimento cuestiona que la primera baste para alcanzar la segunda.',
      },
    ],
    check: {
      prompt:
        'Una máquina ordena tarjetas en un idioma desconocido siguiendo reglas de posición. Acierta siempre. ¿Qué demuestra esa prueba?',
      options: [
        'Que puede explicar el significado de cada tarjeta.',
        'Que aplica correctamente las reglas de orden.',
        'Que comprende la intención de quien escribió las tarjetas.',
      ],
      correct: 1,
      explain:
        'La prueba evalúa el orden de los signos, un aspecto sintáctico. Para atribuir comprensión del significado haría falta otra evidencia.',
    },
  },
  {
    id: 5,
    title: 'Cómo nace un gesto',
    intro: '¿En qué momento estirar el brazo se convierte en un pedido?',
    related: ['5-21', '5-20', '5-13', '5-16'],
    frames: [
      {
        title: 'Fuera de alcance',
        cue: 'El nene intenta agarrar la pelota',
        line: 'Un nene estira el brazo y abre la mano para agarrar una pelota. Está demasiado lejos y los dedos quedan en el aire.',
      },
      {
        title: 'Otra mirada',
        cue: 'El adulto interpreta un pedido',
        line: 'Una persona adulta ve la mano extendida y pregunta si quiere la pelota. Para ella, el movimiento ya comunica algo.',
      },
      {
        title: 'La pelota se acerca',
        cue: 'El sentido surge entre dos personas',
        line: 'El adulto le acerca la pelota. El primer significado del gesto aparece entre los dos, en el plano interpsicológico.',
      },
      {
        title: 'Ahora señala',
        cue: 'Un movimiento con intención',
        line: 'Después de varias experiencias parecidas, el nene mira al adulto y señala la pelota. Esta vez busca que alguien se la acerque.',
      },
      {
        title: 'Un gesto propio',
        cue: 'Interiorizar es reconstruir',
        line: 'Ahora decide por sí mismo cuándo señalar. Esa reconstrucción personal de una acción compartida se llama interiorización.',
      },
    ],
    check: {
      prompt:
        'Al principio, una maestra guía la revisión de cada texto con preguntas. ¿Qué cambio sugiere que Ana interiorizó esa práctica?',
      options: [
        'Espera a que la maestra vuelva a hacer las preguntas.',
        'Recita todas las preguntas cuando la maestra se lo pide.',
        'Al escribir sola, adapta las preguntas a su cuento y corrige el final.',
      ],
      correct: 2,
      explain:
        'Ana transforma una guía compartida en una manera propia de revisar lo que escribe. La nueva función se reconoce en cómo regula su actividad.',
    },
  },
  {
    id: 6,
    title: 'La órbita inesperada',
    intro: '¿Un dato extraño alcanza para cambiar un paradigma?',
    related: ['6-8', '6-5', '6-9', '6-11', '6-1'],
    frames: [
      {
        title: 'Una predicción',
        cue: 'Un modelo guía la observación',
        line: 'Imaginá un equipo de astronomía que usa un modelo compartido para calcular por dónde pasará un planeta esta noche.',
      },
      {
        title: 'Un punto inesperado',
        cue: 'La observación se aleja de lo previsto',
        line: 'Al mirar por el telescopio, encuentran el planeta lejos de la posición prevista. Esa diferencia plantea una posible anomalía.',
      },
      {
        title: 'Volver a medir',
        cue: 'Ciencia normal en acción',
        line: 'El equipo revisa los cálculos, calibra el telescopio y repite la medición. Todavía trabaja con las reglas del mismo paradigma.',
      },
      {
        title: 'La duda se extiende',
        cue: 'Varias anomalías pueden abrir una crisis',
        line: 'Otros equipos registran desvíos persistentes en varias órbitas. Cuando empiezan a dudar del marco compartido, puede abrirse una crisis.',
      },
      {
        title: '¿Una revolución?',
        cue: 'El cambio de paradigma es posible',
        line: 'La comunidad podría resolver las anomalías dentro del marco vigente. También podría adoptar otro paradigma que reorganice los problemas y las soluciones.',
      },
    ],
    check: {
      prompt:
        'Un modelo de memoria falla al predecir ciertos olvidos. ¿Qué indicio señalaría una crisis del paradigma?',
      options: [
        'Los fallos persistentes llevan a la comunidad a cuestionar sus supuestos centrales.',
        'Un laboratorio detecta un error al registrar los tiempos.',
        'El equipo diseña otra tarea con las mismas reglas del modelo.',
      ],
      correct: 0,
      explain:
        'El indicio de crisis es la pérdida de confianza en los supuestos compartidos. Revisar instrumentos o tareas forma parte del trabajo habitual de la ciencia normal.',
    },
  },
  {
    id: 7,
    title: 'Una pista para Sofía',
    intro: '¿Qué podemos descubrir si damos una pista en vez de la respuesta?',
    related: ['7-16', '7-17', '7-18', '7-20'],
    frames: [
      {
        title: 'Sin ayuda',
        cue: '2, 4, 6… sigue el 8',
        line: 'Dos, cuatro, seis. Sofía enseguida dice ocho. Lo que ya puede resolver por sí sola muestra su nivel de desarrollo real.',
      },
      {
        title: 'Una serie distinta',
        cue: '2, 6, 18… ¿qué sigue?',
        line: 'Ahora le proponen dos, seis, dieciocho. Sofía prueba sumar siempre la misma cantidad, pero esa estrategia ya no le alcanza.',
      },
      {
        title: 'Una pista',
        cue: '¿Por cuánto multiplicás cada vez?',
        line: 'Su docente le pregunta por cuánto tendría que multiplicar dos para llegar a seis. ¿Servirá el mismo número para llegar a dieciocho?',
      },
      {
        title: 'Encuentra la regla',
        cue: '18 × 3 = 54',
        line: 'Sofía descubre que cada número se triplica y responde cincuenta y cuatro. Lo que logra con orientación revela su nivel de desarrollo potencial.',
      },
      {
        title: 'Otra vez sola',
        cue: '3, 9, 27… sigue el 81',
        line: 'Tres, nueve, veintisiete… sola llega a ochenta y uno. La distancia inicial entre desempeño independiente y asistido define la zona de desarrollo próximo.',
      },
    ],
    check: {
      prompt:
        'Leo puede resumir un cuento, pero le cuesta inferir qué quiere el protagonista. ¿Cómo explorarías su zona de desarrollo próximo?',
      options: [
        'Le pediría que resuma dos cuentos más sin ayuda.',
        'Le diría la intención del personaje y le pediría que la repita.',
        'Compararía su interpretación inicial con la que logra al guiarlo hacia pistas del relato.',
      ],
      correct: 2,
      explain:
        'La comparación muestra qué consigue Leo solo y hasta dónde llega con orientación. Para observar su razonamiento, la pista debe dejarle algo por resolver.',
    },
  },
  {
    id: 8,
    title: '¿Cambió todo en 1956?',
    intro: '¿Qué cambió con la informática y qué ideas siguieron vigentes?',
    related: ['8-16', '8-15', '4-16', '4-19', '6-11'],
    frames: [
      {
        title: 'Antes del giro',
        cue: 'Estímulo y respuesta',
        line: 'Pensá en una luz que se enciende y una persona que pulsa una tecla. El esquema conductista relaciona estímulo y respuesta.',
      },
      {
        title: 'El hito de 1956',
        cue: 'La computadora como modelo de la mente',
        line: 'Mil novecientos cincuenta y seis marca un hito simbólico. La informática inspira otra manera de pensar cómo la mente procesa información.',
      },
      {
        title: '¿Qué pasa en el medio?',
        cue: 'Entrada, procesamiento y salida',
        line: 'Entre ver la luz y pulsar la tecla aparecen operaciones internas en la explicación. Por ejemplo, recuperar de la memoria una consigna.',
      },
      {
        title: 'Una idea que persiste',
        cue: 'Permanece el supuesto asociacionista',
        line: 'Pozo señala una continuidad. En este enfoque, aprender todavía se explica por las asociaciones entre elementos, ahora representados dentro del sistema.',
      },
      {
        title: '¿Hasta dónde cambió?',
        cue: 'Modelo nuevo, supuesto compartido',
        line: 'Para evaluar si hubo una revolución científica, preguntate qué supuestos cambiaron. En este caso, la metáfora cambió y el asociacionismo persistió.',
      },
    ],
    check: {
      prompt:
        'Dos teorías describen el aprendizaje como acumulación de asociaciones. La segunda incorpora etapas de atención. ¿Qué conclusión se sostiene?',
      options: [
        'Incorporar etapas de atención demuestra que hubo un cambio total de paradigma.',
        'Cambió la descripción del proceso y se conserva un supuesto sobre cómo aprendemos.',
        'Las dos teorías hacen exactamente las mismas predicciones.',
      ],
      correct: 1,
      explain:
        'Separá las operaciones que propone cada modelo de los supuestos que comparte con el otro. Las etapas de atención son nuevas y la explicación asociacionista se mantiene.',
    },
  },
]
