#!/bin/bash
# FosolGhori — Run locally on single port 5173, hidden, no PowerShell window
# Usage: bash scripts/run.sh
# Requires: Node 20, pnpm 9

set -e
ROOT_DIR="$(cd "$(dirname "$0")/.." && pwd)"
WEB_DIR="$ROOT_DIR/apps/web"

echo "=== FosolGhori Local Run ==="
echo "Root: $ROOT_DIR"
echo "Web: $WEB_DIR"

cd "$WEB_DIR"

# Install if node_modules missing
if [ ! -d "node_modules/.bin" ]; then
  echo "Installing deps via pnpm..."
  npx pnpm install
fi

# Clear old node processes on 5173 (Windows Git Bash compatible)
echo "Clearing port 5173..."
taskkill //F //IM node.exe 2>/dev/null || true

# Launch hidden via wscript (no console window)
cat > /tmp/launch.vbs <<VBS
Set WshShell = CreateObject("WScript.Shell")
WshShell.Run "cmd /c cd /d ""$WEB_DIR"" && ""$WEB_DIR/node_modules/.bin/vite.CMD"" --host 0.0.0.0 --port 5173", 0, False
VBS
cscript //nologo /tmp/launch.vbs
echo "Launched hidden on http://localhost:5173"

# Wait and check
sleep 5
curl -s -o /dev/null -w "HTTP %{http_code} - " http://localhost:5173/ || echo "Starting..."
echo "http://localhost:5173 — single port, hidden"
echo "To stop: bash scripts/clear-port.sh"
