import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { BAREME_ANNEE, computeIrpf, type IrpfEstimation } from "@/lib/irpf";
import { cn } from "@/lib/utils";

const irpfSchema = z.object({
  revenu: z
    .number({ invalid_type_error: "Saisissez un montant en euros." })
    .min(1, "Saisissez un montant supérieur à 0.")
    .max(10_000_000, "Montant trop élevé pour une estimation fiable."),
});

type IrpfFormValues = z.infer<typeof irpfSchema>;

const eur = new Intl.NumberFormat("fr-FR", {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 0,
});
const pct = new Intl.NumberFormat("fr-FR", {
  style: "percent",
  maximumFractionDigits: 1,
});

/**
 * Simulateur IRPF (Prompt 3) — revenu annuel imposable, calcul par
 * tranches, taux moyen effectif, comparaison avec le forfait Beckham.
 */
function IrpfSimulator() {
  const [result, setResult] = useState<IrpfEstimation | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<IrpfFormValues>({
    resolver: zodResolver(irpfSchema),
    defaultValues: { revenu: undefined },
  });

  const onSubmit = ({ revenu }: IrpfFormValues) => {
    setResult(computeIrpf(revenu));
  };

  return (
    <div className="rounded-lg border border-border bg-card p-6 shadow-sm md:p-8">
      <h2 className="text-2xl md:text-3xl">Simulateur IRPF — échelle de référence {BAREME_ANNEE}</h2>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground md:text-base">
        Saisissez votre revenu annuel net imposable estimé en Espagne. Le
        simulateur applique l'échelle nationale tranche par tranche, calcule
        votre impôt total et le compare au forfait du régime Beckham.
      </p>

      <form
        noValidate
        onSubmit={handleSubmit(onSubmit)}
        className="mt-6 space-y-2"
      >
        <Label htmlFor="irpf-revenu">Revenu annuel net imposable (€)</Label>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Input
            id="irpf-revenu"
            type="number"
            min={0}
            step={100}
            inputMode="numeric"
            placeholder="Ex. : 32 000"
            className="sm:max-w-xs"
            aria-invalid={Boolean(errors.revenu)}
            {...register("revenu", { valueAsNumber: true })}
          />
          <Button type="submit" className="h-11 px-6">
            Estimer mon impôt
          </Button>
        </div>
        {errors.revenu && (
          <p className="text-sm text-destructive" role="alert">
            {errors.revenu.message}
          </p>
        )}
        <p className="text-xs leading-relaxed text-muted-foreground">
          Montant annuel, avant cotisations sociales et déductions
          personnelles. Estimation indicative, à l'échelle nationale.
        </p>
      </form>

      {result && <IrpfResult result={result} />}
    </div>
  );
}

interface IrpfResultProps {
  result: IrpfEstimation;
}

function IrpfResult({ result }: IrpfResultProps) {
  const fmtRange = (from: number, to: number | null) =>
    to === null
      ? `Au-delà de ${eur.format(from)}`
      : `De ${eur.format(from)} à ${eur.format(to)}`;

  return (
    <div className="mt-8 border-t border-border pt-8">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Stat label="Impôt total estimé" value={eur.format(result.total)} />
        <Stat
          label="Taux moyen effectif"
          value={pct.format(result.effectiveRate)}
        />
        <Stat
          label="Forfait Beckham (24 %)"
          value={eur.format(result.beckhamTax)}
        />
      </div>

      <h3 className="mt-8 text-lg">
        Détail par tranche — échelle nationale {BAREME_ANNEE}
      </h3>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[480px] text-sm">
          <thead>
            <tr className="text-left text-xs uppercase tracking-wide text-muted-foreground">
              <th className="pb-2 pr-4 font-medium">Tranche</th>
              <th className="pb-2 pr-4 font-medium">Taux</th>
              <th className="pb-2 pr-4 font-medium">Base</th>
              <th className="pb-2 font-medium">Impôt</th>
            </tr>
          </thead>
          <tbody>
            {result.brackets.map((bracket) => (
              <tr
                key={bracket.from}
                className={cn(
                  "border-t border-border",
                  bracket.base === 0 && "text-muted-foreground/50",
                )}
              >
                <td className="py-2 pr-4">
                  {fmtRange(bracket.from, bracket.to)}
                </td>
                <td className="py-2 pr-4">{pct.format(bracket.rate)}</td>
                <td className="py-2 pr-4">{eur.format(bracket.base)}</td>
                <td className="py-2">{eur.format(bracket.tax)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-6 rounded-lg border border-border bg-muted p-4 text-sm leading-relaxed text-muted-foreground">
        <p className="text-foreground">
          {result.beckhamDiff > 0
            ? `Au forfait de 24 % du régime Beckham, l'impôt serait inférieur d'environ ${eur.format(result.beckhamDiff)}.`
            : result.beckhamDiff < 0
              ? `Le barème progressif donnerait un montant inférieur d'environ ${eur.format(-result.beckhamDiff)} au forfait de 24 %.`
              : "Les deux approches donnent un montant équivalent."}
        </p>
        <p className="mt-2">
          Conditions d'éligibilité au régime Beckham : il s'adresse
          principalement aux travailleurs déplacés (salariés ou dirigeants)
          dont les revenus du travail relèvent du régime, dans la limite de
          600 000 € (47 % au-delà). Il ne couvre en principe pas les
          indépendants exerçant une activité de source espagnole. Vérifiez
          votre éligibilité lors du diagnostic.
        </p>
      </div>
      <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
        Échelle nationale de référence {BAREME_ANNEE} : les communautés
        autonomes appliquent une échelle complémentaire propre — le taux
        effectif réel varie selon la province. Estimation pédagogique, hors
        déductions personnelles et cotisations sociales.
      </p>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-border bg-background p-4">
      <p className="text-xs uppercase tracking-wide text-muted-foreground">
        {label}
      </p>
      <p className="mt-1 text-xl font-bold text-foreground">{value}</p>
    </div>
  );
}

export default IrpfSimulator;