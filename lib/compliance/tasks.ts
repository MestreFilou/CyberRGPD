import type { QualificationResult } from "./types";

export type ComplianceTask = {
  id: string;
  phaseId: string;
  phaseTitle: string;
  label: string;
  info?: string;
  /**
   * Quand renseigné, l'état de cette tâche est dérivé de la réponse au test
   * de maturité correspondant (lib/compliance/questions.ts) plutôt que coché
   * manuellement — voir lib/compliance/derive.ts.
   */
  questionId?: string;
  /** Si absent, la tâche s'applique à tout profil "concerné". */
  appliesTo?: (profile: QualificationResult) => boolean;
};

type PhaseSeed = {
  phaseId: string;
  phaseTitle: string;
  items: Omit<ComplianceTask, "id" | "phaseId" | "phaseTitle">[];
};

const PHASES: PhaseSeed[] = [
  {
    phaseId: "cartographier",
    phaseTitle: "Phase 1 — Cartographier",
    items: [
      {
        label: "Recenser tous les traitements de données personnelles de l'organisation",
        questionId: "cartographie-bases-legales",
      },
      {
        label: "Identifier la base légale (art. 6) de chaque traitement recensé",
        info: "Consentement, contrat, obligation légale, intérêt vital, mission d'intérêt public, ou intérêt légitime.",
        questionId: "cartographie-bases-legales",
      },
    ],
  },
  {
    phaseId: "documenter",
    phaseTitle: "Phase 2 — Documenter",
    items: [
      {
        label: "Tenir et maintenir à jour le registre des traitements (art. 30)",
        questionId: "documentation-registre",
      },
      {
        label: "Rédiger les mentions d'information / politique de confidentialité (art. 12-14)",
        questionId: "documentation-registre",
      },
    ],
  },
  {
    phaseId: "droits",
    phaseTitle: "Phase 3 — Droits des personnes",
    items: [
      {
        label: "Mettre en place une procédure de traitement des demandes de droits",
        info: "Délai d'1 mois, extensible à 3 mois pour les demandes complexes.",
        questionId: "droits-procedure",
      },
    ],
  },
  {
    phaseId: "securite",
    phaseTitle: "Phase 4 — Sécurité",
    items: [
      {
        label: "Mettre en œuvre des mesures de sécurité techniques et organisationnelles (art. 32)",
        questionId: "securite-mesures",
      },
      {
        label: "Définir une procédure interne de gestion des violations de données",
        info: "Notification à la CNIL sous 72h en cas de risque — voir notifications.cnil.fr.",
        questionId: "securite-violation",
      },
    ],
  },
  {
    phaseId: "gouvernance",
    phaseTitle: "Phase 5 — Gouvernance",
    items: [
      {
        label: "Sécuriser un contrat art. 28 (sous-traitant) ou un accord art. 26 (responsables conjoints)",
        questionId: "gouvernance-contrats",
      },
      {
        label: "Désigner un DPO et notifier sa désignation à la CNIL",
        questionId: "gouvernance-dpo",
        appliesTo: (p) => p.dpoObligatoire,
      },
      {
        label: "Réaliser une analyse d'impact (AIPD) pour les traitements à risque élevé",
        questionId: "gouvernance-aipd",
        appliesTo: (p) => p.aipdRequise,
      },
    ],
  },
  {
    phaseId: "international",
    phaseTitle: "Phase 6 — International",
    items: [
      {
        label: "Encadrer les transferts hors UE (clauses contractuelles types, décision d'adéquation, ou BCR)",
        questionId: "international-transferts",
        appliesTo: (p) => p.transfertsHorsUE,
      },
    ],
  },
];

export const COMPLIANCE_TASKS: ComplianceTask[] = PHASES.flatMap((phase) =>
  phase.items.map((item, index) => ({
    id: `${phase.phaseId}-${index}`,
    phaseId: phase.phaseId,
    phaseTitle: phase.phaseTitle,
    ...item,
  })),
);

/** Phases + leurs tâches applicables à ce profil (les phases sans tâche applicable sont omises). */
export function tasksByPhase(profile: QualificationResult) {
  const phases = new Map<string, { phaseId: string; phaseTitle: string; tasks: ComplianceTask[] }>();
  for (const task of COMPLIANCE_TASKS) {
    if (task.appliesTo && !task.appliesTo(profile)) continue;
    if (!phases.has(task.phaseId)) {
      phases.set(task.phaseId, { phaseId: task.phaseId, phaseTitle: task.phaseTitle, tasks: [] });
    }
    phases.get(task.phaseId)!.tasks.push(task);
  }
  return [...phases.values()];
}
