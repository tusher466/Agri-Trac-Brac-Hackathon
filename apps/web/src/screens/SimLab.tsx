import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { SIM_SERIES } from '../mocks';
import { Chip, Card, SectionTitle } from '../components/ui';

export const SimLab: React.FC = () => {
  const [tick, setTick] = useState(12);
  const [playing, setPlaying] = useState(false);
  const ref = useRef<number | null>(null);

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => setTick((t) => (t + 1) % SIM_SERIES.length), 700);
    ref.current = id;
    return () => window.clearInterval(id);
  }, [playing]);

  const current = SIM_SERIES[tick];
  const naiveLast = SIM_SERIES[SIM_SERIES.length - 1];
  const width = 800;
  const height = 260;
  const priceMax = 60;
  const wasteMax = 30;

  const pathFor = (key: 'naivePrice' | 'coordinatedPrice', maxVal: number) => {
    const pts = SIM_SERIES.map((d, i) => {
      const x = (i / (SIM_SERIES.length - 1)) * width;
      const y = height - (Number(d[key]) / maxVal) * height;
      return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
    }).join(' ');
    return pts;
  };

  const wastePath = (key: 'naiveWaste' | 'coordWaste') => {
    return SIM_SERIES.map((d, i) => {
      const x = (i / (SIM_SERIES.length - 1)) * width;
      const y = height - (Number(d[key]) / wasteMax) * height;
      return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
    }).join(' ');
  };

  return (
    <div className="section-pad py-8">
      <div className="flex flex-wrap justify-between gap-4 items-start">
        <SectionTitle kicker="Simulation Lab" title="Naive vs coordinated — tick through a season" subtitle="Agent-based mock: 12,450 farmer agents decide crop based on last year price (naive) vs quota+forecast (coordinated). See price crash and waste collapsing. All synthetic." />
        <div className="flex gap-2">
          <Chip variant="simulation">SIM_SERIES · 20 weeks</Chip>
          <Chip variant="synthetic">Synthetic agents 12.4k</Chip>
        </div>
      </div>

      <div className="flex flex-wrap gap-3 mt-6 items-center">
        <Card className="px-4 py-3 flex items-center gap-3">
          <button onClick={() => setPlaying(!playing)} className={`w-10 h-10 rounded-full grid place-items-center font-bold text-white ${playing ? 'bg-glut' : 'bg-primary'}`}>{playing ? '❚❚' : '▶'}</button>
          <div>
            <p className="text-xs font-bold tracking-widest uppercase text-muted">TICK</p>
            <p className="font-mono font-bold">Week {current.week} / {SIM_SERIES.length - 1}</p>
          </div>
          <input type="range" min={0} max={SIM_SERIES.length - 1} value={tick} onChange={(e) => setTick(Number(e.target.value))} className="w-44" />
        </Card>
        <Card className="px-4 py-3 flex gap-5">
          <div><p className="text-xs text-muted">Naive price</p><p className="font-display font-bold text-lg text-glut">Tk {current.naivePrice.toFixed(1)}</p></div>
          <div><p className="text-xs text-muted">Coordinated price</p><p className="font-display font-bold text-lg text-primary">Tk {current.coordinatedPrice.toFixed(1)}</p></div>
          <div><p className="text-xs text-muted">Naive waste</p><p className="font-display font-bold text-lg">{current.naiveWaste.toFixed(1)}%</p></div>
          <div><p className="text-xs text-muted">Coord waste</p><p className="font-display font-bold text-lg text-growth">{current.coordWaste.toFixed(1)}%</p></div>
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-6 mt-6">
        <Card className="p-5">
          <div className="flex justify-between items-center">
            <p className="font-display font-semibold">Price — naive crash vs coordinated stability</p>
            <div className="flex gap-2 text-xs"><span className="flex items-center gap-1"><span className="w-3 h-0.5 bg-glut inline-block" />Naive</span><span className="flex items-center gap-1"><span className="w-3 h-0.5 bg-primary inline-block" />Coordinated</span></div>
          </div>
          <div className="mt-4 overflow-x-auto">
            <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-[260px]">
              <g>
                {[0, 1, 2, 3, 4, 5].map((i) => {const y = (i / 5) * height; return <line key={i} x1={0} y1={y} x2={width} y2={y} stroke="#DDD9C8" strokeDasharray="4 4" />})}
              </g>
              <path d={pathFor('naivePrice', priceMax)} fill="none" stroke="#D9593B" strokeWidth={2.5} />
              <path d={pathFor('coordinatedPrice', priceMax)} fill="none" stroke="#1E7A46" strokeWidth={2.5} />
              {/* tick marker */}
              <line x1={(tick / (SIM_SERIES.length - 1)) * width} y1={0} x2={(tick / (SIM_SERIES.length - 1)) * width} y2={height} stroke="#0E3B26" strokeWidth={1} strokeDasharray="6 6" opacity={0.5} />
              <circle cx={(tick / (SIM_SERIES.length - 1)) * width} cy={height - (current.naivePrice / priceMax) * height} r={5} fill="#D9593B" stroke="white" strokeWidth={2} />
              <circle cx={(tick / (SIM_SERIES.length - 1)) * width} cy={height - (current.coordinatedPrice / priceMax) * height} r={5} fill="#1E7A46" stroke="white" strokeWidth={2} />
            </svg>
          </div>
          <div className="grid grid-cols-3 gap-3 mt-4 text-xs">
            <div className="bg-glut/10 border border-glut/20 rounded-lg p-3"><p className="font-bold text-glut">Crash at W11</p><p className="text-muted mt-1">All 12.4k agents harvest same week → Tk {naiveLast.naivePrice.toFixed(0)} floor</p></div>
            <div className="bg-growth/10 border border-growth/20 rounded-lg p-3"><p className="font-bold text-primary">Stable floor Tk 30</p><p className="text-muted mt-1">Quota + mustard divert keeps min &gt;= cost</p></div>
            <div className="bg-surface2 rounded-lg p-3"><p className="font-bold">Volatility -38%</p><p className="text-muted mt-1">Std dev naive 12.4 vs coord 7.7 (mock)</p></div>
          </div>
        </Card>

        <Card className="p-5">
          <div className="flex justify-between items-center">
            <p className="font-display font-semibold">Waste % — rot due to no buyer/storage</p>
            <div className="flex gap-2 text-xs"><span className="flex items-center gap-1"><span className="w-3 h-0.5 bg-glut inline-block" />Naive waste</span><span className="flex items-center gap-1"><span className="w-3 h-0.5 bg-growth inline-block" />Coord waste</span></div>
          </div>
          <div className="mt-4 overflow-x-auto">
            <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-[260px]">
              {[0, 1, 2, 3, 4, 5].map((i) => {const y = (i / 5) * height; return <line key={i} x1={0} y1={y} x2={width} y2={y} stroke="#DDD9C8" strokeDasharray="4 4" />})}
              <path d={wastePath('naiveWaste')} fill="none" stroke="#D9593B" strokeWidth={2.5} />
              <path d={wastePath('coordWaste')} fill="none" stroke="#8BC34A" strokeWidth={2.5} />
              <line x1={(tick / (SIM_SERIES.length - 1)) * width} y1={0} x2={(tick / (SIM_SERIES.length - 1)) * width} y2={height} stroke="#0E3B26" strokeWidth={1} strokeDasharray="6 6" opacity={0.5} />
            </svg>
          </div>
          <div className="mt-4 bg-primaryDeep text-white rounded-xl p-4 flex gap-3">
            <span className="text-xl">💡</span>
            <p className="text-sm leading-relaxed">Tick {current.week}: When naive waste spikes to {current.naiveWaste.toFixed(1)}% (mock), coordinated stays {current.coordWaste.toFixed(1)}% because storage booking 18 days avg + pooled lot prevents dump. Even 2-week stagger cuts waste by 3x.</p>
          </div>
        </Card>
      </div>

      <div className="grid md:grid-cols-4 gap-4 mt-6">
        <Card className="p-4"><p className="text-xs text-muted uppercase font-bold">Agents</p><p className="font-display font-bold text-xl mt-1">12,450 farmers</p><p className="text-xs text-muted mt-1">8 upazilas · 3 bigha avg · naive=chase last price, coord=quota+price fan</p></Card>
        <Card className="p-4"><p className="text-xs text-muted uppercase font-bold">Volatility</p><p className="font-display font-bold text-xl mt-1">38% reduction (sim)</p><p className="text-xs text-muted mt-1">Measured by P90-P10 / P50 band width</p></Card>
        <Card className="p-4"><p className="text-xs text-muted uppercase font-bold">Loss frequency</p><p className="font-display font-bold text-xl mt-1">34% → 11%</p><p className="text-xs text-muted mt-1">Sim has 20 seasons; coord loses only when climate shock &gt; mock</p></Card>
        <Card className="p-4"><p className="text-xs text-muted uppercase font-bold">Backend contract</p><p className="font-mono text-xs mt-1 leading-relaxed">/api/sim/run {'{'} crop, agents, quotaRule {'}'} → {'{'} series, waste, priceFan {'}'}</p><p className="text-xs text-muted mt-1">Plug real ABM later. UI unchanged.</p></Card>
      </div>
    </div>
  );
};
