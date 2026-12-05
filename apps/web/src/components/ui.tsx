import React from 'react';
import { motion } from 'framer-motion';

type Variant = 'default'|'synthetic'|'simulation'|'glut'|'balanced'|'shortage'|'ai';

const variantMeta: Record<Variant,{icon:string; label:string}> = {
  default: {icon:'•', label:''},
  synthetic: {icon:'◈', label:'Synthetic'},
  simulation: {icon:'✦', label:'Simulation'},
  glut: {icon:'▲', label:'Glut'},
  balanced: {icon:'●', label:'Balanced'},
  shortage: {icon:'⬢', label:'Shortage'},
  ai: {icon:'✦', label:'AI'},
};

export const Chip: React.FC<{children: React.ReactNode; variant?: Variant}> = ({children, variant='default'}) => {
  const base = "inline-flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-semibold tracking-wide border backdrop-blur transition-all duration-300";
  const styles: Record<Variant,string> = {
    // Different shape per variant — professional, not all pills
    default: "bg-white border-black/10 text-muted rounded-lg shadow-sm hover:border-black/15 hover:shadow",
    synthetic: "bg-[#EFF6FF] border-[#93C5FD]/40 text-[#1D4ED8] rounded-[10px] border-dashed shadow-[0_2px_8px_rgba(59,130,246,0.08)] hover:bg-[#DBEAFE]",
    simulation: "bg-[#F5F3FF] border-[#A78BFA]/30 text-[#5B5BF0] rounded-full shadow-[0_2px_12px_rgba(91,91,240,0.12)] hover:shadow-[0_4px_16px_rgba(91,91,240,0.18)]",
    glut: "bg-[#FFF1F1] border-[#FECACA] text-[#D9593B] rounded-[4px_12px_12px_4px] border-l-[3px] border-l-[#D9593B] shadow-sm hover:bg-[#FFEBEB]",
    balanced: "bg-[#ECFDF5] border-[#6EE7B7]/40 text-[#0E3B26] rounded-[16px_6px_16px_6px] shadow-[0_2px_8px_rgba(16,122,70,0.08)] hover:rounded-[6px_16px_6px_16px]",
    shortage: "bg-[#FFFBEB] border-[#FCD34D]/50 text-[#92400E] rounded-[12px_0px_12px_0px] border-dotted hover:bg-[#FEF3C7]",
    ai: "bg-gradient-to-br from-[#F5F3FF] to-[#EDE9FE] border-[#C4B5FD]/40 text-[#5B5BF0] rounded-[12px] shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_2px_8px_rgba(91,91,240,0.10)] hover:shadow-[0_4px_16px_rgba(91,91,240,0.16)]",
  };
  const meta = variantMeta[variant];
  return (
    <motion.span whileHover={{y:-1, scale:1.02}} whileTap={{scale:0.98}} className={`${base} ${styles[variant]}`}>
      <span className="text-[10px] leading-none">{meta.icon}</span>
      <span className="leading-none">{children}</span>
    </motion.span>
  );
};

export const Card: React.FC<{children: React.ReactNode; className?: string; hover?: boolean}> = ({children, className='', hover})=>(
  <motion.div whileHover={hover?{y:-3, boxShadow:"0 20px 40px rgba(14,59,38,.12)"}:undefined} transition={{type:"spring", stiffness:320, damping:28}} className={`card ${className} transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]`}>{children}</motion.div>
);

export const StatCard: React.FC<{label:string; value:string; sub?:string; trend?:string}> = ({label,value,sub,trend})=>{
  // Varied shapes for stat cards too — not all same oval
  const shape = label.includes('Taka') ? 'rounded-[16px_6px_16px_6px]' : label.includes('Waste') ? 'rounded-[20px]' : label.includes('Volatility') ? 'rounded-[12px_20px_12px_20px]' : 'rounded-[12px]';
  return (
    <div className={`stat-card group relative overflow-hidden ${shape} border border-black/5 shadow-[0_4px_16px_rgba(0,0,0,0.04)]`}>
      <div className="absolute inset-0 bg-gradient-to-br from-white via-white to-[#F6F4EC]/70 opacity-0 group-hover:opacity-100 transition-opacity duration-500"/>
      <div className="relative">
        <p className="text-[10px] font-bold tracking-[0.16em] uppercase text-muted">{label}</p>
        <p className="font-display text-[24px] font-[800] mt-2 leading-none tracking-tight">{value}</p>
        {sub && <p className="text-[11px] text-muted mt-1.5 leading-snug">{sub}</p>}
        {trend && <motion.p initial={{scale:0.9, opacity:0}} whileInView={{scale:1, opacity:1}} className="text-[10px] mt-3 px-2.5 py-1 rounded-full bg-growth/10 text-growth border border-growth/20 w-fit font-semibold">{trend}</motion.p>}
      </div>
    </div>
  );
};

export const SectionTitle: React.FC<{kicker?:string; title:string; subtitle?:string}> = ({kicker,title,subtitle})=>(
  <motion.div initial={{opacity:0,y:14}} whileInView={{opacity:1,y:0}} viewport={{once:true, margin:"-80px"}} transition={{duration:0.7, ease:[0.22,1,0.36,1]}} className="max-w-[760px]">
    {kicker && <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-primary mb-3 flex items-center gap-2"><span className="w-7 h-px bg-primary"/> {kicker}</p>}
    <h2 className="font-display text-[30px] md:text-[44px] font-[800] leading-[1.02] tracking-[-0.02em]">{title}</h2>
    {subtitle && <p className="text-muted mt-4 text-[16px] md:text-[17px] leading-relaxed max-w-[60ch]">{subtitle}</p>}
  </motion.div>
);
