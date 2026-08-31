import { CheckCircle2 } from "lucide-react";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import Section from "@/components/ui/Section";
import Container from "@/components/ui/Container";
import EligibilitySimulator from "@/components/simulator/EligibilitySimulator";

const REASSURANCE = [
  "Gratuit et sans engagement.",
  "Réponse indicative immédiate, fondée sur vos réponses.",
  "Vos informations ne servent qu'à préparer votre diagnostic.",
];

/**
 * Page Simulateur d'éligibilité — Prompt 2 du document de génération.
 */
function Eligibilite() {
  useDocumentTitle(
    "Simulateur d'éligibilité",
    "Vérifiez en six étapes la voie de séjour la plus adaptée à votre projet d'installation en Espagne. Résultat indicatif, gratuit et sans engagement.",
  );

  return (
    <>
      <Section id="eligibilite-intro" className="pb-0 md:pb-0">
        <Container className="max-w-3xl">
          <h1>Vérifiez votre éligibilité en six étapes</h1>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Répondez à six questions simples sur votre situation. Le simulateur
            identifie la voie de séjour la plus probable et les points de
            vigilance de votre dossier — puis propose un diagnostic gratuit avec
            un interlocuteur unique.
          </p>
          <ul className="mt-6 space-y-2">
            {REASSURANCE.map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm">
                <CheckCircle2
                  aria-hidden="true"
                  className="mt-0.5 size-4 shrink-0 text-foreground/60"
                  strokeWidth={1.5}
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section id="eligibilite-simulateur" background="muted">
        <Container className="max-w-2xl">
          <EligibilitySimulator />
          <p className="mt-6 text-center text-xs leading-relaxed text-muted-foreground">
            Résultat indicatif — ne constitue pas un conseil juridique. Seule
            l'administration espagnole instruit les demandes et prend les
            décisions.
          </p>
        </Container>
      </Section>
    </>
  );
}

export default Eligibilite;