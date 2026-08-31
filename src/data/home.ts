/* ============================================
   Contenu éditorial — Page d'accueil
   Ton : professionnel, direct, pédagogique, vouvoiement,
   phrases courtes, aucune promesse de résultat.
   ============================================ */
import type { LucideIcon } from "lucide-react";
import {
  Briefcase,
  Building2,
  Calculator,
  ClipboardCheck,
  FileCheck2,
  FileText,
  FolderCheck,
  Globe,
  GraduationCap,
  Home,
  Laptop,
  RefreshCw,
  Rocket,
  ShieldCheck,
  Timer,
  UserCheck,
  Users,
} from "lucide-react";

import { ROUTES, SITE_DESCRIPTION, SITE_URL } from "@/lib/constants";
import blogMadridImage from "@/assets/images/spain/madrid.webp";
import blogBarcelonaImage from "@/assets/images/spain/barcelona.webp";
import blogValenciaImage from "@/assets/images/spain/valencia.webp";

/* ─── Section 2 — Bandeau de réassurance ─── */

export interface ReassuranceItem {
  icon: LucideIcon;
  text: string;
}

export const REASSURANCE_ITEMS: ReassuranceItem[] = [
  {
    icon: FileCheck2,
    text: "Dossiers conformes aux exigences réelles des administrations espagnoles.",
  },
  {
    icon: UserCheck,
    text: "Accompagnement en français par un interlocuteur unique.",
  },
  {
    icon: RefreshCw,
    text: "Suivi actif jusqu'à la décision.",
  },
  {
    icon: ShieldCheck,
    text: "Transparence totale, sans promesse de résultat.",
  },
];

/* ─── Section 3 — Voies d'installation (cinq profils) ─── */

export interface Pathway {
  icon: LucideIcon;
  title: string;
  description: string;
  href: string;
}

// TODO(routes): affiner les href lorsque les pages dédiées seront créées.
export const PATHWAYS: Pathway[] = [
  {
    icon: Laptop,
    title: "Freelance et travailleur à distance",
    description:
      "Vous exercez à distance pour des clients ou un employeur hors d'Espagne. Nous identifions la voie de séjour adaptée.",
    href: ROUTES.visaNomade,
  },
  {
    icon: Rocket,
    title: "Entrepreneur et porteur de projet",
    description:
      "Vous créez ou reprenez une activité en Espagne. Nous cadrons le statut juridique et le dossier de séjour.",
    href: ROUTES.services,
  },
  {
    icon: Briefcase,
    title: "Professionnel en mobilité",
    description:
      "Vous êtes recruté en Espagne ou envoyé par votre employeur. Nous alignons contrat et formalités de séjour.",
    href: ROUTES.services,
  },
  {
    icon: Users,
    title: "Famille",
    description:
      "Vous vous installez avec votre conjoint et vos enfants. Nous coordonnons les dossiers de chaque membre du foyer.",
    href: ROUTES.services,
  },
  {
    icon: GraduationCap,
    title: "Premier séjour et étudiant",
    description:
      "Vous découvrez l'Espagne lors d'un premier séjour ou d'études. Nous sécurisons la base administrative.",
    href: ROUTES.services,
  },
];

/* ─── Section 4 — Services (six prestations) ─── */

export interface ServiceItem {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const SERVICE_ITEMS: ServiceItem[] = [
  {
    icon: ClipboardCheck,
    title: "Diagnostic d'éligibilité",
    description:
      "Analyse complète de votre situation pour identifier les voies de séjour réellement adaptées à votre profil.",
  },
  {
    icon: Globe,
    title: "Visa nomade numérique",
    description:
      "Constitution et vérification du dossier : revenus, assurance, casier judiciaire, justificatifs de télétravail.",
  },
  {
    icon: FileText,
    title: "Titres de séjour et renouvellements",
    description:
      "Préparation du dépôt initial et des renouvellements, dans les délais et avec les pièces attendues.",
  },
  {
    icon: Building2,
    title: "Création d'activité en Espagne",
    description:
      "Choix du statut (autónomo ou société), immatriculation et mise en place des obligations de départ.",
  },
  {
    icon: Calculator,
    title: "Stratégie fiscale et NIE",
    description:
      "Obtention du NIE, analyse de votre résidence fiscale et calendrier de vos obligations déclaratives.",
  },
  {
    icon: Home,
    title: "Installation et vie quotidienne",
    description:
      "Logement, banque, sécurité sociale, école : les démarches concrètes du premier mois.",
  },
];

/* ─── Section 5 — Méthode en quatre étapes ─── */

export interface MethodStep {
  step: string;
  title: string;
  description: string;
}

export const METHOD_STEPS: MethodStep[] = [
  {
    step: "01",
    title: "Diagnostic",
    description:
      "Entretien initial : objectifs, contraintes et faisabilité réelle de votre projet.",
  },
  {
    step: "02",
    title: "Stratégie",
    description:
      "Choix de la voie de séjour et calendrier chiffré des démarches.",
  },
  {
    step: "03",
    title: "Constitution du dossier",
    description:
      "Rassemblement, traduction et vérification de chaque pièce exigée.",
  },
  {
    step: "04",
    title: "Dépôt et suivi",
    description:
      "Dépôt, réponses aux demandes complémentaires et suivi jusqu'à la décision.",
  },
];

/* ─── Section 6 — Preuves ─── */

export interface KeyStat {
  icon: LucideIcon;
  value: string;
  label: string;
}

// TODO(client): chiffres à confirmer avant publication — ne rien publier sans validation.
export const KEY_STATS: KeyStat[] = [
  { icon: FolderCheck, value: "120+", label: "Dossiers accompagnés" },
  { icon: Globe, value: "8", label: "Pays de résidence des clients" },
  { icon: Timer, value: "6 sem.", label: "Préparation moyenne d'un dossier" },
  { icon: UserCheck, value: "1", label: "Interlocuteur unique de bout en bout" },
];

export interface Testimonial {
  quote: string;
  author: string;
  context: string;
}

// TODO(client): remplacer par des témoignages réels fournis par le client.
export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "Dossier clair, préparé dans les délais. J'ai été informé à chaque étape, jusqu'à la décision.",
    author: "K. A.",
    context: "Télétravailleur · Abidjan → Madrid",
  },
  {
    quote:
      "L'analyse de ma situation fiscale avant le départ m'a évité des erreurs coûteuses.",
    author: "S. D.",
    context: "Freelance · Dakar → Valence",
  },
  {
    quote:
      "Un interlocuteur unique, des réponses écrites et rapides. Je sais toujours où en est mon dossier.",
    author: "M. B.",
    context: "Entrepreneure · Douala → Barcelone",
  },
];

/* ─── Section 8 — Blog (trois derniers articles) ─── */

export interface BlogPost {
  category: string;
  title: string;
  excerpt: string;
  readingTime: string;
  href: string;
  /** Vignette (optionnelle) — crédits dans public/images/CREDITS.md */
  image?: string;
  imageAlt?: string;
}

// TODO(client): articles à rédiger et publier (plan éditorial du projet).
export const LATEST_POSTS: BlogPost[] = [
  {
    category: "Visas",
    title: "Les cinq erreurs qui font refuser un dossier de visa nomade numérique",
    excerpt:
      "Revenus, assurance, justificatifs : les motifs de refus les plus fréquents et la manière de les éviter.",
    readingTime: "7 min",
    href: ROUTES.blog,
    image: blogMadridImage,
    imageAlt: "Tours Cuatro Torres Business Area, Madrid",
  },
  {
    category: "Fiscalité",
    title: "Titre de séjour et résidence fiscale : la confusion qui coûte cher",
    excerpt:
      "Résider en Espagne ne se résume pas à un titre de séjour. Le point sur les critères réels de résidence fiscale.",
    readingTime: "8 min",
    href: ROUTES.blog,
    image: blogBarcelonaImage,
    imageAlt: "Abside occidental de la Sagrada Família, Barcelone",
  },
  {
    category: "Fiscalité",
    title: "Loi Beckham : à qui elle profite vraiment",
    excerpt:
      "Conditions d'éligibilité, revenus concernés, limites du régime : une lecture factuelle.",
    readingTime: "6 min",
    href: ROUTES.blog,
    image: blogValenciaImage,
    imageAlt: "Ciudad de las Artes y las Ciencias, Valence",
  },
];

/* ─── Section 9 — FAQ courte (cinq questions) ─── */

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question:
      "Iberia Nomad Agency délivre-t-elle des visas ou des titres de séjour ?",
    answer:
      "Non. L'agence prépare, structure et vérifie votre dossier. Seule l'administration espagnole instruit votre demande et prend la décision.",
  },
  {
    question: "Comment se déroule le diagnostic d'éligibilité ?",
    answer:
      "Un premier échange gratuit analyse votre situation professionnelle, familiale et financière. Vous recevez ensuite une synthèse écrite des voies envisageables et des étapes à prévoir.",
  },
  {
    question: "Combien de temps prend la préparation d'un dossier ?",
    answer:
      "Comptez quatre à huit semaines selon la voie choisie et la complexité du dossier. Le délai d'instruction des administrations est variable et ne dépend pas de l'agence.",
  },
  {
    question: "Quels sont vos honoraires ?",
    answer:
      "Un devis écrit, détaillé par prestation, est remis après le diagnostic. Aucun frais n'est engagé sans votre accord préalable.",
  },
  {
    question: "Intervenez-vous en dehors de Côte d'Ivoire ?",
    answer:
      "Oui. L'accompagnement est réalisé à distance, en français, pour toute l'Afrique francophone.",
  },
];

/* ─── SEO de la page d'accueil ─── */

export const HOME_SEO = {
  title: "Agence d'accompagnement à l'immigration vers l'Espagne",
  description:
    "Iberia Nomad Agency accompagne les particuliers, entrepreneurs et travailleurs à distance d'Afrique francophone dans leurs démarches d'installation, de séjour et d'activité en Espagne.",
} as const;

/* ─── Données structurées (JSON-LD) ─── */

export const ORGANIZATION_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Iberia Nomad Agency",
  description: SITE_DESCRIPTION,
  url: SITE_URL,
  logo: `${SITE_URL}/images/LOGO.png`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Abidjan",
    addressCountry: "CI",
  },
  areaServed: "Afrique francophone",
};

export const FAQ_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ_ITEMS.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};