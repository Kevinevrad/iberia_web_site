interface IllustrationProps {
  className?: string;
}

/**
 * Illustration line-art — checklist de dossier + passeport.
 * Trait fin, monochrome ; un seul accent rouge (premier contrôle validé).
 */
function ChecklistIllustration({ className }: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 220 240"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      {/* Presse-papiers */}
      <rect
        x="30"
        y="26"
        width="120"
        height="180"
        rx="10"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <rect
        x="70"
        y="16"
        width="40"
        height="20"
        rx="5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        opacity="0.7"
      />
      {/* Ligne 1 — contrôle validé (accent rouge) */}
      <polyline
        points="48 76 55 83 68 66"
        fill="none"
        className="stroke-primary"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <line
        x1="84"
        y1="74"
        x2="128"
        y2="74"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.5"
      />
      {/* Lignes 2 et 3 — à vérifier */}
      <circle
        cx="56"
        cy="104"
        r="5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        opacity="0.6"
      />
      <line
        x1="84"
        y1="104"
        x2="120"
        y2="104"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.5"
      />
      <circle
        cx="56"
        cy="134"
        r="5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        opacity="0.6"
      />
      <line
        x1="84"
        y1="134"
        x2="132"
        y2="134"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.5"
      />
      {/* Ligne de texte supplémentaire */}
      <line
        x1="44"
        y1="168"
        x2="110"
        y2="168"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.35"
      />
      {/* Passeport */}
      <rect
        x="150"
        y="140"
        width="52"
        height="72"
        rx="6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <circle
        cx="176"
        cy="166"
        r="12"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        opacity="0.7"
      />
      <ellipse
        cx="176"
        cy="166"
        rx="5"
        ry="12"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.5"
      />
      <line
        x1="164"
        y1="166"
        x2="188"
        y2="166"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.5"
      />
      <line
        x1="160"
        y1="192"
        x2="192"
        y2="192"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.6"
      />
    </svg>
  );
}

export default ChecklistIllustration;