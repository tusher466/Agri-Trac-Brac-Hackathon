import React from 'react';
import { motion } from 'framer-motion';

export const Chip: React.FC<{children: React.ReactNode; variant?: 'default'|'synthetic'|'simulation'|'glut'|'balanced'|'shortage'|'ai'}> = ({children, variant='default'}) => {
  const styles: Record<string,string> = {
    default: 'bg-white border-black/8 text-muted shadow-sm',
    synthetic: 'bg-sky/10 border-sky/20 text-sky',
    simulation: 'bg-ai/10 border-ai/20 text-ai',
    glut: 'bg-[#FFF1EF] border-glut/20 text-glut',
    balanced: 'bg-[#EEF6EE] border-growth/20 text-[#1d4e24]',
    shortage: 'bg-[#FFF7E6] border-harvest/20 text-[#7a4a00]',
    ai: 'bg-ai/10 border-ai/20 text-ai'
  };
  return <span className={`chip ${styles[variant]} backdrop-blur`}>{children}</span>;
};

export const Card: React.FC<{children: React.ReactNode; className?: string; hover?: boolean}> = ({children, className='', hover})=>(
  <motion.div whileHover={hover?{y:-2, boxShadow:"0 16px 32px rgba(14,59,38,.10)"}:undefined} transition={{type:"spring", stiffness:320, damping:28}} className={`card ${className}`}>{children}</motion.div>
);

export const StatCard: React.FC<{label:string; value:string; sub?:string; trend?:string}> = ({label,value,sub,trend})=>(
  <div className="stat-card group relative overflow-hidden">
    <div className="absolute inset-0 bg-gradient-to-br from-white to-[#F6F4EC]/60 opacity-0 group-hover:opacity-100 transition-opacity"/>
    <div className="relative">
      <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-muted">{label}</p>
      <p className="font-display text-[26px] font-[800] mt-2 leading-none tracking-tight">{value}</p>
      {sub && <p className="text-[12px] text-muted mt-1 leading-snug">{sub}</p>}
      {trend && <motion.p initial={{scale:0.9}} whileInView={{scale:1}} className="text-[11px] mt-3 px-2.5 py-1 rounded-full bg-growth/10 text-growth border border-growth/20 w-fit font-semibold">{trend}</motion.p>}
    </div>
  </div>
);

export const SectionTitle: React.FC<{kicker?:string; title:string; subtitle?:string}> = ({kicker,title,subtitle})=>(
  <motion.div initial={{opacity:0,y:12}} whileInView={{opacity:1,y:0}} viewport={{once:true, margin:"-80px"}} transition={{duration:0.6, ease:[0.22,1,0.36,1]}} className="max-w-[720px]">
    {kicker && <p className="text-[11px] font-bold tracking-[0.18em] uppercase text-primary mb-3 flex items-center gap-2"><span className="w-6 h-px bg-primary"/> {kicker}</p>}
    <h2 className="font-display text-[30px] md:text-[42px] font-[800] leading-[1.05] tracking-tight">{title}</h2>
    {subtitle && <p className="text-muted mt-4 text-[16px] md:text-[17px] leading-relaxed">{subtitle}</p>}
  </motion.div>
);

export const MagneticButton: React.FC<{children:React.ReactNode; variant?:'primary'|'secondary'; onClick?:()=>void; className?:string}> = ({children, variant='primary', onClick, className=''})=>{
  return (
    <motion.button whileHover={{scale:1.02}} whileTap={{scale:0.97}} onClick={onClick} className={`${variant==='primary'?'btn-primary':'btn-secondary'} ${className} relative overflow-hidden group`}>
      <span className="relative z-10">{children}</span>
      <span className="absolute inset-0 bg-gradient-to-r from-primaryDeep to-primary opacity-0 group-hover:opacity-100 transition-opacity"/>
    </motion.button>
  );
};
