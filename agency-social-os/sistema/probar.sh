#!/usr/bin/env bash
# Prueba el sistema gratis en GitHub Codespaces o en una computadora con Docker. No sirve para trabajar con clientes reales.
set -euo pipefail
cd "$(dirname "$0")"
docker info >/dev/null 2>&1 || { echo "Docker todavía no está listo. Espera un minuto y vuelve a intentarlo."; exit 1; }
if [ -n "${CODESPACE_NAME:-}" ]; then
  export APP_URL="https://${CODESPACE_NAME}-3000.${GITHUB_CODESPACES_PORT_FORWARDING_DOMAIN:-app.github.dev}"
else
  export APP_URL=http://localhost:3000
fi
export DOMINIO=localhost ORIGENES_EXTRA=localhost:3000 REGISTRO=abierto EJEMPLO=si
if [ ! -f .env.prueba ]; then
  clave() { openssl rand -hex 24; }
  (umask 077; printf 'POSTGRES_PASSWORD=%s\nAPP_DB_PASSWORD=%s\nSECRETO=%s\n' "$(clave)" "$(clave)" "$(clave)" > .env.prueba)
fi
c() { docker compose -p aso-prueba --env-file .env.prueba -f docker-compose.yml -f docker-compose.probar.yml "$@"; }
if [ "${1:-}" = clave ]; then c exec -T web node scripts/clave.ts "${2:-}"; exit; fi
echo "Preparando todo. La primera vez puede tardar varios minutos."
[ "${1:-}" = --sin-construir ] || c build migrar media
c up -d --no-build web jobs media
for _ in $(seq 60); do
  if curl -fsS --noproxy '*' http://127.0.0.1:3000/salud >/dev/null 2>&1; then
    printf '\nListo. Abre esta dirección. Puedes ver el ejemplo o crear tu agencia:\n\n  %s\n\n' "$APP_URL"; exit 0
  fi
  sleep 2
done
echo "La web no respondió. Copia este mensaje y pide ayuda:"; c logs --tail 30 web migrar; exit 1
