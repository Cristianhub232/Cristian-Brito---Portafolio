# Notas para Claude

Portafolio de Cristian Brito: sitio público + portal privado. Nuxt 4, PostgreSQL/Drizzle, nuxt-auth-utils. Todo el texto de la interfaz y los comentarios van en **español**.

- Lee `README.md` y `docs/ARQUITECTURA.md` antes de cambios grandes.
- Texto del sitio público: en `app/data/*.json`, nunca escrito a mano en los componentes.
- Estilos del diseño: `app/assets/css/diseno.css` (exportado del lienzo, scoped a `.page`). Los estilos nuevos van en `app/assets/css/app.css` o en `<style scoped>`.
- Componentes sin prefijo de carpeta (`pathPrefix: false`): los nombres deben ser únicos.
- Toda ruta de `server/api/portal/**` debe llamar a `requirePermiso` y, si toca un proyecto, a `requireAccesoProyecto`. Ocultar algo en la interfaz no basta.
- Cambios de esquema: edita `server/database/schema.ts` y ejecuta `npm run db:generate`. Nunca edites a mano una migración ya aplicada.
- Sin `NUXT_DATABASE_URL` la app usa PGlite en `.data/pglite`.
- No publiques en `public/` capturas con datos reales de clientes (ver `docs/CONTENIDO.md`).
