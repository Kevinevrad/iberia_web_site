interface IllustrationProps {
  className?: string;
}

/**
 * Illustration line-art — silhouette de skyline espagnole.
 * Madrid (Cuatro Torres), Barcelone (Sagrada Família), Valence (l'Àgora).
 * Trait fin, monochrome ; décoratif (bord de section sombre).
 */
function SkylineSilhouette({ className }: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 1200 140"
      className={className}
      aria-hidden="true"
      focusable="false"
      preserveAspectRatio="xMidYMax meet"
    >
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        {/* Madrid — Cuatro Torres (tours inclinées) */}
        <path d="M60 140 V46 l10 -14 10 14 V140" />
        <path d="M96 140 V36 l11 -16 11 16 V140" />
        <path d="M134 140 V50 l10 -12 10 12 V140" />
        <path d="M170 140 V40 l10 -14 10 14 V140" />
        {/* Barcelone — Sagrada Família (flèches) */}
        <path d="M480 140 V84 c0 -18 8 -30 12 -38 4 8 12 20 12 38 V140" />
        <path d="M512 140 V70 c0 -20 9 -34 14 -44 5 10 14 24 14 44 V140" />
        <path d="M548 140 V80 c0 -18 8 -30 12 -38 4 8 12 20 12 38 V140" />
        {/* Valence — l'Àgora (arche) */}
        <path d="M900 140 V100 M960 140 V100 M876 100 a72 50 0 0 1 108 0" />
        {/* Tissu urbain de liaison */}
        <path d="M0 140 V118 h40 V140" />
        <path d="M240 140 V110 h30 V96 h26 V140" />
        <path d="M330 140 V104 h34 l8 -10 8 10 V140" opacity="0.7" />
        <path d="M620 140 V112 h36 V140" />
        <path d="M700 140 V90 h14 V78 h14 V90 h14 V140" opacity="0.7" />
        <path d="M980 140 V108 h44 V140" />
        <path d="M1080 140 V100 h30 l6 -12 6 12 h34 V140" />
      </g>
    </svg>
  );
}

export default SkylineSilhouette;