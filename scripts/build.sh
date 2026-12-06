#!/bin/bash
# Build for Render static deploy
set -e
ROOT_DIR="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT_DIR"

echo "=== FosolGhori Build for Render ==="
echo "Node: $(node -v)"
echo "Build command: pnpm install && pnpm --filter web build"

# Use pnpm via npx for CI compatibility
npx pnpm install
npx pnpm --filter web build

echo "Build done. Dist contents:"
ls -lh apps/web/dist | head -n 20
echo "Checking SPA fallback..."
cat apps/web/dist/_redirects
echo ""
echo "Ready for Render: publish dir apps/web/dist"
echo "Render blueprint: render.yaml"
