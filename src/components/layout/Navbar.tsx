import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { NAV_ITEMS, ROUTES } from '@/lib/constants'
import { Button } from '@/components/ui/button'

/**
 * Responsive navigation bar with mobile hamburger menu.
 * Uses NavLink for active route highlighting.
 */
function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav aria-label="Navigation principale">
      {/* Desktop navigation — adaptée au fond sombre du Header */}
      <ul className="hidden md:flex items-center gap-6">
        {NAV_ITEMS.map((item) => (
          <li key={item.href}>
            <NavLink
              to={item.href}
              className={({ isActive }) =>
                cn(
                  'relative text-sm font-medium transition-colors',
                  isActive
                    ? 'text-white after:absolute after:-bottom-1.5 after:left-0 after:h-0.5 after:w-full after:rounded-full after:bg-primary'
                    : 'text-white/60 hover:text-white',
                )
              }
            >
              {item.label}
            </NavLink>
          </li>
        ))}
      </ul>

      {/* Mobile menu button */}
      <Button
        variant="ghost"
        size="icon"
        className="text-white hover:bg-white/10 hover:text-white aria-expanded:bg-white/10 aria-expanded:text-white md:hidden"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-label={isOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
      >
        {isOpen ? <X className="size-5" /> : <Menu className="size-5" />}
      </Button>

      {/* Mobile navigation overlay */}
      {isOpen && (
        <div className="fixed inset-0 top-[5.25rem] z-40 bg-background md:hidden">
          <ul className="flex flex-col items-center gap-6 pt-12">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <NavLink
                  to={item.href}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    cn(
                      'text-lg font-medium transition-colors hover:text-primary',
                      isActive
                        ? 'text-primary'
                        : 'text-muted-foreground',
                    )
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* CTA accessible sur mobile (masqué dans le header en < sm) */}
          <div className="flex flex-col items-center gap-4 pt-8">
            <Button
              render={<Link to={ROUTES.eligibilite} />}
              onClick={() => setIsOpen(false)}
              className="h-11 px-6"
            >
              Vérifier mon éligibilité
            </Button>
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar