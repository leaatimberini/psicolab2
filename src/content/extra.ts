export const real = [
  {
    title: 'La seguridad después de releer',
    id: '2-12',
    ref: 'Roediger y Karpicke (2006) · Psychological Science',
    url: 'https://pubmed.ncbi.nlm.nih.gov/16507066/',
    situation:
      'En dos experimentos con textos en prosa se compararon nuevas lecturas con pruebas de recuerdo libre sin devolución. A los cinco minutos, volver a estudiar podía resultar ventajoso. A los dos días o a la semana, la recuperación previa favoreció la retención, pese a la mayor confianza asociada a releer.',
    prompt:
      '¿Por qué podría cambiar tu elección de estrategia según cuándo tenés que rendir? Diferenciá la confianza de la evidencia de aprendizaje.',
    answer:
      'La confianza inmediata al releer puede ser una pista engañosa para estimar cuánto vas a recuperar después. Ensayar sin el texto y contrastar la respuesta permite regular el estudio. Lo relacionamos con aprender a aprender. El estudio evaluó retención en condiciones específicas, no el dominio integral de una teoría ni la aprobación de un parcial.',
  },
  {
    title: 'Recuperar para inferir',
    id: '3-20',
    ref: 'Karpicke y Blunt (2011) · Science',
    url: 'https://pubmed.ncbi.nlm.nih.gov/21252317/',
    situation:
      'Con textos de ciencias, los autores compararon estudiar elaborando mapas conceptuales con practicar la recuperación. En sus condiciones, la segunda práctica favoreció la comprensión y las inferencias, incluso cuando la evaluación pedía construir un mapa.',
    prompt:
      '¿Es razonable identificar toda recuperación con repetición mecánica? Proponé una actividad que articule recuerdo y relaciones.',
    answer:
      'Recordar sin mirar puede exigir reconstruir vínculos para inferir. Podés recuperar términos, armar un mapa de memoria y revisar qué relaciones cambian al contrastarlo con el texto. Es una conexión pedagógica con Pozo. El estudio no prueba su teoría ni permite descartar los mapas en todo contexto.',
  },
]
export const oral: [string, string][] = [
  [
    '1-1',
    'Tenés un minuto para explicar por qué decir «es complejo» deja trabajo pendiente. Usá un ejemplo propio.',
  ],
  [
    '1-9',
    'Defendé el principio hologramático ante quien piensa que la parte equivale literalmente al todo.',
  ],
  [
    '1-21',
    'Te cambian el formato del parcial. Explicá cómo decidirías entre seguir el programa de estudio o adaptar la estrategia.',
  ],
  ['2-4', '¿Qué tensión recupera Chamorro de Fromm? Mostrá una consecuencia para la libertad.'],
  [
    '2-10',
    'Explicale a un compañero qué pide Morin cuando invita a religar. ¿Cómo lo harías en esta materia?',
  ],
  ['2-14', '¿Por qué la búsqueda de certeza puede volverse problemática en la posmodernidad?'],
  ['3-9', '¿Para qué le sirve a Pozo un mapa que jamás coincide exactamente con el territorio?'],
  ['3-18', '¿Cómo reconocerías que hubo asimilación sin una transformación del esquema?'],
  [
    '3-20',
    'Una compañera quiere eliminar toda repetición de su estudio. Respondé desde la integración jerárquica.',
  ],
  [
    '4-1',
    '¿Cómo presentarías 1956 como hito sin reducir una transformación histórica a una única fecha?',
  ],
  ['4-11', 'Desarmá una tarea cognitiva en operaciones y defendé qué supuesto usaste al hacerlo.'],
  [
    '4-9',
    'En un coloquio alguien dice que mente y computadora funcionan igual. ¿Qué compromisos tiene esa afirmación?',
  ],
  [
    '5-11',
    'Con un único objeto, mostrale a la mesa la diferencia entre transformar el medio y regular la conducta.',
  ],
  ['5-16', 'Explicá qué se reconstruye cuando una operación pasa al plano interno.'],
  ['5-21', 'Relatá el origen del gesto de señalar. ¿Qué cambia con la intervención adulta?'],
  ['6-5', '¿Hay creatividad en resolver enigmas bajo un marco compartido? Fundamentá tu posición.'],
  [
    '6-8',
    'Tu equipo obtiene un resultado inesperado. ¿Por qué todavía sería prematuro anunciar una revolución?',
  ],
  [
    '6-13',
    'Explicá la dificultad de comparar paradigmas sin presentar la lectura fuerte como la única posible.',
  ],
  ['7-9', 'Proponé un objeto de investigación microgenética y delimitá su escala de tiempo.'],
  [
    '7-16',
    '¿Qué tendrías que observar para distinguir lo que alguien ya resuelve solo de lo que logra con colaboración?',
  ],
  [
    '7-15',
    'Exponé las condiciones de formación de una función superior avanzada con un ejemplo escolar.',
  ],
  ['8-7', '¿Qué cambia en la idea de sujeto al pasar de un enfoque mecanicista a uno organicista?'],
  [
    '8-10',
    '¿En qué sentido se puede vincular la cultura en Morin y en Vygotsky? Marcá el límite de esa comparación.',
  ],
  ['8-16', 'Defendé o discutí la idea de una ruptura total con el conductismo en 1956 según Pozo.'],
]

// Cada fila identifica conceptos del mismo módulo. Los primeros dos son
// contrastes prioritarios. El tercero rota entre el resto de la fila.
export const contrasts: Record<string, number[]> = {
  '1-1': [10, 12, 2, 11],
  '1-2': [4, 6, 20, 7],
  '1-3': [4, 11, 13, 12],
  '1-4': [6, 3, 9, 14],
  '1-5': [7, 11, 12, 2],
  '1-6': [4, 14, 15, 2],
  '1-7': [5, 11, 12, 2],
  '1-8': [11, 12, 9, 10],
  '1-9': [8, 14, 15, 4],
  '1-10': [1, 19, 23, 9],
  '1-11': [12, 9, 23, 19],
  '1-12': [11, 8, 9, 13],
  '1-13': [14, 15, 8, 3],
  '1-14': [15, 9, 4, 6],
  '1-15': [14, 4, 9, 11],
  '1-16': [17, 18, 19, 6],
  '1-17': [16, 20, 9, 6],
  '1-18': [9, 14, 15, 16],
  '1-19': [9, 12, 11, 6],
  '1-20': [21, 13, 23, 15],
  '1-21': [20, 16, 10, 11],
  '1-22': [9, 10, 20, 11],
  '1-23': [10, 11, 12, 9],
  '1-24': [21, 11, 12, 20],
  '1-25': [12, 11, 9, 20],

  '2-1': [2, 12, 11, 10],
  '2-2': [1, 3, 4, 14],
  '2-3': [10, 7, 11, 9],
  '2-4': [7, 14, 3, 2],
  '2-5': [4, 11, 12, 14],
  '2-6': [1, 3, 14, 4],
  '2-7': [3, 4, 13, 1],
  '2-8': [1, 3, 13, 14],
  '2-9': [3, 13, 14, 4],
  '2-10': [11, 12, 3, 1],
  '2-11': [10, 12, 3, 1],
  '2-12': [10, 11, 1, 3],
  '2-13': [14, 4, 12, 10],
  '2-14': [13, 4, 7, 3],

  '3-1': [20, 9, 17, 15],
  '3-2': [5, 7, 13, 15],
  '3-3': [6, 9, 8, 4],
  '3-4': [15, 17, 16, 20],
  '3-5': [2, 7, 4, 8],
  '3-6': [3, 9, 8, 4],
  '3-7': [2, 5, 15, 13],
  '3-8': [3, 6, 9, 4],
  '3-9': [3, 6, 1, 4],
  '3-10': [11, 12, 16, 17],
  '3-11': [10, 12, 16, 17],
  '3-12': [10, 11, 16, 17],
  '3-13': [7, 2, 4, 20],
  '3-14': [7, 2, 4, 20],
  '3-15': [7, 17, 2, 4],
  '3-16': [17, 4, 11, 10],
  '3-17': [16, 4, 10, 11],
  '3-18': [19, 22, 24, 15],
  '3-19': [18, 21, 23, 15],
  '3-20': [15, 17, 4, 16],
  '3-21': [22, 19, 24, 4],
  '3-22': [21, 18, 23, 15],
  '3-23': [24, 19, 22, 20],
  '3-24': [23, 18, 21, 15],

  '4-1': [2, 16, 23, 21],
  '4-2': [17, 25, 22, 23],
  '4-3': [4, 5, 6],
  '4-4': [3, 5, 6],
  '4-5': [3, 4, 6],
  '4-6': [3, 4, 5],
  '4-7': [17, 23, 21, 22],
  '4-8': [28, 29, 25, 27],
  '4-9': [10, 23, 22, 17],
  '4-10': [9, 23, 22, 17],
  '4-11': [12, 13, 27, 23],
  '4-12': [11, 13, 14, 23],
  '4-13': [11, 12, 23, 14],
  '4-14': [15, 22, 13, 23],
  '4-15': [14, 13, 11, 12],
  '4-16': [22, 25, 23, 17],
  '4-17': [18, 19, 23, 7],
  '4-18': [17, 19, 23, 22],
  '4-19': [17, 11, 12, 13],
  '4-20': [22, 23, 13, 16],
  '4-21': [7, 23, 22, 17],
  '4-22': [23, 14, 16, 11],
  '4-23': [22, 11, 12, 19],
  '4-24': [25, 27, 29, 23],
  '4-25': [24, 26, 28, 16],
  '4-26': [27, 25, 29, 13],
  '4-27': [26, 24, 28, 11],
  '4-28': [29, 27, 25, 22],
  '4-29': [28, 26, 24, 8],

  '5-1': [7, 8, 13, 9],
  '5-2': [4, 5, 6, 7],
  '5-3': [8, 2, 7, 13],
  '5-4': [2, 5, 6, 7],
  '5-5': [4, 6, 2, 7],
  '5-6': [4, 5, 2, 7],
  '5-7': [2, 4, 5, 6],
  '5-8': [3, 2, 4, 5],
  '5-9': [17, 3, 20, 2],
  '5-10': [9, 13, 16, 8],
  '5-11': [12, 21, 20, 17],
  '5-12': [11, 20, 17, 21],
  '5-13': [8, 17, 3, 10],
  '5-14': [15, 19, 17, 20],
  '5-15': [14, 18, 17, 20],
  '5-16': [17, 20, 11, 3],
  '5-17': [18, 19, 16, 9],
  '5-18': [17, 19, 15, 20],
  '5-19': [17, 18, 14, 20],
  '5-20': [21, 18, 16, 19],
  '5-21': [20, 17, 11, 3],

  '6-1': [2, 10, 8, 9],
  '6-2': [3, 4, 1, 5],
  '6-3': [4, 2, 6, 10],
  '6-4': [6, 8, 10, 2],
  '6-5': [9, 11, 12, 10],
  '6-6': [8, 4, 9, 13],
  '6-7': [13, 12, 9, 8],
  '6-8': [6, 9, 11, 4],
  '6-9': [8, 11, 5, 12],
  '6-10': [4, 3, 6, 8],
  '6-11': [5, 9, 8, 7],
  '6-12': [11, 13, 9, 7],
  '6-13': [7, 12, 8, 9],
  '6-14': [15, 3, 7, 13],
  '6-15': [14, 3, 7, 12],

  '7-1': [3, 7, 20, 21],
  '7-2': [3, 7, 17, 18],
  '7-3': [2, 4, 7, 19],
  '7-4': [3, 2, 7, 19],
  '7-5': [6, 8, 9],
  '7-6': [5, 8, 9],
  '7-7': [10, 5, 9, 2],
  '7-8': [5, 6, 9],
  '7-9': [5, 6, 8],
  '7-10': [11, 6, 9, 5],
  '7-11': [10, 5, 6, 9],
  '7-12': [13, 14, 15, 19],
  '7-13': [12, 10, 17, 18],
  '7-14': [15, 12, 10, 19],
  '7-15': [14, 12, 10, 19],
  '7-16': [17, 18, 9, 7],
  '7-17': [18, 16, 19, 20],
  '7-18': [17, 16, 10, 9],
  '7-19': [17, 12, 10, 5],
  '7-20': [7, 10, 12, 5],
  '7-21': [7, 10, 1, 5],

  '8-1': [5, 11, 13, 16],
  '8-2': [4, 10, 7, 12],
  '8-3': [5, 10, 16, 12],
  '8-4': [2, 7, 11, 16],
  '8-5': [6, 1, 9, 13],
  '8-6': [5, 3, 16, 13],
  '8-7': [8, 5, 6, 4],
  '8-8': [7, 2, 11, 13],
  '8-9': [10, 11, 8, 7],
  '8-10': [11, 2, 3, 14],
  '8-11': [10, 9, 3, 16],
  '8-12': [9, 11, 7, 5],
  '8-13': [14, 15, 16, 4],
  '8-14': [13, 2, 10, 5],
  '8-15': [13, 14, 3, 1],
  '8-16': [14, 13, 7, 6],
}

// En algunos casos la consigna del banco requiere omitir una pista que sí
// ayuda durante la lectura del apunte, como un nombre propio o un ordinal.
export const recognition: Record<string, string> = {
  '1-7':
    'El razonamiento deductivo por sí solo resulta insuficiente cuando hay que sostener descripciones aparentemente contradictorias y complementarias.',
  '3-8':
    'Pozo vincula la pregunta filosófica por las condiciones del conocer con la investigación del desarrollo de los esquemas infantiles.',
  '4-3':
    'Se investiga cuánta información puede manejarse de una vez, en el trabajo conocido por el siete más o menos dos.',
  '4-4': 'El aporte al giro cognitivo se centró en reglas que permiten generar oraciones.',
  '4-5':
    'El aporte al giro cognitivo consistió en simular pasos del razonamiento lógico mediante un programa para demostrar teoremas.',
  '4-6':
    'El aporte al giro cognitivo se centró en cómo descubrimos categorías y qué estrategias empleamos al formar conceptos.',
  '5-4':
    'La conducta se estudia objetivamente a través de reflejos motores, a diferencia del uso de secreciones glandulares como indicador.',
  '5-9':
    'La acción puede tomar un camino indirecto tanto para transformar objetos mediante útiles como para orientar la conducta usando símbolos.',
  '5-16':
    'El foco está en el proceso de reconstruir internamente una operación que antes se realizaba con otras personas.',
  '8-9':
    'Es la tesis sobre el orden de aparición de una función, primero entre personas y después en el individuo. Dos lecturas de Vygotsky recuperan esta misma ley.',
}

export const applications: Record<string, string> = {
  '1-7':
    'En clase se discute la ilustración de Bohr del apunte. Una deducción que obliga a eliminar una de dos descripciones complementarias resulta insuficiente. ¿En cuál de los dos polos de la complejidad se ubica esta dificultad?',
  '1-3':
    'Dos grupos comparten un aula. Cada grupo ajusta su horario en función del otro. ¿Qué concepto describe ese encuentro recíproco entre ambos?',
  '2-8':
    'Una exposición compara cómo un mismo dato adquiere distintos sentidos según los saberes previos y cómo puede llevar a revisarlos. ¿Qué coincidencia entre Morin y Pozo ilustra?',
  '3-1':
    'Una clase reconstruye las viejas preguntas sobre el origen del saber y el papel de la experiencia. Luego organiza tres tradiciones de respuestas. ¿Cómo llama Pozo al conjunto inicial de problemas?',
  '3-8':
    'Un grupo vincula la pregunta filosófica por las condiciones del conocimiento con el estudio psicológico de los esquemas infantiles. ¿Qué referencia ubica Pozo en la tradición constructiva?',
  '4-4':
    'Un curso estudia el papel de una gramática generativa en la producción de oraciones. ¿A quién se atribuye este aporte al giro cognitivo?',
  '4-5':
    'En un seminario se analiza The Logic Theory Machine, un trabajo que empleaba procedimientos computacionales para demostrar teoremas. ¿A quién se asocia ese aporte en el apunte?',
  '4-6':
    'En una clase se discute cómo se infieren criterios de clasificación en A Study of Thinking. ¿Quién participó en ese trabajo junto con Goodnow y Austin?',
  '5-4':
    'Un grupo reconstruye un programa ruso que estudiaba respuestas motoras observables, a diferencia del registro de secreciones digestivas. ¿A qué autor remite?',
  '5-7':
    'Un equipo investiga cómo la conversación con adultos transforma el pensamiento infantil. ¿Qué propuesta del debate soviético orienta su estudio de la mediación social?',
  '7-4':
    'Un diseño compara la evolución humana, la historia de la escritura, la biografía de una lectora y los segundos que tarda en reconocer una palabra. ¿Qué clasificación organiza esas escalas?',
  '8-1':
    'Un informe atribuye todo fracaso escolar a falta de repetición. Una docente objeta que esa causa única borra la organización del aprendizaje y las interacciones. ¿Qué posición compartida sostiene su objeción?',
  '8-6':
    'Una lámina reúne a la Gestalt, a Piaget y a Vygotsky por el papel irreductible de la organización del conjunto. ¿Qué tradición encabeza la lámina?',
  '8-8':
    'Dos grupos mejoran por igual su puntaje. Sólo uno empieza a planificar mediante símbolos. ¿Qué contraste entre formas de cambio explica por qué la cifra resulta insuficiente?',
  '8-9':
    'Dos exposiciones recuperan la misma tesis vygotskiana. Una parte del gesto de señalar y la otra del desarrollo de la atención. Ambas distinguen una primera aparición social y una segunda individual. ¿Qué vínculo comparten?',
  '8-11':
    'Un seminario analiza cómo la inmediatez de las redes transforma las exigencias del estudio y la selección de fuentes. ¿Qué vínculo entre condiciones de época y aprendizaje se explora?',
  '8-13':
    'Un análisis de historia de la ciencia sigue el consenso, las dificultades persistentes, la pérdida de confianza y la aceptación de un marco rival. ¿Qué dinámica general se reconstruye?',
}

// Ítems autónomos con clave explícita. La retroalimentación se vincula a
// la ficha de referencia por su identificador, sin intercambiar definiciones.
export const assertions: Record<string, [boolean, string]> = {
  '1-1': [
    false,
    'Según Morin, identificar que un fenómeno es complejo ya constituye una explicación suficiente de sus causas.',
  ],
  '1-2': [
    false,
    'Si el investigador dispone de suficientes datos, la incertidumbre que señala Morin desaparece por completo.',
  ],
  '1-3': [
    false,
    'Si conocemos los actos de dos estudiantes por separado, ya conocemos cómo se influyen al trabajar juntos.',
  ],
  '1-4': [
    false,
    'Para reconocer una retroacción basta con detectar que una causa produjo un efecto, aunque el efecto no vuelva sobre el proceso.',
  ],
  '1-5': [
    true,
    'Las dificultades para aislar una variable sin modificar la red de relaciones ilustran el polo empírico de la complejidad.',
  ],
  '1-6': [
    true,
    'El efecto mariposa alude a la sensibilidad de ciertos sistemas a diferencias pequeñas en las condiciones de partida.',
  ],
  '1-7': [
    false,
    'En el ejemplo de Bohr que recupera Morin, la única salida lógica consiste en descartar una de las dos descripciones complementarias.',
  ],
  '1-8': [
    false,
    'La formulación de Pascal recuperada por Morin otorga prioridad exclusiva al estudio del conjunto y vuelve prescindible el análisis de las partes.',
  ],
  '1-9': [
    true,
    'Desde el principio hologramático, las normas compartidas que alguien incorpora permiten reconocer a la sociedad en el individuo.',
  ],
  '1-10': [
    true,
    'El paradigma de la simplicidad puede guiar una investigación aun cuando el investigador no advierta que lo está siguiendo.',
  ],
  '1-11': [
    true,
    'Separar la memoria de las prácticas culturales hasta impedir que se estudien sus vínculos ilustra una operación disyuntiva.',
  ],
  '1-12': [
    true,
    'Explicar una conversación solo por la suma de sonidos de cada participante ejemplifica la reducción criticada por Morin.',
  ],
  '1-13': [
    true,
    'Dos grupos con los mismos integrantes pueden funcionar de manera diferente si cambia la organización de sus relaciones.',
  ],
  '1-14': [
    true,
    'Una propiedad que surge de la coordinación del conjunto puede faltar en cada parte considerada de manera aislada.',
  ],
  '1-15': [
    true,
    'Una organización puede limitar acciones que sus componentes sí podrían realizar fuera de ella.',
  ],
  '1-16': [
    false,
    'En la máquina trivial de Morin, una perturbación permite inventar nuevas reglas de funcionamiento.',
  ],
  '1-17': [
    true,
    'El contraste de Morin entre tipos de máquinas permite pensar cómo un organismo mantiene su organización mientras renueva componentes.',
  ],
  '1-18': [
    false,
    'Para Morin, el grado máximo de autonomía de un organismo coincide con la independencia completa de su ambiente.',
  ],
  '1-19': [
    true,
    'En la dialógica de Morin, orden y desorden pueden oponerse y a la vez intervenir en la formación de organizaciones.',
  ],
  '1-20': [
    true,
    'Una secuencia mecánica definida de antemano puede resultar eficaz si se mantienen las condiciones de ejecución previstas.',
  ],
  '1-21': [
    false,
    'En una estrategia, cambiar los pasos previstos a la luz de información nueva implica abandonar la estrategia por definición.',
  ],
  '1-22': [
    true,
    'La reconstrucción de representaciones introduce transformaciones entre lo percibido y lo conocido.',
  ],
  '1-23': [
    true,
    'La participación activa de quien conoce es compatible con reconocer condiciones impuestas por el mundo.',
  ],
  '1-24': [
    false,
    'Construir un meta-punto de vista permite al observador situarse en una posición definitiva y libre de sesgos.',
  ],
  '1-25': [
    false,
    'La autocrítica del observador consiste en comprobar las limitaciones de teorías rivales sin examinar sus propios supuestos.',
  ],

  '2-1': [
    true,
    'Una cultura de aprendizaje reproductivo puede valorar una respuesta por su fidelidad a lo enseñado, aunque el estudiante no pueda usarla en otro contexto.',
  ],
  '2-2': [
    true,
    'Revisar las razones de una creencia propia forma parte de la cultura de la comprensión que describe Chamorro.',
  ],
  '2-3': [
    true,
    'La expresión «autismo conceptual» se usa en el apunte para cuestionar el aislamiento teórico en el estudio del aprendizaje.',
  ],
  '2-4': [
    false,
    'La contradicción esencial de Fromm, según el apunte, surge porque la persona deja de formar parte de la naturaleza al acceder a la cultura.',
  ],
  '2-5': [
    true,
    'En la lectura de Fromm que recoge Chamorro, la libertad abre preguntas éticas por la responsabilidad ante otras personas.',
  ],
  '2-6': [
    false,
    'Chamorro interpreta la complejidad del aprendizaje como una razón para abandonar toda explicación de los procesos asociativos.',
  ],
  '2-7': [
    true,
    'Reconocer que dos teorías aportan explicaciones complementarias permite conservar las diferencias entre sus alcances.',
  ],
  '2-8': [
    false,
    'La coincidencia constructivista que señala Chamorro consiste en que los saberes previos no participan en la interpretación de un dato nuevo.',
  ],
  '2-9': [
    false,
    'Según el tercer eje de Chamorro, organizar una lista más extensa de datos separados ya garantiza su integración.',
  ],
  '2-10': [
    true,
    'Relacionar el aprendizaje escolar con prácticas familiares y condiciones institucionales puede ser una forma de religar saberes.',
  ],
  '2-11': [
    false,
    'Problematizar una afirmación consiste en buscar ejemplos favorables sin revisar las preguntas o supuestos que la sostienen.',
  ],
  '2-12': [
    true,
    'Evaluar si el método que funcionó para un examen oral sirve también para analizar casos es parte de aprender a aprender.',
  ],
  '2-13': [
    true,
    'El contexto social puede influir tanto en qué se aprende como en el sentido que se atribuye a lo aprendido.',
  ],
  '2-14': [
    false,
    'La respuesta que recomienda Chamorro a los cambios acelerados consiste en adherir a una certeza firme aunque falte respaldo.',
  ],

  '3-1': [
    false,
    'La agenda griega de Pozo ya da por resuelto que toda forma de conocimiento proviene de la experiencia sensorial.',
  ],
  '3-2': [
    true,
    'En la versión racionalista de la agenda griega, reflexionar puede hacer consciente un saber que se consideraba previo.',
  ],
  '3-3': [
    false,
    'En la lectura que propone Pozo, la caverna ilustra que acumular impresiones sensibles equivale a conocer las Ideas.',
  ],
  '3-4': [
    true,
    'La objeción de Fodor alcanza a una explicación que, para formular una hipótesis sobre un concepto primitivo, ya presupone su contenido.',
  ],
  '3-5': [
    false,
    'En el empirismo de la clasificación de Pozo, la función de la experiencia consiste en despertar Ideas innatas ya completas.',
  ],
  '3-6': [
    true,
    'La tablilla de cera funciona en el apunte como imagen de la importancia de la experiencia en la tradición empirista.',
  ],
  '3-7': [
    false,
    'Desde la perspectiva constructivista de Pozo, dos personas con esquemas previos diferentes necesariamente interpretan igual un mismo dato.',
  ],
  '3-8': [
    true,
    'Pozo reúne a Kant y Piaget en una tradición que reconoce la actividad de quien conoce, aunque investiguen problemas distintos.',
  ],
  '3-9': [
    false,
    'La metáfora del mapa de Borges indica que una representación gana utilidad a medida que reproduce cada detalle del territorio sin seleccionar.',
  ],
  '3-10': [
    false,
    'Cuando dos canciones se asocian por compartir una melodía, la relación señalada es de contigüidad.',
  ],
  '3-11': [
    false,
    'Recordar el calor al pensar en el frío, precisamente porque se oponen, ejemplifica la asociación por similitud.',
  ],
  '3-12': [
    false,
    'La asociación por contraste se define por la cercanía temporal con que aparecen dos acontecimientos.',
  ],
  '3-13': [
    true,
    'El asociacionismo busca explicar aprendizajes complejos mediante vínculos entre elementos más simples de la experiencia.',
  ],
  '3-14': [
    false,
    'En la reconstrucción de Pozo, el conductismo clásico explica el aprendizaje por la reorganización cualitativa de esquemas internos.',
  ],
  '3-15': [
    false,
    'Para la teoría de la copia, quien aprende construye un modelo que selecciona y transforma activamente la estructura del ambiente.',
  ],
  '3-16': [
    false,
    'El principio de correspondencia afirma que una misma ley de aprendizaje se aplica a tareas y especies diferentes.',
  ],
  '3-17': [
    false,
    'El principio de equipotencialidad se refiere a la semejanza estructural entre la representación mental y el mundo.',
  ],
  '3-18': [
    true,
    'Reconocer una nueva raza de perros con la categoría de perro que ya usábamos puede ilustrar la asimilación.',
  ],
  '3-19': [
    true,
    'En una construcción dinámica se modifica la manera de organizar los datos que antes resultaban difíciles de integrar.',
  ],
  '3-20': [
    false,
    'Para la integración jerárquica de Pozo, acumular suficientes asociaciones produce automáticamente una reestructuración.',
  ],
  '3-21': [
    false,
    'La función distintiva de los procesos asociativos en Pozo es producir cambios irreversibles en la estructura de los esquemas.',
  ],
  '3-22': [
    true,
    'Una reestructuración puede cambiar el sentido de información que quien aprende ya conocía.',
  ],
  '3-23': [
    false,
    'Recordar veinte términos en lugar de diez, mediante el mismo procedimiento, demuestra por sí mismo una reorganización conceptual.',
  ],
  '3-24': [
    true,
    'Dos alumnos con la misma cantidad de aciertos pueden diferir en si modificaron cualitativamente su forma de resolver la tarea.',
  ],

  '4-1': [
    false,
    'Tomar 1956 como hito de la revolución cognitiva supone que el estudio de la mente comenzó en ese año.',
  ],
  '4-2': [
    true,
    'Un modelo de procesamiento de información puede estudiar las transformaciones que ocurren entre el ingreso de datos y una respuesta.',
  ],
  '4-3': [
    true,
    'En el problema estudiado por Miller, reagrupar información modifica qué cuenta como unidad al evaluar el recuerdo inmediato.',
  ],
  '4-4': [
    true,
    'El aporte de Chomsky al giro cognitivo incluye preguntarse por reglas capaces de generar estructuras lingüísticas.',
  ],
  '4-5': [
    false,
    'El aporte de Newell y Simon que destaca el apunte fue medir la capacidad de la memoria inmediata con listas de elementos.',
  ],
  '4-6': [
    false,
    'El trabajo de Bruner, Goodnow y Austin sobre el pensamiento se centró en programar una máquina para demostrar teoremas.',
  ],
  '4-7': [
    true,
    'La metáfora computacional permite formular hipótesis sobre la mente a partir de operaciones que realizan las computadoras.',
  ],
  '4-8': [
    true,
    'La expresión «informívoro» pone el acento en la actividad de captar y transformar información.',
  ],
  '4-9': [
    true,
    'La versión fuerte de la metáfora computacional sostiene una equivalencia funcional estricta entre mente y computadora.',
  ],
  '4-10': [
    false,
    'Quien emplea términos informáticos como analogía sin precisar sus límites ya se compromete con la equivalencia funcional estricta.',
  ],
  '4-11': [
    true,
    'La descomposición recursiva permite aplicar el mismo análisis a un subproceso que todavía se considera complejo.',
  ],
  '4-12': [
    false,
    'El supuesto serial y aditivo del modelo clásico requiere que los subprocesos se ejecuten simultáneamente.',
  ],
  '4-13': [
    false,
    'La cronometría mental del modelo clásico deduce el contenido semántico de una señal a partir del tiempo de respuesta.',
  ],
  '4-14': [
    true,
    'Un sistema que permuta símbolos siguiendo reglas sobre su forma opera en el plano sintáctico.',
  ],
  '4-15': [
    true,
    'Preguntar a qué se refiere una representación lleva el análisis al plano semántico.',
  ],
  '4-16': [
    true,
    'Pozo sostiene que introducir representaciones internas es compatible con conservar supuestos asociacionistas.',
  ],
  '4-17': [
    false,
    'El esquema conductista clásico de estímulo y respuesta exige postular depósitos internos para codificar y recuperar símbolos.',
  ],
  '4-18': [
    true,
    'Al pasar al modelo de entrada y salida se pueden investigar operaciones intermedias que no aparecen en el esquema directo de estímulo y respuesta.',
  ],
  '4-19': [
    true,
    'En el modelo computacional, un almacén de memoria puede cumplir una función mediacional entre la entrada y la respuesta.',
  ],
  '4-20': [
    false,
    'La paradoja del significado se resuelve con llamar «representaciones» a los símbolos que transforma un procedimiento formal.',
  ],
  '4-21': [
    true,
    'La habitación china de Searle es un experimento mental que invita a preguntar si responder de acuerdo con reglas implica entender.',
  ],
  '4-22': [
    false,
    'La tesis del innatismo semántico que analiza Pozo explica los contenidos primitivos como productos de reglas puramente sintácticas.',
  ],
  '4-23': [
    true,
    'Fodor distingue sistemas de entrada relativamente encapsulados de procesos centrales más flexibles.',
  ],
  '4-24': [
    false,
    'El cuadro de Pozo ubica en el mecanicismo a un sujeto cuya actividad reorganiza cualitativamente sus esquemas.',
  ],
  '4-25': [
    false,
    'El organicismo del cuadro comparativo entiende el cambio como una suma de asociaciones impuestas desde el ambiente.',
  ],
  '4-26': [
    true,
    'Un enfoque elementista intenta explicar lo complejo a partir de unidades mínimas y sus combinaciones.',
  ],
  '4-27': [
    true,
    'Una explicación holista puede objetar que la descripción aislada de los componentes resulta insuficiente para comprender el conjunto.',
  ],
  '4-28': [
    true,
    'En el cuadro de Pozo, la idea de sujeto reproductivo se vincula con la conservación de regularidades del ambiente.',
  ],
  '4-29': [
    false,
    'Se llama productivo al sujeto que aumenta la cantidad de respuestas repetidas sin transformar su modo de organización.',
  ],

  '5-1': [
    false,
    'La controversia entre introspeccionistas y posiciones objetivas en la URSS de los años veinte partía de un acuerdo sobre el objeto de la psicología.',
  ],
  '5-2': [
    false,
    'Chelpanov defendía la observación objetiva de los reflejos como sustituto del examen de la experiencia consciente.',
  ],
  '5-3': [
    true,
    'En el agrupamiento del apunte, el materialismo mecanicista busca reconstruir lo complejo a partir de respuestas físicas elementales.',
  ],
  '5-4': [
    false,
    'En la reflexología de Bechterev, el relato introspectivo es el dato indispensable para estudiar una respuesta motora.',
  ],
  '5-5': [
    true,
    'En el ejemplo de Pavlov, una señal que anticipa la comida puede adquirir la capacidad de provocar salivación.',
  ],
  '5-6': [
    false,
    'Según la precisión de Colombo, la reactología de Kornilov descartaba el origen social de las reacciones humanas.',
  ],
  '5-7': [
    false,
    'La escuela histórico-cultural sitúa el origen de la regulación voluntaria en reflejos que maduran con independencia de los demás.',
  ],
  '5-8': [
    false,
    'Explicar el pensamiento como una suma de conexiones reflejas basta para adoptar la perspectiva materialista dialéctica de Vygotsky.',
  ],
  '5-9': [
    false,
    'Usar un signo aprendido para ordenar una tarea cuenta como respuesta inmediata y directa al estímulo.',
  ],
  '5-10': [
    false,
    'En el esquema de Colombo, la categoría de instrumentos culturales comprende herramientas físicas y excluye los recursos semióticos.',
  ],
  '5-11': [
    true,
    'Cuando una persona usa una tijera para transformar una hoja de papel, predomina la función de herramienta.',
  ],
  '5-12': [
    true,
    'Una marca en el cuaderno puede funcionar como signo si ayuda a la persona a dirigir su atención.',
  ],
  '5-13': [
    false,
    'En la doble formación, la regulación individual ya está constituida cuando aparece por primera vez en la interacción social.',
  ],
  '5-14': [
    false,
    'El plano interpsicológico designa la fase en que alguien reconstruyó la operación y ya puede regularla en forma individual.',
  ],
  '5-15': [
    true,
    'Una operación del plano intrapsicológico puede conservar su origen social aunque ahora la persona la realice por sí misma.',
  ],
  '5-16': [
    true,
    'La interiorización transforma la organización de una actividad que antes se realizaba con otras personas.',
  ],
  '5-17': [
    false,
    'En el esquema de tres planos del apunte, la regulación externa se distingue por las indicaciones deliberadas y ajustadas de un adulto.',
  ],
  '5-18': [
    true,
    'La regulación intersubjetiva puede observarse cuando un adulto orienta una actividad y va ajustando las ayudas a la respuesta del niño.',
  ],
  '5-19': [
    false,
    'Para clasificar una acción como regulación intrasubjetiva alcanza con que ocurra sin un adulto presente, aunque la desencadene automáticamente un estímulo.',
  ],
  '5-20': [
    true,
    'En el relato del desarrollo del señalamiento, la primera extensión de la mano está orientada a agarrar el objeto.',
  ],
  '5-21': [
    true,
    'La interpretación del adulto contribuye a que el intento de alcanzar un objeto adquiera significado comunicativo.',
  ],

  '6-1': [
    true,
    'Un logro aceptado por una comunidad científica puede orientar qué problemas se consideran legítimos.',
  ],
  '6-2': [
    true,
    'La formación compartida interviene en los criterios con que una comunidad científica evalúa las soluciones.',
  ],
  '6-3': [
    true,
    'La matriz disciplinar incluye compromisos de distinto tipo, entre ellos modelos y valores compartidos.',
  ],
  '6-4': [
    false,
    'Se llama ejemplar científico al problema que aún se resiste a las reglas del paradigma y espera una solución.',
  ],
  '6-5': [
    false,
    'La tarea característica de la ciencia normal es poner en cuestión los supuestos centrales del paradigma en cada investigación.',
  ],
  '6-6': [
    true,
    'En la ciencia normal, la expectativa de que el marco vigente permita alcanzar una solución es parte de lo que caracteriza a un enigma.',
  ],
  '6-7': [
    false,
    'La invisibilidad del paradigma significa que las prácticas de una comunidad carecen de criterios compartidos que las orienten.',
  ],
  '6-8': [
    false,
    'En la reconstrucción de Kuhn, identificar una anomalía implica que la comunidad ya perdió la confianza en el paradigma.',
  ],
  '6-9': [
    false,
    'Una crisis científica termina necesariamente con el abandono del marco que entró en crisis.',
  ],
  '6-10': [
    false,
    'La aparición de un paradigma alternativo equivale a su adopción inmediata por parte de la comunidad.',
  ],
  '6-11': [
    false,
    'Resolver un nuevo enigma manteniendo los compromisos centrales del marco vigente constituye una revolución científica en sentido kuhniano.',
  ],
  '6-12': [
    false,
    'La conversión que describe Klimovsky exige que todos los científicos adhieran al nuevo paradigma en el mismo momento.',
  ],
  '6-13': [
    true,
    'La inconmensurabilidad plantea dificultades de comparación cuando el cambio de paradigma modifica el significado de términos centrales.',
  ],
  '6-14': [
    false,
    'En la distinción de Klimovsky, la interpretación débil sostiene la inconmensurabilidad absoluta entre paradigmas.',
  ],
  '6-15': [
    false,
    'La lectura fuerte de Kuhn en Klimovsky se limita a reconstruir fases históricas sin discutir la racionalidad de la elección de paradigmas.',
  ],

  '7-1': [
    false,
    'El método genético de Vygotsky consiste en explicar los procesos psicológicos por su transmisión hereditaria.',
  ],
  '7-2': [
    true,
    'Un salto cualitativo puede cambiar cómo se realiza una tarea aunque se mantenga el número de aciertos.',
  ],
  '7-3': [
    true,
    'Cuando se transforma la organización de una función, puede ser necesario revisar los principios con los que se explicaba su desarrollo.',
  ],
  '7-4': [
    false,
    'Los cuatro dominios genéticos son cuatro etapas sucesivas que atraviesa cada persona durante su infancia.',
  ],
  '7-5': [
    false,
    'Reconstruir la historia de la escritura en una sociedad, sin estudiar la evolución de la especie, es un ejemplo de análisis filogenético.',
  ],
  '7-6': [
    true,
    'Comparar cómo se transmiten los conocimientos antes y después de la incorporación de la escritura puede ser una pregunta de historia sociocultural.',
  ],
  '7-7': [
    false,
    'Descontextualizar un instrumento de mediación significa eliminar el origen cultural de sus significados.',
  ],
  '7-8': [
    true,
    'La ontogénesis permite analizar la interacción entre los procesos de maduración y la apropiación de signos durante la vida individual.',
  ],
  '7-9': [
    false,
    'Una investigación microgenética tiene que abarcar la vida completa de la persona cuya actividad se estudia.',
  ],
  '7-10': [
    true,
    'La línea natural del desarrollo permite considerar el papel de la maduración biológica en la trayectoria de una persona.',
  ],
  '7-11': [
    true,
    'La apropiación del sistema de numeración de una comunidad es parte de la línea cultural del desarrollo.',
  ],
  '7-12': [
    true,
    'Orientar la atención de forma inmediata hacia un ruido inesperado puede ilustrar el funcionamiento elemental.',
  ],
  '7-13': [
    true,
    'La regulación voluntaria a través de signos aprendidos en interacción es un rasgo de las funciones psicológicas superiores.',
  ],
  '7-14': [
    true,
    'Según la clasificación del apunte, aprender a hablar en intercambios cotidianos puede ilustrar una función superior rudimentaria.',
  ],
  '7-15': [
    true,
    'En la clasificación utilizada en el resumen, la enseñanza sistemática de la escritura ejemplifica la formación de una función superior avanzada.',
  ],
  '7-16': [
    false,
    'Conocer únicamente el desempeño independiente permite determinar la amplitud de la zona de desarrollo próximo.',
  ],
  '7-17': [
    false,
    'Si un estudiante resuelve un tipo de problema solo cuando recibe pistas, ese logro ya acredita su nivel de desarrollo real para esa tarea.',
  ],
  '7-18': [
    false,
    'El nivel de desarrollo potencial se puede inferir de una tarea resuelta enteramente por el adulto mientras el estudiante observa.',
  ],
  '7-19': [
    true,
    'Una operación que hoy se logra con colaboración puede dar indicios de funciones en maduración.',
  ],
  '7-20': [
    false,
    'Para reconocer mediación social alcanza con que dos personas estén físicamente juntas, aunque no intervengan en la actividad de la otra.',
  ],
  '7-21': [
    true,
    'En la perspectiva vygotskiana, la enseñanza puede adelantarse al desempeño autónomo si trabaja con funciones en formación.',
  ],

  '8-1': [
    false,
    'La crítica al reduccionismo compartida por Morin y Pozo obliga a excluir el análisis de los componentes de cualquier sistema complejo.',
  ],
  '8-2': [
    true,
    'Que una organización del estudio genere nuevas posibilidades y a la vez restrinja las acciones individuales ilustra la doble relación que propone Morin.',
  ],
  '8-3': [
    true,
    'Según la lectura de Chamorro, reconocer que la acumulación sostiene la reestructuración es compatible con distinguir cómo funciona cada proceso.',
  ],
  '8-4': [
    true,
    'La posibilidad de estabilizar regularidades y la de reorganizar esquemas ante novedades pueden coexistir en el sistema de aprendizaje que describe Pozo.',
  ],
  '8-5': [
    true,
    'Pozo reúne al conductismo y al procesamiento clásico de información en la familia mecanicista aun cuando difieran sobre el papel de las representaciones.',
  ],
  '8-6': [
    true,
    'La ubicación de la Gestalt, Piaget y Vygotsky en una familia organicista admite diferencias en sus explicaciones concretas del cambio.',
  ],
  '8-7': [
    false,
    'La reconstrucción de significados mediante signos compartidos que estudia Vygotsky ejemplifica el sujeto reproductivo del cuadro de Pozo.',
  ],
  '8-8': [
    false,
    'Desde la comparación entre Pozo y Wertsch, un aumento de puntaje basta para concluir que hubo un cambio cualitativo en la organización de la tarea.',
  ],
  '8-9': [
    true,
    'Colombo y Wertsch permiten estudiar la tesis de Vygotsky sobre el origen interpsicológico de funciones que después se reconstruyen en la persona.',
  ],
  '8-10': [
    true,
    'Al comparar el principio hologramático y la interiorización conviene distinguir la presencia de la cultura en el individuo del proceso por el que una actividad compartida se reconstruye.',
  ],
  '8-11': [
    false,
    'Chamorro y Pozo coinciden en que la cultura del aprendizaje permanece ajena a los cambios en las formas de circulación de la información.',
  ],
  '8-12': [
    false,
    'En las lecturas de Vygotsky de Colombo y Wertsch, la transformación de funciones elementales en superiores se explica por maduración biológica sin participación de signos.',
  ],
  '8-13': [
    false,
    'Para la reconstrucción de Klimovsky, una dificultad persistente basta por sí sola para establecer que la comunidad cambió de paradigma.',
  ],
  '8-14': [
    true,
    'Poner en diálogo a Morin y Kuhn permite preguntar qué supuestos se revisan al dejar de privilegiar la separación y reducción de fenómenos.',
  ],
  '8-15': [
    false,
    'Ubicar en 1956 el giro cognitivo alcanza para demostrar que se produjo una revolución completa en el sentido de Kuhn.',
  ],
  '8-16': [
    false,
    'En el análisis de Pozo, reemplazar el vocabulario de estímulos y respuestas por el de entradas y salidas garantiza la superación del asociacionismo.',
  ],
}
