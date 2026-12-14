/**
 * Tema claro / oscuro. Se guarda en una cookie (no en localStorage) para que
 * el servidor pinte la clase correcta desde el primer HTML y no haya parpadeo.
 */
export function useTheme() {
  const tema = useCookie<'dark' | 'light'>('cb-theme', {
    default: () => 'dark',
    maxAge: 60 * 60 * 24 * 365,
    sameSite: 'lax'
  })
  const claro = computed(() => tema.value === 'light')
  const alternar = () => { tema.value = claro.value ? 'dark' : 'light' }
  return { tema, claro, alternar }
}
