import React from 'react';
export const Chip: React.FC<{children: React.ReactNode; variant?: 'default'|'synthetic'|'simulation'|'glut'|'balanced'|'shortage'|'ai'}> = ({children, variant='default'}) => {
  const styles: Record<string,string> = {
    default: 'bg-surface2 border-border text-muted',
    synthetic: 'bg-sky/10 border-sky/30 text-sky',
    simulation: 'bg-ai/10 border-ai/30 text-ai',
    glut: 'bg-glut/10 border-glut/30 text-glut',
    balanced: 'bg-growth/15 border-growth/30 text-[#2e6b1e]',
    shortage: 'bg-harvest/15 border-harvest/30 text-[#7a4a00]',
    ai: 'bg-ai/10 border-ai/20 text-ai'
  };
  return <span className={`chip ${styles[variant]}`}>{children}</span>;
};
export const Card: React.FC<{children: React.ReactNode; className?: string}> = ({children, className=''})=>(
  <div className={`card ${className}`}>{children}</div>
);
export const StatCard: React.FC<{label:string; value:string; sub?:string; trend?:string; icon?:React.ReactNode}> = ({label,value,sub,trend})=>(
  <div className="stat-card">
    <p className="text-xs font-semibold tracking-widest uppercase text-muted">{label}</p>
    <p className="font-display text-[28px] font-bold mt-2 leading-none">{value}</p>
    {sub && <p className="text-sm text-muted mt-1">{sub}</p>}
    {trend && <p className="text-xs mt-2 px-2 py-1 rounded-full bg-growth/15 text-growth border border-growth/20 w-fit">{trend}</p>}
  </div>
);
export const SectionTitle: React.FC<{kicker?:string; title:string; subtitle?:string}> = ({kicker,title,subtitle})=>(
  <div className="max-w-3xl">
    {kicker && <p className="text-xs font-bold tracking-[0.18em] uppercase text-primary mb-3">{kicker}</p>}
    <h2 className="font-display text-[32px] md:text-[40px] font-bold leading-[1.1] tracking-tight">{title}</h2>
    {subtitle && <p className="text-muted mt-3 text-[17px] leading-relaxed">{subtitle}</p>}
  </div>
);
