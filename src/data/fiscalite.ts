/* ============================================
   Contenu éditorial — Page Fiscalité en Espagne (Prompt 3)
   ⚠️ Contenu soumis à validation par un professionnel avant
   publication (tableau post-génération du document).
   ============================================ */

export interface FiscalSection {
  id: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
}

export const FISCAL_SECTIONS: FiscalSection[] = [
  {
    id: "residence-fiscale",
    title: "Résidence fiscale ou non-résidence : la première question",
    paragraphs: [
      "Avant toute question d'impôt, une seule détermination compte : votre résidence fiscale. En Espagne, vous êtes en principe résident fiscal si vous y séjournez plus de 183 jours dans l'année, ou si le centre de vos intérêts économiques s'y trouve. Une présomption de résidence s'applique également à votre domicile familial et à vos enfants mineurs.",
      "Le titre de séjour et la résidence fiscale sont deux choses distinctes. Un titre de séjour n'impose pas automatiquement la résidence fiscale, et inversement. La confusion entre les deux est source d'erreurs coûteuses : elle détermine pourtant l'étendue de vos obligations déclaratives.",
    ],
  },
  {
    id: "irpf",
    title: "L'impôt sur le revenu (IRPF)",
    paragraphs: [
      "L'IRPF (Impuesto sobre la Renta de las Personas Físicas) est l'impôt personnel des résidents fiscaux espagnols. Il frappe l'ensemble de vos revenus mondiaux : salaires, revenus d'activité indépendante, revenus du patrimoine et gains. Il est progressif : plus le revenu est élevé, plus le taux marginal augmente.",
      "L'échelle nationale sert de référence, mais chaque communauté autonome fixe une échelle complémentaire propre : le taux effectif réel varie donc selon la province de résidence. La déclaration s'effectue une fois par an, sur l'année précédente.",
    ],
  },
  {
    id: "beckham",
    title: "Le régime spécial dit « loi Beckham »",
    paragraphs: [
      "Ce régime optionnel permet à certains travailleurs déplacés d'être imposés comme des non-résidents, à un taux forfaitaire de 24 % sur leurs revenus du travail, dans la limite de 600 000 € (47 % au-delà). Il s'applique notamment aux salariés et dirigeants récemment arrivés en Espagne, sous conditions strictes de délai et d'antériorité de résidence.",
      "Point de vigilance : le régime ne couvre en principe pas les indépendants dont les revenus d'activité sont de source espagnole. Son intérêt réel dépend de votre situation — salarié expatrié, entrepreneur ou freelance — et doit être vérifié avant votre départ, car l'option se demande dans les délais d'installation.",
    ],
  },
  {
    id: "autonomo",
    title: "Les cotisations de l'autónomo",
    paragraphs: [
      "L'inscription au régime des travailleurs indépendants (autónomo) ouvre droit à la couverture sociale, en contrepartie de cotisations mensuelles. Une cotisation forfaitaire réduite s'applique la première année ; ensuite, le montant est calculé sur la base de vos revenus réels, par tranches.",
      // TODO(client): faire valider les montants courants par un professionnel.
      "À ces cotisations sociales s'ajoutent les obligations fiscales : déclarations trimestrielles d'IRPF sur les paiements fractionnés et de TVA (IVA), selon votre activité. Le calendrier déclaratif conditionne la régularité de votre situation.",
    ],
  },
  {
    id: "double-imposition",
    title: "Double imposition : ce qu'il faut vérifier",
    paragraphs: [
      "Lorsque deux États peuvent imposer un même revenu, des mécanismes existent pour éviter la double imposition : convention fiscale bilatérale, crédit d'impôt pour l'impôt payé à l'étranger, ou règles internes de déduction. Le mécanisme applicable dépend de votre situation et de la nature du revenu.",
      // TODO(client): vérifier l'existence d'une convention Espagne–Côte d'Ivoire avant publication.
      "Pour les résidents fiscaux ivoiriens, l'existence d'une convention fiscale entre l'Espagne et la Côte d'Ivoire doit être vérifiée avant tout projet : à défaut de convention, seul le mécanisme interne espagnol de déduction s'applique, avec des effets différents. C'est un point d'analyse systématique de nos diagnostics.",
    ],
  },
  {
    id: "deductions",
    title: "Déductions et frais professionnels",
    paragraphs: [
      "Pour les indépendants, les dépenses nécessaires à l'activité sont en principe déductibles : locaux, matériel, déplacements, services. La règle est simple mais exigeante : chaque déduction se justifie par une facture conforme et un lien réel avec l'activité.",
      "Les résidents disposent également de réductions personnelles et familiales, et de déductions pour dons ou logement sous conditions. La qualité du documentaire — factures, justificatifs, relevés — conditionne votre capacité à les appliquer lors du contrôle.",
    ],
  },
  {
    id: "conformite",
    title: "Pourquoi une situation conforme dès le départ",
    paragraphs: [
      "Les erreurs de résidence fiscale ou de régime déclaré se corrigent difficilement : régularisations, intérêts de retard et pénalités s'accumulent sur les années non déclarées. Le coût d'une analyse préalable est sans comparaison avec celui d'une régularisation.",
      "Une situation conforme dès le départ se construit sur trois repères : un statut de séjour cohérent avec votre activité, un régime fiscal choisi en connaissance de cause et un calendrier déclaratif tenu. C'est ce triptyque que nous structurons avec vous, en lien avec des professionnels habilités.",
    ],
  },
];

/* ─── SEO de la page fiscalité ─── */

export const FISCALITE_SEO = {
  title: "Fiscalité en Espagne : IRPF, loi Beckham, autónomo",
  description:
    "Résidence fiscale, barème IRPF par tranches, régime Beckham, cotisations autónomo et double imposition : comprendre vos obligations fiscales en Espagne avant votre installation.",
} as const;