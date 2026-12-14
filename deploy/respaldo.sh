#!/usr/bin/env sh
# Respaldo de base de datos y archivos. Úsalo desde cron en el VPS, por ejemplo:
#   0 3 * * *  cd /srv/portafolio && ./deploy/respaldo.sh >> /var/log/portafolio-respaldo.log 2>&1
set -eu
DESTINO=${DESTINO:-./respaldos}
FECHA=$(date +%Y-%m-%d_%H%M)
mkdir -p "$DESTINO"
docker compose exec -T db pg_dump -U portafolio -Fc portafolio > "$DESTINO/db_$FECHA.dump"
docker compose run --rm -T -v "$(pwd)/$DESTINO:/respaldo" --entrypoint sh app -c "tar czf /respaldo/archivos_$FECHA.tgz -C /app storage"
# Conserva 14 días
find "$DESTINO" -type f -mtime +14 -delete
echo "Respaldo $FECHA listo en $DESTINO"
