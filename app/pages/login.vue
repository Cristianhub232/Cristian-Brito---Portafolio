<script setup lang="ts">
useSeoMeta({ title: 'Acceso privado', robots: 'noindex, nofollow' })

const route = useRoute()
const { fetch: refrescarSesion } = useUserSession()
const form = reactive({ email: '', password: '' })
const error = ref('')
const enviando = ref(false)

async function entrar() {
  error.value = ''
  enviando.value = true
  try {
    await $fetch('/api/auth/login', { method: 'POST', body: form })
    await refrescarSesion()
    const volver = typeof route.query.volver === 'string' && route.query.volver.startsWith('/portal') ? route.query.volver : '/portal'
    await navigateTo(volver)
  } catch (e: any) {
    error.value = e?.data?.statusMessage || e?.statusMessage || 'No se pudo iniciar sesión'
    form.password = ''
  } finally {
    enviando.value = false
  }
}
</script>

<template>
  <section class="login">
    <HxFrame class="login-caja">
      <div style="display:flex;flex-direction:column;gap:10px">
        <span class="eyebrow">Acceso privado</span>
        <h1 class="h2">Entrar al portal</h1>
        <p class="mut" style="font-size:15px">Para clientes con proyecto activo. Si necesitas acceso, <NuxtLink to="/contacto" class="lk" style="min-height:auto;display:inline">escríbeme</NuxtLink>.</p>
      </div>
      <form novalidate @submit.prevent="entrar">
        <div class="campo">
          <label for="email">Correo</label>
          <input id="email" v-model="form.email" type="email" autocomplete="username" required autofocus>
        </div>
        <div class="campo">
          <label for="password">Contraseña</label>
          <input id="password" v-model="form.password" type="password" autocomplete="current-password" required>
        </div>
        <p v-if="error" class="aviso" role="alert">{{ error }}</p>
        <button class="btn" type="submit" :disabled="enviando || !form.email || !form.password">{{ enviando ? 'Entrando…' : 'Entrar' }}</button>
      </form>
    </HxFrame>
  </section>
</template>
