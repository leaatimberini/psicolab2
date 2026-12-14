# Arquitectura de PsicoLab II

## Aplicación

Next.js con App Router, React, TypeScript estricto y componentes accesibles propios. El diseño usa CSS adaptable, iconos Lucide, DM Sans servida localmente, ilustraciones WebP y SVG. La hoja de estilos respeta la reducción de movimiento del sistema y del perfil. Se priorizaron dependencias livianas y transiciones CSS.

El servidor genera la portada y accesos directos para estudiar, practicar, rendir, explorar el laboratorio y las historias, consultar la biblioteca, el tutor y el mapa. Se pueden compartir, por ejemplo, `/estudiar` y `/examenes`. El estado navegable de detalle usa fragmentos como `/#tema/5-16/3`, `/#historias/4` y `/#laboratorio/9`. Atrás y Adelante cambian la pantalla. Un fragmento válido prevalece sobre la página estática de entrada. Los destinos que requieren interacción usan componentes de cliente cargados bajo demanda. El proyecto no define endpoints de usuario.

## Contenido y extensión

- [Catálogo](../src/content/catalog.ts) normaliza las filas de los dos bloques de autoría. El esquema está en [schema.ts](../src/content/schema.ts). Los identificadores son módulo y posición dentro de él. Al agregar contenido, anexá las filas al final de su módulo para conservar los identificadores de los respaldos. Reordenar o eliminar exige migrar los identificadores.
- Las fichas incorporan un segundo ejemplo desde `examplesFirst.ts` y `examplesLast.ts`. Añadí la comparación de alternativas y la afirmación de verdadero o falso en `extra.ts`, las fuentes en el bloque correspondiente y las relaciones en `connections.ts`. Las guías por módulo viven en `guides.ts`. Al sumar un módulo, revisá también el directorio visual de símbolos, la distribución del plan y el orden de los ejes.
- [Banco](../src/lib/bank.ts) combina unidades redactadas, contrastes dirigidos y plantillas de presentación. El orden de alternativas en los exámenes se mezcla al inicio y se guarda. Las relaciones, casos y respuestas orales tienen archivos propios. Tras editar, regenerá la matriz y ejecutá los controles de la raíz.
- [Historias](../src/interactive/stories.ts) y [simulaciones](../src/interactive/labs.ts) contienen textos y decisiones. Para crear una historia con escenas ya disponibles, agregá su entrada y actualizá los límites del catálogo y las pruebas. La vista dibuja escenas SVG, ofrece transcripción y admite control de animación.
- La búsqueda normaliza tildes y ordena coincidencias en términos, autores y teoría. El tutor combina ese índice con respuestas predefinidas y un conjunto de vínculos revisables. Reconoce consultas sin coincidencia. No envía texto ni graba voz.

## Progreso y evaluación

El [motor](../src/lib/learning.ts) almacena el perfil versión 2 en `localStorage` por origen con la clave `psicolab-v2`. Se guardan automáticamente las respuestas del examen activo, marcas, reloj absoluto, orden de opciones, historial, programación de repasos, hitos, lectura y preferencias. Se conservan los 5.000 intentos y 200 resúmenes de examen más recientes. No se guardan conversaciones, los borradores de justificación de una lección ni las rondas incompletas de juegos. El perfil mantiene el último concepto para continuar estudiando. Usá una pestaña de estudio a la vez para evitar escrituras simultáneas.

La validación con Zod en modo sin compilación dinámica comprueba tipos, límites, identificadores, opciones, referencias de examen y versión. El importador admite hasta 8 MB y pide confirmación. Una copia ilegible detiene la escritura para evitar reemplazarla silenciosamente. La migración desde versión 1 completa los campos de plan, ruta e hitos. Ni el almacenamiento del navegador ni la PWA garantizan persistencia. El respaldo es un archivo local de texto sin cifrar.

Una lectura abre la exploración. Una respuesta correcta inicia el aprendizaje. Un fallo o una confianza baja priorizan el refuerzo. Comprensión requiere dos aciertos confiables separados por diez minutos. Consolidación requiere tres, al menos una aplicación y un intervalo de un día. Los errores reinician la secuencia relevante. El calendario mueve cada concepto por intervalos de diez minutos, uno, tres, siete y catorce días. Una fecha de examen cercana puede adelantarlos. La prioridad combina vencimiento y estado. No es un modelo clínico ni una estimación de probabilidad de aprobación.

Durante la práctica se ofrecen claves y explicación de alternativas. El simulacro reserva la devolución hasta la entrega. El [simulacro oral](ORAL.md) verifica el texto de acuerdo con tres criterios por pregunta y señala posibles contradicciones. Las demás respuestas de producción se contrastan con una rúbrica de atribución, explicación y justificación antes de que quien estudia asigne su valoración. Se calcula la proporción de aciertos sobre el total, con escala y objetivo configurables.

## Distribución y seguridad

La compilación genera un service worker con la lista de páginas estáticas y recursos propios, versionada con el identificador del build y el inventario de recursos. Solo una descarga completa termina la instalación. El worker sirve la versión activa, espera confirmación para actualizar una sesión abierta y retira cachés viejas de PsicoLab al activar. La navegación sin una copia disponible tiene una página de contingencia. Los enlaces bibliográficos se abren fuera de la caché.

Se aplican CSP de origen propio, restricciones de marcos, permisos, tipo de contenido y referente. La página estática permite scripts y estilos en línea necesarios para el arranque de Next y los estilos de progreso. Es una limitación frente a una CSP estricta con nonce. La evaluación dinámica queda fuera de las páginas de producción. Solo el worker de Vosk usa una política específica para sus enlaces de Emscripten. El permiso de micrófono se limita al origen propio y la solicitud comienza al pulsar el botón de grabación. El único script propio en línea tiene texto fijo y evita un destello de la portada en enlaces internos. El contenido ingresado se presenta mediante texto de React, sin evaluarlo como HTML. No hay credenciales, telemetría publicitaria ni almacenamiento remoto del perfil.
