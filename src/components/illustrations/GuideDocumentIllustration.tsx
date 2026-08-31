interface IllustrationProps {
  className?: string;
}

/**
 * Illustration line-art — document « Guide des impôts en Espagne ».
 * Feuille, lignes de texte et graphique des tranches ; un accent rouge.
 */
function GuideDocumentIllustration({ className }: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 200 240"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      {/* Feuille avec coin plié */}
      <path
        d="M28 12 h104 l40 40 v176 a8 8 0 0 1 -8 8 H36 a8 8 0 0 1 -8 -8 V20 a8 8 0 0 1 8 -8 Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M132 12 v40 h40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        opacity="0.6"
      />
      {/* Lignes de texte */}
      <g
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.5"
      >
        <path d="M44 84 h72" />
        <path d="M44 100 h88" />
        <path d="M44 116 h60" />
      </g>
      {/* Graphique — barèmes par tranches (accent rouge sur la dernière) */}
      <rect
        x="48"
        y="164"
        width="18"
        height="34"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        opacity="0.55"
      />
      <rect
        x="76"
        y="148"
        width="18"
        height="50"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        opacity="0.7"
      />
      <rect x="104" y="128" width="18" height="70" className="fill-primary" />
      <path
        d="M44 212 h112"
        stroke="currentColor"
        strokeWidth="1.5"
        opacity="0.5"
      />
      {/* Symbole € */}
      <text x="150" y="98" fontSize="20" fill="currentColor" opacity="0.75">
        €
      </text>
    </svg>
  );
}

export default GuideDocumentIllustration;