/**
 * Límite de intentos en memoria (suficiente para una sola instancia).
 * Si algún día corres varias réplicas, cámbialo por Redis o por la tabla bitacora.
 */
const intentos = new Map<string, { n: number; hasta: number }>()

export function limiteIntentos(clave: string, max = 5, ventanaMs = 15 * 60_000) {
  const ahora = Date.now()
  const r = intentos.get(clave)
  if (r && r.hasta > ahora && r.n >= max) {
    const min = Math.ceil((r.hasta - ahora) / 60_000)
    throw createError({ statusCode: 429, statusMessage: `Demasiados intentos. Prueba de nuevo en ${min} min.` })
  }
  return {
    fallo() {
      const act = intentos.get(clave)
      if (!act || act.hasta <= ahora) intentos.set(clave, { n: 1, hasta: ahora + ventanaMs })
      else act.n++
    },
    exito() { intentos.delete(clave) }
  }
}
