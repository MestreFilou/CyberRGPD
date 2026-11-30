"use client";

import { useState } from "react";
import { ChevronLeft } from "lucide-react";
import { steps as questionSteps } from "@/lib/compliance/qualification-questions";
import type { QuizAnswers } from "@/lib/compliance/derive";
import { RadioCard } from "./radio-card";
import { CheckCard } from "./check-card";
import { Button } from "@/components/ui/button";

/**
 * Machine à états du wizard : une pile d'index visités (stepHistory) pour le
 * bouton retour et la barre de progression, pas de persistance entre
 * rechargements (seul le résultat final est durable — voir
 * lib/compliance/storage.ts). Court-circuite vers la fin dès que
 * role === "non-concerne" (le RGPD n'a pas d'arbre de qualification à
 * poursuivre au-delà de ce cas, contrairement à NIS2).
 */
export function QuestionnaireWizard({
  onFinish,
}: {
  onFinish: (answers: QuizAnswers) => void;
}) {
  const [answers, setAnswers] = useState<QuizAnswers>({});
  const [stepHistory, setStepHistory] = useState<number[]>([0]);

  const currentIndex = stepHistory[stepHistory.length - 1]!;
  const step = questionSteps[currentIndex]!;

  function goBack() {
    setStepHistory((h) => (h.length > 1 ? h.slice(0, -1) : h));
  }

  function advance(next: QuizAnswers) {
    setAnswers(next);
    if (step.id === "role" && next.role === "non-concerne") {
      onFinish(next);
      return;
    }
    const nextIndex = currentIndex + 1;
    if (nextIndex >= questionSteps.length) onFinish(next);
    else setStepHistory((h) => [...h, nextIndex]);
  }

  const progress = Math.round((currentIndex / questionSteps.length) * 100);

  return (
    <div className="grid gap-6">
      <div className="h-1.5 w-full rounded-full bg-muted" role="progressbar" aria-valuenow={progress}>
        <div
          className="h-full rounded-full bg-primary transition-all"
          style={{ width: `${progress}%` }}
        />
      </div>

      {stepHistory.length > 1 && (
        <Button variant="ghost" size="sm" className="w-fit" onClick={goBack}>
          <ChevronLeft className="size-4" /> Retour
        </Button>
      )}

      {step.type === "radio" ? (
        <RadioCard
          step={step}
          onSelect={(value) => advance({ ...answers, [step.id]: value })}
        />
      ) : (
        <CheckCard
          step={step}
          onContinue={(values) => advance({ ...answers, [step.id]: values })}
        />
      )}
    </div>
  );
}
