import { FISCAL_SECTIONS } from "@/data/fiscalite";
import Reveal from "@/components/ui/Reveal";

/**
 * Les sections rédactionnelles de la page fiscalité (Prompt 3) —
 * un bloc par thème, ancres stables, filets fins de séparation.
 */
function TaxSections() {
  return (
    <div className="divide-y divide-border">
      {FISCAL_SECTIONS.map((section, index) => (
        <Reveal key={section.id}>
          <section
            id={section.id}
            aria-labelledby={`${section.id}-title`}
            className="scroll-mt-28 py-10 first:pt-0 md:py-12"
          >
            <p
              aria-hidden="true"
              className="text-sm font-bold tracking-widest text-primary"
            >
              {String(index + 1).padStart(2, "0")}
            </p>
            <h2
              id={`${section.id}-title`}
              className="mt-2 text-2xl md:text-3xl"
            >
              {section.title}
            </h2>
            {section.paragraphs.map((paragraph) => (
              <p
                key={paragraph.slice(0, 32)}
                className="mt-4 leading-relaxed text-muted-foreground"
              >
                {paragraph}
              </p>
            ))}
            {section.bullets && (
              <ul className="mt-4 list-disc space-y-2 pl-5 text-muted-foreground">
                {section.bullets.map((bullet) => (
                  <li key={bullet.slice(0, 32)}>{bullet}</li>
                ))}
              </ul>
            )}
          </section>
        </Reveal>
      ))}
    </div>
  );
}

export default TaxSections;