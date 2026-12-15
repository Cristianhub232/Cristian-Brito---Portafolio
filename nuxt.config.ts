// Configuración de Nuxt. Ver docs/ARQUITECTURA.md para el porqué de cada pieza.
export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',
  devtools: { enabled: true },
  modules: ['nuxt-auth-utils'],

  // Componentes por carpeta (sitio/, portal/) pero sin prefijo en el nombre.
  components: [{ path: '~/components', pathPrefix: false }],

  css: [
    '@fontsource/space-grotesk/500.css',
    '@fontsource/space-grotesk/600.css',
    '@fontsource/space-grotesk/700.css',
    '@fontsource/inter/400.css',
    '@fontsource/inter/500.css',
    '@fontsource/inter/600.css',
    '@fontsource/inter/700.css',
    '@fontsource/jetbrains-mono/400.css',
    '@fontsource/jetbrains-mono/500.css',
    '@fontsource/jetbrains-mono/600.css',
    'lenis/dist/lenis.css',
    '~/assets/css/diseno.css',
    '~/assets/css/app.css'
  ],

  // Transición entre páginas con View Transitions (del Scroll Saga Kit).
  experimental: { viewTransition: true },

  app: {
    head: {
      htmlAttrs: { lang: 'es' },
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'theme-color', content: '#0A0B0D' }
      ],
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }]
    }
  },

  runtimeConfig: {
    // Sin DATABASE_URL se usa PGlite (PostgreSQL embebido) en .data/pglite.
    databaseUrl: '',
    // Carpeta donde se guardan los archivos del área privada.
    storageDir: './storage',
    // Primer administrador: se crea al arrancar si no existe ningún admin.
    adminEmail: '',
    adminPassword: '',
    adminNombre: 'Administrador',
    public: {
      // URL pública del sitio, sin barra final (NUXT_PUBLIC_SITE_URL). Se usa en las
      // etiquetas de vista previa (og:url, og:image), que deben ser absolutas.
      siteUrl: ''
    },
    session: {
      maxAge: 60 * 60 * 8, // 8 horas
      cookie: { sameSite: 'lax' }
    }
  },

  routeRules: {
    '/portal/**': { ssr: true, headers: { 'X-Robots-Tag': 'noindex, nofollow' } },
    '/login': { headers: { 'X-Robots-Tag': 'noindex, nofollow' } }
  },

  nitro: {
    experimental: { tasks: true }
  },

  typescript: { strict: true }
})
