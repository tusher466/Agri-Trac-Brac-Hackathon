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

// Expanded to 24 upazilas across 8 divisions for realistic map
export const UPAZILA_MOCK: UpazilaDatum[] = [
  {id:'faridpur_sadar',name:'Faridpur Sadar',district:'Faridpur',division:'Dhaka',lat:23.6,lng:89.83,acreage:4200,demand:3100,supplyIndex:1.42,status:'glut',predictedPriceChange:-34,crop:'onion'},
  {id:'rajbari_sadar',name:'Rajbari Sadar',district:'Rajbari',division:'Dhaka',lat:23.76,lng:89.64,acreage:3800,demand:2800,supplyIndex:1.38,status:'glut',predictedPriceChange:-31,crop:'onion'},
  {id:'pabna_sadar',name:'Pabna Sadar',district:'Pabna',division:'Rajshahi',lat:24.01,lng:89.22,acreage:2900,demand:3000,supplyIndex:1.05,status:'balanced',predictedPriceChange:-5,crop:'onion'},
  {id:'bogura_sadar',name:'Bogura Sadar',district:'Bogura',division:'Rajshahi',lat:24.85,lng:89.37,acreage:2600,demand:2700,supplyIndex:0.98,status:'balanced',predictedPriceChange:2,crop:'potato'},
  {id:'munshiganj_sadar',name:'Munshiganj Sadar',district:'Munshiganj',division:'Dhaka',lat:23.54,lng:90.53,acreage:2100,demand:2600,supplyIndex:0.82,status:'shortage',predictedPriceChange:18,crop:'potato'},
  {id:'rangpur_sadar',name:'Rangpur Sadar',district:'Rangpur',division:'Rangpur',lat:25.74,lng:89.27,acreage:3300,demand:3200,supplyIndex:1.08,status:'balanced',predictedPriceChange:-2,crop:'rice_boro'},
  {id:'jashore_sadar',name:'Jashore Sadar',district:'Jashore',division:'Khulna',lat:23.17,lng:89.21,acreage:3100,demand:2900,supplyIndex:1.18,status:'glut',predictedPriceChange:-14,crop:'mustard'},
  {id:'mymensingh_sadar',name:'Mymensingh Sadar',district:'Mymensingh',division:'Mymensingh',lat:24.75,lng:90.40,acreage:2800,demand:3600,supplyIndex:0.78,status:'shortage',predictedPriceChange:22,crop:'tomato'},
  // Additional realistic expansion
  {id:'dinajpur_sadar',name:'Dinajpur Sadar',district:'Dinajpur',division:'Rangpur',lat:25.63,lng:88.65,acreage:3600,demand:3000,supplyIndex:1.32,status:'glut',predictedPriceChange:-22,crop:'potato'},
  {id:'thakurgaon_sadar',name:'Thakurgaon Sadar',district:'Thakurgaon',division:'Rangpur',lat:26.03,lng:88.46,acreage:2400,demand:2600,supplyIndex:0.91,status:'balanced',predictedPriceChange:4,crop:'wheat' as any},
  {id:'natore_sadar',name:'Natore Sadar',district:'Natore',division:'Rajshahi',lat:24.41,lng:89.0,acreage:2700,demand:2500,supplyIndex:1.15,status:'balanced',predictedPriceChange:-8,crop:'mustard'},
  {id:'sirajganj_sadar',name:'Sirajganj Sadar',district:'Sirajganj',division:'Rajshahi',lat:24.46,lng:89.7,acreage:3100,demand:2800,supplyIndex:1.25,status:'glut',predictedPriceChange:-18,crop:'onion'},
  {id:'tangail_sadar',name:'Tangail Sadar',district:'Tangail',division:'Dhaka',lat:24.25,lng:89.92,acreage:3500,demand:3200,supplyIndex:1.12,status:'balanced',predictedPriceChange:-6,crop:'rice_boro'},
  {id:'kushtia_sadar',name:'Kushtia Sadar',district:'Kushtia',division:'Khulna',lat:23.90,lng:89.12,acreage:2800,demand:3000,supplyIndex:0.88,status:'shortage',predictedPriceChange:15,crop:'tomato'},
  {id:'khulna_sadar',name:'Khulna Sadar',district:'Khulna',division:'Khulna',lat:22.82,lng:89.55,acreage:2600,demand:3100,supplyIndex:0.81,status:'shortage',predictedPriceChange:19,crop:'brinjal'},
  {id:'barishal_sadar',name:'Barishal Sadar',district:'Barishal',division:'Barishal',lat:22.70,lng:90.37,acreage:2200,demand:2800,supplyIndex:0.76,status:'shortage',predictedPriceChange:24,crop:'chilli'},
  {id:'sylhet_sadar',name:'Sylhet Sadar',district:'Sylhet',division:'Sylhet',lat:24.89,lng:91.87,acreage:2000,demand:2700,supplyIndex:0.74,status:'shortage',predictedPriceChange:26,crop:'rice_boro'},
  {id:'moulvibazar_sadar',name:'Moulvibazar Sadar',district:'Moulvibazar',division:'Sylhet',lat:24.48,lng:91.77,acreage:2300,demand:2500,supplyIndex:0.95,status:'balanced',predictedPriceChange:3,crop:'tomato'},
  {id:'chattogram_sadar',name:'Chattogram Sadar',district:'Chattogram',division:'Chattogram',lat:22.35,lng:91.80,acreage:3000,demand:3400,supplyIndex:0.89,status:'balanced',predictedPriceChange:8,crop:'potato'},
  {id:'cumilla_sadar',name:'Cumilla Sadar',district:'Cumilla',division:'Chattogram',lat:23.46,lng:91.18,acreage:3400,demand:3200,supplyIndex:1.14,status:'balanced',predictedPriceChange:-9,crop:'mustard'},
  {id:'cox_sadar',name:"Cox's Bazar Sadar",district:"Cox's Bazar",division:'Chattogram',lat:21.43,lng:91.99,acreage:1800,demand:2600,supplyIndex:0.69,status:'shortage',predictedPriceChange:28,crop:'chilli'},
  {id:'narsingdi_sadar',name:'Narsingdi Sadar',district:'Narsingdi',division:'Dhaka',lat:23.92,lng:90.71,acreage:2600,demand:3000,supplyIndex:0.87,status:'shortage',predictedPriceChange:12,crop:'potato'},
  {id:'kurigram_sadar',name:'Kurigram Sadar',district:'Kurigram',division:'Rangpur',lat:25.81,lng:89.63,acreage:2800,demand:2700,supplyIndex:1.06,status:'balanced',predictedPriceChange:-3,crop:'mustard'},
  {id:'gaibandha_sadar',name:'Gaibandha Sadar',district:'Gaibandha',division:'Rangpur',lat:25.32,lng:89.54,acreage:3000,demand:2800,supplyIndex:1.19,status:'glut',predictedPriceChange:-16,crop:'onion'},
  // Additional realistic expansion – more divisions, more crops
  {id:'lalmonirhat_sadar',name:'Lalmonirhat Sadar',district:'Lalmonirhat',division:'Rangpur',lat:26.0,lng:89.45,acreage:2200,demand:2400,supplyIndex:0.92,status:'balanced',predictedPriceChange:5,crop:'potato'},
  {id:'naogaon_sadar',name:'Naogaon Sadar',district:'Naogaon',division:'Rajshahi',lat:24.82,lng:88.94,acreage:3400,demand:3000,supplyIndex:1.28,status:'glut',predictedPriceChange:-20,crop:'potato'},
  {id:'chapainawabganj_sadar',name:'Chapainawabganj Sadar',district:'Chapainawabganj',division:'Rajshahi',lat:24.59,lng:88.27,acreage:2600,demand:2700,supplyIndex:0.96,status:'balanced',predictedPriceChange:2,crop:'mustard'},
  {id:'manikganj_sadar',name:'Manikganj Sadar',district:'Manikganj',division:'Dhaka',lat:23.86,lng:90.0,acreage:2800,demand:2900,supplyIndex:0.99,status:'balanced',predictedPriceChange:1,crop:'rice_boro'},
  {id:'gopalganj_sadar',name:'Gopalganj Sadar',district:'Gopalganj',division:'Dhaka',lat:23.0,lng:89.82,acreage:2000,demand:2600,supplyIndex:0.77,status:'shortage',predictedPriceChange:21,crop:'lentil'},
  {id:'bagerhat_sadar',name:'Bagerhat Sadar',district:'Bagerhat',division:'Khulna',lat:22.65,lng:89.79,acreage:2300,demand:2800,supplyIndex:0.82,status:'shortage',predictedPriceChange:17,crop:'chilli'},
  {id:'patuakhali_sadar',name:'Patuakhali Sadar',district:'Patuakhali',division:'Barishal',lat:22.35,lng:90.32,acreage:1900,demand:2500,supplyIndex:0.76,status:'shortage',predictedPriceChange:23,crop:'brinjal'},
  {id:'habiganj_sadar',name:'Habiganj Sadar',district:'Habiganj',division:'Sylhet',lat:24.37,lng:91.41,acreage:2100,demand:2600,supplyIndex:0.81,status:'shortage',predictedPriceChange:18,crop:'rice_boro'},
  {id:'feni_sadar',name:'Feni Sadar',district:'Feni',division:'Chattogram',lat:23.01,lng:91.39,acreage:2500,demand:2900,supplyIndex:0.86,status:'balanced',predictedPriceChange:9,crop:'mustard'},
  {id:'jamalpur_sadar',name:'Jamalpur Sadar',district:'Jamalpur',division:'Mymensingh',lat:24.92,lng:89.94,acreage:3000,demand:3100,supplyIndex:1.03,status:'balanced',predictedPriceChange:-2,crop:'rice_boro'},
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
  {id:'c6',crop:'onion',kg:75,grade:'A',farmer:'Ayesha'},{id:'c7',crop:'mustard',kg:80,grade:'A',farmer:'Karim'},{id:'c8',crop:'potato',kg:110,grade:'B',farmer:'Rahim'},
  {id:'c9',crop:'potato',kg:95,grade:'A',farmer:'Jamal'},{id:'c10',crop:'tomato',kg:65,grade:'A',farmer:'Shahida Begum'},{id:'c11',crop:'mustard',kg:70,grade:'B',farmer:'Rokeya'},{id:'c12',crop:'onion',kg:88,grade:'A',farmer:'Latif'},
];
export const STORAGE_LIST: StorageFacility[] = [
  {id:'s1',name:'Munshiganj Cold Storage Ltd',district:'Munshiganj',lat:23.55,lng:90.53,capacityT:3000,usedT:2100,ratePerTonDay:12,crops:['potato','onion','tomato']},
  {id:'s2',name:'Bogura Agro Cold Chain',district:'Bogura',lat:24.85,lng:89.38,capacityT:2500,usedT:1200,ratePerTonDay:11,crops:['potato','tomato','brinjal']},
  {id:'s3',name:'Faridpur Sadar Himghar',district:'Faridpur',lat:23.6,lng:89.83,capacityT:1800,usedT:1650,ratePerTonDay:13,crops:['onion','potato']},
  {id:'s4',name:'Rajbari Modern Cold Storage',district:'Rajbari',lat:23.75,lng:89.65,capacityT:2200,usedT:900,ratePerTonDay:10,crops:['onion','mustard','lentil']},
  {id:'s5',name:'Rangpur North Bengal Cold Chain',district:'Rangpur',lat:25.74,lng:89.27,capacityT:3200,usedT:1800,ratePerTonDay:11,crops:['potato','onion']},
  {id:'s6',name:'Jashore Agri Cold Storage',district:'Jashore',lat:23.17,lng:89.21,capacityT:2000,usedT:1400,ratePerTonDay:12,crops:['mustard','tomato','brinjal']},
  {id:'s7',name:'Mymensingh Fresh Keep',district:'Mymensingh',lat:24.75,lng:90.40,capacityT:2600,usedT:800,ratePerTonDay:10,crops:['tomato','potato']},
  {id:'s8',name:'Chattogram Port Cold Chain',district:'Chattogram',lat:22.35,lng:91.80,capacityT:5000,usedT:3200,ratePerTonDay:14,crops:['potato','chilli','tomato']},
  {id:'s9',name:'Sylhet Haor Cold Storage',district:'Sylhet',lat:24.89,lng:91.87,capacityT:1800,usedT:600,ratePerTonDay:13,crops:['rice_boro','tomato']},
  {id:'s10',name:'Khulna Sundarban Cold Chain',district:'Khulna',lat:22.82,lng:89.55,capacityT:2400,usedT:1700,ratePerTonDay:12,crops:['brinjal','chilli']},
  {id:'s11',name:'Dinajpur Potato Keep',district:'Dinajpur',lat:25.63,lng:88.65,capacityT:2800,usedT:2100,ratePerTonDay:10,crops:['potato','mustard']},
  {id:'s12',name:'Narsingdi Fresh Cold Chain',district:'Narsingdi',lat:23.92,lng:90.71,capacityT:1900,usedT:1100,ratePerTonDay:11,crops:['potato','tomato']},
  {id:'s13',name:'Cumilla Golden Cold Storage',district:'Cumilla',lat:23.46,lng:91.18,capacityT:2600,usedT:1900,ratePerTonDay:12,crops:['potato','onion','mustard']},
  {id:'s14',name:'Coxs Bazar Coastal Storage',district:"Cox's Bazar",lat:21.43,lng:91.99,capacityT:1600,usedT:500,ratePerTonDay:15,crops:['chilli','brinjal']},
  {id:'s15',name:'Pabna Sadar Himghar',district:'Pabna',lat:24.01,lng:89.22,capacityT:2200,usedT:1650,ratePerTonDay:11,crops:['onion','potato','mustard']},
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
