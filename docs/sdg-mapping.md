# SDG Mapping — DokanPilot

## Target 12.3 — Halve food waste, reduce food losses
- Indicators: (a) kg of food saved from expiry (unit-weight table × batches saved), (b) ৳ expiry loss avoided, (c) expired write-offs / 1,000 units sold.
- How product moves it: FEFO deduction, Expiry Radar ranked actions (sell-first, discount %, bundle, return-to-distributor), forecast-capped reorder (never order more than can sell before expiry), impact dashboard with how-calculated tooltips + SDG 12.3 counter.
- Evidence: ImpactEvent log (expiry_avoided, discount_applied, waste_logged) → before/after baseline per shop.

## Target 8.3 — Productive activities, decent jobs, formalisation of SMEs
- Indicators: (a) shops with a digital daily record, (b) stockout days avoided, (c) baki recovery days + amount recovered, (d) distributor km/time saved per route.
- How product moves it: Bangla voice lowers the digital barrier; Smart Restock prevents lost sales days; Khata reliability tags + reminders formalise credit; consolidated orders + 2-opt routes raise distributor productivity.
- Safeguards: reliability score is shop-level reminder aid only — explicitly not a lending decision system.

## Disclosures
- Prototype numbers are simulated ("Demo data" chip + README note).
- Roadmap honesty: payments/lending only via licensed partners; no real SMS billing in MVP.
