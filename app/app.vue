<script setup lang="ts">
// Plantilla del <title>: «Página · Cristian Brito». Va aquí y no en nuxt.config
// porque una función no se puede serializar en la configuración.
useHead({
  titleTemplate: (t?: string) => (t ? `${t} · Cristian Brito` : 'Cristian Brito · Ingeniero de datos')
})
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
