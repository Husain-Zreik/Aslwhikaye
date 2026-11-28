import { useCallback, useEffect, useState } from 'react';

export const PALETTES = [
  { id: 'pantry', name: 'مونة البيت', hint: 'كريمي دافئ، باذنجاني وفليفلة', swatches: ['#3B1F3F', '#F7F0E3', '#B23A2B', '#C99A2E', '#5E6B2F'] },
  { id: 'gold', name: 'باذنجان وذهب', hint: 'فاخر، باذنجاني داكن وذهبي', swatches: ['#140A17', '#5B2A6E', '#D4A341', '#F5EBDD', '#A8323E'] },
  { id: 'olive', name: 'زيتون وفخّار', hint: 'ريفي، أخضر زيتوني وطين', swatches: ['#2A2E17', '#FAF3E6', '#C4572E', '#D9A441', '#6B4226'] },
  { id: 'modern', name: 'عصري نظيف', hint: 'أبيض، لون باذنجاني واحد', swatches: ['#2D1530', '#FFFFFF', '#C0392B', '#6B2F6E', '#F6F3F7'] },
];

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
  const [palette, setPaletteState] = useState('pantry');
  const [theme, setThemeState] = useState('light');
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    setPaletteState(root.dataset.palette || 'pantry');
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
