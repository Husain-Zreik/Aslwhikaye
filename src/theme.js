import { useCallback, useEffect, useState } from 'react';

export const PALETTES = [
  { id: 'paper', name: 'ورق عتيق', hint: 'ورق أصفر، حبر بنّي، أحمر التطريز', swatches: ['#2F2216', '#F3E9D2', '#9E2A22', '#B5832A', '#5B6236'] },
  { id: 'clay', name: 'طين وزيتون', hint: 'فخّار، كروم زيتون، حجر الضيعة', swatches: ['#2C3119', '#EFE2CC', '#A4522F', '#B8892B', '#55602F'] },
  { id: 'tatreez', name: 'تطريز', hint: 'كتّان، خيط أحمر وخيط نيلي', swatches: ['#1B2040', '#F6EFE4', '#8E1B2B', '#2F3A66', '#B08A3A'] },
];
export const DEFAULT_PALETTE = 'paper';

function read(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}
function write(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* private mode: the choice just won't be remembered */
  }
}

// index.html's inline script sets <html data-palette data-theme> before the first paint.
// The page is prerendered, so the first render uses the defaults (the same as the HTML);
// the real choice is read once mounted, and from then on this keeps the attributes in step.
export function useAppearance() {
  const [palette, setPaletteState] = useState(DEFAULT_PALETTE);
  const [theme, setThemeState] = useState('light');
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    setPaletteState(root.dataset.palette || DEFAULT_PALETTE);
    setThemeState(root.dataset.theme || 'light');
    setReady(true);

    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = (e) => !read('theme') && setThemeState(e.matches ? 'dark' : 'light');
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (!ready) return;
    document.documentElement.dataset.palette = palette;
    document.documentElement.dataset.theme = theme;
  }, [palette, theme, ready]);

  const setPalette = useCallback((id) => {
    write('palette', id);
    setPaletteState(id);
  }, []);
  const toggleTheme = useCallback(() => {
    setThemeState((t) => {
      const next = t === 'dark' ? 'light' : 'dark';
      write('theme', next);
      return next;
    });
  }, []);

  return { palette, setPalette, theme, toggleTheme };
}
