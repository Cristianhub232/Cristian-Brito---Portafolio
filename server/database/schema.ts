/**
 * Esquema de la base de datos (Drizzle ORM, PostgreSQL).
 * Tras cambiar este archivo:  npm run db:generate  → crea una migración nueva en
 * server/database/migraciones, que se aplica sola al arrancar el servidor.
 */
import { sql } from 'drizzle-orm'
import { pgTable, serial, text, boolean, timestamp, integer, bigint, jsonb, date, primaryKey, index, uniqueIndex } from 'drizzle-orm/pg-core'

const creadoEn = () => timestamp('creado_en', { withTimezone: true }).notNull().defaultNow()

export const usuarios = pgTable('usuarios', {
  id: serial('id').primaryKey(),
  email: text('email').notNull(),
  nombre: text('nombre').notNull(),
  hash: text('hash').notNull(),
  rol: text('rol', { enum: ['admin', 'cliente'] }).notNull().default('cliente'),
  organizacion: text('organizacion'),
  activo: boolean('activo').notNull().default(true),
  ultimoAcceso: timestamp('ultimo_acceso', { withTimezone: true }),
  creadoEn: creadoEn()
}, (t) => [uniqueIndex('usuarios_email_unq').on(sql`lower(${t.email})`)])

export const proyectos = pgTable('proyectos', {
  id: serial('id').primaryKey(),
  slug: text('slug').notNull().unique(),
  nombre: text('nombre').notNull(),
  cliente: text('cliente'),
  descripcion: text('descripcion'),
  estado: text('estado', { enum: ['propuesta', 'activo', 'pausado', 'cerrado'] }).notNull().default('activo'),
  avance: integer('avance').notNull().default(0), // 0–100
  inicio: date('inicio'),
  finPrevisto: date('fin_previsto'),
  creadoEn: creadoEn(),
  actualizadoEn: timestamp('actualizado_en', { withTimezone: true }).notNull().defaultNow()
})

/** Qué proyectos ve cada cliente y qué secciones de cada uno (ver shared/utils/permisos.ts). */
export const proyectoAccesos = pgTable('proyecto_accesos', {
  usuarioId: integer('usuario_id').notNull().references(() => usuarios.id, { onDelete: 'cascade' }),
  proyectoId: integer('proyecto_id').notNull().references(() => proyectos.id, { onDelete: 'cascade' }),
  secciones: text('secciones').array().notNull().default(sql`ARRAY['resumen','avance','archivos','documentos']::text[]`),
  creadoEn: creadoEn()
}, (t) => [primaryKey({ columns: [t.usuarioId, t.proyectoId] })])

/** Archivos subidos. proyecto_id nulo = archivo personal del administrador. */
export const archivos = pgTable('archivos', {
  id: serial('id').primaryKey(),
  proyectoId: integer('proyecto_id').references(() => proyectos.id, { onDelete: 'set null' }),
  carpeta: text('carpeta').notNull().default('/'),
  nombre: text('nombre').notNull(),
  clave: text('clave').notNull().unique(), // nombre en disco dentro de storage/
  tipo: text('tipo'),
  tamano: bigint('tamano', { mode: 'number' }).notNull(),
  sha256: text('sha256'),
  subidoPor: integer('subido_por').references(() => usuarios.id, { onDelete: 'set null' }),
  creadoEn: creadoEn()
}, (t) => [index('archivos_proyecto_idx').on(t.proyectoId)])

/** Documentación en Markdown, propia (proyecto nulo) o de un proyecto. */
export const documentos = pgTable('documentos', {
  id: serial('id').primaryKey(),
  proyectoId: integer('proyecto_id').references(() => proyectos.id, { onDelete: 'cascade' }),
  slug: text('slug').notNull(),
  titulo: text('titulo').notNull(),
  contenido: text('contenido').notNull().default(''),
  orden: integer('orden').notNull().default(0),
  autorId: integer('autor_id').references(() => usuarios.id, { onDelete: 'set null' }),
  creadoEn: creadoEn(),
  actualizadoEn: timestamp('actualizado_en', { withTimezone: true }).notNull().defaultNow()
}, (t) => [uniqueIndex('documentos_proyecto_slug_unq').on(t.proyectoId, t.slug)])

/** Bitácora: accesos, intentos fallidos y cambios relevantes. */
export const bitacora = pgTable('bitacora', {
  id: serial('id').primaryKey(),
  usuarioId: integer('usuario_id').references(() => usuarios.id, { onDelete: 'set null' }),
  accion: text('accion').notNull(),
  detalle: jsonb('detalle'),
  ip: text('ip'),
  creadoEn: creadoEn()
}, (t) => [index('bitacora_fecha_idx').on(t.creadoEn)])
