import { count, desc, eq, inArray } from 'drizzle-orm'

/** Datos de la portada del portal: lo que cada usuario puede ver según su rol. */
export default defineEventHandler(async (event) => {
  const user = await requirePermiso(event, 'portal:ver')
  const db = await useDB()
  const { proyectos, proyectoAccesos, archivos, documentos, usuarios, bitacora } = schema

  let lista
  if (user.rol === 'admin') {
    lista = await db.select().from(proyectos).orderBy(desc(proyectos.actualizadoEn))
  } else {
    const accesos = await db.select({ id: proyectoAccesos.proyectoId, secciones: proyectoAccesos.secciones })
      .from(proyectoAccesos).where(eq(proyectoAccesos.usuarioId, user.id))
    const ids = accesos.map((a) => a.id)
    lista = ids.length ? await db.select().from(proyectos).where(inArray(proyectos.id, ids)).orderBy(desc(proyectos.actualizadoEn)) : []
  }

  const res: Record<string, unknown> = {
    usuario: user,
    permisos: PERMISOS_POR_ROL[user.rol],
    proyectos: lista.map((p) => ({ id: p.id, slug: p.slug, nombre: p.nombre, cliente: p.cliente, estado: p.estado, avance: p.avance, finPrevisto: p.finPrevisto }))
  }

  if (user.rol === 'admin') {
    const [[a], [d], [u], ultimos] = await Promise.all([
      db.select({ n: count() }).from(archivos),
      db.select({ n: count() }).from(documentos),
      db.select({ n: count() }).from(usuarios),
      db.select({ accion: bitacora.accion, creadoEn: bitacora.creadoEn, ip: bitacora.ip, nombre: usuarios.nombre })
        .from(bitacora).leftJoin(usuarios, eq(bitacora.usuarioId, usuarios.id))
        .orderBy(desc(bitacora.creadoEn)).limit(8)
    ])
    res.totales = { archivos: a!.n, documentos: d!.n, usuarios: u!.n, proyectosActivos: lista.filter((p) => p.estado === 'activo').length }
    res.bitacora = ultimos
  }
  return res
})
