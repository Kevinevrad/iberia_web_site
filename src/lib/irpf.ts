/* ============================================
   Simulateur IRPF — Prompt 3
   Échelle nationale de référence, estimation pédagogique.
   ⚠️ Les communautés autonomes fixent leur propre échelle
   complémentaire : le taux effectif réel varie selon la province.
   TODO(client): faire valider barème et montants par un professionnel
   avant publication (tableau post-génération du document).
   ============================================ */

/** Année de référence de l'échelle affichée. */
export const BAREME_ANNEE = "2025";

/** Tranche de l'échelle nationale (limite haute, taux marginal). */
export interface TaxBracket {
  upTo: number | null; // null = dernière tranche, sans plafond
  rate: number;
}

/** Échelle nationale de référence 2025 (document de génération). */
export const TAX_BRACKETS: TaxBracket[] = [
  { upTo: 12450, rate: 0.19 },
  { upTo: 20200, rate: 0.24 },
  { upTo: 35200, rate: 0.3 },
  { upTo: 60000, rate: 0.37 },
  { upTo: 300000, rate: 0.45 },
  { upTo: null, rate: 0.47 },
];

/** Régime spécial des travailleurs déplacés (loi Beckham). */
export const BECKHAM = {
  rate: 0.24,
  cap: 600000,
  overRate: 0.47,
} as const;

/** Détail d'une tranche pour le revenu saisi. */
export interface BracketDetail {
  from: number;
  to: number | null;
  rate: number;
  base: number;
  tax: number;
}

export interface IrpfEstimation {
  revenu: number;
  brackets: BracketDetail[];
  /** Impôt total estimé (échelle progressive). */
  total: number;
  /** Taux moyen effectif = impôt total / revenu. */
  effectiveRate: number;
  /** Impôt au forfait Beckham (24 % jusqu'au plafond, 47 % au-delà). */
  beckhamTax: number;
  /** Écart barème − Beckham (positif : Beckham moins cher). */
  beckhamDiff: number;
}

/** Calcul progressif tranche par tranche + comparaison Beckham. */
export function computeIrpf(revenu: number): IrpfEstimation {
  const safeRevenu = Math.max(0, revenu);
  const brackets: BracketDetail[] = [];
  let previous = 0;
  let total = 0;

  for (const bracket of TAX_BRACKETS) {
    const limit = bracket.upTo ?? Number.POSITIVE_INFINITY;
    const base = Math.max(0, Math.min(safeRevenu, limit) - previous);
    const tax = base * bracket.rate;
    total += tax;
    brackets.push({
      from: previous,
      to: bracket.upTo,
      rate: bracket.rate,
      base,
      tax,
    });
    if (bracket.upTo !== null) {
      previous = bracket.upTo;
    }
  }

  const beckhamTax =
    Math.min(safeRevenu, BECKHAM.cap) * BECKHAM.rate +
    Math.max(0, safeRevenu - BECKHAM.cap) * BECKHAM.overRate;

  return {
    revenu: safeRevenu,
    brackets,
    total,
    effectiveRate: safeRevenu > 0 ? total / safeRevenu : 0,
    beckhamTax,
    beckhamDiff: total - beckhamTax,
  };
}