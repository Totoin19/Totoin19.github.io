#!/usr/bin/env bash
# Gera o site aqui e envia só o HTML pronto para o servidor (que não precisa de Node).
# Uso: npm run deploy            publica
#      npm run deploy -- --dry-run   só mostra o que mudaria
set -euo pipefail
cd "$(dirname "$0")/.."

[[ -f deploy/.env ]] || { echo "Falta deploy/.env (copie de deploy/.env.example)."; exit 1; }
source deploy/.env
: "${DEPLOY_HOST:?defina DEPLOY_HOST em deploy/.env}" "${DEPLOY_DIR:?defina DEPLOY_DIR em deploy/.env}"
[[ "$DEPLOY_DIR" =~ ^/var/www/[A-Za-z0-9._-]+/?$ ]] || { echo "DEPLOY_DIR deve ser uma pasta dentro de /var/www."; exit 1; }

npm run build
npm run check
# --delay-updates troca os arquivos no fim, para ninguém ver o site pela metade.
rsync -rltz --chmod=D755,F644 --delete --delay-updates --itemize-changes "$@" dist/ "$DEPLOY_HOST:${DEPLOY_DIR%/}/"
echo "Pronto."
