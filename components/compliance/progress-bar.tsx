"use client";

import { ShieldCheck } from "lucide-react";
import { useCompliance } from "./compliance-context";

export function ComplianceProgressBar() {
  const { tasksProgressPercent, tasksCompletedCount, tasksTotalCount, hydrated } = useCompliance();
  // Évite d'animer de 0 → valeur réelle au premier rendu, avant que le storage ne soit lu.
  const percent = hydrated ? tasksProgressPercent : 0;

  if (tasksTotalCount === 0) return null;

  return (
    <div className="sticky top-14 z-30 border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/80">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between gap-3 mb-2">
          <div className="flex items-center gap-2 text-sm font-medium">
            <ShieldCheck className="h-4 w-4 text-primary" aria-hidden="true" />
            Votre progression de mise en conformité
          </div>
          <span className="text-sm font-mono tabular-nums text-muted-foreground">{percent}%</span>
        </div>
        <div className="h-2.5 w-full rounded-full bg-muted overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-primary to-cyan-400 transition-[width] duration-700 ease-out"
            style={{ width: `${percent}%` }}
            role="progressbar"
            aria-valuenow={percent}
            aria-valuemin={0}
            aria-valuemax={100}
          />
        </div>
        <p className="mt-1.5 text-xs text-muted-foreground">
          {tasksCompletedCount} / {tasksTotalCount} actions réalisées
        </p>
      </div>
    </div>
  );
}
