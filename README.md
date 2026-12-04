# DokanPilot (দোকানপাইলট) — Your dokan's AI manager

> **Interactive prototype — simulated data.** Every number in the demo is hardcoded mock data in `src/data/mock.ts`. No backend, no database, no API calls, no AI/ML code in Phase 1 (per competition rulebook: backend + AI work begins Dec 11, 12:00 PM Asia/Dhaka).

- **Prototype (deploy to Vercel/Netlify, public URL):** TODO — paste URL after `npm run build` + deploy. Local: `npm install && npm run dev`.
- **Pitch deck (PDF ≤7 pages):** TODO — Drive link "Anyone with the link can view".
- **Demo video (≤3:00):** TODO — link.

## What it does (Phase 1 scripted flow)
1. Landing → Try the prototype → Today (Bangla greeting, 3 AI action cards, impact counters).
2. Mic FAB → scripted Bangla sentence types out → parsed chips with confidence → Confirm updates sales total.
3. Inventory: batch + expiry chips, `sabun`/সাবান search, filters.
4. Expiry Radar: risk lanes + discount slider with live taka-saved.
5. Restock Planner: grouped by distributor, steppers, Send → success animation.
6. Distributor: consolidated order + animated SVG route (18 km saved).
7. Khata: balances, reliability tags, reminder buttons. Theme/Language/Digit toggles throughout.

## Quick start (<5 min)
```bash
npm install
npm run dev    # local prototype
npm run build  # static dist/ ready for Vercel/Netlify
```

## Repo layout (Phase 1 ONLY — static frontend + docs)
```
src/            # Vite + React + TS, hardcoded mock data only
  data/mock.ts  # ALL simulated data (typed)
  components/   # banner, topbar, tabbar, chips
  screens/      # landing, today/voice/inventory, expiry/restock/distributor/khata
docs/           # lean-canvas, pitch-deck-outline, video-script, market-research, sdg-mapping
```

## Competition compliance
- Phase 1 (before Dec 11 12:00 PM): static frontend + docs only. No `fetch`, no backend folders, no db/schema, no AI/ML.
- Phase 2 starts Dec 11 12:00 PM Asia/Dhaka (see spec §9 day-by-day plan).

## AI-tools-used
- Muse Spark (Muse Spark / `muse-spark-1.3`) via OpenCode — scaffolded Vite app, design-system CSS, all 8 screens, docs drafts.
- Google Fonts (Plus Jakarta Sans, Hind Siliguri, Anek Bangla, JetBrains Mono) — typography.
- No LLM API calls at runtime; no external AI services in the prototype.

## Open-source libraries
- react, react-dom, vite, @vitejs/plugin-react, typescript (dev).

## Synthetic-data disclosure
All products, batches, prices, customers, orders, routes, and impact counters are **synthetic and hardcoded** for the demo. UI shows a persistent banner + "Demo data" chips. No real shopkeeper data. Interview notes (when collected) stay in `docs/` with consent and are never bundled into the app.
No AI-generated images/video are shipped in this prototype (icons are emoji + inline SVG).

## License
MIT — see LICENSE.
