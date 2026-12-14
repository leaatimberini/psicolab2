# Videoclases y audios de PsicoLab II

## Cómo estudiar

En [Videoclases](https://psicolab2.vercel.app/videos) hay ocho casos de entre 31 y 39 segundos. Cada uno tiene cinco escenas que se pueden recorrer con las flechas, las miniaturas o la transcripción. En las fichas, **Escuchar explicación** reproduce el texto sencillo y un ejemplo. **Escuchar ejemplo** salta a la segunda parte. Una marca lateral indica cuál de los dos fragmentos se está leyendo.

| Módulo | Caso | Pregunta para estudiar |
|---|---|---|
| Morin | La noche que se repite | ¿Cómo vuelve el efecto a modificar la causa? |
| Chamorro | El titular que viajó de más | ¿Qué cambia cuando se recupera el contexto? |
| Pozo, aprendizaje | ¿Una ballena es un pez? | ¿Alcanza con sumar ejemplos o cambia el criterio? |
| Pozo, cognición | La habitación china | ¿Seguir reglas demuestra que se entiende el significado? |
| Colombo | Cómo nace un gesto | ¿Qué papel tiene la interpretación del adulto? |
| Klimovsky y Kuhn | La órbita inesperada | ¿Qué diferencia una anomalía de una crisis? |
| Wertsch | Una pista para Sofía | ¿Qué revela la diferencia entre el desempeño solo y con ayuda? |
| Integración | ¿Cambió todo en 1956? | ¿Qué persiste bajo una metáfora diferente? |

La opción **Pausa para pensar** interrumpe la tercera escena con una pregunta de anticipación. **Compará dos escenas** muestra juntas dos láminas del caso y explica la relación. El desafío presenta una situación nueva. Su respuesta se registra en el concepto central y alimenta el repaso. Ver el video o escuchar una ficha no marca automáticamente el concepto como aprendido.

## Acceso y almacenamiento

Los archivos se sirven desde el mismo origen sin enviar datos a un servicio de voz. La reproducción empieza por decisión del estudiante. Con movimiento reducido se propone audio con imágenes fijas. En ambos modos hay control de velocidad, subtítulos sincronizados por escena, transcripción y selección manual de láminas. El texto y las ilustraciones se pueden consultar sin reproducir medios.

Al instalarse, el servicio local incluye las 40 láminas y los ocho archivos WebVTT. Los MP3 y MP4 se solicitan individualmente al reproducirlos. El servicio intenta guardar el archivo completo y admite peticiones parciales. Las cuotas, la compatibilidad del navegador y las actualizaciones pueden afectar el acceso sin conexión. Los navegadores que reproducen por fuera del servicio local pueden solicitar una copia adicional. Los archivos multimedia no forman parte del respaldo JSON de progreso.

## Producción de recursos

El material publicado ya incluye los archivos finales. Para instalar la aplicación o compilar en Vercel alcanza con las dependencias de Node.js. La generación siguiente es opcional y se ejecuta desde la raíz del proyecto.

1. Editá los guiones en `src/content/clips.ts`, el catálogo y, si corresponde, las ilustraciones de `src/media/ScenesA.tsx` y `ScenesB.tsx`. Las escenas usan formas vectoriales originales y un parámetro de tiempo de 0 a 1.
2. Ejecutá `npx tsx scripts/media/prepare.ts` para generar la entrada en `tmp/media/`.
3. Usá Python 3.11 con `piper-tts==1.9.1`, `onnxruntime` e `imageio-ffmpeg==0.8.2`. En `tmp/media/` colocá los archivos `es_AR-daniela-high.onnx` y `es_AR-daniela-high.onnx.json` del [directorio de la voz](https://huggingface.co/rhasspy/piper-voices/tree/main/es/es_AR/daniela/high).
4. Ejecutá `python scripts/media/voice.py`. Produce MP3 por concepto, WAV intermedios por clase, cortes en `audio.json` y `timing.json` y subtítulos WebVTT. La voz sintética puede variar entre ejecuciones y presentar imprecisiones de pronunciación.
5. Usá `npx tsx scripts/media/render.tsx --stills` para revisar las imágenes o `npx tsx scripts/media/render.tsx` para generar también las pistas MP3 de las clases y videos H.264 con audio AAC, 960 × 640 a 15 cuadros por segundo. Se puede indicar el número del módulo para regenerar un solo caso.
6. Volvé a comprobar el material y ejecutá las pruebas. El modelo, el entorno de Python y los archivos intermedios quedan fuera del repositorio.

## Créditos

Los guiones y casos son explicaciones didácticas basadas en los conceptos estudiados. Las voces se sintetizaron localmente con [Piper](https://github.com/OHF-Voice/piper1-gpl) y [Daniela, español argentino](https://huggingface.co/rhasspy/piper-voices/blob/main/es/es_AR/daniela/high/MODEL_CARD), entrenada por [larcanio](https://huggingface.co/larcanio/piper-voices). La ficha del modelo identifica el conjunto [OpenSLR 61](https://www.openslr.org/61/) y su licencia [Atribución-CompartirIgual 4.0 Internacional](https://creativecommons.org/licenses/by-sa/4.0/). No se distribuyen los pesos del modelo ni grabaciones del conjunto de entrenamiento.
