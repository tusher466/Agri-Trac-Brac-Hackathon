import { useEffect, useState } from 'react';
import { Card, RiskChip, SectionTitle, t, type Lang } from '../components/chrome';
import { BATCHES, IMPACT, PRODUCTS, SALES_SPARK, TODAY_ACTIONS, VOICE_PARSED, VOICE_SCRIPT_BN, formatTk, toBnDigits, type Product } from '../data/mock';

export function Today({ lang, bnDigits, onVoice, onExpiry, onOrders, stockBump }: { lang: Lang; bnDigits: boolean; onVoice: () => void; onExpiry: () => void; onOrders: () => void; stockBump: number }) {
  const hour = new Date().getHours();
  const greet = lang === 'bn' ? (hour < 11 ? 'শুভ সকাল' : hour < 16 ? 'শুভ দুপুর' : hour < 19 ? 'শুভ বিকাল' : 'শুভ সন্ধ্যা') : hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';
  return (
    <div className="page">
      <h1 style={{ fontSize: 28 }}>{greet}, রফিক ভাই 👋</h1>
      <p className="muted small" style={{ marginTop: 2 }}>{t(lang, 'মোহাম্মদপুর · আজকের সারসংক্ষেপ', 'Mohammadpur · Your day at a glance')} <span className="demo-chip">Demo data</span></p>

      <Card style={{ background: 'linear-gradient(135deg,#0B6E4F,#19B37A)', color: '#fff', border: 0 }}>
        <div className="tiny" style={{ opacity: .85 }}>{t(lang, 'আজকের সম্ভাব্য সাশ্রয়', "Today's recoverable impact")}</div>
        <div className="mono countup" style={{ fontSize: 34, fontWeight: 800 }}>{formatTk(5950, bnDigits)}</div>
        <div className="small" style={{ opacity: .9 }}>৳ {t(lang, 'বাঁচান + স্টকআউট এড়ান', 'saved + stockouts avoided')}</div>
      </Card>

      <SectionTitle lang={lang} bn="আজকের ৩টি AI করণীয়" en="Today's 3 AI actions" />
      {TODAY_ACTIONS.map((a, i) => (
        <Card key={a.id}>
          <div className="between">
            <span className="chip blue">{t(lang, `#${toBnDigits(i + 1)} অগ্রাধিকার`, `#${i + 1} priority`)}</span>
            <span className="mono" style={{ fontWeight: 800, color: '#0B6E4F' }}>{formatTk(a.impactTk, bnDigits)}</span>
          </div>
          <h3 style={{ margin: '8px 0 4px' }}>{t(lang, a.titleBn, a.titleEn)}</h3>
          <p className="small muted" style={{ margin: 0 }}>{t(lang, a.detailBn, a.detailEn)}</p>
          <details style={{ marginTop: 8 }}><summary className="small"><b>{t(lang, 'কেন?', 'Why?')}</b></summary><p className="small muted">{t(lang, a.whyBn, a.whyEn)}</p></details>
          <div className="row" style={{ marginTop: 10 }}>
            {a.kind === 'sell-first' && <button className="btn btn-primary" onClick={onExpiry}>{t(lang, 'রাডার দেখুন', 'View radar')}</button>}
            {a.kind === 'discount' && <button className="btn btn-accent" onClick={onExpiry}>{t(lang, 'ছাড় প্রয়োগ', 'Apply discount')}</button>}
            {a.kind === 'reorder' && <button className="btn btn-primary" onClick={onOrders}>{t(lang, 'অর্ডার করুন', 'Order now')}</button>}
          </div>
        </Card>
      ))}

      <SectionTitle lang={lang} bn="আজকের বিক্রি" en="Today's sales" />
      <Card>
        <div className="between"><b className="mono">{formatTk(8420 + stockBump, bnDigits)}</b><span className="small muted">{t(lang, '৭ দিনের ট্রেন্ড', '7-day trend')}</span></div>
        <svg className="spark" viewBox="0 0 140 36" role="img" aria-label="sales sparkline">
          <polyline fill="none" stroke="#0B6E4F" strokeWidth="3" strokeLinecap="round" points={SALES_SPARK.map((v, i) => `${(i * 140) / 6},${36 - v}`).join(' ')} />
        </svg>
        {stockBump > 0 && <p className="small" style={{ color: '#0B6E4F' }}>✅ {t(lang, `ভয়েস বিক্রি যোগ হয়েছে (+${toBnDigits(stockBump)}৳)`, `Voice sale added (+${stockBump}৳)`)} <span className="demo-chip">Demo data</span></p>}
      </Card>

      <SectionTitle lang={lang} bn="দ্রুত কাজ" en="Quick actions" />
      <div className="grid3">
        <button className="btn btn-ghost" onClick={onVoice}>🎙<br />{t(lang, 'বিক্রি', 'Sell')}</button>
        <button className="btn btn-ghost" onClick={onVoice}>📷<br />{t(lang, 'মেমো', 'Memo')}</button>
        <button className="btn btn-ghost" onClick={onExpiry}>⏰<br />{t(lang, 'মেয়াদ', 'Expiry')}</button>
      </div>

      <SectionTitle lang={lang} bn="প্রভাব" en="Impact" right={<span className="demo-chip">Demo data</span>} />
      <div className="grid2">
        <div className="stat"><span className="small muted">{t(lang, 'টাকা বাঁচানো', 'Taka saved')}</span><b className="mono">{formatTk(IMPACT.takaSaved, bnDigits)}</b></div>
        <div className="stat"><span className="small muted">{t(lang, 'খাদ্য বাঁচানো', 'Food saved')}</span><b className="mono">{bnDigits ? toBnDigits(IMPACT.kgSaved) : IMPACT.kgSaved} {t(lang, 'কেজি', 'kg')}</b></div>
      </div>
    </div>
  );
}

export function VoiceSheet({ lang, bnDigits, onClose, onConfirm }: { lang: Lang; bnDigits: boolean; onClose: () => void; onConfirm: (amount: number) => void }) {
  const [typed, setTyped] = useState('');
  const [done, setDone] = useState(false);
  useEffect(() => {
    let i = 0;
    const id = window.setInterval(() => {
      i += 2;
      setTyped(VOICE_SCRIPT_BN.slice(0, i));
      if (i >= VOICE_SCRIPT_BN.length) { window.clearInterval(id); window.setTimeout(() => setDone(true), 500); }
    }, 60);
    return () => window.clearInterval(id);
  }, []);
  return (
    <>
      <div className="scrim" onClick={onClose} />
      <div className="sheet" role="dialog" aria-modal="true" aria-label="voice entry">
        <div className="between"><h2>🎙 {t(lang, 'ভয়েস এন্ট্রি', 'Voice entry')}</h2><span className="demo-chip">Demo data</span></div>
        <div className="wave" aria-hidden="true">{Array.from({ length: 24 }).map((_, i) => <i key={i} style={{ animationDelay: `${i * 0.07}s` }} />)}</div>
        <Card><p style={{ minHeight: 54, margin: 0 }} aria-live="polite">{typed}<span aria-hidden="true">▍</span></p></Card>
        {done && (
          <div style={{ marginTop: 12 }}>
            {VOICE_PARSED.map((p, i) => (
              <div key={p.nameBn} className="card parse-chip" style={{ animationDelay: `${i * 0.15}s` }}>
                <div className="between"><b>{lang === 'bn' ? p.nameBn : p.nameBn}</b><span className="chip green">⦿ {Math.round(p.conf * 100)}%</span></div>
                <div className="row small muted"><span className="chip">{p.qty}</span><span className="mono">{formatTk(p.price, bnDigits)}</span></div>
              </div>
            ))}
            <div className="row" style={{ marginTop: 12 }}>
              <button className="btn btn-primary" style={{ flex: 1 }} onClick={() => onConfirm(920)}>{t(lang, 'নিশ্চিত করুন', 'Confirm')}</button>
              <button className="btn btn-ghost" onClick={onClose}>{t(lang, 'এডিট', 'Edit')}</button>
            </div>
            <p className="tiny muted">{t(lang, 'স্ক্রিপ্টেড ডেমো — কিছুই সেভ হয় না যতক্ষণ না আপনি নিশ্চিত করেন।', 'Scripted demo — nothing saves until you confirm.')}</p>
          </div>
        )}
      </div>
    </>
  );
}

export function Inventory({ lang, bnDigits, query, setQuery }: { lang: Lang; bnDigits: boolean; query: string; setQuery: (s: string) => void }) {
  const q = query.trim().toLowerCase();
  const list: Product[] = PRODUCTS.filter((p) =>
    !q || p.nameBn.includes(query) || p.nameEn.toLowerCase().includes(q) || p.aliases.some((a) => a.includes(q)),
  );
  return (
    <div className="page">
      <h1 style={{ fontSize: 26 }}>{t(lang, 'ইনভেন্টরি', 'Inventory')} <span className="demo-chip">Demo data</span></h1>
      <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={lang === 'bn' ? 'খুঁজুন: sabun / সাবান / চিনি…' : 'Search: sabun / সাবান / sugar…'} aria-label="search" style={{ marginTop: 10 }} />
      <div className="row" style={{ marginTop: 10 }}>
        {['সব', 'স্ট্যাপল', 'স্ন্যাকস', 'কম স্টক'].map((f) => <span key={f} className="chip">{f}</span>)}
      </div>
      <div style={{ marginTop: 12 }}>
        {list.map((p) => (
          <Card key={p.id}>
            <div className="between"><b>{lang === 'bn' ? p.nameBn : p.nameEn}</b><span className="mono">{bnDigits ? toBnDigits(p.stock) : p.stock} {p.unit}</span></div>
            <div className="row" style={{ marginTop: 8 }}>
              {BATCHES.filter((b) => b.productId === p.id).map((b) => <RiskChip key={b.id} risk={b.risk} lang={lang} />)}
              {p.stock <= p.lowAt && <span className="chip red">{t(lang, 'কম স্টক', 'Low')}</span>}
              <span style={{ flex: 1 }} /><span className="mono small muted">৳{p.mrp}</span>
            </div>
          </Card>
        ))}
        {list.length === 0 && <Card><b>{t(lang, 'কিছু পাওয়া যায়নি', 'No matches')}</b><p className="small muted">{t(lang, 'অন্য নামে খুঁজুন।', 'Try another spelling.')}</p></Card>}
      </div>
    </div>
  );
}
