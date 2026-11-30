export type OnboardingOption = { value: string; label: string };

export type OnboardingQuestion = {
  id: "roleFonction" | "rgpdFamiliarite" | "objectifSite";
  label: string;
  options: OnboardingOption[];
};

// Les 3 questions posées à l'inscription (ou dans /onboarding pour un compte
// existant non complété). Purement déclaratif : sert à personnaliser le ton
// du site et le contenu mis en avant, jamais à déterminer la qualification
// RGPD elle-même (ça, c'est le rôle du questionnaire "Suis-je concerné ?").
export const onboardingQuestions: OnboardingQuestion[] = [
  {
    id: "roleFonction",
    label: "Quelle est votre fonction ?",
    options: [
      { value: "dpo", label: "DPO / futur DPO" },
      { value: "juriste", label: "Juriste / conformité" },
      { value: "dirigeant", label: "Dirigeant·e / manager" },
      { value: "it", label: "IT / technique" },
      { value: "autre", label: "Autre" },
    ],
  },
  {
    id: "rgpdFamiliarite",
    label: "À quel point êtes-vous familier·ère avec le RGPD ?",
    options: [
      { value: "debutant", label: "Débutant·e — je découvre le sujet" },
      { value: "intermediaire", label: "Intermédiaire — je connais les bases" },
      { value: "expert", label: "Expert·e — je le pratique au quotidien" },
    ],
  },
  {
    id: "objectifSite",
    label: "Qu'attendez-vous de ce site ?",
    options: [
      { value: "conformite", label: "Mettre mon organisation en conformité" },
      { value: "audit", label: "Auditer une conformité existante" },
      { value: "veille", label: "Faire de la veille réglementaire" },
      { value: "formation", label: "Me former / comprendre les bases" },
    ],
  },
];
