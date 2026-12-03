import type { Deco as DecoType } from "@/data/worlds";

/** Hand-drawn procedural decorative elements (botanical + festive). Purely decorative: aria-hidden. */
export function Deco({ type, size = 40, className = "", style }: { type: DecoType; size?: number; className?: string; style?: React.CSSProperties }) {
  const common = { width: size, height: size, viewBox: "0 0 64 64", "aria-hidden": true as const, className, style, focusable: false as const };
  switch (type) {
    case "ember":
      return (
        <svg {...common}>
          <defs>
            <radialGradient id="g-ember">
              <stop offset="0" stopColor="#fff3c4" />
              <stop offset=".35" stopColor="#f2b04a" />
              <stop offset="1" stopColor="#c2410c" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="32" cy="32" r="30" fill="url(#g-ember)" />
        </svg>
      );
    case "snow":
      return (
        <svg {...common}>
          <g stroke="#fbf7ef" strokeWidth="3" strokeLinecap="round" opacity=".9">
            {[0, 60, 120].map((r) => (
              <g key={r} transform={`rotate(${r} 32 32)`}>
                <line x1="32" y1="8" x2="32" y2="56" />
                <line x1="32" y1="16" x2="25" y2="10" />
                <line x1="32" y1="16" x2="39" y2="10" />
                <line x1="32" y1="48" x2="25" y2="54" />
                <line x1="32" y1="48" x2="39" y2="54" />
              </g>
            ))}
          </g>
        </svg>
      );
    case "frost":
      return (
        <svg {...common}>
          <circle cx="32" cy="32" r="10" fill="#ffffff" opacity=".85" />
          <circle cx="32" cy="32" r="22" fill="#ffffff" opacity=".12" />
        </svg>
      );
    case "candy":
      return (
        <svg {...common}>
          <defs>
            <pattern id="p-candy" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <rect width="10" height="10" fill="#fff6f2" />
              <rect width="4" height="10" fill="#d92e4c" />
            </pattern>
          </defs>
          <path d="M22 58 V22 a10 10 0 0 1 20 0 v4" fill="none" stroke="url(#p-candy)" strokeWidth="9" strokeLinecap="round" />
        </svg>
      );
    case "needle":
      return (
        <svg {...common}>
          <path d="M32 60 C30 40 31 20 34 4" stroke="#5a3826" strokeWidth="2.5" fill="none" />
          {Array.from({ length: 9 }).map((_, i) => {
            const y = 54 - i * 5.5;
            return (
              <g key={i} stroke="#2f7a55" strokeWidth="2.2" strokeLinecap="round">
                <line x1="32" y1={y} x2={18 + i} y2={y - 9} />
                <line x1="32" y1={y} x2={46 - i} y2={y - 9} />
              </g>
            );
          })}
        </svg>
      );
    case "pine":
      return (
        <svg {...common}>
          <ellipse cx="32" cy="34" rx="13" ry="20" fill="#6b4226" />
          {Array.from({ length: 6 }).map((_, i) => (
            <path key={i} d={`M${20 + (i % 2) * 4} ${20 + i * 5} q12 6 24 0`} stroke="#3b2414" strokeWidth="2" fill="none" />
          ))}
        </svg>
      );
    case "ribbon":
      return (
        <svg {...common}>
          <defs>
            <linearGradient id="g-ribbon" x1="0" x2="1">
              <stop offset="0" stopColor="#f7e2a8" />
              <stop offset=".5" stopColor="#d6a63e" />
              <stop offset="1" stopColor="#f7e2a8" />
            </linearGradient>
          </defs>
          <path d="M4 40 C18 10, 30 60, 44 30 S60 20, 62 24" stroke="url(#g-ribbon)" strokeWidth="7" fill="none" strokeLinecap="round" />
        </svg>
      );
    case "cinnamon":
      return (
        <svg {...common}>
          <g transform="rotate(-30 32 32)">
            <rect x="10" y="24" width="44" height="8" rx="4" fill="#8a4b25" />
            <rect x="10" y="33" width="44" height="8" rx="4" fill="#a35d30" />
            <ellipse cx="54" cy="32.5" rx="3" ry="8.5" fill="#6b3518" />
          </g>
        </svg>
      );
    case "anise":
      return (
        <svg {...common}>
          {Array.from({ length: 8 }).map((_, i) => (
            <ellipse key={i} cx="32" cy="17" rx="5.5" ry="14" fill="#6b3a1e" stroke="#3e1f0d" strokeWidth="1.2" transform={`rotate(${i * 45} 32 32)`} />
          ))}
          <circle cx="32" cy="32" r="5" fill="#3e1f0d" />
        </svg>
      );
    case "petal":
      return (
        <svg {...common}>
          <path d="M32 6 C50 18 52 44 32 58 C12 44 14 18 32 6Z" fill="#f2a6b8" />
          <path d="M32 12 C40 24 40 42 32 52" stroke="#fbe1e8" strokeWidth="2" fill="none" />
        </svg>
      );
    case "star":
      return (
        <svg {...common}>
          <path d="M32 4 L37 27 L60 32 L37 37 L32 60 L27 37 L4 32 L27 27Z" fill="#e8c46c" />
        </svg>
      );
  }
}
