<script setup lang="ts">
/** Layout del sitio público: el contenedor .page lleva el tema y los tokens del diseño. */
const { claro } = useTheme()
</script>

<template>
  <div class="page" :class="{ light: claro }">
    <a class="saltar" href="#contenido">Saltar al contenido</a>
    <SiteHeader />
    <main id="contenido"><slot /></main>
    <SiteFooter />
  </div>
</template>
