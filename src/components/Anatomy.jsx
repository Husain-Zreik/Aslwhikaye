import { useState } from 'react';

// "The secret": one stuffed makdous, cut open, and the label's six ingredients.
// Tapping an ingredient lights up its part (salt has no part to show).
export const INGREDIENTS = [
  { id: 'eggplant', name: 'باذنجان' },
  { id: 'walnut', name: 'جوز' },
  { id: 'garlic', name: 'ثوم' },
  { id: 'pepper', name: 'فلفل أحمر' },
  { id: 'salt', name: 'ملح' },
  { id: 'oil', name: 'زيت' },
];
const DRAWN = new Set(['eggplant', 'walnut', 'garlic', 'pepper', 'oil']);

function Makdous({ active }) {
  return (
    <svg className="anat__art" viewBox="0 0 420 320" data-active={DRAWN.has(active) ? active : undefined} aria-hidden="true">
      <defs>
        <radialGradient id="an-skin" cx=".35" cy=".3" r=".85">
          <stop offset="0" stopColor="#6b4a3a" />
          <stop offset=".55" stopColor="#3f2418" />
          <stop offset="1" stopColor="#21120b" />
        </radialGradient>
        <linearGradient id="an-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c8402f" />
          <stop offset="1" stopColor="#8f2418" />
        </linearGradient>
        <radialGradient id="an-oil" cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor="#d9a64a" stopOpacity=".5" />
          <stop offset="1" stopColor="#d9a64a" stopOpacity="0" />
        </radialGradient>
      </defs>

      <g className="part part--oil">
        <ellipse cx="210" cy="170" rx="200" ry="135" fill="url(#an-oil)" />
        <path d="M118 236c0 10 7 18 7 24a7 7 0 0 1-14 0c0-6 7-14 7-24z" fill="#c9952f" />
        <path d="M300 240c0 8 6 14 6 19a6 6 0 0 1-12 0c0-5 6-11 6-19z" fill="#c9952f" />
      </g>
      <g className="part part--eggplant">
        <path d="M70 170 C70 100 150 70 230 78 C310 86 352 120 352 165 C352 215 300 248 220 250 C130 252 70 230 70 170 Z" fill="url(#an-skin)" />
        <ellipse cx="150" cy="112" rx="46" ry="12" fill="#fff" opacity=".16" transform="rotate(-10 150 112)" />
        <path d="M350 150 C372 132 398 140 404 160 C398 184 372 190 350 176 C360 168 360 158 350 150 Z" fill="#5c6a3c" />
        <path d="M398 160 L414 154" stroke="#5c6a3c" strokeWidth="6" strokeLinecap="round" />
      </g>
      <g className="part part--pepper">
        <path d="M100 168 C150 128 270 124 330 160 C270 198 150 200 100 168 Z" fill="url(#an-fill)" />
      </g>
      <g className="part part--walnut">
        {[[150, 156, 15], [205, 146, -10], [262, 152, 20], [232, 170, -25], [178, 172, 5], [296, 164, 8]].map(([x, y, r]) => (
          <g key={`${x}${y}`} transform={`translate(${x} ${y}) rotate(${r})`}>
            <path d="M-12 0 C-12 -9 -3 -11 0 -7 C3 -11 12 -9 12 0 C12 8 3 10 0 6 C-3 10 -12 8 -12 0 Z" fill="#c99a62" />
            <path d="M0 -7 V6 M-6 -2 q3 2 0 4 M6 -2 q-3 2 0 4" fill="none" stroke="#8a5f33" strokeWidth="1.4" strokeLinecap="round" />
          </g>
        ))}
      </g>
      <g className="part part--garlic">
        {[[124, 166], [168, 146], [228, 154], [282, 150], [250, 182], [196, 182], [314, 166]].map(([x, y]) => (
          <ellipse key={`${x}${y}`} cx={x} cy={y} rx="5" ry="3.4" fill="#f6ecd6" stroke="#d9c7a3" strokeWidth=".8" />
        ))}
      </g>
    </svg>
  );
}

export default function Anatomy() {
  const [active, setActive] = useState(null);
  return (
    <div className="anat">
      <Makdous active={active} />
      <ul className="anat__chips" aria-label="المكوّنات">
        {INGREDIENTS.map((ing) => (
          <li key={ing.id}>
            <button
              type="button"
              className={`chip ${active === ing.id ? 'is-active' : ''}`}
              aria-pressed={active === ing.id}
              onClick={() => setActive((a) => (a === ing.id ? null : ing.id))}
              onPointerEnter={(e) => e.pointerType === 'mouse' && setActive(ing.id)}
            >
              {ing.name}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
