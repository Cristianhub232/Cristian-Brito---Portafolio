import { defineConfig } from 'drizzle-kit'

export default defineConfig({
  dialect: 'postgresql',
  schema: './server/database/schema.ts',
  out: './server/database/migraciones',
  // Solo lo usa `npm run db:studio` contra un PostgreSQL real.
  dbCredentials: { url: process.env.NUXT_DATABASE_URL || 'postgres://portafolio:portafolio@localhost:5432/portafolio' }
})
