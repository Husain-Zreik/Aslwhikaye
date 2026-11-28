// Chapter one's picture: a mountain village in ink, the old Lebanese house (red-tile roof,
// three arches), olive trees, the terraces. Its layers drift apart a little as the page scrolls.

export default function Village() {
  return (
    <svg className="village" viewBox="0 0 480 280" role="img" aria-label="رسمة لضيعة لبنانية: بيت بقرميد أحمر وقناطر، وشجر زيتون على الجبل">
      <defs>
        <clipPath id="v-frame"><rect x="0" y="0" width="480" height="280" rx="20" /></clipPath>
      </defs>
      <g clipPath="url(#v-frame)">
        {/* sky and sun */}
        <rect width="480" height="280" style={{ fill: 'var(--surface)' }} />
        <circle className="v-sun" cx="360" cy="74" r="34" style={{ fill: 'var(--accent)' }} opacity=".28" />
        <circle cx="360" cy="74" r="20" style={{ fill: 'var(--accent)' }} opacity=".5" />

        {/* far mountains */}
        <g className="v-layer v-layer--far">
          <path d="M-10 170 L70 96 L130 140 L210 70 L300 150 L370 104 L490 168 V290 H-10 Z" style={{ fill: 'var(--accent-2)' }} opacity=".22" />
        </g>

        {/* terraces with olive trees */}
        <g className="v-layer v-layer--mid">
          <path d="M-10 200 Q120 168 250 184 T490 178 V290 H-10 Z" style={{ fill: 'var(--accent-2)' }} opacity=".35" />
          {[[60, 186], [100, 180], [300, 182], [430, 176]].map(([x, y]) => (
            <g key={x} transform={`translate(${x} ${y})`}>
              <path d="M0 0 v-12" stroke="currentColor" strokeWidth="2" />
              <ellipse cx="0" cy="-18" rx="13" ry="9" style={{ fill: 'var(--accent-2)' }} stroke="currentColor" strokeWidth="1.2" />
            </g>
          ))}
        </g>

        {/* the house */}
        <g className="v-layer v-layer--near" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
          <path d="M150 236 V166 H300 V236" style={{ fill: 'var(--bg)' }} />
          <path d="M140 168 L225 122 L310 168 Z" style={{ fill: 'var(--primary)' }} />
          <path d="M162 158 L225 130 M288 158 L225 130" opacity=".35" />
          {/* three arches */}
          {[190, 225, 260].map((x) => (
            <path key={x} d={`M${x - 13} 218 V196 a13 13 0 0 1 26 0 V218`} style={{ fill: 'var(--deep)' }} opacity=".85" />
          ))}
          <path d="M176 218 H274" />
          {/* door and window */}
          <path d="M160 236 V214 a9 9 0 0 1 18 0 V236" />
          <rect x="280" y="190" width="12" height="16" />
          {/* jars drying on the roof wall: the season */}
          <g style={{ fill: 'var(--accent)' }}>
            <rect x="302" y="226" width="9" height="11" rx="2" />
            <rect x="314" y="228" width="8" height="9" rx="2" />
          </g>
        </g>

        {/* ground and a big olive tree in front */}
        <g className="v-layer v-layer--front">
          <path d="M-10 236 Q240 226 490 238 V290 H-10 Z" style={{ fill: 'var(--bg-alt)' }} stroke="currentColor" strokeWidth="1.5" />
          <g transform="translate(400 238)" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M0 0 C-2 -18 6 -26 2 -44 M2 -30 C10 -36 18 -36 22 -44" fill="none" />
            <ellipse cx="-6" cy="-58" rx="30" ry="18" style={{ fill: 'var(--accent-2)' }} strokeWidth="1.4" />
            <ellipse cx="22" cy="-52" rx="20" ry="13" style={{ fill: 'var(--accent-2)' }} strokeWidth="1.4" />
          </g>
          <g transform="translate(70 240)" stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round">
            <path d="M0 0 C0 -12 -4 -18 -2 -28" />
            <ellipse cx="-2" cy="-36" rx="18" ry="11" style={{ fill: 'var(--accent-2)' }} />
          </g>
        </g>
      </g>
      <rect x="1" y="1" width="478" height="278" rx="20" fill="none" stroke="currentColor" strokeWidth="1.5" opacity=".5" />
    </svg>
  );
}
