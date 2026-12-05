# Video Script — FosolGhori (≤3:00)

> Total runtime ≤180 sec. Voiceover Bangla + EN subs. Screen capture from apps/web prototype. Chips "Synthetic" visible in every clip per compliance. No background music copyrighted.

## 0:00–0:30 — Intro & Problem (30 sec)

**Visual:**
- 0:00 Drone stock Faridpur field + close-up onion rotting. LUT warm.
- 0:05 Observatory map—Faridpur Sadar & Rajbari Sadar deep red: supplyIndex 1.42x, 1.38x, predicted -34%, -31%.
- 0:12 Text burst: "Last year Tk 65/kg" → "This year Tk 28/kg – below cost Tk 32"
- 0:20 Cut to Marketing screen—CropClock radial, today chip "পেঁয়াজ রোপণ শেষ, সরিষা শুরু"
- 0:25 Title card: FosolGhori ফসলঘড়ি — ঠিক ফসল, ঠিক সময়, ঠিক দাম. Sub: "Plant right. Harvest right. Sell right." Small chip top-right: Synthetic mock data.

**VO Bangla:**
"গত বছর পেঁয়াজ দাম বেশি ছিল — তাই ফরিদপুর সদরে এ বছর সবাই পেঁয়াজ লাগিয়েছে, ৪২% বেশি। ফল? ১৪ সপ্তাহ পর একসাথে তোলা, গ্লাট — দাম ধস। ফসল নষ্ট, চাষী লোকসানে, খুচরায় তবুও দাম বেশি।"

**EN subs:**
"Last season onion was high. So Faridpur Sadar sowed 42% more. Result? Everyone harvests same 2 weeks — glut — price crashes below cost. Waste rots, farmer loses, retail stays high."

**Lower third:** BRAC Hackathon Phase1 — Synthetic demo — no backend.

---

## 0:30–2:25 — How It Works + Tech (115 sec)

> Show 8 screens in order. Narrate closed loop. Emphasize trust features.

**0:30–0:48 Observatory**
- Visual: Click Observatory tab, filter crop onion, tooltip Faridpur: acreage 4200 vs demand 3100. Switch to mustard balanced 0.92.
- VO: "Observatory — উপজেলা স্তরে গ্লাট ম্যাপ। কোন ফসলে কোথায় অতিরিক্ত আবাদ, দাম পড়ার পূর্বাভাস।"
- Subs: "Observatory — upazila glut map. See where oversupply & price crash predicted."
- Tech overlay tiny: "MOCK: upazila mock data src/mocks/index.ts"

**0:48–1:12 Planner (Voice-first)**
- Visual: Planner screen—input pill "আমার ৩ বিঘা আছে ফরিদপুর সদরে, মাটি দোআঁশ". Tap Suggest. Primary card animates: Mustard profit Tk 48,600 band P10 32k P90 65k, downside "খরচের সামান্য উপরে". Alternatives list animates rank.
- Why bullets pop: "ফরিদপুরে পেঁয়াজ ৪২% বেশি", "সরিষা সরবরাহ সূচক ০.৯২ – ভারসাম্য", "মাটি দোআঁশ ও পানি সীমিত", "গ্রামে সরিষা কোটা ৬০% খালি".
- Quota bar 72/120 remaining.
- VO: "প্ল্যানার — চাষী বললেন জমির কথা, আমরা লাভের ব্যান্ড দিই P10/P90 সহ, কেন — বাংলায় ব্যাখ্যা, গ্রামের কোটা বিবেচনায়।"
- Subs: "Planner — farmer says land. We give profit bands + downside + why in Bangla + village quota."

**1:12–1:32 SimLab**
- Visual: SimLab tick play 0→20 week. Left chart price—orange naive crashes to Tk 18 at week 11 then volatile; green coordinated stable 32-44. Right waste bars naive 18-26% vs coordinated 4-6%. Slider village quota % adjusts curve live.
- VO: "সিমল্যাব — না বুঝে সবাই পেঁয়াজ লাগালে কি হয়? সমন্বয়ে বর্জ্য ১৮% থেকে ৫% — সিমুলেশন।"
- Subs: "SimLab — agent-based: naive everyone plants same → crash + waste. Coordinated → price stable, waste 5%."
- Chip overlay: Simulation

**1:32–1:52 Price Radar**
- Visual: Radar fan chart onion W-2..W+8 p10/p50/p90, actual dots W-2..W0. What-if divert slider 0→40% storage → Taka saved Tk 12,400 animates + confidence tag.
- VO: "প্রাইস রাডার — p10/p50/p90 ফ্যান, পয়েন্ট এস্টিমেট নয়। কত ভাগ হিমাগারে পাঠালে কত টাকা বাঁচে — লাইভ।"
- Subs: "Fan not point. What-if divert to storage shows live taka saved."

**1:52–2:05 Lots & Lot builder**
- Visual: Crate wall 5 crates 60-95kg drag into Lot → 400kg pooled. Transport cost updates 7 Tk/kg → 3.5 Tk/kg. Match score cards buyer fit.
- VO: "ক্রেট থেকে পুলড লট — ভ্যান ভাড়া ভাগ, খরচ অর্ধেক।"
- Subs: "Crate to pooled lot — truck cost halves when pooled."

**2:05–2:17 Storage Map**
- Visual: Storage list — Munshiganj Cold Storage Ltd 2100/3000T @12 Tk/T/day bar 70%, crop chips potato onion tomato. Map markers. Tap Book → confirm.
- VO: "হিমাগার খুঁজুন — লাইভ ক্যাপাসিটি, রেট, ফসল ফিল্টার, এক ক্লিকে বুক।"
- Subs: "Storage — live capacity, rate/day, crop filter, one-tap booking (mock)."

**2:17–2:25 Price Trail**
- Visual: Trail stages horizontal: Farm Gate 28 → Co-op 32 → Pooled Transport 35.5 → Cold Storage 39 → Aratdar 46 → Retail 58. Margin tags. Tooltip "Farmer keeps 68% more in coordinated".
- VO: "পুরো ট্রেইলে কোথায় মার্জিন যায় — স্বচ্ছ।"
- Subs: "Transparent price trail — see where margin goes."

**Tech disclosure lower third (2:10):** "Phase1: static frontend, Zustand, no backend, mock data typed. LLM caching + offline queue in Phase2."

---

## 2:25–2:45 — SDG Impact (20 sec)

**Visual:**
- Impact dashboard cards animate counting up: Tk 342 lakh gained, 1280t saved, -38% volatility, 12.45k farmers, loss freq 34%→11%. Chips synthetic.
- SDG badges 2.3, 12.3, 2.c appear.
- Quick overlay tooltip "How calculated: tonnes = crate count × kg × waste deltas".

**VO:**
"লক্ষ্য? — SDG ২.৩ ছোট চাষীর আয় দ্বিগুণ, ১২.৩ খাদ্য বর্জ্য অর্ধেক, ২.সি বাজার অস্থিরতা নিয়ন্ত্রণ। সিমুলেশনে বর্জ্য ১৮% থেকে ৫%।"

**Subs:**
"Aim — SDG 2.3 double smallholder income, 12.3 halve food waste, 2.c stabilize food markets. Sim: waste 18%→5%."

---

## 2:45–3:00 — Future Plan & CTA (15 sec)

**Visual:**
- Roadmap 3 cards: "Gov early glut warning • Storage network • Licensed credit hedge for P10".
- End card: QR + URL TODO link to Vercel demo, GitHub monorepo structure diagram pnpm apps/web, MIT logo, team placeholder. Banner "Demo data — not real farmer data".
- Fade to Mesh gradient + Bengali ফ logo.

**VO:**
"পরবর্তী — DAE, DAM, BMD ডেটা সংযোগ, মাঠে পাইলট, লাইসেন্সপ্রাপ্ত পার্টনার দিয়ে P10 হেজ। প্রোটোটাইপ লিঙ্ক — এখনই দেখুন।"

**Subs:**
"Next — integrate DAE/DAM/BMD, field pilots, P10 hedge via licensed partners. Try the prototype now."

**End overlay text:**
- Prototype: TODO Vercel public URL
- Pitch deck: TODO Drive anyone-with-link
- Repo: pnpm i && pnpm --filter web dev
- MIT · Synthetic disclosure · No AI images in prototype

**Runtime check:** Intro 30s + How 115s + SDG 20s + Future 15s = 180s = 3:00 exact.

