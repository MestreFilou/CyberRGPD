import type {
  AipdMotif,
  AnswerValue,
  ComplianceState,
  DpoMotif,
  QualificationResult,
  Role,
  TaskState,
} from "./types";
import { COMPLIANCE_TASKS } from "./tasks";

export type QuizAnswers = {
  role?: string;
  "organisme-public"?: string;
  "suivi-grande-echelle"?: string;
  "donnees-sensibles"?: string;
  "criteres-aipd"?: string[];
  effectif?: string;
  transferts?: string;
};

const NON_CONCERNE_RESULT: QualificationResult = {
  role: "non-concerne",
  dpoObligatoire: false,
  dpoMotifs: [],
  aipdRequise: false,
  aipdMotifs: [],
  registreAllege: true,
  transfertsHorsUE: false,
};

/**
 * Traduit les réponses du test de qualification en résultat (rôle, DPO,
 * AIPD, registre, transferts). Voir instructions/RECHERCHE-JURIDIQUE-RGPD.md
 * pour la justification de chaque règle (art. 37 pour le DPO, grille
 * CEPD/art. 35 pour l'AIPD, art. 30§5 pour le registre allégé).
 */
export function deriveQualification(answers: QuizAnswers): QualificationResult {
  if (answers.role === "non-concerne") return NON_CONCERNE_RESULT;

  const dpoMotifs: DpoMotif[] = [];
  if (answers["organisme-public"] === "oui") {
    dpoMotifs.push("autorite-organisme-public");
  }
  if (answers["suivi-grande-echelle"] === "oui") {
    dpoMotifs.push("suivi-regulier-grande-echelle");
  }
  if (answers["donnees-sensibles"] === "oui") {
    dpoMotifs.push("traitement-grande-echelle-donnees-sensibles");
  }

  // Grille CEPD (9 critères) : les réponses "suivi à grande échelle" et
  // "données sensibles" comptent aussi comme critères de la grille AIPD, en
  // plus des cases cochées à l'étape dédiée.
  const aipdMotifs: AipdMotif[] = [];
  if (answers["suivi-grande-echelle"] === "oui") aipdMotifs.push("surveillance-systematique");
  if (answers["donnees-sensibles"] === "oui") aipdMotifs.push("donnees-sensibles", "grande-echelle");
  for (const value of answers["criteres-aipd"] ?? []) {
    if (value === "aucun") continue;
    aipdMotifs.push(value as AipdMotif);
  }
  const uniqueAipdMotifs = Array.from(new Set(aipdMotifs));
  const aipdRequise = uniqueAipdMotifs.length >= 2;

  // Simplification assumée : l'exemption réelle de l'art. 30§5 exige aussi un
  // traitement "occasionnel" (non vérifié par le quiz) — on la restreint donc
  // aux organisations qui n'ont par ailleurs déclenché ni DPO ni AIPD, comme
  // proxy prudent plutôt que d'accorder l'exemption trop largement.
  const registreAllege =
    answers.effectif === "moins-250" && dpoMotifs.length === 0 && !aipdRequise;

  return {
    role: (answers.role as Role) ?? "responsable-traitement",
    dpoObligatoire: dpoMotifs.length > 0,
    dpoMotifs,
    aipdRequise,
    aipdMotifs: uniqueAipdMotifs,
    registreAllege,
    transfertsHorsUE: answers.transferts === "oui",
  };
}

/**
 * Une tâche liée à une question du test de maturité (`questionId` renseigné)
 * est en lecture seule — son état reflète toujours la réponse correspondante.
 * Les tâches non liées retombent sur la case à cocher manuelle.
 */
export function deriveTaskState(
  taskId: string,
  answers: Record<string, AnswerValue>,
  manual: Record<string, boolean>,
): TaskState {
  const task = COMPLIANCE_TASKS.find((t) => t.id === taskId);
  if (task?.questionId) {
    const answer = answers[task.questionId];
    if (answer === "yes") return "compliant";
    if (answer === "no") return "non_compliant";
    return "unspecified"; // "partial" ou pas encore répondu
  }
  return manual[taskId] ? "compliant" : "unspecified";
}

/**
 * Photo complète de la conformité de chaque tâche, combinant l'état dérivé
 * du quiz et les cases cochées manuellement — c'est ce qui est persisté dans
 * `tachesCochees`, pour que la base reflète exactement ce que montre la
 * checklist (pas seulement le sous-ensemble coché directement).
 */
export function deriveAllTaskCompletion(state: ComplianceState): Record<string, boolean> {
  const result: Record<string, boolean> = {};
  for (const task of COMPLIANCE_TASKS) {
    result[task.id] = deriveTaskState(task.id, state.quiz.answers, state.tasks) === "compliant";
  }
  return result;
}
