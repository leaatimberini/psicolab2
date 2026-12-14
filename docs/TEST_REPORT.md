# Informe de verificación y fases

Pruebas locales del 13 y 14 de diciembre de 2026 en Windows con Node.js 24.14.0 y npm 11.9.0. Se usaron dependencias fijadas por el archivo de bloqueo.

## Resultado local

| Verificación | Resultado |
|---|---|
| `npm run lint` | ESLint sin hallazgos |
| `npm run typecheck` | TypeScript estricto sin errores |
| `npm run test` | 32 pruebas aprobadas en Vitest |
| `npm run coverage:content` | 165 filas de contenido y 916 consignas |
| `npm run build` | Next.js 16.5.1 compiló la portada y nueve accesos directos. El worker incluyó 100 recursos en la compilación medida |
| `npm run test:e2e` | 39 pruebas aprobadas, trece por motor, en 1,2 minutos |
| `npm audit` | 0 vulnerabilidades notificadas en esta ejecución |

Se verificaron lecturas, marcadores, búsqueda con teclado, tarjetas, refuerzo, navegación narrativa, tabla y juegos, reloj y estado de exámenes guardados, entrega y rúbrica, temas visuales, concentración, importación válida e inválida y restablecimiento. Las pruebas de recarga sin conexión partieron de una instalación completa y recorrieron material diferido en cada motor. Se verificó el acceso directo a las nueve secciones y el regreso al inicio. En la producción inicial del 14 de diciembre, la portada y las ocho secciones dieron HTTP 200. Se verificaron una lección, un simulacro recuperado sin conexión y una tarjeta en Chromium a 390 píxeles. Se detectó que la estructura interna de Vercel omitía las rutas directas del inventario del worker. Se corrigió con una lista compartida entre las rutas estáticas y el empaquetado, y se volvió a probar la apertura directa de las ocho secciones sin conexión en los tres motores locales.

El [informe de componentes](QA_INTERACCIONES.md) detalla los recorridos aislados.

Los anchos de ventana fueron 320, 360, 375, 390, 414, 430, 768, 820, 1024, 1280, 1440 y 1920 píxeles CSS. Se comprobó el ancho del documento en doce vistas por tamaño en Chromium, Firefox y WebKit. Se inspeccionaron capturas del inicio, la lección, la historieta del señalamiento, el mapa y el tutor. Se ejecutó axe en Chromium en trece vistas con reglas WCAG 2 A, AA, 2.1 AA y 2.2 AA, además de controles de teclado en Firefox y WebKit. Los controles automáticos no certifican conformidad integral.

Se corrigieron el contraste del enlace principal de la lección, la compilación dinámica del validador bloqueada en Firefox y el cambio de altura al entrar directamente a una sección. La prueba sin conexión se sincroniza con el aviso de inicio completo. La navegación con teclado contempla que WebKit puede enfocar primero un botón. Al revalidar un recurso en caché Firefox puede reportar 304. Se valida también que la pantalla sea interactiva.

## Simulacro oral

Se probaron las 24 rúbricas con los modelos previstos, los modelos de otras consignas, las respuestas vacías, el texto de las preguntas, los errores del catálogo y la antigua confirmación de voz. Se comprobó el puntaje de un examen mixto y se incluyeron ensayos de paráfrasis e inversión de conceptos.

En Chromium y Firefox se inyectó una señal de voz sintética en un flujo de audio. Se usaron el grabador y el reconocedor reales. Se comprobó la separación por pregunta, el cierre del micrófono, la edición, la segunda transcripción sin conexión y el descarte del audio al recargar. También se probó Chromium con un dispositivo de captura simulado por el navegador. La compilación de WebKit para Windows no disponía de MediaRecorder. Allí se comprobó la alternativa escrita. En los tres motores se probaron los resultados y la recuperación del texto. No se utilizó el micrófono personal ni se midió la tasa de errores con voces de estudiantes.

## Videoclases y audios

Se verificó que FFmpeg decodificara los ocho MP4 y los 173 MP3 sin informar errores. Las pruebas de integridad contrastaron los 40 textos de subtítulos con los guiones, las marcas de tiempo y las referencias de los desafíos. Se revisaron visualmente las 40 láminas, el catálogo, el reproductor y la lectura con audio. La revisión auditiva fue por muestreo. No se verificó manualmente la pronunciación de cada palabra.

En Chromium, Firefox y WebKit se probaron el salto al ejemplo, la reproducción de audio y video, la velocidad, las láminas con movimiento reducido, la pausa antes del desenlace, los subtítulos, la comparación y el desafío. Las pruebas de Playwright simularon la desconexión tras escuchar un archivo y verificaron una respuesta parcial 206 y el salto a la quinta escena tras recargar. Se incluyó una solicitud de copia al iniciar la reproducción para los reproductores nativos que omiten el servicio local. La simulación no equivale a una prueba de conectividad física en un teléfono.

## Lighthouse móvil de la versión previa a las videoclases

Una ejecución por ruta sobre el servidor de producción local en localhost, Lighthouse 13.8.0 con Chromium 160 sin interfaz gráfica. Simulación de Moto G Power, 412 × 823, factor de escala 1,75, CPU ×4, RTT 150 ms y 1.638,4 kb/s de rendimiento de red simulado. Las lecturas corresponden a aperturas de página independientes.

| Página | Rendimiento | Accesibilidad | Buenas prácticas | LCP | CLS | TBT |
|---|---:|---:|---:|---:|---:|---:|
| / | 99 | 100 | 100 | 2,27 s | 0,0003 | 47 ms |
| /estudiar | 100 | 100 | 100 | 0,76 s | 0 | 1 ms |
| /practicar | 100 | 100 | 100 | 0,91 s | 0 | 4 ms |
| /examenes | 100 | 100 | 100 | 0,76 s | 0,0244 | 2 ms |

No hay datos de INP de campo. TBT es otra métrica de laboratorio. Los resultados no representan automáticamente a los usuarios de producción. No se dispuso de iPhone, iPad, tablet Android, Samsung Internet, Edge ni Safari de macOS físicos para estas comprobaciones. WebKit de Playwright no sustituye Safari real. Quedan pendientes la revisión con lectores de pantalla y la validación académica humana.

## Registro de ejecución

1. Análisis completado. Se revisaron las nueve páginas y se documentaron discrepancias y referencias incompletas.
2. Diseño completado. Se integraron la identidad visual, las ilustraciones y la navegación adaptable.
3. Base completada. Aplicación, guardado local, preferencias y respaldo.
4. Contenido completado para el alcance del resumen. Queda pendiente la revisión docente externa.
5. Interactividad implementada. Historias, simulaciones, juegos, mapa, tutor y casos.
6. Evaluación implementada. Banco, diez modelos, calificación, adaptación y planificación.
7. Optimización verificada en laboratorio. Continúa pendiente el contraste con dispositivos reales y datos de campo.
8. Auditoría automática y revisión visual completadas según el alcance indicado.
9. Compilación y preparación de Vercel completadas. El estado de publicación de cada revisión se comprueba en la integración de Git y en la URL de producción.
