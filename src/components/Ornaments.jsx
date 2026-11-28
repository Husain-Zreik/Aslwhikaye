// The book's ornaments: the eight-point star, a chapter divider, a tatreez (cross-stitch) band.

export function Star({ className = '' }) {
  return (
    <svg className={`star ${className}`} viewBox="0 0 40 40" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
        <rect x="9" y="9" width="22" height="22" />
        <rect x="9" y="9" width="22" height="22" transform="rotate(45 20 20)" />
      </g>
      <circle cx="20" cy="20" r="3.2" fill="currentColor" />
    </svg>
  );
}

export function Divider({ className = '' }) {
  return (
    <div className={`divider ${className}`} aria-hidden="true">
      <span className="divider__line" />
      <Star />
      <span className="divider__line" />
    </div>
  );
}

// A row of cross-stitch motifs, drawn as one repeating tile (see .stitch in styles.css).
export function Stitch({ className = '' }) {
  return <div className={`stitch ${className}`} aria-hidden="true" />;
}

// Arabic chapter ordinals.
export const ORDINALS = ['الأول', 'الثاني', 'الثالث', 'الرابع', 'الخامس', 'السادس', 'السابع'];
export const DIGITS = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
export const arabicNumber = (n) => String(n).replace(/\d/g, (d) => DIGITS[d]);
