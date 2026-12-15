<script setup lang="ts">
/**
 * Página de caso, una sola plantilla para los cinco casos.
 * El texto sale de contenido.json (casos[]); lo que el diseño tiene por caso
 * y no está en contenido.json (logotipos, capturas a todo el ancho) vive en
 * app/data/casos-extra.json.
 */
import extras from '~/data/casos-extra.json'

interface Logo {
  alt: string
  alto: number
  /** Logotipo único (con caja clara opcional, como el de Datax). */
  archivo?: string
  caja?: boolean
  /** Par de logotipos según el tema (como el de El Renglón). */
  claro?: string
  oscuro?: string
}
interface Extra {
  logo?: Logo
  /** Posiciones de la galería (desde 1) que ocupan todo el ancho. */
  anchas?: number[]
}

const route = useRoute()
const slug = String(route.params.slug)
const encontrado = useCaso(slug)
if (!encontrado) {
  throw createError({ statusCode: 404, statusMessage: 'Caso no encontrado', fatal: true })
}
const caso = encontrado
const { perfil, casos } = useContenido()
const extra: Extra = (extras as Record<string, Extra>)[slug] ?? {}

// Los arreglos-tupla del JSON llegan con tipos mezclados: se normalizan aquí.
const enlace = caso.link ? { texto: caso.link[0]!, url: caso.link[1]! } : null
const stats = caso.stats.map(([valor, texto]) => ({ valor: valor!, texto: texto! }))
const solucion = caso.solucion.map(([titulo, items]) => ({ titulo: titulo as string | null, items: items as string[] }))
const arch = (caso.arch ?? []).map(([titulo, items]) => ({ titulo: titulo as string, items: items as string[] }))
const ficha = [
  ['Cliente', caso.cliente],
  ['Rol', caso.rol],
  ['Período', caso.periodo],
  ['Stack', caso.tools]
] as const
const otros = casos.filter((c) => c.slug !== slug)
const ultimaGaleria = String(caso.imagenes.length).padStart(2, '0')
const whatsapp = enlaceWhatsApp(`Hola Cristian, vi el caso ${caso.visor.nombre} en tu portafolio y quiero conversar sobre un proyecto de datos.`)

useSeoMeta({
  title: caso.title,
  description: caso.short
})
// Vista previa al compartir: imagen propia del caso si existe y no muestra datos reales;
// si no, la general del portafolio (las capturas de SENIAT, SIRUMATEK y Levante no sirven).
const imagenCompartir: Record<string, string> = { datax: 'og-datax.png', 'el-renglon': 'og-el-renglon.png' }
useCompartir({
  titulo: `${caso.title} · Cristian Brito`,
  descripcion: caso.short,
  imagen: imagenCompartir[caso.slug]
})
</script>

<template>
  <div>
    <section class="hero" style="padding-bottom:64px"><div class="wrap hero-g" style="align-items:start">
      <div style="display:flex;flex-direction:column;gap:22px;align-items:flex-start">
        <NuxtLink class="lk" style="min-height:auto" to="/proyectos">← Todos los proyectos</NuxtLink>
        <span class="eyebrow rv">Caso {{ caso.n }} · {{ caso.eyebrow }}</span>
        <h1 class="h1 rv" style="--d:.1s;font-size:clamp(36px,5vw,58px)" :aria-label="caso.title"><GlyphText :text="caso.title" /></h1>
        <p class="lead rv" style="--d:.2s;max-width:30em;font-size:18px">{{ caso.resumen }}</p>
      </div>
      <div style="position:relative;padding-top:18px">
        <div class="paper">
          <span class="tape" />
          <template v-if="extra.logo">
            <span v-if="extra.logo.archivo && extra.logo.caja" class="dxlogo" style="margin-bottom:14px"><img :src="`/img/${extra.logo.archivo}`" :alt="extra.logo.alt" :style="{ height: extra.logo.alto + 'px', width: 'auto', display: 'block' }"></span>
            <img v-else-if="extra.logo.archivo" :src="`/img/${extra.logo.archivo}`" :alt="extra.logo.alt" :style="{ height: extra.logo.alto + 'px', width: 'auto', marginBottom: '14px' }">
            <template v-else>
              <img class="lg-l" :src="`/img/${extra.logo.claro}`" :alt="extra.logo.alt" :style="{ height: extra.logo.alto + 'px', width: 'auto', marginBottom: '14px' }">
              <img class="lg-d" :src="`/img/${extra.logo.oscuro}`" :alt="extra.logo.alt" :style="{ height: extra.logo.alto + 'px', width: 'auto', marginBottom: '14px' }">
            </template>
          </template>
          <span class="eyebrow">Ficha del proyecto</span>
          <div style="margin-top:10px">
            <div v-for="[k, v] in ficha" :key="k" class="fl"><span>{{ k }}</span><span><TextoPendiente :text="v" /></span></div>
            <div v-if="enlace" class="fl"><span>Enlace</span><span><a class="lk" style="min-height:auto" :href="enlace.url">{{ enlace.texto }} <Icono name="externo" :size="14" /></a></span></div>
          </div>
        </div>
      </div>
    </div></section>

    <div class="wrap" style="padding-bottom:70px">
      <div class="stats">
        <div v-for="s in stats" :key="s.texto" class="stat"><b>{{ s.valor }}</b><span><TextoPendiente :text="s.texto" /></span></div>
      </div>
    </div>

    <section class="cs"><div class="wrap cs-g">
      <div><span class="eyebrow">El punto de partida</span><h2 class="h2" style="margin-top:10px">El reto</h2></div>
      <div><ul class="ls"><li v-for="r in caso.reto" :key="r"><TextoPendiente :text="r" /></li></ul></div>
    </div></section>

    <section class="cs"><div class="wrap cs-g">
      <div><span class="eyebrow">Qué construí</span><h2 class="h2" style="margin-top:10px">La solución</h2></div>
      <div>
        <template v-for="(b, i) in solucion" :key="i">
          <h3 v-if="b.titulo" class="h3" :style="`font-size:24px;margin:${i === 0 ? 0 : 34}px 0 14px`">{{ b.titulo }}</h3>
          <ul class="ls"><li v-for="p in b.items" :key="p"><TextoPendiente :text="p" /></li></ul>
        </template>
      </div>
    </div></section>

    <!-- Solo algunos casos tienen diagrama de arquitectura -->
    <section v-if="arch.length" class="cs"><div class="wrap">
      <div class="sh"><div style="display:flex;flex-direction:column;gap:10px"><span class="eyebrow">Cómo fluye el dato</span><h2 class="h2">Arquitectura</h2></div></div>
      <div class="flow">
        <template v-for="(col, i) in arch" :key="col.titulo">
          <span v-if="i > 0" class="farr"><Icono name="flecha" /></span>
          <div class="fcol"><span class="lab">{{ col.titulo }}</span><ul><li v-for="it in col.items" :key="it">{{ it }}</li></ul></div>
        </template>
      </div>
    </div></section>

    <section class="cs"><div class="wrap cs-g">
      <div><span class="eyebrow">Lo que cambió</span><h2 class="h2" style="margin-top:10px">Resultados</h2></div>
      <div><ul class="ls"><li v-for="r in caso.resultados" :key="r"><TextoPendiente :text="r" /></li></ul></div>
    </div></section>

    <section v-if="caso.imagenes.length" class="cs"><div class="wrap">
      <div class="sh"><div style="display:flex;flex-direction:column;gap:10px"><span class="eyebrow">Galería / 01–{{ ultimaGaleria }}</span><h2 class="h2">Así se ve</h2></div></div>
      <CaseGallery :imagenes="caso.imagenes" :anchas="extra.anchas" />
      <p v-if="caso.nota" class="mut" style="font-size:14px;margin-top:26px;max-width:46em"><TextoPendiente :text="caso.nota" /></p>
    </div></section>

    <section class="cs"><div class="wrap">
      <div class="sh" style="margin-bottom:18px"><div style="display:flex;flex-direction:column;gap:10px"><span class="eyebrow">Sigue explorando</span><h2 class="h3" style="font-size:30px">Otros casos</h2></div></div>
      <ul class="idx">
        <li v-for="c in otros" :key="c.slug">
          <NuxtLink class="row" :to="`/casos/${c.slug}`"><span class="n">{{ c.n }}</span><span class="t">{{ c.title }}</span><span class="ar"><Icono name="flecha" /></span></NuxtLink>
        </li>
      </ul>
    </div></section>

    <hr class="rule">
    <section class="sec"><div class="wrap cols2" style="align-items:center">
      <div style="display:flex;flex-direction:column;gap:16px">
        <span class="eyebrow">Siguiente paso</span><h2 class="h2">¿Quieres algo así en tu organización?</h2>
        <p class="lead mut" style="max-width:30em">Cuéntame el contexto y te respondo con un diagnóstico de alcance antes de proponer cualquier cosa.</p>
      </div>
      <div style="display:flex;gap:12px;flex-wrap:wrap">
        <a class="btn" :href="whatsapp"><Icono name="whatsapp" /> Escríbeme por WhatsApp</a>
        <a class="btn s" :href="`mailto:${perfil.correo}`">Correo</a>
      </div>
    </div></section>
  </div>
</template>
