/**
 * Protege /portal en el navegador. La protección real está en la API
 * (server/utils/acceso.ts): esto solo evita mostrar pantallas vacías.
 */
export default defineNuxtRouteMiddleware((to) => {
  const { loggedIn, user } = useUserSession()

  if (to.path.startsWith('/portal')) {
    if (!loggedIn.value) return navigateTo({ path: '/login', query: { volver: to.fullPath } })
    const permiso = to.meta.permiso as Permiso | undefined
    if (permiso && !tienePermiso(user.value?.rol, permiso)) {
      throw createError({ statusCode: 403, statusMessage: 'No tienes acceso a este apartado' })
    }
  }

  if (to.path === '/login' && loggedIn.value) return navigateTo('/portal')
})
