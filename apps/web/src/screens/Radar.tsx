import { useMemo, useState } from 'react';
import { PRICE_FAN_ONION } from '../mocks';
import { Chip, Card, SectionTitle } from '../components/ui';

export const Radar: React.FC = () => {
  const [divertPct, setDivertPct] = useState(25);
  const [holdDays, setHoldDays] = useState(18);

  const adjusted = useMemo(() => {
    // mock uplift: divert 10% -> +7% price, hold per 10 days -> +2%
    return PRICE_FAN_ONION.map((pt) => {
      if (!pt.p50) return pt;
      const uplift = 1 + (divertPct / 100) * 0.7 + (holdDays / 100) * 0.2;
      return { ...pt, p10: pt.p10 * uplift, p50: pt.p50 * uplift, p90: pt.p90 * uplift } as typeof pt;
    });
  }, [divertPct, holdDays]);

  const width = 780;
  const height = 320;
  const maxPrice = 65;
  // build fan area path: lower then upper reversed
  const xScale = (i: number) => (i / (adjusted.length - 1)) * width;
  const yScale = (price: number) => height - (price / maxPrice) * height;

  const fanArea = useMemo(() => {
    const low = adjusted.map((d, i) => `${i === 0 ? 'M' : 'L'} ${xScale(i)} ${yScale(d.p10)}`).join(' ');
    const high = [...adjusted].reverse().map((d, i) => `L ${xScale(adjusted.length - 1 - i)} ${yScale(d.p90)}`).join(' ');
    return `${low} ${high} Z`;
  }, [adjusted]);

  const midLine = useMemo(() => adjusted.map((d, i) => `${i === 0 ? 'M' : 'L'} ${xScale(i)} ${yScale(d.p50)}`).join(' '), [adjusted]);

  return (
    <div className="section-pad py-8">
      <div className="flex flex-wrap justify-between gap-4 items-start">
        <SectionTitle kicker="Price Radar" title="দামের পূর্বাভাস — সামনে কী হতে পারে?" subtitle="Fan chart with P10/P50/P90 bands, actuals for past weeks. What-if slider simulates diverting portion to storage or alternative crop pull. All synthetic, disclosure shown." />
        <div className="flex gap-2">
          <div className="bg-[#EFF6FF] border border-[#BFDBFE] rounded-[10px] px-3 py-1.5 text-[11px] font-semibold text-[#1D4ED8] shadow-sm flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse"/>PRICE_FAN_ONION · synthetic</div>
          <div className="bg-[#F5F3FF] border border-[#DDD6FE] rounded-full px-3 py-1.5 text-[11px] font-semibold text-[#5B5BF0] shadow-[0_2px_10px_rgba(91,91,240,0.12)]">Simulation fan · P10-P90</div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6 mt-6">
        <Card className="lg:col-span-2 p-5">
          <div className="flex flex-wrap justify-between items-center gap-3">
            <p className="font-display font-semibold">Onion — Price fan Tk/kg · Week vs Price</p>
            <div className="flex gap-2 text-xs">
              <span className="flex items-center gap-1"><span className="w-4 h-2 bg-sky/30 border border-sky/40 inline-block" />P10-P90</span>
              <span className="flex items-center gap-1"><span className="w-4 h-0.5 bg-primary inline-block" />P50</span>
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-ink inline-block" />Actual</span>
            </div>
          </div>

          <div className="mt-4">
            <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-[340px]">
              {/* grid */}
              {[0, 1, 2, 3, 4, 5].map((i) => {
                const y = (i / 5) * height;
                const price = maxPrice - (i / 5) * maxPrice;
                return (
                  <g key={i}>
                    <line x1={0} y1={y} x2={width} y2={y} stroke="#DDD9C8" strokeDasharray="4 4" />
                    <text x={0} y={y - 4} fontSize={10} fill="#5A6B61">{price}</text>
                  </g>
                );
              })}
              {/* fan area */}
              <path d={fanArea} fill="#2F80ED" fillOpacity={0.12} stroke="#2F80ED" strokeOpacity={0.3} />
              {/* mid line */}
              <path d={midLine} fill="none" stroke="#1E7A46" strokeWidth={2.5} />
              {/* historic actual dots */}
              {adjusted.map((d, i) => {
                if (d.actual == null) return null;
                return <circle key={i} cx={xScale(i)} cy={yScale(d.actual)} r={4} fill="#10231A" stroke="white" strokeWidth={2} />;
              })}
              {/* vertical W0 */}
              <line x1={xScale(2)} y1={0} x2={xScale(2)} y2={height} stroke="#0E3B26" strokeDasharray="6 6" opacity={0.6} />
              <text x={xScale(2) + 4} y={14} fontSize={11} fontWeight={700} fill="#0E3B26">NOW W0</text>
            </svg>
            <div className="flex gap-6 mt-2 text-xs font-mono overflow-x-auto">
              {adjusted.map((d) => (
                <span key={d.week} className={d.week === 'W0' ? 'font-bold text-ink' : 'text-muted'}>{d.week}</span>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-3 mt-5 text-xs">
            <div className="bg-surface2 rounded-lg p-3">
              <p className="font-semibold">How to read</p>
              <p className="text-muted mt-1 leading-relaxed">P50 median, P10 bad case -10%, P90 good case +? Actual dots show last weeks for calibration. No point estimate — always band.</p>
            </div>
            <div className="bg-sky/10 border border-sky/20 rounded-lg p-3">
              <p className="font-semibold text-sky">What changes now?</p>
              <p className="text-muted mt-1">Divert {divertPct}% → P50 uplift Tk {(adjusted[3]?.p50 || 0 - (PRICE_FAN_ONION[3]?.p50 || 0)).toFixed(1)} to Tk {(adjusted[3]?.p50).toFixed(1)} at W+1</p>
            </div>
            <div className="bg-surface2 rounded-lg p-3">
              <p className="font-semibold">Backend</p>
              <p className="font-mono mt-1">/api/forecast {'{'}crop, week, diversion{'}'} → fan</p>
              <p className="text-muted">ARIMA placeholder. Replace with weather + acreage.</p>
            </div>
          </div>
        </Card>

        <div className="grid gap-6">
          <Card className="p-5">
            <p className="text-xs font-bold tracking-widest uppercase text-muted">WHAT-IF SLIDER</p>
            <div className="mt-4">
              <div className="flex justify-between text-sm">
                <span className="font-semibold">Divert to storage / other crop</span>
                <span className="font-mono font-bold">{divertPct}%</span>
              </div>
              <input type="range" min={0} max={60} step={5} value={divertPct} onChange={(e) => setDivertPct(Number(e.target.value))} className="w-full mt-2" />
              <p className="text-xs text-muted mt-1">If {divertPct}% of Faridpur onion goes to cold storage instead of spot sell, market supply down → price up.</p>
            </div>
            <div className="mt-5">
              <div className="flex justify-between text-sm">
                <span className="font-semibold">Hold days in storage</span>
                <span className="font-mono font-bold">{holdDays} days</span>
              </div>
              <input type="range" min={0} max={45} step={3} value={holdDays} onChange={(e) => setHoldDays(Number(e.target.value))} className="w-full mt-2" />
              <p className="text-xs text-muted mt-1">Longer hold smooths but costs Tk 12/t/day. Break-even at ~22 days in mock.</p>
            </div>

            <div className="mt-6 bg-primaryDeep text-white rounded-xl p-4">
              <p className="text-xs tracking-widest uppercase opacity-70">RESULTING BAND AT W+2</p>
              <p className="font-display font-bold text-xl mt-2">Tk {adjusted[4]?.p10.toFixed(0)} — Tk {adjusted[4]?.p90.toFixed(0)} <span className="text-sm font-normal opacity-80">(median Tk {adjusted[4]?.p50.toFixed(0)})</span></p>
              <p className="text-xs mt-2 opacity-80 leading-relaxed">Original was Tk {PRICE_FAN_ONION[4].p10}-{PRICE_FAN_ONION[4].p90} median Tk {PRICE_FAN_ONION[4].p50}. By holding {divertPct}% you shift +{((divertPct * 0.7 + holdDays * 0.2)).toFixed(1)}% (synthetic formula clearly shown).</p>
              <button onClick={()=>{ alert(`🔒 Storage slot locked (mock) — ${divertPct}% diverted, ${holdDays} days hold, resulting band Tk ${adjusted[4]?.p10.toFixed(0)}–${adjusted[4]?.p90.toFixed(0)} median Tk ${adjusted[4]?.p50.toFixed(0)}. Booking moves to Storage Map. Synthetic, no real payment.`); window.scrollTo({top:0, behavior:'smooth'}); const ev = new CustomEvent('fosol-navigate', {detail:'storage'}); window.dispatchEvent(ev); }} className="btn-primary w-full mt-4 bg-white text-ink hover:bg-surface2 rounded-full py-3 font-bold shadow-[0_4px_12px_rgba(255,255,255,0.15)] hover:shadow-[0_6px_16px_rgba(255,255,255,0.20)] transition-all">Lock this storage slot →</button>
            </div>
          </Card>

          <Card className="p-5">
            <p className="text-xs font-bold tracking-widest uppercase text-muted">VOICE QUERY (MOCK)</p>
            <div className="mt-3 bg-surface2 rounded-lg p-3 text-sm">
              <p className="font-semibold">“পেঁয়াজ ২ সপ্তাহ পর কত?”</p>
              <p className="text-muted mt-1 text-xs leading-relaxed">Answer (synthetic TTS): পেঁয়াজের দাম এখন ৩৯ টাকা, ২ সপ্তাহ পর ২৪ থেকে ৪১ টাকা হতে পারে, মাঝামাঝি ৩২ টাকা। যদি ২৫% হিমাগারে রাখেন, তাহলে ৩৬ টাকা পাবার সম্ভাবনা।</p>
              <Chip variant="ai" >AI answer — band not point</Chip>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
