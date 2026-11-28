import { useCallback, useEffect, useState } from 'react';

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

// Light or dark. index.html's inline script sets <html data-theme> before the first paint;
// the page is prerendered, so the first render assumes light and the real mode is read once mounted.
export function useTheme() {
  const [theme, setTheme] = useState('light');
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme || 'light');
    setReady(true);
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = (e) => !read('theme') && setTheme(e.matches ? 'dark' : 'light');
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (ready) document.documentElement.dataset.theme = theme;
  }, [theme, ready]);

  const toggleTheme = useCallback(() => {
    setTheme((t) => {
      const next = t === 'dark' ? 'light' : 'dark';
      write('theme', next);
      return next;
    });
  }, []);

  return { theme, toggleTheme };
}
