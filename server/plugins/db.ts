// Conecta y migra al arrancar, para que el primer visitante no espere y los
// errores de configuración aparezcan en el log desde el inicio.
export default defineNitroPlugin(() => {
  useDB().catch((e) => console.error('[db] No se pudo conectar o migrar:', e))
})
