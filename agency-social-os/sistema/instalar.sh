#!/usr/bin/env bash
# Instala o actualiza el sistema en un servidor con Docker. Uso: bash instalar.sh tu-dominio.com
set -euo pipefail
cd "$(dirname "$0")"
command -v docker >/dev/null || { echo "Primero instala Docker: https://docs.docker.com/engine/install/"; exit 1; }
if [ ! -f .env ]; then
  [ $# -eq 1 ] || { echo "Uso: bash instalar.sh tu-dominio.com"; exit 1; }
  clave() { openssl rand -hex 24; }
  umask 077
  cat > .env <<EOF
DOMINIO=$1
APP_URL=https://$1
POSTGRES_PASSWORD=$(clave)
APP_DB_PASSWORD=$(clave)
SECRETO=$(clave)
REGISTRO=cerrado
# Opcionales: complétalas y vuelve a correr este comando.
RESEND_API_KEY=
CORREO_DE=
ANTHROPIC_API_KEY=
EOF
  echo "Creamos el archivo .env con claves nuevas. Guárdalo en un lugar seguro."
fi
docker compose build
docker compose up -d
echo "Listo. Abre $(grep ^APP_URL= .env | cut -d= -f2) y crea tu agencia enseguida: la primera persona que entre queda como dueña."
