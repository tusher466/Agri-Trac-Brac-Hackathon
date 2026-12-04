import { useMemo, useState } from 'react';
import { Card, SectionTitle, t, type Lang } from '../components/chrome';
import { BATCHES, CUSTOMERS, IMPACT, PRODUCTS, RESTOCK, ROUTE_STOPS, formatTk, toBnDigits } from '../data/mock';

export function Expiry({ lang, bnDigits }: { lang: Lang; bnDigits: boolean }) {
  const [discount, setDiscount] = useState(10);
  const saved = Math.round(7560 * (discount / 10) * 0.5 + 900);
  const lanes = useMemo(() => ({
    expired: BATCHES.filter((b) => b.risk === 'expired'),
    d7: BATCHES.filter((b) => b.risk === 'd7'),
    d30: BATCHES.filter((b) => b.risk === 'd30'),
    safe: BATCHES.filter((b) => b.risk === 'safe'),
  }), []);
  const prod = (id: string) => PRODUCTS.find((p) => p.id === id)?.nameBn ?? id;
  return (
    <div className="page">
      <h1 style={{ fontSize: 26 }}>⏰ {t(lang, 'মেয়াদ রাডার', 'Expiry Radar')} <span className="demo-chip">Demo data</span></h1>
      {(Object.keys(lanes) as (keyof typeof lanes)[]).map((k) => (
        <div key={k}>
          <SectionTitle lang={lang} bn={k === 'expired' ? 'মেয়াদোত্তীর্ণ' : k === 'd7' ? '৭ দিন' : k === 'd30' ? '৩০ দিন' : 'নিরাপদ'} en={k} />
          {lanes[k].map((b) => (
            <div key={b.id} className={`lane ${k} ${b.expiryDays <= 5 && b.expiryDays >= 0 ? 'breathe' : ''}`} style={{ marginBottom: 8 }}>
              <div className="between"><b>{lang === 'bn' ? prod(b.productId) : prod(b.productId)}</b><span className="mono small">{b.batchNo} · {bnDigits ? toBnDigits(b.qty) : b.qty} {b.unit}</span></div>
              <div className="small muted">{t(lang, `মেয়াদ বাকি ${toBnDigits(b.expiryDays)} দিন`, `Expires in ${b.expiryDays} days`)}</div>
            </div>
          ))}
          {lanes[k].length === 0 && <p className="small muted">{t(lang, 'খালি — ভালো খবর!', 'Empty — good news!')}</p>}
        </div>
      ))}
      <Card>
        <h3>🏷 {t(lang, 'ডিসকাউন্ট সিমুলেটর', 'Discount simulator')}</h3>
        <label className="small" htmlFor="disc">{t(lang, `ছাড়: ${toBnDigits(discount)}%`, `Discount: ${discount}%`)}</label>
        <input id="disc" className="slider" type="range" min={5} max={30} step={5} value={discount} onChange={(e) => setDiscount(Number(e.target.value))} />
        <div className="between" style={{ marginTop: 8 }}><span className="muted small">{t(lang, 'সম্ভাব্য সাশ্রয়', 'Taka saved')}</span><b className="mono" style={{ fontSize: 24, color: '#0B6E4F' }}>{formatTk(saved, bnDigits)}</b></div>
        <button className="btn btn-accent" style={{ width: '100%', marginTop: 8 }} onClick={() => alert(lang === 'bn' ? 'ডেমো: ছাড় প্রয়োগ হয়েছে (সিমুলেটেড)' : 'Demo: discount applied (simulated)')}>{t(lang, 'ছাড় প্রয়োগ করুন', 'Apply discount')}</button>
        <p className="tiny muted">{t(lang, 'কেন: ছাড়ে বিক্রি বাড়ে, বর্জ্য কমে।', 'Why: discount lifts sell-through, cuts waste.')}</p>
      </Card>
    </div>
  );
}

export function Restock({ lang, bnDigits, onSend }: { lang: Lang; bnDigits: boolean; onSend: () => void }) {
  const [qty, setQty] = useState<Record<string, number>>(Object.fromEntries(RESTOCK.map((r) => [r.id, r.suggestedQty])));
  const total = RESTOCK.reduce((s, r) => s + (qty[r.id] ?? 0) * r.price, 0);
  return (
    <div className="page">
      <h1 style={{ fontSize: 26 }}>📦 {t(lang, 'রিস্টক প্ল্যানার', 'Restock Planner')} <span className="demo-chip">Demo data</span></h1>
      {['করিম ট্রেডার্স', 'নিউ মার্কেট সাপ্লাই'].map((d) => (
        <div key={d}>
          <SectionTitle lang={lang} bn={d} en={d} />
          {RESTOCK.filter((r) => r.distributor === d).map((r) => (
            <Card key={r.id}>
              <b>{t(lang, r.productBn, r.productEn)}</b>
              <p className="small muted" style={{ margin: '4px 0' }}>{t(lang, `কেন: ${r.whyBn}`, `Why: ${r.whyEn}`)}</p>
              <div className="between">
                <div className="stepper">
                  <button aria-label="decrease" onClick={() => setQty((q) => ({ ...q, [r.id]: Math.max(0, (q[r.id] ?? 0) - 1) }))}>−</button>
                  <span className="mono"><b>{bnDigits ? toBnDigits(qty[r.id] ?? 0) : qty[r.id]} </b><small>{r.unit}</small></span>
                  <button aria-label="increase" onClick={() => setQty((q) => ({ ...q, [r.id]: (q[r.id] ?? 0) + 1 }))}>+</button>
                </div>
                <span className="mono">{formatTk((qty[r.id] ?? 0) * r.price, bnDigits)}</span>
              </div>
            </Card>
          ))}
        </div>
      ))}
      <Card><div className="between"><span>{t(lang, 'মোট', 'Total')}</span><b className="mono" style={{ fontSize: 22 }}>{formatTk(total, bnDigits)}</b></div>
        <button className="btn btn-primary" style={{ width: '100%', marginTop: 10 }} onClick={onSend}>{t(lang, 'অর্ডার পাঠান', 'Send order')}</button></Card>
    </div>
  );
}

export function Distributor({ lang, bnDigits }: { lang: Lang; bnDigits: boolean }) {
  const totalAmt = ROUTE_STOPS.reduce((s, x) => s + x.amount, 0);
  const pts = ROUTE_STOPS.map((s) => `${s.x},${s.y}`).join(' ');
  return (
    <div className="page">
      <h1 style={{ fontSize: 26 }}>🚚 {t(lang, 'ডিস্ট্রিবিউটর', 'Distributor')} <span className="demo-chip">Demo data</span></h1>
      <Card><div className="between"><b>{t(lang, 'আজকের একত্রিত অর্ডার', 'Consolidated orders')}</b><span className="mono">{formatTk(totalAmt, bnDigits)}</span></div>
        <table className="data" style={{ marginTop: 8 }}><thead><tr><th>{t(lang, 'দোকান', 'Shop')}</th><th>{t(lang, 'বাক্স', 'Boxes')}</th><th>{t(lang, 'টাকা', 'Amount')}</th></tr></thead>
          <tbody>{ROUTE_STOPS.map((s) => <tr key={s.id}><td>{s.shop}<div className="tiny muted">{s.area}</div></td><td className="mono">{bnDigits ? toBnDigits(s.boxes) : s.boxes}</td><td className="mono">{formatTk(s.amount, bnDigits)}</td></tr>)}</tbody></table>
      </Card>
      <SectionTitle lang={lang} bn="অপ্টিমাইজড রুট (১৮ কিমি সাশ্রয়)" en="Optimised route (18 km saved)" />
      <svg className="route-svg" viewBox="0 0 480 420" role="img" aria-label="delivery route">
        <polyline points={pts} fill="none" stroke="#0B6E4F" strokeWidth="4" strokeLinecap="round" className="dash" />
        {ROUTE_STOPS.map((s, i) => (
          <g key={s.id}><circle cx={s.x} cy={s.y} r="14" fill={i === 0 ? '#F4A024' : '#0B6E4F'} /><text x={s.x} y={s.y + 5} textAnchor="middle" fontSize="12" fill="#fff" fontWeight="800">{i + 1}</text>
            <text x={s.x} y={s.y - 20} textAnchor="middle" fontSize="11" fill="currentColor">{s.shop}</text></g>
        ))}
      </svg>
      <p className="small muted">{t(lang, 'অ্যানিমেটেড রুট — naive ক্রমের তুলনায় ১৮ কিমি কম। (সিমুলেটেড)', 'Animated route — 18 km less than naive order. (Simulated)')}</p>
    </div>
  );
}

export function Khata({ lang, bnDigits }: { lang: Lang; bnDigits: boolean }) {
  const total = CUSTOMERS.reduce((s, c) => s + c.balance, 0);
  return (
    <div className="page">
      <h1 style={{ fontSize: 26 }}>📒 {t(lang, 'বাকির খাতা', 'Khata ledger')} <span className="demo-chip">Demo data</span></h1>
      <Card style={{ background: 'var(--surface-2)' }}><div className="between"><span>{t(lang, 'মোট বকেয়া', 'Total outstanding')}</span><b className="mono" style={{ fontSize: 24 }}>{formatTk(total, bnDigits)}</b></div></Card>
      {CUSTOMERS.map((c) => (
        <Card key={c.id}>
          <div className="between"><b>{c.name}</b><span className={`chip ${c.tagEn === 'Regular' ? 'green' : c.tagEn === 'Risky' ? 'red' : 'amber'}`}>{t(lang, c.tag, c.tagEn)}</span></div>
          <div className="between" style={{ marginTop: 6 }}><span className="mono">{formatTk(c.balance, bnDigits)}</span><span className="tiny muted">{t(lang, `${toBnDigits(c.lastPayDaysAgo)} দিন আগে পেমেন্ট`, `paid ${c.lastPayDaysAgo}d ago`)}</span></div>
          <div className="row" style={{ marginTop: 10 }}>
            <button className="btn btn-ghost" onClick={() => alert(t(lang, 'ডেমো: বাকি যোগ (সিমুলেটেড)', 'Demo: add credit (simulated)'))}>+ {t(lang, 'বাকি', 'Give')}</button>
            <button className="btn btn-ghost" onClick={() => alert(t(lang, 'ডেমো: আদায় (সিমুলেটেড)', 'Demo: receive (simulated)'))}>✓ {t(lang, 'আদায়', 'Receive')}</button>
            <button className="btn btn-ghost" onClick={() => alert(t(lang, 'ডেমো: রিমাইন্ডার (সিমুলেটেড)', 'Demo: reminder (simulated)'))}>🔔</button>
          </div>
        </Card>
      ))}
      <Card><b>📊 {t(lang, 'প্রভাব', 'Impact')}</b><div className="grid2" style={{ marginTop: 8 }}>
        <div className="stat"><span className="small muted">{t(lang, 'আদায়', 'Recovered')}</span><b className="mono">{formatTk(IMPACT.bakiRecovered, bnDigits)}</b></div>
        <div className="stat"><span className="small muted">{t(lang, 'স্টকআউট এড়ানো', 'Stockouts avoided')}</span><b className="mono">{bnDigits ? toBnDigits(IMPACT.stockoutDaysAvoided) : IMPACT.stockoutDaysAvoided} {t(lang, 'দিন', 'days')}</b></div>
      </div><p className="tiny muted">{t(lang, 'প্রতিটি সংখ্যা লগড ইভেন্ট থেকে গণনা করা (ডেমোতে সিমুলেটেড)।', 'Every number is computed from logged events (simulated in demo).')}</p></Card>
    </div>
  );
}
