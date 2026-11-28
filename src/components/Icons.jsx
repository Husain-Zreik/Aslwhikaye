const base = {
  width: 22,
  height: 22,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
};

export const InstagramIcon = () => (
  <svg {...base}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
  </svg>
);

export const FacebookIcon = () => (
  <svg {...base}>
    <path d="M15 3h-2.5A3.5 3.5 0 0 0 9 6.5V10H6.5v3.5H9V21h3.5v-7.5H15l.5-3.5h-3V7a1 1 0 0 1 1-1H15z" />
  </svg>
);

export const LeafIcon = () => (
  <svg {...base}>
    <path d="M6 18c-2-6 2-13 13-13 0 9-5 14-11 13" />
    <path d="M6 18c2-4 5-7 9-9" />
  </svg>
);

export const NutIcon = () => (
  <svg {...base}>
    <path d="M12 3c4.5 0 7 3.5 7 8.5S16 21 12 21s-7-4.5-7-9.5S7.5 3 12 3z" />
    <path d="M12 3v18M8 8c1.5 1 2.5 2.5 2.5 4M16 8c-1.5 1-2.5 2.5-2.5 4M8 16c1-.5 2-.5 2.5 0M16 16c-1-.5-2-.5-2.5 0" />
  </svg>
);

export const PepperIcon = () => (
  <svg {...base}>
    <path d="M14 6c3 0 5 2 5 5 0 6-6 10-12 10 4-3 5-6 5-10 0-3 1-5 2-5z" />
    <path d="M14 6c0-2 1-3 3-3" />
  </svg>
);

export const DropIcon = () => (
  <svg {...base}>
    <path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z" />
    <path d="M9.5 15a2.5 2.5 0 0 0 2.5 2.5" />
  </svg>
);
