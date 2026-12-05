import { useMemo, useState } from 'react';
import { STORAGE_LIST, CROPS } from '../mocks';
import { Chip, Card, SectionTitle } from '../components/ui';

export const Storage: React.FC = () => {
  const [districtFilter, setDistrictFilter] = useState('all');
  const [cropFilter, setCropFilter] = useState<string>('all');
  const [selectedId, setSelectedId] = useState(STORAGE_LIST[0].id);
  const [days, setDays] = useState(18);

  const filtered = useMemo(
    () =>
      STORAGE_LIST.filter((s) => {
        if (districtFilter !== 'all' && s.district.toLowerCase() !== districtFilter) return false;
        if (cropFilter !== 'all' && !s.crops.includes(cropFilter as any)) return false;
        return true;
      }),
    [districtFilter, cropFilter]
  );

  const selected = filtered.find((f) => f.id === selectedId) || filtered[0];

  return (
    <div className="section-pad py-8">
      <div className="flex flex-wrap justify-between gap-4 items-start">
        <SectionTitle kicker="Storage Map" title="কাছের হিমাগার — খালি জায়গা, ভাড়া, বুকিং" subtitle="Find nearest cold storage with live capacity bar, per ton per day rate, supported crops. Mock facilities based on real district pattern. All synthetic." />
        <div className="flex gap-2">
          <div className="bg-[#FFFBEB] border border-amber-200 rounded-[12px_0_12px_0] px-3 py-1.5 text-[11px] font-semibold shadow-sm">STORAGE_LIST · 4 facilities</div>
          <div className="bg-white border border-black/5 rounded-full px-3 py-1.5 text-[11px] font-semibold shadow-sm flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-growth animate-pulse"/>Live capacity</div>
        </div>
      </div>

      <div className="flex flex-wrap gap-3 mt-6 items-center">
        <div className="flex items-center gap-2 bg-surface2 rounded-full border border-border px-2 py-1">
          <span className="text-xs font-bold text-muted pl-2">DISTRICT</span>
          {['all', 'munshiganj', 'bogura', 'faridpur', 'rajbari'].map((d) => (
            <button key={d} onClick={() => setDistrictFilter(d)} className={`px-3 py-1.5 rounded-full text-xs font-medium capitalize ${districtFilter === d ? 'bg-ink text-white' : 'text-muted hover:text-ink'}`}>
              {d}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2 bg-surface2 rounded-full border border-border px-2 py-1">
          <span className="text-xs font-bold text-muted pl-2">CROP</span>
          {['all', 'onion', 'potato', 'tomato'].map((c) => (
            <button key={c} onClick={() => setCropFilter(c)} className={`px-3 py-1.5 rounded-full text-xs font-medium ${cropFilter === c ? 'bg-ink text-white' : 'text-muted hover:text-ink'}`}>{c}</button>
          ))}
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6 mt-6">
        {/* List */}
        <div className="grid gap-4">
          {filtered.map((s) => {
            const pct = (s.usedT / s.capacityT) * 100;
            const free = s.capacityT - s.usedT;
            const isSel = s.id === selected?.id;
            return (
              <Card key={s.id} className={`p-4 cursor-pointer transition-all ${isSel ? 'ring-2 ring-primary/30 border-primary/30' : ''}`} >
                <button onClick={() => setSelectedId(s.id)} className="text-left w-full">
                  <div className="flex justify-between gap-2">
                    <p className="font-display font-semibold leading-tight">{s.name}</p>
                    <Chip variant={pct > 85 ? 'glut' : pct < 60 ? 'balanced' : 'shortage'}>{pct > 85 ? 'Almost full' : pct < 60 ? 'Space' : 'Limited'}</Chip>
                  </div>
                  <p className="text-xs text-muted mt-1">{s.district} · {s.lat.toFixed(2)}N, {s.lng.toFixed(2)}E</p>
                  <div className="mt-3">
                    <div className="flex justify-between text-xs text-muted"><span>Used {s.usedT}t</span><span>Cap {s.capacityT}t · Free {free}t</span></div>
                    <div className="h-2 bg-surface2 rounded-full mt-1 overflow-hidden"><div className={`h-full ${pct > 85 ? 'bg-glut' : 'bg-primary'}`} style={{ width: `${pct}%` }} /></div>
                  </div>
                  <div className="flex gap-1.5 mt-3 flex-wrap">
                    {s.crops.map((c) => (
                      <span key={c} className="text-[11px] px-2 py-0.5 rounded-full bg-surface2 border border-border">{CROPS[c as any]?.icon} {CROPS[c as any]?.bn}</span>
                    ))}
                  </div>
                  <div className="mt-3 flex justify-between items-center">
                    <span className="font-mono text-xs font-bold">Tk {s.ratePerTonDay}/t/day</span>
                    <span className="text-xs text-muted">{s.district === 'Faridpur' ? '0.8km from you' : '12-40km'}</span>
                  </div>
                </button>
              </Card>
            );
          })}
          {filtered.length === 0 && <Card className="p-6 text-sm text-muted">No storage matches filter. Reset.</Card>}
        </div>

        {/* Map */}
        <Card className="lg:col-span-2 p-0 overflow-hidden flex flex-col">
          <div className="p-4 border-b border-border flex justify-between items-center">
            <p className="font-display font-semibold">Munshiganj–Bogura corridor (mock map)</p>
            <div className="flex gap-2 text-xs"><span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-primary inline-block" />Cold storage</span><span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-harvest inline-block" />Your lot</span></div>
          </div>
          <div className="relative bg-[#E6F0E9] h-[380px]">
            <svg viewBox="0 0 400 300" className="w-full h-full absolute inset-0">
              <path d="M20 40 Q200 20 380 40 T380 260 Q200 280 20 260 Z" fill="none" stroke="#DDD9C8" strokeDasharray="6 6" />
              {STORAGE_LIST.map((s) => {
                const x = ((s.lng - 88.5) / 5) * 360 + 20;
                const y = ((26 - s.lat) / 6) * 240 + 30;
                const isSel = s.id === selected?.id;
                return (
                  <g key={s.id} onClick={() => setSelectedId(s.id)} className="cursor-pointer">
                    {isSel && <circle cx={x} cy={y} r={18} fill="#1E7A46" opacity={0.18} />}
                    <circle cx={x} cy={y} r={isSel ? 9 : 7} fill={isSel ? '#0E3B26' : '#1E7A46'} stroke="white" strokeWidth={2} />
                    <text x={x + 12} y={y + 3} fontSize={11} fontWeight={600}>{s.district}</text>
                  </g>
                );
              })}
              {/* farmer lot */}
              <g><circle cx={120} cy={210} r={10} fill="#F2A900" stroke="white" strokeWidth={2} /><text x={134} y={213} fontSize={11} fontWeight={700}>Faridpur Lot-042 (400kg)</text></g>
            </svg>
            <div className="absolute bottom-3 left-3 card px-3 py-2 text-xs">
              <p className="font-mono">Trucks: TRK-042 pooled → Dhaka 5.5h</p>
              <p className="text-muted">Optimization: cluster 3 lots same route saves Tk 3.5/kg</p>
            </div>
          </div>

          {/* Selected Detail + Booking */}
          {selected && (
            <div className="p-5 grid md:grid-cols-2 gap-6 border-t border-border">
              <div>
                <p className="text-xs font-bold tracking-widest uppercase text-muted">SELECTED: {selected.name}</p>
                <p className="font-display font-bold text-lg mt-2">{selected.district} · Free {(selected.capacityT - selected.usedT).toString()}t</p>
                <div className="grid grid-cols-2 gap-3 mt-4">
                  <div className="bg-surface2 rounded-lg p-3"><p className="text-xs text-muted">Rate</p><p className="font-bold font-mono">Tk {selected.ratePerTonDay}/t/day</p></div>
                  <div className="bg-surface2 rounded-lg p-3"><p className="text-xs text-muted">Suitable crops</p><p className="font-semibold text-sm">{selected.crops.map((c) => CROPS[c as any]?.bn).join(', ')}</p></div>
                </div>
                <div className="mt-4 text-xs leading-relaxed">
                  <p className="font-semibold">Facilities (mock)</p>
                  <p className="text-muted mt-1">• Ammonia cooling, 0-4°C · 24h power backup · Crate rental Tk 2/day · Quality check gate · Insurance 0.8% value</p>
                </div>
              </div>

              <div className="bg-surface2 rounded-xl border border-border p-4">
                <p className="text-xs font-bold tracking-widest uppercase text-muted">BOOKING — LOT-042</p>
                <div className="mt-3 grid gap-3">
                  <div className="flex justify-between text-sm"><span>Weight to store</span><span className="font-mono font-bold">0.4 t (400kg)</span></div>
                  <div>
                    <div className="flex justify-between text-sm"><span>Hold days</span><span className="font-mono font-bold">{days} days</span></div>
                    <input type="range" min={3} max={60} value={days} onChange={(e) => setDays(Number(e.target.value))} className="w-full mt-1" />
                  </div>
                  <div className="flex justify-between text-sm pt-2 border-t border-border"><span>Storage cost</span><span className="font-mono font-bold">Tk {(0.4 * selected.ratePerTonDay * days).toFixed(0)}</span></div>
                  <div className="flex justify-between text-sm"><span>Expected uplift (from Radar)</span><span className="font-mono font-bold text-growth">+Tk {(0.4 * 1000 * 4 * (days / 18)).toFixed(0)}</span></div>
                  <div className="flex justify-between text-sm font-bold pt-2 border-t border-border"><span>Net gain mock</span><span className="text-primary">Tk {(0.4 * 1000 * 4 * (days / 18) - 0.4 * selected.ratePerTonDay * days).toFixed(0)}</span></div>
                </div>
                <button onClick={()=>alert('Booking confirmed (mock) — SMS receipt QR sent. Synthetic, no real money moved.')} className="btn-primary w-full mt-4">Confirm booking (mock SM→)</button>
                <p className="text-[11px] text-muted mt-2 leading-relaxed">Booking generates SMS receipt with lot QR. Cancel before 24h free. Synthetic payment — no real money moved. Clearly labelled.</p>
              </div>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
};
