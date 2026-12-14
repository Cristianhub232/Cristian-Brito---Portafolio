export default defineEventHandler(async (event) => {
  const { user } = await getUserSession(event)
  await clearUserSession(event)
  if (user) await registrar(event, 'logout', user.id)
  return { ok: true }
})
