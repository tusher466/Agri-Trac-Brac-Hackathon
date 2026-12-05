# FosolGhori (ফসলঘড়ি) — Crop Clock: Plant right. Harvest right. Sell right.

> **Phase 1 interactive prototype — simulated data only.** Every map point, price, profit band, crate, storage capacity, and impact counter is **hardcoded synthetic mock** in `apps/web/src/mocks/index.ts` and clearly labelled with chips "Synthetic Data — clearly labelled" + "Simulation". No backend, no DB, no API calls, no AI/ML code in Phase 1 runtime per hackathon rulebook (backend + AI work begins Dec 11, 12:00 PM Asia/Dhaka).

- **Prototype (deploy to Vercel/Netlify, public URL):** TODO — paste URL after `pnpm --filter web build` + deploy. Local: `pnpm i && pnpm --filter web dev`.
- **Pitch deck (PDF ≤7 pages, exactly 7 slides):** TODO — Drive link "Anyone with the link can view". See `docs/pitch-deck-outline.md`.
- **Demo video (≤3:00):** TODO — YouTube unlisted link. See `docs/video-script.md` storyboard 0:00-0:30, 0:30-2:25, 2:25-2:45, 2:45-3:00.
- **Lean Canvas + Research + SDG:** `docs/lean-canvas.md`, `docs/market-research.md`, `docs/sdg-mapping.md`

## Summary — What is FosolGhori?

Last season onion was Tk 65/kg at Shyambazar. Word spread. In Faridpur Sadar alone farmers sowed **42% more onion (synthetic mock recall)**. Everyone harvested the same 2-week window. SupplyIndex shot to **1.42x**, farm-gate crashed to Tk 28 (cost Tk 32). **18-26%** rotted. Retail stayed Tk 58. This "onion cycle" repeats every year for potato, tomato, mustard — a tragedy of commons because there is **no village-level quota, no fan forecast, no storage map**.

FosolGhori (ফসলঘড়ি) is a **Bangla-first coordination clock**, not another price ticker:

1. **Observatory:** Upazila glut choropleth (8 upazilas mocked: Faridpur/Rajbari/Pabna/Bogura/Munshiganj/Rangpur/Jashore/Mymensingh) + predicted price change -34% to +22%, + crop-intelligence cards.
2. **CropClock:** 52-week radial harvest calendar — when to sow vs when market floods.
3. **Planner (voice-first):** Farmer says "আমার ৩ বিঘা ফরিদপুরে" → primary crop recommendation with **P10/P50/P90 profit bands** (mustard Tk 48.6k, P10 32k P90 65k downside "খরচের সামান্য উপরে") + 3 alternatives ranked by profit/risk/reason in Bangla + village quota bar 72/120 bigha remaining, why bullets cite glut index, soil loam, water low.
4. **SimLab:** Agent-based naive vs coordinated simulation tick Week 0-20 — price naive crashes to Tk 18 then rebounds, coordinated stable 32-44; waste naive 18%+ vs coordinated 4-6%. Village quota slider live.
5. **Price Radar:** Fan chart W-2..W+8 onion p10 38↘22 p50 44↘30 p90 51↘38, actual dots W-2..W0, what-if divert slider 0-100% to storage with live taka saved.
6. **Lots & Match:** Crate wall (5 crates 60-95kg) drag → pooled lot 400kg, pooled truck TRK-042 cost 7→3.5 Tk/kg, buyer match score, Price Trail Farm Gate 28 → Co-op 32 (+4) → Pooled Transport 35.5 (+3.5) → Cold Storage 39 (+3.5) → Aratdar 46 (+7) → Retail 58 (+12) — farmer keeps 68% more in coordinated.
7. **Storage:** 4 facilities mock (Munshiganj Cold Storage Ltd 2100/3000T @12 Tk/T/day etc.), capacity bar, crop support chips, map markers, booking flow.
8. **Impact:** Tk 342 lakh gained, 1280t saved, -38% volatility, 12.45k farmers served (synthetic baseline) with how-calculated tooltips.

## Prototype Walk (scripted flow)

- Landing Marketing → Open Observatory → filter onion glut vs mustard balanced → tooltip.
- Planner → Bangla voice pill → profit bands + alternatives + why panel + quota.
- SimLab → Play tick → toggle chaos vs coordinated.
- Radar → fan + divert slider.
- Lots → drag crates → pooled lot weight live → match.
- Storage → filter potato → capacity bar → Book → success + trail stage.
- Impact → counters count up.

## Repo Structure (Phase 1 ONLY — static frontend + docs)

```
.
├── apps/
│   └── web/                       # Vite + React + TS prototype
│       ├── public/
│       │   ├── favicon.svg        # Bengali ফ logo, simple SVG
│       │   └── geo/               # empty now, Phase2 COD-AB-BGD TopoJSON
│       ├── src/
│       │   ├── App.tsx            # 8 pages router via state
│       │   ├── main.tsx
│       │   ├── components/
│       │   │   ├── chrome.tsx     # header, tabbar, synthetic banner
│       │   │   ├── CropClock.tsx  # radial 52-week clock
│       │   │   └── ui.tsx         # Chip, Card, StatCard, SectionTitle, etc.
│       │   ├── screens/
│       │   │   ├── Marketing.tsx  # hero, scroll story chaos vs coord, 6 pillars
│       │   │   ├── Observatory.tsx
│       │   │   ├── Planner.tsx
│       │   │   ├── SimLab.tsx
│       │   │   ├── Radar.tsx
│       │   │   ├── Lots.tsx
│       │   │   ├── Storage.tsx
│       │   │   └── Impact.tsx
│       │   ├── mocks/
│       │   │   ├── index.ts       # ALL synthetic data CROPS, UPAZILA_MOCK, PRICE_FAN, FARMER_PLAN, SIM_SERIES, LOT_CRATES, STORAGE_LIST, PRICE_TRAIL, IMPACT
│       │   │   └── types.ts
│       │   └── styles/
│       │       ├── tokens.css
│       │       └── globals.css
│       ├── index.html
│       ├── tailwind.config.js
│       ├── vite.config.ts
│       └── package.json
├── data/
│   └── geo/
│       └── README.md              # Humdata COD-AB-BGD CC BY-SA 3.0 IGO note for Phase2, synthetic now
├── docs/
│   ├── lean-canvas.md             # 9 blocks problem → unfair advantage
│   ├── pitch-deck-outline.md      # exactly 7 slides S1..S7
│   ├── video-script.md            # 0:00-0:30, 0:30-2:25, 2:25-2:45, 2:45-3:00 ≤3:00
│   ├── market-research.md         # sources, interview guides, results table TODO, competitor table
│   └── sdg-mapping.md             # SDG 2.3, 12.3, 2.c with indicators
├── packages/                      # placeholder for shared lib Phase2
├── package.json                   # root pnpm workspaces, scripts dev/build/lint/typecheck
├── pnpm-workspace.yaml            # packages: apps/*, packages/*
└── LICENSE                        # MIT
```

## Quick Start (<5 min)

**Prereq:** Node 20+ and pnpm 9 (npm also works but we standardize pnpm).

```bash
# 1. install
pnpm i            # installs apps/web deps via workspace

# 2. dev
pnpm --filter web dev
# → http://localhost:5173
# Banner "Synthetic — clearly labelled" must be visible

# 3. build static for Vercel/Netlify
pnpm --filter web build
# → apps/web/dist/ static, ready to deploy
# preview:
pnpm --filter web preview

# alternative npm if you don't have pnpm yet:
npm install -g pnpm@9.0.0
```

**Deploy:** set build command `pnpm --filter web build`, output dir `apps/web/dist`, Node 20. Paste URL at top of this README.

## Design System Tokens

Defined in `apps/web/src/styles/tokens.css`, exposed via Tailwind `tailwind.config.js`:

```css
:root {
  --bg:#F6F4EC; --surface:#FFFFFF; --surface-2:#ECE9DC; --ink:#10231A; --muted:#5A6B61; --border:#DDD9C8;
  --primary:#1E7A46; --primary-deep:#0E3B26; --harvest:#F2A900;
  --sky:#2F80ED; --glut:#D9593B; --growth:#8BC34A; --ai:#5B5BF0;
  --radius-sm:8px; --radius-md:12px; --radius-lg:16px; --radius-xl:24px;
  --shadow-soft:0 12px 40px -16px rgba(14,59,38,.30);
  --shadow-glass:0 8px 32px rgba(14,59,38,.18);
  --easing-standard:cubic-bezier(0.2,0,0,1); --easing-emph:cubic-bezier(0.22,1,0.36,1);
}
.dark { --bg:#08140E; --surface:#0F2018; --surface-2:#16301F; --ink:#EAF5EE; --muted:#93A99B; --border:#22402D; --primary:#4FD18B; ... }
```

**Usage:**
- Tailwind colors `bg`, `surface`, `ink`, `muted`, `border`, `primary`, `primaryDeep`, `harvest`, `sky`, `glut`, `growth`, `ai` map to `var(--*)`
- Fonts: `font-display: Bricolage Grotesque`, `font-ui: Manrope + Hind Siliguri`, `font-mono: JetBrains Mono`, `font-bangla: Hind Siliguri/Anek Bangla`
- Components in `globals.css`: `.btn-primary`, `.btn-secondary`, `.chip`, `.card`, `.stat-card`, `.section-pad`, `.glass`, `.mesh-gradient`
- motion: `framer-motion` drift 18s, pulseRing 2s

**Chips system:**
- `variant="synthetic"` beige, `glut` red tint, `balanced` green, `shortage` yellow, `ai` purple, `simulation` sky. Used everywhere to signal demo data.

## Synthetic Disclosure (Compliance)

- All numbers synthetic & typed: `IMPACT.takaGainedLakh 342`, `tonnesSaved 1280`, `volatilityReduction 38%`, `farmersServed 12450`, lossFrequency 34%→11%, 8 upazilas with acreage/demand/supplyIndex/predictedPriceChange, PRICE_FAN_ONION W-2..W+8 p10/p50/p90, FARMER_PLAN mustard primary profit 48600 P10 32000 P90 65000, SIM_SERIES 20 weeks naive vs coordinated, 5 LOT_CRATES 60-95kg, 4 STORAGE_LIST capacity/used/rate, PRICE_TRAIL 6 stages.
- Never real farmer GPS, never scraped market data, never personal faces. Interview notes future will be in `docs/interviews/` anonymized with consent flag, not bundled into app.
- No AI-generated images/video shipped: icons are emoji + inline SVG `favicon.svg` with Bengali ফ letter, CropClock radial pure CSS.

## AI Tools Used

- **Muse Spark (Muse Spark / `muse-spark-1.1`) via OpenCode** — scaffolded Vite app, design tokens CSS, CropClock component, Observatory choropleth mock, Planner profit bands, SimLab tick loop, Radar fan SVG, Lots drag logic, Storage booking flow, Impact dashboard, docs drafts (lean-canvas, pitch outline, video script, market research, SDG).
- **Google Fonts** — Bricolage Grotesque, Manrope, Hind Siliguri, Anek Bangla, JetBrains Mono for typography.
- **Framer Motion** — scroll transforms, tick animations, chip fly-in.
- **Lucide React + Zustand** — UI icons + state for page navigation.
- **No LLM API at runtime** — no fetch, no OpenAI calls in Phase1. Phase2 will add Bangla STT/TTS with caching + rule-based fallbacks.

## Open Source Libraries

- `react@18`, `react-dom@18`, `vite@5`, `@vitejs/plugin-react@4`, `tailwindcss@3`, `framer-motion@11`, `lucide-react@0.400`, `zustand@4`, `typescript@5` (dev), `autoprefixer`, `postcss`.

## Team — Placeholder

| Name | Role | Focus | Contact |
|------|------|-------|---------|
| TODO Member 1 | Product + Field Research | Farmer interviews, UAO liaison, Bangla content | TODO email |
| TODO Member 2 | Frontend + Design System | React, Tailwind tokens, CropClock, motion | TODO |
| TODO Member 3 | Data / Backend (Phase2) | PostGIS COD-AB, fan model, price ingest | TODO |
| Advisor | BRAC / DAE | Domain validation | TODO |

> Add real names before submission. Keep consent forms.

## Phase 2 Note (Starts Dec 11 12:00 PM Asia/Dhaka per rulebook)

- Do **not** implement before deadline: backend folders, `fetch`, DB schema, auth, AI voice, DAE scrape.
- After: FastAPI → Postgres + PostGIS + pg_trgm (Bangla alias) + Redis; DAE/DAM/BMD nightly ingest; Humdata COD-AB-BGD GeoJSON CC BY-SA attribution; OSM tiles; PWA offline queue IndexedDB; Bangla STT/TTS distilled with cache fallback; p10/p50/p90 model; k-anonymity k≥5.
- Feasibility: Day-by-day plan in pitch-deck-outline.md S6. Cut order if behind: IVR → advanced match → trail polish. Never cut Observatory/Planner/SimLab/Storage/Trail.
- Geo: see `data/geo/README.md` for license handling.

## License

MIT — see `LICENSE`. Credits: FosolGhori team, 2026. Synthetic mocks free to reuse. Third-party boundaries in Phase2 to be CC BY-SA 3.0 IGO with attribution.

