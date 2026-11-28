// The FAQ is shown on the page and written into the FAQPage structured data at build time
// (scripts/prerender.mjs), from this one list, so the two always say the same words.
// Keep every answer true of the product today.
import { PLANS } from './config.js';

const [offer, single] = PLANS;

export const FAQ = [
  {
    q: 'كم سعر مرطبان المكدوس؟',
    a: `المرطبان ${single.kg} كغ بـ $${single.price}، وعرض المرطبانين (${offer.kg} كغ) بـ $${offer.price} بدل $${offer.was}.`,
  },
  {
    q: 'ما هو المكدوس؟',
    a: 'المكدوس باذنجان صغير يُسلق ويُكبس بالملح، ثم يُحشى بالجوز والفليفلة الحمراء والثوم ويُغمر بزيت الزيتون. هو من أشهر أصناف المونة في لبنان وبلاد الشام، ويؤكل عادةً على الفطور مع الخبز.',
  },
  {
    q: 'ما مكوّنات مكدوس أصل وحكاية؟',
    a: 'باذنجان بلدي صغير، جوز، فليفلة حمراء، ثوم، ملح، وزيت زيتون.',
  },
  {
    q: 'كيف أطلب مكدوس أصل وحكاية؟',
    a: 'راسلنا على إنستغرام أو فيسبوك على الحساب aslwhikaye.lb، وأخبرنا بعدد المرطبانات ومكان التسليم، ونتفق معك على موعد التسليم.',
  },
  {
    q: 'كيف أحفظ المكدوس بعد فتح المرطبان؟',
    a: 'خلّي الحبات مغمورة بالزيت دائمًا، استعمل ملعقة نظيفة وناشفة، واحفظ المرطبان بمكان بارد بعيد عن الشمس، وبالبراد بعد الفتح.',
  },
];
