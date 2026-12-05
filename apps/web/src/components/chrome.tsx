import { useState } from 'react';
import { motion } from 'framer-motion';
type Page='marketing'|'observatory'|'planner'|'simlab'|'radar'|'lots'|'storage'|'impact';
const NAV:{id:Page;label:string;bn:string}[]=[
  {id:'marketing',label:'Home',bn:'হোম'},{id:'observatory',label:'Observatory',bn:'পর্যবেক্ষণ'},{id:'planner',label:'Plant Planner',bn:'আবাদ পরিকল্পনা'},{id:'simlab',label:'Simulation Lab',bn:'সিমুলেশন'},{id:'radar',label:'Price Radar',bn:'দামের রাডার'},{id:'lots',label:'Lots & Match',bn:'লট ও ম্যাচ'},{id:'storage',label:'Storage Map',bn:'হিমাগার'},{id:'impact',label:'Impact',bn:'প্রভাব'},
];
export const Chrome: React.FC<{page:Page; setPage:(p:Page)=>void; children:React.ReactNode}> = ({page,setPage,children})=>{
  const [mobileOpen,setMobileOpen]=useState(false);
  return (
    <div className="min-h-screen flex flex-col">
      <div className="sticky top-0 z-[100] bg-primaryDeep text-white text-[12px] font-semibold tracking-wide px-4 py-2 flex justify-between items-center">
        <span className="flex items-center gap-2"><span className="inline-block w-2 h-2 rounded-full bg-harvest animate-pulse" />Interactive prototype · synthetic data · Simulation labelled</span>
        <span className="hidden md:inline opacity-70">BN / EN · Voice-ready · Offline-first</span>
      </div>
      <header className="sticky top-[28px] z-50 glass px-6 md:px-10 lg:px-16 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3"><div className="w-9 h-9 rounded-xl bg-primaryDeep text-white grid place-items-center font-display font-bold text-[18px]">ফ</div><div><p className="font-display font-bold leading-none text-[18px] tracking-tight">FosolGhori</p><p className="text-[11px] text-muted -mt-0.5">ফসলঘড়ি — ঠিক ফসল, ঠিক সময়, ঠিক দাম</p></div></div>
        <nav className="hidden lg:flex items-center gap-1 bg-surface2 rounded-full p-1 border border-border">
          {NAV.map(n=><button key={n.id} onClick={()=>setPage(n.id)} className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition-all ${page===n.id?'bg-surface shadow-sm text-ink':'text-muted hover:text-ink'}`}>{n.label}</button>)}
        </nav>
        <div className="flex items-center gap-2"><button className="btn-primary text-sm py-2">Open prototype</button><button onClick={()=>setMobileOpen(!mobileOpen)} className="lg:hidden w-9 h-9 grid place-items-center rounded-full border border-border bg-surface">☰</button></div>
      </header>
      {mobileOpen && <motion.div initial={{opacity:0,y:-10}} animate={{opacity:1,y:0}} className="lg:hidden glass mx-4 mt-2 rounded-xl p-3 grid grid-cols-2 gap-2 z-40">{NAV.map(n=><button key={n.id} onClick={()=>{setPage(n.id); setMobileOpen(false)}} className={`text-left px-3 py-2 rounded-lg text-sm ${page===n.id?'bg-primary text-white':'bg-surface2'}`}>{n.label} <span className="text-xs opacity-60">/ {n.bn}</span></button>)}</motion.div>}
      <main className="flex-1">{children}</main>
      <footer className="section-pad py-10 border-t border-border mt-10 text-sm text-muted"><div className="flex flex-wrap gap-8 justify-between"><div><p className="font-display font-bold text-ink text-lg">FosolGhori</p><p className="mt-1 max-w-md">Plant right. Harvest right. Sell right. Coordinating harvests across Bangladesh to prevent gluts, reduce waste, stabilize prices. All data is synthetic and labelled.</p></div><div className="flex gap-10"><div><p className="font-semibold text-ink">Product</p><p>Observatory<br/>Planner<br/>Radar</p></div><div><p className="font-semibold text-ink">Disclosures</p><p>Synthetic data<br/>Simulation<br/>AI disclosure</p></div></div></div></footer>
    </div>
  );
};
