# Hoja de ruta

## Fase 1 · Portafolio público y base del portal ✅ (14/12/2026)

- [x] Proyecto Nuxt 4 con el diseño aprobado: tokens, tema claro y oscuro (cookie, sin parpadeo) y fuentes autoalojadas.
- [x] Del Scroll Saga Kit: Lenis + GSAP, View Transitions y `useGsapContext`.
- [x] Rutas públicas: `/`, `/servicios`, `/simulacion`, `/proyectos`, `/casos/[slug]`, `/sobre-mi` y `/contacto`.
- [x] Contenido en `app/data/` (nada escrito a mano en los componentes de la portada).
- [x] Simulación de replicación 2D con su lógica en `useReplicationSim`.
- [x] PostgreSQL + Drizzle con migraciones automáticas; PGlite para desarrollar sin Docker.
- [x] Login con correo y contraseña, sesión sellada, límite de intentos y bitácora.
- [x] Roles `admin` y `cliente`, permisos y acceso por proyecto y sección (esquema y comprobaciones en servidor).
- [x] Portal: portada con resumen según el rol; los demás apartados están marcados «en construcción».
- [x] Docker Compose (app + PostgreSQL + Caddy), respaldo diario y documentación.

## Fase 2 · Portal funcional

- [ ] **Usuarios y accesos:** alta de clientes, activar y desactivar, cambiar contraseña, asignar proyectos y secciones.
- [ ] **Proyectos:** crear y editar, con estado, avance, fechas y cliente.
- [ ] **Archivos:** subida por proyecto y personal, carpetas, descarga autenticada (nunca como enlace público), límite de tamaño, lista blanca de tipos y SHA-256.
- [ ] **Documentación:** editor Markdown con vista previa, índice por proyecto y buscador.
- [ ] Cambio de contraseña por el propio usuario.

## Fase 3 · Tu panel de proyectos activos

- [ ] Vista de todos los proyectos activos: avance, fecha prevista, días sin actividad y alertas.
- [ ] Línea de tiempo de entregables.
- [ ] Opcional: leer tareas desde Odoo para no duplicar datos.

## Fase 4 · Pulido del sitio público (del plan de diseño)

- [ ] Escena 3D de replicación (three.js o TresJS), con respaldo 2D si no hay WebGL y carga diferida.
- [ ] `HeroSticky` y pasos fijados con ScrollTrigger en lugar de `animation-timeline` (que solo funciona en Chromium y Safari).
- [ ] SEO: sitemap, Open Graph por caso y datos estructurados `Person` y `ProfessionalService`.
- [ ] Imágenes WebP/AVIF con `@nuxt/image`.
- [ ] Lighthouse ≥ 90 en móvil.
- [ ] Contenido pendiente: ver [CONTENIDO.md](CONTENIDO.md#pendientes-de-contenido).

## Ideas

- 2FA (TOTP) para el admin.
- Enlaces de descarga temporales para compartir un archivo con alguien sin cuenta.
- Versión en inglés con `@nuxtjs/i18n`.
