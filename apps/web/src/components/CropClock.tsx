import { useEffect, useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type CropDef = { id:string; nameBn:string; nameEn:string; color:string; icon?:string; startDay:number; endDay:number; dotSide:'left'|'right' };

const CROPS: CropDef[] = [
  { id:'mustard', nameBn:'সরিষা', nameEn:'Mustard', color:'#D4A000', icon:'🌼', startDay:310, endDay:45, dotSide:'right' },
  { id:'potato', nameBn:'আলু', nameEn:'Potato', color:'#C28D00', startDay:300, endDay:90, dotSide:'right' },
  { id:'onion', nameBn:'পেঁয়াজ', nameEn:'Onion', color:'#D9593B', startDay:280, endDay:75, dotSide:'right' },
  { id:'tomato', nameBn:'টমেটো', nameEn:'Tomato', color:'#D63D2E', startDay:260, endDay:55, dotSide:'left' },
  { id:'boro', nameBn:'বোরো', nameEn:'Boro', color:'#1E7A46', startDay:330, endDay:160, dotSide:'left' },
];

function dayOfYear(d:Date){ const start=new Date(d.getFullYear(),0,0); return Math.floor((d.getTime()-start.getTime())/86400000); }
function weekNumber(d:Date){ const onejan=new Date(d.getFullYear(),0,1); return Math.ceil((((d.getTime()-onejan.getTime())/86400000)+onejan.getDay()+1)/7); }

export const CropClock: React.FC = ()=>{
  const [now,setNow]=useState(new Date());
  const [activeId,setActiveId]=useState<string>('mustard');
  useEffect(()=>{ const id=setInterval(()=>setNow(new Date()),1000); return ()=>clearInterval(id); },[]);

  const doy = useMemo(()=>dayOfYear(now),[now]);
  const week = useMemo(()=>weekNumber(now),[now]);
  const timeStr = now.toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit',second:'2-digit'});
  const shortTime = now.toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'});
  const dateStr = now.toLocaleDateString('en-GB',{day:'2-digit', month:'short', year:'numeric'});
  const bnDate = now.toLocaleDateString('bn-BD',{day:'numeric', month:'long'});

  return (
    <div className="relative w-full max-w-[560px] mx-auto">
      {/* Soft background glow — no overlap */}
      <div className="absolute -inset-10 -z-10 rounded-[48px] bg-[radial-gradient(480px_320px_at_30%_20%,rgba(30,122,70,0.10),transparent),radial-gradient(400px_300px_at_80%_70%,rgba(242,169,0,0.10),transparent)] blur-[1px]"/>

      <div className="relative">
        {/* Clock SVG */}
        <svg viewBox="0 0 400 400" className="w-full h-auto drop-shadow-[0_12px_28px_rgba(14,59,38,0.08)]">
          <defs>
            <radialGradient id="plate" cx="50%" cy="50%" r="58%">
              <stop offset="0%" stopColor="#FFFFFF"/>
              <stop offset="70%" stopColor="#FFFEF7"/>
              <stop offset="100%" stopColor="#F2EEDC"/>
            </radialGradient>
          </defs>

          {/* Base plate */}
          <circle cx={200} cy={200} r={184} fill="url(#plate)" stroke="#E9E2C6" strokeWidth={1.2}/>
          <circle cx={200} cy={200} r={164} fill="none" stroke="#E9E2C6" strokeWidth={0.7} strokeDasharray="1.5 8" opacity={0.6}/>

          {/* Hour ticks — clean */}
          {Array.from({length:48}).map((_,i)=>{
            const a=i*7.5*Math.PI/180;
            const isHour=i%4===0;
            const isQuarter=i%12===0;
            const r1=isQuarter?148:isHour?152:158;
            const r2=166;
            const x1=200+r1*Math.cos(a), y1=200+r1*Math.sin(a);
            const x2=200+r2*Math.cos(a), y2=200+r2*Math.sin(a);
            return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={isQuarter?"#0E3B26":isHour?"#1E3B26":"#C9C2A6"} strokeWidth={isQuarter?2:isHour?1.2:0.6} opacity={isQuarter?1:isHour?0.7:0.4}/>
          })}

          {/* Dotted gold price track — outer */}
          {Array.from({length:96}).map((_,i)=>{
            const ang=(i*3.75)%360;
            const rad=(ang-90)*Math.PI/180;
            const r=138 + (i%3===0?1.2:0);
            return <circle key={i} cx={200+r*Math.cos(rad)} cy={200+r*Math.sin(rad)} r={i%8===0?2.2:0.9} fill="#E9B100" opacity={i%8===0?0.9:0.35}/>
          })}

          {/* Crop arcs — non-overlapping, proper radii */}
          {CROPS.map((c, idx)=>{
            const baseRadius=112 - idx*13; // 112,99,86,73,60 -> keep min 60 but we will draw only up to 72 for inner to avoid center overlap
            const radius = baseRadius < 72 ? 72 + (idx%2)*8 : baseRadius; // prevent too small
            const isActive = activeId===c.id;
            const span = c.startDay>c.endDay ? (365 - c.startDay + c.endDay) : (c.endDay - c.startDay);
            const startAng = (c.startDay/365)*360 -90;
            const bgEndAng = startAng + (span/365)*360;
            const progress = 0.62 + (idx*0.07)%0.28; // mock progress for visual
            const activeEndAng = startAng + (span/365)*360 * progress;

            const s = polar(startAng, radius);
            const e = polar(activeEndAng, radius);
            const bgE = polar(bgEndAng, radius);
            const labelPos = polar(bgEndAng, radius+18);

            return (
              <g key={c.id} onMouseEnter={()=>setActiveId(c.id)} className="cursor-pointer">
                {/* Background track — faint */}
                <path d={arcPath(startAng, bgEndAng, radius)} fill="none" stroke={c.color} strokeWidth={isActive?10:6} opacity={0.12} strokeLinecap="round"/>
                {/* Active arc */}
                <path d={arcPath(startAng, activeEndAng, radius)} fill="none" stroke={c.color} strokeWidth={isActive?10:6} opacity={isActive?0.95:0.72} strokeLinecap="round" className="transition-all duration-500"/>
                {/* End dot with white border — no overlap */}
                <circle cx={e.x} cy={e.y} r={isActive?5.5:3.8} fill="white" stroke={c.color} strokeWidth={2}/>
                <circle cx={e.x} cy={e.y} r={isActive?2.2:1.2} fill={c.color}/>
                {/* Label outside — never inside center */}
                <text x={labelPos.x} y={labelPos.y} fontSize={isActive?12:11} fontWeight={isActive?700:600} fill={c.color} textAnchor={labelPos.x>200?"start":"end"} dominantBaseline="middle" className="select-none" style={{filter: isActive ? 'drop-shadow(0 1px 2px rgba(255,255,255,0.9))' : undefined}}>{c.nameBn}</text>
              </g>
            );
          })}

          {/* Second hand subtle */}
          <g opacity={0.9}>
            <line x1={200} y1={200} x2={200+84*Math.cos((now.getSeconds()*6-90)*Math.PI/180)} y2={200+84*Math.sin((now.getSeconds()*6-90)*Math.PI/180)} stroke="#D9593B" strokeWidth={1} strokeLinecap="round" opacity={0.45}/>
            <line x1={200} y1={200} x2={200+72*Math.cos((now.getMinutes()*6-90)*Math.PI/180)} y2={200+72*Math.sin((now.getMinutes()*6-90)*Math.PI/180)} stroke="#0E3B26" strokeWidth={2} strokeLinecap="round" opacity={0.6}/>
          </g>

          {/* Center island — clean, no text overlap with arcs */}
          <circle cx={200} cy={200} r={52} fill="#0E3B26" stroke="white" strokeWidth={2} strokeOpacity={0.9}/>
          <circle cx={200} cy={200} r={52} fill="none" stroke="white" strokeOpacity={0.08} strokeWidth={1}/>
        </svg>

        {/* Center text — perfectly centered HTML, no arc overlap */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[104px] h-[104px] rounded-full bg-[#0E3B26] grid place-items-center text-white pointer-events-none">
          <div className="text-center leading-none">
            <p className="font-display font-[800] text-[20px] tracking-tight">ফসলঘড়ি</p>
            <p className="text-[10px] tracking-[0.18em] uppercase opacity-60 mt-0.5">CROP CLOCK</p>
            <p className="font-mono font-bold text-[18px] mt-2 tracking-wide">{timeStr}</p>
            <p className="text-[10px] opacity-60 font-mono mt-1">{dateStr} · W{week.toString().padStart(2,'0')}</p>
            <p className="text-[10px] opacity-70 mt-0.5">{bnDate}</p>
          </div>
        </div>
      </div>

      {/* TODAY IN CLOCK — properly aligned, beautiful, detailed — never covers clock */}
      <motion.div initial={{opacity:0,y:14}} animate={{opacity:1,y:0}} transition={{duration:0.7, delay:0.5, ease:[0.22,1,0.36,1]}} className="mt-12 mx-auto md:mx-0 w-full md:w-[380px] bg-white rounded-[18px] shadow-[0_16px_40px_rgba(14,59,38,0.12),0_0_0_1px_rgba(0,0,0,0.06)] border border-black/[0.06] overflow-visible relative z-10">
        {/* Header */}
        <div className="px-5 pt-4 flex items-center justify-between">
          <p className="text-[11px] font-bold tracking-[0.16em] uppercase text-muted">TODAY IN CLOCK</p>
          <span className="flex items-center gap-1.5 text-[10px] px-2.5 py-1 rounded-full bg-[#ECFDF5] border border-[#6EE7B7]/30 text-[#065F46] font-semibold shadow-sm"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"/>Live {shortTime}</span>
        </div>
        {/* Title */}
        <div className="px-5 mt-3">
          <p className="font-display font-[800] text-[19px] leading-[1.15] text-ink tracking-tight">পেঁয়াজ রোপণ শেষ, সরিষা শুরু</p>
          <div className="mt-3 grid grid-cols-3 gap-2">
            <div className="bg-[#F6F4EC] rounded-[10px] border border-black/5 p-2.5"><p className="text-[9px] uppercase tracking-wide text-muted font-bold">Week</p><p className="text-[13px] font-bold mt-0.5">{week} · {Math.round((doy/365)*100)}%</p><p className="text-[10px] text-muted">Day {doy}/365</p></div>
            <div className="bg-[#F6F4EC] rounded-[10px] border border-black/5 p-2.5"><p className="text-[9px] uppercase tracking-wide text-muted font-bold">Soil</p><p className="text-[13px] font-bold mt-0.5">Loam</p><p className="text-[10px] text-muted">দোআঁশ · Low water</p></div>
            <div className="bg-[#FFFBEB] rounded-[10px] border border-amber-200/60 p-2.5"><p className="text-[9px] uppercase tracking-wide text-amber-700 font-bold">Optimal</p><p className="text-[13px] font-bold mt-0.5 text-amber-900">Mustard</p><p className="text-[10px] text-amber-700">75 days</p></div>
          </div>
          <p className="text-[12px] text-muted mt-3 leading-relaxed">Water low — <span className="font-semibold text-ink bg-growth/10 px-1.5 py-0.5 rounded">Mustard optimal</span>, Onion glut risk <span className="font-semibold text-glut bg-glut/10 px-1.5 py-0.5 rounded">{'>'}1.42x</span></p>
          <div className="flex gap-2 mt-3.5">
            <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-[#FECACA] bg-[#FFF1F1] text-[#D9593B] text-[11px] font-bold shadow-sm">▲ Glut risk: Onion</span>
            <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-[#A7F3D0] bg-[#ECFDF5] text-[#065F46] text-[11px] font-bold shadow-sm">● Safe: Mustard</span>
          </div>
        </div>
        {/* Progress */}
        <div className="px-5 mt-4">
          <div className="h-1.5 bg-[#F6F4EC] rounded-full overflow-hidden"><motion.div initial={{width:0}} animate={{width:`${(doy/365)*100}%`}} transition={{duration:1.2, ease:[0.22,1,0.36,1]}} className="h-full bg-gradient-to-r from-primary to-harvest rounded-full"/></div>
          <div className="flex justify-between text-[10px] text-muted mt-1.5 font-mono"><span>Jan 01</span><span className="font-bold text-ink">Today {Math.round((doy/365)*100)}%</span><span>Dec 31</span></div>
        </div>
        <div className="h-px bg-black/5 mt-4"/>
        <div className="px-5 py-3 flex items-center justify-between text-[10px] text-muted"><span>Soil loam · Water low · Mock</span><span className="font-mono font-bold">Live 00:{String(now.getSeconds()).padStart(2,'0')}</span></div>
      </motion.div>

      {/* Legend — properly aligned, beautiful, no overlap */}
      <div className="mt-5 flex flex-wrap gap-2 justify-center md:justify-start items-center">
        <p className="text-[10px] font-bold tracking-widest uppercase text-muted mr-1">Crops:</p>
        {CROPS.map(c=>{
          const active = activeId===c.id;
          return (
            <button key={c.id} onClick={()=>setActiveId(c.id)} className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-[12px] font-medium transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${active?'bg-[#0E3B26] text-white border-[#0E3B26] shadow-[0_4px_12px_rgba(14,59,38,0.24)] scale-[1.02]':'bg-white border-black/10 text-muted hover:border-black/20 hover:bg-[#FFFEF8] shadow-sm'}`}>
              <span className="w-2 h-2 rounded-full" style={{background:c.color}}/><span>{c.icon}</span><span className="font-semibold">{c.nameBn}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

function polar(deg:number, r:number){ const rad=deg*Math.PI/180; return {x:200+r*Math.cos(rad), y:200+r*Math.sin(rad)}; }
function arcPath(start:number,end:number,r:number){
  const s=polar(start,r), e=polar(end,r);
  const large = (end-start)%360 > 180 ? 1 : 0;
  return `M ${s.x} ${s.y} A ${r} ${r} 0 ${large} 1 ${e.x} ${e.y}`;
}
