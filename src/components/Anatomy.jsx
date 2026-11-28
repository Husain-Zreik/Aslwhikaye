import { useState } from 'react';

// "What's inside": one stuffed makdous, cut open. Pointing at an ingredient lights up its part.
export const INGREDIENTS = [
  { id: 'eggplant', name: 'باذنجان بلدي صغير', text: 'حبات صغيرة متساوية، تُسلق حتى تطرى وتُكبس بالملح يومًا كاملًا حتى يخرج ماؤها المرّ.' },
  { id: 'walnut', name: 'جوز محمّص', text: 'قلب الحشوة. جوز حقيقي، بكرم، يعطي كل لقمة قرمشتها.' },
  { id: 'pepper', name: 'فليفلة حمراء', text: 'مطحونة ومصفّاة، تعطي اللون والحرارة اللطيفة.' },
  { id: 'garlic', name: 'ثوم وملح', text: 'ثوم مدقوق وملح بالميزان، لا أكثر ولا أقل.' },
  { id: 'oil', name: 'زيت زيتون', text: 'يغمر المرطبان كله، يحفظ المكدوس ويعتّق طعمه مع الأيام.' },
];

function Makdous({ active }) {
  return (
    <svg className="anat__art" viewBox="0 0 420 320" data-active={active || undefined} aria-hidden="true">
      <defs>
        <radialGradient id="an-skin" cx=".35" cy=".3" r=".85">
          <stop offset="0" stopColor="#8a55c9" />
          <stop offset=".55" stopColor="#4b2373" />
          <stop offset="1" stopColor="#24102f" />
        </radialGradient>
        <linearGradient id="an-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d9503a" />
          <stop offset="1" stopColor="#a52d20" />
        </linearGradient>
        <radialGradient id="an-oil" cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor="#f2c25a" stopOpacity=".55" />
          <stop offset="1" stopColor="#f2c25a" stopOpacity="0" />
        </radialGradient>
      </defs>

      <g className="part part--oil">
        <ellipse cx="210" cy="170" rx="200" ry="135" fill="url(#an-oil)" />
        <path d="M118 236c0 10 7 18 7 24a7 7 0 0 1-14 0c0-6 7-14 7-24z" fill="#e3ad3e" />
        <path d="M300 240c0 8 6 14 6 19a6 6 0 0 1-12 0c0-5 6-11 6-19z" fill="#e3ad3e" />
        <path d="M70 150q-10 -40 30 -70" fill="none" stroke="#e3ad3e" strokeWidth="4" strokeLinecap="round" opacity=".6" />
      </g>

      <g className="part part--eggplant">
        <path d="M70 170 C70 100 150 70 230 78 C310 86 352 120 352 165 C352 215 300 248 220 250 C130 252 70 230 70 170 Z" fill="url(#an-skin)" />
        <ellipse cx="150" cy="112" rx="46" ry="12" fill="#fff" opacity=".18" transform="rotate(-10 150 112)" />
        <path d="M350 150 C372 132 398 140 404 160 C398 184 372 190 350 176 C360 168 360 158 350 150 Z" fill="#4f7a3a" />
        <path d="M398 160 L414 154" stroke="#4f7a3a" strokeWidth="6" strokeLinecap="round" />
      </g>

      {/* the slit, with the stuffing */}
      <g className="part part--pepper">
        <path d="M100 168 C150 128 270 124 330 160 C270 198 150 200 100 168 Z" fill="url(#an-fill)" />
        {[[140, 162], [190, 150], [250, 150], [300, 162], [210, 178], [160, 176], [270, 174]].map(([x, y]) => (
          <circle key={`${x}${y}`} cx={x} cy={y} r="3" fill="#7d1d14" opacity=".55" />
        ))}
      </g>
      <g className="part part--walnut">
        {[[150, 156, 15], [205, 146, -10], [262, 152, 20], [232, 170, -25], [178, 172, 5], [296, 164, 8]].map(([x, y, r]) => (
          <g key={`${x}${y}`} transform={`translate(${x} ${y}) rotate(${r})`}>
            <path d="M-11 0 C-11 -8 -3 -10 0 -6 C3 -10 11 -8 11 0 C11 7 3 9 0 5 C-3 9 -11 7 -11 0 Z" fill="#c89a62" />
            <path d="M0 -6 V5 M-6 -2 q3 2 0 4 M6 -2 q-3 2 0 4" fill="none" stroke="#8a5f33" strokeWidth="1.4" strokeLinecap="round" />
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
      <div className="anat__stage">
        <Makdous active={active} />
      </div>
      <ol className="anat__list" onPointerLeave={() => setActive(null)}>
        {INGREDIENTS.map((ing, i) => (
          <li key={ing.id}>
            <button
              type="button"
              className={`anat__item ${active === ing.id ? 'is-active' : ''}`}
              onPointerEnter={() => setActive(ing.id)}
              onFocus={() => setActive(ing.id)}
              onBlur={() => setActive(null)}
              onClick={() => setActive((a) => (a === ing.id ? null : ing.id))}
            >
              <span className="anat__n">{['١', '٢', '٣', '٤', '٥'][i]}</span>
              <span>
                <strong>{ing.name}</strong>
                <span className="anat__text">{ing.text}</span>
              </span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
