/**
 * Contenu des pages de résultat (`/resultats/[role]`). Rédigé à partir de
 * instructions/RECHERCHE-JURIDIQUE-RGPD.md (sources CNIL citées) — ne pas
 * modifier les seuils/obligations sans re-sourcer.
 *
 * Architecture : 4 pages statiques par rôle, chacune composant les sections
 * ci-dessous selon les drapeaux du profil (DPO/AIPD/registre/transferts) —
 * décision prise pour éviter une page par combinaison de drapeaux (risque de
 * contenu dupliqué / dizaines de pages à maintenir juridiquement).
 */

import type { Role } from "./types";

export type Section = { heading: string; paragraphs: string[] };

export type RoleContent = {
  role: Role;
  title: string;
  headline: string;
  intro: string[];
  obligations: Section[];
};

export const roleContent: Record<Role, RoleContent> = {
  "responsable-traitement": {
    role: "responsable-traitement",
    title: "Vous êtes responsable de traitement",
    headline:
      "C'est vous qui décidez pourquoi et comment les données sont utilisées : la majorité des obligations du RGPD reposent directement sur vous.",
    intro: [
      "Le responsable de traitement est la personne physique ou morale qui détermine à la fois les objectifs (« pourquoi ») et les moyens (« comment ») d'un traitement de données personnelles. Vous pouvez être responsable de traitement même sans jamais manipuler directement les données — ce qui compte, ce sont les décisions clés : nature des données collectées, durée de conservation, destinataires.",
      "Cette qualification n'est pas un choix contractuel : elle découle des faits. Si c'est vous qui décidez de ces éléments essentiels, vous êtes responsable de traitement, quels que soient les termes d'un contrat qui dirait le contraire.",
    ],
    obligations: [
      {
        heading: "Vos obligations de base",
        paragraphs: [
          "Tenir un registre des traitements (sauf exemption partielle — voir plus bas), documenter la base légale de chaque traitement (consentement, contrat, obligation légale, intérêt vital, mission d'intérêt public, ou intérêt légitime), informer les personnes concernées de manière claire, et répondre à leurs demandes d'exercice de droits.",
          "Vous devez également encadrer par un contrat écrit (art. 28) toute relation avec un sous-traitant, et mettre en œuvre des mesures de sécurité proportionnées au risque (art. 32).",
        ],
      },
    ],
  },
  "sous-traitant": {
    role: "sous-traitant",
    title: "Vous êtes sous-traitant",
    headline:
      "Vous traitez des données pour le compte d'un client, sur ses instructions — et depuis le RGPD, vous avez des obligations directes, pas seulement contractuelles.",
    intro: [
      "Le sous-traitant, au sens du RGPD, est l'organisme qui traite des données personnelles pour le compte d'un autre organisme (le responsable de traitement), dans le cadre d'une prestation ou d'un service. Vous pouvez choisir vos moyens techniques tant qu'ils respectent les objectifs fixés par votre client, mais vous n'exercez pas d'influence propre sur les finalités du traitement.",
      "C'est le point le plus souvent sous-estimé : avant le RGPD, les sous-traitants n'avaient d'obligations que contractuelles envers leur client. Depuis 2018, vous avez des obligations directes vis-à-vis de la loi elle-même, indépendamment de ce que dit votre contrat.",
    ],
    obligations: [
      {
        heading: "Vos obligations directes (indépendantes du contrat)",
        paragraphs: [
          "Sécurité des données que vous traitez, notification de toute violation à votre client (le responsable de traitement) sans délai indu, tenue d'un registre de vos catégories de traitements par client, et interdiction de recourir à une sous-traitance ultérieure sans autorisation écrite préalable.",
        ],
      },
      {
        heading: "Le contrat art. 28",
        paragraphs: [
          "La relation avec chaque client doit être encadrée par un contrat écrit précis (objet, durée, nature et finalité du traitement, type de données, catégories de personnes, obligations et droits du responsable), qui peut s'appuyer sur les clauses contractuelles types publiées par la CNIL.",
        ],
      },
    ],
  },
  "responsables-conjoints": {
    role: "responsables-conjoints",
    title: "Vous êtes responsables conjoints du traitement",
    headline:
      "Vous et un autre organisme déterminez ensemble les finalités et les moyens d'un traitement — vous restez collectivement responsables même en répartissant les rôles.",
    intro: [
      "Deux organismes ou plus sont responsables conjoints lorsqu'ils déterminent ensemble les finalités et moyens d'un traitement. Le critère retenu par la CNIL : le traitement n'aurait pas lieu sans la participation active de chacun — les traitements des deux parties sont indissociables l'un de l'autre.",
      "Ce n'est pas parce que vous répartissez les tâches par contrat que vous cessez d'être responsables l'un et l'autre : la coresponsabilité ne s'efface pas devant un accord de répartition.",
    ],
    obligations: [
      {
        heading: "Vos obligations spécifiques",
        paragraphs: [
          "Définir par écrit, entre vous, la répartition des obligations RGPD, et notamment qui répond aux demandes d'exercice de droits des personnes concernées. Cet accord doit être mis à disposition des personnes concernées dans ses grandes lignes.",
          "Au-delà de cette répartition, vous restez chacun responsable de l'ensemble des obligations classiques d'un responsable de traitement (registre, information, sécurité...).",
        ],
      },
    ],
  },
  "non-concerne": {
    role: "non-concerne",
    title: "Vous n'êtes pas concerné(e) à ce stade",
    headline:
      "Un usage strictement personnel ou domestique échappe au RGPD (art. 2§2) — mais ce cas est rare dès qu'une activité professionnelle ou associative entre en jeu.",
    intro: [
      "Le RGPD s'applique dès qu'un traitement de données personnelles a lieu dans un cadre professionnel, associatif, ou commercial — même minime (un client, un salarié, un formulaire de contact suffisent). Le seul vrai cas hors champ est l'usage strictement personnel ou domestique (art. 2§2) : par exemple la gestion d'un carnet d'adresses personnel, sans lien avec une activité professionnelle.",
      "Ce résultat ne signifie donc pas « vous ne serez jamais concerné » — il signifie que, sur la base de vos réponses, aucune activité professionnelle ou associative de traitement de données n'a été identifiée.",
    ],
    obligations: [],
  },
};

export const dpoSection = {
  obligatoire: {
    heading: "DPO obligatoire",
    paragraphs: [
      "D'après vos réponses, la désignation d'un délégué à la protection des données (DPO) est obligatoire (art. 37) : vous êtes une autorité/organisme public, votre activité de base implique un suivi régulier et systématique des personnes à grande échelle, et/ou vous traitez à grande échelle des données sensibles ou pénales.",
      "Le DPO doit être indépendant, sans conflit d'intérêts, et sa désignation doit être notifiée à la CNIL pour être effective.",
    ],
  } satisfies Section,
  nonObligatoire: {
    heading: "DPO non obligatoire",
    paragraphs: [
      "Sur la base de vos réponses, aucun des trois critères de désignation obligatoire d'un DPO (art. 37) n'est rempli. Vous pouvez malgré tout en désigner un volontairement — la CNIL encourage cette pratique dès qu'un organisme traite un volume significatif de données.",
    ],
  } satisfies Section,
};

export const aipdSection = {
  requise: {
    heading: "Analyse d'impact (AIPD) requise",
    paragraphs: [
      "Vos traitements remplissent au moins deux des neuf critères de la grille du CEPD (évaluation/notation, décision automatisée à effet juridique, surveillance systématique, données sensibles, grande échelle, croisement de données, personnes vulnérables, usage innovant, exclusion d'un droit/contrat) — une AIPD est donc requise avant la mise en œuvre du traitement concerné (art. 35).",
    ],
  } satisfies Section,
  nonRequise: {
    heading: "Analyse d'impact non requise à ce stade",
    paragraphs: [
      "Sur la base de vos réponses, vos traitements ne semblent pas remplir suffisamment de critères de risque élevé pour nécessiter une AIPD systématique. En cas de doute sur un traitement particulier, la recommandation du CEPD est d'en réaliser une malgré tout.",
    ],
  } satisfies Section,
};

export const registreSection = {
  allege: {
    heading: "Registre : exemption partielle possible",
    paragraphs: [
      "Avec moins de 250 salariés et sans DPO obligatoire ni AIPD requise, vous pourriez bénéficier de l'exemption de l'art. 30§5 — mais elle est très restrictive : elle ne couvre que les traitements occasionnels, sans risque pour les droits et libertés, et sans données sensibles ou pénales. En pratique, la CNIL recommande à toutes les structures de tenir un registre complet.",
    ],
  } satisfies Section,
  complet: {
    heading: "Registre des traitements obligatoire",
    paragraphs: [
      "Vous devez tenir un registre des traitements complet (art. 30) : finalités, catégories de personnes et de données, destinataires, transferts, durées de conservation, mesures de sécurité — pour chaque traitement recensé.",
    ],
  } satisfies Section,
};

export const transfertsSection = {
  concerne: {
    heading: "Transferts hors UE à encadrer",
    paragraphs: [
      "Un transfert hors UE doit s'appuyer sur un outil juridique : une décision d'adéquation (si le pays destinataire en bénéficie), à défaut des garanties appropriées (clauses contractuelles types, règles d'entreprise contraignantes...), ou en dernier recours une dérogation limitée de l'art. 49.",
      "Vérifiez la liste à jour des pays sous décision d'adéquation avant de choisir votre outil — elle évolue régulièrement.",
    ],
  } satisfies Section,
};

// Toujours affiché, quel que soit le résultat — les vrais déclencheurs RGPD
// qui changent une qualification dans le temps (pas d'équivalent "hors champ
// permanent" contrairement à NIS2).
export const vigilanceItems: string[] = [
  "Devenir sous-traitant d'un client (vous héritez alors d'obligations directes propres au sous-traitant).",
  "Recruter votre premier salarié, ou dépasser 250 salariés (perte de l'exemption partielle de registre).",
  "Commencer une activité de profilage ou de ciblage publicitaire à grande échelle.",
  "Recourir à un nouveau sous-traitant, notamment hors UE.",
  "Transférer des données hors UE pour la première fois.",
  "Viser des personnes situées dans l'UE depuis l'étranger (art. 3, extraterritorialité).",
];
