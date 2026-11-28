import { useCallback, useEffect, useRef, useState } from 'react';

// The book: a row of full-screen pages, swiped like an Arabic book (the next page comes from
// the left). Native horizontal scroll-snap does the swiping; this keeps track of the open page,
// draws the page turn from the scroll position, turns pages from buttons, the keyboard and a
// mouse wheel, and opens the page a link points to.
const TURN_DEG = 38;

export function useBook(pageIds) {
  const bookRef = useRef(null);
  const updateRef = useRef(() => {});
  const [index, setIndex] = useState(0);
  const lock = useRef(0);

  // Right-to-left scrolls into negative offsets.
  const sign = () => (bookRef.current && getComputedStyle(bookRef.current).direction === 'rtl' ? -1 : 1);

  const goTo = useCallback((i, smooth = true) => {
    const book = bookRef.current;
    if (!book) return;
    const n = Math.max(0, Math.min(pageIds.length - 1, i));
    book.scrollTo({ left: sign() * n * book.clientWidth, behavior: smooth ? 'smooth' : 'instant' });
    const sheet = book.querySelector(`#${pageIds[n]} .sheet`);
    if (sheet && sheet.scrollTop) sheet.scrollTop = 0;
    if (!smooth) updateRef.current();
  }, [pageIds]);

  const next = useCallback(() => goTo(index + 1), [goTo, index]);
  const prev = useCallback(() => goTo(index - 1), [goTo, index]);

  // On every scroll frame: which page is open, and the turn of the page being left.
  useEffect(() => {
    const book = bookRef.current;
    if (!book) return undefined;
    const sheets = pageIds.map((id) => book.querySelector(`#${id} .sheet`));
    const leaves = pageIds.map((id) => book.querySelector(`#${id}`));
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let touched = new Set();
    let frame = 0;
    let last = -1;

    const update = () => {
      const w = book.clientWidth || 1;
      const x = Math.abs(book.scrollLeft) / w;
      const i = Math.max(0, Math.min(pageIds.length - 1, Math.round(x)));

      // the turn: page `a` lifts at its free edge and folds over the spine; `a + 1` comes out of the shade
      if (!still) {
        const a = Math.floor(x);
        const p = x - a;
        const now = new Set();
        if (p > 0.002 && sheets[a]) {
          sheets[a].style.transform = `rotateY(${(p * TURN_DEG).toFixed(2)}deg) translateZ(${(-p * 60).toFixed(1)}px)`;
          sheets[a].style.filter = `brightness(${(1 - p * 0.18).toFixed(3)})`;
          leaves[a].style.setProperty('--shade', p.toFixed(3));
          now.add(a);
          if (sheets[a + 1]) {
            sheets[a + 1].style.filter = `brightness(${(0.72 + 0.28 * p).toFixed(3)})`;
            now.add(a + 1);
          }
        }
        touched.forEach((k) => {
          if (!now.has(k) && sheets[k]) {
            sheets[k].style.transform = '';
            sheets[k].style.filter = '';
            leaves[k].style.removeProperty('--shade');
          }
        });
        touched = now;
      }

      document.documentElement.style.setProperty('--read', (x / (pageIds.length - 1)).toFixed(4));
      if (i === last) return;
      const first = last === -1;
      last = i;
      setIndex(i);
      // on load, leave the address alone: it may name the page to open (#prices)
      if (first) return;
      // the address follows the open page, so a shared link opens the same page
      history.replaceState(null, '', i === 0 ? window.location.pathname + window.location.search : `#${pageIds[i]}`);
    };
    updateRef.current = update;

    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    book.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    update();
    return () => {
      cancelAnimationFrame(frame);
      book.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [pageIds]);

  // Open the page in the address (huzk.site/#prices), again once fonts and images have settled
  // the layout; and follow in-page links as page turns.
  useEffect(() => {
    const i = pageIds.indexOf(window.location.hash.slice(1));
    const open = () => i > 0 && goTo(i, false);
    open();
    requestAnimationFrame(open);
    window.addEventListener('load', open, { once: true });
    document.fonts?.ready.then(open);

    const onClick = (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (!a) return;
      const j = pageIds.indexOf(a.getAttribute('href').slice(1) || 'top');
      if (j < 0) return;
      e.preventDefault();
      goTo(j);
    };
    document.addEventListener('click', onClick);
    return () => {
      window.removeEventListener('load', open);
      document.removeEventListener('click', onClick);
    };
    // only on arrival
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Keyboard: ← is the next page in an Arabic book, → the previous; PageDown/Space too.
  useEffect(() => {
    const onKey = (e) => {
      if (e.target.closest('input, textarea, select, [contenteditable], summary')) return;
      if (['ArrowLeft', 'PageDown', ' '].includes(e.key)) { e.preventDefault(); next(); }
      if (['ArrowRight', 'PageUp'].includes(e.key)) { e.preventDefault(); prev(); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [next, prev]);

  // A mouse wheel scrolls down: turn the page (unless the page itself still has text to scroll).
  useEffect(() => {
    const book = bookRef.current;
    if (!book) return undefined;
    const onWheel = (e) => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return; // a trackpad swiping sideways: native
      const sheet = e.target.closest('.sheet');
      if (sheet) {
        const canDown = sheet.scrollTop + sheet.clientHeight < sheet.scrollHeight - 2;
        const canUp = sheet.scrollTop > 2;
        if ((e.deltaY > 0 && canDown) || (e.deltaY < 0 && canUp)) return;
      }
      e.preventDefault();
      const now = Date.now();
      if (now < lock.current || Math.abs(e.deltaY) < 4) return;
      lock.current = now + 750;
      if (e.deltaY > 0) next(); else prev();
    };
    book.addEventListener('wheel', onWheel, { passive: false });
    return () => book.removeEventListener('wheel', onWheel);
  }, [next, prev]);

  return { bookRef, index, goTo, next, prev };
}
