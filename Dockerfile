# ── Construcción ────────────────────────────────────────────────
FROM node:24-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build

# ── Ejecución ───────────────────────────────────────────────────
FROM node:24-alpine
WORKDIR /app
ENV NODE_ENV=production HOST=0.0.0.0 PORT=3000 NUXT_STORAGE_DIR=/app/storage
COPY --from=build /app/.output ./.output
# Las migraciones se aplican al arrancar (server/utils/db.ts)
COPY --from=build /app/server/database/migraciones ./server/database/migraciones
RUN mkdir -p /app/storage && chown -R node:node /app
USER node
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=5s --start-period=20s CMD wget -qO- http://127.0.0.1:3000/api/salud || exit 1
CMD ["node", ".output/server/index.mjs"]
