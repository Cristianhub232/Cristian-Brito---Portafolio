<script setup lang="ts">
const { perfil, casos, otros_proyectos } = useContenido()

useSeoMeta({
  title: 'Proyectos',
  description: 'Cinco casos en producción: tres para instituciones gubernamentales (SENIAT, SIRUMATEK, DataX) y dos startups (Levante y El Renglón), más otros proyectos.'
})
useCompartir({
  titulo: 'Proyectos · Cristian Brito',
  descripcion: 'Cinco casos en producción: tres para instituciones gubernamentales (SENIAT, SIRUMATEK, DataX) y dos startups (Levante y El Renglón), más otros proyectos.'
})

// Casos agrupados por sector, en el orden del diseño
const grupos = [
  { eyebrow: 'Sector público', titulo: 'Instituciones gubernamentales', casos: casos.filter((c) => c.group === 'gobierno'), padding: '30px 0 20px' },
  { eyebrow: 'Producto', titulo: 'Startups', casos: casos.filter((c) => c.group === 'startup'), padding: '50px 0 20px' }
]
const rango = (lista: typeof casos) => `${lista[0]?.n}–${lista[lista.length - 1]?.n}`

// Un texto entre corchetes es un dato pendiente de confirmar (se resalta con .cf)
const esPendiente = (t: string) => /^\[.*\]$/.test(t.trim())
</script>

<template>
  <div>
    <section class="hero" style="padding-bottom:40px"><div class="wrap" style="display:flex;flex-direction:column;gap:22px">
      <span class="eyebrow rv">Proyectos</span>
      <h1 class="h1 rv" style="--d:.1s;max-width:11em" aria-label="Trabajo que ya está en producción.">
        <GlyphText text="Trabajo que ya está" />{{ ' ' }}<span class="nm"><GlyphText text="en producción." :start="502" /></span>
      </h1>
      <p class="lead rv" style="--d:.2s;max-width:30em">Cinco casos: tres para instituciones gubernamentales, Levante (startup de Grupo Kaizen) y El Renglón (proyecto propio). Cada uno tiene su página con el reto, la solución y los resultados.</p>
    </div></section>

    <section v-for="g in grupos" :key="g.titulo" :style="{ padding: g.padding }"><div class="wrap">
      <div class="sh" style="margin-bottom:6px">
        <div style="display:flex;flex-direction:column;gap:10px"><span class="eyebrow">{{ g.eyebrow }} / {{ rango(g.casos) }}</span><h2 class="h2">{{ g.titulo }}</h2></div>
      </div>
      <NuxtLink v-for="c in g.casos" :key="c.slug" class="pj" :to="`/casos/${c.slug}`">
        <span class="mono mut" style="align-self:start;padding-top:6px">{{ c.n }}</span>
        <div class="th"><img :src="`/img/${c.imagenes[0]?.archivo ?? c.visor.imagen}`" :alt="`Vista del proyecto: ${c.title}`" loading="lazy"></div>
        <div style="display:flex;flex-direction:column;gap:10px">
          <h3 class="h3" style="font-size:28px">{{ c.title }}</h3>
          <p class="mut">{{ c.short }}</p>
          <p class="tags">{{ c.tools }}</p>
        </div>
        <span class="ar"><Icono name="flecha" /></span>
      </NuxtLink>
      <hr class="rule">
    </div></section>

    <section class="sec"><div class="wrap">
      <div class="sh" style="margin-bottom:14px">
        <div style="display:flex;flex-direction:column;gap:10px"><span class="eyebrow">Más trabajo</span><h2 class="h2">Otros proyectos</h2></div>
      </div>
      <div style="border-bottom:1px solid var(--page-border)">
        <div v-for="p in otros_proyectos" :key="p.nombre" class="dt" style="padding:22px 0">
          <span class="x" style="min-width:230px;flex:0 0 250px"><b style="font-family:var(--font-display);font-size:20px;font-weight:600">{{ p.nombre }}</b><br><span class="mono" style="color:var(--page-accent);font-weight:700">{{ p.cliente }}</span></span>
          <span class="x">{{ p.descripcion }}</span>
          <span class="tags" style="flex:0 0 200px"><span v-if="esPendiente(p.stack)" class="cf">{{ p.stack }}</span><template v-else>{{ p.stack }}</template></span>
        </div>
      </div>
    </div></section>

    <hr class="rule">
    <section class="sec"><div class="wrap cols2" style="align-items:center">
      <div style="display:flex;flex-direction:column;gap:16px">
        <span class="eyebrow">Siguiente paso</span><h2 class="h2">¿Quieres un proyecto como estos?</h2>
        <p class="lead mut" style="max-width:30em">Cuéntame el contexto y te respondo con un diagnóstico de alcance antes de proponer cualquier cosa.</p>
      </div>
      <div style="display:flex;flex-direction:column;gap:16px">
        <div style="border-bottom:1px solid var(--page-border)">
          <div class="dt" style="padding:14px 0"><span class="lab">WhatsApp</span><span><a class="lk" style="min-height:auto" :href="perfil.whatsapp_link">{{ perfil.whatsapp }}</a></span></div>
          <div class="dt" style="padding:14px 0"><span class="lab">Correo</span><a class="lk" style="min-height:auto" :href="`mailto:${perfil.correo}`">{{ perfil.correo }}</a></div>
        </div>
        <div style="display:flex;gap:12px;flex-wrap:wrap">
          <a class="btn" :href="enlaceWhatsApp('Hola Cristian, vi tus proyectos y quiero conversar sobre algo parecido para mi organización.')"><Icono name="whatsapp" /> Escríbeme por WhatsApp</a>
          <a class="btn s" :href="`mailto:${perfil.correo}`">Correo</a>
        </div>
      </div>
    </div></section>
  </div>
</template>
