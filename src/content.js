// The FAQ is shown on the page and written into the FAQPage structured data at build time
// (scripts/prerender.mjs), from this one list, so the two always say the same words.
// Keep every answer true of the product today (the jar label is the reference).
import { BRAND, INGREDIENT_NAMES, JAR_WEIGHT, PLANS } from './config.js';

const [offer, single] = PLANS;

export const FAQ = [
  {
    q: 'كم سعر مرطبان المكدوس؟',
    a: `المرطبان (${JAR_WEIGHT}) بـ $${single.price}، وعرض المرطبانين (${offer.weight}) بـ $${offer.price} بدل $${offer.was}.`,
  },
  {
    q: 'من وين المكدوس؟',
    a: `من ${BRAND.origin}، لبنان. البقاع معروف من زمان بالمونة وبالمكدوس، ومكدوسنا مونة لبنانية تقليدية بطعم أصيل، ${BRAND.hands}.`,
  },
  {
    q: 'شو مكوّنات المكدوس؟',
    a: `${INGREDIENT_NAMES.join('، ')}. ولا شي غيرها.`,
  },
  {
    q: 'كيف بطلب؟',
    a: 'راسلنا على إنستغرام أو فيسبوك، وقلّنا عدد المرطبانات ووين بدك ياهن، ومنتّفق معك عالتسليم.',
  },
  {
    q: 'كيف بحافظ عليه بعد ما افتح المرطبان؟',
    a: 'خلّي الحبّات مغمورة بالزيت، استعمل معلقة نضيفة وناشفة، واحفظه بمكان بارد بعيد عن الشمس، وبالبرّاد بعد الفتح.',
  },
];
