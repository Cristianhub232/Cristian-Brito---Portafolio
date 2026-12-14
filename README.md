# Portafolio · Cristian Brito

Sitio personal con dos caras:

| Parte | Ruta | Quién entra |
|---|---|---|
| **Portafolio público** | `/`, `/servicios`, `/simulacion`, `/proyectos`, `/casos/[slug]`, `/sobre-mi`, `/contacto` | Cualquiera |
| **Portal privado** | `/login` → `/portal/**` | Tú (admin) y los clientes a los que des acceso |

Stack: **Nuxt 4** (Vue 3 + TypeScript, con servidor), **PostgreSQL** con **Drizzle ORM**, sesiones con **nuxt-auth-utils**, animación con **GSAP + Lenis** (del Scroll Saga Kit). En producción corre en **Docker** detrás de **Caddy**.

---

## Arranque rápido (desarrollo)

```bash
npm install
cp .env.example .env          # y completa los valores (ver abajo)
npm run dev                   # http://localhost:3000
```

No hace falta Docker para desarrollar. Si `NUXT_DATABASE_URL` está vacío, la app usa **PGlite**, un PostgreSQL embebido que guarda sus datos en `.data/pglite`. Las migraciones se aplican solas al arrancar.

Variables mínimas en `.env`:

| Variable | Para qué |
|---|---|
| `NUXT_APP_SECRET` | Sella las cookies de sesión. Genera uno con `openssl rand -base64 32` |
| `NUXT_ADMIN_EMAIL` / `NUXT_ADMIN_PASSWORD` | Crean el primer administrador al arrancar si todavía no existe ninguno (contraseña de 12 caracteres o más) |

Para usar un PostgreSQL real en desarrollo:

```bash
docker compose up -d db
# en .env:  NUXT_DATABASE_URL=postgres://portafolio:<POSTGRES_PASSWORD>@localhost:5432/portafolio
```

## Scripts

| Comando | Qué hace |
|---|---|
| `npm run dev` | Servidor de desarrollo con recarga en caliente |
| `npm run build` | Compila para producción en `.output/` |
| `npm run preview` | Sirve la compilación de producción |
| `npm run typecheck` | Revisa los tipos de TypeScript |
| `npm run db:generate` | Crea una migración nueva tras cambiar `server/database/schema.ts` |
| `npm run db:studio` | Abre Drizzle Studio contra el PostgreSQL de `NUXT_DATABASE_URL` |

## Estructura

```
app/                      ← todo lo que corre en el navegador (y en SSR)
  pages/                  ← una página = una ruta
    index.vue  servicios.vue  simulacion.vue  proyectos.vue  sobre-mi.vue  contacto.vue
    casos/[slug].vue      ← los 5 casos, generados desde los datos
    login.vue
    portal/               ← área privada (layout «portal»)
  layouts/default.vue     ← cabecera + pie del sitio público
  layouts/portal.vue      ← barra lateral del portal, filtrada por permisos
  components/sitio/       ← piezas del diseño: HxFrame, GlyphText, Icono, cabecera, pie
  components/caso/        ← galería con visor ampliado y texto pendiente [confirmar]
  components/sim/         ← simulación de replicación
  composables/            ← useTheme, useContenido, usePermisos, useReplicationSim…
  data/contenido.json     ← el texto del sitio público (+ *-extra.json por página)
  assets/css/diseno.css   ← estilos del diseño aprobado (no editar a mano salvo ajustes)
  assets/css/app.css      ← estilos propios de la app (transiciones, portal, login)
  middleware/             ← protección de /portal en el navegador
server/                   ← API y base de datos (solo servidor)
  api/auth/               ← login y logout
  api/portal/             ← datos del portal (siempre comprueban permisos)
  database/schema.ts      ← tablas
  database/migraciones/   ← SQL generado por drizzle-kit
  utils/db.ts             ← conexión (PostgreSQL o PGlite) + primer admin
  utils/acceso.ts         ← requirePermiso, requireAccesoProyecto, bitácora
shared/utils/permisos.ts  ← roles y permisos (lo usan cliente y servidor)
public/img/               ← imágenes públicas
storage/                  ← archivos subidos al portal (fuera de git)
deploy/                   ← Caddyfile y script de respaldo
docs/                     ← documentación (empieza por docs/ARQUITECTURA.md)
```

## Documentación

| Documento | Contenido |
|---|---|
| [docs/ARQUITECTURA.md](docs/ARQUITECTURA.md) | Cómo encajan las piezas y por qué se eligieron |
| [docs/ROLES-Y-PERMISOS.md](docs/ROLES-Y-PERMISOS.md) | Roles, permisos, acceso por proyecto y cómo añadir uno nuevo |
| [docs/CONTENIDO.md](docs/CONTENIDO.md) | Cómo cambiar textos, casos, servicios e imágenes |
| [docs/DESPLIEGUE.md](docs/DESPLIEGUE.md) | Publicar en el VPS con Docker y Caddy, respaldos y actualizaciones |
| [docs/HOJA-DE-RUTA.md](docs/HOJA-DE-RUTA.md) | Qué está hecho y qué sigue |
| [docs/diseno/](docs/diseno/) | Capturas del diseño aprobado y el plan original de migración |

> **PGlite admite un solo proceso.** No arranques `npm run dev` y `npm run preview` a la vez sin `NUXT_DATABASE_URL`, porque ambos abrirían `.data/pglite`. Para usar los dos a la vez, levanta PostgreSQL con `docker compose up -d db`.
