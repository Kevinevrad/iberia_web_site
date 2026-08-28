/* ============================================
   Application Constants
   ============================================
*/

/** Site metadata */
export const SITE_NAME = "Iberia"; // Nom du site
export const SITE_DESCRIPTION = "Site vitrine — Identité visuelle premium"; // TODO: Remplacer
export const SITE_URL = "https://iberia.fr"; // TODO: Remplacer

/** Navigation */
export const NAV_ITEMS = [
  { label: "Accueil", href: "/" },
  { label: "À propos", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Réalisations", href: "/projects" },
  { label: "Contact", href: "/contact" },
] as const;

/** Contact */
export const CONTACT_EMAIL = "contact@iberia.fr"; // TODO: Replace
export const CONTACT_PHONE = "+33 0 00 00 00 00"; // TODO: Replace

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

/** Logo paths */
export const LOGO = {
  main: "/images/NAV_LOGO.png",
  alt: "Logo Iberia",
} as const;
