# PsicoLab II

**Aprendé, comprendé y conectá.** Herramienta independiente para preparar Teorías y Sistemas Psicológicos II. Está pensada para primer año de Psicología. No representa a la UAI ni garantiza una calificación.

[Abrir PsicoLab II](https://psicolab2.vercel.app/) · [Videoclases](https://psicolab2.vercel.app/videos) · [Estudiar](https://psicolab2.vercel.app/estudiar) · [Simulacros](https://psicolab2.vercel.app/examenes)

## Para empezar

Elegí **Empezar a estudiar** para recorrer una ficha con seis niveles o entrá en **Mi parcial** para indicar la fecha y el tiempo disponible. Después de estudiar, intentá recuperar las ideas sin mirar. En **Mi progreso** podés ver qué cuestiones necesitan repaso y por qué.

- Ocho módulos, 165 conceptos, dos ejemplos por ficha y una situación adicional de transferencia.
- Ocho [videoclases y audios](docs/MULTIMEDIA.md) con 40 escenas, subtítulos, pausas para pensar y un desafío por módulo. Las 165 fichas incluyen narración de la explicación y del ejemplo.
- Seis historias, ocho simulaciones y la tabla interactiva de mecanicismo y organicismo. Hay once juegos, incluidos los tres modos compartidos con el banco de preguntas.
- 916 consignas en siete tipos, 165 flashcards y diez modelos configurables del parcial completo. El [simulacro oral](docs/ORAL.md) ofrece grabación temporal, transcripción local editable y revisión automática de tres ideas por consigna. Las demás preguntas abiertas se revisan con modelos y autoevaluación.
- Tutor de consulta local, mapa, biblioteca imprimible, planificador, favoritos, temas de lectura y progreso en el navegador.

## Ejecución local

Se probó con Node.js 24 y npm. Desde la raíz del repositorio ejecutá los siguientes comandos.

```sh
npm ci
npm run dev
```

Abrí [la aplicación local](http://localhost:3000). Para comprobar el modo sin conexión usá la compilación de producción en lugar del servidor de desarrollo.

```sh
npm run build
npm start
```

El proyecto no necesita claves, APIs externas, base de datos ni archivo de variables de entorno. Usá el mismo navegador y origen para conservar tu progreso. En Configuración podés exportar un respaldo JSON antes de borrar datos, cambiar de dispositivo o pasar a otro dominio.

## Verificaciones

```sh
npx playwright install chromium firefox webkit
npm run lint
npm run typecheck
npm run test
npm run coverage:content
npm run build
npm run test:e2e
```

Playwright inicia el servidor de producción en el puerto 3139. La variable opcional `PW_PORT` permite usar otro puerto de pruebas. Para desarrollo local conviene separar el origen de las pruebas y el de uso personal.

## Documentación

- [Inventario y alcance](docs/INVENTARIO.md), [matriz por concepto](docs/CONTENT_COVERAGE.md) y [fuentes](docs/ACADEMIC_SOURCES.md).
- [Revisión académica](docs/ACADEMIC_VALIDATION.md), [auditoría de preguntas](docs/QA_PREGUNTAS.md) y [componentes interactivos](docs/QA_INTERACCIONES.md).
- [Arquitectura](docs/ARCHITECTURE.md), [arte](docs/ARTE.md), [pruebas y fases](docs/TEST_REPORT.md) y [publicación en Vercel](docs/DEPLOYMENT.md).

Las explicaciones y las referencias se contrastaron con el material aportado y fuentes académicas. No cuentan con validación docente de una comisión. El PDF de origen se conserva únicamente en el espacio de trabajo del estudiante.
