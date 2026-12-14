# Roles y permisos

Todo se define en un solo archivo: `shared/utils/permisos.ts`. Lo usan el servidor (para decidir) y la interfaz (para mostrar u ocultar apartados).

## Dos niveles

**1. Rol → permisos.** Qué *tipo* de cosas puede hacer alguien.

| Permiso | Admin | Cliente |
|---|:-:|:-:|
| `portal:ver`: entrar al portal | ✔ | ✔ |
| `proyectos:ver`: ver sus proyectos | ✔ (todos) | ✔ (solo los asignados) |
| `archivos:ver`: ver y descargar archivos | ✔ | ✔ |
| `docs:ver`: leer documentación | ✔ | ✔ |
| `proyectos:gestionar` | ✔ | |
| `archivos:subir` · `archivos:borrar` | ✔ | |
| `archivos:privados`: tus archivos personales | ✔ | |
| `docs:editar` | ✔ | |
| `usuarios:gestionar` | ✔ | |
| `panel:ver`: panel de proyectos activos | ✔ | |
| `bitacora:ver` | ✔ | |

**2. Acceso por proyecto** (tabla `proyecto_accesos`). Un cliente solo ve los proyectos que le asignes y, dentro de cada uno, solo las secciones que le abras:

| Sección | Qué muestra |
|---|---|
| `resumen` | Estado general del proyecto |
| `avance` | Porcentaje de avance y entregables |
| `archivos` | Archivos del proyecto |
| `documentos` | Documentación del proyecto |

Ejemplo: a un cliente de SENIAT le das el proyecto «Tableros regionales» solo con `resumen` y `documentos`. Puede leer la documentación, pero no ve los archivos aunque su rol tenga `archivos:ver`.

## Cómo se usa en el código

En un endpoint de la API (servidor):

```ts
export default defineEventHandler(async (event) => {
  const user = await requirePermiso(event, 'archivos:ver')              // 401 o 403
  const id = Number(getRouterParam(event, 'id'))
  await requireAccesoProyecto(event, user, id, 'archivos')              // 404 si no es suyo
  // …consulta…
})
```

En una página del portal (navegador):

```ts
definePageMeta({ layout: 'portal', permiso: 'usuarios:gestionar' })  // la bloquea el middleware
const { puede, esAdmin } = usePermisos()                              // para ocultar botones
```

> Ocultar un botón no protege nada. Cada endpoint debe llamar a `requirePermiso`.

## Añadir un permiso

1. Añádelo a `PERMISOS` con su descripción.
2. Asígnalo en `PERMISOS_POR_ROL`. El admin recibe todos automáticamente.
3. Úsalo con `requirePermiso` en la API y, si corresponde, en el menú de `app/layouts/portal.vue`.

## Añadir un rol nuevo (por ejemplo, «colaborador»)

1. Añádelo a `ROLES`, `PERMISOS_POR_ROL` y `ETIQUETA_ROL`.
2. Añádelo al `enum` de la columna `rol` en `server/database/schema.ts`.
3. Actualiza el tipo `rol` en `shared/types/auth.d.ts`.
4. Ejecuta `npm run db:generate` y reinicia.

## Usuarios

- **El primer admin** se crea solo al arrancar, a partir de `NUXT_ADMIN_EMAIL` y `NUXT_ADMIN_PASSWORD`, si no existe ningún admin. Una vez creado, puedes borrar esas variables.
- **Los clientes** se crean desde *Portal → Usuarios y accesos* (fase 2). No hay registro abierto: solo entra quien tú das de alta.
- Desactivar un usuario (`activo = false`) le impide entrar sin borrar su historial.
