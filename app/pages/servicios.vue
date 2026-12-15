<script setup lang="ts">
import extra from '~/data/paginas-extra.json'

const { perfil, servicios } = useContenido()
const { modalidades } = extra.servicios

useSeoMeta({
  title: 'Servicios',
  description: 'Cinco líneas de servicio: Data Warehouse, tableros de BI, inteligencia fiscal, automatización de procesos y APIs. Cada una respaldada por un proyecto en producción.'
})
useCompartir({
  titulo: 'Servicios · Cristian Brito',
  descripcion: 'Cinco líneas de servicio: Data Warehouse, tableros de BI, inteligencia fiscal, automatización de procesos y APIs. Cada una respaldada por un proyecto en producción.'
})

// Pestañas de líneas de servicio; ?linea=01..05 preselecciona una (la portada enlaza así)
const route = useRoute()
function indiceDeLinea(q: unknown): number {
  const v = Array.isArray(q) ? q[0] : q
  return servicios.findIndex((s) => s.n === v)
}
const sel = ref(Math.max(0, indiceDeLinea(route.query.linea)))
watch(() => route.query.linea, (q) => {
  const i = indiceDeLinea(q)
  if (i >= 0) sel.value = i
})
const linea = computed(() => servicios[sel.value]!)

const idTab = (n: string) => `linea-tab-${n}`

// Teclado del tablist (vertical): flechas, Inicio y Fin mueven la selección y el foco
function teclas(e: KeyboardEvent) {
  const total = servicios.length
  let i = sel.value
  if (e.key === 'ArrowDown' || e.key === 'ArrowRight') i = (i + 1) % total
  else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') i = (i - 1 + total) % total
  else if (e.key === 'Home') i = 0
  else if (e.key === 'End') i = total - 1
  else return
  e.preventDefault()
  sel.value = i
  nextTick(() => document.getElementById(idTab(servicios[i]!.n))?.focus())
}

const mensajeWhatsApp = computed(() => `Hola Cristian, vi tu catálogo de servicios y me interesa la línea «${linea.value.titulo}». ¿Podemos conversar?`)
</script>

<template>
  <div>
    <section class="hero" style="padding-bottom:56px"><div class="wrap" style="display:flex;flex-direction:column;gap:22px">
      <span class="eyebrow rv">Catálogo de servicios</span>
      <h1 class="h1 rv" style="--d:.1s;max-width:11em" aria-label="Lo que puedo construir para tu operación.">
        <GlyphText text="Lo que puedo construir" />{{ ' ' }}<span class="nm"><GlyphText text="para tu operación." :start="568" /></span>
      </h1>
      <p class="lead rv" style="--d:.2s;max-width:31em">Cinco líneas de servicio y cuarenta servicios concretos, cada uno respaldado por un proyecto en producción. <span class="mk">Todos incluyen documentación y transferencia a tu equipo.</span></p>
    </div></section>

    <section style="padding-bottom:84px"><div class="wrap">
      <HxFrame class="sr">
        <div class="tabs">
          <div class="tlist" role="tablist" aria-label="Líneas de servicio" aria-orientation="vertical" @keydown="teclas">
            <button
              v-for="(s, i) in servicios"
              :id="idTab(s.n)"
              :key="s.n"
              :class="i === sel ? 'tab on' : 'tab'"
              type="button"
              role="tab"
              :aria-selected="i === sel"
              aria-controls="linea-panel"
              :tabindex="i === sel ? 0 : -1"
              @click="sel = i"
            >
              <span class="n">{{ s.n }}</span><span class="t">{{ s.titulo }}</span><span class="ar"><Icono name="flecha" /></span>
            </button>
          </div>
          <div id="linea-panel" class="tpanel" role="tabpanel" :aria-labelledby="idTab(linea.n)" tabindex="0">
            <span class="eyebrow">Línea {{ linea.n }} / {{ String(servicios.length).padStart(2, '0') }}</span>
            <h2 class="h2" style="font-size:clamp(28px,3.4vw,38px)">{{ linea.titulo }}</h2>
            <p class="lead mut" style="font-size:17.5px">{{ linea.descripcion }}</p>
            <span class="lab" style="margin-top:6px">Servicios incluidos</span>
            <ul class="subs">
              <li v-for="sub in linea.sub_servicios" :key="sub">{{ sub }}</li>
            </ul>
            <div class="vrow" style="margin-top:6px">
              <div><span class="lab">Ideal para</span><span>{{ linea.ideal_para }}</span></div>
              <div><span class="lab">Lo hice en</span><NuxtLink class="lk" style="min-height:auto;align-items:flex-start" :to="`/casos/${linea.caso}`">{{ linea.ejemplo }} <Icono name="flecha" /></NuxtLink></div>
            </div>
            <p class="tags">{{ linea.stack }}</p>
          </div>
        </div>
      </HxFrame>
    </div></section>

    <hr class="rule">
    <section class="sec">
      <div class="wrap sh sr" style="margin-bottom:34px">
        <div style="display:flex;flex-direction:column;gap:10px"><span class="eyebrow">Modalidades</span><h2 class="h2">Tres formas de trabajar juntos</h2></div>
        <NuxtLink class="btn s" to="/simulacion">Ver cómo trabajo</NuxtLink>
      </div>
      <div class="wrap tri sr">
        <div v-for="m in modalidades" :key="m.letra">
          <span class="mono" style="color:var(--page-accent);font-weight:700">[{{ m.letra }}]</span>
          <h3 class="h3" style="font-size:26px">{{ m.titulo }}</h3>
          <p class="mut">{{ m.texto }}</p>
        </div>
      </div>
    </section>

    <hr class="rule">
    <section class="sec"><div class="wrap cols2" style="align-items:center">
      <div style="display:flex;flex-direction:column;gap:16px">
        <span class="eyebrow">Siguiente paso</span><h2 class="h2">¿Cuál de estas líneas encaja con tu caso?</h2>
        <p class="lead mut" style="max-width:30em">Cuéntame el contexto y te respondo con un diagnóstico de alcance antes de proponer cualquier cosa.</p>
      </div>
      <div style="display:flex;flex-direction:column;gap:16px">
        <div style="border-bottom:1px solid var(--page-border)">
          <div class="dt" style="padding:14px 0"><span class="lab">WhatsApp</span><span><a class="lk" style="min-height:auto" :href="perfil.whatsapp_link">{{ perfil.whatsapp }}</a></span></div>
          <div class="dt" style="padding:14px 0"><span class="lab">Correo</span><a class="lk" style="min-height:auto" :href="`mailto:${perfil.correo}`">{{ perfil.correo }}</a></div>
        </div>
        <div style="display:flex;gap:12px;flex-wrap:wrap">
          <a class="btn" :href="enlaceWhatsApp(mensajeWhatsApp)"><Icono name="whatsapp" /> Escríbeme por WhatsApp</a>
          <a class="btn s" :href="`mailto:${perfil.correo}`">Correo</a>
        </div>
      </div>
    </div></section>
  </div>
</template>
