# Control del banco de preguntas

Revisión del 14 de diciembre de 2026. Se inspeccionó el banco que construye la aplicación en [bank.ts](../src/lib/bank.ts). La comprobación combina pruebas de integridad y una lectura cualitativa asistida. No equivale a validación docente ni a una calibración con estudiantes.

## Inventario observado

| Módulo | Opción múltiple | V/F | Desarrollo | Oral | Relación | Casos | Corrección de errores | Total |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 50 | 25 | 25 | 3 | 5 | 3 | 25 | 136 |
| 2 | 28 | 14 | 14 | 3 | 5 | 4 | 14 | 82 |
| 3 | 48 | 24 | 24 | 3 | 5 | 5 | 24 | 133 |
| 4 | 58 | 29 | 29 | 3 | 5 | 3 | 29 | 156 |
| 5 | 42 | 21 | 21 | 3 | 5 | 4 | 21 | 117 |
| 6 | 30 | 15 | 15 | 3 | 5 | 3 | 15 | 86 |
| 7 | 42 | 21 | 21 | 3 | 5 | 4 | 21 | 117 |
| 8 | 32 | 16 | 16 | 3 | 5 | 1 | 16 | 89 |
| **Total** | **330** | **165** | **165** | **24** | **40** | **27** | **165** | **916** |

Las 165 tarjetas y los diez modelos de examen se contabilizan por separado. Los 27 casos se dividen entre 25 escenarios hipotéticos y dos estudios con referencias enlazadas. El módulo de cada caso indica su concepto focal, aunque pueda requerir más de una perspectiva.

## Comprobaciones y correcciones

- Se contaron 916 identificadores y 916 enunciados distintos. La distribución por habilidad fue de 165 ítems de reconocimiento, 314 de comprensión, 360 de aplicación y 77 de integración y análisis. Son categorías didácticas propuestas, sin datos empíricos de dificultad.
- Cada una de las 330 preguntas de opción múltiple tiene cuatro alternativas distintas, una sola clave registrada y una explicación asociada a cada opción. Se comprobó que el nombre completo de la respuesta correcta, normalizado por tildes y puntuación, no aparece como subcadena del enunciado. Este control no detecta pistas parciales o semánticas.
- En la presentación predeterminada de práctica las claves se distribuyeron entre A, B, C y D en 86, 76, 88 y 80 ítems respectivamente. El examen vuelve a mezclar las alternativas al iniciarse y conserva ese orden en el respaldo.
- Los 165 conceptos tienen una selección de contrastes de su módulo, sin referencias a fichas inexistentes. Los ítems de atribución de aportes de 1956 usan investigadores como alternativas. Las consignas sobre niveles y procesos procuran delimitar si se pregunta por una categoría general o por un mecanismo particular.
- Una versión preliminar de V/F cruzaba definiciones afines, lo que podía confundir la actividad mediada con los instrumentos empleados. Se sustituyeron los cruces por 165 afirmaciones independientes con clave explícita, 82 verdaderas y 83 falsas. Los enunciados difieren del error frecuente y de la definición breve de cada ficha.
- Se revisaron los enunciados de aplicación con sus alternativas. Se precisó la consigna sobre Bohr para preguntar por el polo de la complejidad y evitar que pudiera interpretarse como una pregunta sobre la disyunción.

## Muestra de revisión conceptual

| Ítem | Criterio de decisión |
|---|---|
| ap-1-7 | El problema está en la insuficiencia de la deducción ante descripciones complementarias. Corresponde al polo lógico. |
| mc-2-3 | La expresión histórica del apunte cuestiona el aislamiento teórico. Se evita su uso como diagnóstico. |
| ap-3-18 | Incorporar un caso manteniendo el esquema permite distinguir asimilación de acomodación. |
| mc-4-5 | La simulación informática de una demostración lógica remite a Newell y Simon. |
| mc-5-4 | El indicador motor de la reflexología permite distinguir la propuesta de Bechterev del ejemplo salival de Pavlov. |
| ap-6-8 | Una discrepancia resistente con confianza en el marco todavía vigente permite identificar una anomalía. |
| ap-7-16 | La consigna pide la distancia entre desempeños, en vez de un nivel aislado. |
| ap-8-16 | En el modelo criticado por Pozo, cambiar el lenguaje e intercalar memorias puede conservar el asociacionismo. |

Para reproducir los controles unitarios del repositorio se ejecuta `npm run test`. El recuento adicional de claves, contrastes y cadenas se hizo importando `bank` con el ejecutor local `tsx`. Los modelos de desarrollo orientan la autoevaluación. Las 24 consignas orales usan [rúbricas locales](ORAL.md) para revisar las respuestas. Se probaron los modelos esperados, las respuestas correspondientes a otras preguntas, los errores de referencia y la confirmación vacía de la versión anterior. La equivalencia de otras respuestas razonables, la ambigüedad residual, la validez de los distractores con estudiantes y la correspondencia con una comisión concreta requieren revisión humana.
