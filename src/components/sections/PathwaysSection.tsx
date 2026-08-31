import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

import { PATHWAYS } from "@/data/home";
import RouteMapIllustration from "@/components/illustrations/RouteMapIllustration";
import Reveal from "@/components/ui/Reveal";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";

/**
 * Section 3 — « Chaque projet a sa voie. Trouvons la vôtre. »
 * Cinq cartes cliquables correspondant aux profils de visiteurs.
 */
function PathwaysSection() {
  return (
    <Section id="profils">
      <Reveal>
        <SectionHeading
          title="Chaque projet a sa voie. Trouvons la vôtre."
          subtitle="Cinq profils, cinq méthodes d'accompagnement. Identifiez la situation la plus proche de la vôtre."
        />
      </Reveal>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {/* Tuile illustrée — trajet Abidjan → Espagne */}
        <Reveal>
          <div className="flex h-full flex-col rounded-lg border border-border bg-muted p-6">
            <h3 className="text-lg">De Côte d'Ivoire à l'Espagne</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Un accompagnement à distance, de la préparation du dossier à votre
              installation dans l'une des trois grandes destinations.
            </p>
            <RouteMapIllustration className="mt-6 h-auto w-full text-foreground" />
          </div>
        </Reveal>
        {PATHWAYS.map((pathway, index) => (
          <Reveal key={pathway.title} delay={index * 0.05}>
            <Link
              to={pathway.href}
              className="group flex h-full flex-col rounded-lg border border-border bg-card p-6 transition-colors hover:border-foreground/25"
            >
              <span
                aria-hidden="true"
                className="mb-5 flex size-11 items-center justify-center rounded-lg border border-border"
              >
                <pathway.icon className="size-5" strokeWidth={1.5} />
              </span>
              <h3 className="text-lg">{pathway.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {pathway.description}
              </p>
              <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-primary">
                Voir la solution
                <ArrowRight
                  className="size-4 transition-transform group-hover:translate-x-0.5"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </span>
            </Link>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

export default PathwaysSection;