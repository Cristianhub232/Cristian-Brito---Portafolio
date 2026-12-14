import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

/**
 * (Del Scroll Saga Kit) Crea un gsap.context ligado al componente: todo lo
 * creado dentro (tweens + ScrollTriggers) se revierte al desmontar.
 * No hace nada si el usuario pidió reducir el movimiento.
 */
export function useGsapContext(
  scope: Ref<HTMLElement | null | undefined>,
  setup: (ctx: gsap.Context) => void
) {
  let ctx: gsap.Context | undefined
  onMounted(() => {
    gsap.registerPlugin(ScrollTrigger)
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ctx = gsap.context((self) => { if (!reduced) setup(self) }, scope.value ?? undefined)
  })
  onBeforeUnmount(() => ctx?.revert())
}
