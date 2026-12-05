import { useMemo, useState } from 'react';
import { LOT_CRATES, PRICE_TRAIL } from '../mocks';
import { Chip, Card, SectionTitle } from '../components/ui';
import { motion } from 'framer-motion';

type Crate = typeof LOT_CRATES[number];

export const Lots: React.FC = () => {
  const [lot, setLot] = useState<Crate[]>([LOT_CRATES[0], LOT_CRATES[1]]);
  const [available, setAvailable] = useState<Crate[]>(LOT_CRATES.slice(2));

  const totalKg = lot.reduce((s, c) => s + c.kg, 0);
  const gradeA = lot.filter((c) => c.grade === 'A').length;

  const buyers = useMemo(
    () => [
      { name: 'Mizanur Aratdar', type: 'Wholesale · Shyambazar', needKg: 400, gradeMin: 'B' as const, price: 38, fit: totalKg >= 150 && gradeA >= 1 ? 92 : 54 },
      { name: 'City Bazar Retail Pool', type: 'Retail pool · Bogura', needKg: 250, gradeMin: 'A' as const, price: 36, fit: gradeA >= 2 ? 88 : 41 },
      { name: 'Export House - Onion', type: 'Export · Chattogram', needKg: 800, gradeMin: 'A' as const, price: 42, fit: totalKg >= 500 ? 76 : 28 },
    ],
    [totalKg, gradeA]
  );

  const addToLot = (c: Crate) => {
    setLot((l) => [...l, c]);
    setAvailable((a) => a.filter((x) => x.id !== c.id));
  };
  const removeFromLot = (c: Crate) => {
    setAvailable((a) => [...a, c]);
    setLot((l) => l.filter((x) => x.id !== c.id));
  };

  return (
    <div className="section-pad py-8">
      <div className="flex flex-wrap justify-between gap-4 items-start">
        <SectionTitle kicker="Lots & Match" title="ক্রেট থেকে লট, লট থেকে ম্যাচ — স্বচ্ছ হিসাব" subtitle="Build pooled lots from smallholder crates, match to buyers, see price trail. Cost pooling cuts transport 40%. All synthetic." />
        <div className="flex gap-2">
          <div className="bg-white border border-black/5 rounded-[10px] px-3 py-1.5 text-[11px] font-semibold shadow-sm flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-sky-500"/>LOT_CRATES · 5 crates</div>
          <div className="bg-[#F5F3FF] border border-violet-200 rounded-full px-3 py-1.5 text-[11px] font-semibold text-violet-700 shadow-sm">Match engine · 92% fit</div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6 mt-6">
        {/* Crates */}
        <Card className="p-5">
          <p className="text-xs font-bold tracking-widest uppercase text-muted">AVAILABLE CRATES</p>
          <p className="text-xs text-muted mt-1">Tap to add to lot. Drag & drop mock via click.</p>
          <div className="grid gap-3 mt-4">
            {available.map((c) => (
              <motion.button key={c.id} whileTap={{ scale: 0.98 }} onClick={() => addToLot(c)} className="text-left bg-surface2 border border-border rounded-xl p-3 hover:border-primary/40 transition-colors">
                <div className="flex justify-between items-start">
                  <p className="font-semibold text-sm">{c.farmer} · {c.kg}kg</p>
                  <Chip variant={c.grade === 'A' ? 'balanced' : 'default'}>Grade {c.grade}</Chip>
                </div>
                <p className="text-xs text-muted mt-1">🧅 {c.crop} · ID {c.id} · synthetic</p>
              </motion.button>
            ))}
            {available.length === 0 && <p className="text-sm text-muted">All crates in lot. Reset to simulate more.</p>}
          </div>
          <button onClick={() => { setAvailable(LOT_CRATES.slice(2)); setLot([LOT_CRATES[0], LOT_CRATES[1]]); }} className="btn-secondary w-full mt-4 py-2 text-sm">Reset crates</button>
        </Card>

        {/* Lot Builder */}
        <Card className="p-5 border-primary/30">
          <div className="flex justify-between items-center">
            <p className="text-xs font-bold tracking-widest uppercase text-muted">LOT BUILDER · LOT-042</p>
            <Chip variant="balanced">{totalKg} kg · {lot.length} crates</Chip>
          </div>
          <div className="mt-4 min-h-[180px] rounded-xl border-2 border-dashed border-border bg-surface2/60 p-3 grid gap-2">
            {lot.map((c) => (
              <div key={c.id} className="bg-surface border border-border rounded-lg px-3 py-2 flex justify-between items-center">
                <span className="text-sm font-medium">{c.farmer} — {c.kg}kg Grade {c.grade}</span>
                <button onClick={() => removeFromLot(c)} className="text-xs text-muted hover:text-glut">✕ Remove</button>
              </div>
            ))}
            {lot.length === 0 && <p className="text-sm text-muted m-auto">Lot empty — add crates from left</p>}
          </div>
          <div className="grid grid-cols-3 gap-2 mt-4 text-xs">
            <div className="bg-surface2 rounded-lg p-2.5"><p className="text-muted">Total</p><p className="font-bold">{totalKg} kg</p></div>
            <div className="bg-surface2 rounded-lg p-2.5"><p className="text-muted">Avg grade</p><p className="font-bold">{gradeA}/{lot.length} A</p></div>
            <div className="bg-surface2 rounded-lg p-2.5"><p className="text-muted">Pooled savings</p><p className="font-bold text-growth">Tk 1,260</p></div>
          </div>

          <div className="mt-5">
            <p className="text-xs font-bold tracking-widest uppercase text-muted">MATCHED BUYERS (engine)</p>
            <div className="grid gap-3 mt-3">
              {buyers.map((b) => (
                <div key={b.name} className="flex justify-between items-center border border-border rounded-xl p-3 bg-surface">
                  <div>
                    <p className="text-sm font-semibold">{b.name}</p>
                    <p className="text-xs text-muted">{b.type} · need {b.needKg}kg · bid Tk {b.price}/kg</p>
                    <div className="h-1.5 w-24 bg-surface2 rounded-full mt-2 overflow-hidden"><div className={`h-full ${b.fit > 70 ? 'bg-growth' : 'bg-harvest'}`} style={{ width: `${b.fit}%` }} /></div>
                  </div>
                  <div className="text-right">
                    <p className="font-mono font-bold text-sm">{b.fit}% fit</p>
                    <button className={`mt-1 px-3 py-1.5 rounded-full text-xs font-bold ${b.fit > 70 ? 'bg-primary text-white' : 'bg-surface2 text-muted'}`}>{b.fit > 70 ? 'Match ✓' : 'Low fit'}</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>

        {/* Price Trail — attractive ladder with animation */}
        <Card className="p-5 overflow-hidden border-black/5 shadow-[0_8px_24px_rgba(14,59,38,0.06)]">
          <div className="flex items-center justify-between">
            <p className="text-[11px] font-bold tracking-[0.16em] uppercase text-muted">PRICE TRAIL — WHO GETS WHAT?</p>
            <span className="text-[10px] px-2 py-1 rounded-full bg-growth/10 border border-growth/20 text-growth font-bold">Transparent • Audited</span>
          </div>
          <p className="text-[11px] text-muted mt-1.5">Farmer → Co-op → Transport (pooled) → Storage → Aratdar → Retail · Margin reconciliation</p>

          <div className="relative mt-7">
            {/* Gradient ladder line */}
            <div className="absolute left-[18px] top-2 bottom-8 w-[3px] rounded-full bg-gradient-to-b from-[#1E7A46] via-[#F2A900] to-[#D9593B] opacity-60"/>
            <motion.div className="absolute left-[18px] top-2 w-[3px] bg-gradient-to-b from-primary to-harvest rounded-full origin-top" initial={{height:0}} whileInView={{height:"85%"}} viewport={{once:true}} transition={{duration:1.8, ease:[0.22,1,0.36,1]}}/>

            <div className="pl-12 space-y-5">
              {PRICE_TRAIL.map((stage, idx) => {
                const icons = ["🌾","🤝","🚚","❄️","🏪","🛒"];
                const isLast = idx === PRICE_TRAIL.length -1;
                return (
                  <motion.div key={stage.stage} initial={{opacity:0,x:12}} whileInView={{opacity:1,x:0}} viewport={{once:true}} transition={{delay:idx*0.12, duration:0.5, ease:[0.22,1,0.36,1]}} className="relative group">
                    {/* Dot with pulse */}
                    <span className={`absolute -left-[41px] top-1.5 w-[22px] h-[22px] rounded-full bg-white border-[3px] shadow-[0_2px_8px_rgba(0,0,0,0.10)] grid place-items-center ${isLast?'border-harvest':'border-primary'} group-hover:scale-110 transition-transform`}>
                      <span className={`w-2 h-2 rounded-full ${isLast?'bg-harvest':'bg-primary'} ${idx===2?'animate-ping absolute':''}`}/>
                      {idx===2 && <span className="w-2 h-2 rounded-full bg-primary relative"/>}
                    </span>
                    {/* Animated truck between */}
                    {idx===2 && <motion.span initial={{x:-12, opacity:0}} whileInView={{x:0, opacity:1}} transition={{delay:0.8}} className="absolute -left-2 -top-6 text-[12px]">🚚 pooled</motion.span>}

                    <div className={`rounded-[12px] border p-3 transition-all duration-300 ${isLast?'bg-gradient-to-br from-amber-50 to-orange-50 border-amber-200 shadow-sm':'bg-white border-black/5 shadow-[0_2px_10px_rgba(0,0,0,0.04)] group-hover:shadow-[0_8px_20px_rgba(0,0,0,0.06)] group-hover:border-black/10'}`}>
                      <div className="flex justify-between gap-3 items-start">
                        <div className="flex gap-2.5">
                          <span className="w-8 h-8 rounded-[10px] bg-[#F6F4EC] border border-black/5 grid place-items-center text-[16px]">{icons[idx]||'•'}</span>
                          <div>
                            <p className="text-[13px] font-bold leading-tight flex items-center gap-1.5">{stage.stage} <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-black/5">{idx+1}/6</span></p>
                            <p className="text-[11px] text-muted mt-0.5">{stage.actor} · {stage.location}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-mono font-bold text-[13px]">Tk {stage.pricePerKg}</p>
                          <p className={`text-[10px] px-1.5 py-0.5 rounded-full mt-1 font-semibold ${stage.margin>8?'bg-glut/10 text-glut border border-glut/20':'bg-growth/10 text-growth border border-growth/20'}`}>+{stage.margin} margin</p>
                        </div>
                      </div>
                      {!isLast && (
                        <div className="mt-2.5 flex items-center gap-2 text-[10px] text-muted">
                          <motion.span className="h-px bg-gradient-to-r from-black/10 to-transparent flex-1" initial={{scaleX:0}} whileInView={{scaleX:1}} transition={{delay:idx*0.12+0.3}} style={{originX:0}}/>
                          <span className="px-2 py-0.5 rounded-full bg-[#F6F4EC] border text-[10px]">pooled cost split {lot.length} ways</span>
                        </div>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          <div className="mt-7 bg-gradient-to-br from-amber-50 to-yellow-50 border border-amber-200/60 rounded-[12px] p-3.5 text-[11px] leading-relaxed shadow-sm">
            <p className="font-bold flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-growth animate-pulse"/>Farmer keeps 48% of final (vs 32% naive) — transparent</p>
            <p className="text-muted mt-1.5">Without pooling transport Tk 6/kg single. Pooled TRK-042: Tk 3.5/kg. Without coordination farm Tk 18/kg, now Tk 28/kg floor because divert + storage holds price. Margin reconciles: sum = retail - farm = Tk 30.</p>
          </div>
          <button onClick={()=>alert(`Invoice LOT-042 generated — ${totalKg}kg, Tk ${PRICE_TRAIL[PRICE_TRAIL.length-1].pricePerKg}/kg final. Mock, synthetic.`)} className="btn-primary w-full mt-4 rounded-full py-3 font-bold shadow-[0_6px_16px_rgba(30,122,70,0.22)]">Generate invoice (mock) →</button>
        </Card>
      </div>
    </div>
  );
};
