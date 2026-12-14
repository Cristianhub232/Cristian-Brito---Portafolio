# Arquitectura

## Vista general

```
                 ┌──────────── VPS (Docker) ────────────────────────────┐
 navegador ──►   │  Caddy :443  ──►  app (Nuxt/Nitro :3000)  ──►  db (PostgreSQL 17)
   HTTPS         │  certificados      │                                │
                 │  cabeceras         └──► volumen «archivos» (/app/storage)
                 └──────────────────────────────────────────────────────┘
```

Un solo proceso Nuxt sirve las dos partes:

- **Sitio público.** Las páginas se renderizan en el servidor (SSR), así que buscadores y redes sociales ven el HTML completo. Después la navegación es sin recarga y usa View Transitions. El contenido sale de `app/data/contenido.json` y **no toca la base de datos**: si PostgreSQL se cae, el portafolio sigue funcionando.
- **Portal privado.** Se entra por `/login`. Las páginas de `/portal/**` piden sus datos a `/api/portal/**`, y **cada endpoint comprueba la sesión y el permiso en el servidor**.

## Por qué cada pieza

| Pieza | Motivo |
|---|---|
| **Nuxt 4 con servidor**, no un sitio estático | El login, la base de datos y la subida de archivos necesitan un servidor. El plan original (`nuxi generate`) solo servía para la parte pública |
| **PostgreSQL + Drizzle** | El mismo motor que usas en tus otros proyectos (Levante, El Renglón). Drizzle es SQL tipado sin magia y genera migraciones legibles |
| **PGlite en desarrollo** | Es PostgreSQL de verdad, compilado a WASM: el mismo SQL y las mismas migraciones, sin instalar ni levantar Docker |
| **nuxt-auth-utils** | Guarda la sesión en una cookie sellada (cifrada y firmada), `httpOnly` y `sameSite=lax`. Las contraseñas se guardan con scrypt. No hay tabla de sesiones que mantener |
| **Archivos en disco** (`storage/`) | Es lo más simple. El volumen de Docker sobrevive a las actualizaciones y entra en el respaldo diario |
| **Caddy** | HTTPS automático y cabeceras de seguridad. Ya lo usas |
| **GSAP + Lenis** (del Scroll Saga Kit) | Scroll suave y animaciones ligadas al scroll. Se desactivan con `prefers-reduced-motion` |

## Flujo de una petición al portal

```
GET /portal/archivos
  └─ middleware/portal.global.ts      ¿hay sesión? si no → /login?volver=…
      └─ página pide /api/portal/…
          └─ requirePermiso(event, 'archivos:ver')          401 sin sesión · 403 sin permiso
              └─ requireAccesoProyecto(event, user, id, 'archivos')   404 si el cliente no tiene ese proyecto
                  └─ consulta a la base de datos
```

El middleware del navegador solo evita mostrar pantallas vacías. **La seguridad real está en la API.**

## Base de datos

Definida en `server/database/schema.ts`:

| Tabla | Para qué |
|---|---|
| `usuarios` | Correo (único, sin distinguir mayúsculas), nombre, hash de la contraseña, rol (`admin` o `cliente`), organización, activo y último acceso |
| `proyectos` | Proyectos que gestionas: estado (`propuesta`, `activo`, `pausado`, `cerrado`), avance de 0 a 100 y fechas. Alimentan el futuro panel |
| `proyecto_accesos` | Qué proyectos ve cada cliente y **qué secciones** de cada uno (`resumen`, `avance`, `archivos`, `documentos`) |
| `archivos` | Metadatos de cada archivo subido. Sin `proyecto_id` es un archivo personal tuyo. El archivo vive en `storage/<clave>` |
| `documentos` | Documentación en Markdown, propia o de un proyecto |
| `bitacora` | Inicios de sesión, intentos fallidos y cambios, con IP y fecha |

Para cambiar el esquema:

1. Edita `server/database/schema.ts`.
2. Ejecuta `npm run db:generate`, que crea `server/database/migraciones/000N_*.sql`. Revisa el SQL.
3. Reinicia la app: la migración se aplica sola (`server/utils/db.ts`).

## Seguridad implementada

- Las contraseñas se guardan con scrypt. La de arranque del admin debe tener al menos 12 caracteres.
- La cookie de sesión va sellada y es `httpOnly`, con duración de 8 horas.
- Hay un límite de intentos de login: 5 cada 15 minutos por IP y correo, y 20 por correo desde cualquier IP.
- Un correo inexistente tarda lo mismo que uno real, para que no se pueda averiguar qué correos están registrados.
- Un cliente que pide un proyecto ajeno recibe un 404, no un 403, para no revelar que el proyecto existe.
- `/portal`, `/login` y `/api` llevan `noindex` y están excluidos en `robots.txt`.
- Caddy añade HSTS, `nosniff`, `X-Frame-Options: DENY` y `Referrer-Policy`.
- PostgreSQL solo escucha en `127.0.0.1`.
- Las 10 capturas con cifras reales de clientes (SIRUMATEK y el reporte de la ONT) **no están en `public/`**. Siguen solo en el zip del diseño.

## Decisiones pendientes

- **Varias instancias.** El límite de intentos vive en memoria, lo cual basta con un solo contenedor. Si algún día escalas a varios, hay que moverlo a Redis o a la tabla `bitacora`.
- **2FA para el admin.** La sesión ya guarda `iniciadaEn` para poder añadir TOTP más adelante sin migrar.
