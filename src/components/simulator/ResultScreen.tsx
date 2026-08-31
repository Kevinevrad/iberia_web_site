import { Link } from "react-router-dom";
import { AlertCircle, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ROUTES, WHATSAPP_URL } from "@/lib/constants";
import {
  FOYER_OPTIONS,
  HORIZON_OPTIONS,
  REVENUS_OPTIONS,
  SITUATION_OPTIONS,
  labelFor,
  type EligibilityResult,
  type SimulationCore,
} from "@/data/eligibilite";

interface ResultScreenProps {
  result: EligibilityResult;
  core: SimulationCore;
  onRestart: () => void;
}

/** Écran final : voie la plus probable + points de vigilance + CTA. */
function ResultScreen({ result, core, onRestart }: ResultScreenProps) {
  const recap = [
    { label: "Situation", value: labelFor(SITUATION_OPTIONS, core.situation) },
    { label: "Revenus mensuels nets", value: labelFor(REVENUS_OPTIONS, core.revenus) },
    { label: "Pays de résidence", value: core.pays },
    { label: "Foyer", value: labelFor(FOYER_OPTIONS, core.foyer) },
    { label: "Horizon de départ", value: labelFor(HORIZON_OPTIONS, core.horizon) },
  ];

  return (
    <div className="space-y-6" aria-live="polite">
      <div>
        <p className="text-sm font-medium text-muted-foreground">
          Voie de séjour la plus probable d'après vos réponses
        </p>
        <h3 className="mt-1 text-xl md:text-2xl">{result.title}</h3>
        <p className="mt-3 leading-relaxed text-muted-foreground">
          {result.description}
        </p>
      </div>

      <div>
        <h4 className="text-base font-semibold">Points de vigilance</h4>
        <ul className="mt-3 space-y-3">
          {result.vigilancePoints.map((point) => (
            <li key={point} className="flex gap-3 text-sm leading-relaxed">
              <AlertCircle
                aria-hidden="true"
                className="mt-0.5 size-4 shrink-0 text-foreground/60"
                strokeWidth={1.5}
              />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="rounded-lg border border-border bg-muted p-4">
        <h4 className="text-sm font-semibold">Vos réponses</h4>
        <dl className="mt-2 grid grid-cols-1 gap-x-6 gap-y-1 text-sm sm:grid-cols-2">
          {recap.map((item) => (
            <div key={item.label} className="flex justify-between gap-4">
              <dt className="text-muted-foreground">{item.label}</dt>
              <dd className="text-right font-medium">{item.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <p className="flex items-start gap-2 text-sm text-muted-foreground">
        <AlertCircle
          aria-hidden="true"
          className="mt-0.5 size-4 shrink-0"
          strokeWidth={1.5}
        />
        <span>
          Résultat indicatif — ne constitue pas un conseil juridique. Seule
          l'administration espagnole décide de votre situation au regard de la
          réglementation en vigueur.
        </span>
      </p>

      <div className="flex flex-col gap-3 sm:flex-row">
        <Button render={<Link to={ROUTES.rdv} />} className="h-11 px-6">
          Réserver mon diagnostic gratuit
          <ArrowRight aria-hidden="true" className="size-4" />
        </Button>
        <Button
          render={<a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" />}
          variant="outline"
          className="h-11 px-6"
        >
          Poser une question sur WhatsApp
        </Button>
      </div>

      <button
        type="button"
        onClick={onRestart}
        className="text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
      >
        Recommencer le simulateur
      </button>
    </div>
  );
}

export default ResultScreen;