"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { QuestionnaireWizard } from "@/components/questionnaire/questionnaire-wizard";
import { deriveQualification, deriveAllTaskCompletion, type QuizAnswers } from "@/lib/compliance/derive";
import { loadComplianceState, saveComplianceState } from "@/lib/compliance/storage";
import { computeQuizScorePercent } from "@/lib/compliance/scoring";
import { saveComplianceProgress } from "@/lib/compliance/sync-actions";
import type { Role } from "@/lib/compliance/types";
import type { Locale } from "@/lib/i18n";

const KNOWN_ROLES: { role: Role; label: string }[] = [
  { role: "responsable-traitement", label: "Responsable de traitement" },
  { role: "sous-traitant", label: "Sous-traitant" },
  { role: "responsables-conjoints", label: "Responsables conjoints" },
  { role: "non-concerne", label: "Usage strictement personnel" },
];

export function QuestionnaireClient({ locale }: { locale: Locale }) {
  const router = useRouter();
  const { data: session } = authClient.useSession();
  const persistent = Boolean(session);

  async function handleFinish(answers: QuizAnswers) {
    const profile = deriveQualification(answers);
    const state = { ...loadComplianceState(persistent), profile };
    saveComplianceState(state, persistent);
    if (persistent) {
      await saveComplianceProgress({
        tasks: deriveAllTaskCompletion(state),
        scorePercent: computeQuizScorePercent(state),
        profile,
      });
    }
    router.push(`/${locale}/resultats/${profile.role}`);
  }

  return (
    <main className="container mx-auto max-w-xl px-4 py-16">
      <h1 className="mb-2 text-2xl font-semibold">Quel est votre rôle face au RGPD ?</h1>
      <p className="mb-8 text-muted-foreground">
        Le RGPD s&apos;applique dès qu&apos;une organisation traite des données personnelles — ce
        test ne vérifie donc pas si vous êtes concerné, mais détermine votre rôle exact
        (responsable de traitement, sous-traitant, responsables conjoints) et les obligations
        précises qui en découlent.
        {!session && " Vos réponses ne sont enregistrées que dans votre navigateur tant que vous n'êtes pas connecté·e."}
      </p>
      <QuestionnaireWizard onFinish={handleFinish} />

      <div className="mt-12 border-t pt-8">
        <h2 className="text-lg font-semibold">Vous connaissez déjà votre rôle ?</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Accédez directement aux obligations générales de chaque rôle, sans repasser le test.
        </p>
        <div className="mt-4 grid gap-2">
          {KNOWN_ROLES.map(({ role, label }) => (
            <Link
              key={role}
              href={`/${locale}/resultats/${role}`}
              className="group flex items-center justify-between rounded-md border px-4 py-3 text-sm hover:bg-accent transition-colors"
            >
              {label}
              <ArrowRight
                className="h-4 w-4 text-muted-foreground group-hover:translate-x-0.5 transition-transform"
                aria-hidden="true"
              />
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
