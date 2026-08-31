import { SERVICE_ITEMS } from "@/data/home";
import Reveal from "@/components/ui/Reveal";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

/**
 * Section 4 — Six prestations de l'agence.
 * Cartes sobres : bordure fine, ombre quasi inexistante, coins 8 px.
 */
function ServicesSection() {
  return (
    <Section id="services" background="muted">
      <Reveal>
        <SectionHeading
          title="Des services structurés, du diagnostic à l'installation"
          subtitle="Six prestations qui couvrent l'ensemble de votre projet : séjour, activité et fiscalité."
        />
      </Reveal>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {SERVICE_ITEMS.map((service, index) => (
          <Reveal key={service.title} delay={index * 0.05}>
            <Card className="h-full rounded-lg ring-border transition-colors hover:ring-foreground/25">
              <CardHeader>
                <span
                  aria-hidden="true"
                  className="mb-3 flex size-11 items-center justify-center rounded-lg border border-border"
                >
                  <service.icon className="size-5" strokeWidth={1.5} />
                </span>
                <CardTitle className="text-lg font-semibold">
                  {service.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {service.description}
                </p>
              </CardContent>
            </Card>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

export default ServicesSection;