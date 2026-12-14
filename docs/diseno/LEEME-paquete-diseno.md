# Portafolio de Cristian Brito · paquete del diseño

Exportado el 14/12/2026 desde el lienzo de Claude Design «Catálogo de servicios · Cristian Brito».

## Cómo verlo

Abre `sitio/index.html` con doble clic en Chrome, Edge, Safari o Firefox. No necesita servidor ni instalar nada. Las fuentes (Space Grotesk, Inter y JetBrains Mono) se cargan de Google Fonts, así que sin conexión verás fuentes de respaldo.

Todo funciona como en el lienzo: menú, visor de casos, pestañas de servicios, simulación de replicación, «sigue un dato» y botón de tema claro u oscuro.

## Qué hay en cada carpeta

| Carpeta | Contenido |
|---|---|
| `sitio/` | Versión navegable: 11 páginas HTML, `support.js` (un motor mínimo que interpreta el formato del diseño) y `assets/img/` con las 40 imágenes |
| `diseno-claude/project/` | Los archivos originales del lienzo (`*.dc.html` y `canvas.json`). Sus imágenes apuntan a `/_blob/...`, las rutas internas de Claude |
| `datos/contenido.json` | Todo el texto del sitio como datos: perfil, cifras, casos, servicios y sub-servicios, método, incidentes, fases y parámetros de la simulación. Es la base para el proyecto en Nuxt |
| `capturas/` | Captura completa de cada página, la simulación con un descuadre y la portada en tema claro |
| `referencia/simulacion-3d/` | La simulación 3D original del proyecto S00130, como referencia visual para el diagrama 3D. Lleva la marca de SIRUMATEK: **no publicarla tal cual** |
| `MEJORAS-Y-PLAN-NUXT.md` | Qué mejorar y cómo llevar todo a un proyecto Nuxt 3 |

## Páginas

| Archivo | Página |
|---|---|
| `index.html` | Inicio: nombre gigante, ficha, franja de datos en vivo, cifras, visor de casos, servicios y contacto |
| `Servicios.html` | 5 líneas de servicio con 40 sub-servicios en pestañas, más las modalidades |
| `Metodo.html` | Simulación de replicación en vivo, los 6 pasos, «sigue un dato», incidentes, ventanas y fases a producción |
| `Proyectos.html` | Los 5 casos (gobierno y startups) y otros proyectos |
| `Caso-*.html` | Una página por caso: SENIAT, SIRUMATEK, DataX, Levante y El Renglón |
| `Sobre-mi.html` | Perfil, trayectoria y herramientas |
| `Contacto.html` | WhatsApp y correo |

## Antes de publicar

- **Imágenes retenidas:** en `sitio/assets/img/` están las 9 capturas de SIRUMATEK con cifras reales (`sirumatek-01` a `sirumatek-09`) y el reporte de cierre de la ONT (`datax-03`). Ninguna página las usa. No las subas a un servidor público sin autorización del cliente.
- **Pendientes de contenido:** las casillas `[N]` y las marcas `[confirmar]` siguen en el texto. La lista completa está en `datos/contenido.json → pendientes` y en el plan de mejoras.
- **Zip de StarBI:** el paquete original trae `accesos.html` con claves reales. No se incluyó aquí, y no conviene compartirlo por canales abiertos.
