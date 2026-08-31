/**
 * Transmission des leads vers l'agence (simulateur d'éligibilité,
 * guide PDF, formulaire de contact).
 *
 * TODO(client): brancher l'envoi réel avant la mise en production —
 * service d'e-mail transactionnel ou backend, avec honeypot et
 * limitation de débit côté formulaire. Les coordonnées du destinataire
 * figurent dans src/lib/constants.ts (CONTACT_EMAIL).
 */
export type LeadSource =
  | "Simulateur d'éligibilité"
  | "Guide des impôts (PDF)"
  | "Formulaire de contact";

/**
 * Enregistre et transmet un lead.
 * En attendant le branchement backend, les réponses sont journalisées
 * côté client (consultables en console) — aucun faux accusé d'envoi
 * n'est affiché à l'utilisateur.
 */
export function sendLead(
  source: LeadSource,
  payload: Record<string, unknown>,
): void {
  console.info(`[Lead — ${source}]`, payload);
}