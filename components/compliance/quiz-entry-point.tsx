"use client";

import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { useCompliance } from "./compliance-context";
import { QuizResults } from "./quiz-results";

/**
 * Affiché en haut de /se-conformer — un CTA vers le test, ou le résultat une
 * fois qu'il est fait. Le cas "pas encore de profil" est géré par
 * MaturityQuiz lui-même (sur /se-conformer/test), pas ici : le CTA reste
 * affiché dans tous les cas pour ne pas laisser la page vide.
 */
export function QuizEntryPoint({ locale }: { locale: Locale }) {
  const { quizComplete, hydrated } = useCompliance();

  // Évite un flash du CTA le temps que le storage se charge.
  if (!hydrated) return null;

  if (quizComplete) return <QuizResults />;

  return (
    <div className="rounded-2xl border bg-card p-6 md:p-8 text-center">
      <Sparkles className="h-8 w-8 text-primary mx-auto mb-3" aria-hidden="true" />
      <h2 className="text-xl font-semibold">Évaluez votre maturité RGPD</h2>
      <p className="mt-2 text-sm text-muted-foreground max-w-md mx-auto">
        Un test rapide de quelques minutes pour obtenir un score personnalisé et un plan
        d&apos;action adapté à votre profil.
      </p>
      <Link
        href={`/${locale}/se-conformer/test`}
        className="mt-5 inline-flex items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
      >
        Faire le test de maturité
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </Link>
    </div>
  );
}
