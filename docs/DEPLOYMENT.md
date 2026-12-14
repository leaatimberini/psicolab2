# Despliegue en Vercel

## Proyecto conectado

[Producción](https://psicolab2.vercel.app/) · [Repositorio](https://github.com/leaatimberini/psicolab2). La integración de Vercel se activó al enviar los cambios a la rama principal. La primera versión completa se comprobó en el dominio público el 14 de diciembre de 2026.

## Configuración

1. Usá la raíz del repositorio de PsicoLab II. En un proyecto nuevo, elegí **Add New → Project**, importá el repositorio y seleccioná **Next.js**. Para un proyecto ya enlazado, verificá que la rama de producción sea `main`.
2. Seleccioná Node.js 24.x. Conservá la detección del directorio de salida de Next.js. El comando de instalación reproducible es `npm ci`.
3. Configurá **Build Command** como `npm run build`. La segunda parte de ese script genera `public/sw.js` con las rutas y los nombres de los archivos de esta compilación. Ejecutar únicamente `next build` omitiría ese paso.
4. No se necesitan variables de entorno, bases de datos ni claves. Iniciá el despliegue o usá la integración Git ya conectada. Verificá el estado **Ready** y la URL asignada por Vercel. No publiques el PDF original.
5. Comprobá en la URL de producción que carguen la portada, `/estudiar`, `/videos`, `/practicar`, `/examenes`, `/sw.js`, `/manifest.webmanifest` y `/512.png`. Revisá una lección y un simulacro, recargá y comprobá que retenga la sesión.
6. En Configuración, esperá que el servicio local esté activo. Desconectá la red y recargá. Abrí las tarjetas, una historia y una videoclase. La narración y el video se intentan guardar al reproducirlos con conexión. Consultá [Multimedia](MULTIMEDIA.md) para ver los detalles. Al volver a conectarte, si se instaló una versión nueva, usá **Actualizar materiales**. Si la descarga inicial queda incompleta, volvé a entrar con conexión y espacio libre.

Para corregir un incidente se puede volver a una compilación anterior desde Deployments. Si un cambio modifica el esquema de progreso o los identificadores, verificá también el lector de respaldos de esa versión antes de revertir.

## Uso en dispositivos personales

La instalación requiere HTTPS o localhost y un navegador compatible. En iPhone y iPad usá Compartir y la opción para agregar a la pantalla de inicio. En Chrome o Edge, usá la opción de instalar cuando esté disponible. El área de almacenamiento puede variar entre navegador, instalación independiente, modo privado y dominio. Conviene hacer una copia desde Configuración antes de cambiar de origen.

Las páginas y recursos de estudio se descargan en el dispositivo. Las fuentes externas requieren conexión. Las cuotas y el desalojo de datos dependen del navegador y del almacenamiento libre. No se ofrece sincronización.

## Documentación de plataforma

- [Next.js en Vercel](https://vercel.com/docs/frameworks/full-stack/nextjs).
- [Guía oficial de PWA en Next.js](https://nextjs.org/docs/app/guides/progressive-web-apps).
- [Cuotas y política de almacenamiento de WebKit](https://webkit.org/blog/14403/updates-to-storage-policy/).
