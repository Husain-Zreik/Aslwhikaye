import { useEffect, useRef, useState } from 'react';
import MakdousJar from './components/MakdousJar.jsx';
import { FacebookIcon, InstagramIcon, LeafIcon, NutIcon, PepperIcon, DropIcon } from './components/Icons.jsx';
import { BRAND, SOCIAL } from './config.js';

const FEATURES = [
  { icon: LeafIcon, title: 'باذنجان بلدي صغير', text: 'نختار حبات الباذنجان البلدي الصغيرة واحدة واحدة، ونسلقها ونكبسها بالملح حتى تصفى تمامًا.' },
  { icon: NutIcon, title: 'جوز حقيقي، بكرم', text: 'حشوة غنية بالجوز المحمّص، بلا فستق ولا بدائل. اللقمة الأولى تقول كل شيء.' },
  { icon: PepperIcon, title: 'فليفلة حمراء وثوم', text: 'فليفلة حمراء مطحونة مع الثوم والملح بالميزان، حرارة لطيفة تفتح الشهية.' },
  { icon: DropIcon, title: 'مغمور بزيت الزيتون', text: 'كل مرطبان مغمور بزيت زيتون بكر، يحفظ المكدوس ويزيد طعمه عمقًا مع الأيام.' },
];

const STEPS = [
  { n: '١', title: 'السلق', text: 'نسلق الباذنجان على نار هادئة حتى يطرى دون أن يتفتّت.' },
  { n: '٢', title: 'الكبس', text: 'يُملّح ويُكبس تحت الثقل يومًا كاملًا ليخرج ماؤه المرّ.' },
  { n: '٣', title: 'الحشو', text: 'نشقّ كل حبة ونحشوها باليد بالجوز والفليفلة والثوم.' },
  { n: '٤', title: 'التعتيق', text: 'نرصّه في المرطبان ونغمره بالزيت، ويرتاح حتى ينضج طعمه.' },
];

function useHeroMotion() {
  const tiltRef = useRef(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const onMove = (e) => {
      const el = tiltRef.current;
      if (!el || reduce) return;
      const x = e.clientX / window.innerWidth - 0.5;
      const y = e.clientY / window.innerHeight - 0.5;
      el.style.setProperty('--ry', `${x * 14}deg`);
      el.style.setProperty('--rx', `${-y * 10}deg`);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onMove);
    };
  }, []);

  return { tiltRef, scrolled };
}

function Socials({ className = '' }) {
  return (
    <div className={`socials ${className}`}>
      <a href={SOCIAL.instagram} target="_blank" rel="noopener noreferrer" aria-label="إنستغرام">
        <InstagramIcon />
      </a>
      <a href={SOCIAL.facebook} target="_blank" rel="noopener noreferrer" aria-label="فيسبوك">
        <FacebookIcon />
      </a>
    </div>
  );
}

export default function App() {
  const { tiltRef, scrolled } = useHeroMotion();

  return (
    <>
      <header className={`nav ${scrolled ? 'nav--glass' : ''}`}>
        <div className="nav__inner">
          <a href="#top" className="nav__brand">{BRAND.name}</a>
          <nav className="nav__links" aria-label="الأقسام">
            <a href="#product">المكدوس</a>
            <a href="#story">الحكاية</a>
            <a href="#order">اطلب</a>
          </nav>
          <Socials />
        </div>
      </header>

      <main id="top">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero__aura" aria-hidden="true"><i /><i /><i /></div>
          <div className="hero__grid">
            <div className="hero__copy">
              <p className="eyebrow">{BRAND.latin} · منتجنا الأول</p>
              <h1 id="hero-title" className="hero__title">
                <span className="grad-text">{BRAND.name}</span>
              </h1>
              <p className="hero__lede">
                {BRAND.tagline}. باذنجان بلدي محشي بالجوز والفليفلة الحمراء، مغمور بزيت الزيتون، ومحضّر باليد
                كما تعلّمناه من بيوت جدّاتنا.
              </p>
              <div className="actions">
                <a className="btn btn--fill" href={SOCIAL.instagram} target="_blank" rel="noopener noreferrer">
                  اطلب مرطبانك
                </a>
                <a className="btn btn--ghost" href="#story">اقرأ الحكاية</a>
              </div>
            </div>
            <div className="hero__stage">
              <div className="hero__tilt" ref={tiltRef}>
                <MakdousJar />
              </div>
            </div>
          </div>
          <a href="#product" className="hero__cue" aria-label="انزل إلى المكدوس"><i /></a>
        </section>

        <section id="product" className="section">
          <div className="wrap">
            <h2 className="split">
              مكدوس واحد. <span>ولا تنازل في أي تفصيل.</span>
            </h2>
            <div className="bento">
              {FEATURES.map(({ icon: Icon, title, text }, i) => (
                <article key={title} className={`tile ${i === 0 || i === 3 ? 'tile--wide' : ''}`}>
                  <span className="tile__icon"><Icon /></span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="story" className="band">
          <div className="hero__aura hero__aura--band" aria-hidden="true"><i /><i /><i /></div>
          <div className="wrap">
            <h2 className="split split--band">
              لكل مرطبان أصل، <span className="grad-text">ولكل لقمة حكاية.</span>
            </h2>
            <p className="band__lede">
              المكدوس عندنا ليس منتجًا من خط إنتاج. هو موسم كامل من السلق والكبس والحشو والانتظار، نعيده كل مرة
              بالصبر نفسه.
            </p>
            <ol className="steps">
              {STEPS.map((s) => (
                <li key={s.n} className="step">
                  <span className="step__n">{s.n}</span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="order" className="section closing">
          <div className="wrap">
            <h2 className="split split--center">
              جاهز لأول لقمة؟ <span>راسلنا واطلب مرطبانك.</span>
            </h2>
            <p className="closing__lede">نستقبل الطلبات عبر إنستغرام وفيسبوك، ونجهّز كل طلب طازجًا.</p>
            <div className="actions actions--center">
              <a className="btn btn--fill" href={SOCIAL.instagram} target="_blank" rel="noopener noreferrer">
                <InstagramIcon /> إنستغرام
              </a>
              <a className="btn btn--ghost" href={SOCIAL.facebook} target="_blank" rel="noopener noreferrer">
                <FacebookIcon /> فيسبوك
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap footer__inner">
          <div>
            <strong className="footer__brand">{BRAND.name}</strong>
            <p>{BRAND.tagline}</p>
          </div>
          <Socials />
          <p className="footer__copy">© {new Date().getFullYear()} {BRAND.name} · {BRAND.latin}</p>
        </div>
      </footer>
    </>
  );
}
