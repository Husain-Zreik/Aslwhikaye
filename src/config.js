// Brand details in one place (as printed on the jar label).
export const BRAND = {
  name: 'أصل وحكاية',
  latin: 'Asl wa Hikayeh',
  tagline: 'مونة لبنانية تقليدية',
  // where it comes from: said when asked (the FAQ, search engines), not on the cover
  origin: 'جنوب لبنان والبقاع',
  originLatin: 'South Lebanon and the Bekaa',
  hands: 'من ديات الحج والججة',
};

// The ingredients, in the label's order.
export const INGREDIENT_NAMES = ['باذنجان', 'جوز', 'ثوم', 'فلفل أحمر', 'ملح', 'زيت'];

export const SITE = {
  url: 'https://huzk.site/',
  country: 'LB',
  countryName: 'لبنان',
};

export const SOCIAL = {
  facebook: 'https://www.facebook.com/aslwhikaye.lb',
  instagram: 'https://www.instagram.com/aslwhikaye.lb',
  // Opens a direct message to the account (the Instagram app on phones).
  instagramDm: 'https://ig.me/m/aslwhikaye.lb',
};

// WhatsApp number with country code, digits only (e.g. '96170123456').
// Empty: the order buttons open an Instagram message instead.
// Set it: every order button opens WhatsApp with the chosen plan already written.
export const WHATSAPP = '';

// One jar weighs 1.3 to 1.6 kg; we say 1.5 kg.
export const JAR_KG = 1.5;
export const JAR_WEIGHT = '١.٥ كغ';

// Prices in US dollars. `was` is what the same quantity costs at the single-jar price.
export const PLANS = [
  {
    id: 'offer',
    title: 'مرطبانين',
    jars: 2,
    weight: `٢ × ${JAR_WEIGHT}`,
    price: 25,
    was: 30,
    badge: 'العرض',
    note: 'المرطبان بـ $12.5',
    message: `مرحبا، بدي عرض المرطبانين (٢ × ${JAR_WEIGHT}) بـ $25`,
    featured: true,
  },
  {
    id: 'single',
    title: 'مرطبان واحد',
    jars: 1,
    weight: JAR_WEIGHT,
    price: 15,
    note: 'للتجربة الأولى',
    message: `مرحبا، بدي مرطبان مكدوس واحد (${JAR_WEIGHT}) بـ $15`,
  },
];

export const OFFER = PLANS[0];

// Where an order button goes, with the plan written into the message when WhatsApp allows it.
export function orderHref(plan) {
  if (WHATSAPP) {
    const text = plan ? plan.message : 'مرحبا، بدي اطلب مكدوس';
    return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
  }
  return SOCIAL.instagramDm;
}
