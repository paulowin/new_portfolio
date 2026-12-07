// Autocollants décoratifs dessinés à la main (SVG inline).

type StickerProps = { className?: string };

export function Burst({ className = "", fill = "var(--bubble)" }: StickerProps & { fill?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <path
        d="M50 4 L58 32 L86 18 L70 44 L96 54 L68 62 L80 90 L54 72 L44 98 L38 70 L10 84 L28 58 L4 46 L32 38 L20 12 L44 28 Z"
        fill={fill}
        stroke="var(--ink)"
        strokeWidth="3"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Sparkle({ className = "", fill = "var(--sun)" }: StickerProps & { fill?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <path
        d="M50 2 C54 34 66 46 98 50 C66 54 54 66 50 98 C46 66 34 54 2 50 C34 46 46 34 50 2 Z"
        fill={fill}
        stroke="var(--ink)"
        strokeWidth="3"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SmileyWindow({ className = "" }: StickerProps) {
  return (
    <svg viewBox="0 0 220 170" className={className} aria-hidden="true">
      <rect x="8" y="8" width="204" height="154" rx="6" fill="var(--ink)" />
      <rect x="2" y="2" width="204" height="154" rx="6" fill="#fff" stroke="var(--ink)" strokeWidth="3" />
      <line x1="2" y1="30" x2="206" y2="30" stroke="var(--ink)" strokeWidth="3" />
      <circle cx="20" cy="16" r="5" fill="var(--tomato)" stroke="var(--ink)" strokeWidth="2" />
      <circle cx="36" cy="16" r="5" fill="var(--sun)" stroke="var(--ink)" strokeWidth="2" />
      <circle cx="52" cy="16" r="5" fill="var(--mint)" stroke="var(--ink)" strokeWidth="2" />
      <rect x="22" y="44" width="164" height="98" rx="4" fill="var(--sky)" stroke="var(--ink)" strokeWidth="3" />
      <circle cx="84" cy="82" r="6" fill="var(--ink)" />
      <circle cx="124" cy="82" r="6" fill="var(--ink)" />
      <path d="M80 104 Q104 126 128 104" fill="none" stroke="var(--ink)" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

export function CurlyArrow({ className = "" }: StickerProps) {
  return (
    <svg viewBox="0 0 120 80" className={className} aria-hidden="true">
      <path
        d="M6 14 C40 4 70 10 64 34 C60 50 40 44 48 30 C58 14 96 30 104 64"
        fill="none"
        stroke="var(--ink)"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path d="M92 58 L104 66 L110 52" fill="none" stroke="var(--ink)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Squiggle({ className = "" }: StickerProps) {
  return (
    <svg viewBox="0 0 200 20" className={className} aria-hidden="true" preserveAspectRatio="none">
      <path
        d="M2 10 Q14 2 26 10 T50 10 T74 10 T98 10 T122 10 T146 10 T170 10 T198 10"
        fill="none"
        stroke="var(--ink)"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}
