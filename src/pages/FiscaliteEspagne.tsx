import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import Section from "@/components/ui/Section";
import Container from "@/components/ui/Container";
import DisclaimerBox from "@/components/ui/DisclaimerBox";
import IrpfSimulator from "@/components/fiscalite/IrpfSimulator";
import TaxSections from "@/components/fiscalite/TaxSections";
import FiscaliteFinalCta from "@/components/fiscalite/FiscaliteFinalCta";
import GuideSection from "@/components/sections/GuideSection";
import { FISCALITE_SEO } from "@/data/fiscalite";

/**
 * Page Fiscalité en Espagne (Prompt 3).
 * Avertissement obligatoire en haut ET en bas de page,
 * simulateur IRPF, sections thématiques, encart guide PDF,
 * bouton « Faire analyser ma situation fiscale ».
 */
function FiscaliteEspagne() {
  useDocumentTitle(FISCALITE_SEO.title, FISCALITE_SEO.description);

  return (
    <>
      <Section id="fiscalite-intro" className="pb-0 pt-12 md:pt-16">
        <Container className="max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-widest text-primary">
            Fiscalité en Espagne
          </p>
          <h1 className="mt-3">
            Comprendre vos obligations fiscales avant de vous installer
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Résidence fiscale, IRPF, régime Beckham, statut d'autónomo : la
            fiscalité espagnole se prépare avant le départ. Cette page présente
            les mécanismes essentiels, avec un simulateur de l'impôt sur le
            revenu.
          </p>
          <DisclaimerBox className="mt-8" />
        </Container>
      </Section>

      <Section id="simulateur" background="muted" className="py-12 md:py-16">
        <Container className="max-w-4xl">
          <IrpfSimulator />
        </Container>
      </Section>

      <Section id="comprendre" className="py-12 md:py-16">
        <Container className="max-w-3xl">
          <TaxSections />
        </Container>
      </Section>

      <Section
        id="avertissement-final"
        background="muted"
        className="py-10 md:py-12"
      >
        <Container className="max-w-3xl">
          <DisclaimerBox />
        </Container>
      </Section>

      <GuideSection />

      <Section id="cta-fiscale" className="pb-16 pt-0 md:pb-24">
        <Container className="max-w-3xl pt-12 md:pt-16">
          <FiscaliteFinalCta />
        </Container>
      </Section>
    </>
  );
}

export default FiscaliteEspagne;