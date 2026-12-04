# Pitch Deck Outline — DokanPilot (exactly 7 slides, PDF ≤7 pages)

## S1 — Problem (quantified pain; TODO = to be sourced)
- Headline: "Every week, the shelf eats the profit."
- 3 pains: stockouts of rice/oil/sugar/salt; expiry of biscuits/dairy/oil; baki + phone orders.
- Stats: TODO% shops report weekly stockouts (n=TODO interviews); TODO৳/mo expiry waste per shop; TODO days avg baki delay. Mark every unsourced number "to be sourced".

## S2 — Persona & journey
- Rafiq Mia, 41, Mohammadpur, 600–900 SKUs, paper khata, patchy data.
- Before/after day: 9AM phone guess → after: speak sale → FEFO deduct → morning cards → 1-tap order.
- Screenshot: Today screen.

## S3 — Solution & core flow (screenshots)
- Speak sale (bn) → parsed chips + confidence → Confirm → inventory ticks by FEFO.
- Snap memo → reconciliation check → batches.
- Radar → discount slider → taka saved. Restock → Why → Send → distributor route.
- Link prototype + "Demo data" label.

## S4 — Market, competitors, differentiation
- TAM/SAM/SOM worksheet in market-research.md (TODO bottom-up).
- Competitors: B2B ordering apps, generic POS/khata apps, paper.
- Differentiators: Bangla voice + memo→FEFO, expiry economics engine M5, distributor route M7, offline-first, per-shop alias learning. Not a thin wrapper (M1–M7 + evals).

## S5 — Business model & unit economics
- Free / Pro ৳399 / Distributor ৳2,999 + brand insights.
- Per-shop economics table (TODO CAC, support cost, gross margin, payback).
- Roadmap honesty: no payments/lending, no SMS billing, no hardware scanners in MVP.

## S6 — Architecture & 10-day feasibility
- PWA (offline queue) → FastAPI → Postgres/pg_trgm + Redis; nightly forecast + expiry scoring; LLM with cache/timeout/fallback + rule-based fallback.
- Day-by-day plan Dec 11–20 (see spec §9). Cut order: F11 → F9 → F7 polish. Never cut F2/F4/F5/F6/F10/F12.

## S7 — SDG 12.3 & 8.3, indicators, roadmap
- 12.3: kg food saved + expiry ৳ avoided (Impact dashboard, how-calculated tooltips).
- 8.3: shops with digital record, stockout days avoided, baki recovered, jobs formalised.
- Roadmap: credit via licensed partners, supplier returns network, brand waste-reduction programs.
