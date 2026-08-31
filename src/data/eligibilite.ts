/* ============================================
   Simulateur d'éligibilité — Prompt 2
   Six étapes, une question par écran.
   Le résultat est QUALITATIF : aucune voie n'est promise,
   aucun seuil monétaire n'est affiché (ils évoluent chaque année
   et relèvent du diagnostic individualisé).
   ============================================ */

/* ─── Types ─── */

export type SituationValue =
  | "teletravail"
  | "freelance"
  | "entrepreneur"
  | "recherche"
  | "etudiant"
  | "autre";
export type RevenusValue = "lt_1500" | "1500_2500" | "2500_4000" | "gt_4000";
export type FoyerValue = "seul" | "couple" | "famille";
export type HorizonValue = "lt_3m" | "3_6m" | "6_12m" | "gt_12m";

/** Cœur de simulation (étapes 1 à 5, sans les coordonnées). */
export interface SimulationCore {
  situation: SituationValue;
  revenus: RevenusValue;
  pays: string;
  foyer: FoyerValue;
  horizon: HorizonValue;
}

/** Coordonnées de l'étape 6. */
export interface ContactInfo {
  prenom: string;
  email: string;
  whatsapp: string;
}

export interface Option<T extends string> {
  value: T;
  label: string;
  description?: string;
}

/* ─── Étape 1 — Situation professionnelle ─── */

export const SITUATION_OPTIONS: Option<SituationValue>[] = [
  {
    value: "teletravail",
    label: "Salarié en télétravail",
    description: "J'exerce pour une entreprise située hors d'Espagne.",
  },
  {
    value: "freelance",
    label: "Freelance",
    description: "Je travaille à distance pour mes propres clients.",
  },
  {
    value: "entrepreneur",
    label: "Entrepreneur",
    description: "Je crée ou développe une activité économique.",
  },
  {
    value: "recherche",
    label: "Salarié en recherche d'emploi",
    description: "Je cherche un poste en Espagne.",
  },
  {
    value: "etudiant",
    label: "Étudiant",
    description: "Études ou premier séjour en Espagne.",
  },
  { value: "autre", label: "Autre situation" },
];

/* ─── Étape 2 — Revenus mensuels nets ─── */

export const REVENUS_OPTIONS: Option<RevenusValue>[] = [
  { value: "lt_1500", label: "Moins de 1 500 €" },
  { value: "1500_2500", label: "1 500 à 2 500 €" },
  { value: "2500_4000", label: "2 500 à 4 000 €" },
  { value: "gt_4000", label: "Plus de 4 000 €" },
];

/* ─── Étape 3 — Pays de résidence (liste déroulante) ─── */

export const COUNTRY_OPTIONS: string[] = [
  "Bénin",
  "Burkina Faso",
  "Cameroun",
  "Côte d'Ivoire",
  "Gabon",
  "Guinée",
  "Madagascar",
  "Mali",
  "Maroc",
  "Mauritanie",
  "Niger",
  "République centrafricaine",
  "République démocratique du Congo",
  "République du Congo",
  "Sénégal",
  "Tchad",
  "Togo",
  "Tunisie",
  "Autre pays d'Afrique",
  "Autre pays",
];

/* ─── Étape 4 — Foyer ─── */

export const FOYER_OPTIONS: Option<FoyerValue>[] = [
  { value: "seul", label: "Seul" },
  { value: "couple", label: "En couple" },
  { value: "famille", label: "En famille avec enfants" },
];

/* ─── Étape 5 — Horizon de départ ─── */

export const HORIZON_OPTIONS: Option<HorizonValue>[] = [
  { value: "lt_3m", label: "Moins de 3 mois" },
  { value: "3_6m", label: "3 à 6 mois" },
  { value: "6_12m", label: "6 à 12 mois" },
  { value: "gt_12m", label: "Plus de 12 mois" },
];

/** Libellé d'une option à partir de sa valeur (récapitulatif, e-mail). */
export function labelFor<T extends string>(
  options: Option<T>[],
  value: T,
): string {
  return options.find((option) => option.value === value)?.label ?? value;
}

/* ─── Résultat : voie la plus probable ─── */

interface Pathway {
  title: string;
  description: string;
}

const PATHWAYS: Record<SituationValue, Pathway> = {
  teletravail: {
    title: "Visa de télétravail international (visa nomade numérique)",
    description:
      "Voie adaptée aux salariés exerçant à distance pour une entreprise étrangère. Le dossier porte sur votre contrat de travail, vos revenus réguliers et votre couverture d'assurance.",
  },
  freelance: {
    title: "Visa de télétravail international (activité indépendante)",
    description:
      "Voie adaptée aux travailleurs indépendants dont les clients sont hors d'Espagne. Les justificatifs d'activité et de revenus constituent le cœur du dossier.",
  },
  entrepreneur: {
    title: "Séjour pour création d'activité économique",
    description:
      "Voie pour les porteurs de projet : le dossier présente l'activité envisagée, son modèle économique et son apport, avec le statut juridique correspondant en Espagne.",
  },
  recherche: {
    title: "Embauche par un employeur espagnol",
    description:
      "Voie relevant du régime général des travailleurs : la demande de séjour est adossée à un contrat de travail signé avec un employeur établi en Espagne.",
  },
  etudiant: {
    title: "Visa et titre de séjour étudiant",
    description:
      "Voie pour un premier séjour d'études dans un établissement reconnu, avec, sous conditions, une activité professionnelle complémentaire.",
  },
  autre: {
    title: "Diagnostic approfondi de votre situation",
    description:
      "Votre profil mérite une analyse dédiée : plusieurs voies peuvent être envisageables selon votre activité, votre foyer et votre calendrier.",
  },
};

/* ─── Résultat : points de vigilance personnalisés ─── */

function vigilancePoints(core: SimulationCore): string[] {
  const points: string[] = [];

  if (core.horizon === "lt_3m") {
    points.push(
      "Horizon court : la constitution du dossier, les traductions et les délais d'instruction peuvent dépasser trois mois. Un calendrier réaliste est nécessaire.",
    );
  } else if (core.horizon === "gt_12m") {
    points.push(
      "Horizon confortable : utilisez cette marge pour consolider vos justificatifs de revenus et rassembler les pièces d'état civil.",
    );
  }
  if (core.revenus === "lt_1500") {
    points.push(
      "Moyens de subsistance : des revenus réguliers et documentés seront examinés avec attention. Un premier contrôle de vos justificatifs est conseillé.",
    );
  } else if (core.revenus === "1500_2500") {
    points.push(
      "Niveau de revenus : la solidité du dossier dépendra de la stabilité et de la preuve documentaire de vos ressources.",
    );
  }
  if (core.foyer === "famille") {
    points.push(
      "Dossier familial : chaque membre du foyer (conjoint, enfants) fait l'objet de pièces spécifiques — actes d'état civil, traductions et légalisations.",
    );
  } else if (core.foyer === "couple") {
    points.push(
      "Installation en couple : les dossiers des deux conjoints doivent être coordonnés et les pièces d'état civil préparées en amont.",
    );
  }
  if (core.situation === "etudiant") {
    points.push(
      "Étudiant : l'admission dans un établissement reconnu et la preuve de votre capacité financière conditionnent le dossier.",
    );
  }
  if (core.situation === "recherche") {
    points.push(
      "Recherche d'emploi : la voie de séjour est adossée à un contrat de travail — votre calendrier dépendra de votre recrutement.",
    );
  }
  points.push(
    core.pays === "Côte d'Ivoire"
      ? "Procédure consulaire à Abidjan : vérifiez les modalités de prise de rendez-vous et la liste des pièces exigées par le consulat d'Espagne."
      : "Compétence consulaire : la procédure et les délais dépendent du consulat d'Espagne compétent pour votre pays de résidence.",
  );

  return points.slice(0, 3);
}

export interface EligibilityResult extends Pathway {
  vigilancePoints: string[];
}

/** Voie la plus probable + trois points de vigilance, selon les réponses. */
export function computeEligibilityResult(
  core: SimulationCore,
): EligibilityResult {
  const pathway = PATHWAYS[core.situation] ?? PATHWAYS.autre;
  return { ...pathway, vigilancePoints: vigilancePoints(core) };
}