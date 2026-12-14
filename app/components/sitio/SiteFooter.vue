<script setup lang="ts">
const { perfil } = useContenido()
</script>

<template>
  <footer class="ft">
    <div class="wrap ft-in">
      <span>© {{ new Date().getFullYear() }} Ing. Cristian Giovanni Brito Arellano · Líder de Ciencia de Datos y TaxOps</span>
      <span>
        <NuxtLink to="/">Inicio</NuxtLink> · <NuxtLink to="/servicios">Servicios</NuxtLink> ·
        <NuxtLink to="/simulacion">Simulación</NuxtLink> · <NuxtLink to="/proyectos">Proyectos</NuxtLink> ·
        <NuxtLink to="/sobre-mi">Sobre mí</NuxtLink> · <NuxtLink to="/contacto">Contacto</NuxtLink> ·
        <a :href="perfil.linkedin" rel="noopener" target="_blank">LinkedIn</a> ·
        <NuxtLink to="/login">Acceso privado</NuxtLink>
      </span>
    </div>
  </footer>
</template>
