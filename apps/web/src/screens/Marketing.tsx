import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { CropClock } from '../components/CropClock';
import { Chip, Card, SectionTitle, StatCard } from '../components/ui';
import { Page } from '../App';
import { IMPACT } from '../mocks';

const ChaosCard: React.FC<{ title: string; metric: string; desc: string; chaos?: boolean }> = ({ title, metric, desc, chaos }) => (
  <div className={`rounded-xl border p-5 ${chaos ? 'bg-glut/[0.06] border-glut/20' : 'bg-growth/[0.06] border-growth/20'}`}>
    <p className="text-xs font-bold tracking-widest uppercase opacity-60">{chaos ? 'CHAOS' : 'COORDINATED'}</p>
    <p className="font-display font-bold text-lg mt-2">{title}</p>
    <p className={`font-display text-[34px] font-bold mt-2 leading-none ${chaos ? 'text-glut' : 'text-primary'}`}>{metric}</p>
    <p className="text-sm text-muted mt-2 leading-relaxed">{desc}</p>
  </div>
);

const PILLARS = [
  { k: 'Observatory', t: 'দেখুন, বুঝুন', d: 'Live upazila glut map, crop-intelligence, 52-week harvest calendar. Synthetic data properly labelled.', icon: '🛰️' },
  { k: 'Planner', t: 'সঠিক পরামর্শ', d: 'Voice-first Bangla advisory with profit bands, downside risk, village quota awareness.', icon: '🧭' },
  { k: 'Simulation', t: 'ভবিষ্যৎ দেখুন', d: 'Agent-based simulation of naive vs coordinated planting. See waste collapse in real-time tick.', icon: '🔬' },
  { k: 'Price Radar', t: 'দামের পূর্বাভাস', d: 'Fan chart with p10/p50/p90. What-if divert slider to storage or alternative buyer.', icon: '📡' },
  { k: 'Lots & Match', t: 'লট ও ম্যাচ', d: 'Crate to pooled lot builder, truck pooling, transparent trail where farmer keeps 68% more margin.', icon: '📦' },
  { k: 'Storage', t: 'হিমাগার ও বুকিং', d: 'Find nearest cold storage with live capacity, rate/day, crop support and one-tap booking.', icon: '❄️' },
];

export const Marketing: React.FC<{ setPage: (p: Page) => void }> = ({ setPage }) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const opacity1 = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const y1 = useTransform(scrollYProgress, [0, 0.2], [0, -40]);

  return (
    <div ref={ref} className="overflow-clip">
      {/* HERO */}
      <section className="section-pad pt-10 md:pt-16 pb-16 grid lg:grid-cols-2 gap-10 items-center">
        <motion.div style={{ opacity: opacity1, y: y1 }}>
          <div className="flex gap-2 flex-wrap mb-4">
            <Chip variant="synthetic">Synthetic Data — clearly labelled</Chip>
            <Chip variant="simulation">Simulation</Chip>
            <Chip variant="ai">Bangla Voice-ready</Chip>
          </div>
          <h1 className="font-display font-bold text-[40px] md:text-[64px] leading-[0.95] tracking-tight">
            Plant right.
            <br />
            <span className="text-primary">Harvest right.</span>
            <br />
            Sell right.
          </h1>
          <p className="mt-4 font-display text-xl text-muted leading-relaxed max-w-[48ch]">
            ফসলঘড়ি — ঠিক ফসল, ঠিক সময়, ঠিক দাম। FosolGhori coordinates sowing across Bangladesh to prevent gluts, cut waste, stabilize prices.
          </p>
          <p className="mt-3 text-[15px] text-muted max-w-[48ch] leading-relaxed">
            Last season, Faridpur Sadar alone sowed 42% more onion because prices were high. 14 weeks later, price crashed 34%. This cycle repeats every year. We break it.
          </p>
          <div className="flex gap-3 mt-6 flex-wrap">
            <button onClick={() => setPage('observatory')} className="btn-primary">Open Observatory →</button>
            <button onClick={() => setPage('planner')} className="btn-secondary">Try Plant Planner (Bangla)</button>
          </div>
          <div className="grid grid-cols-3 gap-3 mt-8 max-w-[520px]">
            <StatCard label="Waste avoided" value={`${IMPACT.tonnesSaved}t`} sub="Synthetic mock series" trend="+38% stability" />
            <StatCard label="Farmers in sim" value={`${(IMPACT.farmersServed / 1000).toFixed(1)}k`} sub="Across 8 upazilas" />
            <StatCard label="Volatility cut" value={`-${IMPACT.volatilityReduction}%`} sub="Coordinated vs naive" />
          </div>
        </motion.div>
        <div className="relative">
          <CropClock />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="absolute -bottom-6 -left-4 md:left-0 card p-4 max-w-[300px]"
          >
            <p className="text-xs font-bold tracking-widest uppercase text-muted">TODAY IN CLOCK</p>
            <p className="font-display font-semibold mt-1">পেঁয়াজ রোপণ শেষ, সরিষা শুরু</p>
            <p className="text-xs text-muted mt-1">Week 44 · Soil loam · Water low — Mustard optimal, Onion glut risk {'>'} 1.42x</p>
            <div className="flex gap-2 mt-2">
              <Chip variant="glut">Glut risk: Onion</Chip>
              <Chip variant="balanced">Safe: Mustard</Chip>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SCROLL STORY */}
      <section className="section-pad py-20 bg-surface border-y border-border">
        <SectionTitle kicker="The Problem" title="Same price signal → everyone plants same → price crash." subtitle="We call it the onion cycle. Farmers chase last season's high price, oversupply at same week, dump at loss, waste rots, retailer triples price. No one wins except intermediaries." />
        <div className="grid md:grid-cols-3 gap-6 mt-10">
          {[
            { step: '01', title: 'Last year onion high', bn: 'গত বছর দাম বেশি', desc: 'Tk 65/kg at W0. News spreads, every farmer decides onion.', stat: '42% acreage ↑' },
            { step: '02', title: 'Sow together, harvest together', bn: 'একসাথে রোপণ, একসাথে তোলা', desc: 'No coordination. All upazilas peak same 2-week window.', stat: '1.42x oversupply' },
            { step: '03', title: '14 weeks later: crash', bn: '14 সপ্তাহ পর: ধস', desc: 'Farm gate 28 Tk, cost 32 Tk. 18% rots. Retail still 58 Tk.', stat: '-34% price' },
          ].map((s) => (
            <Card key={s.step} className="p-6">
              <p className="text-xs font-mono text-muted">{s.step}</p>
              <p className="font-display font-bold text-lg mt-2">{s.title}</p>
              <p className="text-xs font-semibold text-primary">{s.bn}</p>
              <p className="text-sm text-muted mt-2 leading-relaxed">{s.desc}</p>
              <p className="font-display font-bold text-2xl mt-4 text-glut">{s.stat}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* CHAOS VS COORDINATED */}
      <section className="section-pad py-20">
        <div className="grid lg:grid-cols-2 gap-0 rounded-[20px] overflow-hidden border border-border shadow-soft">
          <div className="bg-[#FEF2F0] p-8 md:p-10">
            <Chip variant="glut">CHAOS · NAIVE PLANTING</Chip>
            <h3 className="font-display font-bold text-[28px] mt-4 leading-tight">Everyone plants onion because it was profitable.</h3>
            <div className="grid gap-4 mt-6">
              <ChaosCard chaos title="Price at harvest" metric="Tk 18/kg" desc="Below cost. Farmer sells at loss to avoid total rot." />
              <ChaosCard chaos title="Waste" metric="18-26%" desc="No cold storage slot. Tomatoes rot in field. 1,280t lost in region." />
              <ChaosCard chaos title="Income frequency of loss" metric="34%" desc="1 in 3 seasons farmer loses money on onion bet." />
            </div>
          </div>
          <div className="bg-[#ECF6EE] p-8 md:p-10">
            <Chip variant="balanced">COORDINATED · FOSOLGHORI</Chip>
            <h3 className="font-display font-bold text-[28px] mt-4 leading-tight">Village quota + price fan + storage booking steers diversity.</h3>
            <div className="grid gap-4 mt-6">
              <ChaosCard title="Price stabilized" metric="Tk 36/kg" desc="Fan predicts balanced 32-44 Tk. Mustard alternative keeps floor." />
              <ChaosCard title="Waste" metric="4-6%" desc="Storage map books early, pooled trucks, lot aggregation fees shared." />
              <ChaosCard title="Loss frequency" metric="11%" desc="Profit band clearly shown, downside capped with storage hedge." />
            </div>
            <button onClick={() => setPage('simlab')} className="btn-primary mt-6 w-full">See simulation tick →</button>
          </div>
        </div>
      </section>

      {/* SIX PILLARS */}
      <section className="section-pad py-20 bg-surface">
        <SectionTitle kicker="Platform" title="Six pillars — one coordinated loop." subtitle="Each screen is a functional prototype with synthetic data, motion and backend contract defined." />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mt-10">
          {PILLARS.map((p) => (
            <Card key={p.k} className="p-6 hover:shadow-soft transition-shadow">
              <div className="w-10 h-10 rounded-lg bg-surface2 grid place-items-center text-xl">{p.icon}</div>
              <p className="font-display font-bold mt-4">{p.k}</p>
              <p className="text-xs font-semibold text-primary">{p.t}</p>
              <p className="text-sm text-muted mt-2 leading-relaxed">{p.d}</p>
              <div className="mt-3 flex gap-1.5">
                <Chip variant="synthetic">Synthetic</Chip>
                <Chip variant="default">UI ready</Chip>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* AUDIENCES */}
      <section className="section-pad py-20">
        <div className="grid lg:grid-cols-3 gap-6">
          <Card className="p-6">
            <p className="text-xs tracking-widest uppercase font-bold text-muted">FOR FARMERS</p>
            <p className="font-display font-bold text-xl mt-2">আবাদ পরিকল্পনা</p>
            <p className="text-sm text-muted mt-2 leading-relaxed">Voice: 'আমার ৩ বিঘা...' → get best crop with profit band, reason in Bangla, village quota check.</p>
            <ul className="text-sm mt-3 list-disc pl-5 text-muted space-y-1">
              <li>Primary + 3 alternatives ranked by profit</li>
              <li>P10/P90 downside explicit</li>
              <li>Why panel cites glut index, soil</li>
            </ul>
          </Card>
          <Card className="p-6">
            <p className="text-xs tracking-widest uppercase font-bold text-muted">FOR CO-OP & ARATDAR</p>
            <p className="font-display font-bold text-xl mt-2">Lots, aggregation, trail</p>
            <p className="text-sm text-muted mt-2 leading-relaxed">Build pooled lots from crates, auto-match buyers, see price trail farmer {'->'} retail and shared margin.</p>
            <ul className="text-sm mt-3 list-disc pl-5 text-muted space-y-1">
              <li>Drag crates → lot weight live</li>
              <li>Match engine scores buyer fit</li>
              <li>Trail: farmer keeps Tk 28, retail 58</li>
            </ul>
          </Card>
          <Card className="p-6">
            <p className="text-xs tracking-widest uppercase font-bold text-muted">FOR POLICY & STORAGE</p>
            <p className="font-display font-bold text-xl mt-2">Storage & impact map</p>
            <p className="text-sm text-muted mt-2 leading-relaxed">Storage finder with capacity, cold chain optimization, impact dashboard proving volatility reduction.</p>
            <ul className="text-sm mt-3 list-disc pl-5 text-muted space-y-1">
              <li>Live capacity bar, rate/day</li>
              <li>Booking flow with crop filter</li>
              <li>Impact: Tk 342 lakh gained</li>
            </ul>
          </Card>
        </div>
      </section>

      {/* SDG + PRICING + FAQ */}
      <section className="section-pad py-20 bg-primaryDeep text-white rounded-t-[32px]">
        <div className="grid lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2">
            <p className="text-xs tracking-widest uppercase font-bold opacity-60">SDG ALIGNMENT</p>
            <h3 className="font-display text-[28px] font-bold mt-3 leading-tight">Zero Hunger (2), Responsible Consumption (12), No Poverty (1)</h3>
            <div className="grid sm:grid-cols-3 gap-4 mt-6">
              <div className="bg-white/10 rounded-xl p-4">
                <p className="font-display font-bold">12.3 — Halve food waste</p>
                <p className="text-sm opacity-80 mt-1">Coordinate harvest, storage booking → waste 18% → 5% in sim.</p>
              </div>
              <div className="bg-white/10 rounded-xl p-4">
                <p className="font-display font-bold">2.4 — Resilient farming</p>
                <p className="text-sm opacity-80 mt-1">Diversified cropping via village quota, soil-smart advice.</p>
              </div>
              <div className="bg-white/10 rounded-xl p-4">
                <p className="font-display font-bold">1.4 — Stable income</p>
                <p className="text-sm opacity-80 mt-1">Loss frequency 34% → 11%, volatility -38%, gain Tk 342L (sim).</p>
              </div>
            </div>
          </div>
          <div className="bg-white text-ink rounded-xl p-6">
            <p className="text-xs font-bold tracking-widest uppercase text-muted">PRICING (MOCK)</p>
            <p className="font-display font-bold text-2xl mt-2">Free farmer tier</p>
            <ul className="text-sm mt-3 space-y-2">
              <li>✔︎ Voice planner, up to 5 bigha, weekly alerts</li>
              <li>✔︎ Observatory read-only</li>
              <li>✔︎ Storage lookup</li>
            </ul>
            <p className="font-display font-bold text-lg mt-4">Co-op Tk 499/mo (sim)</p>
            <p className="text-sm text-muted">Lot builder, match, pooled transport, booking API</p>
            <button className="btn-primary mt-4 w-full">See Impact →</button>
          </div>
        </div>

        <div className="mt-14">
          <p className="text-xs tracking-widest uppercase font-bold opacity-60">FAQ</p>
          <div className="grid md:grid-cols-2 gap-4 mt-4">
            {[
              { q: 'Is this real data?', a: 'No. All data is synthetic and labelled. Chips show Synthetic / Simulation. Real backend would connect to DAE, BMD, BBS.' },
              { q: 'How does village quota work?', a: 'Per village per crop cap, e.g., 120 bigha mustard. Remaining 72 shown. Prevents everyone planting same.' },
              { q: 'Does it work offline?', a: 'Design is offline-first. Planner text works offline; syncs price fan when online. Voice IVR fallback.' },
              { q: 'What stops manipulation?', a: 'Transparent trail, co-op audit log, profit band with P10/P90 not point estimate, AI explanation disclosure.' },
            ].map((f) => (
              <div key={f.q} className="bg-white/10 rounded-xl p-5">
                <p className="font-semibold">{f.q}</p>
                <p className="text-sm opacity-80 mt-1 leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
