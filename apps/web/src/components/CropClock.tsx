import { useEffect, useState, useMemo } from 'react';
import { motion } from 'framer-motion';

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
    <div className="relative w-full max-w-[420px] mx-auto">
      <div className="absolute -inset-6 -z-10 rounded-[36px] bg-[radial-gradient(360px_240px_at_30%_20%,rgba(30,122,70,0.10),transparent),radial-gradient(300px_220px_at_80%_70%,rgba(242,169,0,0.10),transparent)] blur-[0.5px]"/>

      <div className="relative">
        <svg viewBox="0 0 400 400" className="w-full h-auto drop-shadow-[0_10px_24px_rgba(14,59,38,0.08)]">
          <defs>
            <radialGradient id="plate" cx="50%" cy="50%" r="58%">
              <stop offset="0%" stopColor="#FFFFFF"/>
              <stop offset="70%" stopColor="#FFFEF7"/>
              <stop offset="100%" stopColor="#F2EEDC"/>
            </radialGradient>
          </defs>
          <circle cx={200} cy={200} r={174} fill="url(#plate)" stroke="#E9E2C6" strokeWidth={1.1}/>
          <circle cx={200} cy={200} r={154} fill="none" stroke="#E9E2C6" strokeWidth={0.6} strokeDasharray="1.5 8" opacity={0.55}/>

          {Array.from({length:48}).map((_,i)=>{
            const a=i*7.5*Math.PI/180;
            const isHour=i%4===0, isQuarter=i%12===0;
            const r1=isQuarter?138:isHour?142:148;
            const r2=156;
            const x1=200+r1*Math.cos(a), y1=200+r1*Math.sin(a);
            const x2=200+r2*Math.cos(a), y2=200+r2*Math.sin(a);
            return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={isQuarter?"#0E3B26":isHour?"#1E3B26":"#C9C2A6"} strokeWidth={isQuarter?2:isHour?1.1:0.5} opacity={isQuarter?1:isHour?0.7:0.35}/>
          })}

          {Array.from({length:88}).map((_,i)=>{
            const ang=(i*4.09)%360;
            const rad=(ang-90)*Math.PI/180;
            const r=128 + (i%3===0?1:0);
            return <circle key={i} cx={200+r*Math.cos(rad)} cy={200+r*Math.sin(rad)} r={i%8===0?2:0.8} fill="#E9B100" opacity={i%8===0?0.85:0.32}/>
          })}

          {CROPS.map((c, idx)=>{
            const baseRadius=104 - idx*12;
            const radius = baseRadius < 68 ? 68 + (idx%2)*6 : baseRadius;
            const isActive = activeId===c.id;
            const span = c.startDay>c.endDay ? (365 - c.startDay + c.endDay) : (c.endDay - c.startDay);
            const startAng = (c.startDay/365)*360 -90;
            const bgEndAng = startAng + (span/365)*360;
            const progress = 0.62 + (idx*0.07)%0.28;
            const activeEndAng = startAng + (span/365)*360 * progress;
            const s = polar(startAng, radius);
            const e = polar(activeEndAng, radius);
            const bgE = polar(bgEndAng, radius);
            const labelPos = polar(bgEndAng, radius+16);
            return (
              <g key={c.id} onMouseEnter={()=>setActiveId(c.id)} className="cursor-pointer">
                <path d={arcPath(startAng, bgEndAng, radius)} fill="none" stroke={c.color} strokeWidth={isActive?9:5.5} opacity={0.12} strokeLinecap="round"/>
                <path d={arcPath(startAng, activeEndAng, radius)} fill="none" stroke={c.color} strokeWidth={isActive?9:5.5} opacity={isActive?0.96:0.7} strokeLinecap="round" className="transition-all duration-500"/>
                <circle cx={e.x} cy={e.y} r={isActive?5:3.5} fill="white" stroke={c.color} strokeWidth={2}/>
                <circle cx={e.x} cy={e.y} r={isActive?2:1.1} fill={c.color}/>
                <text x={labelPos.x} y={labelPos.y} fontSize={isActive?11.5:10.5} fontWeight={isActive?700:600} fill={c.color} textAnchor={labelPos.x>200?"start":"end"} dominantBaseline="middle" className="select-none">{c.nameBn}</text>
              </g>
            );
          })}

          <g opacity={0.9}>
            <line x1={200} y1={200} x2={200+74*Math.cos((now.getSeconds()*6-90)*Math.PI/180)} y2={200+74*Math.sin((now.getSeconds()*6-90)*Math.PI/180)} stroke="#D9593B" strokeWidth={0.9} strokeLinecap="round" opacity={0.45}/>
            <line x1={200} y1={200} x2={200+62*Math.cos((now.getMinutes()*6-90)*Math.PI/180)} y2={200+62*Math.sin((now.getMinutes()*6-90)*Math.PI/180)} stroke="#0E3B26" strokeWidth={1.8} strokeLinecap="round" opacity={0.6}/>
          </g>

          <circle cx={200} cy={200} r={48} fill="#0E3B26" stroke="white" strokeWidth={2} strokeOpacity={0.9}/>
        </svg>

        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[96px] h-[96px] rounded-full bg-[#0E3B26] grid place-items-center text-white pointer-events-none shadow-[0_4px_16px_rgba(0,0,0,0.18)]">
          <div className="text-center leading-none">
            <p className="font-display font-[800] text-[18px] tracking-tight">ফসলঘড়ি</p>
            <p className="text-[9px] tracking-[0.18em] uppercase opacity-60 mt-0.5">CROP CLOCK</p>
            <p className="font-mono font-bold text-[16px] mt-1.5 tracking-wide">{timeStr}</p>
            <p className="text-[9px] opacity-60 font-mono mt-1">{dateStr} · W{week.toString().padStart(2,'0')}</p>
            <p className="text-[9px] opacity-70 mt-0.5">{bnDate}</p>
          </div>
        </div>
      </div>

      {/* TODAY card — medium size aligned with clock, informationful, understandable */}
      <motion.div initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{duration:0.6, delay:0.45, ease:[0.22,1,0.36,1]}} className="mt-6 w-full bg-white rounded-[16px] shadow-[0_12px_28px_rgba(14,59,38,0.12),0_0_0_1px_rgba(0,0,0,0.05)] border border-black/[0.06] overflow-hidden">
        <div className="px-4 pt-3.5 flex items-center justify-between">
          <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-muted">TODAY IN CLOCK</p>
          <span className="flex items-center gap-1 text-[10px] px-2 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 font-semibold"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"/>Live {shortTime} · W{week}</span>
        </div>
        <div className="px-4 mt-2.5">
          <p className="font-display font-[800] text-[16px] leading-[1.25]">পেঁয়াজ রোপণ শেষ, সরিষা শুরু</p>
          <p className="text-[10px] text-muted mt-0.5">Onion sowing ends — mustard window opens now. Best action for Faridpur.</p>
          <div className="mt-3 grid grid-cols-3 gap-2">
            <div className="bg-[#F6F4EC] rounded-[10px] border border-black/5 p-2"><p className="text-[8px] uppercase font-bold text-muted">Week · Progress</p><p className="text-[12px] font-bold mt-0.5">W{week} · {Math.round((doy/365)*100)}%</p><p className="text-[9px] text-muted">Day {doy}/365</p></div>
            <div className="bg-[#F6F4EC] rounded-[10px] border border-black/5 p-2"><p className="text-[8px] uppercase font-bold text-muted">Soil & Water</p><p className="text-[12px] font-bold mt-0.5">Loam · Low</p><p className="text-[9px] text-muted">দোআঁশ · পানি কম</p></div>
            <div className="bg-amber-50 rounded-[10px] border border-amber-200 p-2"><p className="text-[8px] uppercase font-bold text-amber-700">Optimal</p><p className="text-[12px] font-bold mt-0.5 text-amber-900">Mustard 75d</p><p className="text-[9px] text-amber-700">Tk 48.6k profit</p></div>
          </div>
          <div className="mt-3 bg-gray-50 rounded-[10px] border border-black/5 p-2.5">
            <p className="text-[10px] font-bold">Why? Understand in 3 points:</p>
            <ul className="text-[10px] text-muted mt-1 space-y-0.5 list-disc pl-3 leading-relaxed">
              <li><b className="text-ink">Mustard optimal</b> — low water, 75d, cost Tk 12k less than onion</li>
              <li><b className="text-glut">Onion glut 1.42x</b> — Faridpur/Rajbari +42% acreage, price -34% in 14w</li>
              <li>Village quota mustard 72/120 remaining</li>
            </ul>
          </div>
          <div className="flex flex-wrap gap-1.5 mt-3">
            <span className="px-2.5 py-1 rounded-full bg-red-50 border border-red-200 text-[#D9593B] text-[10px] font-bold">▲ Glut: Onion</span>
            <span className="px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-[10px] font-bold">● Safe: Mustard</span>
            <span className="px-2.5 py-1 rounded-full bg-[#0E3B26] text-white text-[10px] font-bold">⏱ {timeStr}</span>
          </div>
        </div>
        <div className="px-4 mt-3">
          <div className="h-1.5 bg-[#F6F4EC] rounded-full overflow-hidden"><motion.div initial={{width:0}} animate={{width:`${(doy/365)*100}%`}} transition={{duration:1.1}} className="h-full bg-gradient-to-r from-primary to-harvest rounded-full"/></div>
          <div className="flex justify-between text-[9px] text-muted mt-1 font-mono"><span>Jan 01</span><span className="font-bold text-ink">Today {Math.round((doy/365)*100)}% · {dateStr}</span><span>Dec 31</span></div>
        </div>
        <div className="h-px bg-black/5 mt-3"/>
        <div className="px-4 py-2.5 flex items-center justify-between text-[9px] text-muted bg-[#FFFEF8]"><span>🌾 Loam · 💧 Low · 📍 Faridpur · Synthetic</span><span className="font-mono font-bold bg-white border px-1.5 py-0.5 rounded-full">Live 00:{String(now.getSeconds()).padStart(2,'0')}</span></div>
      </motion.div>

      <div className="mt-3 flex flex-wrap gap-1.5 justify-start items-center">
        <p className="text-[9px] font-bold tracking-widest uppercase text-muted mr-1">Crops:</p>
        {CROPS.map(c=>{
          const active = activeId===c.id;
          return <button key={c.id} onClick={()=>setActiveId(c.id)} className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full border text-[11px] font-medium transition-all ${active?'bg-[#0E3B26] text-white border-[#0E3B26] shadow':'bg-white border-black/10 text-muted hover:border-black/20 shadow-sm'}`}><span className="w-1.5 h-1.5 rounded-full" style={{background:c.color}}/>{c.nameBn}</button>
        })}
      </div>
    </div>
  );
};

function polar(deg:number, r:number){ const rad=deg*Math.PI/180; return {x:200+r*Math.cos(rad), y:200+r*Math.sin(rad)}; }
function arcPath(start:number,end:number,r:number){ const s=polar(start,r), e=polar(end,r); const large = (end-start)%360 > 180 ? 1 : 0; return `M ${s.x} ${s.y} A ${r} ${r} 0 ${large} 1 ${e.x} ${e.y}`; }
