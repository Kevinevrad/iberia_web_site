import { METHOD_STEPS } from "@/data/home";
import Reveal from "@/components/ui/Reveal";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";

/**
 * Section 5 — « Une méthode en quatre étapes ».
 * Étapes numérotées reliées par une ligne horizontale sur desktop.
 */
function MethodSection() {
  return (
    <Section id="methode">
      <Reveal>
        <SectionHeading
          title="Une méthode en quatre étapes"
          subtitle="Un processus identique pour chaque dossier, du premier échange jusqu'à la décision administrative."
        />
      </Reveal>

      <div className="relative">
        {/* Ligne de liaison horizontale (desktop uniquement) */}
        <div
          aria-hidden="true"
          className="absolute top-6 right-[12%] left-[12%] hidden h-px bg-border lg:block"
        />

        <ol className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {METHOD_STEPS.map((step, index) => (
            <li key={step.step} className="relative">
              <Reveal delay={index * 0.08}>
                <div className="flex items-center gap-4 lg:flex-col lg:items-center lg:text-center">
                  <span
                    aria-hidden="true"
                    className="z-10 flex size-12 shrink-0 items-center justify-center rounded-full border border-border bg-background text-base font-bold text-primary"
                  >
                    {step.step}
                  </span>
                  <div>
                    <h3 className="text-lg">{step.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {step.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}

export default MethodSection;