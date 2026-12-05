# Market Research — FosolGhori (ফসলঘড়ি)

> Ethics: Never invent statistics. Every TODO must be filled from real interviews with consent. No scraping personal data, no images without permission. All prototype numbers synthetic and labelled in UI.

## 1. Sources to collect in Phase 2 (with licenses)

| Source | What | Access | License / attribution need |
|---|---|---|---|
| BBS Yearbook of Agricultural Statistics | Acreage by district/upazila, holding size distribution <3 bigha | bbs.gov.bd PDF | Public stats, cite edition |
| DAE (Department of Agricultural Extension) | Crop sowing progress by upazila weekly, soil type | DAE portal, Upazila office | Request via UAO |
| DAM (Dept Agricultural Marketing) | Daily wholesale/retail price by market (Shyambazar etc.) | dam.gov.bd | Public |
| BMD (Bangladesh Meteorological Dept) | Weekly rainfall, temp for planting window | bmd.gov.bd | Public |
| BARI/BRRI | Variety duration, water need, yield | Publications | Cite |
| Humdata COD-AB-BGD | Upazila / district admin boundaries GeoJSON | https://data.humdata.org/dataset/cod-ab-bgd | CC BY-SA 3.0 IGO, attribution in Phase 2 |
| OSM + Carto | Base map tiles for Observatory | OSM | ODbL |
| Cold storage association | Capacity T, rate per ton/day, crop support | Phone + visit | Consent + non-disclosure |
| Primary field interviews | Farmers, co-op leaders, aratdars | See guides below | Consent form, anonymize |

## 2. Interview Guide — Smallholder Farmer (20 min, Bangla)

> Intro consent: "আপনার তথ্য শুধু গবেষণার জন্য, নাম ছাড়া, অনুমতি নিয়ে নোট করব। ছবি তুলব না।"

1. জমি কত বিঘা? গত ৩ মৌসুম কোন কোন ফসল লাগিয়েছেন? কেন?
2. গত বছর কোন ফসলে লোকসান হয়েছে? কত টাকা বিঘা প্রতি? কত দিন ফেলে রেখেছিলেন?
3. আবাদ সিদ্ধান্ত কীভাবে নেন? (প্রতিবেশী/বাজারের দাম/DAE পরামর্শ?) কোথা থেকে দামের খবর পান?
4. একই সময়ে সবাই একই ফসল লাগায় — এমন সমস্যা হয়েছে? উদাহরণ (পেঁয়াজ/আলু টমেটো গ্লাট)?
5. ফসল তোলার পর কিভাবে বিক্রি করেন? — গেটে / কো-অপ / আরতে? পরিবহন ভাড়া কেজি প্রতি কত?
6. হিমাগারে রেখেছেন কখনো? রেট কত? খালি পাওয়া যায়?
7. যদি বলা হত "আপনার গ্রামে পেঁয়াজ কোটা শেষ, সরিষা ৭২ বিঘা খালি আছে, লাভের ব্যান্ড..." — এটা মানতেন? কেন?
8. ফোনে ভয়েসে জিজ্ঞাসা ("আমার ৩ বিঘা...") কাজ করবে? ইন্টারনেট কেমন?
9. ট্রেইলে কোথায় টাকা যায় — জানতে চান? এটা আস্থা বাড়াবে?
10. গত মৌসুমে কত কেজি নষ্ট হয়েছে? কিভাবে বাঁচানো যেত?

**Capture:** crop, landBigha, soil recall, last season profit, transport cost, storage use, quota willingness (yes/no/conditional), voice comfort (1-5), waste kg recall.

## 3. Interview Guide — Co-op Leader / Aratdar / Cold Storage (20 min)

1. কয়জন চাষীর ক্রেট একত্র করেন মাসে? গড় ক্রেট কেজি? গ্রেডিং করেন?
2. পুলড ট্রাক কতবার? একক vs পুলড খরচ কেজি প্রতি? দূরত্ব?
3. ক্রেতা কীভাবে খুঁজেন? ফোন/বাজার ঘুরে? ম্যাচিংয়ে কি কি দেখেন (জেলা, ক্যাপাসিটি, অতীত)?
4. প্রাইস ট্রেইল — ফার্ম গেট ২৮ → রিটেইল ৫৮ বাস্তবিক? কোথায় মার্জিন বেশি আটকায়?
5. (Storage) ধারণক্ষমতা মোট/ব্যবহৃত, কোন ফসল, রেট/দিন, কিভাবে বুকিং আসে? ফাঁকা সিজন কখন?
6. যদি ম্যাপে লাইভ ক্যাপাসিটি দেখা যেত + ডিমান্ড পূর্বাভাস — ব্যবহার করবেন?
7. অসাধুতা / ভেজাল / আটকে রাখা — কীভাবে ঠেকাবেন ট্রেইলে?

## 4. Results Table (to be filled in Phase 2)

| # | Date | Role | Upazila / District | Land / Crates | Crops considered | Decision driver | Glut example | Transport Tk/kg (single→pooled) | Storage used? Rate | Waste kg/season | Quota willingness | Voice comfort 1-5 | Consent | Notes |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | TODO | Farmer | Faridpur Sadar | TODO bigha | onion/mustard/lentil | TODO | Onion 2024 42% up | TODO → TODO | TODO | TODO | TODO | TODO | Y/N | |
| 2 | TODO | Farmer | Rajbari Sadar | TODO | onion/potato | TODO | TODO | TODO | TODO | TODO | TODO | TODO | Y/N | |
| 3 | TODO | Co-op | Bogura | TODO crates/mo | onion/potato | Buyer fit | Tomato glut | 7 → 3.5 | N/A | TODO field waste | TODO | 4 | Y/N | |
| 4 | TODO | Storage | Munshiganj | 3000T cap | potato/onion | Demand map | Potato floor | N/A | 12 Tk/T/day | N/A | N/A | N/A | Y/N | Capacity 70% |
| 5 | TODO | Aratdar | Shyambazar | N/A | all | Margin | — | — | — | — | — | — | Y/N | Trail validation |
| ... | | | | | | | | | | | | | | |

> Minimum n=12 farmers (3 per district), n=4 co-ops, n=4 storage, n=2 aratdar for Phase 2 pilot.

## 5. Competitor / Existing Alternative Table

| Product / Alternative | Type | Fan forecast p10/p50/p90 | Village quota | Lot pooling + Trail | Storage map live capacity | Bangla voice low-literacy | Offline-first | Why gap vs FosolGhori |
|---|---|---|---|---|---|---|---|---|
| DAM + DAE web portals | Govt price + advisory | ✗ point avg only | ✗ | ✗ | ✗ | partial | ✗ | Not actionable, no coordination, no booking |
| Krishi Batayon / other agri apps | General advisory | ✗ | ✗ | ✗ | partial list phone | partial | ✗ | No glut map, no price fan, no pooled logistics |
| Facebook marketplace / imo truck groups | Informal trade | ✗ | ✗ | partial (truck posts) | ✗ | ✔ | ✔ | No trust, no audit, no quota, price manipulation easy |
| Cold storage phone ledger | Storage | ✗ | ✗ | ✗ | ✗ offline phone | ✗ | ✔ phone | Capacity invisible, no demand forecast |
| Paper + memory | Manual | — | — | — | — | — | ✔ | No visibility, collapse every glut |
| **FosolGhori** | **Coordination loop** | ✔ fan | ✔ 72/120 remaining | ✔ crates→lot + trail farm→retail | ✔ capacity bar + map + booking | ✔ voice Anek Bangla | Planned offline queue | Honest bands + why + trail + quota |

## 6. Bottom-up Sizing Worksheet (TODO fill from BBS)

- Bangladesh smallholder holdings <3 acres = TODO million (BBS Agriculture Census TODO edition)
- Focus 8 districts total farmer households = TODO, onion/potato/mustard/tomato share = TODO%
- Serviceable: Android + weekly data ~TODO% → SAM = TODO households
- Target Year-1 pilot: 50 co-ops × avg 100 farmers = 5,000 farmers, 20 storages
- Revenue SOM mock: 50 × Tk 499 ×12 = Tk 299,400 + 20×1999×12= Tk 479,760 + gov pilot grant TODO
- Cost TODO: field facilitator Tk TODO/mo × TODO, IVR mins TODO, LLM caching cost TODO
- **Important:** all pricing placeholders — validate via co-op willingness-to-pay interviews.

## 7. Risks & Mitigations from Research

| Risk | Signal in interviews | Mitigation in product |
|---|---|---|
| Farmers don't trust alternative over onion bet | "Last year high" anchoring strong | Show P10/P90 not point + downside Bangla + soil + quota citation |
| Co-ops prefer isolated sales to hide margin | — | Trail transparency + audit log + co-op branding |
| Storage owners want phone only | Low smartphone | Booking works via co-op agent + USSD fallback Phase2 |
| Data incomplete (acreage reports delayed) | — | Fan with confidence shrink + What-if slider |
| Village quota feels like government control | Free will concern | Present as remaining availability, not ban; community decision |

## 8. What to attach in docs/ after fieldwork

- Anonymized interview notes (bangla transcription) `docs/interviews/` with consent flag.
- Photos of market boards only if consent, never personal faces without blurring.
- CSV of price time series from DAM (public) `data/prices/` with source URL.

