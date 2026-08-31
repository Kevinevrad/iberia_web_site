interface IllustrationProps {
  className?: string;
}

/**
 * Illustration line-art — trajet Abidjan → Espagne.
 * Trait fin, monochrome ; un seul accent rouge (destination),
 * conformément au design system (icônes linéaires, micro-accents).
 */
function RouteMapIllustration({ className }: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 420 320"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      {/* Graticule discret (parallèles / méridiens abstraits) */}
      <g
        stroke="currentColor"
        strokeWidth="0.75"
        opacity="0.18"
        fill="none"
      >
        <path d="M0 80 C 140 60 280 60 420 40" />
        <path d="M0 160 C 140 140 280 140 420 120" />
        <path d="M0 240 C 140 220 280 220 420 200" />
        <path d="M60 0 C 80 110 70 210 40 320" />
        <path d="M220 0 C 240 110 230 210 200 320" />
      </g>
      {/* Trait de côte abstrait — Afrique de l'Ouest */}
      <path
        d="M0 300 C 60 270 120 268 170 292 C 200 306 240 304 270 320"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        opacity="0.35"
      />
      {/* Trait de côte abstrait — péninsule Ibérique */}
      <path
        d="M420 96 C 366 76 312 62 262 66 C 236 68 222 84 232 100 C 244 118 276 122 306 116 C 344 108 384 104 420 112"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        opacity="0.5"
      />
      {/* Route Abidjan → Espagne */}
      <path
        d="M96 252 C 150 196 208 152 268 118"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeDasharray="6 7"
        strokeLinecap="round"
      />
      {/* Départ — Abidjan */}
      <circle cx="96" cy="252" r="5" fill="currentColor" />
      <text x="112" y="268" fontSize="13" fill="currentColor" opacity="0.75">
        Abidjan
      </text>
      {/* Arrivée — Espagne (accent rouge) */}
      <circle cx="268" cy="118" r="6" className="fill-primary" />
      <circle
        cx="268"
        cy="118"
        r="11"
        fill="none"
        className="stroke-primary"
        strokeWidth="1.5"
        opacity="0.4"
      />
      <text x="256" y="96" fontSize="13" fill="currentColor" opacity="0.75">
        Espagne
      </text>
      <text x="286" y="140" fontSize="11" fill="currentColor" opacity="0.55">
        Madrid · Valence · Barcelone
      </text>
      {/* Avion */}
      <g transform="translate(196 176) rotate(-32)">
        <path d="M0 7 L28 0 L12 13 L14 20 Z" fill="currentColor" opacity="0.8" />
      </g>
    </svg>
  );
}

export default RouteMapIllustration;