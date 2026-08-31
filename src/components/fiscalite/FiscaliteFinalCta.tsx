import { Link } from "react-router-dom";
import { ROUTES, WHATSAPP_URL } from "@/lib/constants";
import { Button } from "@/components/ui/button";

/**
 * Bloc final de la page fiscalité (Prompt 3) —
 * « Faire analyser ma situation fiscale ».
 */
function FiscaliteFinalCta() {
  return (
    <div className="rounded-lg border border-border bg-background p-8 text-center md:p-10">
      <h2 className="text-2xl md:text-3xl">
        Faites analyser votre situation fiscale
      </h2>
      <p className="mx-auto mt-3 max-w-xl leading-relaxed text-muted-foreground">
        Résidence fiscale, régime applicable, calendrier déclaratif : votre
        situation est examinée avant le départ, avec l'appui de professionnels
        habilités.
      </p>
      <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <Button
          render={<Link to={ROUTES.contact} />}
          className="h-11 px-6"
        >
          Faire analyser ma situation fiscale
        </Button>
        <Button
          render={
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
            />
          }
          variant="outline"
          className="h-11 px-6"
        >
          Discuter sur WhatsApp
        </Button>
      </div>
    </div>
  );
}

export default FiscaliteFinalCta;