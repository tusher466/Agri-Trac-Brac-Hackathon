# SDG Mapping — FosolGhori (ফসলঘড়ি)

> Phase 1 prototype uses synthetic data only (labelled). All impact numbers are simulation baseline from `src/mocks/index.ts` — e.g., tonnesSaved 1280t, volatilityReduction 38%, takaGainedLakh 342, farmersServed 12,450. Real-world measurement plan below.

## SDG 2.3 — Double the agricultural productivity and incomes of small-scale food producers

**Target text (2.3):** By 2030, double the agricultural productivity and incomes of small-scale food producers, in particular women, indigenous peoples, family farmers, pastoralists and fishers, including through secure and equal access to land, other productive resources and inputs, knowledge, financial services, markets and opportunities for value addition and non-farm employment.

**How FosolGhori contributes:**
- **Productivity — crop-fit advice:** Planner checks soil (doam/loam) + water low + land bigha + seasonal window. Example: Faridpur loam + low water + 75-day window → mustard optimal, not water-guzzling alternatives. Profit Tk 48,600 primary vs Tk 15,800 onion in glut scenario (synthetic). Alternative ranking prevents bet-the-farm on glorified crop.
- **Income — bands not points:** P10/P50/P90 shown (e.g., mustard 32k / 48.6k / 65k) + downside narrative "খরচের সামান্য উপরে". This honest risk display lets smallholders avoid seasons where expected profit < cost — measured as loss-frequency drop 34% → 11% in simulation.
- **Access to knowledge & markets:** Bangla voice "আমার ৩ বিঘা..." lowers literacy barrier, village quota remaining counter (72/120 bigha mustard example) gives local supply awareness usually invisible. Co-op pooled lots cut transport cost Tk 7 → 3.5 /kg, increasing net per kg realized. Price trail shows farm gate Tk 28 → retail Tk 58 split, so farmer knows where margin goes.
- **Women entry:** Shahida Begum co-op persona — crate aggregation domestic proximity, voice-first offline plan helps family farmers where phone shared.

**Indicators we will track in Phase 2:**
- a) Average gross margin per bigha per farmer per season (Tk) before vs after advisory.
- b) % of advised farmers who adopted alternative crop (diversity index).
- c) Loss-season frequency % (seasons farm gate < cost).
- d) Kg per bigha realized sold vs wasted.
- e) Female participation % in co-op lots.

**Safeguards:** No scoring for loan decisions; reliability tags are co-op internal only. Consent logs for any interview data.

---

## SDG 12.3 — Halve per capita global food waste at retail and consumer levels and reduce food losses along production and supply chains

**Target text (12.3):** By 2030, halve per capita global food waste at the retail and consumer levels and reduce food losses along production and supply chains, including post-harvest losses.

**How FosolGhori contributes:**
- This is the core clock: coordinate **when** to sow + **where** to store so waste doesn't happen.
- **Pre-harvest coordination:** Observatory glut index supplyIndex = acreage/demand predicted. When >1.35 (glut) in Faridpur Sadar onion 1.42x, planner steers to mustard (supplyIndex 0.92 balanced). Village quota caps further concentration. This is prevention, not cure.
- **Post-harvest loss cut:** SimLab naive 18-26% waste vs coordinated 4-6% (synthetic series SIM_SERIES 20 weeks). Why? (1) Storage map with live capacity bar — Munshiganj Cold Storage 2100/3000T @12 Tk/T/day filtered by crop; booking earlier avoids field rotting. (2) Pooled truck reduces time-to-market. (3) Price Radar what-if divert slider lets farmer hold 40% for 18 days instead of dumping at Tk 28.
- **Retail side:** Lot grading A/B with kg counts, FEFO-like sell-first logic implicit via expiry radar later phases.

**Indicators:**
- a) Tonnes saved from waste per upazila per season = sum(crate kg × (naiveWaste-coordWaste)) → mock IMPACT.tonnesSaved 1280t synthetic.
- b) Waste % per lot: (waste kg / harvested kg) before vs after.
- c) Storage utilization % uplift (avg 70% → target 85%+).
- d) Days from harvest to cold storage median.
- e) Farm-level: kg dumped vs sold, tracker Price Trail stage "Cold Storage (18 days)".

**How-calculated disclosure in Impact card:** Tooltip "How calculated: tonneSaved = crates pooled × avg waste delta from simulation series × seasons. Not real farm data in Phase1."

---

## SDG 2.c — Adopt measures to ensure proper functioning of food commodity markets and their derivatives and facilitate timely access to market information, including on food reserves, in order to help limit extreme food price volatility

**Target text (2.c):** Adopt measures to ensure the proper functioning of food commodity markets and their derivatives and facilitate timely access to market information, including on food reserves, in order to help limit extreme food price volatility.

**How FosolGhori contributes:**
- **Volatility lens:** Price Radar fan chart p10/p50/p90 onion W-2..W+8 shows uncertainty, not false certainty. Predicted price change -34% for onion glut tagged in Observatory allows early action (storage, alternative buyer). Coordinated series volatilityReduction 38% in sim (IMPACT).
- **Food reserves access:** data/geo + Storage list exposes where reserve capacity (cold chain) sits — Munshiganj, Bogura, Faridpur Sadar, Rajbari — with crop support filter; reduces panic selling.
- **Market information timeliness:** CropClock 52-week harvest calendar + Observatory weekly refresh (planned Phase2 DAE/DAM ingest) vs monthly static reports today.
- **Anti-manipulation:** Transparent price trail farm Gate Tk 28 → Co-op 32 (+4) → Transport 35.5 (+3.5 pooled) → Storage 39 (+3.5) → Aratdar 46 (+7) → Retail 58 (+12). Farmer sees capture; aligns incentives to hold if storage cheaper than arat cut.
- **Policy lever:** Aggregated k≥5 upazila anonymized early glut warning for UAO without revealing individual farmer decisions.

**Indicators:**
- a) Price volatility — coefficient of variation of farm-gate price naive vs coordinated weeks W0..W+8.
- b) Forecast accuracy — WAPE of p50 vs actual DAM price.
- c) Days of early warning — glut index >1.35 detected weeks before harvest vs actual price drop.
- d) Retail vs farm-gate spread convergence over time.
- e) % of farmers receiving timely info (within 7 days of sowing decision).

**Evidence plan:** Log PricePoint actual vs p10/p50/p90 nightly; publish performance page; disclaim synthetic baseline.

---

## Cross-cutting Disclosures & Ethics

- **Synthetic in Phase1:** All maps, profit bands, fans, lots, storage bars are hardcoded in `src/mocks/index.ts`. UI chips: "Synthetic Data — clearly labelled", "Simulation", "Bangla Voice-ready". README notes same.
- **No AI images/video shipped:** Icons are emoji (🧅🥔🌾🌼🍅 etc.) + inline SVG bengali letter fallback favicon. CropClock radial drawn with HTML/CSS, not generated image.
- **k-anonymity:** When enterprise view ships Phase2, never show <5 holdings aggregated; no personal data sale; storage booking logs not exported.
- **No financial scoring:** Reliability tags in co-op only for reminder aid; explicitly not for lending. Credit only via licensed partners roadmap honesty.
- **Foreshadow:** Phase2 uses Humdata COD-AB-BGD boundaries CC BY-SA 3.0 IGO attribution, OSM ODbL, DAE/DAM/BMD public sources cited.

## References to Features (M1–M8 naming internal)

- M1 Observatory (glut map), M2 CropClock (52-week), M3 Planner (voice + bands + quota + why), M4 SimLab (naive vs coordinated tick), M5 Price Radar (fan + what-if), M6 Lots (crate→pooled lot + match + pooled truck calc), M7 Storage (capacity bar + map + booking), M8 Price Trail + Impact Dashboard with how-calculated tooltips.

