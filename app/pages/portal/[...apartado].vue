<script setup lang="ts">
/**
 * Apartados del portal que aún no están construidos (fase 2).
 * Cada uno comprueba su permiso igual que lo hará la página definitiva.
 */
definePageMeta({ layout: 'portal' })

const route = useRoute()
const { puede } = usePermisos()
const clave = computed(() => ([] as string[]).concat(route.params.apartado as string | string[])[0] ?? '')

const APARTADOS: Record<string, { titulo: string; permiso: Permiso; descripcion: string }> = {
  proyectos: { titulo: 'Proyectos', permiso: 'proyectos:ver', descripcion: 'Ficha de cada proyecto con su estado, avance y entregables.' },
  archivos: { titulo: 'Archivos', permiso: 'archivos:ver', descripcion: 'Subida, carpetas y descarga de archivos por proyecto, más tu espacio personal.' },
  documentacion: { titulo: 'Documentación', permiso: 'docs:ver', descripcion: 'Documentación en Markdown por proyecto, con índice y buscador.' },
  panel: { titulo: 'Panel de proyectos', permiso: 'panel:ver', descripcion: 'Tu panel de control de proyectos activos: estado, fechas y alertas.' },
  usuarios: { titulo: 'Usuarios y accesos', permiso: 'usuarios:gestionar', descripcion: 'Alta de clientes, roles y qué secciones de cada proyecto ve cada uno.' }
}
const apartado = computed(() => APARTADOS[clave.value])
if (!apartado.value) throw createError({ statusCode: 404, statusMessage: 'Apartado no encontrado' })
if (!puede(apartado.value.permiso)) throw createError({ statusCode: 403, statusMessage: 'No tienes acceso a este apartado' })
useSeoMeta({ title: () => apartado.value?.titulo ?? 'Portal', robots: 'noindex, nofollow' })
</script>

<template>
  <div v-if="apartado">
    <div class="pt-top"><span class="eyebrow">Portal · {{ apartado.titulo }}</span></div>
    <div class="pt-body">
      <h1 class="h2">{{ apartado.titulo }}</h1>
      <HxFrame>
        <div style="padding:28px;border:1px solid var(--page-border);display:flex;flex-direction:column;gap:10px">
          <span class="spill" style="align-self:flex-start"><i style="background:var(--warn)" />En construcción · fase 2</span>
          <p class="mut">{{ apartado.descripcion }}</p>
          <p class="mut" style="font-size:14px">La base de datos y los permisos de este apartado ya existen. Falta la interfaz.</p>
        </div>
      </HxFrame>
    </div>
  </div>
</template>
