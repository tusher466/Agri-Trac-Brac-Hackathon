import { useEffect, useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type CropDef = { id:string; name:string; nameBn:string; color:string; startDay:number; endDay:number; icon:string };

const CROPS: CropDef[] = [
  { id:'onion', name:'Onion', nameBn:'পেঁয়াজ', color:'#D9593B', startDay:280, endDay:90, icon:'🧅' },
  { id:'mustard', name:'Mustard', nameBn:'সরিষা', color:'#F2A900', startDay:310, endDay:30, icon:'🌼' },
  { id:'potato', name:'Potato', nameBn:'আলু', color:'#E9A628', startDay:300, endDay:80, icon:'🥔' },
  { id:'boro', name:'Boro', nameBn:'বোরো', color:'#1E7A46', startDay:330, endDay:150, icon:'🌾' },
  { id:'tomato', name:'Tomato', nameBn:'টমেটো', color:'#E94A3C', startDay:290, endDay:60, icon:'🍅' },
];

function dayOfYear(d:Date){ const start=new Date(d.getFullYear(),0,0); const diff=d.getTime()-start.getTime(); return Math.floor(diff/86400000); }
function weekNumber(d:Date){ const onejan=new Date(d.getFullYear(),0,1); return Math.ceil((((d.getTime()-onejan.getTime())/86400000)+onejan.getDay()+1)/7); }

export const CropClock: React.FC = ()=>{
  const [now,setNow]=useState(new Date());
  const [hovered,setHovered]=useState<string|null>(null);
  const [scrollRot,setScrollRot]=useState(0);

  useEffect(()=>{
    const id=setInterval(()=>setNow(new Date()),1000);
    const onScroll=()=>setScrollRot(window.scrollY*0.04);
    window.addEventListener('scroll',onScroll);
    return ()=>{ clearInterval(id); window.removeEventListener('scroll',onScroll); }
  },[]);

  const doy = useMemo(()=>dayOfYear(now),[now]);
  const week = useMemo(()=>weekNumber(now),[now]);
  const timeStr = now.toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit',second:'2-digit'});
  const dateStr = now.toLocaleDateString('en-GB',{day:'2-digit',month:'short',year:'numeric'});
  const bnDate = now.toLocaleDateString('bn-BD',{day:'numeric',month:'long'});

  // needle angle = current time (hours*30 + mins*0.5)
  const hourAngle = ((now.getHours()%12)*30 + now.getMinutes()*0.5 - 90);
  const minuteAngle = (now.getMinutes()*6 - 90);
  const secondAngle = (now.getSeconds()*6 - 90);

  return (
    <div className="relative w-full max-w-[620px] mx-auto">
      {/* Glow background */}
      <motion.div animate={{x:[0,-14,0],y:[0,10,0], scale:[1,1.03,1]}} transition={{duration:22, repeat:Infinity, ease:"easeInOut"}} className="absolute -z-10 -inset-6 rounded-[40px] bg-[radial-gradient(600px_400px_at_20%_20%,rgba(30,122,70,.14),transparent),radial-gradient(500px_300px_at_80%_80%,rgba(242,169,0,.14),transparent),radial-gradient(400px_300px_at_50%_0%,rgba(14,59,38,.08),transparent)] blur-[0.5px]"/>

      <div className="relative aspect-square">
        <svg viewBox="0 0 400 400" className="w-full h-full drop-shadow-[0_12px_30px_rgba(14,59,38,.12)]">
          <defs>
            <radialGradient id="clockBg" cx="50%" cy="50%" r="60%">
              <stop offset="0%" stopColor="#FFFFFF"/>
              <stop offset="55%" stopColor="#F8F6EC"/>
              <stop offset="100%" stopColor="#ECE9DC"/>
            </radialGradient>
            <filter id="softShadow"><feDropShadow dx="0" dy="8" stdDeviation="12" floodOpacity="0.08"/></filter>
          </defs>

          {/* Outer plate */}
          <circle cx={200} cy={200} r={188} fill="url(#clockBg)" stroke="#E8E0C8" strokeWidth={1} filter="url(#softShadow)"/>
          <circle cx={200} cy={200} r={170} fill="none" stroke="#DDD9C8" strokeWidth={0.6} strokeDasharray="2 6" opacity={0.7}/>

          {/* Hour ticks */}
          {Array.from({length:48}).map((_,i)=>{
            const ang=i*7.5*Math.PI/180;
            const long=i%4===0;
            const r1= long?154:162;
            const r2=168;
            const x1=200+r1*Math.cos(ang), y1=200+r1*Math.sin(ang);
            const x2=200+r2*Math.cos(ang), y2=200+r2*Math.sin(ang);
            return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={long?"#0E3B26":"#DDD9C8"} strokeWidth={long?1.4:0.7} opacity={long?0.9:0.6}/>
          })}

          {/* Dotted price line — outer gold */}
          <g opacity={0.9}>
            {Array.from({length:120}).map((_,i)=>{
              const baseAng=(i*3 + scrollRot*0.6 + now.getSeconds()*0.1)%360;
              const rad=(baseAng-90)*Math.PI/180;
              const r=139 + Math.sin(i*0.18 + now.getMinutes()*0.05)*5;
              const x=200+r*Math.cos(rad), y=200+r*Math.sin(rad);
              return <circle key={i} cx={x} cy={y} r={i%8===0?2:1.1} fill="#F2A900" opacity={i%8===0?0.85:0.45}/>
            })}
          </g>

          {/* Crop arcs — workable */}
          {CROPS.map((c,idx)=>{
            const radius=118-idx*16;
            const isHover = hovered===c.id;
            // compute if today is in season
            const inSeason = c.startDay > c.endDay ? (doy>=c.startDay || doy<=c.endDay) : (doy>=c.startDay && doy<=c.endDay);
            const spanDays = c.startDay>c.endDay ? (365 - c.startDay + c.endDay) : (c.endDay - c.startDay);
            const progressDays = inSeason ? (c.startDay>c.endDay ? (doy>=c.startDay? doy-c.startDay : (365-c.startDay)+doy) : doy-c.startDay) : 0;
            const progressPct = inSeason ? Math.min(1, progressDays/spanDays) : 0.15;
            const startAngle = (c.startDay/365)*360 -90;
            const arcLength = spanDays/365*360 * progressPct;
            const endAngle = startAngle + Math.max(12, arcLength);
            const large = arcLength>180?1:0;
            const s=polar(200,200,radius,startAngle);
            const e=polar(200,200,radius,endAngle);
            // background track
            const bgEnd = startAngle + (spanDays/365*360);
            const bgE=polar(200,200,radius,bgEnd);
            return (
              <g key={c.id} onMouseEnter={()=>setHovered(c.id)} onMouseLeave={()=>setHovered(null)} className="cursor-pointer">
                {/* track */}
                <path d={`M ${polar(200,200,radius,startAngle).x} ${polar(200,200,radius,startAngle).y} A ${radius} ${radius} 0 ${spanDays/365*360>180?1:0} 1 ${bgE.x} ${bgE.y}`} fill="none" stroke={c.color} strokeWidth={isHover?14:8} opacity={0.14} strokeLinecap="round"/>
                {/* active */}
                <path d={`M ${s.x} ${s.y} A ${radius} ${radius} 0 ${large} 1 ${e.x} ${e.y}`} fill="none" stroke={c.color} strokeWidth={isHover?13:9} strokeLinecap="round" opacity={inSeason?0.95:0.55}/>
                {/* dot at end */}
                <circle cx={e.x} cy={e.y} r={isHover?6:3.5} fill={c.color} stroke="white" strokeWidth={2}/>
                {/* label */}
                <text x={bgE.x + (bgE.x>200?8:-8)} y={bgE.y} fontSize={isHover?12:10.5} fontWeight={700} fill={c.color} textAnchor={bgE.x>200?"start":"end"} opacity={inSeason||isHover?1:0.55}>{c.nameBn}</text>
              </g>
            );
          })}

          {/* Clock needles — current time */}
          <g>
            <line x1={200} y1={200} x2={200+58*Math.cos(hourAngle*Math.PI/180)} y2={200+58*Math.sin(hourAngle*Math.PI/180)} stroke="#0E3B26" strokeWidth={4} strokeLinecap="round"/>
            <line x1={200} y1={200} x2={200+78*Math.cos(minuteAngle*Math.PI/180)} y2={200+78*Math.sin(minuteAngle*Math.PI/180)} stroke="#1E7A46" strokeWidth={2.8} strokeLinecap="round"/>
            <line x1={200} y1={200} x2={200+86*Math.cos(secondAngle*Math.PI/180)} y2={200+86*Math.sin(secondAngle*Math.PI/180)} stroke="#D9593B" strokeWidth={1.2} strokeLinecap="round" opacity={0.9}/>
            <circle cx={200} cy={200} r={7} fill="#0E3B26" stroke="white" strokeWidth={2}/>
          </g>

          {/* Center plate — live */}
          <g>
            <circle cx={200} cy={200} r={54} fill="#0E3B26" />
            <circle cx={200} cy={200} r={54} fill="none" stroke="white" strokeOpacity={0.08} strokeWidth={1}/>
          </g>
          <foreignObject x={146} y={156} width={108} height={88}>
            <div className="w-full h-full flex flex-col items-center justify-center text-white text-center">
              <p className="font-display font-[800] text-[20px] leading-none tracking-tight">ফসলঘড়ি</p>
              <p className="text-[9px] tracking-[0.18em] uppercase opacity-60 mt-0.5">CROP CLOCK</p>
              <p className="mt-2 font-mono text-[14px] font-bold tracking-wide">{timeStr}</p>
              <p className="text-[9px] opacity-60 font-mono">{dateStr} · W{week}</p>
              <p className="text-[9px] opacity-70 mt-0.5">{bnDate}</p>
            </div>
          </foreignObject>
        </svg>

        {/* TODAY IN CLOCK — as screenshot 2 */}
        <motion.div initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{delay:0.6}} className="absolute -bottom-6 -left-2 md:-left-8 bg-white rounded-[16px] shadow-[0_12px_32px_rgba(14,59,38,.16),0_0_0_1px_rgba(0,0,0,.04)] border border-black/[0.04] p-4 w-[300px] md:w-[340px]">
          <div className="flex items-center justify-between">
            <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-muted">TODAY IN CLOCK</p>
            <span className="flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full bg-growth/10 border border-growth/20 text-growth font-semibold"><span className="w-1.5 h-1.5 rounded-full bg-growth animate-pulse"/>Live {timeStr.slice(0,5)}</span>
          </div>
          <p className="font-display font-bold text-[18px] leading-tight mt-2">পেঁয়াজ রোপণ শেষ, সরিষা শুরু</p>
          <p className="text-[12px] text-muted mt-1 leading-snug">Week {week} · Soil loam · Water low — <span className="text-ink font-semibold">Mustard optimal</span>, Onion glut risk {'>'} 1.42x</p>
          <div className="flex gap-2 mt-3">
            <span className="px-2.5 py-1 rounded-full border border-glut/20 bg-glut/5 text-glut text-[11px] font-semibold">Glut risk: Onion</span>
            <span className="px-2.5 py-1 rounded-full border border-growth/20 bg-growth/5 text-growth text-[11px] font-semibold">Safe: Mustard</span>
          </div>
          <div className="mt-3 h-px bg-border"/>
          <div className="flex items-center justify-between mt-3 text-[11px]">
            <span className="text-muted">Day {doy}/365 · {Math.round((doy/365)*100)}% season</span>
            <span className="font-mono font-bold text-ink">{dateStr}</span>
          </div>
        </motion.div>

        {/* Hover detail */}
        <AnimatePresence>
          {hovered && (
            <motion.div initial={{opacity:0,scale:0.96}} animate={{opacity:1,scale:1}} exit={{opacity:0,scale:0.96}} className="absolute -top-2 -right-2 md:-right-10 bg-primaryDeep text-white rounded-[12px] px-3 py-2 text-xs shadow-xl border border-white/10">
              <p className="font-bold">{CROPS.find(c=>c.id===hovered)?.nameBn} — {CROPS.find(c=>c.id===hovered)?.name}</p>
              <p className="opacity-70 text-[11px]">Season progress · Click to plan</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Mini legends */}
      <div className="mt-16 md:mt-10 flex flex-wrap gap-2 justify-center text-[10px]">
        {CROPS.map(c=><span key={c.id} className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white border shadow-sm"><span className="w-2 h-2 rounded-full" style={{background:c.color}}/>{c.icon} {c.nameBn}</span>)}
      </div>
    </div>
  );
};

function polar(cx:number,cy:number,r:number,deg:number){ const rad=deg*Math.PI/180; return {x:cx+r*Math.cos(rad), y:cx+r*Math.sin(rad)}; }
