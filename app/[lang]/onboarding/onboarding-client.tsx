"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { completeOnboarding } from "@/lib/auth/actions";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import {
  OnboardingFields,
  type OnboardingAnswers,
} from "@/components/auth/onboarding-fields";
import type { Locale } from "@/lib/i18n";

export function OnboardingClient({ locale }: { locale: Locale }) {
  const router = useRouter();
  const [answers, setAnswers] = useState<OnboardingAnswers>({
    roleFonction: "",
    rgpdFamiliarite: "",
    objectifSite: "",
  });
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  const answersComplete =
    answers.roleFonction && answers.rgpdFamiliarite && answers.objectifSite;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (!answersComplete) {
      setError("Merci de répondre aux 3 questions ci-dessous.");
      return;
    }
    setPending(true);
    try {
      await completeOnboarding(answers);
      router.push(`/${locale}`);
      router.refresh();
    } catch {
      setPending(false);
      setError("Une erreur est survenue, réessayez.");
    }
  }

  return (
    <main className="container mx-auto flex max-w-lg flex-col gap-6 px-4 py-16">
      <Card>
        <CardHeader>
          <CardTitle>Encore une étape</CardTitle>
          <CardDescription>
            Ces 3 questions personnalisent votre expérience du site — elles ne
            déterminent pas votre qualification RGPD.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form className="grid gap-6" onSubmit={handleSubmit}>
            <OnboardingFields
              answers={answers}
              onChange={(id, value) =>
                setAnswers((prev) => ({ ...prev, [id]: value }))
              }
            />
            {error && (
              <p role="alert" className="text-sm text-destructive">
                {error}
              </p>
            )}
            <Button type="submit" disabled={pending}>
              {pending ? "Enregistrement…" : "Continuer"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </main>
  );
}
