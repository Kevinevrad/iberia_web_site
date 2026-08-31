import { Link } from "react-router-dom";
import { MessageCircle } from "lucide-react";

import { ROUTES, WHATSAPP_URL } from "@/lib/constants";
import SkylineSilhouette from "@/components/illustrations/SkylineSilhouette";
import Reveal from "@/components/ui/Reveal";
import Section from "@/components/ui/Section";
import { Button } from "@/components/ui/button";

/**
 * Section 10 — Bloc final pleine largeur sur fond anthracite.
 * « Parlons de votre projet » : prise de rendez-vous ou WhatsApp.
 */
function CtaFinalSection() {
  return (
    <Section className="relative overflow-hidden bg-foreground pb-10 text-white">
      {/* Silhouette de skyline espagnole — décoratif, trait fin */}
      <SkylineSilhouette className="pointer-events-none absolute inset-x-0 bottom-0 h-24 w-full text-white/15" />
      <Reveal className="relative mx-auto max-w-2xl text-center">
        <h2 id="cta-final-title" className="text-white">
          Parlons de votre projet
        </h2>
        <p className="mt-4 leading-relaxed text-white/70">
          Présentez-nous votre situation en quelques lignes. Nous revenons vers
          vous avec une première analyse et les étapes à prévoir.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button
            size="lg"
            className="h-12 px-7 text-base"
            render={<Link to={ROUTES.rdv} />}
          >
            Prendre rendez-vous
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="h-12 border-white/30 bg-transparent px-7 text-base text-white hover:bg-white/10 hover:text-white"
            render={<a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" />}
          >
            <MessageCircle strokeWidth={1.5} aria-hidden="true" />
            Écrire sur WhatsApp
          </Button>
        </div>
      </Reveal>
    </Section>
  );
}

export default CtaFinalSection;