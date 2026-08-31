import { Link } from "react-router-dom";
import { ChevronDown } from "lucide-react";

import { FAQ_ITEMS } from "@/data/home";
import { ROUTES } from "@/lib/constants";
import ChecklistIllustration from "@/components/illustrations/ChecklistIllustration";
import Reveal from "@/components/ui/Reveal";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";

/**
 * Section 9 — FAQ courte : cinq questions en accordéon natif
 * (<details>/<summary> : accessible et sans dépendance supplémentaire).
 */
function FaqSection() {
  return (
    <Section id="faq">
      <Reveal>
        <SectionHeading
          title="Questions fréquentes"
          subtitle="Les réponses aux questions les plus posées avant un premier rendez-vous."
        />
      </Reveal>

      <Reveal className="mx-auto max-w-5xl">
        <div className="grid gap-10 lg:grid-cols-[280px_minmax(0,1fr)] lg:items-center">
          {/* Illustration — checklist de dossier (desktop) */}
          <div className="hidden lg:block">
            <ChecklistIllustration className="mx-auto h-auto w-full max-w-[240px] text-foreground" />
            <p className="mt-4 text-center text-sm leading-relaxed text-muted-foreground">
              Chaque pièce du dossier est vérifiée avant le dépôt.
            </p>
          </div>

          <div className="space-y-3">
          {FAQ_ITEMS.map((item) => (
            <details
              key={item.question}
              className="group rounded-lg border border-border bg-card"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 text-left font-medium [&::-webkit-details-marker]:hidden">
                {item.question}
                <ChevronDown
                  className="size-4 shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-180"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </summary>
              <p className="px-5 pb-5 text-sm leading-relaxed text-muted-foreground">
                {item.answer}
              </p>
            </details>
          ))}
          </div>
        </div>

        <p className="mt-8 text-center text-sm">
          <Link
            to={ROUTES.faq}
            className="font-semibold text-foreground underline-offset-4 hover:underline"
          >
            Voir la FAQ complète
          </Link>
        </p>
      </Reveal>
    </Section>
  );
}

export default FaqSection;