// Brand details in one place.
export const BRAND = {
  name: 'أصل وحكاية',
  latin: 'Asl w Hikaye',
  tagline: 'مكدوس بيتي على أصوله',
};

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

// Prices in US dollars. `was` is what the same quantity costs at the single-jar price.
export const PLANS = [
  {
    id: 'offer',
    title: 'عرض المرطبانين',
    jars: 2,
    kg: 2,
    price: 25,
    was: 30,
    badge: 'الأكثر طلبًا',
    perks: ['مرطبانين، كل واحد ١ كغ', 'المرطبان بـ $12.5 بدل $15', 'واحد إلك وواحد هدية'],
    message: 'مرحبا، بدي عرض المرطبانين (٢ × ١ كغ) بـ $25',
    featured: true,
  },
  {
    id: 'single',
    title: 'مرطبان واحد',
    jars: 1,
    kg: 1,
    price: 15,
    perks: ['مرطبان ١ كغ', 'مكدوس بيتي بالجوز وزيت الزيتون', 'للتجربة الأولى'],
    message: 'مرحبا، بدي مرطبان مكدوس واحد (١ كغ) بـ $15',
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
