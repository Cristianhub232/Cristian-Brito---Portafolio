<script setup lang="ts">
/**
 * Consola 2D de la simulación de réplica: barra de estado, escenarios,
 * incidentes, diagrama por capas, métricas, histórico y bitácora.
 * Toda la lógica vive en useReplicationSim(); aquí solo se presenta.
 */
const { simulacion } = useContenido()
const { s, estado, miles, hhmm, pausar, irEscenario, cortar, rafaga, provocarDescuadre } = useReplicationSim()

const VISTAS = simulacion.vistas_dwh_mart
const nombresEscenario = { dia: 'Operación diaria', noche: 'Ventana nocturna 03:00', mes: 'Recálculo mensual' } as const

const escenarios = [
  { id: 'dia', titulo: 'Operación diaria', sub: 'Réplica continua' },
  { id: 'noche', titulo: 'Ventana 03:00', sub: 'Lote y refresco nocturno' },
  { id: 'mes', titulo: 'Recálculo mensual', sub: `Padrón de ${simulacion.padron_filas} filas` }
] as const

const reloj = computed(() => hhmm(s.minuto))

const filasFuentes = computed(() => simulacion.fuentes.map((nombre, i) => ({ nombre, caudal: miles(s.fuentes[i] ?? 0) + ' filas/s' })))
const totalEntrante = computed(() => s.fuentes.reduce((a, b) => a + b, 0))

// Barra del padrón: depende del escenario.
const padronTexto = computed(() => {
  if (s.escenario === 'mes') return s.padron < 100 ? `cargando ${s.padron} %` : 'cargado'
  if (s.escenario === 'noche') return s.lote < 100 ? `lote ${s.lote} %` : 'lote completo'
  return 'próximo lote 00:00'
})
const padronAncho = computed(() => (s.escenario === 'mes' ? s.padron : s.escenario === 'noche' ? s.lote : 100) + '%')

// Carriles animados entre columnas.
const carril1 = computed(() => ({ fast: s.rafaga }))
const carril2 = computed(() => (s.cortada ? { halt: true } : { fast: s.rafaga || s.pendientes > 0 }))
const carril3 = computed(() => (s.descuadre > 3 ? { halt: true } : { slow: true }))

const frescura = computed(() => {
  const f = s.frescura
  if (f < 1) return f.toFixed(1).replace('.', ',') + ' s'
  if (f < 120) return Math.round(f) + ' s'
  return Math.round(f / 60) + ' min'
})

// Barras del histórico (alto relativo entre el mínimo y el máximo).
const barras = computed(() => {
  const sp = s.historico.length ? s.historico : [1]
  const max = Math.max(...sp)
  const min = Math.min(...sp)
  return sp.map((v) => (max === min ? 60 : Math.round(25 + ((v - min) / (max - min)) * 75)) + '%')
})

const calidad = computed(() =>
  s.descuadre > 3 ? { cls: 'err', txt: 'descuadre · vista retenida' }
    : s.descuadre > 0 ? { cls: 'warn', txt: 're-sincronizando' }
      : { cls: '', txt: 'conteos y sumas cuadran' })
const tablerosAviso = computed(() => s.cortada || s.descuadre > 0)
</script>

<template>
  <HxFrame>
    <div class="sim" aria-label="Simulación de replicación de datos">
      <div class="sbar">
        <span class="spill" :class="estado.nivel" role="status"><i />{{ estado.texto }}</span>
        <span class="mono">Día {{ s.dia }} · {{ reloj }}</span>
        <span class="mono mut grow">{{ nombresEscenario[s.escenario] }}</span>
        <span class="mono mut">Cifras de flujo ilustrativas</span>
        <button class="sbtn" type="button" @click="pausar">{{ s.corriendo ? 'Pausar' : 'Reanudar' }}</button>
      </div>

      <div class="sctrl">
        <div class="sgrp">
          <span class="lab">Escenario</span>
          <div>
            <button v-for="e in escenarios" :key="e.id" class="sopt" :class="{ on: s.escenario === e.id }" type="button" :aria-pressed="s.escenario === e.id" @click="irEscenario(e.id)">
              <b>{{ e.titulo }}</b><span>{{ e.sub }}</span>
            </button>
          </div>
        </div>
        <div class="sgrp">
          <span class="lab">Provoca un incidente</span>
          <div>
            <button class="sopt danger" :class="{ on: s.cortada }" type="button" @click="cortar">
              <b>{{ s.cortada ? 'Restablecer réplica' : 'Cortar réplica' }}</b><span>{{ s.cortada ? 'La cola se vacía sola' : 'Falla la red o el almacén' }}</span>
            </button>
            <button class="sopt" :class="{ on: s.rafaga }" type="button" @click="rafaga">
              <b>{{ s.rafaga ? 'Terminar ráfaga' : 'Ráfaga ×5' }}</b><span>{{ s.rafaga ? 'Vuelve el ritmo normal' : 'Cierre de mes' }}</span>
            </button>
            <button class="sopt danger" :class="{ on: s.descuadre > 0 }" type="button" @click="provocarDescuadre">
              <b>Provocar descuadre</b><span>El control no cuadra</span>
            </button>
          </div>
        </div>
      </div>

      <div class="sdiag">
        <div class="scol">
          <span class="lab">Fuentes</span>
          <div v-for="r in filasFuentes" :key="r.nombre" class="src"><span>{{ r.nombre }}</span><span>{{ r.caudal }}</span></div>
          <div class="src" style="flex-direction:column;gap:6px">
            <div style="display:flex;justify-content:space-between;gap:10px"><span>Padrón nacional</span><span>{{ padronTexto }}</span></div>
            <div class="bar"><i :style="{ width: padronAncho }" /></div>
          </div>
        </div>
        <div class="lane" :class="carril1" aria-hidden="true"><i /><i /><i /></div>
        <div class="scol">
          <span class="lab">Captura y cola</span>
          <div class="nd" :class="{ warn: s.rafaga }"><b>Debezium · captura</b><span>{{ miles(totalEntrante) }} cambios/s</span></div>
          <div class="nd" :class="{ warn: s.pendientes > 0 }"><b>Kafka · cola</b><span>{{ miles(s.pendientes) }} en cola</span></div>
        </div>
        <div class="lane" :class="carril2" aria-hidden="true"><i /><i /><i /></div>
        <div class="scol">
          <span class="lab">Oracle 19c</span>
          <div class="nd" :class="{ err: s.cortada }"><b>Esquemas espejo</b><span>{{ s.cortada ? 'sin conexión' : `escribiendo ${miles(s.aplicadas)} filas/s` }}</span></div>
          <div class="nd"><b>Integración</b><span>RIF único · tasa BCV · geografía</span></div>
          <div class="nd" :class="{ warn: s.descuadre > 0 }">
            <b>DWH_MART</b><span>{{ s.vistas }} / {{ VISTAS }} vistas · corte {{ s.corte }}</span>
            <div class="bar"><i :style="{ width: s.job + '%' }" /></div>
            <span>{{ s.job < 100 ? `refrescando ${s.job} %` : 'refresco completo' }}</span>
          </div>
        </div>
        <div class="lane" :class="carril3" aria-hidden="true"><i /><i /><i /></div>
        <div class="scol">
          <span class="lab">Control y consumo</span>
          <div class="nd" :class="calidad.cls"><b>Control de calidad</b><span>{{ calidad.txt }}</span></div>
          <div class="nd" :class="{ warn: tablerosAviso }"><b>Metabase · StarBI</b><span>{{ tablerosAviso ? 'muestran el último corte bueno' : `leyendo el corte ${s.corte}` }}</span></div>
          <div class="nd"><b>Monitoreo</b><span>Prometheus · Grafana</span></div>
        </div>
      </div>

      <div class="sbot">
        <div class="smet">
          <span class="lab">Métricas en vivo</span>
          <div class="mets">
            <div class="met"><b>{{ miles(s.aplicadas) }}</b><span>filas/s aplicadas en Oracle</span></div>
            <div class="met"><b>{{ miles(s.pendientes) }}</b><span>cambios en cola</span></div>
            <div class="met"><b>{{ frescura }}</b><span>frescura: de la fuente al almacén</span></div>
            <div class="met"><b>{{ s.corte }}</b><span>último corte de DWH_MART</span></div>
          </div>
          <span class="lab">Cambios por segundo · últimos 28 s</span>
          <div class="spark" aria-hidden="true"><i v-for="(h, i) in barras" :key="i" :style="{ height: h }" /></div>
        </div>
        <div class="slog">
          <span class="lab">Bitácora</span>
          <div class="lines" aria-live="off">
            <div v-for="g in s.bitacora" :key="g.id" class="ln" :class="g.cls"><span>{{ g.ts }}</span><span>{{ g.txt }}</span></div>
          </div>
        </div>
      </div>
    </div>
  </HxFrame>
</template>
