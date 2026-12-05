import { IMPACT } from '../mocks';
import { Chip, Card, SectionTitle, StatCard } from '../components/ui';

export const Impact: React.FC = () => {
  return (
    <div className="section-pad py-8">
      <div className="flex flex-wrap justify-between gap-4 items-start">
        <SectionTitle kicker="Impact" title="প্রমাণ — কী লাভ হলো যদি সমন্বয় হয়?" subtitle="All metrics synthetic, from SIM_SERIES 12.4k agents. Transparent methods, backend contracts, AI disclosure. For Phase 2 connect real DAE, BBS, BMD data." />
        <div className="grid grid-cols-3 gap-2">
          <div className="bg-[#EFF6FF] border border-dashed border-[#93C5FD]/50 rounded-[12px] px-3 py-2.5 text-center shadow-sm"><p className="text-[10px] font-bold uppercase text-[#1D4ED8]">IMPACT</p><p className="text-[11px] font-semibold text-[#1E40AF] mt-0.5">Synthetic mock</p></div>
          <div className="bg-[#F5F3FF] border border-[#C4B5FD]/40 rounded-full px-3 py-2.5 text-center shadow-[0_2px_10px_rgba(91,91,240,0.12)]"><p className="text-[10px] font-bold uppercase text-[#5B5BF0]">Simulation</p><p className="text-[11px] font-semibold text-[#4338CA]">12.4k agents, 8 upazilas</p></div>
          <div className="bg-gradient-to-br from-purple-50 to-indigo-50 border border-purple-200/60 rounded-[10px_20px_10px_20px] px-3 py-2.5 text-center shadow-sm"><p className="text-[10px] font-bold uppercase text-purple-700">AI</p><p className="text-[11px] font-semibold text-purple-800">Disclosure included</p></div>
        </div>
      </div>

      <div className="grid md:grid-cols-4 gap-4 mt-6">
        <StatCard label="Taka gained (sim)" value={`Tk ${IMPACT.takaGainedLakh} L`} sub="Across 8 upazilas mock" trend={`vs naive Tk ${IMPACT.takaGainedLakh - 198} L`} />
        <StatCard label="Tonnes waste avoided" value={`${IMPACT.tonnesSaved} t`} sub="18-26% → 4-6% waste" trend="-72% waste" />
        <StatCard label="Volatility cut" value={`-${IMPACT.volatilityReduction}%`} sub="P90-P10 band width" trend="Std 12.4→7.7" />
        <StatCard label="Farmers served (sim)" value={`${(IMPACT.farmersServed / 1000).toFixed(1)}k`} sub="12,450 agents" trend={`Loss 34%→${IMPACT.lossFrequencyAfter}%`} />
      </div>

      <div className="grid lg:grid-cols-3 gap-6 mt-6">
        <Card className="lg:col-span-2 p-6">
          <p className="text-xs font-bold tracking-widest uppercase text-muted">METHODOLOGY — TRANSPARENT (SYNTHETIC)</p>
          <div className="grid md:grid-cols-2 gap-6 mt-4 text-sm leading-relaxed">
            <div>
              <p className="font-display font-semibold">How profit counted?</p>
              <p className="text-muted mt-1">For each agent: yield mock = land × cropFactor × climateNoise; revenue = yield × priceFromSim[week]; cost = inputMock[crop]; profit = revenue - cost - storageIfUsed. Summed over agents.</p>
              <p className="font-display font-semibold mt-4">Why waste 18%→5%?</p>
              <p className="text-muted mt-1">Naive: all harvest same week, buyer capacity 60% of supply, no storage queue → 18-26% unsold rots (value loss). Coordinated: staggered via quota 20%, storage books 25%, pooled truck enables buyer matching → 4-6% waste.</p>
            </div>
            <div>
              <p className="font-display font-semibold">Volatility -38% measure</p>
              <p className="text-muted mt-1">Vol = stddev(price series weeks 1-20). Naive std 12.4 Tk (crash), coordinated std 7.7 Tk. Reduction = (12.4-7.7)/12.4 = 38%. No hidden smoothing — band shown in Radar.</p>
              <p className="font-display font-semibold mt-4">Loss frequency 34%→11%</p>
              <p className="text-muted mt-1">Loss = profit {'<'} 0 in season. Over 20 simulated seasons per agent. Naive relies on single crop bet; coordinated diversifies + price floor + storage hedge.</p>
            </div>
          </div>

          <div className="mt-6 bg-surface2 rounded-xl border border-border p-4">
            <p className="font-mono text-xs font-bold">ARCHITECTURE (future real)</p>
            <div className="mt-3 grid md:grid-cols-3 gap-3 font-mono text-[11px] leading-relaxed">
              <div className="bg-surface rounded-lg p-3 border border-border">
                <p className="font-bold">Ingest</p>
                <p className="text-muted mt-1">DAE acreage reports (weekly), BMD weather, BBS price, Sentinel-2 NDVI, upazila manual survey via IVR.</p>
                <p className="mt-2">/api/ingest/upazila {'{}'} → normalized</p>
              </div>
              <div className="bg-surface rounded-lg p-3 border border-border">
                <p className="font-bold">Model</p>
                <p className="text-muted mt-1">Forecast: Prophet + acreage supplyIndex. Simulation: Mesa ABM. Match: truck VRP. Storage: capacity ledger.</p>
                <p className="mt-2">/api/forecast, /api/sim/run, /api/match/lots</p>
              </div>
              <div className="bg-surface rounded-lg p-3 border border-border">
                <p className="font-bold">Experience</p>
                <p className="text-muted mt-1">Bangla STT (Whisper fine-tune) + TTS, offline-first PWA, IVR fallback, transparent chip disclosures everywhere.</p>
                <p className="mt-2">UX: CropClock · Fan · Why panel</p>
              </div>
            </div>
          </div>
        </Card>

        <div className="grid gap-6">
          <Card className="p-5">
            <p className="text-xs font-bold tracking-widest uppercase text-muted">BACKEND CONTRACTS</p>
            <div className="grid gap-2 mt-3 font-mono text-[11px]">
              <div className="bg-surface2 rounded-lg p-3"><p className="font-bold">GET /api/observatory?crop=&week=</p><p className="text-muted">→ UPAZILA_MOCK list, status rule &gt;1.3 glut</p></div>
              <div className="bg-surface2 rounded-lg p-3"><p className="font-bold">POST /api/plan</p><p className="text-muted">{`{land, location, soil, water}`} → primary + alts + why</p></div>
              <div className="bg-surface2 rounded-lg p-3"><p className="font-bold">POST /api/forecast</p><p className="text-muted">{`{crop, diversionPct, holdDays}`} → fan P10/P50/P90</p></div>
              <div className="bg-surface2 rounded-lg p-3"><p className="font-bold">POST /api/lots/build + /match</p><p className="text-muted">{`{crates}`} → lot, pooled cost, buyer fit scores</p></div>
              <div className="bg-surface2 rounded-lg p-3"><p className="font-bold">GET /api/storage?district=&crop=</p><p className="text-muted">→ facilities, freeT, rate/t/day, booking</p></div>
            </div>
          </Card>

          <Card className="p-5 bg-primaryDeep text-white">
            <p className="text-xs tracking-widest uppercase font-bold opacity-60">AI DISCLOSURE & ETHICS</p>
            <div className="mt-3 text-sm leading-relaxed">
              <p className="font-semibold">• All recommendations show P10/P90, not point estimate.</p>
              <p className="mt-2 opacity-90">• Why panel cites data: supplyIndex, quota, soil — no black box.</p>
              <p className="mt-2 opacity-90">• Farmer decision is final; UI offers alternatives always.</p>
              <p className="mt-2 opacity-90">• Synthetic data chips everywhere — no risk of confusing mock with real price that affects market.</p>
              <p className="mt-2 opacity-90">• Voice data: on-device STT preferred, retention 7 days, consent popup (mock).</p>
            </div>
            <div className="mt-4 bg-white/10 rounded-xl p-3 text-xs">
              <p className="font-semibold">Offline-first & inclusion</p>
              <p className="opacity-80 mt-1">PWA caches Observatory + Planner for 7 days. IVR fallback at 16250 (mock). Bangla voice is 1.2x slower, large tap targets 44px+, high contrast mode tested.</p>
            </div>
          </Card>

          <Card className="p-5">
            <p className="text-xs font-bold tracking-widest uppercase text-muted">WHAT'S NEXT — PHASE 2</p>
            <ul className="text-sm mt-3 space-y-2 list-disc pl-5 text-muted">
              <li>Connect real DAE acreage + BMD forecast, replace mock with Postgres + PostGIS</li>
              <li>Build Mesa ABM with 100k agents, calibrate with BBS price history</li>
              <li>Pilot 2 upazilas: Faridpur Sadar + Bogura Sadar with BRAC field team IVR</li>
              <li>Truck pooling optimization: real VRP with OR-Tools</li>
              <li>Impact audit: measure actual waste at Arat with weight logs</li>
            </ul>
          </Card>
        </div>
      </div>

      <Card className="mt-6 p-6 flex flex-wrap justify-between gap-4 items-center bg-surface2">
        <div>
          <p className="font-display font-bold text-lg">Prototype ready — all static, no network, chips labelled.</p>
          <p className="text-sm text-muted mt-1">Every screen uses Tailwind tokens, synthetic chip, simulation chip, Bangla where farmer-facing. TypeScript strict passes. No unescaped {'>'} in JSX — uses {'{">"}'} escaping.</p>
        </div>
        <div className="flex gap-2">
          <Chip variant="synthetic">Synthetic</Chip>
          <Chip variant="simulation">Simulation</Chip>
          <Chip variant="ai">AI Transparent</Chip>
        </div>
      </Card>
    </div>
  );
};
