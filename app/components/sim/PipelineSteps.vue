<script setup lang="ts">
/**
 * El recorrido en seis pasos: índice lateral fijo + artículos.
 * El paso activo sigue al scroll (el último artículo cuyo borde superior
 * pasó el 55 % de la ventana) y también se puede elegir con un clic.
 */
const props = defineProps<{ pista?: string }>()
const { metodo } = useContenido()
const pasos = metodo.pasos
const activo = ref(0)
const articulos: HTMLElement[] = []

function elegir(i: number) {
  activo.value = i
  const el = articulos[i]
  if (!el) return
  const reducido = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const lenis = useNuxtApp().$lenis as { scrollTo: (t: HTMLElement, o?: Record<string, unknown>) => void } | undefined
  if (lenis) lenis.scrollTo(el, { offset: -(window.innerHeight - el.offsetHeight) / 2, immediate: reducido })
  else el.scrollIntoView({ behavior: reducido ? 'auto' : 'smooth', block: 'center' })
}

let raf = 0
function alDesplazar() {
  if (raf) return
  raf = requestAnimationFrame(() => {
    raf = 0
    const limite = window.innerHeight * 0.55
    let a = 0
    articulos.forEach((el, i) => { if (el.getBoundingClientRect().top < limite) a = i })
    activo.value = a
  })
}

onMounted(() => window.addEventListener('scroll', alDesplazar, { passive: true }))
onBeforeUnmount(() => {
  window.removeEventListener('scroll', alDesplazar)
  if (raf) cancelAnimationFrame(raf)
})
</script>

<template>
  <div class="wrap pipe">
    <HxFrame class="pdiag">
      <span class="eyebrow">El recorrido</span>
      <div style="margin-top:14px">
        <template v-for="(p, i) in pasos" :key="p.k">
          <button class="pnode" :class="{ on: i === activo }" type="button" :aria-current="i === activo ? 'step' : undefined" @click="elegir(i)">
            <span class="k">{{ p.k }}</span><span class="v"><b>{{ p.name }}</b><span>{{ p.tag }}</span></span>
          </button>
          <div v-if="i !== pasos.length - 1" class="plink" aria-hidden="true" />
        </template>
      </div>
      <p v-if="props.pista" class="hand" style="font-size:21px;margin-top:16px">{{ props.pista }}</p>
    </HxFrame>
    <div>
      <article
        v-for="(p, i) in pasos" :id="`paso-${p.k}`" :key="p.k" :ref="(el) => { if (el) articulos[i] = el as HTMLElement }"
        class="pstep" :class="{ off: i !== activo }" data-step="1"
      >
        <span class="mono" style="color:var(--page-accent);font-weight:600">PASO {{ p.k }} / {{ String(pasos.length).padStart(2, '0') }} · {{ p.name }}</span>
        <h2 class="h2" style="font-size:clamp(28px,3.4vw,40px)">{{ p.title }}</h2>
        <p class="lead mut" style="font-size:17.5px">{{ p.text }}</p>
        <div class="chips"><span v-for="t in p.tech" :key="t" class="chip">{{ t }}</span></div>
        <p class="why">{{ p.why }}</p>
      </article>
    </div>
  </div>
</template>
