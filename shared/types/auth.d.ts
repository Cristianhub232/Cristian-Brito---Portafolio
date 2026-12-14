// Forma del usuario guardado en la sesión (cookie cifrada de nuxt-auth-utils).
declare module '#auth-utils' {
  interface User {
    id: number
    email: string
    nombre: string
    rol: 'admin' | 'cliente'
  }
  interface UserSession {
    iniciadaEn: number
  }
}
export {}
