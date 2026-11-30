"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ClipboardCheck } from "lucide-react";
import type { AnswerValue } from "@/lib/compliance/types";
import type { Locale } from "@/lib/i18n";
import { useCompliance } from "./compliance-context";

const ANSWER_BUTTONS: { value: AnswerValue; label: string; style: string }[] = [
  {
    value: "yes",
    label: "Oui",
    style:
      "border-emerald-300 dark:border-emerald-800 hover:bg-emerald-50 dark:hover:bg-emerald-950/30 hover:border-emerald-500",
  },
  {
    value: "partial",
    label: "Partiellement",
    style:
      "border-amber-300 dark:border-amber-800 hover:bg-amber-50 dark:hover:bg-amber-950/30 hover:border-amber-500",
  },
  {
    value: "no",
    label: "Non",
    style: "border-red-300 dark:border-red-800 hover:bg-red-50 dark:hover:bg-red-950/30 hover:border-red-500",
  },
];

/**
 * Contrairement à NIS2 (où un simple sélecteur de profil sert de
 * raccourci), le résultat RGPD est multi-dimensionnel (rôle + DPO + AIPD +
 * transferts) — on ne propose donc pas de raccourci qui inventerait ces
 * drapeaux, mais un renvoi direct vers le vrai test de qualification.
 */
export function MaturityQuiz({
  locale,
  onComplete,
}: {
  locale: Locale;
  onComplete: () => void;
}) {
  const { profile, questions, answers, answerQuestion, quizComplete } = useCompliance();
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (quizComplete) onComplete();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [quizComplete]);

  if (!profile) {
    return (
      <div className="rounded-2xl border bg-card p-6 md:p-8 text-center">
        <ClipboardCheck className="h-8 w-8 text-primary mx-auto mb-3" aria-hidden="true" />
        <h2 className="text-xl font-semibold">Déterminez d&apos;abord votre profil</h2>
        <p className="mt-2 text-sm text-muted-foreground max-w-md mx-auto">
          Le test de maturité s&apos;appuie sur votre rôle et vos obligations spécifiques
          (DPO, AIPD, transferts...). Commencez par « Quel est mon rôle ? ».
        </p>
        <Link
          href={`/${locale}/questionnaire`}
          className="mt-5 inline-flex items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
        >
          Faire le test « Quel est mon rôle ? »
        </Link>
      </div>
    );
  }

  if (profile.role === "non-concerne") {
    return (
      <div className="rounded-2xl border bg-card p-6 md:p-8 text-center text-sm text-muted-foreground">
        Votre résultat indique un usage strictement personnel ou domestique — aucune obligation RGPD à suivre pour l&apos;instant.
      </div>
    );
  }

  if (quizComplete) return null; // le parent (QuizEntryPoint) affiche QuizResults à la place

  const question = questions[step];
  if (!question) return null;
  const currentAnswer = answers[question.id];
  const internalProgress = Math.round((step / questions.length) * 100);

  function handleAnswer(value: AnswerValue) {
    answerQuestion(question!.id, value);
    if (step < questions.length - 1) setStep(step + 1);
  }

  return (
    <div>
      <div className="flex items-center justify-between text-xs text-muted-foreground mb-2">
        <span>
          Question {step + 1} / {questions.length}
        </span>
        <span>{internalProgress}%</span>
      </div>
      <div className="h-1.5 w-full rounded-full bg-muted overflow-hidden mb-8">
        <div
          className="h-full rounded-full bg-primary transition-[width] duration-300 ease-out"
          style={{ width: `${internalProgress}%` }}
        />
      </div>

      <h2 className="text-xl md:text-2xl font-semibold tracking-tight leading-snug">
        {question.text}
      </h2>
      {question.helpText && (
        <p className="mt-2 text-sm text-muted-foreground">{question.helpText}</p>
      )}

      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        {ANSWER_BUTTONS.map((btn) => (
          <button
            key={btn.value}
            onClick={() => handleAnswer(btn.value)}
            className={`rounded-xl border-2 p-4 text-sm font-medium transition-colors ${btn.style} ${
              currentAnswer === btn.value ? "ring-2 ring-primary" : ""
            }`}
          >
            {btn.label}
          </button>
        ))}
      </div>

      {step > 0 && (
        <button
          onClick={() => setStep(step - 1)}
          className="mt-6 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Précédent
        </button>
      )}
    </div>
  );
}
