import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { KEY_STATS, TESTIMONIALS } from "@/data/home";
import { cn } from "@/lib/utils";
import Reveal from "@/components/ui/Reveal";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/button";

/**
 * Section 6 — Preuve : quatre chiffres clés et trois témoignages
 * en carrousel sobre (navigation manuelle, sans animation gratuite).
 *
 * ⚠️ TODO(client) : chiffres et témoignages fournis par le client —
 * les valeurs actuelles sont des exemples à remplacer avant publication.
 */
function ProofSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const testimonial = TESTIMONIALS[activeIndex];

  const previous = () =>
    setActiveIndex(
      (current) => (current - 1 + TESTIMONIALS.length) % TESTIMONIALS.length,
    );
  const next = () =>
    setActiveIndex((current) => (current + 1) % TESTIMONIALS.length);

  return (
    <Section id="preuves" background="muted">
      <Reveal>
        <SectionHeading
          title="Des dossiers accompagnés, des clients informés"
          subtitle="Notre méthode tient dans un principe : chaque étape est documentée et chaque délai est annoncé."
        />
      </Reveal>

      {/* Chiffres clés */}
      <Reveal>
        <dl className="grid grid-cols-2 gap-6 lg:grid-cols-4">
          {KEY_STATS.map((stat) => (
            <div
              key={stat.label}
              className="rounded-lg border border-border bg-card p-6 text-center"
            >
              <span
                aria-hidden="true"
                className="mx-auto mb-3 flex size-10 items-center justify-center rounded-lg border border-border bg-muted"
              >
                <stat.icon className="size-5" strokeWidth={1.5} />
              </span>
              <dd className="text-3xl font-bold tracking-tight md:text-4xl">
                {stat.value}
              </dd>
              <dt className="mt-2 text-sm text-muted-foreground">
                {stat.label}
              </dt>
            </div>
          ))}
        </dl>
      </Reveal>

      {/* Carrousel de témoignages */}
      <Reveal className="mt-12">
        <figure
          aria-live="polite"
          className="mx-auto max-w-2xl rounded-lg border border-border bg-card p-8 text-center"
        >
          <blockquote className="text-lg leading-relaxed">
            « {testimonial.quote} »
          </blockquote>
          <figcaption className="mt-5 text-sm">
            <span className="font-semibold">{testimonial.author}</span>
            <span className="text-muted-foreground"> — {testimonial.context}</span>
          </figcaption>

          <div className="mt-8 flex items-center justify-center gap-4">
            <Button
              variant="outline"
              size="icon"
              onClick={previous}
              aria-label="Témoignage précédent"
            >
              <ArrowLeft strokeWidth={1.5} />
            </Button>

            <div className="flex items-center gap-2" role="tablist" aria-label="Témoignages">
              {TESTIMONIALS.map((item, index) => (
                <button
                  key={item.author}
                  type="button"
                  role="tab"
                  aria-selected={index === activeIndex}
                  aria-label={`Afficher le témoignage ${index + 1}`}
                  onClick={() => setActiveIndex(index)}
                  className={cn(
                    "size-2 rounded-full bg-border transition-colors",
                    index === activeIndex && "bg-primary",
                  )}
                />
              ))}
            </div>

            <Button
              variant="outline"
              size="icon"
              onClick={next}
              aria-label="Témoignage suivant"
            >
              <ArrowRight strokeWidth={1.5} />
            </Button>
          </div>
        </figure>
      </Reveal>
    </Section>
  );
}

export default ProofSection;