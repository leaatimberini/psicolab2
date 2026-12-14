import type { OralRubric } from './oralRubric'

// Los patrones se aplican a frases normalizadas, sin tildes ni puntuación.
export const oralLast: Record<string, OralRubric> = {
  '5-11': {
    criteria: [
      {
        idea: 'La herramienta modifica materialmente un objeto o el entorno.',
        match: [
          /\bherramienta\w* .{0,44}\b(?:modific|transform|cambi|actu\w* sobre|interven)\w* .{0,40}\b(?:materi|fisic|objet|medi|entorn|extern|naturalez)/,
          /\b(?:transform|modific|cambi)\w* .{0,24}\b(?:medio|objeto|entorno|materia|papel|superficie|forma|madera|arcilla)\w* .{0,42}\b(?:herramienta|instrumento|funcion tecnica)/,
          /\b(?:uso|utilizo|sirve|usaria|empleo|puedo|permite|usamos)\b.{0,36}\b(?:mezclar|clavar|cortar|romper|abrir|hacer un agujero|mover|pintar|martillar|atar|raspar|marcar|sostener|perforar|borrar|doblar|medir)\b.{1,36}/,
          /\b(?:martillo|lapiz|cuchillo|tijera|cuchara|piedra|hilo|palo|papel|llave|cinta)\w* .{0,26}\b(?:clav|mezcl|cort|peg|muev|abro|sosten|rasp|perfor|dobl|romp|escrib|traz|dibuj)\w* /,
        ],
        tip: 'Elegí un objeto y contá qué cambio físico producís con él, por ejemplo mezclar pintura con una cuchara.',
      },
      {
        idea: 'El signo sirve para orientar la conducta, la atención o la memoria.',
        match: [
          /\b(?:signo|senal|simbolo|recordatorio|marca)\w* .{0,56}\b(?:regul|orient|record|acord|gui|organiz|dirig|control|indic|avis|conduct|atencion|memori)/,
          /\b(?:regular|orientar|guiar|controlar|dirigir)\b.{0,20}\b(?:conducta|accion|atencion|comportamiento)\w* .{0,35}\b(?:signo|senal|recordatorio)/,
          /\b(?:dejo|pongo|coloco|uso|ubico|utilizo|sirve|hago|ayuda|empleo|ato|anudo)\b.{0,55}\b(?:para |como |a |de )?(?:recordar|recordatorio|acordar|avisar|recordarme|indicar|no olvid|que me acuerde)/,
          /\b(?:me recuerda|me indica|me avisa|me hace acordar|me senala) .{2,54}/,
        ],
        tip: 'Dale al objeto un significado que te ayude a recordar o decidir algo. Contá qué conducta orienta.',
      },
      {
        idea: 'Un mismo objeto cumple funciones diferentes según cómo se use.',
        match: [
          /\b(?:misma|mismo|unico|unica) (?:objeto|elemento|recurso|instrumento|cosa|material|herramienta|cuchara|martillo|lapiz|papel|hilo|piedra|palo|tijera|cinta|llave|cuchillo)\w* .{0,90}\b(?:otra|distint|diferent|funcion|signo|senal|record|us|sirv|pued|para)/,
          /\b(?:distincion|diferencia|clasificacion|papel|rol|categoria)\b.{0,28}\b(?:depende|esta|segun|da|determina|hace|radica|define)\b.{0,30}\b(?:funcion|uso|para que|finalidad|proposito)/,
          /\b(?:segun|depende de|cambia|lo que importa es|lo que cambia es)\b.{0,26}\b(?:funcion|uso|para que|finalidad|como se us|para que se us)/,
          /\b(?:despues|tambien|pero|en cambio|luego|si|o bien|o)\b.{0,22}\b(?:la|lo|ese|esa|este|esta) .{0,24}\b(?:dejo|pongo|uso|utilizo|empleo|ubico|llevo|coloco|puede|sirve|ato|como|para)\b.{0,36}\b(?:signo|senal|record|acord|no olvid)/,
        ],
        tip: 'Volvé a usar el mismo objeto en la segunda situación y explicá por qué su función cambia.',
      },
    ],
    conflicts: [
      /\b(?:una |la )herramienta (?:solo |siempre )?(?:es |sirve para |se usa para |tiene como funcion )?(?:regular la conducta|dirigir la memoria|un signo sin)/,
      /\bel signo (?:solo |siempre )?(?:sirve para |se usa para |tiene como funcion )?(?:modifica|transforma)\w* (?:fisicamente |materialmente )?(?:el medio|el objeto|la materia)/,
      /\b(?:funcion|finalidad) distintiva de una herramienta es dirigir la memoria/,
    ],
  },
  '5-16': {
    criteria: [
      {
        idea: 'La operación comienza en un intercambio con otras personas.',
        match: [
          /\b(?:antes|primero|al principio|en un inicio|al inicio|inicialmente|en principio|origen|comienza|nace|empieza|surge)\b.{0,55}\b(?:entre (?:las |dos )?(?:personas|sujetos|otros)|con (?:otros|otra|un adulto|alguien)|social|compartid|interpsico|interperson|colectiv|interaccion)/,
          /\b(?:operacion|accion|actividad|regulacion|experiencia|funcion|relacion|intercambio|tarea|interaccion)\w* (?:inicialmente |es |era |fue |que es |que era )?(?:social|compartid|conjunt|colectiv|con otro|con los demas|interpsico|entre personas)/,
          /\b(?:del|desde el|en el) (?:plano |nivel |ambito )?(?:social|interpsicologico|interpersonal)\b.{0,68}\b(?:individ|intern|intrapsic|mental|personal|propio)/,
        ],
        tip: 'Ubicá la actividad inicial entre personas. ¿Quién guiaba a quién y con qué señales?',
      },
      {
        idea: 'Se reconstruye la organización o la función de la actividad compartida.',
        match: [
          /\b(?:reconstru|reorganiz|transform|modific|reestructur|reelabor|resignific|cambi)\w* .{0,32}\b(?:forma|organizacion|estructura|funcion|sentido|modo|operacion|actividad|accion|relacion|experiencia|intercambio|proceso|regulacion|instruccion|tarea|pauta|estrategia|internamente)/,
          /\b(?:operacion|estructura|accion|intercambio|actividad|proceso|forma|relacion|funcion|lo compartido|modo)\w* .{0,50}\b(?:reconstru|reorganiz|transform|reestructur|reelabor|resignific|cambi|modific)/,
          /\bno (?:se |es |la |lo |consiste en |es una |es solo |es simplemente ){0,3}(?:copia|reproduce|traslada|repite|copiar|reproducir)\b.{0,48}\b(?:literal|tal cual|sin cambios|mecanica|reconstru|reelabor|transform|reorganiz)/,
        ],
        tip: 'Identificá qué cambia al interiorizar, por ejemplo cómo se organizan los pasos o para qué se usa la pauta.',
      },
      {
        idea: 'La persona puede orientar su propia acción con esa pauta.',
        match: [
          /\b(?:recurso propio|herramienta propia|guia interna|pauta mental|regulacion propia|control propio|regulacion interna|funcion propia|guia personal)\b/,
          /\b(?:regul|dirig|organiz|orient|control|gui|resolv|hac|realiz|us|pensa|pensar)\w* .{0,22}\b(?:su propia|la propia|por (?:si|su cuenta)|solo|sola|autonom|voluntari|sin ayuda|internamente|propia conducta)/,
          /\b(?:permite|consigue|puede|logra|pueden|podemos|aprende a|le sirve para)\b.{0,29}\b(?:autorregul|autocontrol|dirigirse|organizarse|guiarse|controlarse|regularse)/,
          /\b(?:se autorregula|autorregularse|se regula a si|se guia a si|el propio sujeto regula|autorregulacion (?:de|con|voluntaria)|control (?:consciente|voluntario|autonomo))\b/,
          /\b(?:se convierte|pasa|se transforma|llega|reconstruye|reorganiza)\w* .{0,35}\b(?:intrapsicologic|intrapersonal|individual|recurso personal|regulacion intern|autorregul)/,
        ],
        tip: 'Explicá cómo la persona usa esa nueva organización para guiarse por sí misma.',
      },
    ],
    conflicts: [
      /\b(?:la interiorizacion|interiorizar|internalizar) (?:es |consiste en |implica )(?:solo |simplemente |una )?(?:copiar|copia|repetir|trasladar) (?:literal|palabra por palabra|exactamente|sin cambios|sin modificar)/,
      /\b(?:la operacion|su estructura|la estructura|su funcion|la funcion) (?:interna )?no cambia (?:en absoluto|nunca|al interiorizar)/,
    ],
  },
  '5-21': {
    criteria: [
      {
        idea: 'El primer movimiento es un intento de alcanzar un objeto.',
        match: [
          /\b(?:intenta|trata de|quiere|busca|intento de|no consigue|no puede|no logra|para|al querer|al tratar de|al intentar) (?:poder )?(?:agarr|alcanz|tomar|coger|asir|atrap|tocar|obten)\w* .{0,24}/,
          /\b(?:estir|extend|extiend|alarg|alza|levanta|tiende)\w* .{0,14}\b(?:mano|brazo)\b.{0,45}\b(?:hacia|a un|a la|a el|para|por|fuera de su alcance)/,
          /\b(?:movimiento|intento|accion|acto|gesto) (?:fallido |inicial |frustrado )?(?:de |para )(?:asimiento|prension|agarre|agarrar|asir|alcanzar|aprehension)/,
        ],
        tip: 'Empezá por el intento de alcanzar algo que está fuera de su alcance. ¿Qué buscaba hacer el niño?',
      },
      {
        idea: 'Otra persona interpreta el movimiento como un pedido y responde.',
        match: [
          /\b(?:adult|madre|mama|padre|papa|cuidador|otro|otra persona|alguien|familia)\w* .{0,46}\b(?:interpret|entiend|comprend|reconoc|atribuy|otorg|le da sentido|da un sentido|le acerca|le alcanza|se lo da|le da el|respond|da significado|da un significado)/,
          /\b(?:intervencion|respuesta|accion|reaccion) (?:del|de la|de un|de otra) .{0,30}\b(?:dio|da|asigna|otorga|atribuye|crea|cambia)\b.{0,20}\b(?:sentido|significado|valor|funcion)/,
          /\b(?:movimiento|intento|gesto) .{0,20}\b(?:se interpreta|es interpretado|es entendido|se entiende|es leido) (?:por .{1,22} )?como (?:una? )?(?:pedido|solicitud|senal|indicacion|demanda)/,
        ],
        tip: 'Mostrá cómo otra persona lee el movimiento como pedido y actúa, por ejemplo acercándole el objeto.',
      },
      {
        idea: 'El niño aprende a usar el gesto intencionalmente para comunicarse.',
        match: [
          /\b(?:aprende|usa|utiliza|reconstruye|reconstruyo|senala|empieza|pasa|comienza|descubre|sirve|orienta|nene|nina|bebe|nino)\w* .{0,69}\b(?:intencional|a proposito|para (?:comunicar|pedir|indicar|dirigir|llamar|mostrar|senalar|que (?:otro|le|se|el adulto)))/,
          /\b(?:gesto|movimiento|accion|senalar)\b.{0,40}\b(?:se vuelve|se convierte|adquiere|pasa a|se transforma|termina siendo|tiene ahora)\b.{0,24}\b(?:comunicativ|intencion|voluntari|medio (?:de|para)|forma de pedir)/,
          /\b(?:pedir|indicar|comunicar|llamar la atencion)\b.{0,34}\b(?:senalando|voluntariamente|con el (?:dedo|gesto)|intencionalmente)/,
        ],
        tip: 'Cerrá la secuencia indicando para qué el niño decide señalar la próxima vez.',
      },
    ],
    conflicts: [
      /\b(?:exclusivamente|unicamente|solo) por (?:la )?maduracion (?:muscular|biologica|nerviosa)/,
      /\b(?:desde (?:el principio|el inicio|que nace)|al nacer) .{0,34}\b(?:ya |siempre )?(?:quiere comunicar|pide intencionalmente|es intencional|senala intencionalmente|es comunicativo)/,
      /\b(?:el adulto|la madre|la intervencion del adulto) (?:es irrelevante|no interviene nunca|no tiene ningun papel)/,
    ],
  },
  '6-5': {
    criteria: [
      {
        idea: 'En ciencia normal, el paradigma compartido orienta la investigación.',
        match: [
          /\b(?:paradigma|marco|modelo|teoria)\w* (?:aceptad\w* |compartid\w* |vigente )?(?:delimita|orienta|acota|fija|establece|guia|define|marca|indica|determina|plantea|propone)/,
          /\b(?:dentro de|bajo|en|acepta|comparte|mantiene|respetan|comparten) (?:un |el |ese |mismo |del ){0,2}(?:paradigma|marco|modelo) (?:aceptad|compartid|vigente|establecid|comun)/,
          /\b(?:ciencia normal|comunidad|cientificos|investigador)\w* .{0,54}\b(?:paradigma|marco|supuestos|reglas|modelo)\w* (?:aceptad|compartid|establecid|comun|vigente)/,
        ],
        tip: 'Indicá quién comparte el paradigma y cómo ese marco define los problemas o reglas de trabajo.',
      },
      {
        idea: 'Puede haber soluciones originales para los enigmas que admite el marco.',
        match: [
          /\b(?:invent|ide|cre|disen|desarroll|innov|propon|encontr|busc|ensay)\w* .{0,30}\b(?:nuev|novedos|original|distint|alternativ|ingenios|una tarea|una tecnica|una prueba|otro metodo)/,
          /\b(?:creativ|original|ingeni|innova|nuev)\w* .{0,56}\b(?:resolver|solucion|metod|tecnic|resolucion|procedimiento|experimento|respuesta|estrategia|forma|manera)/,
          /\b(?:forma|manera|solucion|metodo|resolver|procedimiento|tecnica|resolucion|estrategia)\w* .{0,42}\b(?:original|creativ|ingeni|innovador|nuev|novedos|distint|invent)/,
          /\b(?:no esta (?:dada|determinada)|deja\w* abiert\w*) .{0,24}\b(?:manera|forma|solucion|como resolver|respuesta)/,
        ],
        tip: 'Señalá dónde aparece la creatividad, por ejemplo al diseñar una técnica para separar dos efectos.',
      },
      {
        idea: 'Resolver el enigma puede mantener los supuestos de fondo.',
        match: [
          /\b(?:mantien|manteni|manten|conserv|respet|sigu|acept|preserv)\w* .{0,25}\b(?:principios|supuestos|fundamentos|compromisos|reglas|mismo paradigma|paradigma|marco|bases)/,
          /\b(?:sin|no implica|no se necesita|no hace falta|no es necesario|no requiere|no supone|no hay que) .{0,13}\b(?:cambiar|abandonar|cuestionar|romper|reemplazar|modificar|alterar|descartar|revolucionar|poner en duda)\w* .{0,28}\b(?:marco|paradigma|supuesto|teoria|regla|base|fundamento|principio)/,
          /\b(?:paradigma|supuestos|bases|reglas|marco)\b.{0,20}\b(?:siguen? (?:vigente|valido)|se conserv|se mantienen|se mantiene|no cambi|no se cuestion|no se modific|quedan intact|permanece)/,
          /\b(?:resolv|resuelv|solucion|creativ|innov)\w* .{0,48}\b(?:dentro del (?:mismo |propio )?(?:paradigma|marco)|en el mismo (?:paradigma|marco))/,
        ],
        tip: 'Diferenciá inventar un procedimiento de abandonar el paradigma. ¿Qué supuestos siguen vigentes?',
      },
    ],
    conflicts: [
      /\b(?:ciencia normal|investigacion normal) .{0,26}\b(?:no admite creatividad|excluye la creatividad|es imposible ser creativ|no hay (?:ninguna )?creatividad|no permite innovar|es abandonar los principios)/,
      /\b(?:ser creativo|crear una solucion|resolver un enigma) (?:siempre |necesariamente )?(?:exige|requiere|obliga a|implica necesariamente) (?:abandonar|cambiar|romper)\b/,
    ],
  },
  '6-8': {
    criteria: [
      {
        idea: 'Primero corresponde revisar el procedimiento o repetir la observación.',
        match: [
          /\b(?:revis|repet|verific|comprob|replic|control|cheque|descart|analiz|corrig)\w* .{0,59}\b(?:procedimiento|medicion|prueba|datos|error|experimento|observacion|metodo|calculo|resultado|instrumento|condicion|falla|registro|hipotesis)/,
          /\b(?:resultado|dato|medicion|procedimiento|error|experimento)\w* .{0,46}\b(?:revis|repit|verific|comprueb|replic|control|cheque|descart|comprob|metodologic|de medicion|instrumental)/,
          /\b(?:puede|podria|quizas|tal vez) (?:haber |ser |tratarse de |deberse a |solo |simplemente ){0,3}(?:un |una )?(?:falla|error|equivocacion)/,
        ],
        tip: 'Antes de concluir, contá cómo descartarías un error de medición o de procedimiento.',
      },
      {
        idea: 'La anomalía puede persistir o resolverse dentro del paradigma.',
        match: [
          /\b(?:persiste|persistente|se mantiene|se repite|resiste|contradice|no encaja|discrepa|no (?:se )?(?:puede |logra )?explica|desafia)\b.{0,78}\b(?:anomalia|marco vigente|paradigma|expectativas|prediccion)/,
          /\b(?:anomali|discrepanc|resultado|problema|inconsistencia)\w* .{0,74}\b(?:persist|contradic|desafi|se resist|se repit|resolv|solucion|explicar|ajust|no encaj|no (?:obliga|basta|implica|alcanza|significa))/,
          /\b(?:intenta|puede|podria|busca)\w* .{0,20}\b(?:resolver|ajustar|explicar|corregir)\w* .{0,54}\b(?:paradigma|marco|ciencia normal|modelo vigente|teoria vigente)/,
          /\b(?:una sola|una simple|solo una|una unica) anomalia .{0,16}\bno\b/,
        ],
        tip: 'Explicá qué haría del resultado una anomalía persistente y por qué el marco todavía podría resolverla.',
      },
      {
        idea: 'Una revolución exige un cambio de paradigma en la comunidad.',
        match: [
          /\b(?:adopcion|adopt|reemplaz|sustitu|acept|pasaje|cambi|aparicion|surg|abandon|transform|desplaz)\w* .{0,27}\b(?:paradigma|marco|modelo alternativo|modelo nuevo|teoria alternativa)/,
          /\b(?:paradigma|marco)\b.{0,32}\b(?:se reemplaza|(?:es|sea|ser) reemplazado|se abandona|se sustituye|entra en crisis|cambia por otro|es desplazado|pierde credibilidad)/,
          /\b(?:crisis|perdida de confianza|comunidad)\b.{0,75}\b(?:alternativa|nuevo paradigma|otro paradigma|nuevo marco|revolucion cientifica)/,
        ],
        tip: 'Explicá el alcance del cambio, desde la pérdida de confianza de la comunidad hasta la adopción de otro marco.',
      },
    ],
    conflicts: [
      /\b(?:la |una )?anomalia (?:por si sola )?(?:basta|alcanza|es suficiente|obliga) (?:por si sola |siempre )?(?:para |a )?(?:cambiar (?:de |el )?paradigma|declarar una revolucion|anunciar una revolucion|reemplazar el paradigma)/,
      /\b(?:una (?:sola )?anomalia|un (?:solo )?resultado inesperado) (?:por si sola? |siempre )?(?:basta|alcanza|es suficiente|obliga|provoca automaticamente|implica siempre) (?:siempre |para |a |una ){0,3}(?:desencadenar|anunciar|una revolucion|revolucion|cambiar de paradigma|abandonar)/,
      /\b(?:toda|cada) anomalia (?:es|implica|produce|provoca|desencadena) (?:siempre |necesariamente )?una revolucion/,
    ],
  },
  '6-13': {
    criteria: [
      {
        idea: 'Los paradigmas pueden cambiar criterios, problemas y significados.',
        match: [
          /\b(?:cambi|vari|difier|modific|transform|distint|diferent)\w* .{0,55}\b(?:criterios|problemas|significados|metodos|lenguaje|sentido|terminos|estandares|conceptos)/,
          /\b(?:criterios|problemas|significados|metodos|lenguaje|sentido|terminos|estandares|conceptos)\b.{0,45}\b(?:cambi|vari|distint|modific|difier|diferent|no son los mismos)/,
          /\b(?:no (?:hay|existe|comparten)|carece\w* de|falta de)\b.{0,23}\b(?:medida|escala|lenguaje|criterio|patron)\b.{0,22}\b(?:neutral|unico|unica|comun|universal)/,
        ],
        tip: 'Mostrá qué criterio o concepto podría cambiar de sentido al pasar de un paradigma a otro.',
      },
      {
        idea: 'La interpretación fuerte lleva la dificultad de comparación al extremo.',
        match: [
          /\b(?:fuerte|radical|absoluta|extrema)\b.{0,65}\b(?:radicaliz|imposib|impid|niega|no (?:se )?pued|incompar|intraduc|excluy|rechaz|elimin|incompatib|no hay|no admite)/,
          /\b(?:imposib|incompar|no (?:se )?pued|no hay traduccion|intraduc)\w* .{0,68}\b(?:version|lectura|kuhn|interpretacion|tesis|posicion|postura|sentido)\w* (?:mas )?(?:fuerte|radical|absoluta)/,
          /\b(?:version|lectura|interpretacion|tesis|posicion|postura)\b.{0,18}\b(?:fuerte|radical)\b.{0,42}\b(?:total|absoluta|ningun)/,
        ],
        tip: 'Precisá hasta dónde llega la lectura fuerte. ¿Qué posibilidad de comparación pone en duda?',
      },
      {
        idea: 'Otras interpretaciones admiten comparaciones parciales y argumentos.',
        match: [
          /\b(?:deja abierta|permite|admite|cabe|posible|posibilidad de|pued|podri|hay|acept|queda|sigue siendo posible)\w* .{0,44}\b(?:discusion|comparar|comparaciones|debate|argument|discutir|dialogo|contrastar|discutir|evaluar|traducir parcialmente)/,
          /\b(?:comparacion|comparaciones|discusion|dialogo|debate|argumentacion)\w* .{0,21}\b(?:parcial|razonad|limitad|es posible|son posibles|sigue siendo posible)/,
          /\b(?:no implica|no significa|no supone|no equivale|no impide|no excluye)\b.{0,37}\b(?:incomparabilidad|imposib|comparar|dialogar|discutir|argumentar|comparacion)/,
        ],
        tip: 'Explicá cómo se podría discutir qué problema resuelve mejor cada marco aunque falte una escala neutral única.',
      },
    ],
    conflicts: [
      /\b(?:inconmensurabilidad|cambio de paradigma) (?:garantiza|asegura|implica) (?:una )?(?:traduccion exacta|escala neutral comun|medida neutral unica)/,
      /\b(?:lectura|version|interpretacion) fuerte .{0,65}\bes la unica (?:lectura |interpretacion |version )?(?:valida|correcta|posible|aceptable)/,
      /\b(?:lectura|version|interpretacion) fuerte es la unica (?:valida|correcta|posible|aceptable)/,
      /\b(?:es absolutamente imposible|nunca se puede|jamas se puede) comparar (?:dos )?paradigmas (?:en ningun sentido|de ninguna manera|en todas las interpretaciones)/,
    ],
  },
  '7-9': {
    criteria: [
      {
        idea: 'Se elige una operación concreta que pueda observarse mientras se forma.',
        match: [
          /\b(?:estudi|observ|registr|analiz|investig|mir|segu|ver|medir|evalu|propon)\w* .{0,83}\b(?:reconoc|identific|resuelv|resolv|aprend|descifr|descubr|calcul|clasific|record|encuentr|armar|estrategia|tarea|lectura|escritur|razona|perci|palabr|problema)/,
          /\b(?:nino|nina|alumn|persona|estudiante|bebe|adult)\w* .{0,34}\b(?:resuelve|descubre|aprende|reconoce|clasifica|empieza a|identifica|logra|arma|descifra|recuerda)\b.{1,50}/,
          /\b(?:aprender a|formacion de|adquisicion de|desarrollo de) .{0,22}\b(?:estrategia|resolver|leer|clasificar|dibujar|escribir|reconocer|recordar|memorizar|concepto|habilidad)/,
        ],
        tip: 'Proponé una tarea observable, como descifrar una palabra escrita en clave.',
      },
      {
        idea: 'La observación está acotada a un intervalo breve dentro de la tarea.',
        match: [
          /\b(?:durante|en|a lo largo de|por|primeros|pocos|unos|varios|cada|dos|tres|cinco|diez|quince|veinte|treinta|\d{1,3})\b.{0,28}\b(?:minutos?|segundos|un segundo|instantes?|ensayos?|intentos?|una sesion|una sola sesion|una clase)\b/,
          /\b(?:lapso|plazo|tiempo|intervalo|periodo|escala|duracion|sesion|tarea)\b.{0,16}\b(?:breve|corto|corta|reducido|acotado|limitado)/,
          /\b(?:en|durante) (?:la misma|una sola|una unica|una breve|una) (?:sesion|tarea|clase|actividad|prueba)\b/,
        ],
        tip: 'Delimitá cuánto vas a observar, por ejemplo los primeros cinco minutos o los primeros ensayos.',
      },
      {
        idea: 'Se sigue paso a paso el cambio en el proceso de resolución.',
        match: [
          /\b(?:reconstru|registr|observ|segu(?:ir|iria|imos|iendo)|analiz|estudi|compar|ver|anot|describ|mir|sigu)\w* .{0,64}\b(?:formacion|transformacion|evolucion|cambi|paso a paso|ensayo|intento|estrategi|proceso|progresion)/,
          /\b(?:como|cuando|en que momento|hasta que)\b.{0,44}\b(?:empieza a|se forma|cambia|descubre|se organiza|pasa de|aparece|modifica|surge|logra resolver)/,
          /\b(?:cambi|evoluci|variaci|modificaci)\w* .{0,22}\b(?:estrategia|forma de resolver|procedimiento|operacion)/,
          /\b(?:ensayo por ensayo|intento por intento|paso a paso|de un intento a otro)\b.{0,49}\b(?:como|cambio|estrategia|desarrollo|solucion|formacion)/,
        ],
        tip: 'Decí qué registrarías entre un intento y el siguiente para reconstruir cómo aparece la operación.',
      },
    ],
    conflicts: [
      /\b(?:microgenesis|microgenetica) (?:requiere|estudia|abarca|analiza)\b.{0,35}\b(?:siglos|milenios|toda la vida|varias generaciones|evolucion de la especie)/,
      /\b(?:solo|unicamente) (?:mediria|registraria|miraria|observaria) (?:el resultado final|cuanto tarda|la duracion total)/,
    ],
  },
  '7-16': {
    criteria: [
      {
        idea: 'El nivel real se observa en lo que la persona resuelve por sí misma.',
        match: [
          /\b(?:resuelv|resolv|logr|hac|pued|desempen|realiz|ejecut|complet|actu|localiz|rind)\w* .{0,48}\b(?:sol[oa]s?|sin (?:ayuda|asistencia|apoyo|guia)|por su cuenta|por si mism|independient|autonom)/,
          /\b(?:nivel (?:de desarrollo )?real|desarrollo actual|capacidad actual)\b.{0,62}\b(?:sol[oa]s?|sin (?:ayuda|asistencia|apoyo|guia)|por (?:su cuenta|si mism)|autonom|independient)/,
          /\b(?:solo|sola|sin (?:ayuda|asistencia)|por su cuenta|de forma independiente)\b.{0,44}\b(?:nivel (?:de desarrollo )?real|desarrollo actual|desempeno real)/,
        ],
        tip: 'Describí qué puede resolver la persona por su cuenta antes de recibir pistas.',
      },
      {
        idea: 'El nivel potencial se explora con guía o colaboración competente.',
        match: [
          /\b(?:resuelv|resolv|logr|hac|pued|desempen|realiz|complet|actu|justific|aprend|alcanz|consigu)\w* .{0,46}\bcon (?:esa |la |una |el |un |algunas? )?(?:guia|ayuda|orientacion|asistencia|apoyo|pista|colaboracion|mediacion|acompanamiento|docente|adulto|companero|otro)/,
          /\b(?:nivel (?:de desarrollo )?potencial|desarrollo potencial)\b.{0,64}\b(?:guia|ayuda|orientacion|asistencia|apoyo|pista|colaboracion|mediacion|asistido)/,
          /\b(?:con ayuda|con apoyo|con guia|con orientacion|con colaboracion|con una pista|con la ayuda)\b.{0,69}\b(?:nivel (?:de desarrollo )?potencial|desarrollo potencial|resuelve|logra|consigue|alcanza|puede)/,
          /\b(?:le doy|le da|ofrezco|recibe|le ofrezco|doy)\b.{0,18}\b(?:ayuda|pistas?|orientacion)\b.{0,43}\b(?:logra|consigue|puede|resuelve)/,
        ],
        tip: 'En una tarea equivalente, ofrecé una pista y explicá qué logra hacer el estudiante con esa ayuda.',
      },
      {
        idea: 'La zona de desarrollo próximo relaciona ambos desempeños.',
        match: [
          /\b(?:distancia|diferencia|brecha|espacio|intervalo|margen|comparacion)\b.{0,18}\bentre\b.{0,59}\b(?:ambos|dos|nivel|real|actual|desempenos|resultados|desarroll|solo|sola|sin ayuda|autonom|independiente|lo que (?:hace|puede|resuelve|logra))/,
          /\b(?:esa|esta|la|su) (?:distancia|diferencia|brecha|comparacion)\b.{0,51}\b(?:zona|zdp|z d p|desarrollo proximo)/,
          /\b(?:zdp|zona de desarrollo proximo)\b.{0,38}\b(?:distancia|diferencia|brecha|espacio entre|relacion entre|comparacion)/,
          /\b(?:compar|contrast|cotej|evalu)\w* .{0,43}\b(?:ambos|dos desempenos|misma tarea|tareas equivalentes|mismo problema|dos niveles|con y sin ayuda)/,
        ],
        tip: 'Vinculá la distancia entre ambos desempeños con la zona de desarrollo próximo en esa tarea.',
      },
    ],
    conflicts: [
      /\b(?:nivel|desarrollo) (?:de desarrollo )?real (?:es|indica|muestra|se mide) (?:lo que (?:hace|puede hacer|logra|resuelve) )?con (?:ayuda|guia|asistencia)/,
      /\b(?:nivel|desarrollo) (?:de desarrollo )?potencial (?:es|indica|muestra|se mide) (?:lo que (?:hace|puede hacer|logra|resuelve) )?(?:sin ayuda|solo|sola|por su cuenta)/,
      /\b(?:zona de desarrollo proximo|zdp) (?:se define|se mide|se observa) (?:unicamente|solo) (?:por el resultado de una prueba individual|sin ayuda)/,
    ],
  },
  '7-15': {
    criteria: [
      {
        idea: 'La función avanzada se forma mediante enseñanza intencional y sistemática.',
        match: [
          /\b(?:instruccion|ensenanza|educacion|escolarizacion|formacion|aprendizaje|practicas educativas)\b.{0,20}\b(?:sistematic|deliberad|intencional|especific|formal|escolar|organizada|planificada|institucional)/,
          /\b(?:requiere|necesita|precisa|depende de|se desarrolla|se forma|se adquiere|se aprende)\w* .{0,40}\b(?:escuela|escolarizacion|educacion formal|instruccion|instituciones educativas|ensenanza)/,
          /\b(?:docente|maestra|profesor)\w* .{0,19}\b(?:ensena|guia|organiza|explica|instruye)\w* .{2,35}/,
        ],
        tip: 'Explicá qué tipo de enseñanza deliberada acompaña la formación de esta función.',
      },
      {
        idea: 'Un ejemplo escolar muestra la apropiación de signos o conceptos.',
        match: [
          /\b(?:ensena|aprende|trabaja|escolar|escuela|clase|alumno|estudiante|maestra|docente|ejemplo|aprendizaje)\w* .{0,67}\b(?:leer|lectura|escritura|lectoescritura|escrib|signos|notacion|conceptos cientificos|algebra|matematic|simbolos|formula|geometria|demostracion|texto)/,
          /\b(?:lectoescritura|lectura|escritura|conceptos cientificos|algebra|notacion|matematicas|signos|simbolos)\b.{0,48}\b(?:escuela|escolar|clase|docente|ejemplo|aprende|ensenanza)/,
          /\b(?:apropia|incorpor|domina|aprende a usar|aprende el uso)\w* .{0,34}\b(?:signos|simbolos|escritura|lectura|conceptos|notacion|lenguaje escrito)/,
        ],
        tip: 'Contá una escena de clase en la que alguien aprende a usar escritura, símbolos o conceptos científicos.',
      },
      {
        idea: 'Quien aprende adquiere un control más consciente de su actividad.',
        match: [
          /\b(?:control|regulacion|uso|dominio|manejo|atencion|actividad)\b.{0,25}\b(?:consciente|voluntari|deliberad|autonom|intencional)/,
          /\b(?:regul|control|revis|dirig|planific|utiliz|organiz|corrig|verific|gui)\w* .{0,29}\b(?:por si mism|solo|sola|por su cuenta|su propi|consciente|voluntari|sin ayuda|autonom)/,
          /\b(?:alumno|nino|estudiante|persona|aprendiz|aprende a|permite|puede)\w* .{0,42}\b(?:autorregul|autocontrol|autonomi|guiarse|regularse|dirigirse|tomar conciencia)/,
        ],
        tip: 'Indicá qué puede planificar, revisar o corregir el alumno por sí mismo una vez que domina esos signos.',
      },
    ],
    conflicts: [
      /\b(?:unicamente|solo|exclusivamente) (?:por|con) (?:la )?maduracion (?:biologica|organica|natural|del cerebro)/,
      /\b(?:funciones superiores avanzadas|funcion superior avanzada|lectoescritura) no (?:requieren?|necesitan?) (?:ningun\w* )?(?:ensenanza|mediacion|instruccion|practica cultural)/,
    ],
  },
  '8-7': {
    criteria: [
      {
        idea: 'El mecanicismo presenta al sujeto como reproductor de regularidades externas.',
        match: [
          /\bmecanic\w* .{0,67}\b(?:reproduc|repet|repit|pasiv|reactiv|estatic|copi|asociaci|acumul)/,
          /\b(?:reproductiv|reproductor|pasiv|reactiv|estatic)\w* .{0,39}\b(?:mecanicismo|mecanicista)/,
          /\b(?:sujeto|persona|aprendiz|individuo|primero)\b.{0,28}\b(?:reproduce|copia|repite|asocia|acumula|responde a)\b.{0,34}\b(?:regularidad|informacion|estimulo|ambiente|asociacion|elemento|dato|medio|extern)/,
        ],
        tip: 'Explicá qué reproduce el sujeto desde el mecanicismo y cómo interviene el ambiente.',
      },
      {
        idea: 'El organicismo destaca un sujeto activo y productor de nuevas organizaciones.',
        match: [
          /\borganic\w* .{0,64}\b(?:activo|dinamic|productiv|productor|constru|reorganiz|produc|crea|reestructur|transform)/,
          /\b(?:sujeto|persona|aprendiz|individuo|segundo)\b.{0,26}\b(?:activo|participa activamente|participa en)\b.{0,48}\b(?:construc|construy|product|organiz|reorganiz)/,
          /\b(?:productiv|productor|activ|dinamic|constructor)\w* .{0,39}\b(?:organicismo|organicista)/,
          /\b(?:sujeto|persona|aprendiz|individuo|segundo)\b.{0,31}\b(?:produce|crea|construye|reorganiza|transforma|reestructura)\b.{0,36}\b(?:sentido|conocimiento|organizacion|significado|estructura|esquema|experiencia|informacion|realidad)/,
        ],
        tip: 'Indicá qué puede producir o reorganizar el sujeto en la perspectiva organicista.',
      },
      {
        idea: 'El contraste afecta cómo se explica el aprendizaje y la construcción de significado.',
        match: [
          /\b(?:produc|crea|constru|reorganiz|elabor|gener|reestructur|otorg|transform)\w* .{0,33}\b(?:sentido|significad|organizaci|estructura|esquema|conocimiento|experiencia|informacion|representacion)/,
          /\b(?:cambia|se modifica|se transforma)\b.{0,25}\b(?:sentido|significado|forma de aprender|organizacion|estructura)/,
          /\b(?:de|pasamos de|pasa de) (?:un |una |ser |sujeto ){0,4}(?:reproduc|copi|repit|repet|pasiv|reactiv)\w* .{0,35}\ba (?:un |una |ser |sujeto ){0,4}(?:produc|crea|activ|constru|reorganiz|transform)/,
        ],
        tip: 'Aplicá ambas miradas a una experiencia. ¿Qué cambia entre repetir una secuencia y descubrirle un sentido nuevo?',
      },
    ],
    conflicts: [
      /\b(?:mecanicismo|enfoque mecanicista) (?:el sujeto |el aprendiz )?es (?:activo|productivo|constructor de significados)/,
      /\b(?:organicismo|enfoque organicista) (?:el sujeto |el aprendiz )?es (?:pasivo|reproductivo|estatico)/,
      /\b(?:mecanicismo|enfoque mecanicista) (?:el sujeto |es |concibe al sujeto como |supone un sujeto ){1,2}(?:productivo|constructor activo|creador de significados)/,
      /\b(?:organicismo|enfoque organicista) (?:el sujeto |es |concibe al sujeto como |supone un sujeto ){1,2}(?:reproductivo|pasivo|estatico)/,
      /\bel sujeto productivo .{0,29}\bse limita .{0,24}\b(?:duplicar|repetir|copiar)/,
    ],
  },
  '8-10': {
    criteria: [
      {
        idea: 'Para Morin, el todo cultural está presente en cada persona.',
        match: [
          /\b(?:morin|hologramatic|hologramat)\w* .{0,78}\b(?:cultur|sociedad|colectiv|todo|social|normas|lenguaje)\w* .{0,46}\b(?:individu|persona|parte|sujeto|miembro|cada uno|en nosotros)/,
          /\b(?:todo|cultura|sociedad|pauta colectiva)\b.{0,30}\b(?:esta en|se inscribe en|se refleja en|esta presente en|aparece en|se expresa en|se manifiesta en|en una)\b.{0,23}\b(?:parte|individ|persona|sujeto|miembro|cada uno)/,
          /\b(?:individuo|persona|sujeto|parte)\b.{0,26}\b(?:lleva|expresa|refleja|contiene|incorpora|porta)\b.{0,24}\b(?:todo|cultur|social|normas|sociedad|colectiv)/,
        ],
        tip: 'Relacioná el principio hologramático con una norma, una costumbre o una forma de hablar que una persona lleva consigo.',
      },
      {
        idea: 'En Vygotsky, una actividad social se reconstruye como función propia.',
        match: [
          /\b(?:social|compartid|colectiv|entre personas|interpsicolog|interpersonal)\w* .{0,43}\b(?:reconstru|interioriz|internaliz|transform|convier|pasa|reorganiz|vuelve)\w* .{0,46}\b(?:propi|personal|intern|individ|mental|intrapsico|psicolog)/,
          /\b(?:v[yi]go[td]s?k\w*|interiorizacion|internalizacion)\b.{0,83}\b(?:reconstru|transform|interioriz|internaliz|apropia|pasa)\w* .{0,51}\b(?:social|compartid|interpsico|intern|personal|individ|propi|intrapsico)/,
          /\b(?:de lo social|del plano social|de lo interpsicologico|del plano interpsicologico|de lo interpersonal)\b.{0,19}\b(?:individual|interno|intrapsicologico|intrapersonal)/,
          /\b(?:se interioriza|se internaliza|se reconstruye|interiorizamos)\b.{0,43}\b(?:interaccion|actividad compartida|relacion social|lo social|intercambio|funcion mediada)/,
        ],
        tip: 'Explicá cómo, en Vygotsky, algo que primero se hace con otros llega a orientar la propia conducta.',
      },
      {
        idea: 'La comparación distingue la relación parte y todo de la génesis de una función.',
        match: [
          /\b(?:vinculo|relacion|conexion|comparacion|analogia)\b.{0,22}\b(?:interpretativ|limitad|parcial|no (?:es|implica|supone) (?:una )?(?:identidad|equivalencia))/,
          /\b(?:parte y (?:el )?todo|todo y (?:la )?parte|principio hologramatico|presencia de la cultura)\b.{0,86}\b(?:mientras|en cambio|pero|la otra|el otro|genesis|proceso de|formacion de)/,
          /\b(?:morin|uno|primero)\b.{0,85}\b(?:mientras que|en cambio|a diferencia de|pero|en tanto que)\b.{0,40}\b(?:v[yi]go|el otro|el segundo|la otra|interioriz)/,
          /\b(?:no son (?:lo mismo|sinonimos|equivalentes|identicos)|no (?:se )?(?:equivale|equivalen|confunden|identifican)|explican (?:cosas|procesos|problemas) diferentes|no describen el mismo proceso)/,
        ],
        tip: 'Marcá el límite de la analogía. Una teoría vincula parte y todo y la otra explica cómo se forma una función.',
      },
    ],
    conflicts: [
      /\b(?:hologramatico|morin)\b.{0,20}\b(?:describe exactamente las mismas etapas|es identico a|es lo mismo que|equivale exactamente a)\b.{0,45}\b(?:interiorizacion|internalizacion|v[yi]go)/,
      /\b(?:ambos|los dos|las dos teorias) (?:explican|dicen|describen) exactamente lo mismo/,
    ],
  },
  '8-16': {
    criteria: [
      {
        idea: 'El procesamiento de información incorpora operaciones o representaciones internas.',
        match: [
          /\b(?:incorpor|postul|introduc|reconoc|acept|propon|incluy|consider|estudi|model|aparec|agreg|explic)\w* .{0,52}\b(?:memoria|representacion|mediacion|operaciones internas|procesos (?:internos|mentales|cognitivos)|estructuras internas|simbolos|reglas sintacticas)/,
          /\b(?:procesamiento|cognitivismo|giro cognitivo|modelo cognitivo|computadora|metafora computacional|1956)\b.{0,74}\b(?:intern|mentales|representacion|simbol|memoria|mediacion|entrada y salida)/,
          /\b(?:procesos mentales|operaciones internas|representaciones|estructuras internas|procesos internos)\b.{0,47}\b(?:entrada|estimulo|respuesta|novedad|incorpor|aparec)/,
        ],
        tip: 'Precisá qué se incorpora al modelo, por ejemplo una operación de memoria entre entrada y salida.',
      },
      {
        idea: 'La explicación del aprendizaje conserva una lógica de asociaciones.',
        match: [
          /\b(?:manten|mantien|persis|sigui|sigue|continu|conserv|hered|permanec|retom|compart|queda|subsist|sobreviv|no abandona)\w* .{0,48}\b(?:asociacion|asociativ|asocian|asocia|vinculos elementales)/,
          /\b(?:asociacionis|asociativ|asociaciones|logica asociativa)\w* .{0,42}\b(?:mantien|persis|sigui|sigue|continu|conserv|hered|permanec|no desaparec)/,
          /\b(?:aprendizaje|adquisicion|aprende|aprender)\b.{0,55}\b(?:asociac|asociand|acumulacion de vinculos|asociar|enlaces elementales)/,
        ],
        tip: 'Mostrá qué supuesto se conserva al explicar que aprender es asociar elementos o acumular vínculos.',
      },
      {
        idea: 'Pozo cuestiona la ruptura total pese al cambio de modelo.',
        match: [
          /\b(?:no (?:fue|hay|hubo|es|supuso|implica|significa|se produjo)|cuestion|discut|rechaz|critic|relativiz|pone en duda)\w* .{0,36}\b(?:ruptura|revolucion|cambio total|quiebre|corte radical|abandono total)/,
          /\b(?:ruptura|revolucion|quiebre|cambio)\b.{0,22}\b(?:parcial|incomplet|relativ|limitad|no (?:fue|es|resulto) (?:total|complet|absolut|radical))/,
          /\b(?:aunque|pese a|a pesar de|si bien)\b.{0,108}\b(?:mantien|conserv|persist|acumulacion|asociacion|continuidad|sig[ua]e)/,
          /\b(?:modelo|lenguaje|metafora|marco|explicacion|teoria)\b.{0,64}\b(?:pero|sin embargo|aun asi)\b.{0,36}\b(?:sigue|mantien|continu|subsist|conserv|persist|no cambi)/,
          /\b(?:pozo|conductismo)\b.{0,72}\b(?:continuidad|no (?:hay|hubo) ruptura|revolucion parcial|coexisten cambios)/,
        ],
        tip: 'Tomá posición sobre 1956. Relacioná la novedad del modelo con el supuesto que mantiene para justificar el alcance del cambio.',
      },
    ],
    conflicts: [
      /\b(?:para pozo|segun pozo|pozo afirma que) (?:en 1956 |el cognitivismo )?(?:hubo|fue|supuso|represento) una (?:ruptura|revolucion) (?:total|absoluta|completa) con el conductismo/,
      /\b(?:se abandono|desaparecio|se elimino|se supero) (?:totalmente |por completo |definitivamente )el asociacionismo/,
      /\bbasta con .{0,72}\bmemoria\b.{0,48}\bpara superar necesariamente el asociacionismo/,
    ],
  },
}
