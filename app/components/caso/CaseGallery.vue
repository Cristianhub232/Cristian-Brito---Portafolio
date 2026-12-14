<script setup lang="ts">
/**
 * Galería de un caso (clases .gal / .shot del diseño) con visor ampliado.
 * El visor usa <dialog> nativo: Esc lo cierra y el foco queda atrapado dentro.
 */
const props = defineProps<{
  imagenes: { archivo: string; pie: string }[]
  /** Posiciones (desde 1) que ocupan todo el ancho; por defecto solo la primera. */
  anchas?: number[]
}>()

const anchas = computed(() => new Set(props.anchas ?? [1]))
const num = (i: number) => String(i + 1).padStart(2, '0')

const dialogo = ref<HTMLDialogElement | null>(null)
const abierta = ref<number | null>(null)
const actual = computed(() => (abierta.value === null ? null : props.imagenes[abierta.value] ?? null))

function abrir(i: number) {
  abierta.value = i
  dialogo.value?.showModal()
}
function cerrar() {
  dialogo.value?.close()
}
function mover(paso: number) {
  if (abierta.value === null) return
  const n = props.imagenes.length
  abierta.value = (abierta.value + paso + n) % n
}
function teclas(e: KeyboardEvent) {
  if (e.key === 'ArrowLeft') { mover(-1); e.preventDefault() }
  if (e.key === 'ArrowRight') { mover(1); e.preventDefault() }
}
// Un clic en el fondo (fuera de la figura) cierra el visor.
function clicFondo(e: MouseEvent) {
  if (e.target === dialogo.value) cerrar()
}
</script>

<template>
  <div class="gal">
    <figure v-for="(img, i) in imagenes" :key="img.archivo" :class="anchas.has(i + 1) ? 'w' : ''">
      <div class="shot">
        <button class="ampliar" type="button" :aria-label="`Ampliar imagen ${num(i)}: ${img.pie}`" @click="abrir(i)">
          <img :src="`/img/${img.archivo}`" :alt="img.pie" loading="lazy">
        </button>
      </div>
      <figcaption><b>{{ num(i) }}</b>{{ img.pie }}</figcaption>
    </figure>
  </div>

  <!-- eslint-disable-next-line vuejs-accessibility/no-static-element-interactions -->
  <dialog ref="dialogo" class="visor-img" aria-label="Imagen ampliada" @close="abierta = null" @click="clicFondo" @keydown="teclas">
    <figure v-if="actual && abierta !== null">
      <img :src="`/img/${actual.archivo}`" :alt="actual.pie">
      <figcaption><b>{{ num(abierta) }}</b>{{ actual.pie }}</figcaption>
    </figure>
    <div class="ctl">
      <template v-if="imagenes.length > 1">
        <button class="navb" type="button" aria-label="Imagen anterior" @click="mover(-1)"><Icono name="flecha-izq" /></button>
        <button class="navb" type="button" aria-label="Imagen siguiente" @click="mover(1)"><Icono name="flecha" /></button>
      </template>
      <button class="navb" type="button" aria-label="Cerrar" @click="cerrar"><Icono name="cerrar" /></button>
    </div>
  </dialog>
</template>

<style scoped>
/* Botón invisible alrededor de cada captura: conserva el aspecto de .shot */
.ampliar{display:block;width:100%;padding:0;margin:0;border:0;background:none;cursor:zoom-in;color:inherit}
.ampliar:focus-visible{outline:2px solid var(--page-accent);outline-offset:4px}

.visor-img{max-width:min(1200px,94vw);max-height:94vh;width:auto;padding:16px;border:1px solid var(--page-border);background:var(--page-surface);color:var(--page-text);overflow:auto}
.visor-img::backdrop{background:rgba(0,0,0,.78)}
.visor-img figure{margin:0}
.visor-img img{display:block;max-width:100%;max-height:calc(94vh - 120px);width:auto;height:auto;margin:0 auto}
.visor-img figcaption{font-size:14px;color:var(--page-muted);padding:12px 4px 0;line-height:1.45}
.visor-img figcaption b{font-family:var(--mono);font-size:11.5px;color:var(--page-gold);margin-right:8px;font-weight:700}
.ctl{display:flex;justify-content:flex-end;gap:8px;margin-top:12px}
.ctl .navb{width:44px}
</style>
