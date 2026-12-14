<script setup lang="ts">
/**
 * Revelado letra a letra (clases .gw / .gg del diseño).
 * Cada letra recibe un retardo --dl = inicio + i·paso (ms).
 * Es decorativo: el texto accesible va en aria-label del contenedor.
 */
const props = withDefaults(defineProps<{ text: string; start?: number; step?: number }>(), {
  start: 150,
  step: 22
})

const palabras = computed(() => {
  let i = 0
  return props.text.split(' ').map((p) => [...p].map((ch) => ({ ch, dl: props.start + props.step * i++ })))
})
</script>

<template>
  <template v-for="(p, n) in palabras" :key="n">
    <template v-if="n > 0">{{ ' ' }}</template>
    <span class="gw" aria-hidden="true"><span v-for="(g, k) in p" :key="k" class="gg" :style="{ '--dl': g.dl + 'ms' }">{{ g.ch }}</span></span>
  </template>
</template>
