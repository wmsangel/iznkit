#!/usr/bin/env bash
# Clean prod deploy: switches to Node 22 itself so the caller can use the one-line form
#   cd <repo> && npm run deploy > /tmp/iznkit-deploy.log 2>&1; echo $?
set -e
export NVM_DIR="${NVM_DIR:-$HOME/.nvm}"
# shellcheck disable=SC1091
[ -s "$NVM_DIR/nvm.sh" ] && . "$NVM_DIR/nvm.sh" && nvm use 22 >/dev/null
node -v
npm run cf:deploy
