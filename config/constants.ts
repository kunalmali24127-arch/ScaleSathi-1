import type { AppLanguage } from '../agents/types.js';

export const SHOP_TYPES = [
  'Kirana / Grocery & Provision Store',
  'Clothing, Sarees & Apparel',
  'Mobile, Electronics & Accessories',
  'Bakery, Sweets & Farsan',
  'Chai, Snacks & Quick Service Cafe',
  'Pharmacy, Medical & Wellness',
  'Hardware, Electrical & Sanitary',
  'Stationery, Books & Gift Shop',
  'Footwear & Leather Goods',
  'Salon, Parlour & Beauty Care',
  'Jewellery & Imitation Ornaments',
  'General Retail / Departmental',
] as const;

export interface SamplePreset {
  id: string;
  name: string;
  shopName: string;
  cityArea: string;
  shopType: string;
  monthlyRent: number;
  monthlyStaffCost: number;
  purchaseCost: number;
  sellingPriceNow: number;
  businessDetails: string;
  badge: string;
}

export const SAMPLE_SHOPS: SamplePreset[] = [
  {
    id: 'sharma-kirana',
    name: 'Sharma Kirana Store',
    shopName: 'Sharma Kirana & General Store',
    cityArea: 'Kothrud, Pune',
    shopType: 'Kirana / Grocery & Provision Store',
    monthlyRent: 22000,
    monthlyStaffCost: 14000,
    purchaseCost: 85,
    sellingPriceNow: 95,
    businessDetails: 'Facing fierce competition from Zepto/Blinkit 10-min delivery. Want to grow WhatsApp delivery for local housing societies.',
    badge: 'Popular',
  },
  {
    id: 'royal-mobiles',
    name: 'Royal Mobiles',
    shopName: 'Royal Mobile Care & Accessories',
    cityArea: 'Koramangala, Bengaluru',
    shopType: 'Mobile, Electronics & Accessories',
    monthlyRent: 45000,
    monthlyStaffCost: 28000,
    purchaseCost: 350,
    sellingPriceNow: 499,
    businessDetails: 'High footfall main road shop. Customers compare prices live on Amazon/Flipkart before buying tempered glass or chargers.',
    badge: 'High Rent',
  },
  {
    id: 'ganesh-sweets',
    name: 'Shree Ganesh Sweets',
    shopName: 'Shree Ganesh Sweets & Namkeen',
    cityArea: 'Dadar West, Mumbai',
    shopType: 'Bakery, Sweets & Farsan',
    monthlyRent: 38000,
    monthlyStaffCost: 25000,
    purchaseCost: 180,
    sellingPriceNow: 260,
    businessDetails: 'Traditional family sweet shop near railway station. Need to create festive gift boxes and corporate orders.',
    badge: 'Seasonal',
  },
];

export const ADVISOR_QUICK_CHIPS: Record<AppLanguage, string[]> = {
  en: [
    'Should I give credit (Udhaar) to increase sales?',
    'How do I beat Blinkit and Zepto?',
    'Is my rent too high for my margin?',
    'Should I discount my prices this festival?',
    'How do I get customers on WhatsApp?',
    'Should I hire another counter boy?',
  ],
  hi: [
    'क्या बिक्री बढ़ाने के लिए उधार देना सही है?',
    'ब्लिंकिट और ज़ेप्टो से कैसे मुकाबला करें?',
    'क्या मेरी दुकान का किराया बहुत ज़्यादा है?',
    'त्योहारों पर क्या डिस्काउंट देना चाहिए?',
    'ग्राहकों को व्हाट्सएप पर कैसे लाएं?',
    'क्या मुझे एक और लड़का काम पर रखना चाहिए?',
  ],
  mr: [
    'विक्री वाढवण्यासाठी उधारी देणे योग्य आहे का?',
    'ब्लिंकिट आणि झेप्टोशी स्पर्धा कशी करायची?',
    'माझ्या नफ्याच्या तुलनेत दुकानाचे भाडे जास्त आहे का?',
    'सणासुदीला डिस्काउंट द्यायला पाहिजे का?',
    'ग्राहकांना व्हॉट्सॲपवर कसे जोडायचे?',
    'दुकानात अजून एक कर्मचारी ठेवू का?',
  ],
};
