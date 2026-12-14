import type { OralRubric } from './oralRubric'

// Los patrones se aplican a fragmentos normalizados del relato oral.
// Cada alternativa busca una relación entre ideas o una acción situada.
export const oralFirst: Record<string, OralRubric> = {
  '1-1': {
    criteria: [
      {
        idea: 'Nombrar la complejidad deja abierta la explicación.',
        match: [
          /(?:complej\w{0,14}|nombrarl\w{0,14}|decirlo|esa palabra).{0,42}(?:dificultad|abre|punto de partida|no (?:basta|alcanza|explica|resuelve)|problema|por explicar|hay que explicar)/,
          /(?:no (?:alcanza|basta|explica)|es (?:solo )?el inicio|punto de partida|no es (?:una |la )?(?:explicacion|respuesta)).{0,45}(?:complej|nombr|decir|explic|investig|entend)/,
          /(?:queda|falta|hay que|debemos).{0,26}(?:explicar|averiguar|investigar|entender|indagar).{0,48}(?:ocurre|sucede|interact|relaci|conect|causas|funciona|factores)/,
        ],
        tip: 'Decí qué pregunta sigue pendiente cuando llamás complejo a un fenómeno.',
      },
      {
        idea: 'El análisis reconstruye cómo se influyen varios factores.',
        match: [
          /(?:como|que|cuales).{0,24}(?:se relacionan|interactuan|se influyen|se conectan|se combinan|se afectan|se entrelazan)/,
          /(?:reconstru|estudi|busc|analiz|explic|investig|entend|identific|observ|mir)\w{0,14}.{0,36}(?:interaccion|retroaccion|relacion|vinculo|conexion|influenc|entre si)/,
          /(?:factores|elementos|partes|causas|variables).{0,33}(?:influyen|interactuan|relacionan|afectan|conectan|retroalimentan)/,
          /(?:efecto|consecuencia|resultado)\w{0,14}.{0,32}(?:vuelve|actua|incide|modifica|afecta).{0,24}(?:causa|origen|proceso)/,
        ],
        tip: 'Elegí dos factores y contá cómo un cambio en uno repercute en el otro.',
      },
      {
        idea: 'Un caso concreto muestra la interacción.',
        match: [
          /(?:por ejemplo|imagina\w{0,14}|pensemos|supongamos|como cuando|un caso).{0,80}(?:baja|sube|aumenta|reduce|dificulta|provoca|genera|afecta|influye|cambia|depende|menos|mas|porque|hace que|lleva a|empeora|mejora|impacta)/,
          /(?:sueno|dorm\w{0,14}|notas|estudi\w{0,14}|alumn\w{0,14}|clase|docente|ansiedad|miedo|estres|trafico|transito|contaminacion|examen|rendimiento|familia|trabajo|escuela).{0,58}(?:influye|afecta|provoca|genera|hace que|depende|aumenta|empeora|reduce|dificulta|porque|menos|mas|al acelerar|impacta|rindo|desaprueb)/,
          /(?:si |cuando |al ).{3,45}(?:menos|mas|aumenta|baja|disminuye|a mayor).{2,48}(?:menos|mas|aumenta|baja|disminuye|peor|mejor|falta)/,
        ],
        tip: 'Mostrá con una escena cotidiana qué ocurre cuando varía uno de esos factores.',
      },
    ],
    conflicts: [
      /(?:declarar|decir|nombrar).{0,42}complej\w{0,14}.{0,22}(?:ya explica|es suficiente|basta para explicar|resuelve el problema)/,
      /(?:la complejidad|ser complejo) (?:lo explica todo|es la causa unica|impide toda explicacion)/,
    ],
  },
  '1-9': {
    criteria: [
      {
        idea: 'La parte integra una organización mayor.',
        match: [
          /(?:parte|componente|individuo|persona|celula|miembro)\w{0,14}.{0,50}(?:todo|conjunto|sociedad|organismo|sistema|grupo|comunidad)/,
          /(?:todo|organismo|sociedad|conjunto|sistema)\w{0,14}.{0,48}(?:compuesto|formado|integra|contiene|incluye|abarca|reune|organiza).{0,24}(?:parte|celula|persona|miembro|individuo)/,
          /(?:pertenece|forma parte|integra|es parte|es miembro).{0,26}(?:organizacion|cultura|grupo|equipo|conjunto|sociedad|familia)/,
        ],
        tip: 'Nombrá el conjunto y ubicá dentro de él un componente.',
      },
      {
        idea: 'En el componente se reconocen rasgos del conjunto.',
        match: [
          /(?:parte|componente|persona|miembro|celula|individuo|cada uno)\w{0,14}.{0,28}(?:llev|contien|expres|inscri|reflej|port|guard|conserv|muestr|tiene|reproduc|represent|alberg|incluy).{0,38}(?:rasgos|informacion|huellas|caracteristicas|marcas|cultura|lengua|adn|genoma|todo|conjunto|sociedad)/,
          /(?:todo|conjunto|sociedad|sistema|cultura).{0,32}(?:presente|refleja|inscri|expresa|manifiesta|esta en|aparece en|vive en|se ve en).{0,23}(?:parte|individuo|persona|componente|miembro)/,
          /(?:informacion|rasgos|huellas|caracteristicas).{0,24}(?:del todo|del conjunto|del sistema|del organismo).{0,35}(?:parte|celula|individuo)/,
          /(?:presencia|inscripcion|huellas) del todo en la parte/,
        ],
        tip: 'Mostrá qué información del conjunto podés encontrar en esa parte, como el lenguaje compartido en una persona.',
      },
      {
        idea: 'Representar rasgos del todo es distinto de ser idéntico a él.',
        match: [
          /(?:no |sin |ni )(?:es |son |ser |sean |sea |equivale\w{0,14} |significa\w{0,14} |reproduc\w{0,14} |contien\w{0,14} |es decir |confundir |copi\w{0,14} |reemplaz\w{0,14} |se confund\w{0,14} ).{0,42}(?:mismo|identic|totalidad|literal|equival|todo|entero|complet|conjunto|ambos niveles|integramente|exact|organismo|sociedad|igual)/,
          /(?:no |sin |ni ).{0,18}(?:es igual|son iguales|equivalen|se identifican|son identic|ser lo mismo|confundir|igualarl)/,
          /(?:distint\w{0,14}|diferentes) (?:niveles|funciones|escalas)|(?:funciones|niveles) (?:distint\w{0,14}|diferentes)/,
        ],
        tip: 'Señalá una función del conjunto que la parte aislada no puede realizar.',
      },
    ],
    conflicts: [
      /(?:la parte|cada parte) (?:es|equivale|reproduce) (?:literalmente |exactamente )(?:al |el |todo )/,
      /(?:la parte y el todo|el todo y la parte) son (?:identicos|lo mismo|exactamente iguales)/,
      /(?:cada persona|cada parte|la parte) reproduce integramente y sin variaciones/,
    ],
  },
  '1-21': {
    criteria: [
      {
        idea: 'El programa organiza acciones que sirven en condiciones previsibles.',
        match: [
          /(?:conserv|manten|manteng|mante|segu|sig|us|sostendr|respet|continu)\w{0,14}.{0,26}(?:programa|plan|rutina|repaso|cronograma|lo que (?:ya )?funciona|pasos|metodo)/,
          /(?:programa|plan|rutina).{0,38}(?:fijo|previsib|estable|previsto|funciona|predefini|pasos|anticip|predeterm|se conserva|no cambia|se mantiene)/,
          /(?:sin cambios|todo sigue igual|estable\w{0,14}|previsibl\w{0,14}|condiciones conocidas).{0,38}(?:programa|plan|rutina)/,
        ],
        tip: 'Identificá qué parte de tu plan todavía sirve y bajo qué condiciones la mantendrías.',
      },
      {
        idea: 'La estrategia ajusta los medios al recibir información nueva.',
        match: [
          /(?:estrategia|plan|modo de estudiar|metodo).{0,44}(?:modifica|ajust|adapt|revis|reorganiz|cambi|flexib).{0,38}(?:informacion|objetivo|imprevist|entorno|cambio|situacion|condicion|formato|obstaculo|resultado|segun|ante|si )/,
          /(?:si |cuando |ante |segun |con ).{0,42}(?:cambi|imprevist|nuevo|nueva|informacion|dificultad|novedad|incertidumbre|resultado|obstaculo|error)\w{0,14}.{0,55}(?:adapt|modific|revis|ajust|cambi|reorganiz|replante|redisen|estrategia)/,
          /(?:adapt|modific|revis|ajust|cambi|reorganiz|redisen)\w{0,14}.{0,43}(?:segun|en funcion|si recibo|con la informacion|sin perder|sin cambiar|manteniendo).{0,35}(?:objetivo|datos|informacion|resultado|cambio|formato|meta|finalidad)/,
        ],
        tip: 'Explicá cómo usarías una novedad o un error para cambiar el camino y sostener tu objetivo.',
      },
      {
        idea: 'La decisión se aplica al nuevo formato de examen.',
        match: [
          /(?:oral|escrito|parcial|examen|multiple choice|desarrollo|evaluacion|formato).{0,84}(?:ensay|repas|practic|simul|prepar|entren|explic|argument|redact|estudiaria|resolver|resolv)/,
          /(?:practic|entren|ensay|repas|simul|prepar|explic|grabar|estudi)\w{0,14}.{0,50}(?:oral|en voz alta|escrit|argumento|pregunta|desarroll|ejercicio|exponer|explicar|ejemplo|defender|opcion multiple)/,
        ],
        tip: 'Si ahora te toman oral, contá qué actividad concreta cambiarías en el próximo repaso.',
      },
    ],
    conflicts: [
      /(?:una |la )?estrategia.{0,30}(?:exige|impone|requiere).{0,65}(?:inalterable|fijar todos los pasos|sin cambios|invariable)/,
      /la estrategia (?:es|consiste en) (?:un plan fijo|seguir siempre el mismo programa|una secuencia invariable)/,
    ],
  },
  '2-4': {
    criteria: [
      {
        idea: 'El ser humano pertenece a la naturaleza.',
        match: [
          /(?:pertenec|parte de|ser\w{0,14} de|surg|proven|venimos|integr)\w{0,14}.{0,22}(?:naturaleza|mundo natural|orden natural)/,
          /(?:somos|ser humano|persona|hombre|humano\w{0,14}).{0,32}(?:seres naturales|ser natural|biologic|animales|instint|origen natural|condicion natural)/,
        ],
        tip: 'Ubicá al ser humano como parte de la naturaleza y mencioná un condicionamiento biológico.',
      },
      {
        idea: 'La existencia queda abierta a decisiones propias.',
        match: [
          /(?:eleg|decid|orient|constru|determin|dirig|defin|preguntar)\w{0,14}.{0,42}(?:existencia|vivir|vida|orientar|actuar|camino|destino|que hacer|conducta|respuesta|como ser)/,
          /(?:naturaleza|instint\w{0,14}|biologia|miedo|natural).{0,38}no (?:nos |lo |la )?(?:determina|define|resuelve|dicta|decide|fija|basta)/,
          /(?:podemos|puede|debe\w{0,14}|tenemos que|hay que|capacidad de|obliga\w{0,14} a|libres de).{0,22}(?:elegir|decidir|tomar distancia|cuestionar|reflexionar)/,
        ],
        tip: 'Explicá qué posibilidad se abre al tomar distancia de los impulsos y decidir cómo actuar.',
      },
      {
        idea: 'La libertad permite elegir entre alternativas y asumir consecuencias.',
        match: [
          /(?:libertad|ser libre|somos libres|eso nos hace libres|nos da libertad).{0,52}(?:responsab|consecuenc|opcion|posibilid|eleccion|elegir|decidir|alternativ|angustia|incertidumbre)/,
          /(?:apertura|alternativa|elegir|decidir|eleccion|opciones|distintas respuestas|autonomia|escoger).{0,48}(?:libertad|libre\w{0,14}|responsab|consecuenc|angustia)/,
          /(?:responsab|asumir|hacernos cargo)\w{0,14}.{0,56}(?:consecuenc|eleccion|decision|accion|elegir|elegimos|elij|actos)/,
        ],
        tip: 'Mostrá qué responsabilidad aparece al poder elegir entre respuestas diferentes.',
      },
    ],
    conflicts: [
      /(?:humano|hombre|persona|humanidad) (?:carece por completo de pertenencia|no pertenece|es (?:totalmente |completamente )?ajen\w{0,14}) a la naturaleza/,
      /(?:instintos|naturaleza|biologia) (?:determina\w{0,14}|dicta\w{0,14}) (?:por completo|totalmente|toda la conducta|todas nuestras decisiones)/,
    ],
  },
  '2-10': {
    criteria: [
      {
        idea: 'Religar reconstruye relaciones entre saberes estudiados por separado.',
        match: [
          /(?:reconstru|recuper|restablec|retom|rehac|crea|establec|teje)\w{0,14}.{0,18}(?:vincul|relaci|conexion|lazo|puente)\w{0,14}.{0,40}(?:entre|dimensiones|saberes|disciplinas|conocimientos|partes)/,
          /(?:unir|vincular|relacionar|conectar|integrar|articular|reunir|juntar)\w{0,14}.{0,46}(?:separad|aislad|fragment|distint|diferent|saberes|conocimientos|disciplinas|dimensiones|perspectivas|teorias|autores)/,
          /(?:separad\w{0,14}|aislad\w{0,14}|fragmentad\w{0,14}).{0,44}(?:conect|vincul|articul|integr|relacion|unirl)/,
        ],
        tip: 'Indicá qué ideas habían quedado separadas y qué relación querés reconstruir.',
      },
      {
        idea: 'La conexión ayuda a explicar y conserva las diferencias.',
        match: [
          /(?:sin |no |mas que ).{0,32}(?:mezclar|confundir|borrar|perder|yuxtaponer|sumar|amontonar|acumular|juntar|misma explicacion|dicen lo mismo|atribuirles|fusionar|anular|reducir)/,
          /(?:respet|manten|conserv|distingu|reconoc|preserv)\w{0,14}.{0,28}(?:diferenc|distinc|especificidad|particularidad|aporte)/,
          /(?:para |permite\w{0,14} |ayuda\w{0,14} a )(?:entender|comprender|explicar|interpretar|analizar).{0,32}(?:como|un mismo|un fenomeno|mejor|por que|situacion|proceso|caso|problema|conjunto)/,
        ],
        tip: 'Mostrá qué explica el vínculo y qué diferencia entre las perspectivas seguís manteniendo.',
      },
      {
        idea: 'La respuesta conecta contenidos concretos de la materia.',
        match: [
          /(?:pozo|v[yi]go\w{0,14}|kuhn|morin|chamorro|colombo|wertsch|klimov\w{0,14}|piaget).{0,80}(?:repeticion|aprend|cambio|mediacion|desarrollo|cultur|interioriz|paradigma|asimil|conocimiento|construct|complej|interaccion|cognici|sujet|lenguaje|social)/,
          /(?:aprendizaje|mediacion|cultura|desarrollo|retroaccion|repeticion|cambio|paradigma|cognicion).{0,48}(?:con la |con el |y la |desde |segun |y el |de |en ).{0,28}(?:aprendizaje|mediacion|cultura|desarrollo|retroaccion|repeticion|paradigma|cognicion|pozo|morin|v[yi]go\w{0,14}|kuhn)/,
          /(?:compar|vincul|articul|relacion|unir|cruz|conect)\w{0,14}.{0,20}(?:pozo|v[yi]go\w{0,14}|kuhn|morin|chamorro|colombo|piaget).{0,48}(?:pozo|v[yi]go\w{0,14}|kuhn|morin|chamorro|colombo|piaget)/,
        ],
        tip: 'Elegí dos autores de la materia y explicá qué aporta cada uno a una misma escena de aprendizaje.',
      },
    ],
    conflicts: [
      /religar (?:es|consiste en|equivale a) (?:solo |simplemente )?(?:sumar|juntar|acumular|colocar|yuxtaponer)\w{0,14}.{0,65}(?:sin relacion|sin explicar|sin vincular|sin distinguir)/,
      /religar (?:significa|es|consiste en) (?:borrar las diferencias|suponer que todos dicen lo mismo)/,
    ],
  },
  '2-14': {
    criteria: [
      {
        idea: 'La velocidad de los cambios o la dispersión de fuentes dificulta orientarse.',
        match: [
          /(?:cambio|transformacion)\w{0,14}.{0,22}(?:rapid|aceler|constante|vertigin|inestable|permanente)|(?:ritmo|rapidez|velocidad|aceleracion).{0,22}(?:cambio|transformacion|informacion)/,
          /(?:informacion|conocimiento|fuentes|referencias|verdades).{0,28}(?:descentraliz|fragmenta|dispers|inestable|multiplic|contradictori|cambiante|cambia|perdida|relativ|pierden)/,
          /(?:muchas|multiples|exceso de|multiplicidad de|saturacion de|dispersion de|inestabilidad de|falta de|perdida de).{0,21}(?:fuentes|informacion|referentes|referencias|certezas|versiones)/,
          /(?:todo|contexto|realidad|mundo) cambia.{0,15}(?:rapido|constantemente|tiempo|velocidad)|(?:inmediatez|cortoplacismo).{0,40}(?:informacion|fuente|tiempo|cambio|referencia|certeza)/,
        ],
        tip: 'Explicá qué ocurre con las referencias estables cuando cambian rápido los conocimientos o circulan muchas versiones.',
      },
      {
        idea: 'La necesidad de seguridad favorece respuestas apresuradas.',
        match: [
          /(?:necesidad|deseo|busca\w{0,14}|querer|pretender|aferrar\w{0,14}|ansiedad|miedo|incertidumbre|inseguridad|duda|urgencia).{0,65}(?:certeza|seguridad|rapida|facil|respuesta|resolver pronto|aceptar|creer|adoptar|dogmat|absolut|verdad|refugio|cerrar)/,
          /(?:certeza\w{0,14}|respuesta\w{0,14}|seguridad|verdad\w{0,14}).{0,30}(?:rapida|inmediata|facil|absoluta|simplista|cerrada|definitiva|a toda costa)/,
          /(?:inmediatez|apuro|presion|prisa).{0,38}(?:resolver|cerrar|aceptar|respuesta|creer)/,
        ],
        tip: 'Contá por qué el apuro por salir de la duda puede hacer atractiva una respuesta fácil.',
      },
      {
        idea: 'Aceptar certezas sin examen puede llevar al dogmatismo.',
        match: [
          /(?:acept|adopt|creer|tomar|afirm|certeza|respuesta|idea|informacion|verdad|quedar\w{0,14} con)\w{0,14}.{0,42}sin (?:un |la |sus |ningun )?(?:fundament|evidencia|verific|examin|cuestion|revis|analiz|comprob|contrast|pensar|critica|argument|reflexion|dudar)/,
          /(?:caer|conduce|lleva|favorece|riesgo|termina|genera|deriva|produce|puede|promueve|busca\w{0,14}).{0,38}(?:dogma|sectari|fanatis|rigidez|cerrar el debate|dejar de cuestionar|perder el pensamiento critico|desinformacion)/,
          /(?:cierra|impide|anula|limita|frena|bloquea|abandona|evita)\w{0,14}.{0,20}(?:discusion|pensamiento critico|debate|reflexion|investigar|cuestionar|dialogo|duda|alternativas)/,
        ],
        tip: 'Señalá qué riesgo aparece si dejás de contrastar argumentos o revisar la evidencia.',
      },
    ],
    conflicts: [
      /el dogmatismo es (?:la respuesta mas fundada|la mejor solucion|la unica respuesta valida)/,
      /(?:siempre|lo mejor es) (?:aceptar|creer) (?:la primera respuesta|lo mas popular) sin (?:evaluar|revisar|verificar)/,
    ],
  },
  '3-9': {
    criteria: [
      {
        idea: 'Una copia exhaustiva perdería su utilidad como representación.',
        match: [
          /(?:mapa|modelo|representacion|conocer|conocimiento).{0,70}(?:no (?:es|sirve|debe|necesita|puede|consiste|reproduce|copia)|perderia|inutil|reproduccion exacta|copia (?:exacta|fiel|perfecta)|copia de todo|taman\w{0,14} del territorio)/,
          /(?:copia\w{0,14}|reproduc\w{0,14}|igual|identic\w{0,14}|detall\w{0,14}|representa\w{0,14} todo|tamano real).{0,54}(?:inutil|no (?:seria util|serviria|sirve|ayuda|orienta)|pierde|perderia|poco (?:util|practico)|impracticable)/,
          /(?:no (?:hace falta|necesita\w{0,14}|debemos|se trata de|es)|en vez de|sin |no tiene que).{0,18}(?:copiar|reproducir|reflejar|representar todo|incluir todo|mostrar todo|ser identic|una copia)/,
        ],
        tip: 'Imaginá que tu mapa tuviera el tamaño y todos los detalles de la ciudad. ¿Qué dificultad aparecería?',
      },
      {
        idea: 'El mapa selecciona y organiza información.',
        match: [
          /(?:seleccion|destac|organiz|prioriz|resalt|simplific|recort|elij|eleg|omit|omita|filtr|represent)\w{0,14}.{0,28}(?:datos|rasgos|informacion|aspectos|detalles|lo importante|lo relevante|lo necesario|partes|elementos|desniveles|calles|rutas|realidad|relevantes)/,
          /(?:modelo|mapa|representacion|conocimiento).{0,25}(?:selecciona|simplifica|destaca|filtra|omite|recorta|organiza|resume|deja afuera|abstrae|prioriza)/,
          /(?:deja|dejamos|dejo) (?:afuera|de lado|fuera).{0,35}(?:datos|irrelevante|detalles|lo que)/,
        ],
        tip: 'Distinguí qué destacarías y qué dejarías afuera del mapa.',
      },
      {
        idea: 'La utilidad de la selección depende del problema o propósito.',
        match: [
          /(?:segun|depend\w{0,14} de|en funcion de|de acuerdo con|acorde a|depende del).{0,28}(?:proposito|pregunta|interes|necesidad|fin|problema|objetivo|uso|meta|buscamos|queremos|necesitamos)/,
          /(?:para |permite\w{0,14} |ayuda\w{0,14} a |sirve\w{0,14} |podemos |nos deja )\w{0,14}.{0,18}(?:orientar|anticipar|elegir|resolver|predecir|encontrar|llegar|comprender|tomar decisiones|entender|explicar|interpretar|guiar|ubicar|navegar)/,
          /(?:objetivo|problema|proposito|interes).{0,35}(?:guia|determina|orienta|define|relevante|importa|seleccion)/,
        ],
        tip: 'Elegí un propósito y explicá cómo comprobarías si la representación ayuda a cumplirlo.',
      },
    ],
    conflicts: [
      /(?:modelo|mapa|representacion) solo (?:sirve|es util|funciona) si (?:reproduce|copia|incluye).{0,24}(?:cada detalle|todo|exactamente)/,
      /(?:modelo|mapa|representacion) (?:ideal|perfecto|util) (?:debe|tiene que) (?:ser una copia exacta|reproducir todos los detalles)/,
    ],
  },
  '3-18': {
    criteria: [
      {
        idea: 'La persona incorpora una experiencia nueva.',
        match: [
          /(?:incorpor|asimil|integr|inclu|clasific|agreg|interpret|sum|ubic|encaj|aplic|identific)\w{0,14}.{0,30}(?:nuev\w{0,14}|informacion|caso|dato|experiencia|ejemplo|objeto|estimulo|otro elemento|algo distinto)/,
          /(?:lo nuevo|nuev\w{0,14} (?:informacion|experiencia|caso|dato)|informacion nueva|dato nuevo|caso nuevo).{0,27}(?:encaja|se incorpora|entra|se asimila|se interpreta|se integra|se clasifica|se incluye|se suma|se agrega)/,
          /(?:ve\w{0,14}|conoce\w{0,14}|descubre\w{0,14}|encuentra\w{0,14}) (?:por primera vez |un nuevo |una nueva ).{2,48}(?:llama|clasifica|reconoce|piensa|dice|considera|incluye)/,
        ],
        tip: 'Identificá qué experiencia o caso acaba de encontrar la persona.',
      },
      {
        idea: 'El caso se interpreta con categorías que ya existían.',
        match: [
          /(?:criterio|regla|categoria|esquema|estructura|conocimiento|idea|modelo)\w{0,14}.{0,36}(?:previ|anterior|ya |antes|existente|conocid|original|preexistente|disponible|que tenia|de siempre)/,
          /(?:mism\w{0,14}|viejo|misma|previo|anterior|ya tenia|ya tiene|ya usaba|ya conoce|ya existia).{0,20}(?:esquema|regla|categoria|estructura|criterio|idea|forma de clasificar)/,
          /(?:usa|aplica|clasifica|interpreta|encaja|integra|incorpora)\w{0,14}.{0,46}(?:lo que ya|lo conocido|lo que sabia|como antes|esa categoria|ese esquema)/,
        ],
        tip: 'Decí qué regla anterior usa para interpretar el caso nuevo.',
      },
      {
        idea: 'Al comparar antes y después se conserva la organización del esquema.',
        match: [
          /(?:manten|mantien|conserv|sigu\w{0,14}|se preserv|no (?:cambi|modific|transform|reorganiz|alter)|sin (?:tener que |necesidad de )?(?:cambi|modific|transform|reorganiz|alter))\w{0,14}.{0,32}(?:regla|criterio|estructura|esquema|categoria|organizacion|idea|forma de clasificar|igual|mismo|lo que ya)/,
          /(?:esquema|criterio|estructura|regla|categoria|organizacion)\w{0,14}.{0,42}(?:no (?:se )?(?:cambia|modifica|altera|transforma|reorganiza)|permanece|sigue igual|se mantiene|intact|estable|sin (?:cambi|modific|alter)|no varia)/,
          /(?:sin (?:cambiar|modificar|transformar|alterar|reestructurar)l[ao]|(?:conserva|mantiene) (?:la |el )?mism\w{0,14}|construccion estatica.{0,35}acomodacion)/,
        ],
        tip: 'Compará el criterio antes y después. Si se reorganiza, ¿seguiría siendo asimilación?',
      },
    ],
    conflicts: [
      /(?:asimila\w{0,14}|asimilacion)\b.{0,32}(?:exige|requiere|implica necesariamente|obliga a|consiste en) (?:reemplazar|cambiar|modificar|reorganizar|transformar).{0,26}(?:regla|esquema|criterio|estructura)/,
      /(?:en la asimilacion|al asimilar) (?:se modifica|se reemplaza|cambia|se transforma) (?:el esquema|la estructura|el criterio)/,
      /(?:asimilacion es lo mismo que|asimilacion equivale a|asimilar es igual a) (?:la )?acomodacion/,
    ],
  },
  '3-20': {
    criteria: [
      {
        idea: 'Repetir tiene una función en el aprendizaje asociativo.',
        match: [
          /(?:repeti\w{0,14}|practica\w{0,14}|memoriza\w{0,14}|acumulacion|asociacion).{0,42}(?:sirve|aporta|permite|ayuda|util|fija|recordar|retener|automatiza|da una base|consolida|incorpora|datos|nombres|terminos|vocabulario)/,
          /(?:conservar|mantener|no (?:hay que |conviene |debe\w{0,14} |la )?(?:elimin|descart|rechaz|quit|abandon)|aprovechar|usar)\w{0,14}.{0,25}(?:repeticion|practica|memoria|repetir)/,
          /(?:sirve|conviene|util|necesari\w{0,14}|importante).{0,20}(?:repetir|practicar|memorizar|la repeticion)/,
        ],
        tip: 'Mencioná un contenido que ganaría fluidez con la práctica repetida.',
      },
      {
        idea: 'Comprender puede exigir reorganizar relaciones o esquemas.',
        match: [
          /(?:reorganiz|reestructur|revis|modific|transform|cambi|constru)\w{0,14}.{0,26}(?:esquema|relacion|sentido|idea|estructura|comprension|significado|conocimiento|forma de pensar|concepto)/,
          /(?:reestructuracion|reorganizacion|construccion).{0,34}(?:esquema|conocimiento|nivel|relaciones|concept|significado|comprender|cambio|practica|acumulacion)/,
          /(?:comprender|entender|aprender|comprension|aprendizaje constructivo|constructivismo).{0,38}(?:relacionar|reorganizar|reestructurar|conectar|dar sentido|reconstruir|integrar|transformar)/,
        ],
        tip: 'Mostrá cómo una tarea de comparación puede cambiar la manera de organizar lo memorizado.',
      },
      {
        idea: 'Acumular aporta materiales para comprender, pero no garantiza la reestructuración.',
        match: [
          /(?:acumul\w{0,14}|repet\w{0,14}|asoci\w{0,14}|memor\w{0,14}|practica\w{0,14}).{0,50}(?:aporta|sirve de base|puede facilitar|se integra|facilita|ayuda|se subordina|da recursos|es (?:la |una )?base|es un recurso|se articula|se combina).{0,37}(?:reestructur|reorganiza|constru|comprend|comprension|aprend|significado|nivel superior)/,
          /por si sol\w{0,14} no (?:basta|alcanza|garantiza|asegura|produce).{0,36}(?:comprend|reestructur|entend|reorganiz|comprension)/,
          /(?:repet\w{0,14}|practica\w{0,14}|acumul\w{0,14}|asoci\w{0,14}|memor\w{0,14}).{0,40}(?:no (?:la |lo |es |te )?(?:alcanza|garantiza|basta|suficiente|asegura|implica)|por si sol\w{0,14} no|es insuficiente)/,
          /(?:no (?:alcanza|basta|es suficiente) (?:con )?(?:repetir|memorizar|acumular|practicar)|(?:integr|combin|articul)\w{0,14}.{0,28}(?:asociacion|repeticion|asociativ\w{0,14}).{0,38}(?:constru|comprens|reestructur|reorganiza))/,
        ],
        tip: 'Justificá por qué usarías lo recordado como base para otra tarea que exija comprender.',
      },
    ],
    conflicts: [
      /(?:acumular|repetir|memorizar|la repeticion).{0,33}(?:produce automaticamente|garantiza siempre|por si sol\w{0,14} garantiza|basta para lograr) (?:una |la )?(?:reestructuracion|comprension|reorganizacion)/,
      /(?:pozo|integracion jerarquica).{0,24}(?:propone|recomienda|exige) (?:eliminar|abandonar) (?:toda |la )?repeticion/,
    ],
  },
  '4-1': {
    criteria: [
      {
        idea: '1956 es una referencia simbólica dentro de un proceso histórico.',
        match: [
          /(?:1956|mil novecientos cincuenta y seis|esa fecha|ese ano).{0,28}(?:referencia|simbolic|convencion|hito|marca|punto de encuentro|fecha clave|converg\w{0,14}|proceso|punto de inflexion|momento clave)/,
          /(?:hito|fecha|referencia|ano|momento|marca)\w{0,14}.{0,22}(?:simbolic|orientativ|convencional|historica|dentro de un proceso|de referencia|de convergencia|de un proceso)/,
          /(?:no (?:empezo|ocurrio|cambio|paso|fue|surgio|nacio|se dio|sucedio)).{0,33}(?:de golpe|de un dia|un solo ano|una fecha|de repente|de cero|1956|ese ano|en un dia)/,
        ],
        tip: 'Explicá por qué esa fecha sirve como referencia para un cambio que venía gestándose.',
      },
      {
        idea: 'Convergen varias líneas de investigación.',
        match: [
          /(?:memoria|lenguaje|linguistica|psicologia|simulacion|informatica|computacion|inteligencia artificial|razonamiento|miller|chomsky|newell|simon).{0,60}(?:memoria|lenguaje|linguistica|psicologia|simulacion|informatica|computacion|inteligencia artificial|razonamiento|miller|chomsky|newell|simon)/,
          /(?:converg|confluy|coincid|unier|cruz|reunier|encontr|dialogo|confluencia)\w{0,14}.{0,37}(?:trabajos|disciplinas|investigaciones|areas|campos|estudios|lineas|aportes)/,
          /(?:trabajos|disciplinas|investigaciones|areas|campos|estudios|lineas|aportes).{0,28}(?:converg|confluy|coincid|unier|cruz|reunier|encontr)/,
        ],
        tip: 'Vinculá al menos dos aportes de la época, por ejemplo los estudios de lenguaje y de memoria.',
      },
      {
        idea: 'El giro recupera las operaciones mentales como problema científico.',
        match: [
          /(?:explicar|estudiar|investigar|modelar|analizar|recuperar|entender|pensar|incorporar|interes|atencion|foco|estudio|mirada|vuelve|retoma|introduce|interesa)\w{0,14}.{0,37}(?:mente|proces\w{0,14} mentales|operacion\w{0,14} intern\w{0,14}|procesos internos|procesos cognitivos|procesamiento de informacion|cognicion|representaciones internas)/,
          /(?:mente|procesos mentales|operaciones internas|procesos internos|procesos cognitivos|cognicion).{0,38}(?:centro|estudio|investigacion|primer plano|vuelven|retoman|importancia|protagonismo|objeto cientifico)/,
          /(?:giro|revolucion|cambio|ruptura)\w{0,14}.{0,36}(?:cogniti\w{0,14}|conductismo).{0,38}(?:mente|procesos|representaciones|intern\w{0,14}|persist\w{0,14}|continuidad)/,
        ],
        tip: 'Aclará qué se vuelve a investigar entre un estímulo y la respuesta observable.',
      },
    ],
    conflicts: [
      /(?:1956|revolucion cognitiva).{0,30}(?:elimino|abandono|reemplazo|termino con) (?:de inmediato |por completo |totalmente )(?:todo |el |los |al )?(?:conductismo|supuesto|asociacionismo)/,
      /(?:la psicologia cognitiva|la revolucion cognitiva) (?:nacio|empezo) de (?:cero|golpe) en 1956/,
    ],
  },
  '4-11': {
    criteria: [
      {
        idea: 'Una tarea concreta se analiza en operaciones más simples.',
        match: [
          /(?:reconoc|leer|lectura|sumar|resolv|identific|comprend|escribir|recordar|calcul|traduc|escuch|entend|nombrar|memorizar)\w{0,14}.{0,82}(?:captacion|detect|percib|identific|compar|distingu|separ|asoci|busc|recuper|codific|record|divid|descomp|analiz|primero|pasos)/,
          /(?:primero|paso inicial|empiezo).{0,40}(?:luego|despues|segundo|mas tarde|y finalmente).{0,28}(?:compar|identific|analiz|reconoc|busc|activ|recuper|asoci|record|codific|seleccion|interpret|combin)/,
          /(?:divid|descomp|separ|analiz)\w{0,14}.{0,32}(?:lectura|escritura|reconocimiento|suma|calculo|comprension|memorizacion|identificacion|resolucion).{0,46}(?:en |por |primero)/,
        ],
        tip: 'Elegí una tarea como leer una palabra e identificá al menos dos operaciones que intervienen.',
      },
      {
        idea: 'El análisis vuelve a aplicarse a las subtareas.',
        match: [
          /(?:volver|vuelv|otra vez|nuevamente|a su vez|de nuevo|luego|despues|tambien)\w{0,14}.{0,24}(?:descomp|divid|subdivid|separ|desglos|desarman|desarmar)/,
          /(?:divid|descomp|repet|aplic|analiz|separ)\w{0,14}.{0,36}(?:niveles|a su vez|otra vez|sucesiv|reiterad|varias veces|cada parte|cada una|cada paso|subtareas|cada operacion|de nuevo|recursiv|hasta llegar|hasta obtener)/,
          /(?:paso|operacion|parte|subtarea)\w{0,14}.{0,28}(?:se divide|pued\w{0,14} dividir|se subdivide|se descompone|pued\w{0,14} descomponer|se separa)/,
        ],
        tip: 'Tomá una de esas operaciones y volvé a dividirla para mostrar la recursividad.',
      },
      {
        idea: 'Se supone que las operaciones elementales pueden explicar la tarea compleja.',
        match: [
          /(?:operaciones|procesos|unidades|pasos|componentes|tareas|funciones|partes).{0,26}(?:elemental|simple|minim|basic|discret)\w{0,14}.{0,32}(?:explic|compon|reconstru|permit|dan lugar|produc|forman|conform)/,
          /(?:se supone|supongo|asumo|supuesto|explicar|comprender|entender|representar|reconstruir|consiste en|se compone de|se puede dividir).{0,72}(?:procesos|pasos|unidades|operaciones|tareas|partes|componentes).{0,22}(?:elemental|simple|minim|basic|discret)/,
          /(?:tarea|proceso|actividad|operacion|funcion) complej\w{0,14}.{0,46}(?:combin|compone|explica|resultado|descomp|constru|forma|divid).{0,38}(?:mas simple|elemental|subproces|subtarea|basica)/,
        ],
        tip: 'Explicitá el supuesto que justifica explicar el desempeño global a partir de procesos elementales.',
      },
    ],
    conflicts: [
      /(?:descomposicion recursiva|analisis recursivo).{0,45}(?:dividir|separar|descomponer).{0,24}(?:una unica vez|una sola vez|solo una vez)/,
      /(?:la recursion|recursiva) (?:significa|implica|exige) (?:no dividir|detenerse en el primer nivel)/,
    ],
  },
  '4-9': {
    criteria: [
      {
        idea: 'La versión fuerte afirma una equivalencia de funcionamiento.',
        match: [
          /(?:funcional|equivalencia|mismo funcionamiento|funcionan igual|manera identica|literalmente|misma manera|misma forma).{0,65}(?:version fuerte|metafora fuerte|sentido fuerte|tesis fuerte|hipotesis fuerte)/,
          /(?:fuerte|mente|computadora|ordenador).{0,48}(?:equivalencia|equivalentes|funciona\w{0,14} (?:de la misma|igual|del mismo)|mismo funcionamiento|identidad funcional|equivalente|organizacion funcional|plano funcional|literalmente|mismas operaciones)/,
          /(?:equivalencia|identidad|igualdad|equivalentes|iguales|identicas).{0,20}(?:funcional|de funcionamiento|de operaciones|al funcionar)/,
        ],
        tip: 'Precisá si afirmás una equivalencia funcional o si solo usás una imagen para explicar.',
      },
      {
        idea: 'Un programa o conjunto de reglas pretende explicar operaciones mentales.',
        match: [
          /(?:programa|algoritmo|reglas|procesamiento|computacion|simbolos)\w{0,14}.{0,58}(?:explica|describe|realiza|reproduce|simula|equivale|mismo proceso|basta|funciona|da cuenta|modela|representa|comprender)/,
          /(?:mente|computador\w{0,14}|ordenador|ambos|ambas|cerebro|persona|sistema|operaciones|pensamiento).{0,42}(?:procesa|manipula|opera|ejecuta|aplica|sigue|transforma)\w{0,14}.{0,30}(?:simbolo|regla|algoritmo|informacion|programa|representacion|instruccion)/,
          /(?:actividad mental|mente|pensar|cognicion|pensamiento|operacion mental).{0,28}(?:es|consiste en|se explica|funciona como|implica|se reduce a).{0,30}(?:programa|procesamiento|computacion|algoritmo|proceso computacional)/,
        ],
        tip: 'Explicá qué significaría describir una operación mental mediante reglas que procesan símbolos.',
      },
      {
        idea: 'Se distingue el funcionamiento del soporte físico o del uso meramente ilustrativo.',
        match: [
          /(?:soporte|sustrato|material|hardware|base fisica|implementacion|estructura fisica)\w{0,14}.{0,28}(?:difier|distint|diferent|puede cambiar|no (?:es|sea|tiene|importa|coincide|necesita|son))/,
          /(?:distint|diferent|independien|sin importar|sin que|aunque|no (?:necesariamente |implica |exige |requiere |tienen |sean |son |es )).{0,32}(?:soporte|sustrato|material|hardware|fisic|biologic|circuito|misma estructura)/,
          /(?:debil|solo una metafora|solo una analogia|solo una comparacion|mera comparacion|solo una imagen|simple analogia|recurso didactico).{0,42}(?:ilustr|palabra|hablar|analogia|compar|herramienta|describ|orient|util|vocabulario|metafora|explic|a diferencia)/,
          /(?:solo (?:usa|emplea|sirve)|forma de hablar|analogia|comparacion|ilustrar|palabra|descripcion|metafora).{0,55}(?:debil|sin comprometer|sin afirmar|sin asumir)|no (?:es |se trata de )?(?:solo |una simple |una mera ).{0,16}(?:analogia|metafora|comparacion|imagen|forma de hablar)/,
        ],
        tip: 'Aclará si hace falta que cerebro y computadora estén hechos del mismo material o si alcanza con comparar sus funciones.',
      },
    ],
    conflicts: [
      /(?:la version fuerte|la metafora fuerte).{0,35}(?:solo (?:es|usa|sirve)|como recurso ilustrativo sin comprometerse|niega (?:la |toda )equivalencia)/,
      /(?:version fuerte|equivalencia funcional).{0,22}(?:exige|implica|requiere) (?:una identidad fisica|el mismo soporte fisico|el mismo hardware|identidad material)/,
    ],
  },
}
