import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import JsonLd from "@/components/ui/JsonLd";
import HeroSection from "@/components/sections/HeroSection";
import ReassuranceSection from "@/components/sections/ReassuranceSection";
import PathwaysSection from "@/components/sections/PathwaysSection";
import ServicesSection from "@/components/sections/ServicesSection";
import MethodSection from "@/components/sections/MethodSection";
import ProofSection from "@/components/sections/ProofSection";
import GuideSection from "@/components/sections/GuideSection";
import BlogSection from "@/components/sections/BlogSection";
import FaqSection from "@/components/sections/FaqSection";
import CtaFinalSection from "@/components/sections/CtaFinalSection";
import {
  FAQ_JSON_LD,
  HOME_SEO,
  ORGANIZATION_JSON_LD,
} from "@/data/home";

/**
 * Page d'accueil — structure imposée par le document de génération :
 * 1 Hero · 2 Réassurance · 3 Voies (5 profils) · 4 Services (6 cartes)
 * 5 Méthode (4 étapes) · 6 Preuves (chiffres + témoignages)
 * 7 Guide PDF · 8 Blog (3 articles) · 9 FAQ (5 questions) · 10 CTA finale.
 */
function Home() {
  useDocumentTitle(HOME_SEO.title, HOME_SEO.description);

  return (
    <>
      {/* Données structurées (SEO) */}
      <JsonLd id="organization-jsonld" data={ORGANIZATION_JSON_LD} />
      <JsonLd id="faq-jsonld" data={FAQ_JSON_LD} />

      <HeroSection />
      <ReassuranceSection />
      <PathwaysSection />
      <ServicesSection />
      <MethodSection />
      <ProofSection />
      <GuideSection />
      <BlogSection />
      <FaqSection />
      <CtaFinalSection />
    </>
  );
}

export default Home;
