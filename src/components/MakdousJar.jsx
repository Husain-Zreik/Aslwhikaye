// The hero's jar: drawn as a line first (like Calloop's logo), then filled — oil, the
// stuffed eggplants one by one, the lid, the label — and a light sweeps across it now and then.

const JAR =
  'M100 86 L220 86 Q220 112 248 126 Q262 134 262 152 L262 334 Q262 366 230 366 L90 366 Q58 366 58 334 L58 152 Q58 134 72 126 Q100 112 100 86 Z';
const LID =
  'M90 46 Q90 36 100 36 L220 36 Q230 36 230 46 L230 78 Q230 88 220 88 L100 88 Q90 88 90 78 Z';

// Rows of stuffed eggplants, packed the way they sit in a real jar.
const ROWS = [
  { y: 168, xs: [92, 140, 188, 234], tilt: -18 },
  { y: 212, xs: [112, 160, 208], tilt: 14 },
  { y: 300, xs: [92, 140, 188, 234], tilt: -12 },
  { y: 342, xs: [112, 160, 208], tilt: 16 },
];

function Eggplant({ x, y, tilt, i }) {
  return (
    <g
      className="egg"
      style={{ '--d': `${2.1 + i * 0.07}s` }}
      transform={`translate(${x} ${y}) rotate(${tilt})`}
    >
      <ellipse rx="25" ry="17" fill="url(#egg-skin)" />
      {/* the slit, showing the walnut and red-pepper stuffing */}
      <path d="M-14 -2 Q0 -9 14 -2 Q0 3 -14 -2 Z" fill="#c8402f" />
      <circle cx="-4" cy="-3" r="1.8" fill="#e9c58f" />
      <circle cx="5" cy="-3.5" r="1.5" fill="#e9c58f" />
      <path d="M20 -6 Q30 -8 31 0 Q30 7 20 6 Q24 0 20 -6 Z" fill="#4f7a3a" />
      <ellipse cx="-9" cy="-9" rx="7" ry="2.6" fill="#fff" opacity=".22" />
    </g>
  );
}

export default function MakdousJar() {
  let n = 0;
  return (
    <svg className="jar" viewBox="0 0 320 400" role="img" aria-label="مرطبان مكدوس أصل وحكاية">
      <defs>
        <linearGradient id="jar-stroke" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#7C6CF7" />
          <stop offset=".3" stopColor="#CE54DA" />
          <stop offset=".45" stopColor="#E952C6" />
          <stop offset=".7" stopColor="#FF6184" />
          <stop offset="1" stopColor="#FF9B3B" />
        </linearGradient>
        <radialGradient id="egg-skin" cx=".35" cy=".3" r=".8">
          <stop offset="0" stopColor="#8a55c9" />
          <stop offset=".55" stopColor="#4b2373" />
          <stop offset="1" stopColor="#24102f" />
        </radialGradient>
        <linearGradient id="oil" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FF9B3B" stopOpacity=".55" />
          <stop offset="1" stopColor="#b8621a" stopOpacity=".75" />
        </linearGradient>
        <linearGradient id="glass" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity=".16" />
          <stop offset=".25" stopColor="#fff" stopOpacity=".03" />
          <stop offset=".85" stopColor="#fff" stopOpacity=".02" />
          <stop offset="1" stopColor="#fff" stopOpacity=".12" />
        </linearGradient>
        <linearGradient id="sweep" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset=".5" stopColor="#fff" stopOpacity=".55" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <clipPath id="jar-inside">
          <path d={JAR} />
        </clipPath>
      </defs>

      <ellipse className="jar__shadow" cx="160" cy="378" rx="118" ry="12" />

      {/* contents */}
      <g clipPath="url(#jar-inside)">
        <rect className="jar__oil" x="50" y="132" width="220" height="250" fill="url(#oil)" />
        {ROWS.map((row) =>
          row.xs.map((x) => <Eggplant key={`${row.y}-${x}`} x={x} y={row.y} tilt={row.tilt} i={n++} />)
        )}
        <rect className="jar__glass" x="50" y="80" width="220" height="300" fill="url(#glass)" />
        <rect className="jar__sweep" x="-60" y="60" width="70" height="340" fill="url(#sweep)" transform="skewX(-18)" />
      </g>

      {/* the label */}
      <g className="jar__label">
        <rect x="76" y="232" width="168" height="62" rx="14" fill="#f8efe1" />
        <rect x="82" y="238" width="156" height="50" rx="10" fill="none" stroke="#c8402f" strokeWidth="1.2" strokeDasharray="3 3" />
        <text x="160" y="263" textAnchor="middle" className="jar__label-name">أصل وحكاية</text>
        <text x="160" y="281" textAnchor="middle" className="jar__label-kind">مكدوس بلدي</text>
      </g>

      {/* the line drawing */}
      <path className="draw draw--jar" d={JAR} pathLength="1" fill="none" stroke="url(#jar-stroke)" strokeWidth="5" strokeLinejoin="round" />
      <path className="draw draw--neck" d="M100 98 L220 98" pathLength="1" stroke="url(#jar-stroke)" strokeWidth="3" strokeLinecap="round" />

      <g className="jar__lid">
        <path d={LID} fill="#13111c" />
        <path className="draw draw--lid" d={LID} pathLength="1" fill="none" stroke="url(#jar-stroke)" strokeWidth="5" strokeLinejoin="round" />
        {[52, 62, 72].map((y, i) => (
          <path key={y} className="draw draw--ridge" style={{ '--d': `${1.5 + i * 0.12}s` }} d={`M100 ${y} L220 ${y}`} pathLength="1" stroke="url(#jar-stroke)" strokeWidth="2" strokeLinecap="round" opacity=".6" />
        ))}
      </g>

      <circle className="jar__dot jar__dot--start" cx="58" cy="334" r="5" fill="#7C6CF7" />
      <circle className="jar__dot jar__dot--end" cx="262" cy="152" r="5" fill="#FF9B3B" />
    </svg>
  );
}
