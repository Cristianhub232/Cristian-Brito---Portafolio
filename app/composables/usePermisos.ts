/** Para mostrar u ocultar apartados en la interfaz según el rol del usuario. */
export function usePermisos() {
  const { user } = useUserSession()
  const puede = (p: Permiso) => tienePermiso(user.value?.rol, p)
  const esAdmin = computed(() => user.value?.rol === 'admin')
  return { puede, esAdmin }
}
