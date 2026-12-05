import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { CROPS, UPAZILA_MOCK } from '../mocks';
import { Chip, Card, SectionTitle } from '../components/ui';

export const Observatory: React.FC = () => {
  const [crop, setCrop] = useState<string>('onion');
  const [week, setWeek] = useState<number>(44);
  const [selectedId, setSelectedId] = useState<string>('faridpur_sadar');

  const filtered = useMemo(() => UPAZILA_MOCK.filter((u) => (crop === 'all' ? true : u.crop === crop)), [crop]);
  const selected = useMemo(() => filtered.find((f) => f.id === selectedId) || filtered[0], [filtered, selectedId]);
  const glutList = useMemo(() => filtered.filter((f) => f.status === 'glut').sort((a, b) => a.predictedPriceChange - b.predictedPriceChange), [filtered]);

  return (
    <div className="section-pad py-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <SectionTitle kicker="Observatory" title="দেখুন কোথায় অতিরিক্ত আবাদ হচ্ছে" subtitle="Upazila point map, crop filter, week slider. All synthetic, clearly labelled. Glut defined as supplyIndex > 1.3 or predicted Δ < -20%." />
        <div className="flex gap-2 flex-wrap">
          <Chip variant="synthetic">Synthetic Data — UPAZILA_MOCK</Chip>
          <Chip variant="simulation">Simulation bands</Chip>
        </div>
      </div>

      <div className="flex flex-wrap gap-3 mt-6">
        <div className="flex items-center gap-2 bg-surface2 rounded-full px-2 py-1 border border-border">
          {[
            { id: 'all', label: 'সব' },
            ...Object.entries(CROPS).map(([k, v]) => ({ id: k, label: `${v.icon} ${v.bn}` })),
          ]
            .slice(0, 7)
            .map((c) => (
              <button key={c.id} onClick={() => setCrop(c.id)} className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${crop === c.id ? 'bg-ink text-white' : 'text-muted hover:text-ink'}`}>
                {c.label}
              </button>
            ))}
        </div>
        <div className="flex items-center gap-3 card px-4 py-2">
          <span className="text-xs font-bold tracking-widest uppercase text-muted">WEEK</span>
          <input type="range" min={1} max={52} value={week} onChange={(e) => setWeek(Number(e.target.value))} className="w-40" />
          <span className="text-sm font-mono font-bold">{week}</span>
          <span className="text-xs text-muted">Harvest window</span>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6 mt-6">
        {/* MAP */}
        <Card className="lg:col-span-2 p-0 overflow-hidden">
          <div className="p-4 flex justify-between items-center border-b border-border">
            <p className="font-display font-semibold">Bangladesh — Upazila points (mock projection)</p>
            <div className="flex gap-2">
              <span className="flex items-center gap-1.5 text-xs"><span className="w-2.5 h-2.5 rounded-full bg-glut inline-block" />Glut</span>
              <span className="flex items-center gap-1.5 text-xs"><span className="w-2.5 h-2.5 rounded-full bg-growth inline-block" />Balanced</span>
              <span className="flex items-center gap-1.5 text-xs"><span className="w-2.5 h-2.5 rounded-full bg-harvest inline-block" />Shortage</span>
            </div>
          </div>
          <div className="relative bg-[#F7F3E6] h-[520px] overflow-hidden">
            {/* fake map grid */}
            <div className="absolute inset-4 border border-border/60 rounded-xl bg-[linear-gradient(to_right,#DDD9C8_1px,transparent_1px),linear-gradient(to_bottom,#DDD9C8_1px,transparent_1px)] bg-[size:32px_32px] opacity-60" />
            <svg viewBox="0 0 400 520" className="absolute inset-0 w-full h-full">
              {/* district outlines mock */}
              <rect x={20} y={20} width={360} height={480} rx={18} fill="none" stroke="#DDD9C8" strokeDasharray="6 6" />
              {filtered.map((u) => {
                // naive projection lat 20-26 => y, lng 88-93 => x
                const x = ((u.lng - 88) / 5) * 360 + 20;
                const y = ((26 - u.lat) / 6) * 480 + 20;
                const isSel = u.id === selected?.id;
                const color = u.status === 'glut' ? '#D9593B' : u.status === 'balanced' ? '#8BC34A' : '#F2A900';
                const size = 6 + u.supplyIndex * 5 + (week % 5);
                return (
                  <g key={u.id} onClick={() => setSelectedId(u.id)} className="cursor-pointer">
                    {isSel && <circle cx={x} cy={y} r={size + 12} fill={color} opacity={0.2} className="animate-pulse" />}
                    <circle cx={x} cy={y} r={size} fill={color} stroke="white" strokeWidth={2} />
                    <text x={x + size + 4} y={y + 3} fontSize={10} fontWeight={600} fill="#10231A">{isSel ? u.name : ''}</text>
                  </g>
                );
              })}
            </svg>
            <div className="absolute bottom-3 left-3 card px-3 py-2 text-xs">
              <p className="font-mono">Crop: {crop} · Week: {week} · Points: {filtered.length}</p>
              <p className="text-muted">Scale: 1 dot = 1 upazila · Size = supplyIndex adjusted</p>
            </div>
          </div>
        </Card>

        {/* DETAILS + GLUT ALERTS */}
        <div className="grid gap-6">
          <Card className="p-5">
            <p className="text-xs font-bold tracking-widest uppercase text-muted">SELECTED UPAZILA</p>
            {selected ? (
              <div className="mt-3">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-display font-bold text-lg leading-tight">{selected.name}</p>
                    <p className="text-xs text-muted">{selected.district} · {selected.division} · {CROPS[selected.crop]?.bn || selected.crop}</p>
                  </div>
                  <Chip variant={selected.status as any}>{selected.status.toUpperCase()}</Chip>
                </div>
                <div className="grid grid-cols-3 gap-3 mt-4">
                  <div className="bg-surface2 rounded-lg p-3">
                    <p className="text-xs text-muted">Acreage</p>
                    <p className="font-bold">{selected.acreage} bigha</p>
                  </div>
                  <div className="bg-surface2 rounded-lg p-3">
                    <p className="text-xs text-muted">Demand</p>
                    <p className="font-bold">{selected.demand}</p>
                  </div>
                  <div className="bg-surface2 rounded-lg p-3">
                    <p className="text-xs text-muted">SupplyIdx</p>
                    <p className="font-bold">{(selected.supplyIndex + (week - 44) * 0.01).toFixed(2)}x</p>
                  </div>
                </div>
                <div className="mt-4 flex items-center gap-3">
                  <div className={`w-12 h-12 rounded-full grid place-items-center font-bold text-white ${selected.predictedPriceChange < -10 ? 'bg-glut' : selected.predictedPriceChange > 10 ? 'bg-harvest' : 'bg-growth'}`}>
                    {selected.predictedPriceChange > 0 ? '+' : ''}{selected.predictedPriceChange}%
                  </div>
                  <div>
                    <p className="text-sm font-semibold">Predicted price change (W+2)</p>
                    <p className="text-xs text-muted">Synthetic ARIMA: based on acreage {'>'} demand gap</p>
                  </div>
                </div>
                <div className="mt-4">
                  <p className="text-xs font-semibold text-muted">Geolocation</p>
                  <p className="text-sm font-mono">{selected.lat.toFixed(2)}N, {selected.lng.toFixed(2)}E</p>
                </div>
              </div>
            ) : (
              <p className="text-sm text-muted mt-3">Select a dot on map.</p>
            )}
          </Card>

          <Card className="p-5">
            <div className="flex justify-between items-center">
              <p className="text-xs font-bold tracking-widest uppercase text-muted">GLUT ALERTS</p>
              <Chip variant="glut">{glutList.length} ALERTS</Chip>
            </div>
            <div className="mt-3 grid gap-2 max-h-[320px] overflow-auto pr-1">
              {glutList.map((g) => (
                <motion.div key={g.id} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} className="flex items-center justify-between bg-glut/[0.06] border border-glut/20 rounded-lg px-3 py-2">
                  <div>
                    <p className="text-sm font-semibold">{g.name} · {CROPS[g.crop]?.icon} {CROPS[g.crop]?.bn}</p>
                    <p className="text-xs text-muted">{g.supplyIndex.toFixed(2)}x supply · {g.acreage} bigha</p>
                  </div>
                  <span className="text-xs font-bold text-glut">{g.predictedPriceChange}%</span>
                </motion.div>
              ))}
              {glutList.length === 0 && <p className="text-sm text-muted">No glut for this filter in W{week} (mock).</p>}
            </div>
            <div className="mt-4 bg-surface2 rounded-lg p-3 text-xs leading-relaxed">
              <p className="font-semibold">How alert is computed (synthetic):</p>
              <p className="text-muted mt-1">If supplyIndex {'>'} 1.30 and (acreage - demand) {'>'} 400 and week within planting peak, flag GLUT with ARIMA Δ. Thresholds visible, no black box.</p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
