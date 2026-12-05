import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CROPS, UPAZILA_MOCK } from '../mocks';
import { Chip, Card, SectionTitle } from '../components/ui';

type U = typeof UPAZILA_MOCK[0];

// Approximate Bangladesh border (lng, lat) clockwise
const BD_BORDER: [number, number][] = [
  [88.6,26.2],[89.2,26.45],[90.2,26.4],[91.2,26.1],[91.9,25.8],[92.3,25.0],[92.4,24.1],[92.3,23.3],[91.9,22.5],[91.3,21.8],[90.6,21.2],[90.0,21.4],[89.2,21.7],[88.5,22.0],[88.1,22.8],[87.9,23.8],[88.0,24.8],[88.2,25.6],[88.6,26.2],
];

// Division centers (lng, lat, name, color)
const DIVISIONS = [
  { name:'Rangpur', lng:89.1, lat:25.7, color:'#E6F4EA' },
  { name:'Rajshahi', lng:89.0, lat:24.8, color:'#FEF6E0' },
  { name:'Mymensingh', lng:90.4, lat:24.9, color:'#E8F5E9' },
  { name:'Sylhet', lng:91.6, lat:24.9, color:'#FFF4E6' },
  { name:'Dhaka', lng:90.4, lat:23.9, color:'#F0F0FF' },
  { name:'Khulna', lng:89.4, lat:22.8, color:'#E8F8F5' },
  { name:'Barishal', lng:90.3, lat:22.6, color:'#FEF0F0' },
  { name:'Chattogram', lng:91.8, lat:22.8, color:'#FFF8E1' },
];

function project(lng:number, lat:number, W=400, H=520){
  const minLng=87.8, maxLng=92.6, minLat=20.8, maxLat=26.6;
  const x = ((lng - minLng)/(maxLng-minLng))* (W-40) +20;
  const y = ((maxLat - lat)/(maxLat-minLat))* (H-60) +30;
  return {x,y};
}

export const Observatory: React.FC = ()=>{
  const [crop,setCrop]=useState<string>('onion');
  const [week,setWeek]=useState(44);
  const [selectedId,setSelectedId]=useState<string>('faridpur_sadar');
  const [hoverId,setHoverId]=useState<string|null>(null);

  const filtered = useMemo(()=> UPAZILA_MOCK.filter(u=> crop==='all' ? true : u.crop===crop),[crop]);
  const selected = useMemo(()=> filtered.find(f=>f.id===selectedId) || filtered[0],[filtered,selectedId]);
  const glutList = useMemo(()=> filtered.filter(f=>f.status==='glut').sort((a,b)=>a.predictedPriceChange - b.predictedPriceChange),[filtered]);
  const hovered = useMemo(()=> filtered.find(f=>f.id===hoverId),[filtered,hoverId]);

  const borderPath = useMemo(()=>{
    const pts = BD_BORDER.map(([lng,lat])=> project(lng,lat));
    const d = pts.map((p,i)=> `${i===0?'M':'L'} ${p.x} ${p.y}`).join(' ') + ' Z';
    return d;
  },[]);

  return (
    <div className="section-pad py-8">
      <motion.div initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{duration:0.6, ease:[0.22,1,0.36,1]}} className="flex flex-wrap items-start justify-between gap-4">
        <SectionTitle kicker="Policy Observatory" title="বাংলাদেশ মানচিত্রে অতিরিক্ত আবাদের পূর্বাভাস" subtitle="Beautiful Bangladesh map — each dot is an upazila. Size = supply/demand index, color = glut/balanced/shortage. Hover for details. Synthetic, labelled."/>
        <div className="flex gap-2 flex-wrap"><Chip variant="synthetic">Synthetic Data</Chip><Chip variant="simulation">Early warning 8-16w</Chip><Chip variant="balanced">k-anon ≥20</Chip></div>
      </motion.div>

      <div className="flex flex-wrap gap-3 mt-6">
        <div className="flex items-center gap-1 bg-white rounded-full p-1 border border-black/5 shadow-sm overflow-x-auto scrollbar-hide">
          {[{id:'all',label:'সব সব'},{id:'onion',label:'🧅 পেঁয়াজ'},{id:'potato',label:'🥔 আলু'},{id:'mustard',label:'🌼 সরিষা'},{id:'rice_boro',label:'🌾 বোরো'},{id:'tomato',label:'🍅 টমেটো'}].map(c=>(
            <button key={c.id} onClick={()=>setCrop(c.id)} className={`whitespace-nowrap px-3.5 py-1.5 rounded-full text-[13px] font-semibold transition-all duration-300 ${crop===c.id?'bg-[#0E3B26] text-white shadow':'text-muted hover:text-ink hover:bg-black/5'}`}>{c.label}</button>
          ))}
        </div>
        <div className="flex items-center gap-3 bg-white rounded-full px-4 py-1.5 border border-black/5 shadow-sm">
          <span className="text-[11px] font-bold tracking-widest uppercase text-muted">WEEK</span>
          <input type="range" min={1} max={52} value={week} onChange={e=>setWeek(Number(e.target.value))} className="w-28 accent-[#1E7A46]"/>
          <span className="text-[13px] font-mono font-bold">{week}</span>
          <span className="text-[11px] text-muted">Harvest window</span>
          <span className="w-px h-4 bg-black/10 mx-1"/>
          <span className="text-[11px]">{filtered.length} upazilas</span>
        </div>
      </div>

      <div className="grid lg:grid-cols-[1.6fr_0.9fr] gap-6 mt-6 items-start">
        {/* BEAUTIFUL BANGLADESH MAP */}
        <Card className="p-0 overflow-hidden border-black/5 shadow-[0_12px_32px_rgba(14,59,38,0.08)]">
          <div className="p-4 flex flex-wrap items-center justify-between gap-3 border-b border-black/5 bg-white/80 backdrop-blur">
            <div className="flex items-center gap-3">
              <p className="font-display font-bold text-[16px]">Bangladesh — Live Upazila Intelligence</p>
              <span className="hidden md:flex items-center gap-1.5 text-[11px] px-2 py-1 rounded-full bg-growth/10 border border-growth/15 text-growth font-semibold"><span className="w-1.5 h-1.5 rounded-full bg-growth animate-pulse"/>Live map</span>
            </div>
            <div className="flex items-center gap-3 text-[11px]">
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[#D9593B]"/>Glut &gt;1.3x</span>
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[#8BC34A]"/>Balanced</span>
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[#F2A900]"/>Shortage &lt;0.85x</span>
            </div>
          </div>

          <div className="relative bg-[#FFFEF6] h-[620px] overflow-hidden">
            {/* Subtle grid */}
            <div className="absolute inset-0 opacity-[0.06] bg-[linear-gradient(to_right,#0E3B26_1px,transparent_1px),linear-gradient(to_bottom,#0E3B26_1px,transparent_1px)] bg-[size:28px_28px]"/>
            <svg viewBox="0 0 400 560" className="absolute inset-0 w-full h-full">
              <defs>
                <radialGradient id="bdFill" cx="50%" cy="40%" r="70%"><stop offset="0%" stopColor="#E8F5E9"/><stop offset="100%" stopColor="#FFF8E1"/></radialGradient>
                <filter id="shadow"><feDropShadow dx="0" dy="8" stdDeviation="12" floodOpacity="0.08"/></filter>
              </defs>

              {/* Bangladesh outline */}
              <path d={borderPath} fill="url(#bdFill)" stroke="#1E7A46" strokeWidth={1.4} strokeOpacity={0.28} filter="url(#shadow)"/>

              {/* Divisions soft blobs */}
              {DIVISIONS.map(d=>{
                const {x,y}=project(d.lng,d.lat);
                return <g key={d.name}><circle cx={x} cy={y} r={38} fill={d.color} opacity={0.45}/><text x={x} y={y} textAnchor="middle" fontSize={9} fontWeight={600} fill="#5A6B61" opacity={0.6}>{d.name}</text></g>
              })}

              {/* State lines faint */}
              <path d={borderPath} fill="none" stroke="#DDD9C8" strokeDasharray="5 7" strokeWidth={0.7} opacity={0.5}/>

              {/* Upazila dots — beautiful with pulse for glut */}
              <AnimatePresence>
                {filtered.map(u=>{
                  const {x,y}=project(u.lng,u.lat);
                  const isSel = u.id===selected?.id;
                  const isHover = u.id===hoverId;
                  const color = u.status==='glut'?'#D9593B': u.status==='balanced'?'#1E7A46':'#D4A000';
                  const base = 5 + u.supplyIndex*3.5;
                  const size = base + (isSel||isHover?4:0) + (week%4)*0.3;
                  return (
                    <g key={u.id} onMouseEnter={()=>setHoverId(u.id)} onMouseLeave={()=>setHoverId(null)} onClick={()=>setSelectedId(u.id)} className="cursor-pointer">
                      {u.status==='glut' && <circle cx={x} cy={y} r={size+10} fill={color} opacity={0.12} className="animate-pulse"/>}
                      {isSel && <motion.circle initial={{r:0}} animate={{r:size+14}} cx={x} cy={y} fill={color} opacity={0.15}/>}
                      <motion.circle initial={{scale:0}} animate={{scale:1}} exit={{scale:0}} transition={{type:"spring", stiffness:320, damping:24, delay:Math.random()*0.15}} cx={x} cy={y} r={size} fill={color} stroke="white" strokeWidth={2} style={{filter: isSel?'drop-shadow(0 2px 6px rgba(0,0,0,0.18))':undefined}}/>
                      {/* White inner dot for selected */}
                      {isSel && <circle cx={x} cy={y} r={2.2} fill="white"/>}
                    </g>
                  );
                })}
              </AnimatePresence>
            </svg>

            {/* Hover tooltip — floating, never clipped */}
            <AnimatePresence>
              {hovered && (
                <motion.div initial={{opacity:0,y:6,scale:0.96}} animate={{opacity:1,y:0,scale:1}} exit={{opacity:0,y:6,scale:0.96}} transition={{duration:0.25, ease:[0.22,1,0.36,1]}} className="absolute pointer-events-none z-20 bg-[#0E3B26] text-white rounded-[12px] px-3 py-2.5 text-[11px] shadow-[0_8px_24px_rgba(0,0,0,0.18)] border border-white/10 min-w-[160px]"
                  style={{ left: `${((hovered.lng-88)/(92.6-88))*100}%`, top: `${((26.6-hovered.lat)/(26.6-20.8))*100}%`, transform:'translate(-50%,-110%)' }}>
                  <p className="font-bold text-[12px]">{hovered.name} · {hovered.district}</p>
                  <p className="opacity-80 mt-0.5">{hovered.crop} · {hovered.acreage} bigha vs {hovered.demand} demand</p>
                  <p className="mt-1"><span className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold ${hovered.status==='glut'?'bg-glut text-white':hovered.status==='balanced'?'bg-growth text-white':'bg-harvest text-black'}`}>{hovered.status.toUpperCase()} {hovered.supplyIndex.toFixed(2)}x</span> <span className="ml-1">{hovered.predictedPriceChange>0?'+':''}{hovered.predictedPriceChange}%</span></p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Bottom info — always visible */}
            <div className="absolute bottom-3 left-3 right-3 flex flex-wrap gap-2 justify-between items-end">
              <div className="bg-white/95 backdrop-blur rounded-[12px] px-3.5 py-2.5 border border-black/5 shadow-sm text-[11px] leading-snug">
                <p className="font-mono font-semibold">Crop: {crop} · Week: {week} · Points: {filtered.length} · Glut: {glutList.length}</p>
                <p className="text-muted text-[11px]">Scale: 1 dot = 1 upazila · Size = supplyIndex adjusted · Lat/Lng projected</p>
              </div>
              <div className="hidden md:flex items-center gap-2 bg-white/90 backdrop-blur rounded-full px-3 py-1.5 border border-black/5 shadow-sm text-[10px]">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse"/> Bangla admin boundaries: Humdata COD-AB-BGD CC BY-SA (Phase 2) — synthetic points now
              </div>
            </div>
          </div>
        </Card>

        {/* DETAILS + ALERTS — smooth */}
        <div className="grid gap-5">
          <motion.div layout>
            <Card className="p-5 border-black/5 shadow-[0_8px_24px_rgba(14,59,38,0.06)]">
              <p className="text-[11px] font-bold tracking-widest uppercase text-muted">SELECTED UPAZILA — live details</p>
              {selected ? (
                <div className="mt-4">
                  <div className="flex justify-between items-start gap-3">
                    <div>
                      <p className="font-display font-[800] text-[20px] leading-tight">{selected.name}</p>
                      <p className="text-[11px] text-muted mt-0.5">{selected.district} · {selected.division} · {CROPS[selected.crop as any]?.en || selected.crop} / {CROPS[selected.crop as any]?.bn || ''}</p>
                    </div>
                    <Chip variant={selected.status as any}>{selected.status.toUpperCase()} · {selected.predictedPriceChange}%</Chip>
                  </div>

                  <div className="grid grid-cols-3 gap-2.5 mt-5">
                    <div className="bg-[#F6F4EC] rounded-[10px] p-3 border border-black/5"><p className="text-[10px] uppercase tracking-wide text-muted">Acreage</p><p className="font-bold text-[14px] mt-1">{selected.acreage} bigha</p><p className="text-[10px] text-muted mt-1">vs demand {selected.demand}</p></div>
                    <div className="bg-[#F6F4EC] rounded-[10px] p-3 border border-black/5"><p className="text-[10px] uppercase text-muted">SupplyIdx</p><p className="font-bold text-[14px] mt-1">{(selected.supplyIndex + (week-44)*0.01).toFixed(2)}x</p><p className="text-[10px] text-muted mt-1">ratio acre/demand</p></div>
                    <div className="bg-[#F6F4EC] rounded-[10px] p-3 border border-black/5"><p className="text-[10px] uppercase text-muted">Geo</p><p className="font-mono text-[12px] font-bold mt-1">{selected.lat.toFixed(2)}N</p><p className="font-mono text-[10px] text-muted">{selected.lng.toFixed(2)}E</p></div>
                  </div>

                  <div className="mt-5 flex items-center gap-3">
                    <div className={`w-12 h-12 rounded-full grid place-items-center font-bold text-white shadow ${selected.predictedPriceChange< -10?'bg-glut': selected.predictedPriceChange>10?'bg-harvest':'bg-growth'}`}>{selected.predictedPriceChange>0?'+':''}{selected.predictedPriceChange}%</div>
                    <div><p className="text-[13px] font-semibold">Predicted price change (W+2, synthetic ARIMA)</p><p className="text-[11px] text-muted">Gap = acreage - demand, size glows if glut</p></div>
                  </div>

                  <div className="mt-5 p-3 rounded-[10px] bg-primary/5 border border-primary/10 text-[11px] leading-relaxed">
                    <p className="font-semibold">Why flagged? Transparent rule — no black box</p><p className="text-muted mt-1">If supplyIndex &gt;1.30 and (acreage-demand)&gt;400 and week in planting peak (W40-48), flag GLUT. k-anon ≥20 farmers per cell.</p>
                  </div>
                </div>
              ) : <p className="text-sm text-muted mt-3">Select a dot.</p>}
            </Card>
          </motion.div>

          <Card className="p-5 border-black/5">
            <div className="flex justify-between items-center"><p className="text-[11px] font-bold tracking-widest uppercase text-muted">GLUT ALERTS — beautiful list</p><Chip variant="glut">{glutList.length} alerts</Chip></div>
            <div className="mt-4 grid gap-2 max-h-[360px] overflow-auto pr-1 scrollbar-hide">
              <AnimatePresence>
                {glutList.map(g=>(
                  <motion.div key={g.id} layout initial={{opacity:0,y:6}} animate={{opacity:1,y:0}} exit={{opacity:0,y:6}} transition={{duration:0.35, ease:[0.22,1,0.36,1]}} onClick={()=>setSelectedId(g.id)} className={`flex items-center justify-between rounded-[12px] px-3 py-2.5 border cursor-pointer transition-all ${selected?.id===g.id?'bg-[#0E3B26] text-white border-[#0E3B26] shadow':'bg-glut/[0.06] border-glut/15 hover:bg-glut/10'}`}>
                    <div><p className="text-[13px] font-semibold flex items-center gap-1.5">{CROPS[g.crop as any]?.icon || '●'} {g.name} · {CROPS[g.crop as any]?.bn || g.crop}</p><p className={`text-[11px] ${selected?.id===g.id?'text-white/70':'text-muted'}`}>{g.supplyIndex.toFixed(2)}x · {g.acreage} bigha · {g.district}</p></div>
                    <span className={`text-[12px] font-bold px-2 py-1 rounded-full ${selected?.id===g.id?'bg-white/15':'bg-white border'}`}>{g.predictedPriceChange}%</span>
                  </motion.div>
                ))}
              </AnimatePresence>
              {glutList.length===0 && <p className="text-sm text-muted py-6 text-center">No glut for this filter W{week} — try onion Faridpur/Rajbari.</p>}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
