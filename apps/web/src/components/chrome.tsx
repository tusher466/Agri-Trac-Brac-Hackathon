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

      <footer className="mt-20 bg-gradient-to-br from-[#06120D] via-[#0E3B26] to-[#143D23] text-[#EAF5EE] relative overflow-hidden border-t border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(700px_350px_at_15%_0%,rgba(79,209,139,0.14),transparent),radial-gradient(600px_300px_at_85%_10%,rgba(242,169,0,0.12),transparent),radial-gradient(500px_400px_at_50%_100%,rgba(30,122,70,0.10),transparent)]"/>
        <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] bg-[size:32px_32px]"/>
        <div className="relative section-pad py-12">
          <div className="grid md:grid-cols-4 gap-10">
            <div className="md:col-span-1">
              <div className="flex items-center gap-2.5"><div className="w-9 h-9 rounded-xl bg-white text-[#0E3B26] grid place-items-center font-display font-[800] text-[18px] shadow">ফ</div><div><p className="font-display font-bold text-[18px] leading-none">FosolGhori</p><p className="text-[11px] opacity-70 -mt-0.5">ফসলঘড়ি · Release-grade</p></div></div>
              <p className="mt-4 text-[13px] leading-relaxed opacity-80 max-w-[32ch]">Plant right. Harvest right. Sell right. Coordinating harvests across Bangladesh to prevent gluts, cut waste, stabilize prices. All data synthetic, labelled, simulation clearly marked.</p>
              <div className="flex gap-2 mt-5"><span className="px-2.5 py-1 rounded-full bg-white/10 border border-white/15 text-[11px]">Synthetic data</span><span className="px-2.5 py-1 rounded-full bg-[#9A9AFF]/20 border border-white/15 text-[11px]">Simulation</span></div>
              <div className="flex gap-2 mt-5">
                <button onClick={()=>window.open('https://github.com','_blank')} className="w-8 h-8 rounded-full bg-white/10 border border-white/15 grid place-items-center hover:bg-white/20 transition-colors">⌖</button>
                <button onClick={()=>alert('Newsletter mock — synthetic, no real email collected.')} className="w-8 h-8 rounded-full bg-white/10 border border-white/15 grid place-items-center hover:bg-white/20">✉</button>
                <button onClick={()=>setPage('impact')} className="w-8 h-8 rounded-full bg-white/10 border border-white/15 grid place-items-center hover:bg-white/20">↗</button>
              </div>
            </div>
            <div>
              <p className="font-bold text-white text-[13px] tracking-wide">Product — all workable</p>
              <div className="mt-4 grid gap-2 text-[13px]">
                <button onClick={()=>setPage('observatory')} className="text-left opacity-70 hover:opacity-100 hover:text-white transition-all flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-growth"/>Observatory — glut map</button>
                <button onClick={()=>setPage('planner')} className="text-left opacity-70 hover:opacity-100 hover:text-white transition-all flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-growth"/>Plant Planner — voice</button>
                <button onClick={()=>setPage('radar')} className="text-left opacity-70 hover:opacity-100 hover:text-white flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-harvest"/>Price Radar — fan</button>
                <button onClick={()=>setPage('lots')} className="text-left opacity-70 hover:opacity-100 hover:text-white flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-sky"/>Lots & Match — pooled</button>
                <button onClick={()=>setPage('storage')} className="text-left opacity-70 hover:opacity-100 hover:text-white flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-white"/>Storage Map — original BD</button>
                <button onClick={()=>setPage('simlab')} className="text-left opacity-70 hover:opacity-100 hover:text-white flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-ai"/>Simulation Lab</button>
              </div>
            </div>
            <div>
              <p className="font-bold text-white text-[13px] tracking-wide">Info & SDG</p>
              <div className="mt-4 grid gap-2 text-[13px]">
                <button onClick={()=>setPage('impact')} className="text-left opacity-70 hover:opacity-100">SDG 2.3,12.3,2.c — Impact</button>
                <button onClick={()=>alert('Privacy — synthetic data only, no real personal data. k-anon ≥20. Mock.')} className="text-left opacity-70 hover:opacity-100">Privacy · Synthetic only</button>
                <button onClick={()=>alert('Terms — prototype, no real transactions. MIT licensed.')} className="text-left opacity-70 hover:opacity-100">Terms · MIT</button>
                <button onClick={()=>alert('AI disclosure — LLM only as explainer, deterministic fallback, model cards in docs/evals Phase2.')} className="text-left opacity-70 hover:opacity-100">AI disclosure · Explainable</button>
                <button onClick={()=>setPage('marketing')} className="text-left opacity-70 hover:opacity-100">Home · Crop Clock</button>
              </div>
            </div>
            <div>
              <p className="font-bold text-white text-[13px] tracking-wide">Phase 1 status</p>
              <div className="mt-4 p-3 rounded-[12px] bg-white/10 border border-white/15 text-[11px] leading-relaxed">
                <p>Phase 1 only — static frontend + docs before Dec 11 12PM Asia/Dhaka per rulebook.</p><p className="mt-2 opacity-70">Backend, DB, API, ML, sim work begins Dec 11. No api/ml/sim/database folders now.</p>
                <button onClick={()=>setPage('impact')} className="mt-3 w-full rounded-full bg-white text-[#0E3B26] text-[11px] font-bold py-2 hover:bg-[#F6F4EC] transition-colors">See Impact → backend preview</button>
              </div>
              <p className="text-[10px] opacity-50 mt-4">© 2026 FosolGhori Team · MIT · Built with Manrope, Hind Siliguri, Bricolage Grotesque, JetBrains Mono · Framer Motion</p>
            </div>
          </div>
          <div className="mt-10 pt-6 border-t border-white/10 flex flex-wrap justify-between gap-3 text-[11px] opacity-60">
            <span>Plant right. Harvest right. Sell right. — ঠিক ফসল, ঠিক সময়, ঠিক দাম।</span><span>All data synthetic & labelled · Simulation labelled · No real farmer data</span>
          </div>
        </div>
      </footer>
    </div>
  );
};
