import { Link } from "react-router-dom";
import Navbar from "./Navbar";
import { Button } from "@/components/ui/button";
import { LOGO, ROUTES } from "@/lib/constants";

/**
 * Header component with logo, navigation, and CTA button.
 * Fond sombre premium avec accents rouges (couleurs de la marque Iberia),
 * mettant en valeur le logo rouge & blanc.
 */
function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-primary/25 bg-[#141414]/95 backdrop-blur-md">
      <div className="relative container mx-auto flex items-center justify-between px-4 py-3">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2" aria-label="Accueil">
          <img src={LOGO.main} alt={LOGO.alt} className="h-15 w-auto" />
        </Link>

        {/* Navigation */}
        <Navbar />

        {/* CTA — même cible que le hero (simulateur d'éligibilité, page à venir) */}
        <Button
          render={<Link to={ROUTES.eligibilite} />}
          size="sm"
          variant="default"
          className="hidden sm:inline-flex"
        >
          Vérifier mon éligibilité
        </Button>
      </div>
    </header>
  );
}

export default Header;
