"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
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
import type { Locale } from "@/lib/i18n";

export function LoginClient({
  locale,
  authEnabled,
}: {
  locale: Locale;
  authEnabled: boolean;
}) {
  const router = useRouter();
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  if (!authEnabled) {
    return (
      <main className="container mx-auto flex max-w-md flex-col gap-4 px-4 py-16">
        <h1 className="text-2xl font-semibold">Connexion indisponible</h1>
        <p className="text-muted-foreground">
          L&apos;authentification n&apos;est pas encore configurée sur ce
          déploiement (base de données et secret manquants).
        </p>
      </main>
    );
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setPending(true);

    const isEmail = identifier.includes("@");
    const { data, error: signInError } = isEmail
      ? await authClient.signIn.email({ email: identifier, password })
      : await authClient.signIn.username({ username: identifier, password });

    setPending(false);
    if (signInError) {
      setError(
        signInError.message ?? "Identifiant ou mot de passe incorrect.",
      );
      return;
    }

    await bridgeGuestProgressToAccount();

    const onboarded = Boolean(data?.user && "onboardingCompletedAt" in data.user
      ? (data.user as { onboardingCompletedAt?: string | null }).onboardingCompletedAt
      : null);
    router.push(onboarded ? `/${locale}` : `/${locale}/onboarding`);
    router.refresh();
  }

  return (
    <main className="container mx-auto flex max-w-md flex-col gap-6 px-4 py-16">
      <Card>
        <CardHeader>
          <CardTitle>Connexion</CardTitle>
          <CardDescription>
            Accédez à votre profil et à votre progression de conformité.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form className="grid gap-4" onSubmit={handleSubmit}>
            <div className="grid gap-2">
              <Label htmlFor="identifier">Email ou identifiant</Label>
              <Input
                id="identifier"
                autoComplete="username"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="password">Mot de passe</Label>
              <Input
                id="password"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            {error && (
              <p role="alert" className="text-sm text-destructive">
                {error}
              </p>
            )}
            <Button type="submit" disabled={pending}>
              {pending ? "Connexion…" : "Se connecter"}
            </Button>
          </form>
          <p className="mt-4 text-sm text-muted-foreground">
            Pas encore de compte ?{" "}
            <Link href={`/${locale}/signup`} className="underline">
              Inscrivez-vous
            </Link>
          </p>
        </CardContent>
      </Card>
    </main>
  );
}
