"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { completeOnboarding } from "@/lib/auth/actions";
import { bridgeGuestProgressToAccount } from "@/lib/compliance/bridge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { PasswordStrength } from "@/components/auth/password-strength";
import {
  OnboardingFields,
  type OnboardingAnswers,
} from "@/components/auth/onboarding-fields";
import { isPasswordStrong } from "@/lib/auth/password-policy";
import type { Locale } from "@/lib/i18n";

export function SignupClient({
  locale,
  authEnabled,
}: {
  locale: Locale;
  authEnabled: boolean;
}) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [answers, setAnswers] = useState<OnboardingAnswers>({
    roleFonction: "",
    rgpdFamiliarite: "",
    objectifSite: "",
  });
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  if (!authEnabled) {
    return (
      <main className="container mx-auto flex max-w-md flex-col gap-4 px-4 py-16">
        <h1 className="text-2xl font-semibold">Inscription indisponible</h1>
        <p className="text-muted-foreground">
          L&apos;authentification n&apos;est pas encore configurée sur ce
          déploiement (base de données et secret manquants).
        </p>
      </main>
    );
  }

  const answersComplete =
    answers.roleFonction && answers.rgpdFamiliarite && answers.objectifSite;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!isPasswordStrong(password)) {
      setError("Le mot de passe ne respecte pas la politique de sécurité.");
      return;
    }
    if (!answersComplete) {
      setError("Merci de répondre aux 3 questions ci-dessous.");
      return;
    }

    setPending(true);
    const { error: signUpError } = await authClient.signUp.email({
      name,
      username,
      email,
      password,
    });

    if (signUpError) {
      setPending(false);
      setError(signUpError.message ?? "Impossible de créer le compte.");
      return;
    }

    await bridgeGuestProgressToAccount();

    await completeOnboarding(answers);
    setPending(false);
    router.push(`/${locale}`);
    router.refresh();
  }

  return (
    <main className="container mx-auto flex max-w-lg flex-col gap-6 px-4 py-16">
      <Card>
        <CardHeader>
          <CardTitle>Créer un compte</CardTitle>
          <CardDescription>
            Suivez votre progression de mise en conformité RGPD.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form className="grid gap-4" onSubmit={handleSubmit}>
            <div className="grid gap-2">
              <Label htmlFor="name">Nom</Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="username">Identifiant</Label>
              <Input
                id="username"
                autoComplete="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="password">Mot de passe</Label>
              <Input
                id="password"
                type="password"
                autoComplete="new-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <PasswordStrength password={password} />
            </div>

            <div className="mt-2 border-t pt-4">
              <OnboardingFields
                answers={answers}
                onChange={(id, value) =>
                  setAnswers((prev) => ({ ...prev, [id]: value }))
                }
              />
            </div>

            {error && (
              <p role="alert" className="text-sm text-destructive">
                {error}
              </p>
            )}
            <Button type="submit" disabled={pending}>
              {pending ? "Création…" : "Créer mon compte"}
            </Button>
          </form>
          <p className="mt-4 text-sm text-muted-foreground">
            Déjà inscrit·e ?{" "}
            <Link href={`/${locale}/login`} className="underline">
              Connectez-vous
            </Link>
          </p>
        </CardContent>
      </Card>
    </main>
  );
}
