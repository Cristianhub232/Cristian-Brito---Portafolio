<script setup lang="ts">
import type { NuxtError } from '#app'
const props = defineProps<{ error: NuxtError }>()
const { claro } = useTheme()
const titulo = computed(() =>
  props.error.statusCode === 404 ? 'Página no encontrada' : props.error.statusCode === 403 ? 'Sin acceso' : 'Algo salió mal'
)
useSeoMeta({ title: titulo })
</script>

<template>
  <div class="page" :class="{ light: claro }">
    <SiteHeader />
    <section class="sec">
      <div class="wrap" style="display:flex;flex-direction:column;gap:18px;align-items:flex-start;min-height:50vh;justify-content:center">
        <span class="eyebrow">Error {{ error.statusCode }}</span>
        <h1 class="h1">{{ titulo }}</h1>
        <p class="lead mut">{{ error.statusMessage || error.message }}</p>
        <button class="btn" type="button" @click="clearError({ redirect: '/' })">Volver al inicio</button>
      </div>
    </section>
    <SiteFooter />
  </div>
</template>
