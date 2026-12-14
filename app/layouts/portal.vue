<script setup lang="ts">
/** Layout del portal privado: barra lateral con los apartados que permite el rol. */
const { claro, alternar } = useTheme()
const { user, clear } = useUserSession()
const { puede } = usePermisos()
const route = useRoute()

const menu = computed(() => [
  { grupo: 'General' },
  { to: '/portal', label: 'Inicio', icono: 'tablero', exacto: true },
  { to: '/portal/proyectos', label: 'Proyectos', icono: 'carpeta', permiso: 'proyectos:ver' as Permiso },
  { to: '/portal/archivos', label: 'Archivos', icono: 'archivo', permiso: 'archivos:ver' as Permiso },
  { to: '/portal/documentacion', label: 'Documentación', icono: 'libro', permiso: 'docs:ver' as Permiso },
  { grupo: 'Administración', permiso: 'usuarios:gestionar' as Permiso },
  { to: '/portal/panel', label: 'Panel de proyectos', icono: 'tablero', permiso: 'panel:ver' as Permiso },
  { to: '/portal/usuarios', label: 'Usuarios y accesos', icono: 'usuarios', permiso: 'usuarios:gestionar' as Permiso }
].filter((i) => !i.permiso || puede(i.permiso)))

const activo = (to: string, exacto?: boolean) => (exacto ? route.path === to : route.path.startsWith(to))

async function salir() {
  await $fetch('/api/auth/logout', { method: 'POST' })
  await clear()
  await navigateTo('/login')
}
</script>

<template>
  <div class="page portal-page" :class="{ light: claro }">
    <div class="pt">
      <aside class="pt-side">
        <div class="marca">
          <NuxtLink class="logo" to="/" aria-label="Volver al sitio público"><span class="mg">CB</span></NuxtLink>
          <div style="display:flex;flex-direction:column"><b style="font-size:14px">Portal</b><small>Acceso privado</small></div>
        </div>
        <nav class="pt-nav" aria-label="Portal">
          <template v-for="(i, k) in menu" :key="k">
            <span v-if="'grupo' in i && i.grupo" class="grupo">{{ i.grupo }}</span>
            <NuxtLink v-else-if="i.to" :to="i.to" :class="{ on: activo(i.to, i.exacto) }"><Icono :name="i.icono!" :size="16" />{{ i.label }}</NuxtLink>
          </template>
        </nav>
        <div v-if="user" class="pt-user">
          <div style="display:flex;flex-direction:column;gap:4px"><b>{{ user.nombre }}</b><span class="mut" style="font-size:12.5px;overflow-wrap:anywhere">{{ user.email }}</span></div>
          <span class="rol" :class="user.rol">{{ ETIQUETA_ROL[user.rol] }}</span>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button class="tb" style="margin:0" type="button" aria-label="Cambiar tema" @click="alternar"><Icono name="luna" :size="15" />{{ claro ? 'oscuro' : 'claro' }}</button>
            <button class="tb" style="margin:0" type="button" @click="salir"><Icono name="salir" :size="15" />Salir</button>
          </div>
        </div>
      </aside>
      <div class="pt-main">
        <slot />
      </div>
    </div>
  </div>
</template>
