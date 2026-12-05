import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type Page='marketing'|'observatory'|'planner'|'simlab'|'radar'|'lots'|'storage'|'impact';
const NAV:{id:Page;label:string;icon:string}[]=[
  {id:'marketing',label:'Home',icon:'⌖'},
  {id:'observatory',label:'Observatory',icon:'◎'},
  {id:'planner',label:'Plant Planner',icon:'🌱'},
  {id:'simlab',label:'Simulation Lab',icon:'◐'},
  {id:'radar',label:'Price Radar',icon:'◑'},
  {id:'lots',label:'Lots & Match',icon:'▭'},
  {id:'storage',label:'Storage Map',icon:'❄'},
  {id:'impact',label:'Impact',icon:'↗'},
];

export const Chrome: React.FC<{page:Page; setPage:(p:Page)=>void; children:React.ReactNode}> = ({page,setPage,children})=>{
  const [mobileOpen,setMobileOpen]=useState(false);
  const [scrolled,setScrolled]=useState(false);
  useEffect(()=>{ const h=()=>setScrolled(window.scrollY>12); window.addEventListener('scroll',h,{passive:true}); return ()=>window.removeEventListener('scroll',h)},[]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F4EC] selection:bg-primary/20">
      {/* Top meta bar — single, not duplicate */}
      <div className="sticky top-0 z-[100] w-full bg-[#0E3B26] text-[#EAF5EE] border-b border-white/10">
        <div className="mx-auto max-w-[1440px] px-5 md:px-8 h-[32px] flex items-center justify-between text-[11px] tracking-wide">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-2 font-semibold tracking-[0.02em]">
              <span className="relative flex h-2 w-2"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-harvest opacity-60"/><span className="relative inline-flex rounded-full h-2 w-2 bg-harvest"/></span>
              Interactive prototype · synthetic data · Simulation labelled
            </span>
            <span className="hidden md:flex items-center gap-1.5">
              <span className="px-1.5 py-0.5 rounded-full bg-white/10 border border-white/15 text-[10px]">Synthetic</span>
              <span className="px-1.5 py-0.5 rounded-full bg-[#9A9AFF]/20 border border-white/15 text-[10px]">Simulation</span>
            </span>
          </div>
          <div className="hidden md:flex items-center gap-2 text-white/60">
            <span>BN / EN · Voice · Offline · k-anon ≥20</span>
            <span className="w-px h-3 bg-white/15"/>
            <span className="text-white/90 font-medium">Phase 1 · Dec 05</span>
          </div>
        </div>
      </div>

      {/* Professional navbar — fixed alignment */}
      <header className={`sticky top-[32px] z-50 px-3 md:px-6 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${scrolled?'pt-2':'pt-3.5'}`}>
        <div className="mx-auto max-w-[1440px]">
          <div className={`flex items-center gap-3 rounded-[18px] border bg-white/80 backdrop-blur-[20px] shadow-[0_4px_24px_rgba(14,59,38,0.06),0_1px_0_rgba(255,255,255,0.8)_inset] px-3 md:px-4 py-2.5 transition-all duration-500 ${scrolled?'bg-white/90 shadow-[0_8px_28px_rgba(14,59,38,0.10)] border-black/[0.06]':'border-white/70'}`}>
            
            {/* Left: Logo — compact, no long tagline to avoid squeeze */}
            <div className="flex items-center gap-2.5 flex-shrink-0">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#0E3B26] to-[#1E7A46] text-white grid place-items-center font-display font-[800] text-[18px] shadow-[0_4px_12px_rgba(14,59,38,0.18)]">ফ</div>
              <div className="leading-none">
                <p className="font-display font-[800] text-[16.5px] tracking-tight text-ink">FosolGhori</p>
                <p className="text-[10px] font-medium text-muted tracking-wide hidden md:block -mt-0.5">ফসলঘড়ি</p>
              </div>
            </div>

            {/* Center: Nav pill — single line, no wrap, perfectly aligned */}
            <nav className="hidden lg:flex flex-1 justify-center">
              <div className="flex items-center gap-0.5 bg-[#F6F4EC]/90 rounded-full p-1 border border-black/[0.04] shadow-inner">
                {NAV.map(n=>{
                  const active=page===n.id;
                  return (
                    <button key={n.id} onClick={()=>setPage(n.id)} className={`relative whitespace-nowrap flex-shrink-0 flex items-center gap-1.5 rounded-full px-3.5 py-[7px] text-[13px] font-[600] tracking-[-0.01em] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${active?'bg-white text-ink shadow-[0_2px_10px_rgba(0,0,0,0.06),0_0_0_1px_rgba(0,0,0,0.04)]':'text-muted hover:text-ink hover:bg-white/70'}`}>
                      <span className="text-[12px] leading-none">{n.icon}</span><span className="leading-none">{n.label}</span>
                      {active && <motion.span layoutId="nav-dot" className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-primary" />}
                    </button>
                  );
                })}
              </div>
            </nav>

            {/* Right: Actions — fixed, no wrap */}
            <div className="flex items-center gap-2.5 flex-shrink-0 ml-auto lg:ml-0">
              <div className="hidden md:flex items-center gap-1.5 pl-2 pr-1 py-1 rounded-full bg-growth/10 border border-growth/15 text-[11px] font-semibold text-growth">
                <span className="w-1.5 h-1.5 rounded-full bg-growth animate-pulse"/>Live
              </div>
              <motion.button whileHover={{scale:1.02}} whileTap={{scale:0.96}} onClick={()=>setPage('planner')} className="hidden md:flex items-center gap-1.5 rounded-full bg-[#1E7A46] hover:bg-[#19593a] text-white text-[13px] font-bold px-5 h-9 shadow-[0_4px_14px_rgba(30,122,70,0.28)] transition-all duration-300">Open prototype <span className="text-[14px]">→</span></motion.button>
              <button onClick={()=>setMobileOpen(!mobileOpen)} className="lg:hidden w-9 h-9 grid place-items-center rounded-full bg-white border border-black/10 shadow-sm">☰</button>
            </div>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div initial={{opacity:0,y:-10}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-10}} transition={{duration:0.35, ease:[0.22,1,0.36,1]}} className="lg:hidden sticky top-[76px] z-40 px-3">
            <div className="mx-auto max-w-[1440px] bg-white/95 backdrop-blur-[20px] rounded-[16px] border shadow-[0_12px_32px_rgba(14,59,38,0.12)] p-2 grid grid-cols-2 gap-2">
              {NAV.map(n=>(
                <button key={n.id} onClick={()=>{setPage(n.id); setMobileOpen(false)}} className={`text-left px-3 py-3 rounded-[12px] text-[13px] font-semibold flex items-center gap-2 transition-all ${page===n.id?'bg-[#0E3B26] text-white shadow':'bg-[#F6F4EC] border border-black/5'}`}><span>{n.icon}</span>{n.label}</button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="flex-1">{children}</main>

      <footer className="mx-3 md:mx-6 mt-16 rounded-t-[24px] bg-white border border-black/[0.06] shadow-[0_-8px_32px_rgba(14,59,38,0.04)]">
        <div className="section-pad py-10 text-sm text-muted">
          <div className="flex flex-wrap gap-10 justify-between">
            <div className="max-w-md"><div className="flex items-center gap-2"><div className="w-8 h-8 rounded-lg bg-primaryDeep text-white grid place-items-center font-bold">ফ</div><p className="font-display font-bold text-ink text-[18px]">FosolGhori</p></div><p className="mt-3 leading-relaxed">Plant right. Harvest right. Sell right. Release-grade agritech. All data synthetic, labelled.</p><div className="flex gap-2 mt-4"><span className="px-2.5 py-1 rounded-full bg-sky/10 border border-sky/20 text-sky text-xs">Synthetic</span><span className="px-2.5 py-1 rounded-full bg-ai/10 border border-ai/20 text-ai text-xs">Simulation</span></div></div>
            <div className="flex gap-10 text-[13px]"><div><p className="font-bold text-ink mb-2">Product</p><p className="leading-7">Observatory<br/>Planner<br/>Radar<br/>Lots<br/>Storage</p></div><div><p className="font-bold text-ink mb-2">Info</p><p className="leading-7">SDG 2.3,12.3,2.c<br/>Privacy · Terms<br/>AI disclosure</p></div></div>
          </div>
        </div>
      </footer>
    </div>
  );
};
