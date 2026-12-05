# Pitch Deck Outline — FosolGhori (ফসলঘড়ি) — Exactly 7 Slides (PDF ≤7 pages)

> Rule: Phase 1 = UI prototype + docs only. Every number synthetic → label "Synthetic / Simulation". Mark unsourced stats with TODO and "to be sourced from field". Deploy MVP to Vercel public URL TODO.

## Slide 1 — Problem (The Onion Cycle quantified)
- Headline: "Last season high → everyone plants same → 14 weeks later, price crashes."
- Visual: 2 mini maps — Faridpur Sadar & Rajbari Sadar deep red with 1.42x, 1.38x supplyIndex, photo of onion dumped.
- 3 pains:
  1. Glut: Faridpur onion acreage ↑42% (synthetic mock; BBS TODO% avg over 5 years). SupplyIndex >1.35 in 3/8 upazilas.
  2. Waste: 18-26% naive waste vs 4-6% coordinated in simulation; Tk 39 vs Tk 28 farm gate (18 Tk below cost). Seasonal loss frequency 34% seasons (mock).
  3. Price opacity: retail Tk 58 while farm gate Tk 28 — 30 Tk margin capture, no trail; cold storage avg 70% used at peak.
- Sources: BBS Yearbook agriculture TODO page, DAM price archive TODO, farmer recall interviews TODO n=?. Every unsourced stat gets chip "to be sourced".
- Kicker: "No player sees full picture — farmer, co-op, truck, cold store act separately."

## Slide 2 — Persona & Journey (Before → After day-in-life)
- Primary persona: Abdul Karim, 48, Faridpur Sadar, 3 bigha loam soil, water low, shared Android, sells via Shahida co-op. Secondary: Shahida (co-op), Mizanur (arat), Munshiganj Cold Storage manager.
- Before 2025 (no FosolGhori):
  - 6:00 AM hears onion was Tk 65 last year → decides onion with neighbors.
  - Week 14: harvest same week as all → farm gate Tk 28, cost Tk 32 → calls 3 trucks (Tk 7/kg), no freezer slot.
  - Loses Tk 16k, 18 kg rots.
- After (with FosolGhori):
  - Morning CropClock: "পেঁয়াজ রোপণ শেষ, সরিষা শুরু — Week 44, Onion glut risk >1.42x"
  - Voice: "আমার ৩ বিঘা ফরিদপুরে" → Planner suggests mustard Tk 48.6k (P10 32k/P90 65k downside "খরচের সামান্য উপরে"), alternative lentil/potato/onion ranked. Why panel cites glut, soil, village quota 72/120 remaining.
  - Books storage 18 days @ 12 Tk/T/day, pooled truck 3.5 Tk/kg, lot built, trail shows farmer keeps 68% more.
- Visual: screenshots Observatory → Planner → Storage.

## Slide 3 — Solution & Core Flow (6 pillars screenshots with synthetic tags)
- Headline: "ফসলঘড়ি — Plant right. Harvest right. Sell right."
- Loop diagram static (figma): Observatory → Planner → SimLab → Radar → Lots & Match → Storage → Impact. Arrow back to next season.
- Core flow 60 sec demo plan (live click):
  1. Marketing → Open Observatory: filter mustard → see balanced vs onion glut map.
  2. Planner: Bangla voice pill types out → profit bands → village quota bar.
  3. SimLab tick animation: toggle naive vs coordinated; show price & waste collapse.
  4. Price Radar: fan p10/p50/p90 onion W-2..W+8, drag what-if divert 40% → Tk saved live.
  5. Lots: 5 crates (60-95kg) drag → pooled lot 400kg, truck TRK-042 cost splits.
  6. Storage: capacity bar, map, book → confirmation + trail stage.
- UI tags: Chip "Synthetic Data — clearly labelled", "Simulation", "Bangla Voice-ready".
- Tech honesty note in footer: Phase 1 hardcoded mocks in `src/mocks/index.ts`, no fetch, no API.

## Slide 4 — Market, Competitors, Differentiation
- Bottom-up sizing (worksheet in market-research.md TODO):
  - BBS: Total farm holdings <3 bigha = TODO million; 8 focus districts = TODO.
  - Serviceable: Android + data  ~TODO% → SAM TODO.
  - Year-1 target 5k co-op farmers via 50 co-ops × 100 avg + 20 storage → SOM revenue: 50×499×12= Tk 299,400 + storage 20×1999×12= Tk 479,760 → early.
- Competitor table:
  | Product | Type | Fan forecast | Village quota | Lot pooling + Trail | Storage map live | Bangla voice | Gap |
  |---|---|---|---|---|---|---|---|
  | DAE/DAM price portals | Price info | ✗ point only | ✗ | ✗ | ✗ | partial | No coordination, not actionable |
  | Krishi apps (general) | Advisory | ✗ | ✗ | ✗ | partial | partial | No glut map, no pooled logistics |
  | Facebook / imo groups | Informal trade | ✗ | ✗ | partial truck posts | ✗ | ✔ | No trust, no trail, no quota |
  | FosolGhori (us) | Coordination loop | ✔ p10/p50/p90 | ✔ | ✔ pooled + trail | ✔ | ✔ | Data honesty - bands not false precision |
- Differentiation: closed loop, village quota, transparent trail, synthetic disclosure ethics.

## Slide 5 — Business Model & Unit Economics (Mock pricing)
- Tiers:
  - Free Farmer: voice planner, 5 bigha, weekly alerts, read-only obs, storage lookup.
  - Co-op Pro Tk 499/mo (mock): lot builder, matching, pooled transport, trail export, booking API.
  - Storage SaaS Tk 1999/mo: dashboard, demand fan, auto-assign.
  - Enterprise: aggregated k≥5 anonymized, gov early warning.
- Unit economics table TODO:
  | Metric | Farmer free | Co-op Pro | Storage SaaS |
  |---|---|---|---|
  | CAC (field) | TODO | TODO | TODO |
  | Activation cost | TODO | TODO | TODO |
  | Gross margin (after IVR/LLM cache) | TODO% | TODO% | TODO% |
  | Payback months | — | TODO | TODO |
- Safeguards: no personal data sale, no loan scoring, offline-first, clear onboarding time <90 sec.

## Slide 6 — Architecture & 10-Day Feasibility (Dec 11-20 spec §9)
- Phase 1 (now): Vite + React + TS + Tailwind + Framer Motion, Zustand, hardcoded mocks `src/mocks/`. No backend folders, no fetch, no AI.
- Phase 2 (starts Dec 11 12:00 PM Asia/Dhaka per rulebook):
  - PWA with offline queue (IndexedDB) + voice record upload when online.
  - FastAPI → Postgres + pg_trgm (Bangla transliteration alias), PostGIS for upazila boundaries (Humdata COD-AB-BGD CC BY-SA), Redis for price fan cache.
  - Jobs: Nightly DAE acreage scrape, DAM price ingest, BMD weather, simulation agent retrain.
  - Voice: Bangla STT (distilled) with caching + rule-based crop parser fallback; TTS Anek Bangla.
  - Maps: OSM tiles, Leaflet (client-only), COD-AB boundaries with attribution.
  - LLMs with timeout + confidence fallback — never naked point estimate.
  - Audit: why panel logs source IDs.
- Day-by-day plan:
  - D1 Auth + PWA shell + Postgres schema + COD boundaries import.
  - D2 Observatory map choropleth real data stub + CropClock API.
  - D3 Planner engine P10/P90 service + village quota.
  - D4 Voice pipeline + Bangla alias matcher.
  - D5 SimLab agents + fan model.
  - D6 Lots domain + crate aggregation.
  - D7 Pooled truck algorithm + Storage booking.
  - D8 Trail + Impact materialization.
  - D9 Evals, k-anon, perf.
  - D10 Polish & deploy.
- Cut order if behind: F11 (IVR) → F9 (advanced match) → F7 polish (trail animation). Never cut F2/F4/F5/F6/F10/F12.

## Slide 7 — SDG 2.3 / 12.3 / 2.c, Indicators, Roadmap
- SDG Mapping (see sdg-mapping.md full):
  - **2.3**: Double productivity & incomes of small-scale farmers — profit band clarity, alternative ranking avoids loss season, pooled logistics cuts per-kg cost 50%.
  - **12.3**: Halve per-capita food waste & reduce loss chains — storage booking early + harvest staggered via quota → 18%→5% in sim = 1280t saved synthetic.
  - **2.c**: Correct food market volatility limits — Price Fan + Observatory early glut warning (34% price crash prediction) + village quota coordination → -38% volatility sim.
- Indicators measured: tonnes saved, loss frequency %, price WAPE, median farm income uplift, storage utilization %, km saved.
- Impact dashboard: Tk 342 lakh gained, 1280t saved, -38% volatility, 12.45k farmers (synthetic baseline, with how-calculated tooltip).
- Roadmap honesty: Phase 2 real DAE integration + on-ground pilots; Phase 3 credit via licensed partners only, insurer for downside P10 hedge, BRAC extension scale.
- Closing: "Not another price app — a coordination clock for Bangladesh's harvest." CTA: Try prototype link + QR.
- Footer: MIT license, synthetic disclosure, team placeholder.

