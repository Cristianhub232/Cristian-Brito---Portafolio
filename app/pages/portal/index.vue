<script setup lang="ts">
definePageMeta({ layout: 'portal', permiso: 'portal:ver' })
useSeoMeta({ title: 'Portal', robots: 'noindex, nofollow' })

type Resumen = {
  usuario: { nombre: string; rol: Rol }
  permisos: Permiso[]
  proyectos: { id: number; slug: string; nombre: string; cliente: string | null; estado: string; avance: number; finPrevisto: string | null }[]
  totales?: { archivos: number; documentos: number; usuarios: number; proyectosActivos: number }
  bitacora?: { accion: string; creadoEn: string; ip: string | null; nombre: string | null }[]
}
const { data, error } = await useFetch<Resumen>('/api/portal/resumen')
const fecha = (s: string) => new Date(s).toLocaleString('es-VE', { dateStyle: 'short', timeStyle: 'short' })
</script>

<template>
  <div>
    <div class="pt-top">
      <span class="eyebrow">Portal · Inicio</span>
      <NuxtLink class="lk" to="/" style="min-height:auto">Ver sitio público <Icono name="flecha" :size="16" /></NuxtLink>
    </div>
    <div class="pt-body">
      <p v-if="error" class="aviso" role="alert">No se pudo cargar el resumen: {{ error.statusMessage }}</p>
      <template v-else-if="data">
        <div style="display:flex;flex-direction:column;gap:8px">
          <h1 class="h2">Hola, {{ data.usuario.nombre.split(' ')[0] }}</h1>
          <p class="mut">{{ data.usuario.rol === 'admin' ? 'Tienes acceso completo al portal.' : 'Aquí ves los proyectos que tienes asignados.' }}</p>
        </div>

        <div v-if="data.totales" class="tarjetas">
          <div class="tarjeta"><span class="estado">Proyectos activos</span><b>{{ data.totales.proyectosActivos }}</b></div>
          <div class="tarjeta"><span class="estado">Archivos</span><b>{{ data.totales.archivos }}</b></div>
          <div class="tarjeta"><span class="estado">Documentos</span><b>{{ data.totales.documentos }}</b></div>
          <div class="tarjeta"><span class="estado">Usuarios</span><b>{{ data.totales.usuarios }}</b></div>
        </div>

        <section style="display:flex;flex-direction:column;gap:14px">
          <h2 class="h3">Proyectos</h2>
          <p v-if="!data.proyectos.length" class="mut">
            {{ data.usuario.rol === 'admin' ? 'Aún no hay proyectos. La gestión de proyectos llega en la siguiente fase.' : 'Todavía no tienes proyectos asignados.' }}
          </p>
          <table v-else class="tabla">
            <thead><tr><th>Proyecto</th><th>Cliente</th><th>Estado</th><th>Avance</th><th>Fin previsto</th></tr></thead>
            <tbody>
              <tr v-for="p in data.proyectos" :key="p.id">
                <td>{{ p.nombre }}</td><td>{{ p.cliente ?? '—' }}</td><td>{{ p.estado }}</td><td>{{ p.avance }} %</td><td>{{ p.finPrevisto ?? '—' }}</td>
              </tr>
            </tbody>
          </table>
        </section>

        <section v-if="data.bitacora" style="display:flex;flex-direction:column;gap:14px">
          <h2 class="h3">Actividad reciente</h2>
          <table class="tabla">
            <thead><tr><th>Fecha</th><th>Usuario</th><th>Acción</th><th>IP</th></tr></thead>
            <tbody>
              <tr v-for="(b, i) in data.bitacora" :key="i">
                <td class="mono">{{ fecha(b.creadoEn) }}</td><td>{{ b.nombre ?? '—' }}</td><td class="mono">{{ b.accion }}</td><td class="mono">{{ b.ip ?? '—' }}</td>
              </tr>
            </tbody>
          </table>
        </section>
      </template>
    </div>
  </div>
</template>
