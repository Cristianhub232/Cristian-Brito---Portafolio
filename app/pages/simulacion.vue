<script setup lang="ts">
import extra from '~/data/metodo-extra.json'

const { perfil, metodo } = useContenido()

useSeoMeta({
  title: 'Simulación',
  description: 'Simulación en vivo de réplica y Data Warehouse: corta la réplica, lanza una ráfaga o provoca un descuadre y mira cómo responde el sistema. El método en seis pasos, de la fuente a la decisión.',
})
useCompartir({
  titulo: 'Simulación · Cristian Brito',
  descripcion: 'Mira cómo viaja el dato, en tiempo real.',
  imagen: 'og-simulacion.png'
})

// Estilos en línea de la rejilla 2×2 de cifras (igual que el diseño).
const estiloCifra = (i: number) =>
  i === 2 ? 'border-left:0;padding-left:0;border-top:1px solid var(--page-border)'
    : i === 3 ? 'border-top:1px solid var(--page-border)' : undefined
</script>

<template>
  <div>
    <section class="hero" style="padding-bottom:44px"><div class="wrap" style="display:flex;flex-direction:column;gap:22px">
      <span class="eyebrow rv">{{ extra.hero.eyebrow }}</span>
      <h1 class="h1 rv" style="--d:.1s;max-width:13em" :aria-label="`${extra.hero.titulo} ${extra.hero.titulo_resaltado}`">
        <GlyphText :text="extra.hero.titulo" :start="150" />{{ ' ' }}<span class="nm"><GlyphText :text="extra.hero.titulo_resaltado" :start="590" /></span>
      </h1>
      <p class="lead mut rv" style="--d:.2s;max-width:34em">{{ extra.hero.lead }}</p>
    </div></section>

    <section style="padding-bottom:90px"><div class="wrap">
      <ReplicationSim />
      <p class="mut" style="font-size:13.5px;margin-top:14px">{{ extra.nota_simulacion }}</p>
    </div></section>

    <hr class="rule">
    <section class="sec" style="padding-bottom:30px"><div class="wrap sh sr" style="margin-bottom:0">
      <div style="display:flex;flex-direction:column;gap:10px"><span class="eyebrow">{{ extra.metodo.eyebrow }}</span><h2 class="h2">{{ extra.metodo.titulo }}</h2></div>
      <NuxtLink class="btn s" :to="`/casos/${extra.aplicado.caso}`">{{ extra.metodo.boton }}</NuxtLink>
    </div></section>
    <section class="sec" style="padding-top:10px">
      <PipelineSteps :pista="extra.metodo.pista" />
    </section>

    <hr class="rule">
    <section class="sec"><div class="wrap">
      <div class="sh sr">
        <div style="display:flex;flex-direction:column;gap:10px"><span class="eyebrow">{{ extra.seguir_un_dato.eyebrow }}</span><h2 class="h2">{{ extra.seguir_un_dato.titulo }}</h2></div>
        <p class="mut" style="max-width:24em">{{ extra.seguir_un_dato.texto }}</p>
      </div>
      <DataTrace />
    </div></section>

    <hr class="rule">
    <section class="sec"><div class="wrap">
      <div class="sh sr">
        <div style="display:flex;flex-direction:column;gap:10px"><span class="eyebrow">{{ extra.confiabilidad.eyebrow }}</span><h2 class="h2">{{ extra.confiabilidad.titulo }}</h2></div>
        <p class="mut" style="max-width:24em">{{ extra.confiabilidad.texto }}</p>
      </div>
      <div class="inc">
        <div v-for="(inc, i) in metodo.incidentes" :key="inc.titulo" class="icard sr">
          <span class="mono" style="color:var(--page-accent);font-weight:600">[ INCIDENTE {{ String(i + 1).padStart(2, '0') }} ]</span>
          <h3 class="h3" style="font-size:25px">{{ inc.titulo }}</h3>
          <p class="mut">{{ inc.situacion }}</p>
          <div class="st">
            <div><span>Qué pasa</span><span>{{ inc.que_pasa }}</span></div>
            <div><span>Tableros</span><span>{{ inc.tableros }}</span></div>
            <div><span>Después</span><span>{{ inc.despues }}</span></div>
          </div>
        </div>
      </div>
      <div class="cols2" style="margin-top:64px;gap:64px">
        <div class="sr"><span class="eyebrow">{{ extra.confiabilidad.ventanas_eyebrow }}</span><h3 class="h3" style="margin-top:10px">{{ extra.confiabilidad.ventanas_titulo }}</h3></div>
        <div class="sr" style="border-bottom:1px solid var(--page-border)">
          <div v-for="v in metodo.ventanas" :key="v.nombre" class="dt" style="padding:18px 0">
            <span class="d">{{ v.cuando }}</span>
            <span class="x"><b style="font-family:var(--font-display);font-size:20px;font-weight:600">{{ v.nombre }}</b><br><span class="mut">{{ v.texto }}</span></span>
          </div>
        </div>
      </div>
    </div></section>

    <hr class="rule">
    <section class="sec"><div class="wrap">
      <div class="sh sr">
        <div style="display:flex;flex-direction:column;gap:10px"><span class="eyebrow">{{ extra.fases.eyebrow }}</span><h2 class="h2">{{ extra.fases.titulo }}</h2></div>
        <p class="mut" style="max-width:24em">{{ extra.fases.texto }}</p>
      </div>
      <HxFrame class="sr">
        <div class="phases">
          <div v-for="f in metodo.fases" :key="f.fase" class="ph">
            <span class="mono" style="color:var(--page-accent);font-weight:600">FASE {{ f.fase }}</span>
            <h3 class="h3" style="font-size:23px">{{ f.nombre }}</h3>
            <p class="mut" style="font-size:14.5px">{{ f.texto }}</p>
            <div class="exit"><span class="lab">Criterio de salida</span><br>{{ f.criterio_salida }}</div>
          </div>
        </div>
      </HxFrame>
    </div></section>

    <hr class="rule">
    <section class="sec"><div class="wrap cols2" style="align-items:center">
      <div class="sr" style="display:flex;flex-direction:column;gap:14px">
        <span class="eyebrow">{{ extra.aplicado.eyebrow }}</span><h2 class="h2">{{ extra.aplicado.titulo }}</h2>
        <p class="mut">{{ extra.aplicado.texto }}</p>
        <div><NuxtLink class="btn" :to="`/casos/${extra.aplicado.caso}`">{{ extra.aplicado.boton }}</NuxtLink></div>
      </div>
      <div class="sr">
        <div class="stats" style="grid-template-columns:repeat(2,minmax(0,1fr))">
          <div v-for="(c, i) in extra.aplicado.cifras" :key="c.texto" class="stat" :style="estiloCifra(i)"><b>{{ c.valor }}</b><span>{{ c.texto }}</span></div>
        </div>
      </div>
    </div></section>

    <hr class="rule">
    <section class="sec"><div class="wrap cols2" style="align-items:center">
      <div style="display:flex;flex-direction:column;gap:16px">
        <span class="eyebrow">Siguiente paso</span><h2 class="h2">{{ extra.cta.titulo }}</h2>
        <p class="lead mut" style="max-width:30em">{{ extra.cta.texto }}</p>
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
