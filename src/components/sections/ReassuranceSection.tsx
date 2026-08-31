import { REASSURANCE_ITEMS } from "@/data/home";
import Reveal from "@/components/ui/Reveal";
import Section from "@/components/ui/Section";

/**
 * Section 2 — Bandeau de réassurance sur quatre colonnes.
 * Fond gris très clair pour alterner avec le hero.
 */
function ReassuranceSection() {
  return (
    <Section background="muted" className="py-12 md:py-16">
      <Reveal>
        <ul className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {REASSURANCE_ITEMS.map((item) => (
            <li key={item.text} className="flex items-start gap-4">
              <span
                aria-hidden="true"
                className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-border bg-background"
              >
                <item.icon className="size-5" strokeWidth={1.5} />
              </span>
              <p className="text-sm leading-relaxed text-foreground">
                {item.text}
              </p>
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}

export default ReassuranceSection;