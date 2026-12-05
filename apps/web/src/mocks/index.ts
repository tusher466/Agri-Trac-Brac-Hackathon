import { UpazilaDatum, PricePoint, FarmerPlan, SimSeries, LotCrate, StorageFacility, TrailStage, ImpactMetrics } from './types';
export const CROPS: Record<string,{bn:string;en:string;icon:string;color:string}> = {
  onion:{bn:'পেঁয়াজ',en:'Onion',icon:'🧅',color:'#D9593B'},
  potato:{bn:'আলু',en:'Potato',icon:'🥔',color:'#F2A900'},
  rice_boro:{bn:'বোরো ধান',en:'Boro Rice',icon:'🌾',color:'#1E7A46'},
  mustard:{bn:'সরিষা',en:'Mustard',icon:'🌼',color:'#FFC83D'},
  tomato:{bn:'টমেটো',en:'Tomato',icon:'🍅',color:'#E94A3C'},
  lentil:{bn:'মসুর',en:'Lentil',icon:'🟤',color:'#8D6E63'},
  brinjal:{bn:'বেগুন',en:'Brinjal',icon:'🍆',color:'#7B5EAA'},
  chilli:{bn:'মরিচ',en:'Chilli',icon:'🌶️',color:'#C62828'},
};
export const UPAZILA_MOCK: UpazilaDatum[] = [
  {id:'faridpur_sadar',name:'Faridpur Sadar',district:'Faridpur',division:'Dhaka',lat:23.6,lng:89.83,acreage:4200,demand:3100,supplyIndex:1.42,status:'glut',predictedPriceChange:-34,crop:'onion'},
  {id:'rajbari_sadar',name:'Rajbari Sadar',district:'Rajbari',division:'Dhaka',lat:23.76,lng:89.64,acreage:3800,demand:2800,supplyIndex:1.38,status:'glut',predictedPriceChange:-31,crop:'onion'},
  {id:'pabna_sadar',name:'Pabna Sadar',district:'Pabna',division:'Rajshahi',lat:24.01,lng:89.22,acreage:2900,demand:3000,supplyIndex:1.05,status:'balanced',predictedPriceChange:-5,crop:'onion'},
  {id:'bogura_sadar',name:'Bogura Sadar',district:'Bogura',division:'Rajshahi',lat:24.85,lng:89.37,acreage:2600,demand:2700,supplyIndex:0.98,status:'balanced',predictedPriceChange:2,crop:'potato'},
  {id:'munshiganj_sadar',name:'Munshiganj Sadar',district:'Munshiganj',division:'Dhaka',lat:23.54,lng:90.53,acreage:2100,demand:2600,supplyIndex:0.82,status:'shortage',predictedPriceChange:18,crop:'potato'},
  {id:'rangpur_sadar',name:'Rangpur Sadar',district:'Rangpur',division:'Rangpur',lat:25.74,lng:89.27,acreage:3300,demand:3200,supplyIndex:1.08,status:'balanced',predictedPriceChange:-2,crop:'rice_boro'},
  {id:'jashore_sadar',name:'Jashore Sadar',district:'Jashore',division:'Khulna',lat:23.17,lng:89.21,acreage:3100,demand:2900,supplyIndex:1.18,status:'glut',predictedPriceChange:-14,crop:'mustard'},
  {id:'mymensingh_sadar',name:'Mymensingh Sadar',district:'Mymensingh',division:'Mymensingh',lat:24.75,lng:90.40,acreage:2800,demand:3600,supplyIndex:0.78,status:'shortage',predictedPriceChange:22,crop:'tomato'},
];
export const PRICE_FAN_ONION: PricePoint[] = [
  {week:'W-2',p10:38,p50:44,p90:51,actual:45},{week:'W-1',p10:36,p50:42,p90:48,actual:41},{week:'W0',p10:34,p50:40,p90:46,actual:39},
  {week:'W+1',p10:28,p50:36,p90:44},{week:'W+2',p10:24,p50:32,p90:41},{week:'W+3',p10:22,p50:30,p90:38},{week:'W+4',p10:26,p50:34,p90:42},{week:'W+5',p10:31,p50:39,p90:47},{week:'W+6',p10:35,p50:43,p90:51},{week:'W+8',p10:38,p50:46,p90:55},
];
export const FARMER_PLAN: FarmerPlan = {
  farmer:'Abdul Karim',location:'Faridpur Sadar, Faridpur',landBigha:3,
  primary:{crop:'mustard',profit:48600,p10:32000,p90:65000,downside:'নিচে নামলে খরচের সামান্য উপরে'},
  alternatives:[
    {crop:'lentil',profit:42400,risk:'মাঝারি',reason:'মাটি উপযোগী, পানি কম লাগে, বাজারে চাহিদা স্থিতিশীল'},
    {crop:'potato',profit:38200,risk:'উচ্চ',reason:'ফরিদপুরে আলুর অতিরিক্ত আবাদ, দাম পড়ার ঝুঁকি'},
    {crop:'onion',profit:15800,risk:'খুব উচ্চ',reason:'গত মৌসুম দাম বেশি ছিল — এখন সবাই পেঁয়াজ লাগাচ্ছে, 14 সপ্তাহে বাজার ভরা'},
  ],
  why:[
    'ফরিদপুরে পেঁয়াজ আবাদ 42% বেশি — Faridpur Sadar ও Rajbari Sadar এ গ্লাট পূর্বাভাস',
    'সরিষার সরবরাহ-চাহিদা সূচক 0.92 — ভারসাম্যপূর্ণ, দাম স্থিতিশীল থাকবে',
    'আপনার মাটি দোআঁশ ও পানি সীমিত — সরিষা 75 দিনে প্রস্তুত, খরচ কম',
    'গ্রামে সরিষা কোটা 60% খালি — বৈচিত্র্যায়নে সমন্বয় বোনাস',
  ],
  villageQuota:{total:120,remaining:72,crop:'mustard'}
};
export const SIM_SERIES: SimSeries[] = Array.from({length:20},(_,i)=>{
  const t=i;
  const naiveBase=45-15*Math.sin((t-6)*0.5)-(t>8&&t<14?20*Math.exp(-0.5*(t-11)**2):0);
  const coordBase=42-5*Math.sin((t-6)*0.3);
  return {week:t,naivePrice:Math.max(12,naiveBase+(Math.random()-0.5)*4),coordinatedPrice:Math.max(28,coordBase+(Math.random()-0.5)*2),naiveWaste:t>10?18+Math.random()*8:4+Math.random()*3,coordWaste:t>10?5+Math.random()*2:2+Math.random()*1.5};
});
export const LOT_CRATES: LotCrate[] = [
  {id:'c1',crop:'onion',kg:85,grade:'A',farmer:'Abdul Karim'},{id:'c2',crop:'onion',kg:90,grade:'A',farmer:'Shahida Begum'},{id:'c3',crop:'onion',kg:70,grade:'B',farmer:'Rokeya'},{id:'c4',crop:'onion',kg:95,grade:'A',farmer:'Karim Uddin'},{id:'c5',crop:'onion',kg:60,grade:'B',farmer:'Abdul Karim'},
];
export const STORAGE_LIST: StorageFacility[] = [
  {id:'s1',name:'Munshiganj Cold Storage Ltd',district:'Munshiganj',lat:23.55,lng:90.53,capacityT:3000,usedT:2100,ratePerTonDay:12,crops:['potato','onion','tomato']},
  {id:'s2',name:'Bogura Agro Cold Chain',district:'Bogura',lat:24.85,lng:89.38,capacityT:2500,usedT:1200,ratePerTonDay:11,crops:['potato','tomato','brinjal']},
  {id:'s3',name:'Faridpur Sadar Himghar',district:'Faridpur',lat:23.6,lng:89.83,capacityT:1800,usedT:1650,ratePerTonDay:13,crops:['onion','potato']},
  {id:'s4',name:'Rajbari Modern Cold Storage',district:'Rajbari',lat:23.75,lng:89.65,capacityT:2200,usedT:900,ratePerTonDay:10,crops:['onion','mustard','lentil']},
];
export const PRICE_TRAIL: TrailStage[] = [
  {stage:'Farm Gate',pricePerKg:28,margin:0,actor:'Abdul Karim (Farmer)',location:'Faridpur Sadar'},
  {stage:'Co-op Aggregation',pricePerKg:32,margin:4,actor:'Shahida Co-op',location:'Bogura'},
  {stage:'Transport (Pooled)',pricePerKg:35.5,margin:3.5,actor:'Pooled Truck TRK-042',location:'Faridpur→Dhaka'},
  {stage:'Cold Storage (18 days)',pricePerKg:39,margin:3.5,actor:'Munshiganj Cold Storage',location:'Munshiganj'},
  {stage:'Aratdar (Wholesale)',pricePerKg:46,margin:7,actor:'Mizanur Rahman',location:'Shyambazar'},
  {stage:'Retail',pricePerKg:58,margin:12,actor:'Retailer Network',location:'Dhaka'},
];
export const IMPACT: ImpactMetrics = {takaGainedLakh:342,tonnesSaved:1280,volatilityReduction:38,farmersServed:12450,lossFrequencyBefore:34,lossFrequencyAfter:11};
