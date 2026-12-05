import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
type Page='marketing'|'observatory'|'planner'|'simlab'|'radar'|'lots'|'storage'|'impact';
const NAV:{id:Page;label:string;bn:string;icon:string}[]=[
  {id:'marketing',label:'Home',bn:'হোম',icon:'⌖'},
  {id:'observatory',label:'Observatory',bn:'পর্যবেক্ষণ',icon:'◍'},
  {id:'planner',label:'Plant Planner',bn:'আবাদ',icon:'🌱'},
  {id:'simlab',label:'Simulation Lab',bn:'সিমুলেশন',icon:'◐'},
  {id:'radar',label:'Price Radar',bn:'রাডার',icon:'◑'},
  {id:'lots',label:'Lots & Match',bn:'লট',icon:'▣'},
  {id:'storage',label:'Storage Map',bn:'হিমাগার',icon:'❄'},
  {id:'impact',label:'Impact',bn:'প্রভাব',icon:'↗'},
];

export const Chrome: React.FC<{page:Page; setPage:(p:Page)=>void; children:React.ReactNode}> = ({page,setPage,children})=>{
  const [mobileOpen,setMobileOpen]=useState(false);
  const [scrolled,setScrolled]=useState(false);
  useEffect(()=>{const h=()=>setScrolled(window.scrollY>10); window.addEventListener('scroll',h); return ()=>window.removeEventListener('scroll',h)},[]);
  return (
    <div className="min-h-screen flex flex-col bg-[radial-gradient(1200px_600px_at_0%_0%,rgba(30,122,70,.08),transparent),radial-gradient(800px_400px_at_100%_0%,rgba(242,169,0,.06),transparent)]">
      {/* Professional single banner — required per Phase1 spec but polished */}
      <div className="sticky top-0 z-[101] w-full bg-[#0E3B26] text-white">
        <div className="section-pad flex items-center justify-between py-2.5 text-[11.5px] tracking-wide">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-2 font-semibold">
              <span className="relative flex h-2.5 w-2.5"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-harvest opacity-75"/><span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-harvest"/></span>
              Interactive prototype · synthetic data · Simulation labelled
            </span>
            <span className="hidden md:flex items-center gap-2 ml-4 pl-4 border-l border-white/20">
              <span className="px-2 py-0.5 rounded-full bg-white/10 border border-white/15 text-[10px]">Synthetic</span>
              <span className="px-2 py-0.5 rounded-full bg-ai/20 border border-white/15 text-[10px]">Simulation</span>
            </span>
          </div>
          <div className="flex items-center gap-3 text-white/70">
            <span className="hidden lg:inline">BN / EN · Voice-ready · Offline-first · k-anon ≥20</span>
            <span className="w-px h-3 bg-white/20 hidden lg:inline-block"/>
            <span className="text-white/90">Dec 05 · Phase 1</span>
          </div>
        </div>
      </div>

      {/* Glass nav — polished */}
      <header className={`sticky top-[36px] z-50 transition-all duration-300 ${scrolled?'py-2':'py-3.5'}`}>
        <div className="section-pad">
          <div className={`mx-auto flex items-center justify-between rounded-[16px] border px-5 py-3 backdrop-blur-[16px] shadow-[0_8px_32px_rgba(14,59,38,.12),0_1px_0_rgba(255,255,255,.6)_inset] ${scrolled?'bg-white/85 border-black/5':'bg-white/70 border-white/60'}`}>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-[12px] bg-gradient-to-br from-primaryDeep to-primary text-white grid place-items-center font-display font-bold text-[20px] shadow-soft">ফ</div>
              <div>
                <p className="font-display font-[800] leading-none text-[19px] tracking-tight">FosolGhori</p>
                <p className="text-[11px] text-muted -mt-0.5 font-medium tracking-wide">ফসলঘড়ি — ঠিক ফসল, ঠিক সময়, ঠিক দাম</p>
              </div>
            </div>
            <nav className="hidden lg:flex items-center gap-1 bg-[#F6F4EC]/80 rounded-full p-1 border border-black/[0.04]">
              {NAV.map(n=>(
                <button key={n.id} onClick={()=>setPage(n.id)} className={`relative px-4 py-1.5 rounded-full text-[13px] font-semibold transition-all flex items-center gap-1.5 ${page===n.id?'bg-white shadow-[0_2px_8px_rgba(0,0,0,.08)] text-ink border border-black/5':'text-muted hover:text-ink hover:bg-white/60'}`}>
                  <span className="text-[11px]">{n.icon}</span>{n.label}
                </button>
              ))}
            </nav>
            <div className="flex items-center gap-2">
              <div className="hidden md:flex items-center gap-2 mr-2 text-[11px] text-muted">
                <span className="w-2 h-2 rounded-full bg-growth animate-pulse"/>Live
              </div>
              <button onClick={()=>setPage('planner')} className="btn-primary text-[13px] py-2.5 px-4 rounded-full hidden md:flex">Open prototype →</button>
              <button onClick={()=>setMobileOpen(!mobileOpen)} className="lg:hidden w-10 h-10 grid place-items-center rounded-full border border-border bg-white shadow-sm">☰</button>
            </div>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div initial={{opacity:0,y:-8}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-8}} className="lg:hidden sticky top-[90px] z-40 section-pad">
            <div className="glass rounded-[16px] p-3 grid grid-cols-2 gap-2 shadow-glass">
              {NAV.map(n=>(
                <button key={n.id} onClick={()=>{setPage(n.id); setMobileOpen(false)}} className={`text-left px-3.5 py-3 rounded-[12px] text-sm flex items-center gap-2 ${page===n.id?'bg-primaryDeep text-white':'bg-surface2 border border-border'}`}><span>{n.icon}</span>{n.label}<span className="text-[10px] opacity-60 ml-auto">{n.bn}</span></button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="flex-1">{children}</main>

      <footer className="section-pad py-12 border-t border-border/60 mt-16 text-sm text-muted bg-white/40 backdrop-blur">
        <div className="flex flex-wrap gap-10 justify-between">
          <div className="max-w-md">
            <div className="flex items-center gap-2"><div className="w-8 h-8 rounded-lg bg-primaryDeep text-white grid place-items-center font-bold">ফ</div><p className="font-display font-bold text-ink text-[18px]">FosolGhori</p></div>
            <p className="mt-3 leading-relaxed">Plant right. Harvest right. Sell right. Coordinating harvests across Bangladesh to prevent gluts, reduce waste, stabilize prices. All data is synthetic and labelled. Built as release-grade agritech flagship.</p>
            <div className="flex gap-2 mt-4"><span className="px-2.5 py-1 rounded-full bg-sky/10 border border-sky/20 text-sky text-xs">Synthetic data</span><span className="px-2.5 py-1 rounded-full bg-ai/10 border border-ai/20 text-ai text-xs">Simulation</span></div>
          </div>
          <div className="flex gap-12 text-[13px]">
            <div><p className="font-bold text-ink mb-2">Product</p><p className="leading-7">Observatory<br/>Plant Planner<br/>Price Radar<br/>Lot Builder<br/>Storage Exchange</p></div>
            <div><p className="font-bold text-ink mb-2">Company</p><p className="leading-7">SDG 2.3, 12.3, 2.c<br/>Privacy · Terms<br/>AI disclosure<br/>Changelog</p></div>
            <div><p className="font-bold text-ink mb-2">Phase</p><p className="leading-6 text-xs">Phase 1 only before Dec 11 12PM Asia/Dhaka — static prototype + docs. Backend, ML, sim begins Dec 11 per rulebook.</p></div>
          </div>
        </div>
      </footer>
    </div>
  );
};
