import { useMemo, useState } from 'react';
import { STORAGE_LIST, CROPS } from '../mocks';
import { Chip, Card, SectionTitle } from '../components/ui';

export const Storage: React.FC = () => {
  const [districtFilter, setDistrictFilter] = useState('all');
  const [cropFilter, setCropFilter] = useState<string>('all');
  const [selectedId, setSelectedId] = useState(STORAGE_LIST[0].id);
  const [days, setDays] = useState(18);
  const [minFree, setMinFree] = useState(0);
  const [showAllSlider, setShowAllSlider] = useState(true);

  const filtered = useMemo(
    () =>
      STORAGE_LIST.filter((s) => {
        if (districtFilter !== 'all' && s.district.toLowerCase() !== districtFilter) return false;
        if (cropFilter !== 'all' && !s.crops.includes(cropFilter as any)) return false;
        const free = s.capacityT - s.usedT;
        if (free < minFree) return false;
        return true;
      }),
    [districtFilter, cropFilter, minFree]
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
        <div className="flex items-center gap-2 bg-white rounded-full border border-black/5 shadow-sm px-2 py-1">
          <span className="text-[11px] font-bold text-muted pl-2">DISTRICT</span>
          {['all', 'munshiganj', 'bogura', 'faridpur', 'rajbari', 'rangpur', 'chattogram'].map((d) => (
            <button key={d} onClick={() => setDistrictFilter(d)} className={`px-3 py-1.5 rounded-full text-xs font-medium capitalize transition-all ${districtFilter === d ? 'bg-[#0E3B26] text-white shadow' : 'text-muted hover:text-ink hover:bg-black/5'}`}>
              {d}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2 bg-white rounded-full border border-black/5 shadow-sm px-2 py-1">
          <span className="text-[11px] font-bold text-muted pl-2">CROP</span>
          {['all', 'onion', 'potato', 'tomato', 'mustard'].map((c) => (
            <button key={c} onClick={() => setCropFilter(c)} className={`px-3 py-1.5 rounded-full text-xs font-medium capitalize transition-all ${cropFilter === c ? 'bg-[#0E3B26] text-white shadow' : 'text-muted hover:text-ink hover:bg-black/5'}`}>{c}</button>
          ))}
        </div>
        {/* Slider appears when select all */}
        {(districtFilter==='all' || cropFilter==='all') && (
          <div className="flex items-center gap-3 bg-gradient-to-r from-[#ECFDF5] to-[#FFFBEB] rounded-full border border-black/5 shadow-sm px-4 py-2">
            <span className="text-[11px] font-bold text-muted">MIN FREE</span>
            <input type="range" min={0} max={2000} step={100} value={minFree} onChange={e=>setMinFree(Number(e.target.value))} className="w-28 accent-[#1E7A46]"/>
            <span className="text-[11px] font-mono font-bold">{minFree}t+</span>
            <span className="text-[10px] text-muted">{filtered.length} facilities match</span>
            <label className="flex items-center gap-1 text-[11px] ml-2"><input type="checkbox" checked={showAllSlider} onChange={e=>setShowAllSlider(e.target.checked)} /> Show slider</label>
          </div>
        )}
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

        {/* Map — original Bangladesh map PNG */}
        <Card className="lg:col-span-2 p-0 overflow-hidden flex flex-col border-black/5 shadow-[0_8px_24px_rgba(14,59,38,0.06)]">
          <div className="p-4 border-b border-black/5 flex justify-between items-center bg-white/80 backdrop-blur">
            <p className="font-display font-bold text-[15px]">Bangladesh — Cold storage network (original map)</p>
            <div className="flex gap-2 text-[11px]"><span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[#0E3B26] border-2 border-white shadow"/>Cold storage</span><span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[#F2A900] border-2 border-white shadow"/>Lot-042</span></div>
          </div>
          <div className="relative bg-[#F6FFFE] h-[520px] overflow-hidden">
            <img src="/bd-map-new.png" alt="Bangladesh detailed upazila map — new" className="absolute inset-0 w-full h-full object-contain p-3 opacity-[0.88]"/>
            <div className="absolute inset-0 bg-gradient-to-t from-[#FFFEF6]/30 via-transparent to-transparent pointer-events-none"/>
            <svg viewBox="0 0 400 560" className="absolute inset-0 w-full h-full">
              {STORAGE_LIST.map((s) => {
                const minLng=87.8,maxLng=92.6,minLat=20.8,maxLat=26.6;
                const x = ((s.lng-minLng)/(maxLng-minLng))*(400-40)+20;
                const y = ((maxLat-s.lat)/(maxLat-minLat))*(560-60)+30;
                const isSel = s.id===selected?.id;
                return (
                  <g key={s.id} onClick={()=>setSelectedId(s.id)} className="cursor-pointer">
                    {isSel && <circle cx={x} cy={y} r={22} fill="#1E7A46" opacity={0.16} className="animate-pulse"/>}
                    <circle cx={x} cy={y} r={isSel?10:7.5} fill={isSel?'#0E3B26':'#1E7A46'} stroke="white" strokeWidth={2.5} style={{filter:'drop-shadow(0 2px 6px rgba(0,0,0,0.20))'}}/>
                    <text x={x+14} y={y+4} fontSize={11} fontWeight={700} fill="#0E3B26" style={{paintOrder:'stroke', stroke:'white', strokeWidth:3}}>{s.district}</text>
                  </g>
                );
              })}
              {/* Faridpur Lot */}
              <g>
                {(() => {
                  const minLng=87.8,maxLng=92.6,minLat=20.8,maxLat=26.6;
                  const sLng=89.83,sLat=23.6;
                  const x = ((sLng-minLng)/(maxLng-minLng))*(400-40)+20;
                  const y = ((maxLat-sLat)/(maxLat-minLat))*(560-60)+30;
                  return <><circle cx={x} cy={y} r={11} fill="#F2A900" stroke="white" strokeWidth={2.5} style={{filter:'drop-shadow(0 2px 6px rgba(0,0,0,0.20))'}}/><text x={x+16} y={y+4} fontSize={11} fontWeight={800} fill="#0E3B26" style={{paintOrder:'stroke', stroke:'white', strokeWidth:3}}>Faridpur Lot-042 (400kg)</text></>
                })()}
              </g>
            </svg>
            <div className="absolute bottom-3 left-3 bg-white/95 backdrop-blur rounded-[10px] px-3 py-2 text-[11px] border border-black/5 shadow-sm">
              <p className="font-mono font-bold">Trucks: TRK-042 pooled → Dhaka 5.5h · 40% cost saved</p>
              <p className="text-muted">Optimization: cluster 3 lots same route saves Tk 3.5/kg · Live capacity overlay on original map</p>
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
