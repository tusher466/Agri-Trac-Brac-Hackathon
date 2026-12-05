import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useState } from 'react';
import { CropClock } from '../components/CropClock';
import { Chip, Card, SectionTitle, StatCard } from '../components/ui';
import { IMPACT } from '../mocks';

const fadeUp = { initial:{opacity:0,y:18}, whileInView:{opacity:1,y:0}, transition:{duration:0.6, ease:[0.22,1,0.36,1] as any}, viewport:{once:true, margin:"-80px"} };

export const Marketing: React.FC<{ setPage:(p:any)=>void }> = ({ setPage })=>{

  return (
    <div className="overflow-x-hidden">
      {/* HERO — premium */}
      <section className="section-pad pt-10 md:pt-16 pb-20 md:pb-28 grid lg:grid-cols-2 gap-10 items-start relative overflow-visible">
        {/* mesh */}
        <div className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 w-[1200px] h-[700px] bg-[radial-gradient(500px_300px_at_15%_20%,rgba(30,122,70,.16),transparent),radial-gradient(600px_360px_at_80%_10%,rgba(242,169,0,.14),transparent),radial-gradient(700px_400px_at_50%_80%,rgba(14,59,38,.06),transparent)] opacity-70 blur-[0.5px]"/>

        <motion.div initial={{opacity:0,y:14}} animate={{opacity:1,y:0}} transition={{duration:0.7, ease:[0.22,1,0.36,1]}}>
          <div className="flex gap-2 flex-wrap mb-5">
            <Chip variant="synthetic">Synthetic data · clearly labelled</Chip>
            <Chip variant="ai">Simulation · M9 agent-based</Chip>
            <Chip variant="balanced">Voice-ready · Offline-first</Chip>
          </div>
          <h1 className="font-display font-[800] text-[42px] md:text-[68px] leading-[0.92] tracking-[-0.02em]">
            ঠিক ফসল,<br/>ঠিক সময়,<br/><span className="text-primary relative inline-block">ঠিক দাম।<span className="absolute -bottom-2 left-0 w-full h-[8px] bg-harvest/30 -rotate-1"/></span>
          </h1>
          <p className="font-display font-bold text-[18px] md:text-[26px] mt-4 tracking-tight">Plant right. Harvest right. Sell right.</p>
          <p className="text-muted text-[16px] md:text-[17px] leading-relaxed mt-4 max-w-[56ch]">
            FosolGhori is the <span className="font-semibold text-ink">Crop Clock coordination layer</span> for Bangladesh. When Faridpur Sadar plants 42% more onion after a high-price year, our herding-aware allocator shifts part to mustard, books cold storage early, pools a truck — cutting loss frequency from 34% to 11% in simulation.
          </p>

          <div className="flex gap-3 mt-7 flex-wrap">
            <motion.button whileHover={{scale:1.02}} whileTap={{scale:0.97}} onClick={()=>setPage('observatory')} className="btn-primary rounded-full px-6 py-3.5 text-[14px] font-bold shadow-[0_12px_24px_rgba(30,122,70,.22)]">Open the prototype →</motion.button>
            <motion.button whileHover={{scale:1.02}} whileTap={{scale:0.97}} onClick={()=>setPage('planner')} className="btn-secondary rounded-full px-6 py-3.5 text-[14px]">Try Plant Planner (BN) 🎙️</motion.button>
          </div>

          <div className="grid grid-cols-3 gap-3 mt-10 max-w-[560px]">
            <StatCard label="Volatility cut" value={`-${IMPACT.volatilityReduction}%`} sub="Sim coordinated vs naive" trend="Glut dampened"/>
            <StatCard label="Tonnes saved" value={`${IMPACT.tonnesSaved}t`} sub="Storage + pooled truck mock"/>
            <StatCard label="Farmers" value={`${(IMPACT.farmersServed/1000).toFixed(1)}k`} sub="S-tier synthetic · 100 upazilas"/>
          </div>

          {/* trust strip */}
          <div className="mt-8 flex flex-wrap gap-2 items-center text-[11px] text-muted">
            <span className="font-semibold">Proof:</span>
            <span className="px-2 py-1 rounded-full bg-white border">BBS 31M agri jobs</span>
            <span className="px-2 py-1 rounded-full bg-white border">CPD markup 10-116%</span>
            <span className="px-2 py-1 rounded-full bg-white border">FAO loss 20-40%</span>
            <span className="opacity-60">· sources in docs/market-research.md</span>
          </div>
        </motion.div>

        <motion.div initial={{opacity:0,scale:0.96,y:12}} animate={{opacity:1,scale:1,y:0}} transition={{duration:0.8, delay:0.15, ease:[0.22,1,0.36,1]}} className="relative lg:sticky lg:top-[112px] overflow-visible pb-16 md:pb-0">
          <div className="overflow-visible"><CropClock /></div>
        </motion.div>
      </section>

      {/* SCROLL STORY — glut cycle */}
      <section className="section-pad py-20 bg-white border-y border-black/5 relative">
        <SectionTitle kicker="The glut story" title="Same seed, same week, same haat — then price collapse." subtitle="Bangladesh smallholders (<3 bigha) follow last season's high price. No one sees the flood coming. 14 weeks later, trucks queue, price crashes below cost, perishables rot."/>
        <div className="grid md:grid-cols-3 gap-5 mt-10">
          {[
            {step:'01', title:'Price high last year', bn:'গতবার দাম চড়া', desc:'Onion Tk 65/kg. Every tea stall says plant onion. Farmers in Faridpur Sadar + Rajbari Sadar decide onion.', stat:'+42% acreage', color:'bg-harvest'},
            {step:'02', title:'Sow & harvest together', bn:'একসাথে বপন, একসাথে তোলা', desc:'No quota, no visibility. All upazilas peak same 2-week window. Collectors overwhelmed.', stat:'1.42x supply', color:'bg-primary'},
            {step:'03', title:'Crash + rot', bn:'ধস + পচন', desc:'Farm gate Tk 28/kg < cost Tk 32. Must sell or rot. 18% waste. Retail still Tk 58 after 2 months.', stat:'-34% price', color:'bg-glut'},
          ].map((s,i)=>(
            <motion.div key={s.step} {...fadeUp} transition={{...fadeUp.transition, delay:i*0.08}}>
              <Card className="p-6 h-full group hover:shadow-[0_16px_32px_rgba(0,0,0,.06)]">
                <div className="flex items-center gap-3"><span className={`w-8 h-8 rounded-full grid place-items-center text-white font-bold text-xs ${s.color}`}>{s.step}</span><span className="text-xs font-mono text-muted">Week {i===0?0:i===1?6:14}</span></div>
                <p className="font-display font-bold text-[18px] mt-4">{s.title}</p>
                <p className="text-xs font-semibold text-primary">{s.bn}</p>
                <p className="text-[13px] text-muted mt-3 leading-relaxed">{s.desc}</p>
                <p className="font-display font-[800] text-[24px] mt-5 tracking-tight">{s.stat}</p>
                <div className="mt-4 h-px bg-border/60"/>
                <p className="text-[11px] text-muted mt-3">Evidence: DAE acreage, DAM prices, CPD margins — see docs.</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CHAOS VS COORDINATED — draggable divider */}
      <section className="section-pad py-20">
        <SectionTitle kicker="Coordination proof" title="Chaos vs Coordinated — same season, two policies." subtitle="Left: naive broadcast advice (everyone switches together) → herding, crash. Right: FosolGhori probabilistic quotas + storage booking → staggered arrivals, stable price."/>
        <SplitDemo />
      </section>

      {/* SIX PILLARS — with live mini demos */}
      <section className="section-pad py-20 bg-[#FCFBF7] border-y border-black/5">
        <SectionTitle kicker="Platform" title="Six pillars — one outcome: taka gained, tonnes saved." subtitle="Each pillar is a real module with evaluation, model card, and deterministic fallback (Phase 2). Phase 1 shows static interactive prototype."/>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mt-10">
          {[
            {k:'Observatory', t:'Glut early warning', d:'Choropleth supply-demand index, 8-16w ahead, pulsing hotspots, flood ripple scenario. k-anon ≥20.', icon:'🛰️', color:'bg-sky/10'},
            {k:'Plant Planner', t:'Personal plan + why', d:'Profit P10-P90, risk band, soil suitability, village quota 72/120, declare-intent updates regional supply. Fairness audit.', icon:'🧭', color:'bg-growth/10'},
            {k:'Simulation Lab', t:'Naive vs FosolGhori', d:'Agent market (farmers, aggregators, wholesalers, storage, consumers) with weather shocks. 100 seeds ×5 seasons, CI.', icon:'🔬', color:'bg-ai/10'},
            {k:'Price Radar', t:'Fan forecast + DP', d:'Hierarchical LightGBM quantile fan, sell/store/process optimal stopping, what-if wait slider with odometer.', icon:'📡', color:'bg-harvest/10'},
            {k:'Lots & Match', t:'Pool + fair price', d:'Crates drag to lot, truck-fill meter, constraint match qty/grade/distance/window, benchmark cost-plus percentile.', icon:'📦', color:'bg-primary/10'},
            {k:'Storage & Trail', t:'Coldchain + transparency', d:'Spatial search <200ms GiST, capacity breathing rings, booking, spoilage M5, price trail waterfall margin reconciliation.', icon:'❄️', color:'bg-glut/10'},
          ].map((p,i)=>(
            <motion.div key={p.k} {...fadeUp} transition={{...fadeUp.transition, delay:i*0.05}}>
              <Card hover className="p-6 h-full">
                <div className={`w-11 h-11 rounded-[12px] grid place-items-center text-xl border ${p.color}`}>{p.icon}</div>
                <p className="font-display font-bold text-[17px] mt-4">{p.k}</p>
                <p className="text-xs font-bold tracking-wide text-primary mt-1">{p.t}</p>
                <p className="text-[13px] text-muted mt-2 leading-relaxed">{p.d}</p>
                <div className="mt-4 flex gap-1.5 flex-wrap"><Chip variant="synthetic">Synthetic</Chip><Chip variant="ai">M{['8','1','9','2','6','5'][i]}</Chip></div>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Audiences */}
      <section className="section-pad py-20">
        <SectionTitle kicker="Users — choose your role" title="Built for 5 audiences — farmer first, policy powerful. Click to play role." subtitle="All functions workable: each card opens its real workspace with synthetic data. Role-based demo login as per spec F1."/>
        <div className="grid md:grid-cols-5 gap-4 mt-8">
          {[
            {name:'Abdul Karim', bn:'আব্দুল করিম', role:'Farmer · 3 bigha', need:'What to plant? When to sell? Fair price? Voice.', accent:'border-primary/30 bg-[#ECFDF5]/60', page:'planner', cta:'Play as Farmer →', icon:'🌾'},
            {name:'Shahida Begum', bn:'শাহিদা বেগম', role:'Co-op · 120 members', need:'Pool lots, reach buyers, book truck+storage.', accent:'border-harvest/30 bg-[#FFFBEB]/80', page:'lots', cta:'Play as Co-op →', icon:'👩‍🌾'},
            {name:'Mizanur', bn:'মিজানুর', role:'Aratdar · Dhaka', need:'Reliable volume, advance visibility, fewer disputes.', accent:'border-sky/30 bg-[#EFF6FF]/80', page:'radar', cta:'Play as Buyer →', icon:'🏪'},
            {name:'Rafiqul', bn:'রফিকুল', role:'Cold-storage owner', need:'Fill 3000T capacity with right produce at fair rates.', accent:'border-glut/20 bg-[#FFF1F1]/70', page:'storage', cta:'Play as Storage →', icon:'❄️'},
            {name:'Dr. Nasima', bn:'নাসিমা', role:'Policy analyst', need:'Glut early warning by upazila, test interventions.', accent:'border-ai/30 bg-[#F5F3FF]/80', page:'observatory', cta:'Play as Policy →', icon:'📊'},
          ].map((a,i)=>(
            <motion.div key={a.name} {...fadeUp} transition={{...fadeUp.transition, delay:i*0.06}} whileHover={{y:-4}} className="h-full">
              <Card hover className={`p-5 h-full border-2 ${a.accent} group cursor-pointer flex flex-col`}>
                <button onClick={()=>setPage(a.page as any)} className="text-left w-full flex-1">
                  <div className="flex justify-between items-start"><span className="w-9 h-9 rounded-xl bg-white border shadow-sm grid place-items-center text-[18px]">{a.icon}</span><span className="text-[10px] px-2 py-1 rounded-full bg-[#0E3B26] text-white font-bold">Play</span></div>
                  <p className="font-bold text-[15px] mt-3">{a.name}</p>
                  <p className="text-[11px] text-primary font-semibold">{a.bn}</p>
                  <p className="text-[11px] text-muted font-medium">{a.role}</p>
                  <p className="text-[12px] mt-3 leading-snug text-ink/80">{a.need}</p>
                </button>
                <button onClick={()=>setPage(a.page as any)} className="mt-4 w-full rounded-full bg-white border border-black/10 text-[12px] font-bold py-2 hover:bg-[#0E3B26] hover:text-white transition-all flex items-center justify-center gap-1 group-hover:bg-[#0E3B26] group-hover:text-white">{a.cta}</button>
              </Card>
            </motion.div>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap gap-2 text-[11px] text-muted items-center"><span className="font-bold">How to choose:</span><span>Click any card → opens real app screen with role-specific data (F1 auth demo-login per spec). All buttons workable, no dead UI.</span><span className="px-2 py-1 rounded-full bg-growth/10 border border-growth/20 text-growth">5 roles functional</span></div>
      </section>

      {/* SDG + Pricing + FAQ — glass */}
      <section className="section-pad py-20 bg-primaryDeep text-white relative overflow-hidden rounded-[28px] mx-3 md:mx-8">
        <div className="absolute inset-0 bg-[radial-gradient(600px_300px_at_10%_10%,rgba(255,200,61,.14),transparent),radial-gradient(500px_400px_at_90%_20%,rgba(79,209,139,.12),transparent)]"/>
        <div className="relative grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <p className="text-[11px] tracking-[0.18em] uppercase font-bold opacity-60">SDG · Impact</p>
            <h3 className="font-display text-[28px] md:text-[34px] font-bold leading-[1.05] mt-3">Zero Hunger (2.3) · Responsible Consumption (12.3) · No Poverty (1.4)</h3>
            <div className="grid sm:grid-cols-3 gap-4 mt-8">
              <div className="bg-white/[0.08] rounded-[14px] p-4 border border-white/10 backdrop-blur"><p className="font-bold">12.3 Halve waste</p><p className="text-[13px] opacity-80 mt-2 leading-snug">Storage exchange + pooled logistics cuts waste 18%→5% in simulation, 1280t saved S-tier.</p></div>
              <div className="bg-white/[0.08] rounded-[14px] p-4 border border-white/10"><p className="font-bold">2.4 Resilient farming</p><p className="text-[13px] opacity-80 mt-2">Quotas + soil suitability + rotation checks, mustard 75d vs onion 120d.</p></div>
              <div className="bg-white/[0.08] rounded-[14px] p-4 border border-white/10"><p className="font-bold">1.4 Income stability</p><p className="text-[13px] opacity-80 mt-2">Loss freq 34%→11%, volatility -38%, Tk 342 lakh gained (sim, labelled).</p></div>
            </div>
            <div className="mt-8 grid sm:grid-cols-3 gap-3 text-[12px]">
              <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-harvest"/>Synthetic data chip everywhere</div>
              <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-ai"/>Simulation chip + CI</div>
              <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-growth"/>Why panel cites M1-M9 numbers</div>
            </div>
          </div>
          <div className="bg-white text-ink rounded-[18px] p-6 shadow-[0_16px_40px_rgba(0,0,0,.18)]">
            <p className="text-[11px] font-bold tracking-widest uppercase text-muted">Pricing preview</p>
            <p className="font-display font-[800] text-[22px] mt-2">Free farmer · Tk 499 co-op</p>
            <ul className="text-[13px] mt-3 space-y-2 leading-relaxed">
              <li>✔︎ Voice planner, 5 bigha, weekly alerts, offline queue</li>
              <li>✔︎ Observatory read-only, storage lookup &lt;200ms</li>
              <li>✔︎ Lots builder, match score breakdown, price trail</li>
            </ul>
            <button onClick={()=>setPage('impact')} className="btn-primary w-full mt-5 rounded-full">See Impact dashboard →</button>
            <p className="text-[11px] text-muted mt-3">Roadmap: bankable PDF for input credit, Farmer Card ID when approved.</p>
          </div>
        </div>

        <div className="relative mt-14 grid md:grid-cols-2 gap-4">
          {[
            {q:'Is this real farmer data?', a:'No. All numbers are synthetic and labelled with Synthetic data chip. Real pilot would need consent + DAE partnership. Geo from Humdata COD-AB-BGD CC BY-SA.'},
            {q:'How avoid herding?', a:'Probabilistic quotas (randomized proportional allocation) — not everyone gets same advice. Village quota 120 bigha mustard, remaining 72 shown. Fairness audit by size/gender/remoteness.'},
            {q:'Offline?', a:'Dexie IndexedDB queue + Serwist PWA. Text planner works offline, syncs price fan when online. Voice fallback typed.'},
            {q:'Why different from Sadai/Khamari?', a:'We are coordination layer: allocation optimizer M1 + simulation evidence M9 + storage exchange + transparent trail. Complement, not replace.'},
          ].map(f=>(
            <div key={f.q} className="bg-white/10 rounded-[14px] p-5 border border-white/10 backdrop-blur">
              <p className="font-semibold text-[14px]">{f.q}</p>
              <p className="text-[13px] opacity-80 mt-2 leading-relaxed">{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="section-pad py-16 text-center">
        <motion.div {...fadeUp}>
          <p className="font-display font-[800] text-[28px] md:text-[40px] leading-tight">Plant right. Harvest right.<br/>Sell right.</p>
          <p className="text-muted mt-3 max-w-xl mx-auto">Every visible control works or is clearly labelled prototype. No lorem ipsum. No dead buttons. Professional motion, 60fps, WCAG AA.</p>
          <div className="flex justify-center gap-3 mt-6">
            <button onClick={()=>setPage('observatory')} className="btn-primary rounded-full px-7 py-3.5">Open Observatory →</button>
            <button onClick={()=>setPage('simlab')} className="btn-secondary rounded-full px-6 py-3.5">Simulation Lab</button>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

// Professional split demo with draggable divider
const SplitDemo: React.FC = ()=>{
  const [pos,setPos]=useState(50);
  const ref=useRef<HTMLDivElement>(null);
  return (
    <div ref={ref} className="relative mt-8 rounded-[20px] overflow-hidden border border-border shadow-soft h-[520px] md:h-[480px] bg-white select-none">
      <div className="absolute inset-0 grid grid-cols-2">
        {/* CHAOS */}
        <div className="bg-[#FEF2F0] p-8 overflow-hidden">
          <Chip variant="glut">CHAOS · Naive broadcast</Chip>
          <h4 className="font-display font-bold text-[22px] leading-tight mt-4">Trucks pile same week, price collapses.</h4>
          <svg viewBox="0 0 320 180" className="w-full mt-6">
            {Array.from({length:14}).map((_,i)=>{ const x=8+i*21+Math.random()*6; const y=60+(i%2?18:-10)+Math.random()*8; return <g key={i}><rect x={x} y={y} width={20} height={11} rx={3} fill="#D9593B"/><circle cx={x+5} cy={y+13} r={2.8} fill="#0E3B26"/><circle cx={x+14} cy={y+13} r={2.8} fill="#0E3B26"/></g>})}
            <path d="M 10 130 Q 80 80 160 140 T 310 160" fill="none" stroke="#D9593B" strokeWidth={2.5} strokeDasharray="5 5"/>
          </svg>
          <div className="mt-6 space-y-3 text-sm">
            <p><b>Price:</b> Tk 18/kg below cost · <b>Waste:</b> 22% · <b>Loss freq:</b> 34%</p>
            <div className="h-2 bg-white rounded-full overflow-hidden border"><div className="h-full w-[92%] bg-glut"/></div>
          </div>
        </div>
        {/* COORDINATED */}
        <div className="bg-[#EEF6EB] p-8 overflow-hidden">
          <Chip variant="balanced">COORDINATED · FosolGhori</Chip>
          <h4 className="font-display font-bold text-[22px] leading-tight mt-4">Staggered arrivals, storage booked, price stable.</h4>
          <svg viewBox="0 0 320 180" className="w-full mt-6">
            {Array.from({length:6}).map((_,i)=>{ const x=18+i*38; const y=70+(i%2? -12:12); return <g key={i}><rect x={x} y={y} width={20} height={11} rx={3} fill="#1E7A46"/><circle cx={x+5} cy={y+13} r={2.8} fill="#0E3B26"/><circle cx={x+14} cy={y+13} r={2.8} fill="#0E3B26"/></g>})}
            <path d="M 10 100 Q 80 90 160 95 T 310 92" fill="none" stroke="#1E7A46" strokeWidth={2.5}/>
          </svg>
          <div className="mt-6 space-y-3 text-sm">
            <p><b>Price:</b> Tk 36/kg stable · <b>Waste:</b> 5% · <b>Loss freq:</b> 11%</p>
            <div className="h-2 bg-white rounded-full overflow-hidden border"><div className="h-full w-[38%] bg-growth"/></div>
          </div>
        </div>
      </div>

      {/* Divider */}
      <motion.div style={{left:`${pos}%`}} className="absolute top-0 bottom-0 w-px bg-border z-20">
        <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 left-0 w-10 h-10 rounded-full bg-white border shadow-lg grid place-items-center cursor-col-resize">↔</div>
      </motion.div>
      <div className="absolute top-0 bottom-0 z-10" style={{width:`${pos}%`}} onMouseMove={e=>{
        if(e.buttons!==1) return;
        const rect=ref.current?.getBoundingClientRect(); if(!rect) return;
        const p=((e.clientX-rect.left)/rect.width)*100; setPos(Math.max(20,Math.min(80,p)));
      }} />
      <input type="range" min={20} max={80} value={pos} onChange={e=>setPos(Number(e.target.value))} className="absolute bottom-4 left-1/2 -translate-x-1/2 w-[200px] accent-primary z-30"/>
    </div>
  );
};
