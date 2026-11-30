import type { AnswerValue, QualificationResult } from "./types";

/**
 * Questions du test de maturité ("Se conformer") — distinct du test de
 * qualification ("Suis-je concerné ?", voir qualification-questions.ts).
 * Ici on ne détermine plus QUI vous êtes, mais QUEL EST VOTRE NIVEAU
 * d'avancement sur les obligations qui s'appliquent à vous.
 */
export type ComplianceQuestion = {
  id: string;
  text: string;
  helpText?: string;
};

// Toujours posées, dès qu'un profil "concerné" existe (peu importe le rôle).
const BASE_QUESTIONS: ComplianceQuestion[] = [
  {
    id: "cartographie-bases-legales",
    text: "Vous avez recensé tous vos traitements de données personnelles et identifié la base légale de chacun.",
  },
  {
    id: "documentation-registre",
    text: "Votre registre des traitements (ou son équivalent allégé) est tenu à jour et vos mentions d'information sont rédigées et accessibles.",
  },
  {
    id: "droits-procedure",
    text: "Vous disposez d'une procédure connue de vos équipes pour traiter les demandes de droits (accès, rectification, effacement...) dans le délai d'un mois.",
  },
  {
    id: "securite-mesures",
    text: "Des mesures de sécurité techniques et organisationnelles proportionnées sont en place (gestion des accès, chiffrement, sauvegardes).",
  },
  {
    id: "securite-violation",
    text: "Une procédure de gestion des violations de données est définie, avec un point de contact identifié pour notifier la CNIL sous 72h.",
  },
  {
    id: "gouvernance-contrats",
    text: "Vos relations avec vos sous-traitants (ou responsables conjoints) sont encadrées par un contrat ou accord écrit conforme (art. 28 ou 26).",
  },
];

const DPO_QUESTION: ComplianceQuestion = {
  id: "gouvernance-dpo",
  text: "Un DPO est désigné et sa désignation a été notifiée à la CNIL.",
};

const AIPD_QUESTION: ComplianceQuestion = {
  id: "gouvernance-aipd",
  text: "Les analyses d'impact (AIPD) nécessaires ont été réalisées pour vos traitements à risque élevé.",
};

const TRANSFERTS_QUESTION: ComplianceQuestion = {
  id: "international-transferts",
  text: "Vos transferts de données hors UE sont encadrés par un outil juridique valide (clauses contractuelles types, décision d'adéquation, ou BCR).",
};

/** Le jeu de questions dépend des drapeaux du profil — pas de question DPO pour qui n'en a pas besoin, etc. */
export function getQuestionsForProfile(
  profile: QualificationResult | null,
): ComplianceQuestion[] {
  if (!profile || profile.role === "non-concerne") return [];
  return [
    ...BASE_QUESTIONS,
    ...(profile.dpoObligatoire ? [DPO_QUESTION] : []),
    ...(profile.aipdRequise ? [AIPD_QUESTION] : []),
    ...(profile.transfertsHorsUE ? [TRANSFERTS_QUESTION] : []),
  ];
}

export const ANSWER_POINTS: Record<AnswerValue, number> = {
  yes: 1,
  partial: 0.5,
  no: 0,
};
