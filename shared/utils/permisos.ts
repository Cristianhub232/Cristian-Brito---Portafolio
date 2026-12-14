/**
 * Roles y permisos. Archivo compartido: lo usan el servidor (para proteger la API)
 * y el cliente (para mostrar u ocultar apartados). La regla que manda es siempre
 * la del servidor; la del cliente solo es cosmética.
 *
 * Dos niveles:
 *  1. Permisos por rol (qué tipo de cosas puede hacer).
 *  2. Acceso por proyecto (tabla proyecto_accesos): a qué proyectos entra un cliente
 *     y qué secciones de cada proyecto ve. El admin ve todo.
 *
 * Detalle en docs/ROLES-Y-PERMISOS.md.
 */

export const ROLES = ['admin', 'cliente'] as const
export type Rol = (typeof ROLES)[number]

export const PERMISOS = {
  'portal:ver': 'Entrar al portal privado',
  'proyectos:ver': 'Ver los proyectos a los que tiene acceso',
  'proyectos:gestionar': 'Crear, editar y cerrar cualquier proyecto',
  'archivos:ver': 'Ver y descargar archivos de sus proyectos',
  'archivos:subir': 'Subir archivos',
  'archivos:borrar': 'Borrar archivos',
  'archivos:privados': 'Ver los archivos personales del administrador',
  'docs:ver': 'Leer la documentación de sus proyectos',
  'docs:editar': 'Escribir y editar documentación',
  'usuarios:gestionar': 'Crear usuarios, cambiar roles y asignar accesos',
  'panel:ver': 'Ver el panel de control de proyectos activos',
  'bitacora:ver': 'Ver la bitácora de accesos y cambios'
} as const
export type Permiso = keyof typeof PERMISOS

const TODOS = Object.keys(PERMISOS) as Permiso[]

export const PERMISOS_POR_ROL: Record<Rol, readonly Permiso[]> = {
  admin: TODOS,
  cliente: ['portal:ver', 'proyectos:ver', 'archivos:ver', 'docs:ver']
}

/** Secciones de un proyecto que se pueden abrir o cerrar a cada cliente. */
export const SECCIONES_PROYECTO = {
  resumen: 'Resumen y estado',
  avance: 'Avance y entregables',
  archivos: 'Archivos',
  documentos: 'Documentación'
} as const
export type SeccionProyecto = keyof typeof SECCIONES_PROYECTO
export const SECCIONES_POR_DEFECTO: SeccionProyecto[] = ['resumen', 'avance', 'archivos', 'documentos']

export const ETIQUETA_ROL: Record<Rol, string> = { admin: 'Administrador', cliente: 'Cliente' }

export function esRol(v: unknown): v is Rol {
  return typeof v === 'string' && (ROLES as readonly string[]).includes(v)
}

export function tienePermiso(rol: Rol | undefined | null, permiso: Permiso): boolean {
  if (!rol) return false
  return PERMISOS_POR_ROL[rol]?.includes(permiso) ?? false
}
