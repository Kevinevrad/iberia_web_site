import Navbar from './Navbar'
import { Button } from '@/components/ui/button'
import { LOGO } from '@/lib/constants'

/**
 * Header component with logo, navigation, and CTA button.
 */
function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur-sm">
      <div className="container mx-auto flex items-center justify-between px-4 py-3">
        {/* Logo */}
        <a href="/" className="flex items-center gap-2">
          <img
            src={LOGO.main}
            alt={LOGO.alt}
            className="h-10 w-auto"
            width="120"
            height="40"
          />
        </a>

        {/* Navigation */}
        <Navbar />

        {/* CTA placeholder */}
        <Button size="sm" variant="default">
          CTA
        </Button>
      </div>
    </header>
  )
}

export default Header