<script setup lang="ts">
/** Marco con cruces en las cuatro esquinas (clase .hx del diseño). */
defineProps<{ tag?: string }>()
</script>

<template>
  <component :is="tag || 'div'" class="hx">
    <span class="c tl" aria-hidden="true" /><span class="c tr" aria-hidden="true" />
    <span class="c bl" aria-hidden="true" /><span class="c br" aria-hidden="true" />
    <slot />
  </component>
</template>
