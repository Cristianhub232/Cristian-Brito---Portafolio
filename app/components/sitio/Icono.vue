<script setup lang="ts">
/** Iconos de trazo usados por el diseño (antes pegados como SVG en cada página). */
const props = withDefaults(defineProps<{ name: string; size?: number }>(), { size: 18 })
const paths: Record<string, string[]> = {
  flecha: ['M5 12h14', 'M13 6l6 6-6 6'],
  'flecha-izq': ['M19 12H5', 'M11 18l-6-6 6-6'],
  luna: ['M20 14.5A8 8 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z'],
  whatsapp: ['M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 21l2.1-5.4A8.4 8.4 0 1 1 21 11.5z'],
  candado: ['M6 11h12v10H6z', 'M8 11V7a4 4 0 0 1 8 0v4'],
  salir: ['M15 4h4v16h-4', 'M10 17l5-5-5-5', 'M15 12H3'],
  archivo: ['M14 3H6v18h12V7z', 'M14 3v4h4'],
  carpeta: ['M3 6h6l2 2h10v11H3z'],
  usuarios: ['M16 20v-1a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v1', 'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8', 'M22 20v-1a4 4 0 0 0-3-3.9', 'M16 3.1a4 4 0 0 1 0 7.8'],
  libro: ['M4 19V5a2 2 0 0 1 2-2h14v16H6a2 2 0 0 0-2 2', 'M20 19v2H6'],
  tablero: ['M3 3h8v8H3z', 'M13 3h8v5h-8z', 'M13 10h8v11h-8z', 'M3 13h8v8H3z'],
  correo: ['M3 5h18v14H3z', 'M3 6l9 7 9-7'],
  externo: ['M7 17L17 7', 'M8 7h9v9'],
  cerrar: ['M18 6L6 18', 'M6 6l12 12']
}
const d = computed(() => paths[props.name] ?? [])
</script>

<template>
  <svg :width="size" :height="size" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path v-for="(p, i) in d" :key="i" :d="p" />
  </svg>
</template>
