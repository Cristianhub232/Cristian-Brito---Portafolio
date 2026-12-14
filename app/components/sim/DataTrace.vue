<script setup lang="ts">
/** «Sigue un dato»: las paradas de un pago ficticio, capa por capa. */
const { metodo } = useContenido()
const paradas = metodo.seguir_un_dato
const sel = ref(0)
const parada = computed(() => paradas[sel.value]!)
const total = String(paradas.length).padStart(2, '0')

const ir = (i: number) => { sel.value = Math.min(Math.max(i, 0), paradas.length - 1) }
</script>

<template>
  <HxFrame class="sr">
    <div class="trace">
      <div class="stops" role="group" aria-label="Paradas del dato">
        <button v-for="(p, i) in paradas" :key="p.n" class="stop" :class="{ on: i === sel }" type="button" :aria-pressed="i === sel" @click="ir(i)">
          <span class="n">{{ p.n }}</span><span class="t">{{ p.t }}</span><span class="tg">{{ p.layer }}</span>
        </button>
      </div>
      <div class="rec">
        <span class="eyebrow">Parada {{ parada.n }} / {{ total }} · {{ parada.layer }}</span>
        <h3 class="h3">{{ parada.t }}</h3>
        <p class="mut">{{ parada.note }}</p>
        <pre class="code">{{ parada.code }}</pre>
        <div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:auto">
          <button class="btn s" type="button" @click="ir(sel - 1)">Anterior</button>
          <button class="btn" type="button" @click="ir(sel + 1)">Siguiente parada</button>
        </div>
      </div>
    </div>
  </HxFrame>
</template>
