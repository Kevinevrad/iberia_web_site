/* ============================================
   Application Constants — IBERIA NOMAD AGENCY
   ============================================ */
import navLogo from "@/assets/images/NAV_LOGO.png";

/** Site metadata */
export const SITE_NAME = "Iberia Nomad Agency";
export const SITE_DESCRIPTION =
  "Agence d'accompagnement administratif à l'immigration et à la mobilité vers l'Espagne, pour les particuliers, entrepreneurs et travailleurs à distance d'Afrique francophone.";

// TODO(client): remplacer par le domaine final une fois réservé et connecté.
export const SITE_URL = "https://iberianomadagency.com";

/** Routes du site (plan éditorial cible) */
export const ROUTES = {
  accueil: "/",
  apropos: "/about",
  services: "/services",
  contact: "/contact",
  eligibilite: "/eligibilite", // TODO: page à créer (simulateur d'éligibilité)
  visaNomade: "/visa-nomade-numerique", // TODO: page à créer
  titresSejour: "/titres-de-sejour", // TODO: page à créer
  fiscalite: "/fiscalite-espagne", // TODO: page à créer
  blog: "/blog", // TODO: page à créer
  faq: "/faq", // TODO: page à créer
  mentionsLegales: "/mentions-legales", // TODO: page à créer
  confidentialite: "/politique-de-confidentialite", // TODO: page à créer
  rdv: "/contact#rendez-vous", // TODO: section RDV à créer sur la page contact
  guide: "/#guide", // ancre de l'encart guide (page d'accueil)
} as const;

/** Navigation principale (menu du header — pages existantes uniquement) */
export const NAV_ITEMS = [
  { label: "Accueil", href: ROUTES.accueil },
  { label: "À propos", href: ROUTES.apropos },
  { label: "Services", href: ROUTES.services },
  { label: "Contact", href: ROUTES.contact },
] as const;

/** Contact */
export const CONTACT_EMAIL = "info@bananagrowthgroup.com"; // TODO(client): trancher avec une adresse à la marque
export const CONTACT_PHONE = "+225 00 00 00 00 00"; // TODO(client): numéro à confirmer
export const AGENCY_CITY = "Abidjan, Côte d'Ivoire";
export const AGENCY_HOURS = "Lundi – Vendredi · 9h00 – 18h00 (GMT)"; // TODO(client): horaires à confirmer

/** WhatsApp */
export const WHATSAPP_NUMBER = "225000000000"; // TODO(client): numéro réel (format international, sans « + »)
export const WHATSAPP_MESSAGE =
  "Bonjour, je souhaite des informations sur un projet d'installation en Espagne.";
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  WHATSAPP_MESSAGE,
)}`;

/** Guide PDF */
export const GUIDE_PDF = {
  title: "Guide des impôts en Espagne",
  url: "/documents/guide-impots-espagne.pdf", // TODO(client): héberger la version corrigée du guide
} as const;

/** Mention légale obligatoire (footer) */
export const LEGAL_MENTION =
  "Iberia Nomad Agency est une agence d'accompagnement administratif. Elle ne délivre aucun titre de séjour et ne garantit aucune décision administrative.";

/** Social media */
export const SOCIAL_LINKS = {
  facebook: "#",
  instagram: "#",
  linkedin: "#",
} as const;

/** Default SEO metadata */
export const DEFAULT_SEO = {
  title: SITE_NAME,
  description: SITE_DESCRIPTION,
  ogImage: "/images/og-image.png",
} as const;

/** Logo (importé depuis src/assets pour être bundlé et hashé par Vite) */
export const LOGO = {
  main: navLogo,
  alt: "Iberia Nomad Agency",
} as const;
