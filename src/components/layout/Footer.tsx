import { Link } from 'react-router-dom'
import {
  AGENCY_CITY,
  AGENCY_HOURS,
  CONTACT_EMAIL,
  CONTACT_PHONE,
  LEGAL_MENTION,
  LOGO,
  NAV_ITEMS,
  ROUTES,
  SOCIAL_LINKS,
  SITE_NAME,
} from '@/lib/constants'
import { Separator } from '@/components/ui/separator'

/**
 * Footer component with logo, navigation links,
 * copyright notice, and social links.
 */
function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-border bg-muted/30">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Colonne 1 — Présentation courte de l'agence */}
          <div>
            <Link to="/" className="inline-block">
              <img
                src={LOGO.main}
                alt={LOGO.alt}
                className="h-10 w-auto"
                width="120"
                height="40"
              />
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Agence d'accompagnement administratif pour vos démarches
              d'installation, de séjour et d'activité en Espagne. Basée à
              Abidjan, au service de l'Afrique francophone.
            </p>
          </div>

          {/* Colonne 2 — Liens rapides */}
          <div>
            <h3 className="mb-3 text-sm font-semibold">Liens rapides</h3>
            <ul className="space-y-2">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    to={item.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Colonne 3 — Ressources (pages à venir : routes préparées) */}
          <div>
            <h3 className="mb-3 text-sm font-semibold">Ressources</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  to={ROUTES.blog}
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  Blog
                </Link>
              </li>
              <li>
                <Link
                  to={ROUTES.faq}
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  FAQ
                </Link>
              </li>
              <li>
                <Link
                  to={ROUTES.fiscalite}
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  Fiscalité en Espagne
                </Link>
              </li>
              <li>
                <Link
                  to={ROUTES.visaNomade}
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  Visa nomade numérique
                </Link>
              </li>
              <li>
                <Link
                  to={ROUTES.guide}
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  Guide des impôts (PDF)
                </Link>
              </li>
            </ul>
          </div>

          {/* Colonne 4 — Contact et réseaux sociaux */}
          <div>
            <h3 className="mb-3 text-sm font-semibold">Contact</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="transition-colors hover:text-foreground"
                >
                  {CONTACT_EMAIL}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${CONTACT_PHONE.replace(/\s/g, '')}`}
                  className="transition-colors hover:text-foreground"
                >
                  {CONTACT_PHONE}
                </a>
              </li>
              <li>{AGENCY_CITY}</li>
              <li>{AGENCY_HOURS}</li>
            </ul>
            <h3 className="mb-3 mt-6 text-sm font-semibold">Suivez-nous</h3>
            <ul className="space-y-2">
              <li>
                <a
                  href={SOCIAL_LINKS.facebook}
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Facebook
                </a>
              </li>
              <li>
                <a
                  href={SOCIAL_LINKS.instagram}
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href={SOCIAL_LINKS.linkedin}
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>

        <Separator className="my-8" />

        {/* Mention légale obligatoire (document de génération) */}
        <p className="mx-auto max-w-2xl text-center text-xs leading-relaxed text-muted-foreground">
          {LEGAL_MENTION}
        </p>

        <div className="mt-4 flex flex-col items-center justify-center gap-3 text-xs text-muted-foreground sm:flex-row">
          <p>
            &copy; {currentYear} {SITE_NAME}. Tous droits réservés.
          </p>
          <div className="flex items-center gap-4">
            <Link
              to={ROUTES.mentionsLegales}
              className="underline-offset-4 transition-colors hover:text-foreground hover:underline"
            >
              Mentions légales
            </Link>
            <Link
              to={ROUTES.confidentialite}
              className="underline-offset-4 transition-colors hover:text-foreground hover:underline"
            >
              Politique de confidentialité
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer