import { z } from 'zod'
import { eq, sql } from 'drizzle-orm'

const cuerpo = z.object({
  email: z.string().trim().toLowerCase().email().max(200),
  password: z.string().min(1).max(200)
})

// Hash ficticio para que un correo inexistente tarde lo mismo que uno real
// (evita adivinar qué correos están registrados midiendo el tiempo).
let hashFicticio: Promise<string> | undefined

export default defineEventHandler(async (event) => {
  const { email, password } = await readValidatedBody(event, cuerpo.parse)
  const ip = getRequestIP(event, { xForwardedFor: true }) ?? 'desconocida'
  // Dos límites: por IP+correo (usuario que se equivoca) y por correo (ataque desde muchas IP).
  const limite = limiteIntentos(`login:${ip}:${email}`)
  const limiteCorreo = limiteIntentos(`login:${email}`, 20)

  const db = await useDB()
  const [u] = await db.select().from(schema.usuarios).where(sql`lower(${schema.usuarios.email}) = ${email}`)

  hashFicticio ??= hashPassword('contraseña-ficticia-para-igualar-tiempos')
  const valida = await verifyPassword(u?.hash ?? (await hashFicticio), password)

  if (!u || !valida || !u.activo) {
    limite.fallo()
    limiteCorreo.fallo()
    await registrar(event, 'login.fallido', u?.id ?? null, { email })
    throw createError({ statusCode: 401, statusMessage: 'Correo o contraseña incorrectos' })
  }

  limite.exito()
  limiteCorreo.exito()
  await setUserSession(event, {
    user: { id: u.id, email: u.email, nombre: u.nombre, rol: u.rol },
    iniciadaEn: Date.now()
  })
  await db.update(schema.usuarios).set({ ultimoAcceso: new Date() }).where(eq(schema.usuarios.id, u.id))
  await registrar(event, 'login', u.id)
  return { ok: true }
})
