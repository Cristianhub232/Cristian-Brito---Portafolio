/**
 * Etiquetas para la vista previa al compartir un enlace (LinkedIn, WhatsApp, X…).
 * LinkedIn exige URLs absolutas en og:url y og:image: se arman con la URL pública
 * del sitio (NUXT_PUBLIC_SITE_URL) o, si no está definida, con el origen de la petición.
 * Las imágenes de vista previa no deben mostrar datos reales de clientes (docs/CONTENIDO.md).
 */
interface Compartir {
  titulo: string
  descripcion: string
  /** Archivo dentro de public/img. Por defecto, la imagen general del portafolio. */
  imagen?: string
  /** Medidas de la imagen; las de public/img/og-*.png son 1200×627. Pon null si no se conocen. */
  ancho?: number | null
  alto?: number | null
}

export function useCompartir({ titulo, descripcion, imagen = 'og-portafolio.png', ancho = 1200, alto = 627 }: Compartir) {
  const { siteUrl } = useRuntimeConfig().public
  const pedido = useRequestURL()
  const base = String(siteUrl || pedido.origin).replace(/\/+$/, '')
  const route = useRoute()

  useSeoMeta({
    ogType: 'website',
    ogSiteName: 'Cristian Brito',
    ogLocale: 'es_VE',
    ogUrl: `${base}${route.path}`,
    ogTitle: titulo,
    ogDescription: descripcion,
    ogImage: `${base}/img/${imagen}`,
    ogImageWidth: ancho ?? undefined,
    ogImageHeight: alto ?? undefined,
    ogImageAlt: titulo,
    twitterCard: 'summary_large_image'
  })
}
