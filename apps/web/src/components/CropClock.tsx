import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
const crops=[{name:'পেঁয়াজ',en:'Onion',start:0,span:85,color:'#D9593B'},{name:'আলু',en:'Potato',start:30,span:90,color:'#F2A900'},{name:'বোরো',en:'Boro',start:70,span:120,color:'#1E7A46'},{name:'সরিষা',en:'Mustard',start:130,span:75,color:'#FFC83D'},{name:'টমেটো',en:'Tomato',start:200,span:80,color:'#E94A3C'}];
export const CropClock: React.FC=()=>{
  const [rot,setRot]=useState(0);
  useEffect(()=>{const onScroll=()=>setRot(window.scrollY*0.08); window.addEventListener('scroll',onScroll); return ()=>window.removeEventListener('scroll',onScroll);},[]);
  return (
    <div className="relative aspect-square w-full max-w-[560px] mx-auto">
      <svg viewBox="0 0 400 400" className="w-full h-full">
        <defs><radialGradient id="g" cx="50%" cy="50%"><stop offset="0%" stopColor="#E8F5E9"/><stop offset="100%" stopColor="#F6F4EC"/></radialGradient></defs>
        <circle cx={200} cy={200} r={185} fill="url(#g)" stroke="#DDD9C8" />
        {Array.from({length:12}).map((_,i)=>{const a=i*30*Math.PI/180; const x1=200+170*Math.cos(a), y1=200+170*Math.sin(a); const x2=200+180*Math.cos(a), y2=200+180*Math.sin(a); return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#DDD9C8" strokeWidth={1} />})}
        {crops.map((c,idx)=>{const startAngle=(c.start+rot)%360; const endAngle=startAngle+c.span; const large=c.span>180?1:0; const s=polar(200,200,132-idx*18,startAngle); const e=polar(200,200,132-idx*18,endAngle); return (<g key={idx}><path d={`M ${s.x} ${s.y} A ${132-idx*18} ${132-idx*18} 0 ${large} 1 ${e.x} ${e.y}`} fill="none" stroke={c.color} strokeWidth={10} strokeLinecap="round" opacity={0.9} /><text x={e.x} y={e.y} fontSize={11} fontWeight={600} fill={c.color}>{c.name}</text></g>)})}
        <g>{Array.from({length:180}).map((_,i)=>{const ang=(i*2+rot*0.5)%360; const r=148+Math.sin(i*0.1)*12+Math.cos(i*0.07)*8; const p=polar(200,200,r,ang); return <circle key={i} cx={p.x} cy={p.y} r={1.2} fill="#F2A900" opacity={0.55}/>})}</g>
        <circle cx={200} cy={200} r={64} fill="#0E3B26" />
        <foreignObject x={136} y={170} width={128} height={60}><div className="text-center text-white"><p className="font-display font-bold text-[20px] leading-none">ফসলঘড়ি</p><p className="text-[10px] tracking-widest uppercase mt-1 opacity-70">CROP CLOCK</p></div></foreignObject>
      </svg>
      <motion.div animate={{x:[0,-12,0], y:[0,8,0]}} transition={{duration:18, repeat:Infinity, ease:"easeInOut"}} className="absolute -z-10 inset-0 rounded-[32px] mesh-gradient opacity-60"/>
    </div>
  );
};
function polar(cx:number,cy:number,r:number,deg:number){const rad=(deg-90)*Math.PI/180; return {x:cx+r*Math.cos(rad), y:cy+r*Math.sin(rad)}}
