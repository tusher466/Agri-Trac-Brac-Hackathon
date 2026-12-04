import type { ReactNode } from 'react';

export type Lang = 'bn' | 'en';
export type Tab = 'today' | 'stock' | 'expiry' | 'orders' | 'khata' | 'distributor' | 'landing';

export function t(lang: Lang, bn: string, en: string): string {
  return lang === 'bn' ? bn : en;
}

export function ProtoBanner({ lang }: { lang: Lang }) {
  return (
    <div className="proto-banner" role="note" aria-live="polite">
      <span className="dot" aria-hidden="true" />
      <span>{lang === 'bn' ? 'ইন্টার‌্যাক্টিভ প্রোটোটাইপ — সিমুলেটেড ডেটা' : 'Interactive prototype — simulated data'}</span>
    </div>
  );
}

export function TopBar(props: {
  lang: Lang; bnDigits: boolean; theme: 'light' | 'dark';
  onLang: () => void; onDigits: () => void; onTheme: () => void; onHome: () => void;
}) {
  return (
    <div className="topbar">
      <button className="brand" onClick={props.onHome} style={{ border: 0, background: 'none', cursor: 'pointer', color: 'inherit' }} aria-label="DokanPilot home">
        <span className="brand-mark" aria-hidden="true">দো</span>
        <span>DokanPilot <span className="muted small">দোকানপাইলট</span></span>
      </button>
      <span style={{ flex: 1 }} />
      <span className="demo-chip">Demo data</span>
      <div className="seg" role="group" aria-label="settings">
        <button onClick={props.onLang} aria-pressed={props.lang === 'bn'} title="ভাষা / Language">{props.lang === 'bn' ? 'বাং' : 'EN'}</button>
        <button onClick={props.onDigits} aria-pressed={props.bnDigits} title="digits">{props.bnDigits ? '০১২' : '012'}</button>
        <button onClick={props.onTheme} aria-pressed={props.theme === 'dark'} title="theme">{props.theme === 'dark' ? '☾' : '☀'}</button>
      </div>
    </div>
  );
}

const TABS: { id: Tab; bn: string; en: string; icon: string }[] = [
  { id: 'today', bn: 'টুডে', en: 'Today', icon: '🏠' },
  { id: 'stock', bn: 'স্টক', en: 'Stock', icon: '📦' },
  { id: 'orders', bn: 'অর্ডার', en: 'Orders', icon: '🧾' },
  { id: 'khata', bn: 'খাতা', en: 'Khata', icon: '📒' },
  { id: 'distributor', bn: 'ডিলার', en: 'Dealer', icon: '🚚' },
];

export function TabBar({ tab, lang, onTab, onMic }: { tab: Tab; lang: Lang; onTab: (t: Tab) => void; onMic: () => void }) {
  const left = TABS.slice(0, 2);
  const right = TABS.slice(2);
  return (
    <nav className="tabbar" aria-label={lang === 'bn' ? 'প্রধান মেনু' : 'Main menu'}>
      {left.map((x) => (
        <button key={x.id} aria-current={tab === x.id ? 'page' : undefined} onClick={() => onTab(x.id)}>
          <span aria-hidden="true" style={{ fontSize: 20 }}>{x.icon}</span>{t(lang, x.bn, x.en)}
        </button>
      ))}
      <div style={{ display: 'grid', placeItems: 'center' }}>
        <button className="fab" onClick={onMic} aria-label={lang === 'bn' ? 'ভয়েস এন্ট্রি' : 'Voice entry'}>🎙</button>
      </div>
      {right.map((x) => (
        <button key={x.id} aria-current={tab === x.id ? 'page' : undefined} onClick={() => onTab(x.id)}>
          <span aria-hidden="true" style={{ fontSize: 20 }}>{x.icon}</span>{t(lang, x.bn, x.en)}
        </button>
      ))}
    </nav>
  );
}

export function Card({ children, style }: { children: ReactNode; style?: React.CSSProperties }) {
  return <div className="card" style={style}>{children}</div>;
}

export function SectionTitle({ bn, en, lang, right }: { bn: string; en: string; lang: Lang; right?: ReactNode }) {
  return (
    <div className="between" style={{ margin: '18px 2px 10px' }}>
      <h2 style={{ fontSize: 20 }}>{t(lang, bn, en)}</h2>
      {right}
    </div>
  );
}

export function RiskChip({ risk, lang }: { risk: string; lang: Lang }) {
  const map: Record<string, [string, string, string]> = {
    expired: ['red', 'মেয়াদোত্তীর্ণ', 'Expired'],
    d7: ['amber', '৭ দিনের মধ্যে', '≤7 days'],
    d30: ['orange', '৩০ দিনের মধ্যে', '≤30 days'],
    safe: ['green', 'নিরাপদ', 'Safe'],
  };
  const [cls, bn, en] = map[risk] ?? ['blue', risk, risk];
  return <span className={`chip ${cls}`}>{t(lang, bn, en)}</span>;
}
