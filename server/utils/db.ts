/**
 * Conexión a la base de datos.
 *  - Con NUXT_DATABASE_URL → PostgreSQL real (producción / Docker).
 *  - Sin ella → PGlite: PostgreSQL embebido en .data/pglite, para desarrollar sin Docker.
 * Al conectar se aplican las migraciones pendientes y se crea el primer admin.
 */
import { resolve } from 'node:path'
import { mkdirSync } from 'node:fs'
import type { PostgresJsDatabase } from 'drizzle-orm/postgres-js'
import * as schema from '../database/schema'

export type DB = PostgresJsDatabase<typeof schema>
export { schema }

const MIGRACIONES = resolve(process.cwd(), 'server/database/migraciones')

let conexion: Promise<DB> | undefined

async function conectar(): Promise<DB> {
  const { databaseUrl } = useRuntimeConfig()
  let db: DB

  if (databaseUrl) {
    const { default: postgres } = await import('postgres')
    const { drizzle } = await import('drizzle-orm/postgres-js')
    const { migrate } = await import('drizzle-orm/postgres-js/migrator')
    db = drizzle(postgres(databaseUrl, { max: 10 }), { schema })
    await migrate(db, { migrationsFolder: MIGRACIONES })
  } else {
    const dir = resolve(process.cwd(), '.data/pglite')
    mkdirSync(dir, { recursive: true })
    const { PGlite } = await import('@electric-sql/pglite')
    const { drizzle } = await import('drizzle-orm/pglite')
    const { migrate } = await import('drizzle-orm/pglite/migrator')
    const lite = drizzle(new PGlite(dir), { schema })
    await migrate(lite, { migrationsFolder: MIGRACIONES })
    db = lite as unknown as DB
    console.info('[db] PGlite embebido en .data/pglite (define NUXT_DATABASE_URL para usar PostgreSQL)')
  }

  await crearAdminInicial(db)
  return db
}

/** Devuelve la conexión (la crea en la primera llamada). */
export function useDB(): Promise<DB> {
  conexion ??= conectar().catch((e) => { conexion = undefined; throw e })
  return conexion
}

async function crearAdminInicial(db: DB) {
  const { adminEmail, adminPassword, adminNombre } = useRuntimeConfig()
  const { eq, count } = await import('drizzle-orm')
  const [fila] = await db.select({ n: count() }).from(schema.usuarios).where(eq(schema.usuarios.rol, 'admin'))
  if ((fila?.n ?? 0) > 0) return
  if (!adminEmail || !adminPassword) {
    console.warn('[db] No hay ningún administrador. Define NUXT_ADMIN_EMAIL y NUXT_ADMIN_PASSWORD y reinicia.')
    return
  }
  if (adminPassword.length < 12) {
    console.warn('[db] NUXT_ADMIN_PASSWORD debe tener al menos 12 caracteres. No se creó el administrador.')
    return
  }
  await db.insert(schema.usuarios).values({
    email: adminEmail.trim().toLowerCase(),
    nombre: adminNombre || 'Administrador',
    hash: await hashPassword(adminPassword),
    rol: 'admin'
  })
  console.info(`[db] Administrador inicial creado: ${adminEmail}`)
}
