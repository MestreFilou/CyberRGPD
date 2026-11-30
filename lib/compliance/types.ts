/**
 * Résultat du test de qualification RGPD ("Suis-je concerné ?").
 *
 * Contrairement à NIS2, le RGPD n'a pas de statut "hors champ" par défaut :
 * le résultat est un objet à plusieurs drapeaux indépendants plutôt qu'un
 * slug catégoriel unique. Voir instructions/PORTING-GUIDE-RGPD.md §0 et §4.
 */

export type Role =
  | "responsable-traitement"
  | "sous-traitant"
  | "responsables-conjoints"
  | "non-concerne"; // art. 2§2 : usage strictement personnel ou domestique

export type DpoMotif =
  | "autorite-organisme-public"
  | "suivi-regulier-grande-echelle"
  | "traitement-grande-echelle-donnees-sensibles";

// Les 9 critères de la grille CEPD (ex-G29, WP248) : un traitement qui en
// remplit au moins 2 est présumé à risque élevé (AIPD requise). Voir
// instructions/RECHERCHE-JURIDIQUE-RGPD.md §3.
export type AipdMotif =
  | "evaluation-notation"
  | "decision-automatisee-effet-juridique"
  | "surveillance-systematique"
  | "donnees-sensibles"
  | "grande-echelle"
  | "croisement-donnees"
  | "personnes-vulnerables"
  | "usage-innovant"
  | "exclusion-droit-contrat";

export type QualificationResult = {
  role: Role;
  dpoObligatoire: boolean;
  dpoMotifs: DpoMotif[];
  aipdRequise: boolean;
  aipdMotifs: AipdMotif[];
  registreAllege: boolean; // <250 salariés, art. 30§5, sous conditions
  transfertsHorsUE: boolean;
};

export type AnswerValue = "yes" | "partial" | "no";

/**
 * Per-task derived state, computed from the maturity-quiz answer when the
 * task is linked via `questionId`, or from the manual toggle otherwise.
 */
export type TaskState = "compliant" | "non_compliant" | "unspecified";

/**
 * Single shape persisted to localStorage/sessionStorage and mirrored to the
 * `user.taches_cochees`/`user.profil_rgpd` DB columns for logged-in users —
 * keep it a plain, JSON-serializable object, no class instances/functions.
 *
 * `quiz` holds the *maturity self-assessment* (yes/partiellement/non — "how
 * well are you doing on the obligations that apply to you"), not the
 * qualification test's own answers: the qualification wizard
 * (components/questionnaire/questionnaire-wizard.tsx) keeps its own local
 * state and only the final `profile` gets bridged in here (see
 * components/compliance/persist-rgpd-profile.tsx).
 */
export type ComplianceState = {
  version: 1;
  profile: QualificationResult | null;
  quiz: {
    answers: Record<string, AnswerValue>;
    completedAt: string | null;
  };
  tasks: Record<string, boolean>;
};

export const EMPTY_COMPLIANCE_STATE: ComplianceState = {
  version: 1,
  profile: null,
  quiz: { answers: {}, completedAt: null },
  tasks: {},
};
