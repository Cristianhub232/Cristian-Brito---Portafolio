/**
 * Estado y lógica de la simulación de réplica y Data Warehouse (sin UI).
 *
 * Cada tick (1 s real) avanza un minuto simulado:
 *  - caudal = base × (0,25 de noche | 0,5 recálculo | 1) × (5 si ráfaga) × ruido ±15 %
 *  - capacidad de aplicación = 1.400 filas/s; lo que excede va a la cola
 *  - réplica cortada: todo va a la cola y la frescura sube 60 s por tick
 *  - descuadre: 6 ticks con la vista retenida (36/37), 3 re-sincronizando y luego publicada
 *  - noche: lote 0→100 % y, a partir de las 03:00, job 0→100 % → nuevo corte
 *  - mes: padrón 0→100 % (30 M filas) → «Brecha 1 recalculada»
 *
 * El estado inicial es determinista (igual en servidor y cliente); el azar y el
 * temporizador solo existen en el cliente, después de montar.
 */

export type SimEscenario = 'dia' | 'noche' | 'mes'
export type SimNivel = '' | 'ok' | 'warn' | 'err'
export interface SimLinea { id: number; ts: string; txt: string; cls: SimNivel }

const MAX_BITACORA = 9
const MAX_HISTORICO = 28

// Tablas de ejemplo para las líneas de la bitácora (ilustrativas).
const TABLAS = ['portal_municipal.pago', 'portal_municipal.declaracion', 'nucleo.declaracion', 'nucleo.licencia', 'parafiscal.aporte', 'portal_estatal.orden_pago']

const pad = (n: number) => (n < 10 ? '0' : '') + n
/** Minuto del día → «hh:mm». */
const hhmm = (m: number) => pad(Math.floor(m / 60) % 24) + ':' + pad(m % 60)
/** Entero con separador de miles «.» (estilo venezolano). */
const miles = (n: number) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.')
const rifFalso = () => 'J-' + String(10000000 + Math.floor(Math.random() * 89999999)) + '-' + Math.floor(Math.random() * 10)

export function useReplicationSim() {
  const { simulacion } = useContenido()
  const BASE = simulacion.caudal_base_filas_s
  const CAPACIDAD = simulacion.capacidad_aplicacion_filas_s
  const VISTAS = simulacion.vistas_dwh_mart

  let sigId = 1
  const linea = (ts: string, txt: string, cls: SimNivel = ''): SimLinea => ({ id: sigId++, ts, txt, cls })

  const s = reactive({
    corriendo: true,
    cortada: false,
    rafaga: false,
    /** Ticks restantes del descuadre (0 = sin descuadre). */
    descuadre: 0,
    escenario: 'dia' as SimEscenario,
    dia: 12,
    minuto: 600,
    pendientes: 0,
    /** Segundos de retraso entre la fuente y el almacén. */
    frescura: 0.2,
    /** Filas/s aplicadas en Oracle. */
    aplicadas: 812,
    fuentes: [...BASE],
    historico: [780, 812, 798, 845, 820, 790, 805, 830, 812, 801, 826, 815],
    job: 100,
    lote: 100,
    padron: 100,
    corte: simulacion.refresco,
    vistas: VISTAS,
    posicion: 5194293,
    bitacora: [linea('10:00:02', 'Réplica continua activa · 8 flujos', 'ok')] as SimLinea[]
  })

  const registrar = (...nuevas: SimLinea[]) => {
    // Lo más reciente arriba.
    s.bitacora = [...nuevas.reverse(), ...s.bitacora].slice(0, MAX_BITACORA)
  }
  const ahora = () => hhmm(s.minuto) + ':00'

  function tick() {
    if (!s.corriendo) return
    const add: SimLinea[] = []
    const ts = () => hhmm(s.minuto) + ':' + pad(Math.floor(Math.random() * 60))

    s.minuto += 1
    if (s.minuto >= 1440) { s.minuto = 0; s.dia += 1 }

    let k = s.escenario === 'noche' ? 0.25 : s.escenario === 'mes' ? 0.5 : 1
    if (s.rafaga) k *= 5
    s.fuentes = BASE.map((b) => Math.round(b * k * (0.85 + Math.random() * 0.3)))
    const entrantes = s.fuentes.reduce((a, b) => a + b, 0)

    if (s.cortada) {
      s.pendientes += entrantes
      s.frescura += 60
      s.aplicadas = 0
      add.push(linea(ts(), 'Réplica detenida · ' + miles(s.pendientes) + ' cambios esperan en cola', 'err'))
    } else {
      const total = s.pendientes + entrantes
      const aplicadas = Math.min(total, CAPACIDAD)
      const habiaCola = s.pendientes
      s.pendientes = total - aplicadas
      s.aplicadas = aplicadas
      s.frescura = s.pendientes > 0 ? Math.max(0.4, (s.pendientes / CAPACIDAD) * 60) : 0.1 + Math.random() * 0.2
      if (habiaCola > 0 && s.pendientes === 0) add.push(linea(ts(), 'Cola vacía · réplica al día', 'ok'))
      for (let j = 0; j < 2; j++) {
        s.posicion += 1 + Math.floor(Math.random() * 40)
        const tabla = TABLAS[Math.floor(Math.random() * TABLAS.length)]
        add.push(linea(ts(), `${tabla} ${rifFalso()} → espejo · pos ${miles(s.posicion)}`))
      }
    }
    s.historico = [...s.historico, entrantes].slice(-MAX_HISTORICO)

    if (s.escenario === 'noche') {
      if (s.lote < 100) {
        s.lote = Math.min(100, s.lote + 14)
        if (s.lote === 100) add.push(linea(ts(), 'Carga por lote del padrón nacional completa', 'ok'))
      } else if (s.job < 100 && s.minuto >= 180) {
        s.job = Math.min(100, s.job + 12)
        if (s.job === 100) {
          s.corte = hhmm(s.minuto)
          add.push(linea(ts(), `Job DWH_MART · ${VISTAS} vistas refrescadas · conteos y sumas cuadran · corte publicado`, 'ok'))
        }
      }
    }
    if (s.escenario === 'mes' && s.padron < 100) {
      s.padron = Math.min(100, s.padron + 7)
      if (s.padron === 100) add.push(linea(ts(), `Padrón nacional cargado (${simulacion.padron_filas} filas) · Brecha 1 recalculada`, 'ok'))
    }
    if (s.descuadre > 0) {
      s.descuadre -= 1
      if (s.descuadre === 3) add.push(linea(ts(), 'Re-sincronizando MV_RECAUDACION_MES desde el origen…', 'warn'))
      if (s.descuadre === 0) {
        s.vistas = VISTAS
        add.push(linea(ts(), 'MV_RECAUDACION_MES cuadra con el origen · vista publicada', 'ok'))
      }
    }
    if (add.length) registrar(...add)
  }

  // ── Acciones ──────────────────────────────────────────────
  function pausar() { s.corriendo = !s.corriendo }

  function irEscenario(e: SimEscenario) {
    if (e === 'dia') {
      Object.assign(s, { escenario: e, dia: 12, minuto: 600, lote: 100, job: 100, padron: 100 })
      registrar(linea('10:00:00', 'SimEscenario · operación diaria'))
    } else if (e === 'noche') {
      Object.assign(s, { escenario: e, dia: 12, minuto: 160, lote: 0, job: 0, padron: 100 })
      registrar(linea('02:40:00', 'SimEscenario · ventana nocturna: carga por lote y refresco de las 03:00'))
    } else {
      Object.assign(s, { escenario: e, dia: 1, minuto: 20, lote: 100, job: 100, padron: 0 })
      registrar(linea('00:20:00', 'SimEscenario · recálculo mensual: carga del padrón nacional'))
    }
  }

  function cortar() {
    s.cortada = !s.cortada
    registrar(s.cortada
      ? linea(ahora(), 'Conexión con Oracle perdida · los cambios se encolan en Kafka', 'err')
      : linea(ahora(), 'Réplica restablecida · aplicando cambios en cola', 'warn'))
  }

  function rafaga() {
    s.rafaga = !s.rafaga
    registrar(linea(ahora(), s.rafaga ? 'Ráfaga ×5 · la cola absorbe el pico' : 'Ráfaga terminada', 'warn'))
  }

  function provocarDescuadre() {
    if (s.descuadre > 0) return
    s.descuadre = 9
    s.vistas = VISTAS - 1
    registrar(linea(ahora(), 'ALERTA · MV_RECAUDACION_MES no cuadra con el origen (conteo −12) · vista retenida', 'err'))
  }

  // ── Estado resumido (para la píldora y la región aria-live) ──
  const estado = computed<{ texto: string; nivel: SimNivel }>(() => {
    if (s.cortada) return { texto: 'Réplica cortada', nivel: 'err' }
    if (s.descuadre > 3) return { texto: 'Descuadre detectado', nivel: 'err' }
    if (s.descuadre > 0) return { texto: 'Re-sincronizando', nivel: 'warn' }
    if (s.rafaga) return { texto: 'Ráfaga ×5', nivel: 'warn' }
    if (s.pendientes > 0) return { texto: 'Poniéndose al día', nivel: 'warn' }
    return { texto: 'Réplica activa', nivel: '' }
  })

  // ── Ciclo de vida: el reloj solo corre en el cliente ──────
  let timer: ReturnType<typeof setInterval> | undefined
  function iniciar() {
    if (timer) return
    timer = setInterval(() => {
      if (document.hidden) return // pestaña oculta: no gastar ticks
      try { tick() } catch { /* la simulación nunca debe romper la página */ }
    }, 1000)
  }
  function detener() {
    if (timer) clearInterval(timer)
    timer = undefined
  }

  onMounted(() => {
    // Con movimiento reducido arranca en pausa; el usuario puede reanudarla.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) s.corriendo = false
    iniciar()
  })
  onBeforeUnmount(detener)

  return { s: readonly(s), estado, miles, hhmm, tick, pausar, irEscenario, cortar, rafaga, provocarDescuadre, iniciar, detener }
}
