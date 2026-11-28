import { useEffect, useRef, useState } from 'react';
import MakdousJar from './components/MakdousJar.jsx';
import Anatomy from './components/Anatomy.jsx';
import { PalettePicker, ThemeToggle } from './components/Appearance.jsx';
import {
  BasketIcon, BreadIcon, ChatIcon, DropIcon, FacebookIcon, InstagramIcon, JarIcon, PlateIcon, ShadeIcon, SpoonIcon, TeaIcon,
} from './components/Icons.jsx';
import Pricing from './components/Pricing.jsx';
import { BRAND, OFFER, SOCIAL, orderHref } from './config.js';
import { FAQ } from './content.js';
import { useAppearance } from './theme.js';

const SEASON = [
  { when: 'آخر الصيف', title: 'نختار الباذنجان', text: 'حبات بلدية صغيرة ومتساوية، من موسمها.' },
  { when: 'اليوم الأول', title: 'نسلقه', text: 'على نار هادئة حتى يطرى دون أن يتفتّت.' },
  { when: 'يوم كامل', title: 'نكبسه', text: 'بالملح وتحت الثقل، حتى يخرج ماؤه المرّ.' },
  { when: 'باليد', title: 'نحشوه', text: 'نشقّ كل حبة ونملؤها بالجوز والفليفلة والثوم.' },
  { when: 'أيام وأسابيع', title: 'نعتّقه', text: 'نرصّه في المرطبان، نغمره بالزيت، ونتركه يرتاح.' },
];

const TABLE = [
  { icon: BreadIcon, title: 'فطور الصباح', text: 'حبة مكدوس على رغيف ساخن، وما في أطيب.' },
  { icon: PlateIcon, title: 'مع اللبنة والزيتون', text: 'نجمة صحن المازة وسفرة العائلة.' },
  { icon: TeaIcon, title: 'مع كاسة شاي', text: 'العشاء الخفيف اللي ما بيخيب.' },
  { icon: BasketIcon, title: 'زوادة الطريق', text: 'سندويشة مكدوس للمدرسة والشغل والرحلة.' },
];

const KEEP = [
  { icon: DropIcon, text: 'خلّي الحبات مغمورة بالزيت دائمًا.' },
  { icon: SpoonIcon, text: 'استعمل ملعقة نظيفة وناشفة.' },
  { icon: ShadeIcon, text: 'احفظه بمكان بارد بعيد عن الشمس، وبالبراد بعد الفتح.' },
];

const ORDER = [
  { icon: ChatIcon, title: 'راسلنا', text: 'على إنستغرام أو فيسبوك.' },
  { icon: JarIcon, title: 'حدّد طلبك', text: 'عدد المرطبانات ومكان التسليم.' },
  { icon: BasketIcon, title: 'استلم مونتك', text: 'نجهّز طلبك ونتفق معك على موعد التسليم.' },
];

function useHeroMotion() {
  const tiltRef = useRef(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    // A link to a section (huzk.site/#order): the page renders after the browser looked for the anchor.
    const target = window.location.hash && document.getElementById(window.location.hash.slice(1));
    if (target) target.scrollIntoView({ behavior: 'instant' });

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    const onMove = (e) => {
      const el = tiltRef.current;
      if (!el || reduce) return;
      el.style.setProperty('--ry', `${(e.clientX / window.innerWidth - 0.5) * 14}deg`);
      el.style.setProperty('--rx', `${-(e.clientY / window.innerHeight - 0.5) * 10}deg`);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onMove);
    };
  }, []);

  return { tiltRef, scrolled };
}

// Phones: a bar at the bottom with the offer, once past the hero, out of the way while the
// prices or the order section are on screen.
function useStickyBar() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const seen = new Map();
    const targets = ['prices', 'order'].map((id) => document.getElementById(id)).filter(Boolean);
    const hero = document.querySelector('.hero');
    if (hero) targets.push(hero);
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => seen.set(e.target, e.isIntersecting));
      const heroIn = hero && seen.get(hero);
      const busy = ['prices', 'order'].some((id) => seen.get(document.getElementById(id)));
      setShow(!heroIn && !busy);
    }, { threshold: 0.12 });
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    document.body.classList.toggle('has-buybar', show);
  }, [show]);
  return show;
}

function BuyBar({ show }) {
  return (
    <div className={`buybar ${show ? 'buybar--show' : ''}`} aria-hidden={!show}>
      <a className="buybar__offer" href="#prices" tabIndex={show ? 0 : -1}>
        <b>عرض</b>
        <span>مرطبانين <strong dir="ltr">${OFFER.price}</strong> <s dir="ltr">${OFFER.was}</s></span>
      </a>
      <a className="btn btn--fill buybar__cta" href={orderHref(OFFER)} target="_blank" rel="noopener noreferrer" tabIndex={show ? 0 : -1}>
        اطلب هلّق
      </a>
    </div>
  );
}

function Socials() {
  return (
    <div className="socials">
      <a href={SOCIAL.instagram} target="_blank" rel="noopener noreferrer" aria-label="إنستغرام"><InstagramIcon /></a>
      <a href={SOCIAL.facebook} target="_blank" rel="noopener noreferrer" aria-label="فيسبوك"><FacebookIcon /></a>
    </div>
  );
}

function Head({ kicker, title, sub, center }) {
  return (
    <header className={`head ${center ? 'head--center' : ''}`}>
      <p className="kicker">{kicker}</p>
      <h2>{title}</h2>
      {sub && <p className="head__sub">{sub}</p>}
    </header>
  );
}

export default function App() {
  const { tiltRef, scrolled } = useHeroMotion();
  const { palette, setPalette, theme, toggleTheme } = useAppearance();
  const showBar = useStickyBar();

  return (
    <>
      <header className={`nav ${scrolled ? 'nav--glass' : ''}`}>
        <div className="nav__inner">
          <a href="#top" className="nav__brand">
            <img src="/favicon.svg" alt="" width="32" height="32" />
            {BRAND.name}
          </a>
          <nav className="nav__links" aria-label="الأقسام">
            <a href="#prices">الأسعار</a>
            <a href="#inside">ما بداخله</a>
            <a href="#season">من الموسم</a>
            <a href="#faq">أسئلة</a>
          </nav>
          <div className="nav__tools">
            <Socials />
            <ThemeToggle onToggle={toggleTheme} />
          </div>
        </div>
      </header>

      <main id="top">
        {/* ── Hero ── */}
        <section className="hero" aria-labelledby="hero-title">
          <div className="aura" aria-hidden="true"><i /><i /><i /></div>
          <div className="hero__grid">
            <div className="hero__copy">
              <h1 id="hero-title" className="hero__title">
                <span className="kicker hero__kicker">مكدوس بيتي لبناني · {BRAND.latin}</span>
                <span className="grad-text">{BRAND.name}</span>
              </h1>
              <p className="hero__lede">
                {BRAND.tagline}. باذنجان بلدي محشي بالجوز والفليفلة الحمراء، مغمور بزيت الزيتون، ومحضّر باليد كما
                تعلّمناه من بيوت جدّاتنا.
              </p>
              <div className="hero__buy">
                <a className="offer-chip" href="#prices">
                  <b>عرض</b>
                  <span>مرطبانين بـ <strong dir="ltr">${OFFER.price}</strong> <s dir="ltr">${OFFER.was}</s></span>
                </a>
                <div className="actions">
                  <a className="btn btn--fill" href="#prices">اطلب مرطبانك</a>
                  <a className="btn btn--ghost" href="#inside">شو في جوّا؟</a>
                </div>
              </div>
            </div>
            <div className="hero__stage">
              <div className="hero__tilt" ref={tiltRef}><MakdousJar /></div>
            </div>
          </div>
          <a href="#inside" className="hero__cue" aria-label="انزل"><i /></a>
        </section>

        {/* ── Prices ── */}
        <section id="prices" className="section prices">
          <div className="wrap">
            <Head center kicker="الأسعار" title={<>اختار مرطبانك.</>} sub="خيارين بس، وكل واحد على أصوله." />
            <Pricing />
          </div>
        </section>

        {/* ── What's inside ── */}
        <section id="inside" className="section">
          <div className="wrap">
            <Head kicker="ما بداخل المرطبان" title="خمسة مكوّنات. ولا شيء غيرها." sub="مرّر على المكوّن لترى مكانه في حبة المكدوس." />
            <Anatomy />
          </div>
        </section>

        {/* ── From the season to the jar ── */}
        <section id="season" className="band">
          <div className="aura aura--band" aria-hidden="true"><i /><i /><i /></div>
          <div className="wrap">
            <Head
              kicker="من الموسم إلى المرطبان"
              title={<>لكل مرطبان أصل، <span className="grad-text">ولكل لقمة حكاية.</span></>}
              sub="المكدوس عندنا ليس خط إنتاج. هو موسم كامل من الصبر، نعيده كل مرة بالطريقة نفسها."
            />
            <ol className="season">
              {SEASON.map((s, i) => (
                <li key={s.title} className="season__step" style={{ '--i': i }}>
                  <span className="season__dot" aria-hidden="true" />
                  <span className="season__when">{s.when}</span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ── On the table ── */}
        <section id="table" className="section">
          <div className="wrap">
            <Head kicker="على السفرة" title="من الفطور للعشاء." sub="المكدوس ضيف كل وجبة. هيك منحبّه:" />
            <div className="table">
              {TABLE.map(({ icon: Icon, title, text }) => (
                <article key={title} className="dish">
                  <span className="dish__icon"><Icon /></span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ── Keeping it ── */}
        <section id="keep" className="section section--alt">
          <div className="wrap keep">
            <div className="keep__copy">
              <Head kicker="بعد ما يوصلك" title="كيف تحافظ على طعمه؟" sub="المكدوس بيعيش طويلًا إذا انتبهت لثلاثة أشياء." />
            </div>
            <div className="label-card">
              <p className="label-card__brand">{BRAND.name}</p>
              <ul>
                {KEEP.map(({ icon: Icon, text }) => (
                  <li key={text}><span className="label-card__icon"><Icon /></span>{text}</li>
                ))}
              </ul>
              <p className="label-card__foot">باذنجان · جوز · فليفلة حمراء · ثوم · ملح · زيت زيتون</p>
            </div>
          </div>
        </section>

        {/* ── FAQ ── */}
        <section id="faq" className="section">
          <div className="wrap faq">
            <Head kicker="أسئلة متكررة" title="عن المكدوس وعنّا." />
            <div className="faq__list">
              {FAQ.map(({ q, a }) => (
                <details key={q} className="faq__item">
                  <summary><h3>{q}</h3></summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ── Order ── */}
        <section id="order" className="section order">
          <div className="wrap">
            <Head center kicker="اطلب" title="مرطبانك بثلاث خطوات." />
            <ol className="order__steps">
              {ORDER.map(({ icon: Icon, title, text }, i) => (
                <li key={title} className="order__step">
                  <span className="order__icon"><Icon /><b>{['١', '٢', '٣'][i]}</b></span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ol>
            <div className="actions actions--center">
              <a className="btn btn--fill" href={orderHref(OFFER)} target="_blank" rel="noopener noreferrer"><InstagramIcon /> اطلب على إنستغرام</a>
              <a className="btn btn--ghost" href={SOCIAL.facebook} target="_blank" rel="noopener noreferrer"><FacebookIcon /> اطلب على فيسبوك</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap footer__inner">
          <div className="footer__id">
            <img src="/favicon.svg" alt="شعار أصل وحكاية" width="44" height="44" loading="lazy" />
            <div>
              <strong className="footer__brand">{BRAND.name}</strong>
              <p>{BRAND.tagline} · مونة لبنانية</p>
            </div>
          </div>
          <Socials />
          <div className="footer__bottom">
            <p className="footer__copy">© {new Date().getFullYear()} {BRAND.name} · {BRAND.latin}</p>
            <p className="footer__credit">
              تصميم وتطوير <a className="footer__huzk" href="https://huzk.site" dir="ltr">Huzk</a>
            </p>
          </div>
        </div>
      </footer>

      <BuyBar show={showBar} />
      <PalettePicker palette={palette} setPalette={setPalette} theme={theme} onToggleTheme={toggleTheme} />
    </>
  );
}
