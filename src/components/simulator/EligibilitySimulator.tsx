import { useState } from "react";
import { ChevronLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { sendLead } from "@/lib/leads";
import OptionGrid from "./OptionGrid";
import ContactStep from "./ContactStep";
import ResultScreen from "./ResultScreen";
import {
  COUNTRY_OPTIONS,
  FOYER_OPTIONS,
  HORIZON_OPTIONS,
  REVENUS_OPTIONS,
  SITUATION_OPTIONS,
  computeEligibilityResult,
  labelFor,
  type ContactInfo,
  type EligibilityResult,
  type FoyerValue,
  type HorizonValue,
  type RevenusValue,
  type SimulationCore,
  type SituationValue,
} from "@/data/eligibilite";

const TOTAL_STEPS = 6;

/**
 * Simulateur d'éligibilité (Prompt 2) — six étapes, une question par écran,
 * barre de progression, boutons larges adaptés au mobile.
 */
function EligibilitySimulator() {
  const [step, setStep] = useState(1);
  const [core, setCore] = useState<Partial<SimulationCore>>({});
  const [result, setResult] = useState<EligibilityResult | null>(null);

  const progress = result ? 100 : Math.round(((step - 1) / TOTAL_STEPS) * 100);

  const goToNextStep = () =>
    setStep((current) => Math.min(current + 1, TOTAL_STEPS));
  const goToPreviousStep = () =>
    setStep((current) => Math.max(current - 1, 1));

  const answerSituation = (situation: SituationValue) => {
    setCore((prev) => ({ ...prev, situation }));
    goToNextStep();
  };
  const answerRevenus = (revenus: RevenusValue) => {
    setCore((prev) => ({ ...prev, revenus }));
    goToNextStep();
  };
  const answerFoyer = (foyer: FoyerValue) => {
    setCore((prev) => ({ ...prev, foyer }));
    goToNextStep();
  };
  const answerHorizon = (horizon: HorizonValue) => {
    setCore((prev) => ({ ...prev, horizon }));
    goToNextStep();
  };

  const handleContact = (contact: ContactInfo) => {
    const full: SimulationCore = {
      situation: core.situation ?? "autre",
      revenus: core.revenus ?? "lt_1500",
      pays: core.pays ?? "Non précisé",
      foyer: core.foyer ?? "seul",
      horizon: core.horizon ?? "gt_12m",
    };
    const computed = computeEligibilityResult(full);
    sendLead("Simulateur d'éligibilité", {
      ...contact,
      situation: labelFor(SITUATION_OPTIONS, full.situation),
      revenus: labelFor(REVENUS_OPTIONS, full.revenus),
      pays: full.pays,
      foyer: labelFor(FOYER_OPTIONS, full.foyer),
      horizon: labelFor(HORIZON_OPTIONS, full.horizon),
      voieProposee: computed.title,
      date: new Date().toISOString(),
    });
    setCore(full);
    setResult(computed);
  };

  const restart = () => {
    setCore({});
    setResult(null);
    setStep(1);
  };

  return (
    <div className="rounded-lg border border-border bg-card p-6 shadow-sm md:p-8">
      {/* Barre de progression */}
      <div className="mb-8">
        <div className="mb-2 flex items-center justify-between text-sm">
          <span className="font-medium" aria-live="polite">
            {result ? "Résultat" : `Étape ${step} sur ${TOTAL_STEPS}`}
          </span>
          <span className="text-muted-foreground">{progress} %</span>
        </div>
        <div
          role="progressbar"
          aria-valuenow={progress}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Progression du simulateur"
          className="h-1.5 w-full overflow-hidden rounded-full bg-muted"
        >
          <div
            className="h-full rounded-full bg-primary transition-[width] duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <SimulatorBody
        step={step}
        core={core}
        result={result}
        onNext={goToNextStep}
        onBack={goToPreviousStep}
        onSituation={answerSituation}
        onRevenus={answerRevenus}
        onFoyer={answerFoyer}
        onHorizon={answerHorizon}
        onCountry={(pays) => setCore((prev) => ({ ...prev, pays }))}
        onContact={handleContact}
        onRestart={restart}
      />
    </div>
  );
}

export default EligibilitySimulator;

interface SimulatorBodyProps {
  step: number;
  core: Partial<SimulationCore>;
  result: EligibilityResult | null;
  onNext: () => void;
  onBack: () => void;
  onSituation: (value: SituationValue) => void;
  onRevenus: (value: RevenusValue) => void;
  onFoyer: (value: FoyerValue) => void;
  onHorizon: (value: HorizonValue) => void;
  onCountry: (value: string) => void;
  onContact: (contact: ContactInfo) => void;
  onRestart: () => void;
}

/** Rendu d'une étape — une seule question visible à la fois. */
function SimulatorBody({
  step,
  core,
  result,
  onNext,
  onBack,
  onSituation,
  onRevenus,
  onFoyer,
  onHorizon,
  onCountry,
  onContact,
  onRestart,
}: SimulatorBodyProps) {
  if (result) {
    return <ResultScreen result={result} core={core as SimulationCore} onRestart={onRestart} />;
  }

  return (
    <div aria-live="polite">
      {/* Retour (dès l'étape 2) */}
      {step > 1 && (
        <button
          type="button"
          onClick={onBack}
          className="mb-6 inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ChevronLeft aria-hidden="true" className="size-4" />
          Retour
        </button>
      )}

      {step === 1 && (
        <OptionGrid
          legend="Votre situation professionnelle"
          options={SITUATION_OPTIONS}
          onSelect={onSituation}
        />
      )}

      {step === 2 && (
        <OptionGrid
          legend="Vos revenus mensuels nets"
          options={REVENUS_OPTIONS}
          onSelect={onRevenus}
        />
      )}

      {step === 3 && (
        <div className="space-y-4">
          <Label htmlFor="sim-country">Votre pays de résidence actuel</Label>
          <select
            id="sim-country"
            value={core.pays ?? ""}
            onChange={(event) => onCountry(event.target.value)}
            className="h-11 w-full rounded-md border border-input bg-background px-3 text-sm shadow-sm outline-none transition-colors focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30"
          >
            <option value="" disabled>
              — Sélectionnez votre pays —
            </option>
            {COUNTRY_OPTIONS.map((country) => (
              <option key={country} value={country}>
                {country}
              </option>
            ))}
          </select>
          <Button
            type="button"
            disabled={!core.pays}
            onClick={onNext}
            className="h-11 w-full sm:w-auto"
          >
            Continuer
          </Button>
        </div>
      )}

      {step === 4 && (
        <OptionGrid
          legend="Vous partez seul ou accompagné"
          options={FOYER_OPTIONS}
          onSelect={onFoyer}
        />
      )}

      {step === 5 && (
        <OptionGrid
          legend="Votre horizon de départ"
          options={HORIZON_OPTIONS}
          onSelect={onHorizon}
        />
      )}

      {step === 6 && (
        <>
          <h3 className="mb-6 text-xl md:text-2xl">Vos coordonnées</h3>
          <ContactStep onBack={onBack} onSubmit={onContact} />
        </>
      )}
    </div>
  );
}