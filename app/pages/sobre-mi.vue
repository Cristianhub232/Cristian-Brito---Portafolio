<script setup lang="ts">
import extra from '~/data/paginas-extra.json'

const { perfil } = useContenido()
const { trayectoria, herramientas } = extra.sobre_mi

useSeoMeta({
  title: 'Sobre mí',
  description: 'Cristian Giovanni Brito, ingeniero de datos especializado en información fiscal y tributaria: trayectoria en el SENIAT, Grupo Kaizen, DataX y El Renglón, y herramientas con las que trabajo.'
})
useCompartir({
  titulo: 'Sobre mí · Cristian Brito',
  descripcion: 'Ingeniero de datos especializado en información fiscal y tributaria: SENIAT, Grupo Kaizen, DataX y El Renglón.'
})

const ficha = [
  ['Nombre', 'Ing. Cristian G. Brito Arellano'],
  ['Rol', 'Ingeniero de datos'],
  ['Especialidad', perfil.especialidad],
  ['Sectores', perfil.sectores.join(' · ')],
  ['Base', perfil.base.replace(', ', ' · ')]
]

// Separa las marcas «[confirmar]» para resaltarlas con .cf
const partes = (t: string) => t.split(/(\[[^\]]+\])/).filter(Boolean).map((txt) => ({ txt, cf: txt.startsWith('[') }))
</script>

<template>
  <div>
    <section class="hero"><div class="wrap hero-g">
      <div style="display:flex;flex-direction:column;gap:22px;align-items:flex-start">
        <span class="eyebrow rv">Sobre mí · {{ perfil.base }}</span>
        <h1 class="h1 rv" style="--d:.1s;font-size:clamp(42px,6vw,64px)" aria-label="Cristian Giovanni Brito.">
          <GlyphText text="Cristian Giovanni" />{{ ' ' }}<span class="nm"><GlyphText text="Brito." :start="502" /></span>
        </h1>
        <p class="lead rv" style="--d:.2s;max-width:27em">Ingeniero de datos especializado en información fiscal y tributaria.</p>
        <p class="mut rv" style="--d:.3s;max-width:31em">En el sector público he trabajado con la administración tributaria nacional, la tesorería nacional y alcaldías de todo el país: Data Warehouses, tableros de inteligencia fiscal y motores que automatizan procesos que antes se hacían a mano.</p>
        <p class="mut rv" style="--d:.35s;max-width:31em">En startups he puesto en producción productos completos, desde la base de datos hasta la API y la aplicación. <span class="mk">Trabajo con trazabilidad, pruebas antes de producción y documentación que el cliente puede seguir sin mí.</span></p>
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

    <hr class="rule">
    <section class="sec"><div class="wrap">
      <div class="sh"><div style="display:flex;flex-direction:column;gap:10px"><span class="eyebrow">Trayectoria</span><h2 class="h2">Recorrido profesional</h2></div></div>
      <div style="border-bottom:1px solid var(--page-border)">
        <div v-for="t in trayectoria" :key="t.cargo + t.fechas" class="dt">
          <span class="d"><template v-for="(p, i) in partes(t.fechas)" :key="i"><span v-if="p.cf" class="cf">{{ p.txt }}</span><template v-else>{{ p.txt }}</template></template></span>
          <span class="x"><b style="font-family:var(--font-display);font-size:21px;font-weight:600;letter-spacing:-.01em">{{ t.cargo }}</b><br><span class="mut">{{ t.detalle }}</span></span>
        </div>
      </div>
    </div></section>

    <section class="sec" style="padding-top:0"><div class="wrap">
      <div class="sh"><div style="display:flex;flex-direction:column;gap:10px"><span class="eyebrow">Con qué trabajo</span><h2 class="h2">Herramientas</h2></div></div>
      <div style="border-bottom:1px solid var(--page-border)">
        <div v-for="h in herramientas" :key="h.area" class="dt"><span class="lab" style="min-width:190px;color:var(--page-gold)">{{ h.area }}</span><span class="x">{{ h.lista }}</span></div>
      </div>
    </div></section>

    <hr class="rule">
    <section class="sec"><div class="wrap cols2" style="align-items:center">
      <div style="display:flex;flex-direction:column;gap:16px">
        <span class="eyebrow">Siguiente paso</span><h2 class="h2">¿Hablamos de tu proyecto?</h2>
        <p class="lead mut" style="max-width:30em">Cuéntame el contexto y te respondo con un diagnóstico de alcance antes de proponer cualquier cosa.</p>
      </div>
      <div style="display:flex;flex-direction:column;gap:16px">
        <div style="border-bottom:1px solid var(--page-border)">
          <div class="dt" style="padding:14px 0"><span class="lab">WhatsApp</span><span><a class="lk" style="min-height:auto" :href="perfil.whatsapp_link">{{ perfil.whatsapp }}</a></span></div>
          <div class="dt" style="padding:14px 0"><span class="lab">Correo</span><a class="lk" style="min-height:auto" :href="`mailto:${perfil.correo}`">{{ perfil.correo }}</a></div>
        </div>
        <div style="display:flex;gap:12px;flex-wrap:wrap">
          <a class="btn" :href="enlaceWhatsApp('Hola Cristian, leí tu perfil y me gustaría conversar sobre un proyecto de datos.')"><Icono name="whatsapp" /> Escríbeme por WhatsApp</a>
          <a class="btn s" :href="`mailto:${perfil.correo}`">Correo</a>
        </div>
      </div>
    </div></section>
  </div>
</template>
