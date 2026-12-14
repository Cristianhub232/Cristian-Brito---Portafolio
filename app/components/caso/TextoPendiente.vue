<script setup lang="ts">
/**
 * Texto con marcas de contenido pendiente: cada «[confirmar…]» se envuelve
 * en <span class="cf"> como en el diseño. El resto se muestra tal cual.
 */
const props = defineProps<{ text: string }>()
const partes = computed(() =>
  props.text
    .split(/(\[confirmar[^\]]*\])/)
    .filter(Boolean)
    .map((t) => ({ t, cf: t.startsWith('[confirmar') }))
)
</script>

<template>
  <template v-for="(p, i) in partes" :key="i"><span v-if="p.cf" class="cf">{{ p.t }}</span><template v-else>{{ p.t }}</template></template>
</template>
