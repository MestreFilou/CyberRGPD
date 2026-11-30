"use client";

import { useState } from "react";
import type { CheckStep } from "@/lib/compliance/qualification-questions";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";

export function CheckCard({
  step,
  onContinue,
}: {
  step: CheckStep;
  onContinue: (values: string[]) => void;
}) {
  const [selected, setSelected] = useState<string[]>([]);

  function toggle(value: string) {
    if (value === step.noneOption.value) {
      setSelected((prev) => (prev.includes(value) ? [] : [value]));
      return;
    }
    setSelected((prev) => {
      const withoutNone = prev.filter((v) => v !== step.noneOption.value);
      return withoutNone.includes(value)
        ? withoutNone.filter((v) => v !== value)
        : [...withoutNone, value];
    });
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>{step.question}</CardTitle>
        {step.help && <CardDescription>{step.help}</CardDescription>}
      </CardHeader>
      <CardContent className="grid gap-4">
        <div className="grid gap-2">
          {[...step.options, step.noneOption].map((option) => (
            <label key={option.value} className="flex items-center gap-2 text-sm">
              <Checkbox
                checked={selected.includes(option.value)}
                onCheckedChange={() => toggle(option.value)}
              />
              {option.label}
            </label>
          ))}
        </div>
        <Button
          disabled={selected.length === 0}
          onClick={() => onContinue(selected)}
          className="w-fit"
        >
          Continuer
        </Button>
      </CardContent>
    </Card>
  );
}
