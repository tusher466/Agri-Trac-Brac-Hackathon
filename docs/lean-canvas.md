# Lean Canvas — DokanPilot (দোকানপাইলট)

> Status: Phase 1 draft. All numbers marked TODO are to be sourced from field interviews. No backend/AI in Phase 1.

1. **Problem** — Mudi dokans lose money two ways: fast-movers stock out (lost sales) and slow items expire (waste). Ordering by phone with guesswork quantities. Baki chased from memory/paper.
2. **Customer segments** — Primary: neighbourhood mudi dokan (~600–900 SKUs, e.g. Rafiq Mia, Mohammadpur). Secondary: distributors (~120 shops, 6 riders, e.g. Karim Traders). Tertiary: FMCG brand regional managers (e.g. Nusrat Rahman).
3. **Unique value proposition** — Bangla-first, voice-driven, offline-capable PWA: speak a sale or snap a memo → live FEFO inventory → every morning: sell-first, discount, reorder. One tap sends the order.
4. **Solution** — Voice/text parse (bn), memo photo → batches, FEFO inventory, Expiry Radar with expected-value actions, demand forecast P10/P50/P90 + reorder optimiser, 1-tap distributor order + route, digital khata, impact dashboard.
5. **Channels** — Distributor-led rollout (Karim Traders network), bazaar promoters, Bangla video tutorials, referral (free month per shop).
6. **Revenue streams** — Shop Pro ৳399/mo; Free ≤50 SKUs; Distributor ৳2,999/mo + per-order fee; Brand insights (aggregated, k≥5) custom.
7. **Cost structure** — Field ops + support (biggest), LLM/vision API with caching + fallbacks, hosting (Vercel/Neon/Upstash), ML training/eval.
8. **Key metrics** — % shops with daily record, expiry waste ৳/kg avoided, stockout days avoided, baki recovery days, order-through-distributor %, forecast WAPE.
9. **Unfair advantage** — Per-shop alias dictionary + transliteration matcher that learns from corrections; FEFO + expiry economics engine (not a wrapper); offline-first PWA for patchy data; distributor route graph built from real orders.
