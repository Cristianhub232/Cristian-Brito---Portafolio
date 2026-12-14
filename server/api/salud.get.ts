import { sql } from 'drizzle-orm'

/** Comprobación de salud para Docker / monitoreo. No expone detalles. */
export default defineEventHandler(async () => {
  const db = await useDB()
  await db.execute(sql`select 1`)
  return { ok: true }
})
