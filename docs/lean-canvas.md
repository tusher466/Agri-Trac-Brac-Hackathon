# Lean Canvas — FosolGhori (ফসলঘড়ি) — Phase 1 Draft

> Status: Phase 1 prototype with synthetic data only. No backend, no DB, no AI API calls. All real-world stats marked TODO to be sourced from field interviews post Dec 11. Banner "Synthetic — clearly labelled" in UI.

## 1. Problem
- **The Onion Cycle:** farmers chase last season's high price → everyone in an upazila plants same crop → harvest windows collide (same 2 weeks) → glut index >1.35x → farm-gate price crashes below cost (e.g., onion Tk 65 → Tk 28 in 14 weeks).
- **Waste spiral:** no advance storage booking, no pooled transport, 18-26% rots in field or at arat. Retail still Tk 58 — farmer loses, consumer pays triple.
- **Planning under fog:** no village-level quota, no soil/water-aware alternative, no P10/P90 downside shown. Price info in market is point estimate, not fan.
- **Atomic lots:** smallholders (0.5-3 bigha) sell as isolated crates (60-95kg) with high per-kg transport cost; no transparent price trail → intermediaries capture margin.
- **Cold chain opacity:** 60% storage utilization average in our 8-upazila mock; booking happens by phone, no capacity map.

## 2. Customer Segments
- **Primary: Smallholder farmers (Bangladesh)** — Faridpur, Rajbari, Pabna, Bogura, Munshiganj, Rangpur, Jashore, Mymensingh belts. 0.5-3 bigha, Android phone shared in family, reads Bangla better than English, sells at farm gate + via co-op. Example: Abdul Karim, 3 bigha, Faridpur Sadar.
- **Secondary: Co-op leaders & Aratdars** — Aggregate 50-200 crates, arrange trucks (3.5 Tk/kg pooled vs 7 Tk alone), manage commission, need matching engine + trail audit. Example: Shahida Begum co-op.
- **Tertiary: Storage operators & Upazila Agriculture Officers** — Fill 1800-3000T capacity, want live demand map + crop filter; UAO wants glut map + village quota enforcement for extension advice.
- **Early adopters:** Farmer groups already in WhatsApp co-ops, cold storage owners with <70% utilization in peak onion/potato season.

## 3. Unique Value Proposition
- **Bangla-first coordination, not just information:** "ঠিক ফসল, ঠিক সময়, ঠিক দাম" — a closed loop: CropClock → Voice Planner (profit bands P10/P50/P90 + Bangla why) → Village Quota → Price Fan Forecast (W-2 to W+8) → Lot Aggregation → Pooled Truck → Storage Map → Transparent Trail.
- **Two numbers that matter:** coordinated waste 18% → 5%, loss-season frequency 34% → 11% in simulation with 12.5k farmers.
- **Trust by design:** all synthetic data chips, AI explanation never point estimate only — always band + downside + citations (glut index, soil, water). No predatory loan scoring.

## 4. Solution (Phase 1 UI + Phase 2 contract)
- **Observatory:** Upazila glut choropleth (8 mock upazilas, supplyIndex, predictedPriceChange), crop-intelligence cards, 52-week CropClock radial timeline with seasonal bars. Filter by crop (onion/potato/rice_boro/mustard/tomato/lentil/brinjal/chilli).
- **Planner (Voice-first):** Input "আমার ৩ বিঘা আছে ফরিদপুরে" → Primary recommendation (mustard: Tk 48.6k profit, P10 32k P90 65k) + 3 alternatives ranked, "Why?" cited bullets (42% extra onion acreage, loam soil, water low, village quota 72/120 bigha remain).
- **SimLab:** Naive vs Coordinated agent-based simulation tick (week 0-20). Graphs: price naive crashes -20 Tk then rebounds, coordinated stays 28-46 Tk; waste naive 18%+ vs coord 5%. Village quota slider.
- **Price Radar:** Fan chart p10/p50/p90 for onion (W-2..W+8), What-if divert slider 0-100% to storage or buyer X, live saved Tk, confidence tags.
- **Lots & Match:** Crate wall (5 crates mock) → drag to lot → truck pooling cost calc, buyer match score (district fit, capacity, past reliability), Price Trail farm→co-op→truck→storage→arat→retail with margin trail (farmer 28 → retail 58, farmer keeps 68% more in coordinated).
- **Storage:** List of 4 facilities (Munshiganj Cold Storage Ltd 2100/3000T @12 Tk/T/day). Capacity bar, crop support chips, map, booking flow.
- **Impact Dashboard:** Tk 342 lakh gained, 1280t saved, -38% volatility, 12.45k farmers served synthetic.

## 5. Channels
- **DAE & Upazila extension network:** co-brand CropClock poster + voice planner IVR.
- **Cold storage referral:** storage owners onboard farmers seeking slot → booking → commission share.
- **Co-op WhatsApp → PWA:** QR at bazaar for lot builder, training by field facilitators.
- **Content:** Bangla video tutorials 60s each pillar, radio PSA about quota.

## 6. Revenue Streams (Phase 2 honest, Phase 1 free)
- **Free Farmer tier:** voice planner up to 5 bigha, weekly alerts, observatory read-only, storage lookup.
- **Co-op / Aratdar Pro: Tk 499/mo (mock pricing)** — lot builder, match engine, pooled transport API, booking API, trail export.
- **Storage SaaS: Tk 1,999/mo** — capacity management dashboard, demand forecast, auto-allocation.
- **Enterprise / Gov:** anonymized aggregation (k≥5 upazilas) for planting advisory, early glut warning. Never sell personal data.
- **Unit economics worksheet:** TODO fill CAC, field activation cost, gross margin after SMS/LLM caching.

## 7. Cost Structure
- **Field ops + support (largest):** training, IVR, trust-building, consent.
- **Tech:** LLM voice Bengali STT/TTS with caching + rule-based fallbacks; soil & weather + DAE data pipeline; p10/p50/p90 model retraining; hosting (Vercel/Neon/Upstash).
- **Maps & Geo:** Humdata COD-AB-BGD boundaries CC BY-SA attribution, OSM tiles.
- **Compliance & audit:** transparency logs, k-anonymity checks.

## 8. Key Metrics (AAARRR + SDG)
- % farmers adopting alternative crop vs primary glut.
- Acreage diversity index per village (Simpson inverse).
- Glut index per upazila weekly, predicted vs actual WAPE of fan median.
- Waste kg avoided, tonnes saved, Tk gained.
- Loss-frequency (seasons farmer sells below cost) % drop.
- Storage utilization uplift %, km saved per pooled truck.
- Active co-op lots / month, crate-to-lot conversion.

## 9. Unfair Advantage
- **Village quota awareness:** prevents tragedy-of-commons — not just advisory but coordinated cap with remaining counter.
- **Glut-index + fan not point-estimate:** explains downside honestly in Bangla, builds trust vs existing price apps.
- **Closed loop:** many agri apps stop at price info; we close to lot, truck, storage booking, trail.
- **Bangla voice + offline-first + crop icons:** designed low-literacy, shared-phone use case.
- **Price Trail transparency:** shows capture — farmer sees where Tk 30 margin goes, aligns incentives.
