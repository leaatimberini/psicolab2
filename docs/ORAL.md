# Simulacro oral

## Cómo responder

1. Abrí el [simulacro oral](https://psicolab2.vercel.app/#examenes/oral) y elegí la cantidad de preguntas y el tiempo. Si ya tenés un examen activo se recupera primero.
2. Elegí **Grabar respuesta** y permití usar el micrófono. Al terminar, tocá **Detener grabación**. Podés escuchar la toma o borrarla para volver a grabar.
3. Tocá **Transcribir** y revisá en el recuadro los nombres, las negaciones y el vocabulario de la materia. Si ya hay texto, elegí si querés reemplazarlo, agregar la transcripción al final o descartarla. También podés escribir directamente, usar el dictado del teclado o completar a mano lo que falte.
4. Entregá el examen. En la revisión se muestran el texto recibido, una respuesta modelo y tres ideas por consigna. Cada idea incluye evidencia del texto o una pista para mejorar.

Solo el texto se califica. Si se agota el reloj se entrega lo escrito hasta ese momento. Una toma sin transcripción queda en blanco. La grabación se conserva temporalmente al cambiar de pregunta dentro del simulacro y se puede escuchar en la revisión. Se pierde al recargar, salir de la actividad o iniciar otro simulacro. El texto del simulacro activo se guarda en el navegador y forma parte de los respaldos exportados.

## Alcance de la corrección

Las 24 preguntas disponen de rúbricas específicas en [módulos 1 a 4](../src/content/oralFirst.ts) y [módulos 5 a 8](../src/content/oralLast.ts). El [verificador](../src/lib/oral.ts) normaliza mayúsculas, tildes y puntuación, y busca formas de explicar relaciones dentro de una o dos frases. Busca además errores frecuentes de la consigna. Un acierto requiere las tres ideas y ninguna contradicción detectada. Una respuesta parcial muestra qué revisar. Se conserva el mismo peso por pregunta que en el resto del simulacro.

La evaluación es orientativa. Una paráfrasis válida puede quedar sin detectar y una respuesta errónea puede reproducir expresiones esperadas. Conviene contrastar los fragmentos destacados con el modelo. Los textos vacíos, las copias literales de la pregunta y la antigua confirmación «Respondí en voz alta» no acreditan comprensión. El análisis no puntúa acento, pronunciación ni fluidez.

## Privacidad y funcionamiento

- La app solicita el [permiso del micrófono](https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/getUserMedia) únicamente al pulsar el botón de grabación. Se requiere un navegador compatible en HTTPS o localhost. Si el navegador carece de [MediaRecorder](https://developer.mozilla.org/en-US/docs/Web/API/MediaRecorder), permanece la entrada escrita.
- La app procesa el audio dentro de un worker en el dispositivo. No envía grabaciones ni transcripciones al servidor. El uso del dictado del teclado depende de los ajustes de cada dispositivo.
- La primera transcripción necesita conexión para obtener el motor y el modelo, unos 44 MB antes de la compresión de transporte. La descarga es opcional y queda fuera de la instalación inicial. El motor puede conservarse en la caché del navegador y el modelo se descomprime en IndexedDB. Si se borra el almacenamiento o faltan recursos, puede ser necesario volver a descargarlo o transcribir manualmente.
- Se distribuyen el worker de [Vosk Browser 0.0.8](https://github.com/ccoreilly/vosk-browser) y el [modelo español pequeño 0.42](https://alphacephei.com/vosk/models) con su [licencia](../public/voz/LICENSE.txt) y [créditos](../public/voz/NOTICE.txt). Para regenerar estos dos recursos ejecutá `python scripts/media/vosk.py` desde la raíz. El script comprueba los hashes de los originales y reempaqueta el modelo. La compilación de la web usa los archivos incluidos y no necesita Python.
- El encabezado de permisos habilita el micrófono en el mismo origen y conserva las restricciones de cámara y ubicación. Solo el script del worker de Vosk dispone de la excepción de evaluación dinámica que necesita Emscripten. Sus conexiones se limitan al propio origen. La política de las páginas de producción sigue excluyendo la evaluación dinámica de JavaScript.
