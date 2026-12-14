<script setup lang="ts">
const { claro, alternar } = useTheme()
const route = useRoute()
const { loggedIn } = useUserSession()

const enlaces = [
  { to: '/', label: 'Inicio' },
  { to: '/servicios', label: 'Servicios' },
  { to: '/simulacion', label: 'Simulación' },
  { to: '/proyectos', label: 'Proyectos' },
  { to: '/sobre-mi', label: 'Sobre mí' },
  { to: '/contacto', label: 'Contacto' }
]

function activo(to: string) {
  if (to === '/') return route.path === '/'
  if (to === '/proyectos') return route.path.startsWith('/proyectos') || route.path.startsWith('/casos')
  return route.path.startsWith(to)
}
</script>

<template>
  <header class="hd">
    <div class="wrap hd-in">
      <NuxtLink class="logo" to="/" aria-label="Cristian Brito, inicio"><span class="mg">CB</span></NuxtLink>
      <nav class="nav" aria-label="Principal">
        <NuxtLink v-for="e in enlaces" :key="e.to" :to="e.to" class="l" :class="{ on: activo(e.to) }" :aria-current="activo(e.to) ? 'page' : undefined">{{ e.label }}</NuxtLink>
        <button class="tb" type="button" aria-label="Cambiar tema" @click="alternar">
          <Icono name="luna" :size="16" /><span>{{ claro ? 'oscuro' : 'claro' }}</span>
        </button>
        <NuxtLink class="tb tb-acceso" :to="loggedIn ? '/portal' : '/login'" :aria-label="loggedIn ? 'Ir al portal privado' : 'Acceso privado'" :title="loggedIn ? 'Portal' : 'Acceso privado'">
          <Icono name="candado" :size="16" />
        </NuxtLink>
      </nav>
    </div>
  </header>
</template>
