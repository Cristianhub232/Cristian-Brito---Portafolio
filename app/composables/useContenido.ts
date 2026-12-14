import contenido from '~/data/contenido.json'

/** Todo el texto del sitio vive en app/data/contenido.json. Ver docs/CONTENIDO.md. */
export type Contenido = typeof contenido
export type Caso = Contenido['casos'][number]
export type Servicio = Contenido['servicios'][number]

export function useContenido() {
  return contenido
}

export function useCaso(slug: string) {
  return contenido.casos.find((c) => c.slug === slug)
}

/** Enlace de WhatsApp con mensaje precargado (varía según la página). */
export function enlaceWhatsApp(mensaje = 'Hola Cristian, vi tu portafolio y quiero conversar sobre un proyecto de datos.') {
  return `${contenido.perfil.whatsapp_link}?text=${encodeURIComponent(mensaje)}`
}
