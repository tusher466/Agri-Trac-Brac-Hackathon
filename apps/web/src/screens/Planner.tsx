import { useState } from 'react';
import { motion } from 'framer-motion';
import { CROPS, FARMER_PLAN } from '../mocks';
import { Chip, Card, SectionTitle } from '../components/ui';

export const Planner: React.FC = () => {
  const [listening, setListening] = useState(false);
  const [voiceText, setVoiceText] = useState('আমার ৩ বিঘা জমি আছে ফরিদপুরে, কী লাগালে ভালো হবে?');
  const [showBangla, setShowBangla] = useState(true);

  return (
    <div className="section-pad py-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <SectionTitle kicker="Plant Planner" title="ঠিক ফসল, কেন — লাভের সীমা সহ" subtitle="Voice-first Bangla planner. Synthetic recommendation with profit bands, risk disclosure, village quota. AI explains why in farmer language." />
        <div className="flex gap-2">
          <Chip variant="synthetic">Synthetic</Chip>
          <Chip variant="ai">AI Explanation — Transparent</Chip>
        </div>
      </div>

      {/* Voice Input */}
      <Card className="mt-6 p-5 border-primary/20">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <motion.button
              animate={listening ? { scale: [1, 1.12, 1] } : { scale: 1 }}
              transition={listening ? { duration: 0.6, repeat: Infinity } : {}}
              onClick={() => setListening(!listening)}
              className={`w-14 h-14 rounded-full grid place-items-center text-white font-bold shadow-soft ${listening ? 'bg-glut' : 'bg-primaryDeep'}`}
            >
              {listening ? '●' : '🎤'}
            </motion.button>
            <div>
              <p className="font-display font-bold">Bangla Voice</p>
              <p className="text-xs text-muted">{listening ? 'Listening… (mock STT after 1.8s)' : 'Tap to speak — e.g., জমি, এলাকা, পানি'}</p>
              {listening && (
                <div className="flex gap-1 mt-1">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <motion.div key={i} animate={{ height: [6, 18, 6] }} transition={{ duration: 0.4, repeat: Infinity, delay: i * 0.08 }} className="w-1 bg-primary rounded-full" />
                  ))}
                </div>
              )}
            </div>
          </div>
          <div className="flex gap-2">
            <button onClick={() => setShowBangla(!showBangla)} className="btn-secondary py-2 text-sm">{showBangla ? 'BN' : 'EN'} toggle</button>
            <button onClick={() => setVoiceText('আমার ৩ বিঘা জমি আছে ফরিদপুরে, কী লাগালে ভালো হবে?')} className="btn-secondary py-2 text-sm">Reset sample</button>
          </div>
        </div>
        <div className="mt-4 bg-surface2 rounded-lg border border-border p-3 flex gap-3 items-center">
          <input value={voiceText} onChange={(e) => setVoiceText(e.target.value)} className="flex-1 bg-transparent outline-none text-sm font-medium" placeholder="বলুন — e.g., আমার ৩ বিঘা..." />
          <Chip variant="balanced">Detected: 3 bigha · Faridpur</Chip>
        </div>
      </Card>

      <div className="grid lg:grid-cols-3 gap-6 mt-6">
        {/* Primary Plan */}
        <div className="lg:col-span-2 grid gap-6">
          <Card className="p-6 border-growth/30 bg-growth/[0.04]">
            <div className="flex flex-wrap justify-between gap-3 items-start">
              <div>
                <p className="text-xs font-bold tracking-widest uppercase text-muted">PRIMARY RECOMMENDATION</p>
                <div className="flex items-center gap-3 mt-2">
                  <span className="text-4xl">{CROPS[FARMER_PLAN.primary.crop]?.icon}</span>
                  <div>
                    <p className="font-display font-bold text-2xl">{showBangla ? CROPS[FARMER_PLAN.primary.crop]?.bn : CROPS[FARMER_PLAN.primary.crop]?.en} · ৩ বিঘা</p>
                    <p className="text-sm text-muted">{FARMER_PLAN.location} · {FARMER_PLAN.farmer} · Soil loam · Water limited</p>
                  </div>
                </div>
              </div>
              <Chip variant="balanced">Village quota {FARMER_PLAN.villageQuota.remaining}/{FARMER_PLAN.villageQuota.total} left</Chip>
            </div>

            <div className="grid md:grid-cols-3 gap-4 mt-6">
              <div className="bg-surface rounded-xl border border-border p-4">
                <p className="text-xs text-muted uppercase font-bold">Expected profit</p>
                <p className="font-display font-bold text-[28px] mt-1">Tk {FARMER_PLAN.primary.profit.toLocaleString()}</p>
                <p className="text-xs text-muted mt-1">3 bigha total · P10-P90 range</p>
                <div className="mt-3 h-2 bg-surface2 rounded-full overflow-hidden flex">
                  <div className="h-full bg-border w-[32%]" />
                  <div className="h-full bg-primary w-[42%]" />
                  <div className="h-full bg-harvest w-[26%]" />
                </div>
                <p className="text-[11px] font-mono mt-1 flex justify-between"><span>Tk {FARMER_PLAN.primary.p10.toLocaleString()}</span><span>Tk {FARMER_PLAN.primary.p90.toLocaleString()}</span></p>
              </div>
              <div className="bg-surface rounded-xl border border-border p-4">
                <p className="text-xs text-muted uppercase font-bold">Downside & risk</p>
                <p className="text-sm font-semibold mt-2">{FARMER_PLAN.primary.downside}</p>
                <p className="text-xs text-muted mt-2">P10 still above cost because mustard supplyIndex 0.92 balanced, 75-day harvest, lower input.</p>
                <div className="mt-3">
                  <Chip variant="balanced">Low risk</Chip>
                </div>
              </div>
              <div className="bg-surface rounded-xl border border-border p-4">
                <p className="text-xs text-muted uppercase font-bold">Market window</p>
                <p className="text-sm font-semibold mt-2">W+11 to W+15 harvest · Tk 85/kg avg fan</p>
                <p className="text-xs text-muted mt-2">Storage fallback: Faridpur Sadar Himghar 150t free, 13 Tk/t/day.</p>
                <button onClick={()=>alert('Faridpur Sadar Himghar — 150t free, Tk 13/t/day, 0-4°C, 24h backup. Booking mock confirmed for 0.4t 18 days.')} className="btn-secondary w-full mt-3 py-2 text-sm rounded-full">Book storage →</button>
              </div>
            </div>

            <div className="mt-6 bg-primaryDeep text-white rounded-xl p-4 flex gap-3">
              <span className="text-xl">🔊</span>
              <div>
                <p className="font-semibold text-sm">Bangla TTS summary (mock)</p>
                <p className="text-sm opacity-90 mt-1 leading-relaxed">{showBangla ? 'আপনার ৩ বিঘা জমির জন্য সরিষা সবচেয়ে লাভজনক। কারণ ফরিদপুরে পেঁয়াজ চাষ ৪২% বেশি, দাম ৩৪% পড়ার আশঙ্কা। সরিষা ৭৫ দিনে তৈরি, খরচ কম, গ্রামে কোটা ৬০% খালি আছে। লাভ প্রায় ৪৮,৬০০ টাকা, কমলেও খরচের উপরে থাকবে।' : 'For your 3 bigha in Faridpur, mustard is optimal: onion glut risk 1.42x, mustard balanced 0.92x, 75-day cycle, quota 60% empty. Expected Tk 48,600, P10 still above cost.'}</p>
              </div>
            </div>
          </Card>

          <Card className="p-5">
            <p className="text-xs font-bold tracking-widest uppercase text-muted">ALTERNATIVES RANKED</p>
            <div className="grid gap-3 mt-4">
              {FARMER_PLAN.alternatives.map((alt, i) => (
                <div key={alt.crop} className="flex gap-4 items-start bg-surface2 rounded-xl border border-border p-4">
                  <p className="font-mono text-xs text-muted mt-1">0{i + 2}</p>
                  <span className="text-2xl">{CROPS[alt.crop as any]?.icon}</span>
                  <div className="flex-1">
                    <div className="flex flex-wrap justify-between gap-2">
                      <p className="font-display font-semibold">{CROPS[alt.crop]?.bn} ({CROPS[alt.crop]?.en})</p>
                      <Chip variant={alt.risk.includes('খুব') ? 'glut' : alt.risk.includes('উচ্চ') ? 'shortage' : 'default'}>{alt.risk}</Chip>
                    </div>
                    <p className="text-sm text-muted mt-1 leading-relaxed">{alt.reason}</p>
                    <p className="text-sm font-mono mt-2 font-semibold">Tk {alt.profit.toLocaleString()} expected</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Why Panel */}
        <Card className="p-5 h-fit lg:sticky lg:top-[112px]">
          <p className="text-xs font-bold tracking-widest uppercase text-muted">WHY THIS ADVICE? (AI — Transparent)</p>
          <div className="mt-4 grid gap-3">
            {FARMER_PLAN.why.map((w, idx) => (
              <div key={idx} className="flex gap-3 bg-surface2 rounded-lg p-3 border border-border">
                <span className="w-6 h-6 rounded-full bg-primaryDeep text-white grid place-items-center text-xs font-bold shrink-0">{idx + 1}</span>
                <p className="text-sm leading-relaxed">{w}</p>
              </div>
            ))}
          </div>

          <div className="mt-5">
            <p className="font-display font-semibold">Village quota</p>
            <div className="mt-2">
              <div className="flex justify-between text-xs text-muted"><span>Used {FARMER_PLAN.villageQuota.total - FARMER_PLAN.villageQuota.remaining} / {FARMER_PLAN.villageQuota.total}</span><span>{FARMER_PLAN.villageQuota.remaining} left</span></div>
              <div className="h-2.5 bg-surface2 rounded-full mt-1 overflow-hidden"><div className="h-full bg-primary" style={{ width: `${((FARMER_PLAN.villageQuota.total - FARMER_PLAN.villageQuota.remaining) / FARMER_PLAN.villageQuota.total) * 100}%` }} /></div>
            </div>
            <p className="text-xs text-muted mt-2">Cap prevents concentration. Managed by union co-op. Synthetic rules labelled.</p>
          </div>

          <div className="mt-6 p-3 rounded-xl bg-sky/10 border border-sky/20 text-xs leading-relaxed">
            <p className="font-semibold text-sky">Disclosure — AI assisted</p>
            <p className="text-muted mt-1">Profit = (P50 yield × P50 price − input) × land. Band P10/P90 shown. Data synthetic, not real price. Farmer retains decision right. Alternatives always shown.</p>
          </div>

          <button onClick={()=>{ alert(`✅ Mustard plan confirmed for ${FARMER_PLAN.farmer} — 3 bigha mustard, profit Tk ${FARMER_PLAN.primary.profit.toLocaleString()} (P10-P90). Village quota updated ${FARMER_PLAN.villageQuota.remaining-3} left. Storage Faridpur Sadar Himghar booked mock 0.4t. Synthetic, no real transaction.`); }} className="btn-primary w-full mt-4 rounded-full py-3 font-bold shadow-[0_6px_16px_rgba(30,122,70,0.22)]">Confirm mustard plan + storage</button>
          <button onClick={()=>{ alert(`📱 SMS sent (mock IVR) to ${FARMER_PLAN.farmer}: Your mustard plan — Tk ${FARMER_PLAN.primary.profit.toLocaleString()} expected, W+11 harvest, storage booked. Call 16250 for voice. Synthetic.`); }} className="btn-secondary w-full mt-2 rounded-full py-3 font-semibold border-black/10 hover:bg-[#0E3B26] hover:text-white transition-all">Share via SMS (mock IVR)</button>
        </Card>
      </div>
    </div>
  );
};
