# Despliegue en el VPS

Requisitos en el servidor: Docker con Compose y un dominio cuyo registro A apunte a la IP del VPS.

## Primera vez

```bash
# 1. Copia el proyecto al servidor (git clone o rsync, sin node_modules)
cd /srv/portafolio

# 2. Crea el .env de producción
cp .env.example .env
nano .env
```

Valores que tienes que poner en producción:

```dotenv
NUXT_APP_SECRET=<openssl rand -base64 32>
POSTGRES_PASSWORD=<openssl rand -base64 24>
NUXT_ADMIN_EMAIL=tu-correo@dominio.com
NUXT_ADMIN_PASSWORD=<12 caracteres o más>
NUXT_ADMIN_NOMBRE=Cristian Brito
DOMINIO=tudominio.com
# NUXT_DATABASE_URL lo rellena docker-compose: déjalo vacío
```

```bash
# 3. Levanta todo
docker compose up -d --build

# 4. Comprueba
docker compose ps
docker compose logs -f app      # debe decir «Administrador inicial creado»
curl -I https://tudominio.com
```

Cuando hayas entrado por primera vez, **borra `NUXT_ADMIN_PASSWORD` del `.env`**. El admin ya existe en la base de datos.

## Actualizar

```bash
git pull
docker compose up -d --build app     # las migraciones se aplican al arrancar
```

## Respaldos

`deploy/respaldo.sh` guarda la base de datos (`pg_dump`) y la carpeta de archivos, y conserva 14 días. Para programarlo en cron:

```cron
0 3 * * *  cd /srv/portafolio && ./deploy/respaldo.sh >> /var/log/portafolio-respaldo.log 2>&1
```

Copia `respaldos/` fuera del VPS con tu rutina habitual.

Para restaurar:

```bash
docker compose exec -T db pg_restore -U portafolio -d portafolio --clean < respaldos/db_FECHA.dump
docker compose run --rm -v "$(pwd)/respaldos:/r" --entrypoint sh app -c "tar xzf /r/archivos_FECHA.tgz -C /app"
```

## Qué vive dónde

| Dato | Volumen Docker | ¿Entra en el respaldo? |
|---|---|---|
| Base de datos | `pgdata` | Sí (`pg_dump`) |
| Archivos subidos al portal | `archivos` → `/app/storage` | Sí (tar) |
| Certificados HTTPS | `caddy_data` | No: Caddy los vuelve a pedir |

## Alternativa sin Docker

```bash
npm ci && npm run build
NUXT_DATABASE_URL=postgres://… NUXT_APP_SECRET=… node .output/server/index.mjs
```

En ese caso, copia también `server/database/migraciones/` junto a `.output/`. La app busca las migraciones en `./server/database/migraciones`, relativo a la carpeta desde la que la arrancas.
