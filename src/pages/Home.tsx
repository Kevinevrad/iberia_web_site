import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import Section from "@/components/ui/Section";
import Container from "@/components/ui/Container";
import HeroSection from "@/components/sections/HeroSection";

/**
 * Home page — placeholder.
 * Content will be developed when the business content is defined.
 */
function Home() {
  useDocumentTitle("Accueil");

  return (
    <>
      <HeroSection />

      <Section id="features" background="muted">
        <Container>
          <p className="text-center text-muted-foreground">
            Future sections will be added here.
          </p>
        </Container>
      </Section>
    </>
  );
}

export default Home;
