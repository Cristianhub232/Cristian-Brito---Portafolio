import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

/**
 * (Del Scroll Saga Kit) Scroll suave con Lenis acoplado al ticker de GSAP.
 * Desactivado si el usuario pidió reducir el movimiento.
 * Solo se usa en el sitio público: el portal mantiene el scroll nativo.
 */
export default defineNuxtPlugin((nuxtApp) => {
  gsap.registerPlugin(ScrollTrigger)
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const lenis = new Lenis({ lerp: 0.1, smoothWheel: !reduced, syncTouch: false })
  lenis.on('scroll', ScrollTrigger.update)
  gsap.ticker.add((time) => lenis.raf(time * 1000))
  gsap.ticker.lagSmoothing(0)

  nuxtApp.hook('page:finish', () => {
    lenis.scrollTo(0, { immediate: true, force: true })
    setTimeout(() => ScrollTrigger.refresh(), 60)
  })

  return { provide: { lenis } }
})
