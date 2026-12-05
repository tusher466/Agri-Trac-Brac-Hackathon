import { useEffect, useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type CropDef = { id:string; nameBn:string; nameEn:string; color:string; icon?:string; startDay:number; endDay:number };

const CROPS: CropDef[] = [
  { id:'mustard', nameBn:'সরিষা', nameEn:'Mustard', color:'#D4A000', icon:'🌼', startDay:310, endDay:45 },
  { id:'potato', nameBn:'আলু', nameEn:'Potato', color:'#C28D00', startDay:300, endDay:90 },
  { id:'onion', nameBn:'পেঁয়াজ', nameEn:'Onion', color:'#D9593B', startDay:280, endDay:75 },
  { id:'tomato', nameBn:'টমেটো', nameEn:'Tomato', color:'#D63D2E', startDay:260, endDay:55 },
  { id:'boro', nameBn:'বোরো', nameEn:'Boro', color:'#1E7A46', startDay:330, endDay:160 },
];

function dayOfYear(d:Date){ const start=new Date(d.getFullYear(),0,0); return Math.floor((d.getTime()-start.getTime())/86400000); }
function weekNumber(d:Date){ const onejan=new Date(d.getFullYear(),0,1); return Math.ceil((((d.getTime()-onejan.getTime())/86400000)+onejan.getDay()+1)/7); }

export const CropClock: React.FC = ()=>{
  const [now,setNow]=useState(new Date());
  const [activeId,setActiveId]=useState<string>('mustard');
  const [rot,setRot]=useState(0);
  useEffect(()=>{
    const id=setInterval(()=>setNow(new Date()),1000);
    const onScroll=()=>setRot(window.scrollY*0.03);
    window.addEventListener('scroll',onScroll,{passive:true});
    return ()=>{ clearInterval(id); window.removeEventListener('scroll',onScroll); }
  },[]);

  const doy = useMemo(()=>dayOfYear(now),[now]);
  const week = useMemo(()=>weekNumber(now),[now]);
  const timeStr = now.toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit',second:'2-digit'});
  const shortTime = now.toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'});
  const dateStr = now.toLocaleDateString('en-GB',{day:'2-digit', month:'short', year:'numeric'});
  const bnDate = now.toLocaleDateString('bn-BD',{day:'numeric', month:'long'});

  return (
    <div className="relative w-full max-w-[500px] mx-auto">
      {/* Animated background glow */}
      <motion.div animate={{x:[0,-12,0], y:[0,8,0], scale:[1,1.04,1]}} transition={{duration:18, repeat:Infinity, ease:"easeInOut"}} className="absolute -inset-10 -z-10 rounded-[44px] bg-[radial-gradient(420px_280px_at_25%_15%,rgba(30,122,70,0.12),transparent),radial-gradient(360px_260px_at_80%_70%,rgba(242,169,0,0.12),transparent),radial-gradient(300px_200px_at_50%_0%,rgba(14,59,38,0.06),transparent)] blur-[0.6px]"/>

      <div className="relative">
        {/* Rotating outer ring animation */}
        <motion.div animate={{rotate:360}} transition={{duration:120, repeat:Infinity, ease:"linear"}} className="absolute inset-0 rounded-full border border-dashed border-[#E9E2C6]/60 pointer-events-none" style={{margin:'-6px'}}/>

        <svg viewBox="0 0 400 400" className="w-full h-auto drop-shadow-[0_14px_32px_rgba(14,59,38,0.10)]">
          <defs>
            <radialGradient id="plate2" cx="50%" cy="50%" r="60%"><stop offset="0%" stopColor="#FFFFFF"/><stop offset="68%" stopColor="#FFFEF7"/><stop offset="100%" stopColor="#F4EFD6"/></radialGradient>
            <filter id="soft"><feDropShadow dx="0" dy="10" stdDeviation="14" floodOpacity="0.09"/></filter>
          </defs>

          {/* Base plate with subtle animation */}
          <motion.circle initial={{scale:0.96, opacity:0}} animate={{scale:1, opacity:1}} transition={{duration:1.2, ease:[0.22,1,0.36,1]}} cx={200} cy={200} r={182} fill="url(#plate2)" stroke="#E9E2C6" strokeWidth={1.2} filter="url(#soft)"/>
          <circle cx={200} cy={200} r={162} fill="none" stroke="#E9E2C6" strokeWidth={0.7} strokeDasharray="1.5 8" opacity={0.55}/>

          {/* Hour ticks with hover scale animation */}
          {Array.from({length:48}).map((_,i)=>{
            const a=i*7.5*Math.PI/180;
            const isHour=i%4===0, isQuarter=i%12===0;
            const r1=isQuarter?146:isHour?150:156;
            const r2=164;
            const x1=200+r1*Math.cos(a), y1=200+r1*Math.sin(a);
            const x2=200+r2*Math.cos(a), y2=200+r2*Math.sin(a);
            return <motion.line key={i} initial={{opacity:0}} animate={{opacity:isQuarter?1:isHour?0.7:0.35}} transition={{delay:i*0.01}} x1={x1} y1={y1} x2={x2} y2={y2} stroke={isQuarter?"#0E3B26":isHour?"#1E3B26":"#C9C2A6"} strokeWidth={isQuarter?2.2:isHour?1.2:0.6}/>
          })}

          {/* Animated dotted price track — rotates with time */}
          {Array.from({length:100}).map((_,i)=>{
            const baseAng=(i*3.6 + now.getSeconds()*0.4 + rot*0.5)%360;
            const rad=(baseAng-90)*Math.PI/180;
            const r=136 + Math.sin(i*0.2 + now.getMinutes()*0.04)*2;
            const pulse = i%10===0;
            return (
              <g key={i}>
                <circle cx={200+r*Math.cos(rad)} cy={200+r*Math.sin(rad)} r={pulse?2.4:0.9} fill="#E9B100" opacity={pulse?0.9:0.38}>
                  {pulse && <animate attributeName="r" values="2.4;3.2;2.4" dur="2s" repeatCount="indefinite"/>}
                </circle>
              </g>
            );
          })}

          {/* Crop arcs with draw animation */}
          {CROPS.map((c, idx)=>{
            const baseRadius=112 - idx*13;
            const radius = baseRadius < 70 ? 70 + (idx%2)*7 : baseRadius;
            const isActive = activeId===c.id;
            const span = c.startDay>c.endDay ? (365 - c.startDay + c.endDay) : (c.endDay - c.startDay);
            const startAng = (c.startDay/365)*360 -90;
            const bgEndAng = startAng + (span/365)*360;
            const progress = 0.66 + (idx*0.06)%0.26;
            const activeEndAng = startAng + (span/365)*360 * progress;
            const bgE = polar(bgEndAng, radius);
            return (
              <g key={c.id} onMouseEnter={()=>setActiveId(c.id)} className="cursor-pointer">
                <path d={arcPath(startAng, bgEndAng, radius)} fill="none" stroke={c.color} strokeWidth={isActive?10:6} opacity={0.14} strokeLinecap="round"/>
                <path d={arcPath(startAng, activeEndAng, radius)} fill="none" stroke={c.color} strokeWidth={isActive?10:6} opacity={isActive?0.95:0.75} strokeLinecap="round"/>
                <motion.g initial={{scale:0}} animate={{scale:1}} transition={{delay:0.8+idx*0.1, type:"spring", stiffness:340}}>
                  <circle cx={polar(activeEndAng, radius).x} cy={polar(activeEndAng, radius).y} r={isActive?6:4} fill="white" stroke={c.color} strokeWidth={2.2}/>
                  <circle cx={polar(activeEndAng, radius).x} cy={polar(activeEndAng, radius).y} r={isActive?2.4:1.2} fill={c.color}/>
                </motion.g>
                <motion.text initial={{opacity:0, x:-4}} animate={{opacity:1, x:0}} transition={{delay:1+idx*0.08}} x={bgE.x + (bgE.x>200?14:-14)} y={bgE.y} fontSize={isActive?12:11} fontWeight={isActive?700:600} fill={c.color} textAnchor={bgE.x>200?"start":"end"} dominantBaseline="middle" className="select-none" style={{filter:isActive?'drop-shadow(0 1px 3px rgba(255,255,255,0.95))':undefined}}>{c.nameBn}</motion.text>
              </g>
            );
          })}

          {/* Clock hands with smooth sweep */}
          <g>
            <motion.line x1={200} y1={200} x2={200+76*Math.cos((now.getSeconds()*6-90)*Math.PI/180)} y2={200+76*Math.sin((now.getSeconds()*6-90)*Math.PI/180)} stroke="#D9593B" strokeWidth={1} strokeLinecap="round" opacity={0.5} animate={{rotate:0}}/>
            <line x1={200} y1={200} x2={200+64*Math.cos((now.getMinutes()*6-90)*Math.PI/180)} y2={200+64*Math.sin((now.getMinutes()*6-90)*Math.PI/180)} stroke="#0E3B26" strokeWidth={2} strokeLinecap="round" opacity={0.7}/>
            <line x1={200} y1={200} x2={200+48*Math.cos(((now.getHours()%12)*30 + now.getMinutes()*0.5 -90)*Math.PI/180)} y2={200+48*Math.sin(((now.getHours()%12)*30 + now.getMinutes()*0.5 -90)*Math.PI/180)} stroke="#0E3B26" strokeWidth={3.2} strokeLinecap="round"/>
            <circle cx={200} cy={200} r={2.5} fill="#0E3B26"/>
          </g>

          <motion.circle animate={{scale:[1,1.08,1]}} transition={{duration:2, repeat:Infinity}} cx={200} cy={200} r={52} fill="#0E3B26" stroke="white" strokeWidth={2} opacity={0.95}/>
        </svg>

        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[104px] h-[104px] rounded-full bg-[#0E3B26] grid place-items-center text-white pointer-events-none shadow-[0_6px_20px_rgba(0,0,0,0.20)] border border-white/10">
          <motion.div initial={{scale:0.9, opacity:0}} animate={{scale:1, opacity:1}} transition={{delay:0.6, type:"spring"}} className="text-center leading-none">
            <p className="font-display font-[800] text-[19px] tracking-tight">ফসলঘড়ি</p>
            <p className="text-[9px] tracking-[0.18em] uppercase opacity-60 mt-0.5">CROP CLOCK</p>
            <motion.p animate={{opacity:[1,0.7,1]}} transition={{duration:1.5, repeat:Infinity}} className="font-mono font-bold text-[17px] mt-1.5 tracking-wide">{timeStr}</motion.p>
            <p className="text-[9px] opacity-60 font-mono mt-1">{dateStr} · W{week.toString().padStart(2,'0')}</p>
            <p className="text-[9px] opacity-70 mt-0.5">{bnDate}</p>
          </motion.div>
        </div>
      </div>

      {/* TODAY card — beautiful, animated, informationful */}
      <motion.div initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{duration:0.7, delay:0.6, ease:[0.22,1,0.36,1]}} className="mt-8 w-full bg-white rounded-[18px] shadow-[0_16px_40px_rgba(14,59,38,0.14),0_0_0_1px_rgba(0,0,0,0.06)] border border-black/[0.06] overflow-hidden">
        <div className="px-5 pt-4 flex items-center justify-between">
          <p className="text-[11px] font-bold tracking-[0.16em] uppercase text-muted">TODAY IN CLOCK</p>
          <motion.span animate={{scale:[1,1.05,1]}} transition={{duration:2, repeat:Infinity}} className="flex items-center gap-1.5 text-[10px] px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 font-semibold"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"/>Live {shortTime} · W{week}</motion.span>
        </div>
        <div className="px-5 mt-3">
          <motion.p initial={{x:-6, opacity:0}} animate={{x:0, opacity:1}} transition={{delay:0.7}} className="font-display font-[800] text-[17px] leading-[1.25]">পেঁয়াজ রোপণ শেষ, সরিষা শুরু</motion.p>
          <p className="text-[11px] text-muted mt-1">Onion sowing ends — mustard window opens now. Best action for Faridpur.</p>
          <div className="mt-3 grid grid-cols-3 gap-2">
            <motion.div whileHover={{y:-2}} className="bg-[#F6F4EC] rounded-[12px] border border-black/5 p-2.5 shadow-sm"><p className="text-[8px] uppercase font-bold text-muted tracking-wide">📅 Week · Progress</p><p className="text-[13px] font-bold mt-1">W{week} · {Math.round((doy/365)*100)}%</p><p className="text-[9px] text-muted">Day {doy}/365 · {bnDate}</p></motion.div>
            <motion.div whileHover={{y:-2}} className="bg-[#F6F4EC] rounded-[12px] border border-black/5 p-2.5 shadow-sm"><p className="text-[8px] uppercase font-bold text-muted">🌱 Soil & Water</p><p className="text-[13px] font-bold mt-1">Loam · Low</p><p className="text-[9px] text-muted">দোআঁশ · পানি কম</p></motion.div>
            <motion.div whileHover={{y:-2}} className="bg-gradient-to-br from-amber-50 to-yellow-50 rounded-[12px] border border-amber-200 p-2.5 shadow-sm"><p className="text-[8px] uppercase font-bold text-amber-700">✅ Optimal · Profit</p><p className="text-[13px] font-bold mt-1 text-amber-900">Mustard 75d</p><p className="text-[9px] text-amber-700">Tk 48.6k · Risk medium</p></motion.div>
          </div>
          <motion.div initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.9}} className="mt-3 bg-[#F9FAFB] rounded-[12px] border border-black/5 p-3">
            <p className="text-[11px] font-bold">Why? Understand in 3 points — anyone can see:</p>
            <ul className="text-[11px] text-muted mt-2 space-y-1.5 list-disc pl-4 leading-relaxed">
              <li><span className="font-semibold text-ink bg-growth/10 px-1.5 py-0.5 rounded">Mustard optimal</span> — low water 75d, cost Tk12k less, profit +Tk48k, village quota 72/120 left</li>
              <li><span className="font-semibold text-glut bg-glut/10 px-1.5 py-0.5 rounded">Onion glut 1.42x</span> — Faridpur & Rajbari +42% acreage, price crash -34% in 14w, loss if plant now</li>
              <li>Coordination bonus — timely sowing avoids rot 18%→5% waste, truck pooled cost 40% less</li>
            </ul>
          </motion.div>
          <div className="flex flex-wrap gap-2 mt-3.5">
            <motion.span whileHover={{scale:1.05}} className="px-3 py-1.5 rounded-full border border-red-200 bg-red-50 text-[#D9593B] text-[11px] font-bold shadow-sm">▲ Glut risk: Onion 1.42x</motion.span>
            <motion.span whileHover={{scale:1.05}} className="px-3 py-1.5 rounded-full border border-emerald-200 bg-emerald-50 text-emerald-800 text-[11px] font-bold shadow-sm">● Safe: Mustard 0.92x</motion.span>
            <motion.span animate={{scale:[1,1.06,1]}} transition={{duration:1.8, repeat:Infinity}} className="px-3 py-1.5 rounded-full bg-[#0E3B26] text-white text-[11px] font-bold shadow-[0_4px_12px_rgba(14,59,38,0.24)]">⏱ {timeStr} · Live</motion.span>
          </div>
        </div>
        <div className="px-5 mt-4">
          <div className="h-2 bg-[#F6F4EC] rounded-full overflow-hidden"><motion.div initial={{width:0}} animate={{width:`${(doy/365)*100}%`}} transition={{duration:1.4, ease:[0.22,1,0.36,1]}} className="h-full bg-gradient-to-r from-primary via-harvest to-glut rounded-full"/></div>
          <div className="flex justify-between text-[10px] text-muted mt-1.5 font-mono"><span>Jan 01</span><span className="font-bold text-ink">Today {Math.round((doy/365)*100)}% · {dateStr}</span><span>Dec 31</span></div>
        </div>
        <div className="h-px bg-black/5 mt-4"/>
        <div className="px-5 py-3 flex items-center justify-between text-[10px] text-muted bg-[#FFFEF8]"><span className="flex items-center gap-1.5">🌾 Loam · 💧 Low · 📍 Faridpur · 🧪 Synthetic</span><span className="font-mono font-bold bg-white border px-2 py-1 rounded-full shadow-sm">Live 00:{String(now.getSeconds()).padStart(2,'0')} · W{week}</span></div>
      </motion.div>

      <div className="mt-4 flex flex-wrap gap-2 justify-start items-center">
        <p className="text-[10px] font-bold tracking-widest uppercase text-muted mr-1">Crops legend:</p>
        {CROPS.map(c=>(
          <motion.button key={c.id} whileHover={{y:-2, scale:1.04}} whileTap={{scale:0.96}} onClick={()=>setActiveId(c.id)} className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-[12px] font-medium transition-all duration-300 ${activeId===c.id?'bg-[#0E3B26] text-white border-[#0E3B26] shadow-[0_4px_12px_rgba(14,59,38,0.24)]':'bg-white border-black/10 text-muted hover:border-black/20 shadow-sm'}`}>
            <span className="w-2 h-2 rounded-full" style={{background:c.color}}/>{c.icon} {c.nameBn}
          </motion.button>
        ))}
      </div>
    </div>
  );
};

function polar(deg:number, r:number){ const rad=deg*Math.PI/180; return {x:200+r*Math.cos(rad), y:200+r*Math.sin(rad)}; }
function arcPath(start:number,end:number,r:number){ const s=polar(start,r), e=polar(end,r); const large = (end-start)%360 > 180 ? 1 : 0; return `M ${s.x} ${s.y} A ${r} ${r} 0 ${large} 1 ${e.x} ${e.y}`; }
