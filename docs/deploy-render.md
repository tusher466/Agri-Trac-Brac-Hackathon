# Deploy FosolGhori to Render — Static Site

This Phase 1 prototype is fully static (Vite + React + TS, hardcoded mocks). Ready for Render Static Site.

## 1-Click Deploy via Blueprint (render.yaml)

1. Push repo to GitHub (already done: https://github.com/tusher466/Brac-Hackathon)
2. In Render dashboard: **New + → Blueprint → Connect repo** → Select this repo
3. Render auto-detects `render.yaml`:
   - Service: `fosolghori-web`
   - Type: `web` env `static` (static site)
   - Build command: `pnpm install && pnpm --filter web build`
   - Publish dir: `apps/web/dist`
   - Node 20.11.0, PNPM 9.0.0
   - SPA rewrite `/* → /index.html`
   - Headers: `assets/*` immutable cache + security headers
4. Click **Apply** → Build starts (~45s, 1879 modules) → Live URL `https://fosolghori-web.onrender.com` (example)

## Manual Static Site (if not using Blueprint)

1. Render → New + → Static Site → Connect repo `tusher466/Brac-Hackathon`
2. Settings:
   - Root Directory: leave empty (repo root)
   - Build Command: `pnpm install && pnpm --filter web build`  OR `npm install && npx pnpm --filter web build` if pnpm not preinstalled, fallback `cd apps/web && npm install && npm run build`
   - Publish Directory: `apps/web/dist`
   - Node Version: 20 (set env var `NODE_VERSION=20.11.0`)
3. Advanced → Add Rewrite Rule:
   - Source: `/*` → Destination: `/index.html` → Action: Rewrite
4. Save + Deploy

## Local verify same as Render

```bash
pnpm install
pnpm --filter web build
# or
cd apps/web && npm install && npm run build
# serve dist
npx serve apps/web/dist -s -l 3000
# SPA fallback already handled by _redirects in dist
```

## Files added for Render

- `render.yaml` — blueprint static site +.headers + rewrite
- `apps/web/public/_redirects` — `/* /index.html 200` for Render/Netlify SPA
- `apps/web/public/_headers` — cache + security
- `.nvmrc` / `.node-version` — Node 20.11.0
- Build verified locally: `dist/assets` 119KB gz, 1879 modules

## ENV (Phase 1 only synthetic)

Set in Render Dashboard if needed:

- `NODE_VERSION=20.11.0`
- `PNPM_VERSION=9.0.0`
- `VITE_SYNTHETIC_DATA=true`
- `VITE_APP_VERSION=0.1.0-phase1`

No secrets, no backend API keys in Phase 1. Phase 2 will add `VITE_API_URL` etc.

## Troubleshooting

- If build fails `pnpm: command not found` → use build command `npm install -g pnpm@9.0.0 && pnpm install && pnpm --filter web build`
- If SPA routes 404 on refresh → ensure Rewrite rule `/* → /index.html` exists (already in render.yaml + _redirects)
- If assets 404 → ensure `staticPublishPath` is `apps/web/dist` not `dist`
- Bangladesh maps PNGs (515KB original, 462KB cleaned, 383KB detailed upazila) are in `public/` and copied to `dist/` — keep them, they are synthetic mock visuals, not real GIS tiles

## Post-deploy checklist

- Open `/` → Crop Clock live, TODAY card visible, no overlap
- Navigate Home → Observatory → Bangladesh map with 34 upazila dots + cleaned PNG, no duplicate division names
- Observatory tooltip on hover, glut alerts clickable
- Plant Planner voice button, confirm mustard + SMS buttons workable (alert mock)
- Price Radar: divert slider, hold days slider, Lock storage slot button workable (alert + scroll)
- Lots: add/remove crates, match % fit, price trail gradient ladder animated, no 🚚 pooled icon
- Storage: district/crop filter + min free slider appears when All selected (Image 3 request), map with original BD PNG, booking confirm workable
- Impact: varied shape badges, not big oval boxes, 4 stat cards with distinct radius
- Navbar single centered pill, no wrap, footer dark gradient professional, all links workable setPage or alert
- Lighthouse: Performance 90+ expected, CLS <0.05, INP <200ms per spec

