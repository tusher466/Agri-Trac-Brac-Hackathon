import { useState } from 'react';
import { ProtoBanner, TabBar, TopBar, t, type Lang, type Tab } from './components/chrome';
import Landing from './screens/Landing';
import { Inventory, Today, VoiceSheet } from './screens/core';
import { Distributor, Expiry, Khata, Restock } from './screens/more';
import './styles.css';

export default function App() {
  const [route, setRoute] = useState<'landing' | 'app'>('landing');
  const [tab, setTab] = useState<Tab>('today');
  const [lang, setLang] = useState<Lang>('bn');
  const [bnDigits, setBnDigits] = useState(true);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [voiceOpen, setVoiceOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [stockBump, setStockBump] = useState(0);
  const [toast, setToast] = useState<string | null>(null);
  const [orderDone, setOrderDone] = useState(false);

  function showToast(s: string) {
    setToast(s);
    window.setTimeout(() => setToast(null), 2600);
  }

  function openApp(t0: Tab = 'today') {
    setTab(t0);
    setRoute('app');
  }

  return (
    <div data-theme={theme} lang={lang}>
      <a className="skip" href="#main">{t(lang, 'মূল কনটেন্টে যান', 'Skip to content')}</a>
      <ProtoBanner lang={lang} />
      {route === 'landing' ? (
        <div className="shell desktop">
          <TopBar lang={lang} bnDigits={bnDigits} theme={theme}
            onLang={() => setLang((l) => (l === 'bn' ? 'en' : 'bn'))}
            onDigits={() => setBnDigits((v) => !v)}
            onTheme={() => setTheme((x) => (x === 'light' ? 'dark' : 'light'))}
            onHome={() => setRoute('landing')} />
          <main id="main"><Landing lang={lang} onTry={() => openApp('today')} /></main>
          <footer className="small muted" style={{ padding: 16, textAlign: 'center' }}>
            DokanPilot · MIT · {t(lang, 'সব ডেটা সিমুলেটেড · AI-ছবি লেবেলযুক্ত', 'All data simulated · AI images labelled')} · Phase 1
          </footer>
        </div>
      ) : (
        <div className="shell">
          <TopBar lang={lang} bnDigits={bnDigits} theme={theme}
            onLang={() => setLang((l) => (l === 'bn' ? 'en' : 'bn'))}
            onDigits={() => setBnDigits((v) => !v)}
            onTheme={() => setTheme((x) => (x === 'light' ? 'dark' : 'light'))}
            onHome={() => setRoute('landing')} />
          <main id="main">
            {tab === 'today' && <Today lang={lang} bnDigits={bnDigits} stockBump={stockBump}
              onVoice={() => setVoiceOpen(true)} onExpiry={() => setTab('expiry')} onOrders={() => setTab('orders')} />}
            {tab === 'stock' && <Inventory lang={lang} bnDigits={bnDigits} query={query} setQuery={setQuery} />}
            {tab === 'expiry' && <Expiry lang={lang} bnDigits={bnDigits} />}
            {tab === 'orders' && <Restock lang={lang} bnDigits={bnDigits} onSend={() => { setOrderDone(true); showToast(lang === 'bn' ? 'অর্ডার পাঠানো হয়েছে ✓' : 'Order sent ✓'); }} />}
            {tab === 'khata' && <Khata lang={lang} bnDigits={bnDigits} />}
            {tab === 'distributor' && <Distributor lang={lang} bnDigits={bnDigits} />}
            {tab === 'landing' && <Today lang={lang} bnDigits={bnDigits} stockBump={stockBump} onVoice={() => setVoiceOpen(true)} onExpiry={() => setTab('expiry')} onOrders={() => setTab('orders')} />}
          </main>
          {/* secondary nav for expiry/orders on desktop-width phones */}
          <div className="row" style={{ padding: '0 16px', gap: 8 }}>
            <button className="btn btn-ghost small" style={{ minHeight: 40 }} onClick={() => setTab('expiry')}>⏰ {t(lang, 'রাডার', 'Radar')}</button>
            <button className="btn btn-ghost small" style={{ minHeight: 40 }} onClick={() => setRoute('landing')}>🌐 {t(lang, 'ল্যান্ডিং', 'Landing')}</button>
          </div>
          <TabBar tab={tab} lang={lang} onTab={setTab} onMic={() => setVoiceOpen(true)} />
        </div>
      )}
      {voiceOpen && <VoiceSheet lang={lang} bnDigits={bnDigits}
        onClose={() => setVoiceOpen(false)}
        onConfirm={(amt) => { setVoiceOpen(false); setStockBump((s) => s + amt); setTab('today'); setRoute('app'); showToast(lang === 'bn' ? 'বিক্রি নিশ্চিত ✓ স্টক আপডেট' : 'Sale confirmed ✓ stock updated'); }} />}
      {orderDone && (
        <>
          <div className="scrim" onClick={() => setOrderDone(false)} />
          <div className="sheet" role="dialog" aria-modal="true" style={{ textAlign: 'center' }}>
            <svg width="72" height="72" viewBox="0 0 72 72"><circle cx="36" cy="36" r="32" fill="none" stroke="#0B6E4F" strokeWidth="4" /><path className="checkdraw" d="M22 37l10 10 18-20" fill="none" stroke="#0B6E4F" strokeWidth="5" strokeLinecap="round" /></svg>
            <h2>{t(lang, 'অর্ডার পাঠানো হয়েছে!', 'Order sent!')}</h2>
            <p className="muted small">{t(lang, 'করিম ট্রেডার্স আগামীকাল সকাল ৯টায় ডেলিভারি দেবে। (সিমুলেটেড)', 'Karim Traders will deliver tomorrow 9 AM. (Simulated)')}</p>
            <button className="btn btn-primary" style={{ width: '100%', marginTop: 12 }} onClick={() => { setOrderDone(false); setTab('distributor'); }}>{t(lang, 'ডিস্ট্রিবিউটর ভিউ দেখুন', 'View distributor')}</button>
          </div>
        </>
      )}
      {toast && <div className="toast" role="status">{toast}</div>}
    </div>
  );
}
