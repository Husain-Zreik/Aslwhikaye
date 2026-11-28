import Anatomy from './components/Anatomy.jsx';
import Pricing from './components/Pricing.jsx';
import Village from './components/Village.jsx';
import { Divider, Star, arabicNumber } from './components/Ornaments.jsx';
import { ThemeToggle } from './components/Appearance.jsx';
import { ArrowIcon, FacebookIcon, InstagramIcon } from './components/Icons.jsx';
import { BRAND, OFFER, SOCIAL, orderHref } from './config.js';
import { FAQ } from './content.js';
import { useTheme } from './theme.js';
import { useBook } from './book.js';

// The book's pages, in order. A page is one screen; swipe (or scroll) to turn it.
const PAGES = [
  { id: 'top', name: 'الغلاف' },
  { id: 'origin', name: 'الأصل' },
  { id: 'secret', name: 'السرّ' },
  { id: 'season', name: 'الموسم' },
  { id: 'prices', name: 'الأسعار' },
  { id: 'faq', name: 'أسئلة' },
  { id: 'order', name: 'الخاتمة' },
];
const IDS = PAGES.map((p) => p.id);

const SEASON = [
  { title: 'منسلقه', text: 'على نار هادية، لحتى يطرى.' },
  { title: 'منكبسه', text: 'بالملح وتحت التقل، يوم كامل.' },
  { title: 'منحشيه', text: 'جوز، فلفل أحمر وتوم، بالإيد.' },
  { title: 'منعتّقه', text: 'بالمرطبان، تحت الزيت، لحتى يستوي.' },
];

function Socials() {
  return (
    <div className="socials">
      <a href={SOCIAL.instagram} target="_blank" rel="noopener noreferrer" aria-label="إنستغرام"><InstagramIcon /></a>
      <a href={SOCIAL.facebook} target="_blank" rel="noopener noreferrer" aria-label="فيسبوك"><FacebookIcon /></a>
    </div>
  );
}

// One page of the book, with its number at the foot.
function Leaf({ id, n, className = '', label, children }) {
  return (
    <section id={id} className={`leaf ${className}`} aria-label={label} aria-roledescription="صفحة">
      {/* the leaf holds the page's place in the book; the sheet is the paper that turns */}
      <div className="sheet">
        <div className="leaf__in">{children}</div>
        {n > 0 && <p className="leaf__no" aria-hidden="true">— {arabicNumber(n)} —</p>}
      </div>
    </section>
  );
}

function PageHead({ page, title, sub }) {
  return (
    <header className="ph">
      <p className="ph__label"><Star /> <span>{page}</span></p>
      <h2>{title}</h2>
      {sub && <p className="ph__sub">{sub}</p>}
    </header>
  );
}

export default function App() {
  const { toggleTheme } = useTheme();
  const { bookRef, index, goTo, next, prev } = useBook(IDS);
  const page = PAGES[index];
  const onCover = index === 0;

  return (
    <>
      <header className={`bar ${onCover ? '' : 'bar--paper'}`}>
        <div className="bar__inner">
          <a href="#top" className="bar__brand">
            <img src="/seal.webp" alt="" width="36" height="36" />
            <span>{BRAND.name}</span>
          </a>
          <p className="bar__page" aria-live="polite">{onCover ? '' : page.name}</p>
          <a className="bar__offer" href="#prices">
            <b>عرض</b> مرطبانين <strong dir="ltr">${OFFER.price}</strong>
          </a>
          <ThemeToggle onToggle={toggleTheme} />
        </div>
        <div className="thread" aria-hidden="true"><i /></div>
      </header>

      <main className="book" ref={bookRef} tabIndex={-1}>
        {/* ── Cover ── */}
        <Leaf id="top" className="leaf--cover" label="الغلاف">
          <div className="aura" aria-hidden="true"><i /><i /><i /></div>
          <div className="cover">
            <div className="cover__jar">
              <img
                src="/jar.webp"
                srcSet="/jar-300.webp 300w, /jar.webp 496w"
                sizes="(max-width: 760px) 42vw, 300px"
                width="496" height="968"
                alt="مرطبان مكدوس أصل وحكاية، مونة من جنوب لبنان، الخيام"
                fetchpriority="high"
              />
            </div>
            <div className="cover__copy">
              <h1 className="cover__title">
                <span className="cover__kicker">مكدوس بيتي · {BRAND.tagline}</span>
                <span className="cover__name">{BRAND.name}</span>
                <span className="cover__latin" lang="en">{BRAND.latin}</span>
              </h1>
              <Divider className="cover__divider" />
              <p className="cover__line">مونة لبنانية تقليدية بطعم أصيل، {BRAND.hands}.</p>
              <div className="cover__buy">
                <a className="btn btn--fill" href="#prices">
                  اطلب · مرطبانين بـ <bdi dir="ltr">${OFFER.price}</bdi>
                </a>
              </div>
              <button type="button" className="swipe-hint" onClick={next}>
                <span className="swipe-hint__hand" aria-hidden="true"><ArrowIcon /></span>
                اسحب لتقلب الصفحة
              </button>
            </div>
          </div>
        </Leaf>

        {/* ── 1. The origin ── */}
        <Leaf id="origin" n={1} label="الأصل">
          <PageHead page="الأصل" title={<>من {BRAND.place}،<br />جنوب لبنان.</>} />
          <figure className="figure">
            <Village />
          </figure>
          <p className="story">
            بالضيعة، المونة مش بس أكل: هي الشتوية، ولمّة العيلة، وريحة الباذنجان آخر الصيف. وهيدا المكدوس {BRAND.hands}، متل ما كان دايمًا.
          </p>
        </Leaf>

        {/* ── 2. The secret ── */}
        <Leaf id="secret" n={2} label="السرّ">
          <PageHead page="السرّ" title="ست مكوّنات، ولا شي غيرها." sub="اضغط على المكوّن لتشوفه." />
          <Anatomy />
        </Leaf>

        {/* ── 3. The season ── */}
        <Leaf id="season" n={3} className="leaf--wine" label="الموسم">
          <PageHead page="الموسم" title="موسم كامل من الصبر." />
          <ol className="season">
            {SEASON.map((s, i) => (
              <li key={s.title}>
                <span className="season__n" aria-hidden="true">{arabicNumber(i + 1)}</span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </Leaf>

        {/* ── 4. Prices ── */}
        <Leaf id="prices" n={4} className="leaf--ledger" label="الأسعار">
          <PageHead page="الأسعار" title="اختار مرطبانك." sub="كل مرطبان ١ كغ. الأسعار بالدولار." />
          <Pricing />
        </Leaf>

        {/* ── 5. Questions ── */}
        <Leaf id="faq" n={5} label="أسئلة">
          <PageHead page="أسئلة" title="بتسألوا كتير…" />
          <div className="faq">
            {FAQ.map(({ q, a }) => (
              <details key={q} className="faq__item">
                <summary><h3>{q}</h3></summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </Leaf>

        {/* ── The ending ── */}
        <Leaf id="order" n={6} className="leaf--end" label="الخاتمة">
          <div className="end">
            <img className="end__seal" src="/seal.webp" alt="ختم أصل وحكاية" width="120" height="120" loading="lazy" />
            <h2>وهيك خلصت الحكاية…<br /><span>وبلّشت حكايتك.</span></h2>
            <p className="end__sub">راسلنا، اختار مرطبانك، ومنتّفق معك عالتسليم.</p>
            <div className="actions">
              <a className="btn btn--fill" href={orderHref(OFFER)} target="_blank" rel="noopener noreferrer"><InstagramIcon /> اطلب على إنستغرام</a>
              <a className="btn btn--ghost" href={SOCIAL.facebook} target="_blank" rel="noopener noreferrer"><FacebookIcon /> فيسبوك</a>
            </div>
            <p className="the-end" aria-hidden="true"><Star /> تمّت <Star /></p>
            <footer className="colophon">
              <Socials />
              <p>© {new Date().getFullYear()} {BRAND.name} · {BRAND.latin} · {BRAND.place}، جنوب لبنان</p>
              <p className="colophon__credit">تصميم وتطوير <a className="colophon__huzk" href="https://huzk.site" dir="ltr">Huzk</a></p>
            </footer>
          </div>
        </Leaf>
      </main>

      {/* page turner: previous / where you are / next */}
      <nav className="turner" aria-label="تقليب الصفحات">
        <button type="button" className="turner__btn" onClick={prev} disabled={index === 0} aria-label="الصفحة السابقة">
          <ArrowIcon />
        </button>
        <ol className="turner__dots">
          {PAGES.map((p, i) => (
            <li key={p.id}>
              <button type="button" aria-label={p.name} aria-current={i === index ? 'page' : undefined} onClick={() => goTo(i)} />
            </li>
          ))}
        </ol>
        <button type="button" className="turner__btn turner__btn--next" onClick={next} disabled={index === PAGES.length - 1} aria-label="الصفحة التالية">
          <ArrowIcon />
        </button>
      </nav>
    </>
  );
}
