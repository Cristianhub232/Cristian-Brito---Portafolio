<script setup lang="ts">
const { perfil, casos, servicios, cifras_portada } = useContenido()

useSeoMeta({
  title: 'Ingeniero de datos',
  description: 'Réplica, Data Warehouse, tableros y automatización para datos fiscales y tributarios. Gobierno y startups en Venezuela.'
})
useCompartir({
  titulo: 'Cristian Brito · Ingeniero de datos',
  descripcion: 'Réplica, Data Warehouse, tableros y automatización para datos fiscales y tributarios en Venezuela.'
})

// Visor de casos
const sel = ref(0)
const ir = (i: number) => { sel.value = (i + casos.length) % casos.length }
const actual = computed(() => casos[sel.value]!)

function teclas(e: KeyboardEvent) {
  if (e.key === 'ArrowLeft') { ir(sel.value - 1); e.preventDefault() }
  if (e.key === 'ArrowRight') { ir(sel.value + 1); e.preventDefault() }
}

const nodosVivo = [
  { b: 'Fuentes', s: '5 sistemas · lote' },
  { b: 'Captura', s: 'Debezium' },
  { b: 'Cola', s: 'Apache Kafka' },
  { b: 'Almacén', s: 'Oracle 19c' },
  { b: 'Data marts', s: '37 vistas · 03:00' },
  { b: 'Tableros', s: 'Metabase · StarBI' }
]
const ficha = [
  ['Nombre', 'Ing. Cristian G. Brito Arellano'],
  ['Rol', 'Ingeniero de datos'],
  ['Especialidad', perfil.especialidad],
  ['Sectores', perfil.sectores.join(' · ')],
  ['Base', perfil.base.replace(', ', ' · ')]
]
const serviciosCol = computed(() => [servicios.slice(0, 3), servicios.slice(3)])
</script>

<template>
  <div>
    <section class="wmw"><div class="wrap">
      <div class="wm-top"><span>[ Ingeniero de datos ]</span><span>Información fiscal y tributaria</span><span>Caracas · VE</span></div>
      <HxFrame style="padding:0 2px">
        <div class="wm" aria-hidden="true"><GlyphText text="Brito" :start="250" :step="70" /><i>.</i></div>
      </HxFrame>
      <div class="wm-meta"><span>Gobierno · Startups</span><span>Data Warehouse · BI · Automatización · APIs</span><span class="scrolld">Desplaza para explorar</span></div>
    </div></section>

    <section class="hero" style="padding-top:64px"><div class="wrap hero-g">
      <div style="display:flex;flex-direction:column;gap:22px;align-items:flex-start">
        <span class="eyebrow rv">Cristian Brito · Portafolio y servicios</span>
        <h1 class="h1 rv" style="--d:.1s" aria-label="Datos fiscales en los que se puede confiar.">
          <GlyphText text="Datos fiscales en los que" :start="150" />{{ ' ' }}<span class="nm"><GlyphText text="se puede confiar." :start="612" /></span>
        </h1>
        <p class="lead mut rv" style="--d:.2s;max-width:30em">Construyo la réplica, el Data Warehouse, los tableros y la automatización que llevan el dato desde los sistemas de origen hasta <span class="mk">donde alguien toma una decisión</span>, para instituciones gubernamentales y startups en Venezuela.</p>
        <div class="rv" style="--d:.3s;display:flex;gap:12px;flex-wrap:wrap">
          <NuxtLink class="btn" to="/simulacion">Ver la simulación</NuxtLink>
          <NuxtLink class="btn s" to="/proyectos">Ver proyectos</NuxtLink>
        </div>
      </div>
      <HxFrame>
        <div class="pcard">
          <img :src="`/img/${perfil.foto}`" alt="Retrato de Cristian Brito" width="284" height="284">
          <div class="pi">
            <div v-for="[k, v] in ficha" :key="k" class="pr"><span>{{ k }}</span><span style="text-align:right">{{ v }}</span></div>
          </div>
        </div>
      </HxFrame>
    </div></section>

    <section style="padding-bottom:84px"><div class="wrap">
      <div class="sh sr" style="margin-bottom:22px">
        <div style="display:flex;flex-direction:column;gap:10px"><span class="eyebrow">En vivo · Replicación y Data Warehouse</span><h2 class="h2">Así viaja el dato, de la fuente al tablero</h2></div>
        <span class="spill"><i />Réplica activa</span>
      </div>
      <HxFrame class="sr">
        <div class="live">
          <template v-for="(n, i) in nodosVivo" :key="n.b">
            <div v-if="i > 0" class="lane" :class="{ slow: i === nodosVivo.length - 1 }" aria-hidden="true"><i /><i /><i /></div>
            <div class="lnode"><b>{{ n.b }}</b><span>{{ n.s }}</span></div>
          </template>
        </div>
      </HxFrame>
      <div class="sr" style="display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap;margin-top:18px;align-items:center">
        <p class="mut" style="max-width:40em">Corta la réplica, provoca un descuadre o lanza una ráfaga de cambios y mira cómo responde el sistema.</p>
        <NuxtLink class="btn" to="/simulacion">Abrir la simulación</NuxtLink>
      </div>
    </div></section>

    <div class="wrap sr">
      <div class="stats">
        <div v-for="c in cifras_portada" :key="c.texto" class="stat"><b>{{ c.valor }}</b><span>{{ c.texto }}</span></div>
      </div>
    </div>

    <section class="sec"><div class="wrap">
      <div class="sh sr">
        <div style="display:flex;flex-direction:column;gap:10px"><span class="eyebrow">Casos / 01–05 · 3 de gobierno y 2 startups</span><h2 class="h2">Trabajo que ya está en producción</h2></div>
        <NuxtLink class="lk" to="/proyectos">Todos los proyectos <Icono name="flecha" /></NuxtLink>
      </div>
      <!-- eslint-disable-next-line vuejs-accessibility/no-static-element-interactions -->
      <div role="region" aria-roledescription="carrusel" aria-label="Casos destacados" tabindex="0" @keydown="teclas">
        <HxFrame class="sr">
          <div class="visor">
            <div class="vbox">
              <img v-for="(c, i) in casos" :key="c.slug" :class="i === sel ? 'vz on' : 'vz'" :src="`/img/${c.visor.imagen}`" :alt="`Vista del caso ${c.visor.nombre}`" :loading="i === 0 ? 'eager' : 'lazy'">
            </div>
            <div class="vinfo" aria-live="polite">
              <span class="eyebrow">Caso {{ actual.n }} · {{ actual.visor.grupo }}</span>
              <h3 class="h3">{{ actual.title }}</h3>
              <p class="mut">{{ actual.short }}</p>
              <p class="tags">{{ actual.visor.herramientas }}</p>
              <div class="vrow">
                <div><span class="lab">Dato clave</span><b style="font-family:var(--font-display);font-size:30px;font-weight:600;color:var(--page-accent);line-height:1">{{ actual.visor.dato }}</b><span class="mut" style="font-size:13px">{{ actual.visor.dato_texto }}</span></div>
                <div style="justify-content:center"><NuxtLink class="btn" :to="`/casos/${actual.slug}`">Ver caso</NuxtLink></div>
              </div>
            </div>
          </div>
        </HxFrame>
        <div class="thumbs">
          <button class="navb" type="button" aria-label="Caso anterior" @click="ir(sel - 1)"><Icono name="flecha-izq" /></button>
          <button v-for="(c, i) in casos" :key="c.slug" :class="i === sel ? 'thumb on' : 'thumb'" type="button" :aria-pressed="i === sel" @click="ir(i)">
            <img :src="`/img/${c.visor.imagen}`" alt="" loading="lazy"><span>{{ c.n }} · {{ c.visor.nombre }}</span>
          </button>
          <button class="navb" type="button" aria-label="Caso siguiente" @click="ir(sel + 1)"><Icono name="flecha" /></button>
        </div>
      </div>
    </div></section>

    <hr class="rule">
    <section class="sec"><div class="wrap">
      <div class="sh sr">
        <div style="display:flex;flex-direction:column;gap:10px"><span class="eyebrow">Servicios / 01–05</span><h2 class="h2">En qué te puedo ayudar</h2></div>
        <NuxtLink class="lk" to="/servicios">Ver el catálogo completo <Icono name="flecha" /></NuxtLink>
      </div>
      <div class="two-ls sr">
        <ul v-for="(col, ci) in serviciosCol" :key="ci" class="idx" :style="ci === 0 ? 'margin-bottom:-1px' : ''">
          <li v-for="s in col" :key="s.n">
            <NuxtLink class="row" :to="{ path: '/servicios', query: { linea: s.n } }"><span class="n">{{ s.n }}</span><span class="t">{{ s.titulo }}</span><span class="ar"><Icono name="flecha" /></span></NuxtLink>
          </li>
        </ul>
      </div>
    </div></section>

    <hr class="rule">
    <section class="sec"><div class="wrap cols2" style="align-items:center">
      <div style="display:flex;flex-direction:column;gap:16px">
        <span class="eyebrow">Siguiente paso</span><h2 class="h2">¿Tienes datos que ordenar?</h2>
        <p class="lead mut" style="max-width:30em">Cuéntame el contexto y te respondo con un diagnóstico de alcance antes de proponer cualquier cosa.</p>
      </div>
      <div style="display:flex;flex-direction:column;gap:16px">
        <div style="border-bottom:1px solid var(--page-border)">
          <div class="dt" style="padding:14px 0"><span class="lab">WhatsApp</span><span><a class="lk" style="min-height:auto" :href="perfil.whatsapp_link">{{ perfil.whatsapp }}</a></span></div>
          <div class="dt" style="padding:14px 0"><span class="lab">Correo</span><a class="lk" style="min-height:auto" :href="`mailto:${perfil.correo}`">{{ perfil.correo }}</a></div>
        </div>
        <div style="display:flex;gap:12px;flex-wrap:wrap">
          <a class="btn" :href="enlaceWhatsApp()"><Icono name="whatsapp" /> Escríbeme por WhatsApp</a>
          <a class="btn s" :href="`mailto:${perfil.correo}`">Correo</a>
        </div>
      </div>
    </div></section>
  </div>
</template>
