"use client";

import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { onboardingQuestions } from "@/lib/auth/onboarding-questions";

export type OnboardingAnswers = {
  roleFonction: string;
  rgpdFamiliarite: string;
  objectifSite: string;
};

export function OnboardingFields({
  answers,
  onChange,
}: {
  answers: OnboardingAnswers;
  onChange: (id: keyof OnboardingAnswers, value: string) => void;
}) {
  return (
    <div className="grid gap-6">
      {onboardingQuestions.map((question) => (
        <div key={question.id} className="grid gap-2">
          <Label htmlFor={question.id}>{question.label}</Label>
          <RadioGroup
            id={question.id}
            value={answers[question.id]}
            onValueChange={(value) => onChange(question.id, String(value))}
          >
            {question.options.map((option) => (
              <label
                key={option.value}
                className="flex items-center gap-2 text-sm"
              >
                <RadioGroupItem value={option.value} />
                {option.label}
              </label>
            ))}
          </RadioGroup>
        </div>
      ))}
    </div>
  );
}
