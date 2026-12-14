/**
 * Utilidades de autorización para las rutas de la API.
 *   const usuario = await requirePermiso(event, 'archivos:subir')
 *   await requireAccesoProyecto(event, usuario, proyectoId, 'archivos')
 */
import type { H3Event } from 'h3'
import type { User } from '#auth-utils'
import { and, eq } from 'drizzle-orm'

export async function requirePermiso(event: H3Event, permiso: Permiso): Promise<User> {
  const { user } = await requireUserSession(event)
  if (!tienePermiso(user.rol, permiso)) {
    throw createError({ statusCode: 403, statusMessage: 'No tienes permiso para esta acción' })
  }
  return user
}

/** El admin entra a todo; un cliente solo a sus proyectos y a las secciones que tenga abiertas. */
export async function requireAccesoProyecto(event: H3Event, user: User, proyectoId: number, seccion: SeccionProyecto) {
  if (user.rol === 'admin') return
  const db = await useDB()
  const [acceso] = await db.select().from(schema.proyectoAccesos)
    .where(and(eq(schema.proyectoAccesos.usuarioId, user.id), eq(schema.proyectoAccesos.proyectoId, proyectoId)))
  if (!acceso || !acceso.secciones.includes(seccion)) {
    // 404 y no 403: no revelar que el proyecto existe.
    throw createError({ statusCode: 404, statusMessage: 'No encontrado' })
  }
}

export async function registrar(event: H3Event | null, accion: string, usuarioId: number | null, detalle?: Record<string, unknown>) {
  try {
    const db = await useDB()
    const ip = event ? getRequestIP(event, { xForwardedFor: true }) ?? null : null
    await db.insert(schema.bitacora).values({ accion, usuarioId, detalle: detalle ?? null, ip })
  } catch (e) {
    console.error('[bitacora]', e)
  }
}
