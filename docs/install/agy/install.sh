#!/bin/bash
set -euo pipefail
root="${CHAT_IMPORT_ROOT:-$HOME/.local/share/chat-import-0.27.1}"
package="${1:-@ai-workspace-lab/dsh-chat-import@0.27.1}"
if [ "$#" -ge 1 ]; then
  shift
fi
mkdir -p "$root"
npm install --prefix "$root" --legacy-peer-deps --no-audit --no-fund "$package"
"$root/node_modules/.bin/dsh-chat-import" install --target agy "$@"
