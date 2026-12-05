import { useEffect, useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sprout, Droplets, Coins, CalendarDays, Clock, Leaf, Sun, TrendingUp, MapPin } from 'lucide-react';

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

          {/* Crop arcs — distinct radii, no red/green overlap */}
          {CROPS.map((c, idx)=>{
            const radii = [124,108,92,78,64]; // distinct, 16/14 gap, min 64 >52 center+stroke
            const radius = radii[idx];
            const isActive = activeId===c.id;
            const span = c.startDay>c.endDay ? (365 - c.startDay + c.endDay) : (c.endDay - c.startDay);
            const startAng = (c.startDay/365)*360 -90;
            const bgEndAng = startAng + (span/365)*360;
            const progress = 0.70 + (idx*0.04)%0.20;
            const activeEndAng = startAng + (span/365)*360 * progress;
            const bgE = polar(bgEndAng, radius);
            return (
              <g key={c.id} onMouseEnter={()=>setActiveId(c.id)} className="cursor-pointer">
                <path d={arcPath(startAng, bgEndAng, radius)} fill="none" stroke={c.color} strokeWidth={isActive?8:4.5} opacity={0.13} strokeLinecap="round"/>
                <path d={arcPath(startAng, activeEndAng, radius)} fill="none" stroke={c.color} strokeWidth={isActive?8:4.5} opacity={isActive?0.94:0.68} strokeLinecap="round"/>
                <motion.g initial={{scale:0}} animate={{scale:1}} transition={{delay:0.9+idx*0.1, type:"spring", stiffness:360, damping:22}}>
                  <circle cx={polar(activeEndAng, radius).x} cy={polar(activeEndAng, radius).y} r={isActive?5.5:3.6} fill="white" stroke={c.color} strokeWidth={2}/>
                  <circle cx={polar(activeEndAng, radius).x} cy={polar(activeEndAng, radius).y} r={isActive?2.2:1.1} fill={c.color}/>
                </motion.g>
                <motion.text initial={{opacity:0, x:-4}} animate={{opacity:1, x:0}} transition={{delay:1.1+idx*0.08}} x={bgE.x + (bgE.x>200?12:-12)} y={bgE.y} fontSize={isActive?11.5:10.5} fontWeight={isActive?700:600} fill={c.color} textAnchor={bgE.x>200?"start":"end"} dominantBaseline="middle" className="select-none">{c.nameBn}</motion.text>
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

      {/* TODAY card — no empty left space, filled, good shape, informationful for anyone */}
      <motion.div initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{duration:0.7, delay:0.6, ease:[0.22,1,0.36,1]}} className="mt-8 w-full bg-white rounded-[20px] shadow-[0_16px_40px_rgba(14,59,38,0.14),0_0_0_1px_rgba(0,0,0,0.06)] border border-black/[0.06] overflow-hidden grid grid-cols-[78px_1fr]">
        {/* Left fill — no empty space, good looking with real icons */}
        <div className="bg-gradient-to-b from-[#08140E] via-[#0E3B26] to-[#16492A] p-2.5 flex flex-col items-center text-white gap-2.5">
          <motion.div whileHover={{scale:1.08, rotate:8}} className="w-11 h-11 rounded-[12px] bg-white/15 border border-white/20 grid place-items-center backdrop-blur shadow-[inset_0_1px_0_rgba(255,255,255,0.15)]"><Sprout className="w-5 h-5 text-white" /></motion.div>
          <div className="flex flex-col items-center gap-1.5">
            <div className="w-[50px] h-[50px] rounded-full border-[3px] border-white/20 grid place-items-center relative bg-white/5 shadow-inner">
              <motion.div className="absolute inset-0 rounded-full border-[3px] border-amber-300" initial={{rotate:-90}} animate={{rotate:-90 + (doy/365)*360}} transition={{duration:1.5, ease:[0.22,1,0.36,1]}} style={{borderTopColor:'transparent', borderRightColor:'transparent', borderBottomColor:'#F2A900'}}/>
              <span className="text-[12px] font-bold">{Math.round((doy/365)*100)}%</span>
            </div>
            <p className="text-[8px] uppercase tracking-[0.12em] opacity-60 font-bold">Season</p>
            <p className="text-[9px] font-mono font-bold bg-white/15 rounded-full px-2.5 py-0.5 border border-white/10">W{week} · D{doy}</p>
          </div>
          <div className="w-full grid gap-1.5">
            <div className="bg-white/[0.08] border border-white/15 rounded-[10px] p-2 flex items-center gap-1.5"><Leaf className="w-3.5 h-3.5 text-white/80"/><div><p className="text-[7px] uppercase opacity-60 leading-none">Soil</p><p className="text-[10px] font-bold leading-tight">Loam</p></div></div>
            <div className="bg-white/[0.08] border border-white/15 rounded-[10px] p-2 flex items-center gap-1.5"><Droplets className="w-3.5 h-3.5 text-sky-200"/><div><p className="text-[7px] uppercase opacity-60 leading-none">Water</p><p className="text-[10px] font-bold leading-tight">Low 18%</p></div></div>
            <div className="bg-amber-300/15 border border-amber-200/30 rounded-[10px] p-2 flex items-center gap-1.5"><Coins className="w-3.5 h-3.5 text-amber-100"/><div><p className="text-[7px] uppercase text-amber-100 leading-none">Profit</p><p className="text-[10px] font-bold text-amber-100 leading-tight">Tk 48.6k</p></div></div>
            <div className="bg-white/[0.06] border border-white/10 rounded-[10px] p-2 flex items-center gap-1.5"><MapPin className="w-3 h-3 text-white/70"/><div><p className="text-[7px] uppercase opacity-60 leading-none">Location</p><p className="text-[9px] font-bold leading-tight">Faridpur</p></div></div>
          </div>
          <div className="mt-auto w-full bg-black/25 rounded-[12px] p-2.5 border border-white/10 text-center backdrop-blur">
            <p className="text-[7px] uppercase opacity-50 tracking-wide flex items-center justify-center gap-1"><Clock className="w-3 h-3"/>Live clock</p>
            <p className="text-[11px] font-mono font-bold mt-1">{shortTime}</p>
            <p className="text-[8px] opacity-70 mt-0.5 flex items-center justify-center gap-1"><CalendarDays className="w-3 h-3"/>{bnDate}</p>
            <div className="mt-2 h-px bg-white/10"/><div className="flex items-center justify-between mt-2 text-[7px] opacity-60"><span className="flex items-center gap-1"><TrendingUp className="w-3 h-3"/>Synth</span><span>W{week}</span></div>
          </div>
        </div>

        {/* Right content — fills left empty space, informationful */}
        <div className="p-4">
          <div className="flex items-center justify-between gap-2">
            <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-muted">TODAY IN CLOCK</p>
            <motion.span animate={{scale:[1,1.05,1]}} transition={{duration:2, repeat:Infinity}} className="flex items-center gap-1 text-[9px] px-2 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 font-bold"><span className="w-1 h-1 rounded-full bg-emerald-500 animate-pulse"/>Live · Understandable</motion.span>
          </div>
          <p className="font-display font-[800] text-[15px] leading-[1.25] mt-2.5">পেঁয়াজ রোপণ শেষ, সরিষা শুরু</p>
          <p className="text-[10px] text-muted mt-1 leading-snug">Onion sowing ends — mustard window opens now. Best action for Faridpur. Anyone can understand: green = safe, red = risk, % = season done.</p>

          <div className="mt-3 grid grid-cols-3 gap-1.5">
            <div className="bg-[#F6F4EC] rounded-[10px] border border-black/5 p-2 hover:shadow-sm transition-shadow"><p className="text-[8px] uppercase font-bold text-muted flex items-center gap-1"><CalendarDays className="w-3 h-3"/>Week</p><p className="text-[11px] font-bold mt-1">W{week} · {Math.round((doy/365)*100)}%</p><p className="text-[8px] text-muted">Day {doy}</p></div>
            <div className="bg-[#F6F4EC] rounded-[10px] border border-black/5 p-2 hover:shadow-sm transition-shadow"><p className="text-[8px] uppercase font-bold text-muted flex items-center gap-1"><Leaf className="w-3 h-3"/>Soil</p><p className="text-[11px] font-bold mt-1">Loam · Low</p><p className="text-[8px] text-muted">দোআঁশ</p></div>
            <div className="bg-amber-50 rounded-[10px] border border-amber-200 p-2 hover:shadow-sm transition-shadow"><p className="text-[8px] uppercase font-bold text-amber-700 flex items-center gap-1"><TrendingUp className="w-3 h-3"/>Profit</p><p className="text-[11px] font-bold mt-1 text-amber-900">Mustard 75d</p><p className="text-[8px] text-amber-700">Tk 48.6k</p></div>
          </div>

          <div className="mt-2.5 bg-[#F9FAFB] rounded-[10px] border border-black/5 p-2.5">
            <p className="text-[10px] font-bold">3 points — easy:</p>
            <ul className="text-[10px] text-muted mt-1 space-y-1 list-disc pl-3 leading-snug">
              <li><b className="text-ink">Mustard</b> low water 75d +Tk48k, quota 72/120</li>
              <li><b className="text-glut">Onion glut 1.42x</b> Faridpur +42%, price -34% 14w</li>
              <li>Pooling saves 40% cost, waste 18%→5%</li>
            </ul>
          </div>

          <div className="flex flex-wrap gap-1 mt-2.5">
            <span className="px-2 py-1 rounded-full bg-red-50 border border-red-200 text-[#D9593B] text-[9px] font-bold">▲ Glut Onion</span>
            <span className="px-2 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-[9px] font-bold">● Safe Mustard</span>
            <span className="px-2 py-1 rounded-full bg-[#0E3B26] text-white text-[9px] font-bold">⏱ {timeStr}</span>
          </div>

          <div className="mt-3">
            <div className="h-1.5 bg-[#F6F4EC] rounded-full overflow-hidden"><motion.div initial={{width:0}} animate={{width:`${(doy/365)*100}%`}} transition={{duration:1.2}} className="h-full bg-gradient-to-r from-primary to-harvest rounded-full"/></div>
            <div className="flex justify-between text-[8px] text-muted mt-1 font-mono"><span>Jan</span><span className="font-bold text-ink">Today {Math.round((doy/365)*100)}%</span><span>Dec</span></div>
          </div>
        </div>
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
