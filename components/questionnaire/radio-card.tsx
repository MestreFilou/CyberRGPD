"use client";

import type { RadioStep } from "@/lib/compliance/qualification-questions";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";

export function RadioCard({
  step,
  onSelect,
}: {
  step: RadioStep;
  onSelect: (value: string) => void;
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{step.question}</CardTitle>
        {step.help && <CardDescription>{step.help}</CardDescription>}
      </CardHeader>
      <CardContent className="grid gap-2">
        {step.options.map((option) => (
          <button
            key={option.value}
            type="button"
            onClick={() => onSelect(option.value)}
            className="rounded-lg border border-input p-3 text-left text-sm transition-colors hover:border-primary hover:bg-muted focus-visible:border-ring focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            <div className="font-medium">{option.label}</div>
            {option.description && (
              <div className="text-muted-foreground">{option.description}</div>
            )}
          </button>
        ))}
      </CardContent>
    </Card>
  );
}
