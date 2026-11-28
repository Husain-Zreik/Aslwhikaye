import { useEffect, useRef, useState } from 'react';
import MakdousJar from './components/MakdousJar.jsx';
import Anatomy from './components/Anatomy.jsx';
import Pricing from './components/Pricing.jsx';
import Village from './components/Village.jsx';
import { Divider, Star, Stitch, ORDINALS, arabicNumber } from './components/Ornaments.jsx';
import { PalettePicker, ThemeToggle } from './components/Appearance.jsx';
import {
  BasketIcon, BreadIcon, ChatIcon, DropIcon, FacebookIcon, InstagramIcon, JarIcon, PlateIcon, ShadeIcon, SpoonIcon, TeaIcon,
} from './components/Icons.jsx';
import { BRAND, OFFER, SOCIAL, orderHref } from './config.js';
import { FAQ } from './content.js';
import { useAppearance } from './theme.js';
import { useReading, useReveal } from './story.js';

// The book: the cover, the contents, the chapters (and the shop's ledger between two of them),
// the questions in the margin, and the ending.
const CHAPTERS = [
  { id: 'ch-origin', n: 1, name: 'الأصل' },
  { id: 'prices', name: 'دفتر الدكّانة', note: 'الأسعار' },
  { id: 'ch-season', n: 2, name: 'الموسم' },
  { id: 'ch-secret', n: 3, name: 'السرّ' },
  { id: 'ch-table', n: 4, name: 'السفرة' },
  { id: 'ch-keep', n: 5, name: 'المونة' },
  { id: 'faq', name: 'على الهامش', note: 'أسئلة' },
  { id: 'order', name: 'الخاتمة', note: 'اطلب' },
];
const chapterLabel = (c) => (c.n ? `الفصل ${ORDINALS[c.n - 1]}` : c.note);

const SEASON = [
  { when: 'آخر الصيف', title: 'منختار الباذنجان', text: 'حبّات بلدية صغيرة ومتساوية، من موسمها.' },
  { when: 'اليوم الأول', title: 'منسلقه', text: 'على نار هادية، لحتى يطرى بلا ما يتفتّت.' },
  { when: 'يوم كامل', title: 'منكبسه', text: 'بالملح وتحت التقل، لحتى يطلع ماؤه المرّ.' },
  { when: 'بالإيد', title: 'منحشيه', text: 'منشقّ كل حبّة ومنعبّيها جوز وفليفلة وتوم.' },
  { when: 'أيام وأسابيع', title: 'منعتّقه', text: 'منرصّه بالمرطبان، منغمره بالزيت، ومنتركه يرتاح.' },
];

const TABLE = [
  { icon: BreadIcon, title: 'ترويقة الصبح', text: 'حبّة مكدوس على رغيف سخن، وما في أطيب.' },
  { icon: PlateIcon, title: 'مع اللبنة والزيتون', text: 'نجمة صحن المازة وسفرة العيلة.' },
  { icon: TeaIcon, title: 'مع كاسة شاي', text: 'العشا الخفيف اللي ما بيخيّب.' },
  { icon: BasketIcon, title: 'زوّادة الطريق', text: 'سندويشة مكدوس للمدرسة والشغل والمشوار.' },
];

const KEEP = [
  { icon: DropIcon, text: 'خلّي الحبّات مغمورة بالزيت دايمًا.' },
  { icon: SpoonIcon, text: 'استعمل معلقة نضيفة وناشفة.' },
  { icon: ShadeIcon, text: 'احفظه بمكان بارد بعيد عن الشمس، وبالبرّاد بعد الفتح.' },
];

const ORDER = [
  { icon: ChatIcon, title: 'راسلنا', text: 'على إنستغرام أو فيسبوك.' },
  { icon: JarIcon, title: 'اختار', text: 'مرطبان واحد، أو عرض المرطبانين.' },
  { icon: BasketIcon, title: 'استلم مونتك', text: 'منجهّز طلبك ومنتّفق معك عالتسليم.' },
];

function useCover() {
  const tiltRef = useRef(null);
  const [past, setPast] = useState(false);

  useEffect(() => {
    // A link to a section (huzk.site/#prices): the page renders after the browser looked for it.
    const target = window.location.hash && document.getElementById(window.location.hash.slice(1));
    if (target) target.scrollIntoView({ behavior: 'instant' });

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const onScroll = () => setPast(window.scrollY > window.innerHeight * 0.6);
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

  return { tiltRef, past };
}

// Phones: a bar at the bottom with the offer, once past the cover, out of the way while the
// prices or the ending are on screen.
function useStickyBar() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const seen = new Map();
    const ids = ['prices', 'order'];
    const targets = ids.map((id) => document.getElementById(id)).filter(Boolean);
    const cover = document.querySelector('.cover');
    if (cover) targets.push(cover);
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => seen.set(e.target, e.isIntersecting));
      const busy = (cover && seen.get(cover)) || ids.some((id) => seen.get(document.getElementById(id)));
      setShow(!busy);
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

// A chapter's opening: "الفصل الثاني · الموسم", the star, the heading, a line under it.
function ChapterHead({ chapter, title, sub, center }) {
  return (
    <header className={`ch-head ${center ? 'ch-head--center' : ''}`} data-reveal>
      <p className="ch-head__label">
        <span>{chapterLabel(chapter)}</span>
        <Star />
        <span>{chapter.name}</span>
      </p>
      <h2 id={`${chapter.id}-title`}>{title}</h2>
      {sub && <p className="ch-head__sub">{sub}</p>}
    </header>
  );
}

function Chapter({ id, className = '', children, page }) {
  const chapter = CHAPTERS.find((c) => c.id === id);
  return (
    <section id={id} className={`chapter ${className}`} aria-labelledby={`${id}-title`} data-chapter={chapter.name}>
      <div className="page">
        {children}
        {page && <p className="page__no" aria-hidden="true">— {arabicNumber(page)} —</p>}
      </div>
    </section>
  );
}

export default function App() {
  const { tiltRef, past } = useCover();
  const { palette, setPalette, theme, toggleTheme } = useAppearance();
  const showBar = useStickyBar();
  const reading = useReading(CHAPTERS);
  useReveal();

  return (
    <>
      <header className={`bar ${past ? 'bar--paper' : ''}`}>
        <div className="bar__inner">
          <a href="#top" className="bar__brand">
            <img src="/favicon.svg" alt="" width="32" height="32" />
            <span>{BRAND.name}</span>
          </a>
          <p className="bar__chapter" aria-live="polite">
            {reading && (
              <>
                <span className="bar__chapter-label">{chapterLabel(reading)}</span>
                <span>{reading.name}</span>
              </>
            )}
          </p>
          <nav className="bar__links" aria-label="الفهرس">
            <a href="#contents">الفهرس</a>
            <a href="#prices">الأسعار</a>
            <a href="#faq">أسئلة</a>
          </nav>
          <div className="bar__tools">
            <Socials />
            <ThemeToggle onToggle={toggleTheme} />
          </div>
        </div>
        <div className="thread" aria-hidden="true"><i /></div>
      </header>

      <main id="top">
        {/* ── The cover ── */}
        <section className="cover" aria-labelledby="cover-title">
          <div className="aura" aria-hidden="true"><i /><i /><i /></div>
          <Stitch className="cover__stitch cover__stitch--top" />
          <div className="cover__frame">
            <div className="cover__grid">
              <div className="cover__copy">
                <h1 id="cover-title" className="cover__title">
                  <span className="cover__kicker">مكدوس بيتي لبناني · {BRAND.latin}</span>
                  <span className="cover__name">{BRAND.name}</span>
                </h1>
                <Divider className="cover__divider" />
                <p className="cover__once">
                  كان يا ما كان، بضيعة صغيرة على كتف الجبل، موسم ما بيخلص إلا لمّا تتعبّى المرطبانات: باذنجان بلدي،
                  جوز، فليفلة حمرا، وزيت زيتون. وهيدي حكايته.
                </p>
                <div className="cover__buy">
                  <a className="offer-chip" href="#prices">
                    <b>عرض</b>
                    <span>مرطبانين بـ <strong dir="ltr">${OFFER.price}</strong> <s dir="ltr">${OFFER.was}</s></span>
                  </a>
                  <div className="actions">
                    <a className="btn btn--fill" href="#prices">اطلب مرطبانك</a>
                    <a className="btn btn--ghost" href="#ch-origin">اقرأ الحكاية</a>
                  </div>
                </div>
              </div>
              <div className="cover__stage">
                <div className="cover__tilt" ref={tiltRef}><MakdousJar /></div>
              </div>
            </div>
          </div>
          <Stitch className="cover__stitch cover__stitch--bottom" />
          <a href="#contents" className="cover__cue">
            <span>اقلب الصفحة</span>
            <i aria-hidden="true" />
          </a>
        </section>

        {/* ── Contents ── */}
        <section id="contents" className="contents" aria-labelledby="contents-title">
          <div className="page page--narrow" data-reveal>
            <h2 id="contents-title" className="contents__title">الفهرس</h2>
            <Divider />
            <ol className="toc">
              {CHAPTERS.map((c, i) => (
                <li key={c.id}>
                  <a href={`#${c.id}`}>
                    <span className="toc__label">{chapterLabel(c)}</span>
                    <span className="toc__name">{c.name}</span>
                    <span className="toc__dots" aria-hidden="true" />
                    <span className="toc__page" aria-hidden="true">{arabicNumber(i + 1)}</span>
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ── Chapter 1: the origin ── */}
        <Chapter id="ch-origin" page={1}>
          <div className="book-col">
            <ChapterHead chapter={CHAPTERS[0]} title="من ضيعة، من بيت، ومن إيدين بتعرف شغلها." />
            <p className="story" data-reveal>
              بالضيعة، المونة مش بس أكل. هي تحضير للشتوية، ولمّة العيلة حوالين الطشت، وريحة الباذنجان المسلوق اللي
              بتعبّي الحارة آخر الصيف.
            </p>
          </div>
          <figure className="figure" data-reveal>
            <Village />
            <figcaption>بيت الضيعة: قرميد أحمر، تلات قناطر، وزيتونة قدّام الباب.</figcaption>
          </figure>
          <div className="book-col">
            <p className="story" data-reveal>
              أصل وحكاية طلعت من هالمطبخ: نفس الطريقة، نفس الصبر، ونفس المكوّنات اللي ما بتتغيّر من جيل لجيل.
              ما في استعجال، وما في بدائل.
            </p>
            <blockquote className="pull" data-reveal>
              <Star />
              <p>المكدوس الطيّب ما بيستعجل.</p>
            </blockquote>
          </div>
        </Chapter>

        {/* ── Between two chapters: the shop's ledger (prices) ── */}
        <Chapter id="prices" className="ledger-page" page={2}>
          <ChapterHead center chapter={CHAPTERS[1]} title="اختار مرطبانك." sub="خيارين بس، والحساب واضح." />
          <Pricing />
        </Chapter>

        {/* ── Chapter 2: the season ── */}
        <Chapter id="ch-season" className="chapter--night" page={3}>
          <div className="aura aura--band" aria-hidden="true"><i /><i /><i /></div>
          <div className="book-col">
            <ChapterHead chapter={CHAPTERS[2]} title="آخر الصيف، بتبلّش الحكاية." sub="المكدوس عنّا مش خط إنتاج. هو موسم كامل من الصبر، منعيده كل سنة بنفس الطريقة." />
            <ol className="season">
              {SEASON.map((s, i) => (
                <li key={s.title} className="season__step" data-reveal style={{ '--i': i }}>
                  <span className="season__n" aria-hidden="true">{arabicNumber(i + 1)}</span>
                  <div>
                    <span className="season__when">{s.when}</span>
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </Chapter>

        {/* ── Chapter 3: the secret (what's inside) ── */}
        <Chapter id="ch-secret" page={4}>
          <ChapterHead chapter={CHAPTERS[3]} title="خمس مكوّنات، ولا شي غيرها." sub="مرّق إصبعك على المكوّن لتشوف وين هو بحبّة المكدوس." />
          <div data-reveal><Anatomy /></div>
        </Chapter>

        {/* ── Chapter 4: the table ── */}
        <Chapter id="ch-table" className="chapter--alt" page={5}>
          <ChapterHead chapter={CHAPTERS[4]} title="من الترويقة للعشا." sub="المكدوس ضيف كل وجبة. هيك منحبّه:" />
          <div className="table">
            {TABLE.map(({ icon: Icon, title, text }) => (
              <article key={title} className="dish" data-reveal>
                <span className="dish__icon"><Icon /></span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </Chapter>

        {/* ── Chapter 5: the pantry (keeping it) ── */}
        <Chapter id="ch-keep" page={6}>
          <div className="keep">
            <ChapterHead chapter={CHAPTERS[5]} title="كيف بتحافظ على طعمه؟" sub="المكدوس بيعيش طويل إذا انتبهت لتلات شغلات." />
            <div className="label-card" data-reveal>
              <p className="label-card__brand">{BRAND.name}</p>
              <ul>
                {KEEP.map(({ icon: Icon, text }) => (
                  <li key={text}><span className="label-card__icon"><Icon /></span>{text}</li>
                ))}
              </ul>
              <p className="label-card__foot">باذنجان · جوز · فليفلة حمرا · توم · ملح · زيت زيتون</p>
            </div>
          </div>
        </Chapter>

        {/* ── In the margin: questions ── */}
        <Chapter id="faq" className="chapter--alt" page={7}>
          <div className="faq">
            <ChapterHead chapter={CHAPTERS[6]} title="أسئلة بتنسأل كتير." />
            <div className="faq__list" data-reveal>
              {FAQ.map(({ q, a }) => (
                <details key={q} className="faq__item">
                  <summary><h3>{q}</h3></summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </div>
        </Chapter>

        {/* ── The ending: order ── */}
        <Chapter id="order" className="ending">
          <ChapterHead center chapter={CHAPTERS[7]} title={<>وهيك خلصت حكايتنا… <span className="grad-text">وبلّشت حكايتك.</span></>} />
          <ol className="order__steps">
            {ORDER.map(({ icon: Icon, title, text }, i) => (
              <li key={title} className="order__step" data-reveal>
                <span className="order__icon"><Icon /><b>{arabicNumber(i + 1)}</b></span>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
          <div className="actions actions--center">
            <a className="btn btn--fill" href={orderHref(OFFER)} target="_blank" rel="noopener noreferrer"><InstagramIcon /> اطلب على إنستغرام</a>
            <a className="btn btn--ghost" href={SOCIAL.facebook} target="_blank" rel="noopener noreferrer"><FacebookIcon /> اطلب على فيسبوك</a>
          </div>
          <p className="the-end" aria-hidden="true"><Star /> تمّت <Star /></p>
        </Chapter>
      </main>

      <footer className="footer">
        <Stitch />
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
