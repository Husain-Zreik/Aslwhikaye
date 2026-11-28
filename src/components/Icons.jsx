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

export const WhatsAppIcon = () => (
  <svg {...base}>
    <path d="M3.5 20.5l1.3-4.2A8.5 8.5 0 1 1 8 19.4z" />
    <path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.6-2-1-1 .9c-1-.4-2.4-1.8-2.8-2.8l.9-1-1-2z" fill="currentColor" stroke="none" />
  </svg>
);

// Points left: "next" in an Arabic book.
export const ArrowIcon = () => (
  <svg {...base}>
    <path d="M19 12H5M11 6l-6 6 6 6" />
  </svg>
);

export const SunIcon = () => (
  <svg {...base}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </svg>
);

export const MoonIcon = () => (
  <svg {...base}>
    <path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z" />
  </svg>
);

export const PaletteIcon = () => (
  <svg {...base}>
    <path d="M12 3a9 9 0 1 0 0 18c1.2 0 1.8-.8 1.8-1.7 0-.5-.2-.9-.5-1.2-.3-.3-.5-.7-.5-1.2 0-.9.8-1.7 1.7-1.7H16a5 5 0 0 0 5-5C21 6.5 17 3 12 3z" />
    <circle cx="7.5" cy="11" r="1.2" fill="currentColor" />
    <circle cx="10" cy="7" r="1.2" fill="currentColor" />
    <circle cx="15" cy="7.5" r="1.2" fill="currentColor" />
  </svg>
);

export const BreadIcon = () => (
  <svg {...base}>
    <ellipse cx="12" cy="12" rx="9" ry="7" />
    <path d="M8 9.5c1 .8 1 2.2 0 3M12 8.5c1 1 1 3 0 4M16 9.5c1 .8 1 2.2 0 3" />
  </svg>
);

export const TeaIcon = () => (
  <svg {...base}>
    <path d="M5 9h11v5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5z" />
    <path d="M16 10h1.5a2.5 2.5 0 0 1 0 5H16M9 3c-1 1 1 2 0 3M12.5 3c-1 1 1 2 0 3" />
  </svg>
);

export const PlateIcon = () => (
  <svg {...base}>
    <circle cx="12" cy="12" r="9" />
    <circle cx="12" cy="12" r="5" />
  </svg>
);

export const BasketIcon = () => (
  <svg {...base}>
    <path d="M3 10h18l-2 9a2 2 0 0 1-2 1.6H7A2 2 0 0 1 5 19z" />
    <path d="M8 10l3-6M16 10l-3-6M9 14v3M12 14v3M15 14v3" />
  </svg>
);

export const ChatIcon = () => (
  <svg {...base}>
    <path d="M20 12a8 8 0 0 1-11.6 7.1L4 20l1-4A8 8 0 1 1 20 12z" />
  </svg>
);

export const JarIcon = () => (
  <svg {...base}>
    <rect x="7" y="3" width="10" height="3" rx="1" />
    <path d="M8 6h8c0 1.5 3 2 3 4v9a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-9c0-2 3-2.5 3-4z" />
    <path d="M8 13h8" />
  </svg>
);

export const SpoonIcon = () => (
  <svg {...base}>
    <ellipse cx="15.5" cy="7" rx="3.5" ry="4.5" transform="rotate(40 15.5 7)" />
    <path d="M13 10l-9 10" />
  </svg>
);

export const DropIcon = () => (
  <svg {...base}>
    <path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z" />
    <path d="M9.5 15a2.5 2.5 0 0 0 2.5 2.5" />
  </svg>
);

export const ShadeIcon = () => (
  <svg {...base}>
    <path d="M3 20h18M6 20V10l6-5 6 5v10" />
    <path d="M10 20v-5h4v5" />
  </svg>
);
