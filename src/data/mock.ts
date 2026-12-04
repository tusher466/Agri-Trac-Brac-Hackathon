/* DokanPilot Phase 1 — hardcoded mock data (frontend only, no backend, no API calls).
   Every number below is SIMULATED for the interactive prototype. */

export type RiskLevel = 'expired' | 'd7' | 'd30' | 'safe';

export interface Batch {
  id: string;
  productId: string;
  batchNo: string;
  qty: number;
  unit: string;
  mrp: number;
  cost: number;
  expiryDays: number; // days from "today" in demo; negative = expired
  risk: RiskLevel;
}

export interface Product {
  id: string;
  nameBn: string;
  nameEn: string;
  aliases: string[];
  unit: string;
  stock: number;
  mrp: number;
  lowAt: number;
  category: string;
}

export interface ActionCard {
  id: string;
  kind: 'sell-first' | 'discount' | 'reorder';
  titleBn: string;
  titleEn: string;
  detailBn: string;
  detailEn: string;
  impactTk: number;
  whyBn: string;
  whyEn: string;
}

export interface RestockLine {
  id: string;
  productBn: string;
  productEn: string;
  distributor: string;
  suggestedQty: number;
  unit: string;
  price: number;
  whyBn: string;
  whyEn: string;
}

export interface KhataCustomer {
  id: string;
  name: string;
  phone: string;
  balance: number;
  tag: 'নিয়মিত' | 'ঝুঁকি' | 'নতুন';
  tagEn: 'Regular' | 'Risky' | 'New';
  lastPayDaysAgo: number;
}

export interface RouteStop {
  id: string;
  shop: string;
  area: string;
  x: number;
  y: number;
  boxes: number;
  amount: number;
}

export const SHOP = {
  nameBn: 'রফিক স্টোর',
  nameEn: 'Rafiq Store',
  areaBn: 'মোহাম্মদপুর, ঢাকা',
  areaEn: 'Mohammadpur, Dhaka',
} as const;

export const PRODUCTS: Product[] = [
  { id: 'p-lux', nameBn: 'লাক্স সাবান ১০০গ্ৰাম', nameEn: 'Lux Soap 100g', aliases: ['lux', 'sabun', 'সাবান'], unit: 'পিস', stock: 142, mrp: 65, lowAt: 30, category: 'Personal care' },
  { id: 'p-chini', nameBn: 'চিনি (খোলা)', nameEn: 'Sugar (loose)', aliases: ['chini', 'sugar', 'চিনি'], unit: 'কেজি', stock: 38, mrp: 135, lowAt: 15, category: 'Staples' },
  { id: 'p-oil', nameBn: 'সয়াবিন তেল ১লি', nameEn: 'Soybean Oil 1L', aliases: ['oil', 'tel', 'তেল'], unit: 'লিটার', stock: 24, mrp: 185, lowAt: 20, category: 'Staples' },
  { id: 'p-chal', nameBn: 'মিনিকেট চাল', nameEn: 'Miniket Rice', aliases: ['chal', 'rice', 'চাল'], unit: 'কেজি', stock: 120, mrp: 78, lowAt: 40, category: 'Staples' },
  { id: 'p-biscuit', nameBn: 'গ্লুকোজ বিস্কুট', nameEn: 'Glucose Biscuit', aliases: ['biscuit', 'বিস্কুট'], unit: 'প্যাকেট', stock: 86, mrp: 30, lowAt: 25, category: 'Snacks' },
  { id: 'p-dudh', nameBn: 'গুঁড়ো দুধ ৫০০গ্ৰাম', nameEn: 'Milk Powder 500g', aliases: ['dudh', 'milk', 'দুধ'], unit: 'প্যাকেট', stock: 18, mrp: 420, lowAt: 12, category: 'Dairy' },
  { id: 'p-lobon', nameBn: 'লবণ ১কেজি', nameEn: 'Salt 1kg', aliases: ['lobon', 'salt', 'লবণ'], unit: 'প্যাকেট', stock: 64, mrp: 45, lowAt: 20, category: 'Staples' },
  { id: 'p-dal', nameBn: 'মসুর ডাল', nameEn: 'Lentil (Masur)', aliases: ['dal', 'ডাল'], unit: 'কেজি', stock: 52, mrp: 145, lowAt: 15, category: 'Staples' },
];

export const BATCHES: Batch[] = [
  { id: 'b1', productId: 'p-biscuit', batchNo: 'B-231', qty: 22, unit: 'প্যাকেট', mrp: 30, cost: 24, expiryDays: 5, risk: 'd7' },
  { id: 'b2', productId: 'p-dudh', batchNo: 'D-118', qty: 18, unit: 'প্যাকেট', mrp: 420, cost: 360, expiryDays: 9, risk: 'd30' },
  { id: 'b3', productId: 'p-oil', batchNo: 'O-552', qty: 24, unit: 'লিটার', mrp: 185, cost: 168, expiryDays: 120, risk: 'safe' },
  { id: 'b4', productId: 'p-biscuit', batchNo: 'B-198', qty: 6, unit: 'প্যাকেট', mrp: 30, cost: 24, expiryDays: -2, risk: 'expired' },
  { id: 'b5', productId: 'p-lux', batchNo: 'L-901', qty: 60, unit: 'পিস', mrp: 65, cost: 52, expiryDays: 300, risk: 'safe' },
  { id: 'b6', productId: 'p-lux', batchNo: 'L-877', qty: 18, unit: 'পিস', mrp: 65, cost: 52, expiryDays: 26, risk: 'd30' },
];

export const TODAY_ACTIONS: ActionCard[] = [
  {
    id: 'a1', kind: 'sell-first',
    titleBn: 'আগে বিক্রি করুন: গ্লুকোজ বিস্কুট (B-231)',
    titleEn: 'Sell first: Glucose Biscuit (B-231)',
    detailBn: '২২ প্যাকেট · মেয়াদ বাকি ৫ দিন',
    detailEn: '22 packs · expires in 5 days',
    impactTk: 660, whyBn: 'FEFO অনুযায়ী এই ব্যাচ আগে শেষ করুন, নইলে ৳৫২৮ লোকসান হতে পারে।', whyEn: 'FEFO: clear this batch first or risk ৳528 loss.',
  },
  {
    id: 'a2', kind: 'discount',
    titleBn: 'ছাড় দিন: গুঁড়ো দুধে ১০% ছাড়',
    titleEn: 'Discount: 10% off Milk Powder',
    detailBn: '১৮ প্যাকেট · ৯ দিন বাকি',
    detailEn: '18 packs · 9 days left',
    impactTk: 1890, whyBn: 'ছাড়ে বিক্রি বাড়লে মেয়াদোত্তীর্ণ বর্জ্য এড়ানো যাবে।', whyEn: 'Discount lifts sell-through and avoids expiry waste.',
  },
  {
    id: 'a3', kind: 'reorder',
    titleBn: 'অর্ডার করুন: সয়াবিন তেল ২০ কার্টন',
    titleEn: 'Reorder: Soybean Oil 20 cartons',
    detailBn: 'স্টক ২৪ লি · ৭ দিনের চাহিদা ৬০ লি',
    detailEn: 'Stock 24L · 7-day demand 60L',
    impactTk: 3400, whyBn: 'ঈদের আগে চাহিদা +৩৫% বাড়তে পারে।', whyEn: 'Demand +35% expected before Eid.',
  },
];

export const RESTOCK: RestockLine[] = [
  { id: 'r1', productBn: 'সয়াবিন তেল ১লি × ২০ কার্টন', productEn: 'Soybean Oil 1L × 20 cartons', distributor: 'করিম ট্রেডার্স', suggestedQty: 240, unit: 'লিটার', price: 168, whyBn: 'ঈদে +৩৫% চাহিদা', whyEn: '+35% demand before Eid' },
  { id: 'r2', productBn: 'চিনি ৫০ কেজি', productEn: 'Sugar 50kg', distributor: 'করিম ট্রেডার্স', suggestedQty: 50, unit: 'কেজি', price: 128, whyBn: 'সেফটি স্টকসহ ৭ দিনের কভার', whyEn: '7-day cover incl. safety stock' },
  { id: 'r3', productBn: 'মিনিকেট চাল ২ বস্তা', productEn: 'Miniket Rice 2 sacks', distributor: 'নিউ মার্কেট সাপ্লাই', suggestedQty: 100, unit: 'কেজি', price: 70, whyBn: 'ফাস্ট-মুভার, স্টকআউট ঝুঁকি', whyEn: 'Fast mover, stockout risk' },
];

export const CUSTOMERS: KhataCustomer[] = [
  { id: 'c1', name: 'রহিম উদ্দিন', phone: '01XXXXXXXX1', balance: 2450, tag: 'নিয়মিত', tagEn: 'Regular', lastPayDaysAgo: 3 },
  { id: 'c2', name: 'সালমা বেগম', phone: '01XXXXXXXX2', balance: 860, tag: 'নতুন', tagEn: 'New', lastPayDaysAgo: 9 },
  { id: 'c3', name: 'করিম শেখ', phone: '01XXXXXXXX3', balance: 5120, tag: 'ঝুঁকি', tagEn: 'Risky', lastPayDaysAgo: 31 },
];

export const ROUTE_STOPS: RouteStop[] = [
  { id: 's1', shop: 'রফিক স্টোর', area: 'মোহাম্মদপুর', x: 60, y: 300, boxes: 8, amount: 18400 },
  { id: 's2', shop: 'আলম স্টোর', area: 'আদাবর', x: 150, y: 220, boxes: 5, amount: 9200 },
  { id: 's3', shop: 'বিসমিল্লাহ', area: 'শ্যামলী', x: 240, y: 260, boxes: 11, amount: 23100 },
  { id: 's4', shop: 'মদিনা স্টোর', area: 'ধানমন্ডি', x: 330, y: 180, boxes: 6, amount: 12400 },
  { id: 's5', shop: 'হক ট্রেডার্স', area: 'লালমাটিয়া', x: 410, y: 250, boxes: 9, amount: 19800 },
  { id: 's6', shop: 'সততা স্টোর', area: 'মোহাম্মদপুর', x: 120, y: 340, boxes: 4, amount: 7600 },
];

export const IMPACT = { takaSaved: 12840, kgSaved: 46.5, stockoutDaysAvoided: 9, bakiRecovered: 15200 } as const;

export const SALES_SPARK = [12, 18, 14, 22, 19, 26, 31] as const;

/* Scripted voice demo */
export const VOICE_SCRIPT_BN = 'আজ ১০ পিস লাক্স সাবান আর ২ কেজি চিনি বিক্রি করলাম';
export const VOICE_PARSED = [
  { nameBn: 'লাক্স সাবান', qty: '১০ পিস', price: 650, conf: 0.96 },
  { nameBn: 'চিনি', qty: '২ কেজি', price: 270, conf: 0.93 },
] as const;

export function toBnDigits(n: number | string): string {
  const map = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
  return String(n).replace(/[0-9]/g, (d) => map[Number(d)]);
}

export function formatTk(n: number, bnDigits: boolean): string {
  const s = n.toLocaleString('en-US');
  return `৳${bnDigits ? toBnDigits(s) : s}`;
}
