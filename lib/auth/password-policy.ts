export type PasswordRule = {
  id: string;
  label: string;
  test: (password: string) => boolean;
};

// Critères ANSSI (recommandations mots de passe) : 12 caractères minimum
// avec un mélange de classes de caractères plutôt qu'une simple longueur.
export const passwordRules: PasswordRule[] = [
  {
    id: "length",
    label: "Au moins 12 caractères",
    test: (password) => password.length >= 12,
  },
  {
    id: "uppercase",
    label: "Au moins une majuscule",
    test: (password) => /[A-Z]/.test(password),
  },
  {
    id: "lowercase",
    label: "Au moins une minuscule",
    test: (password) => /[a-z]/.test(password),
  },
  {
    id: "digit",
    label: "Au moins un chiffre",
    test: (password) => /\d/.test(password),
  },
  {
    id: "special",
    label: "Au moins un caractère spécial",
    test: (password) => /[^A-Za-z0-9]/.test(password),
  },
];

export function isPasswordStrong(password: string): boolean {
  return passwordRules.every((rule) => rule.test(password));
}
