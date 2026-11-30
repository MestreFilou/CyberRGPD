/**
 * Arbre de questions du test "Suis-je concerné ?". Voir
 * instructions/RECHERCHE-JURIDIQUE-RGPD.md pour les sources CNIL derrière
 * chaque question, et lib/compliance/derive.ts pour comment les réponses
 * deviennent un QualificationResult.
 */

export type Option = { value: string; label: string; description?: string };

export type RadioStep = {
  type: "radio";
  id: string;
  question: string;
  help?: string;
  options: Option[];
};

export type CheckStep = {
  type: "check";
  id: string;
  question: string;
  help?: string;
  options: Option[];
  noneOption: Option;
};

export type Step = RadioStep | CheckStep;

export const YES_NO: Option[] = [
  { value: "oui", label: "Oui" },
  { value: "non", label: "Non" },
];

export const roleStep: RadioStep = {
  type: "radio",
  id: "role",
  question: "Pour les données que vous traitez, qui décide des finalités et des moyens du traitement ?",
  help: "La qualification ne dépend pas d'un choix contractuel mais des faits : qui décide de quoi, qui exécute quoi.",
  options: [
    {
      value: "responsable-traitement",
      label: "C'est moi qui décide",
      description: "Vous déterminez vous-même pourquoi et comment les données sont utilisées.",
    },
    {
      value: "sous-traitant",
      label: "J'exécute les instructions d'un client",
      description: "Vous traitez des données pour le compte d'un client, dans le cadre d'une prestation.",
    },
    {
      value: "responsables-conjoints",
      label: "Nous décidons ensemble avec un partenaire",
      description: "Un autre organisme et vous déterminez conjointement les finalités et les moyens.",
    },
    {
      value: "non-concerne",
      label: "Usage strictement personnel ou domestique",
      description: "Aucune activité professionnelle ou associative (ex. carnet d'adresses personnel).",
    },
  ],
};

export const organismePublicStep: RadioStep = {
  type: "radio",
  id: "organisme-public",
  question: "Êtes-vous une autorité publique ou un organisme chargé d'une mission de service public ?",
  options: YES_NO,
};

export const suiviGrandeEchelleStep: RadioStep = {
  type: "radio",
  id: "suivi-grande-echelle",
  question:
    "Votre activité de base implique-t-elle un suivi régulier et systématique des personnes à grande échelle ?",
  help: "Ex. profilage, scoring, géolocalisation, publicité comportementale à grande échelle.",
  options: YES_NO,
};

export const donneesSensiblesStep: RadioStep = {
  type: "radio",
  id: "donnees-sensibles",
  question:
    "Traitez-vous à grande échelle des données sensibles ou des données pénales ?",
  help: "Santé, origine raciale/ethnique, opinions politiques, religion, syndicat, biométrie, orientation sexuelle (art. 9) ou condamnations/infractions (art. 10).",
  options: YES_NO,
};

export const criteresAipdStep: CheckStep = {
  type: "check",
  id: "criteres-aipd",
  question: "Parmi les situations suivantes, lesquelles s'appliquent à vos traitements ?",
  help: "Grille CEPD : un traitement remplissant au moins 2 de ces critères (en comptant les réponses précédentes) est présumé à risque élevé.",
  options: [
    { value: "evaluation-notation", label: "Évaluation ou notation des personnes (scoring, profilage)" },
    {
      value: "decision-automatisee-effet-juridique",
      label: "Décision automatisée avec effet juridique ou similaire significatif",
    },
    { value: "croisement-donnees", label: "Croisement ou combinaison de données issues de plusieurs sources" },
    {
      value: "personnes-vulnerables",
      label: "Personnes vulnérables concernées (mineurs, patients, salariés, demandeurs d'asile...)",
    },
    { value: "usage-innovant", label: "Usage innovant ou nouvelle technologie (IA, biométrie...)" },
    {
      value: "exclusion-droit-contrat",
      label: "Le traitement peut exclure quelqu'un du bénéfice d'un droit ou d'un contrat",
    },
  ],
  noneOption: { value: "aucun", label: "Aucune de ces situations" },
};

export const effectifStep: RadioStep = {
  type: "radio",
  id: "effectif",
  question: "Quel est l'effectif de votre organisation ?",
  options: [
    { value: "moins-250", label: "Moins de 250 personnes" },
    { value: "250-plus", label: "250 personnes ou plus" },
  ],
};

export const transfertsStep: RadioStep = {
  type: "radio",
  id: "transferts",
  question:
    "Transférez-vous des données personnelles en dehors de l'Union européenne ?",
  help: "Hébergement à l'étranger, sous-traitant hors UE, siège ou filiale hors UE...",
  options: YES_NO,
};

// Ordre par défaut ; le wizard court-circuite vers le résultat "non-concerné"
// dès que role === "non-concerne" (voir components/questionnaire/QuestionnaireWizard.tsx).
export const steps: Step[] = [
  roleStep,
  organismePublicStep,
  suiviGrandeEchelleStep,
  donneesSensiblesStep,
  criteresAipdStep,
  effectifStep,
  transfertsStep,
];
