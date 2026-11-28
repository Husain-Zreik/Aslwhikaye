import { useEffect, useRef, useState } from 'react';
import { PALETTES } from '../theme.js';
import { MoonIcon, PaletteIcon, SunIcon } from './Icons.jsx';

// Both icons are in the HTML; CSS shows the one for the current mode (no flash before hydration).
export function ThemeToggle({ onToggle }) {
  return (
    <button type="button" className="icon-btn theme-toggle" onClick={onToggle} aria-label="تبديل الوضع الفاتح والداكن" title="فاتح / داكن">
      <span className="theme-toggle__sun"><SunIcon /></span>
      <span className="theme-toggle__moon"><MoonIcon /></span>
    </button>
  );
}

// A floating picker for comparing the palettes while the brand colours are being chosen.
export function PalettePicker({ palette, setPalette, theme, onToggleTheme }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e) => ref.current && !ref.current.contains(e.target) && setOpen(false);
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div className={`picker ${open ? 'picker--open' : ''}`} ref={ref}>
      <div className="picker__panel" role="dialog" aria-label="لوحات الألوان" hidden={!open}>
        <div className="picker__head">
          <strong>لوحة الألوان</strong>
          <div className="picker__mode" role="group" aria-label="الوضع">
            <button type="button" aria-pressed={theme === 'light'} onClick={() => theme !== 'light' && onToggleTheme()}>
              <SunIcon /> فاتح
            </button>
            <button type="button" aria-pressed={theme === 'dark'} onClick={() => theme !== 'dark' && onToggleTheme()}>
              <MoonIcon /> داكن
            </button>
          </div>
        </div>
        <ul className="picker__list">
          {PALETTES.map((p) => (
            <li key={p.id}>
              <button type="button" className="picker__item" aria-pressed={palette === p.id} onClick={() => setPalette(p.id)}>
                <span className="picker__swatches" aria-hidden="true">
                  {p.swatches.map((c) => (
                    <i key={c} style={{ background: c }} />
                  ))}
                </span>
                <span className="picker__name">{p.name}</span>
                <span className="picker__hint">{p.hint}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <button type="button" className="picker__fab" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label="اختر لوحة الألوان">
        <PaletteIcon />
        <span>الألوان</span>
      </button>
    </div>
  );
}
