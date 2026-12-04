import { Card, t, type Lang } from '../components/chrome';

export default function Landing({ lang, onTry }: { lang: Lang; onTry: () => void }) {
  return (
    <div className="page nav-landing">
      <div className="hero">
        <div className="aurora" aria-hidden="true" />
        <div className="landing-grid two" style={{ position: 'relative' }}>
          <div>
            <span className="chip green">SDG 12.3 · SDG 8.3</span>
            <h1 className="display" style={{ fontSize: 44, margin: '12px 0' }}>
              {t(lang, 'আপনার দোকানের এআই ম্যানেজার', "Your dokan's AI manager")}
            </h1>
            <p className="muted" style={{ fontSize: 18 }}>
              {t(lang,
                'মুখে বলুন, ছবি তুলুন — স্টক, মেয়াদ, বাকি আর অর্ডার সব আপডেট। প্রতিদিন সকালে কী আগে বেচবেন, কী ছাড় দেবেন, কতটুকু অর্ডার করবেন — DokanPilot বলে দেবে।',
                'Speak a sale, snap a memo — stock, expiry, credit and orders update. Every morning DokanPilot tells you what to sell first, what to discount, and how much to reorder.')}
            </p>
            <div className="row" style={{ marginTop: 16 }}>
              <button className="btn btn-primary" onClick={onTry}>{t(lang, 'প্রোটোটাইপ চেষ্টা করুন', 'Try the prototype')}</button>
              <span className="demo-chip">Demo data</span>
            </div>
            <p className="tiny muted" style={{ marginTop: 10 }}>
              {t(lang, 'পরিসংখ্যান যাচাইাধীন — উৎস সংগ্রহ করা হচ্ছে (to be sourced)।', 'Impact statistics are placeholders — to be sourced from field interviews.')}
            </p>
          </div>
          <div className="phone" aria-label="product mock">
            <div className="between"><b>{t(lang, 'আজকের করণীয়', "Today's actions")}</b><span className="chip green">৳৫,৯৫০</span></div>
            <div className="card" style={{ marginTop: 10 }}><b>🔥 {t(lang, 'আগে বেচুন', 'Sell first')}</b><div className="small muted">{t(lang, 'গ্লুকোজ বিস্কুট · ৫ দিন বাকি', 'Glucose biscuit · 5 days left')}</div></div>
            <div className="card"><b>🏷 {t(lang, '১০% ছাড়', '10% off')}</b><div className="small muted">{t(lang, 'গুঁড়ো দুধ · ৳১,৮৯০ বাঁচান', 'Milk powder · save ৳1,890')}</div></div>
            <div className="card"><b>📦 {t(lang, 'অর্ডার পাঠান', 'Send order')}</b><div className="small muted">{t(lang, 'করিম ট্রেডার্স · ১ ট্যাপ', 'Karim Traders · 1 tap')}</div></div>
          </div>
        </div>
      </div>

      <div className="landing-grid three" style={{ marginTop: 16 }}>
        {[
          ['🗣', lang === 'bn' ? 'বলুন বা ছবি তুলুন' : 'Speak or snap', lang === 'bn' ? 'বাংলা ভয়েস ও মেমো ছবি থেকে স্টক আপডেট' : 'Bangla voice & memo photos update stock'],
          ['⏰', lang === 'bn' ? 'মেয়াদ রাডার' : 'Expiry radar', lang === 'bn' ? 'FEFO ব্যাচ ট্র্যাকিং, আগে বেচুন' : 'FEFO batch tracking, sell-first'],
          ['🚚', lang === 'bn' ? '১ ট্যাপে অর্ডার' : '1-tap order', lang === 'bn' ? 'ডিস্ট্রিবিউটর রুটসহ ডেলিভারি' : 'Distributor delivery with route'],
        ].map(([i, h, p]) => (
          <Card key={h}><div style={{ fontSize: 28 }}>{i}</div><h3 style={{ margin: '8px 0' }}>{h}</h3><p className="muted small" style={{ margin: 0 }}>{p}</p></Card>
        ))}
      </div>

      <Card>
        <h2>{t(lang, 'তিন পক্ষের মূল্য', 'Three-sided value')}</h2>
        <div className="landing-grid three">
          <div><h3>🏪 {t(lang, 'দোকান', 'Shop')}</h3><p className="small muted">{t(lang, 'মেয়াদোত্তীর্ণ কমান, স্টকআউট এড়ান, বাকি আদায় করুন।', 'Cut expiry waste, avoid stockouts, recover credit.')}</p></div>
          <div><h3>🚚 {t(lang, 'ডিস্ট্রিবিউটর', 'Distributor')}</h3><p className="small muted">{t(lang, 'একত্রিত চাহিদা ও অপ্টিমাইজড রুট।', 'Consolidated demand and optimised routes.')}</p></div>
          <div><h3>🏭 {t(lang, 'ব্র্যান্ড', 'Brand')}</h3><p className="small muted">{t(lang, 'অজ্ঞাতকৃত সেল-থ্রু ও মেয়াদ হটস্পট।', 'Anonymised sell-through and expiry hotspots.')}</p></div>
        </div>
      </Card>

      <Card>
        <h2>{t(lang, 'মূল্য পরিকল্পনা', 'Pricing')}</h2>
        <div className="landing-grid three">
          {[['Free', '৳০', lang === 'bn' ? '৫০ SKU পর্যন্ত' : 'Up to 50 SKUs'], ['Pro', '৳৩৯৯/মাস', lang === 'bn' ? 'সম্পূর্ণ AI + রাডার' : 'Full AI + radar'], ['Distributor', '৳২,৯৯৯/মাস', lang === 'bn' ? 'রুট + কালেকশন' : 'Routes + collections']].map(([n, p, d]) => (
            <div key={n} className="stat"><b>{n}</b><div className="mono">{p}</div><div className="small muted">{d}</div></div>
          ))}
        </div>
      </Card>

      <Card>
        <h2>{t(lang, 'সাধারণ প্রশ্ন', 'FAQ')}</h2>
        <details><summary>{t(lang, 'ইন্টারনেট ছাড়া চলবে?', 'Does it work offline?')}</summary><p className="small muted">{t(lang, 'হ্যাঁ — PWA অফলাইন কিউতে লিখে রাখে, সংযোগে সিঙ্ক করে (পরিকল্পিত)।', 'Yes — the PWA queues offline and syncs on reconnect (planned).')}</p></details>
        <details><summary>{t(lang, 'এটা কি আসল ডেটা?', 'Is this real data?')}</summary><p className="small muted">{t(lang, 'না — এই প্রোটোটাইপের সব সংখ্যা সিমুলেটেড।', 'No — every number in this prototype is simulated.')}</p></details>
      </Card>
    </div>
  );
}
