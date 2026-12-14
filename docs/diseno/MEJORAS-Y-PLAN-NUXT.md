# Mejoras y plan para llevar el portafolio a Nuxt 3

Este documento recoge todo lo que conviene mejorar ahora que el diseño está aprobado y pasa a ser un proyecto de código. Está ordenado de lo más importante a lo menos. El contenido ya está listo en `datos/contenido.json` y el diseño de referencia en `sitio/` y `capturas/`.

---

## 1. Por qué pasar a Nuxt

La versión de `sitio/` sirve para revisar y enseñar, pero tiene límites propios del formato del lienzo:

| Hoy (lienzo de Claude) | En Nuxt |
|---|---|
| Cabecera, pie y estilos copiados en cada una de las 11 páginas | Un `layout` y componentes reutilizables: un cambio se hace una sola vez |
| Las páginas de caso son archivos sueltos | Una sola ruta `/casos/[slug]` que se genera desde los datos |
| Al cambiar de página se recarga todo | Navegación sin recarga, con transición real entre páginas (View Transitions) |
| Animaciones de scroll solo con CSS | GSAP + ScrollTrigger + Lenis: secciones fijadas, recorridos con scrub y scroll suave |
| Diagrama de replicación en 2D | Escena 3D como la de la referencia, con tu paleta |
| Sin SEO por página ni imágenes optimizadas | `useHead`, Open Graph, sitemap y `@nuxt/image` (WebP/AVIF) |
| El texto vive dentro del HTML | El texto vive en datos (JSON o Nuxt Content) y se edita sin tocar componentes |

El **Scroll Saga Kit** (`kit/`, el zip de Huxley) ya trae resueltos Lenis, GSAP, View Transitions, `SplitGlyphs`, `HudFrame`, `BracketButton` y el carrusel. Lo recomendable es arrancar desde ese kit y vestirlo con este diseño.

---

## 2. Stack propuesto

- **Nuxt 3** (Vue 3, TypeScript) con `nuxi generate` → sitio estático.
- **Scroll y animación:** Lenis, GSAP y ScrollTrigger (los del kit).
- **3D:** three.js en un componente `<ClientOnly>`, o TresJS (`@tresjs/nuxt`) si prefieres escribir la escena en Vue.
- **Imágenes:** `@nuxt/image`.
- **Fuentes autoalojadas:** `@nuxtjs/google-fonts` con `download: true`, o los `.woff2` en `public/fonts`, para no depender de Google Fonts.
- **SEO:** `@nuxtjs/seo` (sitemap, robots, Open Graph y datos estructurados).
- **Contenido:** `data/*.ts` tipados, generados desde `contenido.json`. Si vas a añadir notas o artículos, mejor `@nuxt/content`.
- **Analítica sin cookies (opcional):** Umami o Plausible.

### Estructura sugerida

```
portafolio/
├── nuxt.config.ts
├── app.vue
├── assets/css/
│   ├── tokens.css          ← colores (oscuro y claro), tipografías, tiempos
│   └── base.css            ← rejilla de fondo, utilidades, reduced-motion
├── layouts/default.vue     ← cabecera (monograma CB + menú), pie y fundido de entrada
├── components/
│   ├── ui/HudFrame.vue        ← cruces en las esquinas (del kit)
│   ├── ui/BracketButton.vue   ← [ BOTÓN ] con parpadeo (del kit)
│   ├── ui/SplitGlyphs.vue     ← revelado letra a letra (del kit)
│   ├── ui/Eyebrow.vue · StatBand.vue · SectionHeader.vue
│   ├── home/Wordmark.vue      ← «BRITO.» gigante que se encoge al bajar
│   ├── home/ProfileCard.vue
│   ├── home/LivePipeline.vue  ← franja de datos en vivo
│   ├── home/CaseVisor.vue     ← visor con miniaturas (base: CharacterCarousel del kit)
│   ├── services/ServiceTabs.vue
│   ├── sim/ReplicationSim.vue ← consola de la simulación (2D)
│   ├── sim/ReplicationScene3D.client.vue ← escena 3D
│   ├── sim/DataTrace.vue      ← «sigue un dato»
│   ├── method/PipelineSteps.vue · IncidentCards.vue · PhaseTimeline.vue
│   └── case/CaseHero.vue · CaseGallery.vue · ArchitectureFlow.vue
├── composables/
│   ├── useReplicationSim.ts   ← lógica de la simulación, sin interfaz
│   ├── useTheme.ts            ← tema claro u oscuro con localStorage
│   └── useGsapContext.ts      ← del kit
├── data/
│   ├── perfil.ts · casos.ts · servicios.ts · metodo.ts · simulacion.ts
├── pages/
│   ├── index.vue · servicios.vue · simulacion.vue · proyectos.vue
│   ├── casos/[slug].vue · sobre-mi.vue · contacto.vue
└── public/img/ · public/fonts/
```

### Mapa de páginas

| Hoy | Ruta en Nuxt |
|---|---|
| `index.html` | `/` |
| `Servicios.html` | `/servicios` |
| `Metodo.html` | `/simulacion` (o `/metodo`) |
| `Proyectos.html` | `/proyectos` |
| `Caso-seniat.html` … | `/casos/seniat`, `/casos/sirumatek`, `/casos/datax`, `/casos/levante`, `/casos/el-renglon` |
| `Sobre-mi.html` | `/sobre-mi` |
| `Contacto.html` | `/contacto` |

---

## 3. El diagrama de replicación «tal como la foto» (prioridad alta)

**Objetivo:** que la página de simulación tenga la escena 3D de la referencia (`referencia/simulacion-3d/simulacion.html`), pero con tu identidad, sin la marca del cliente y con la lógica de escenarios que ya tiene la versión 2D.

### Qué conservar de la referencia

- La escena isométrica: rejilla en el suelo, nodos como cajas con borde y etiquetas flotantes.
- Las capas, de izquierda a derecha:
  - fuentes (núcleo, plataformas web, referencias y lote);
  - réplica en esquemas espejo;
  - integración;
  - DWH_MART;
  - Metabase y StarBI;
  - Brechas y Ficha 360;
  - una capa transversal con roles, job de refresco y control de calidad.
- Las partículas que viajan por las líneas (cambio replicado, carga por lote, integración, consulta y dato seguido), con su leyenda de colores.
- Los controles de cámara: rotar, mover, recorrido automático, pantalla completa y zoom.
- El recorrido guiado de 7 pasos y el modo «seguir un dato» con la cámara siguiendo la partícula.
- Los paneles laterales: métricas en vivo, acumulado del almacén, estado del job, servicios y bitácora.

### Qué cambiar

1. **Marca:** quitar los logos de SIRUMATEK y StarBI de la cabecera y del sitio público. Usar el monograma CB y tu paleta (fondo `#0A0B0D`, acento `#FF5B37`, texto `#ECEEF1`). En la referencia, los colores salen de variables CSS que lee la función `col(token)`: basta con cambiar esas variables.
2. **Nombres genéricos:** «Núcleo tributario», «Portal web municipal», etc., como en la versión 2D. Mostrar «SIGAT» o nombres de esquemas reales solo con permiso.
3. **Un solo estado para todo:** mover la lógica a `useReplicationSim.ts`, para que la escena 3D, los paneles y la versión 2D compartan el mismo estado. Hoy la lógica de la 2D está en el bloque `<script type="text/x-dc">` de `sitio/Metodo.html`: se puede copiar casi tal cual.
4. **Respaldo sin WebGL:** si el navegador no tiene WebGL, si el móvil es de gama baja o si el usuario pidió reducir el movimiento, mostrar el diagrama 2D. La consola 2D actual sirve exactamente para eso.
5. **Carga diferida:** three.js pesa ~600 KB. Cargarlo solo en `/simulacion` y cuando la escena entra en pantalla (`IntersectionObserver` y `defineAsyncComponent`).
6. **Rendimiento:** limitar el `devicePixelRatio` a 1,5, detener el render cuando la pestaña no está visible y usar `InstancedMesh` para las partículas.

### Lógica de la simulación (la que ya existe en 2D)

```ts
// composables/useReplicationSim.ts — esqueleto
export type Escenario = 'dia' | 'noche' | 'mes'
export function useReplicationSim() {
  const s = reactive({
    corriendo: true, cortada: false, rafaga: false, descuadre: 0,
    escenario: 'dia' as Escenario, dia: 12, minuto: 600,
    pendientes: 0, frescura: 0.2, aplicadas: 0,
    fuentes: [251, 108, 271, 167, 42], historico: [] as number[],
    job: 100, lote: 100, padron: 100, corte: '03:00', vistas: 37, bitacora: [] as Linea[],
  })
  // tick cada 1 s = 1 minuto simulado
  //  - caudal = base × (0,25 de noche | 0,5 recálculo | 1) × (5 si ráfaga) × ruido ±15 %
  //  - capacidad de aplicación = 1.400 filas/s; lo que excede va a la cola
  //  - réplica cortada: todo va a la cola, la frescura sube 60 s por tick
  //  - descuadre: 6 ticks con la vista retenida (36/37), 3 re-sincronizando y luego publicada
  //  - noche: lote 0→100 % y, a partir de las 03:00, job 0→100 % → nuevo corte
  //  - mes: padrón 0→100 % (30 M filas) → «Brecha 1 recalculada»
  const timer = useIntervalFn(tick, 1000) // @vueuse/core
  return { s, cortar, rafaga, provocarDescuadre, escenario, pausar }
}
```

### Mejoras a la simulación

- Velocidad de 0,5×, 1× y 3×, como en la referencia.
- Calendario del mes: clic en el día 1 para el recálculo y arrastre de la hora.
- «Seguir un dato» dentro de la escena: la partícula rosa recorre el camino y cada parada abre su ficha (hoy esa parte vive aparte, en la sección `DataTrace`).
- Interruptores por fuente («Fuentes conectadas: 10 de 11») para mostrar qué pasa si una fuente se desconecta.
- Región `aria-live` que anuncie los cambios de estado («Réplica cortada»), sin leer la bitácora entera.
- Enlace compartible con el escenario en la URL (`/simulacion?escenario=noche&incidente=corte`).

---

## 4. Movimiento y transiciones (del kit de Huxley)

| Efecto | Estado actual | En Nuxt |
|---|---|---|
| Fundido entre páginas | Solo un fundido desde negro al cargar | View Transitions del kit (`experimental.viewTransition` y `::view-transition-*`): fundido a negro al salir y revelado al entrar |
| Revelado letra a letra | Hecho con CSS al cargar | `SplitGlyphs` del kit: se dispara al entrar en pantalla, con parpadeo y destello en el acento |
| Nombre gigante | Se encoge con `animation-timeline: scroll()`, que solo funciona en Chromium y Safari | `HeroSticky` del kit: fijado con ScrollTrigger y con scrub, en todos los navegadores |
| Recorrido de 6 pasos | Diagrama fijo con `position: sticky` y paso activo calculado por scroll | ScrollTrigger con `pin`: el diagrama queda fijo y la línea de flujo se dibuja conforme bajas |
| Visor de casos | Barrido con `clip-path` | Igual, más teclas ← → limitadas al visor y deslizamiento táctil |
| Scroll | Nativo | Lenis con `lerp ≈ 0,1`, y siempre desactivado con `prefers-reduced-motion` |

Regla de tono: nada de glitch ni de parpadeos en bucle. Un solo revelado por título, botones que parpadean solo al pasar el cursor y transiciones de 600 a 800 ms. Eso mantiene el aire Huxley sin perder seriedad.

---

## 5. Contenido que falta (bloquea publicar)

| Pendiente | Dónde aparece |
|---|---|
| Fechas reales de cada caso: SENIAT (hoy 2023 – 2026), SIRUMATEK (oct – dic 2026) y DataX (2025 – hoy) | Fichas de caso y Sobre mí |
| SIRONT v1: confirmar 15 módulos y 43 M de planillas | Caso DataX |
| Cifras de impacto de las casillas `[N]`: expedientes conciliados con DataX, gerencias que usan los tableros del SENIAT, documentos registrados en Levante y consultas a la API de El Renglón | Cifras de cada caso |
| Permiso del cliente para las 10 capturas retenidas, o capturas con cifras difuminadas | Galerías de SIRUMATEK y DataX |
| Capturas de DataX v4 | Caso DataX |
| 1 o 2 testimonios de clientes o jefes | Inicio y Sobre mí |
| Decidir si la web se firma «Cristian Brito · Datax» | Monograma, título y portada |
| **Foto rectangular** de buena resolución: la actual viene recortada en círculo de LinkedIn (284 px) y deja esquinas oscuras en la ficha | Ficha de perfil |

---

## 6. Calidad, SEO y accesibilidad

- **SEO por página:** título y descripción propios con `useSeoMeta`, imagen Open Graph por caso (se puede generar con `nuxt-og-image`) y datos estructurados `Person` y `ProfessionalService` (Caracas, servicios y enlaces a LinkedIn y WhatsApp).
- **Idioma:** `lang="es"` y, si buscas clientes fuera de Venezuela, una versión en inglés con `@nuxtjs/i18n`. El contenido ya está separado en datos, así que traducir es duplicar los JSON.
- **Imágenes:** pasar las capturas a WebP o AVIF con `srcset`, carga diferida y `width`/`height` fijos para que la página no salte. Las capturas de tableros se ven mejor con un zoom al hacer clic (lightbox) que al tamaño de la galería.
- **Contraste:** el gris secundario `#9BA2AD` sobre `#0A0B0D` cumple (≈ 7:1). Revisar el acento `#FF5B37` en textos pequeños del tema claro: ahí se usa `#C9381A`, que cumple 4,5:1.
- **Teclado:** el visor, las pestañas y la simulación ya usan botones reales. Faltan las flechas en el visor y un foco visible coherente en todo.
- **Movimiento reducido:** respetar `prefers-reduced-motion` en Lenis, GSAP, el 3D, los glifos y el fundido.
- **Rendimiento objetivo:** Lighthouse ≥ 90 en móvil; la primera pantalla sin three.js ni GSAP pesados.

---

## 7. Contacto

- El botón de WhatsApp ya lleva un mensaje precargado: `https://wa.me/584241792088?text=…`. Se puede variar el texto según la página: «Vi el caso DataX…», «Vi la simulación…».
- Botón flotante de WhatsApp en móvil.
- Formulario opcional: si en el futuro quieres recibir solicitudes estructuradas, una ruta `server/api/contacto.post.ts` que envíe correo (Resend o SMTP), con un campo trampa y límite de envíos contra spam.
- CV descargable en PDF desde Sobre mí.

---

## 8. Despliegue

Ya trabajas con Docker y Caddy, así que lo más simple es:

```bash
npx nuxi generate                 # genera .output/public (HTML estático)
```

```Caddyfile
cristianbrito.dev {               # dominio de ejemplo
  root * /srv/portafolio
  file_server
  encode zstd gzip
  header Cache-Control "public, max-age=31536000, immutable" /_nuxt/*
}
```

Otras opciones sin servidor: Cloudflare Pages, Netlify o Vercel (los tres aceptan `nuxi generate`). Conviene registrar un dominio propio, por ejemplo `cristianbrito.dev` o `datax.com.ve` si decides firmar como Datax.

---

## 9. Deudas que detecté en el diseño actual

1. **Alturas fijas de los marcos del lienzo:** en Nuxt desaparecen.
2. **Estilos repetidos en cada página** (~40 KB de CSS por página): en Nuxt van una sola vez en `assets/css`.
3. **Clases con nombres genéricos que chocan** (ya me pasó con `.stop`): usar estilos con ámbito (`<style scoped>`) o un prefijo por componente.
4. **Iconos en SVG pegados en el HTML:** pasarlos a `nuxt-icon` (Lucide o Tabler) o a un sprite.
5. **Fechas, cifras y nombres escritos en el texto:** todo debe venir de `data/` para cambiarlo en un solo lugar.
6. **Los carriles de partículas en 2D son cortos** (46 px) y los puntos se ven juntos. En la versión 3D, o con un SVG con `offset-path`, el flujo se verá continuo.
7. **El modo claro se diseñó después del oscuro:** revisarlo página por página.

---

## 10. Hoja de ruta sugerida

| Fase | Entregable | Criterio de salida |
|---|---|---|
| 0 · Base | Proyecto Nuxt desde el kit, tokens de color y tipografía, layout, cabecera, pie y tema | Las 7 rutas navegan con transición |
| 1 · Contenido | `data/` generado desde `contenido.json`; Inicio, Servicios, Proyectos, Sobre mí, Contacto y `/casos/[slug]` | El texto coincide con `sitio/` y no hay texto escrito a mano en componentes |
| 2 · Simulación 2D | `useReplicationSim` y `ReplicationSim.vue`, «sigue un dato», pasos fijados con ScrollTrigger | Mismo comportamiento que `sitio/Metodo.html` |
| 3 · Escena 3D | `ReplicationScene3D` con tu paleta, recorrido guiado y respaldo 2D | 60 fps en un portátil normal; respaldo 2D sin WebGL |
| 4 · Pulido | SEO, Open Graph, imágenes optimizadas, accesibilidad y analítica | Lighthouse ≥ 90 en móvil |
| 5 · Publicación | Dominio, despliegue con Caddy o Cloudflare y contenido pendiente completado | Pendientes de la sección 5 resueltos y capturas autorizadas |

---

## 11. Ideas para después

- **Página de producto Datax:** DataX como producto propio, con su propia ficha comercial.
- **Calculadora de alcance:** «¿Cuántas fuentes y tablas tienes?» → estimación orientativa del proyecto y botón a WhatsApp.
- **Notas técnicas:** artículos cortos (CDC con Debezium, vistas materializadas en Oracle, brechas fiscales) para posicionarte en buscadores.
- **Versión en inglés** para clientes fuera de Venezuela.
- **Tablero público de ejemplo** con datos inventados (por ejemplo, en Metabase), enlazado desde Servicios.
