<script setup lang="ts">
import extra from '~/data/paginas-extra.json'

const { perfil } = useContenido()
const { primer_mensaje } = extra.contacto

useSeoMeta({
  title: 'Contacto',
  description: 'Cuéntame qué proceso o qué datos quieres ordenar. Te respondo por WhatsApp o por correo con preguntas concretas y un primer diagnóstico, sin compromiso.'
})
useCompartir({
  titulo: 'Contacto · Cristian Brito',
  descripcion: 'Cuéntame qué proceso o qué datos quieres ordenar. Te respondo por WhatsApp o por correo con preguntas concretas y un primer diagnóstico, sin compromiso.'
})

// El texto visible del enlace de LinkedIn es el identificador del perfil
const usuarioLinkedIn = perfil.linkedin.replace(/\/+$/, '').split('/').pop()
const asuntoCorreo = encodeURIComponent('Proyecto de datos')
</script>

<template>
  <div>
    <section class="hero" style="padding-bottom:100px"><div class="wrap hero-g" style="align-items:start">
      <div style="display:flex;flex-direction:column;gap:22px">
        <span class="eyebrow rv">Contacto</span>
        <h1 class="h1 rv" style="--d:.1s;font-size:clamp(42px,6vw,64px)" aria-label="Cuéntame qué proceso quieres ordenar.">
          <GlyphText text="Cuéntame qué proceso quieres" />{{ ' ' }}<span class="nm"><GlyphText text="ordenar." :start="678" /></span>
        </h1>
        <p class="lead rv" style="--d:.2s;max-width:26em">Escribe con el contexto que tengas. Te respondo con preguntas concretas y un primer diagnóstico, sin compromiso.</p>
        <div class="rv" style="--d:.3s;margin-top:12px;border-bottom:1px solid var(--page-border)">
          <div class="dt" style="padding:16px 0"><span class="lab">WhatsApp</span><span><a class="lk" style="min-height:auto" :href="perfil.whatsapp_link">{{ perfil.whatsapp }}</a></span></div>
          <div class="dt" style="padding:16px 0"><span class="lab">Correo</span><a class="lk" style="min-height:auto" :href="`mailto:${perfil.correo}`">{{ perfil.correo }}</a></div>
          <div class="dt" style="padding:16px 0"><span class="lab">LinkedIn</span><a class="lk" style="min-height:auto" :href="perfil.linkedin">{{ usuarioLinkedIn }}</a></div>
          <div class="dt" style="padding:16px 0"><span class="lab">Ubicación</span><span>{{ perfil.base }}</span></div>
        </div>
      </div>
      <div style="position:relative;padding-top:18px">
        <div class="paper l" style="padding:clamp(24px,3vw,38px);display:flex;flex-direction:column;gap:18px"><span class="tape" />
          <div class="hand" style="font-size:28px">La forma más rápida</div>
          <h2 class="h3" style="font-size:30px">Escríbeme por WhatsApp</h2>
          <p class="mut">Para ir directo al grano, cuéntame en tu primer mensaje:</p>
          <ul class="ls">
            <li v-for="punto in primer_mensaje" :key="punto">{{ punto }}</li>
          </ul>
          <div style="display:flex;gap:12px;flex-wrap:wrap;padding-top:6px">
            <a class="btn" :href="enlaceWhatsApp()"><Icono name="whatsapp" /> Abrir WhatsApp</a>
            <a class="btn s" :href="`mailto:${perfil.correo}?subject=${asuntoCorreo}`">Prefiero correo</a>
          </div>
        </div>
      </div>
    </div></section>
  </div>
</template>
