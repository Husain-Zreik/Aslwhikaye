import { MoonIcon, SunIcon } from './Icons.jsx';

// Both icons are in the HTML; CSS shows the one for the current mode (no flash before hydration).
export function ThemeToggle({ onToggle }) {
  return (
    <button type="button" className="icon-btn theme-toggle" onClick={onToggle} aria-label="تبديل الوضع الفاتح والداكن" title="فاتح / داكن">
      <span className="theme-toggle__sun"><SunIcon /></span>
      <span className="theme-toggle__moon"><MoonIcon /></span>
    </button>
  );
}
