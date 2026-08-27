import { NAV_ITEMS, SOCIAL_LINKS, SITE_NAME, LOGO } from '@/lib/constants'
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
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {/* Logo & description */}
          <div>
            <a href="/" className="inline-block">
              <img
                src={LOGO.main}
                alt={LOGO.alt}
                className="h-10 w-auto"
                width="120"
                height="40"
              />
            </a>
            <p className="mt-4 text-sm text-muted-foreground">
              Description de l'entreprise — à définir.
            </p>
          </div>

          {/* Navigation links */}
          <div>
            <h3 className="mb-3 text-sm font-semibold">Navigation</h3>
            <ul className="space-y-2">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social links */}
          <div>
            <h3 className="mb-3 text-sm font-semibold">Suivez-nous</h3>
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

        <p className="text-center text-xs text-muted-foreground">
          &copy; {currentYear} {SITE_NAME}. Tous droits réservés.
        </p>
      </div>
    </footer>
  )
}

export default Footer