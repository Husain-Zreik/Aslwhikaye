import { useCallback, useEffect, useState } from 'react';

export const PALETTES = [
  { id: 'pantry', name: 'مونة البيت', hint: 'كريمي دافئ، باذنجاني وفليفلة', swatches: ['#3B1F3F', '#F7F0E3', '#B23A2B', '#C99A2E', '#5E6B2F'] },
  { id: 'gold', name: 'باذنجان وذهب', hint: 'فاخر، باذنجاني داكن وذهبي', swatches: ['#140A17', '#5B2A6E', '#D4A341', '#F5EBDD', '#A8323E'] },
  { id: 'olive', name: 'زيتون وفخّار', hint: 'ريفي، أخضر زيتوني وطين', swatches: ['#2A2E17', '#FAF3E6', '#C4572E', '#D9A441', '#6B4226'] },
  { id: 'modern', name: 'عصري نظيف', hint: 'أبيض، لون باذنجاني واحد', swatches: ['#2D1530', '#FFFFFF', '#C0392B', '#6B2F6E', '#F6F3F7'] },
];

// index.html sets both attributes before the first paint; this keeps them in step.
function read(key, fallback) {
  try {
    return localStorage.getItem(key) || fallback;
  } catch {
    return fallback;
  }
}
function write(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* private mode: the choice just won't be remembered */
  }
}

export function useAppearance() {
  const root = document.documentElement;
  const [palette, setPaletteState] = useState(() => root.dataset.palette || read('palette', 'pantry'));
  const [theme, setThemeState] = useState(() => root.dataset.theme || 'light');

  useEffect(() => {
    root.dataset.palette = palette;
    root.dataset.theme = theme;
  }, [palette, theme, root]);

  // Follow the system until the visitor picks a mode themselves.
  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = (e) => {
      if (!read('theme', '')) setThemeState(e.matches ? 'dark' : 'light');
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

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
