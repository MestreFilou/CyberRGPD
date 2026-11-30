"use client";

import { useState } from "react";
import { CheckCircle2, XCircle, Circle, ChevronLeft } from "lucide-react";
import { tasksByPhase } from "@/lib/compliance/tasks";
import { useCompliance } from "./compliance-context";

/**
 * Paliers de couleur fonctionnels selon le % de complétion — pas décoratifs.
 * Bleu = terminé, vert/orange/rouge signalent l'urgence de l'écart restant.
 */
type Tier = "blue" | "green" | "orange" | "red";

const TIER_STYLES: Record<Tier, { text: string; bg: string; border: string; bar: string }> = {
  blue: {
    text: "text-blue-700 dark:text-blue-400",
    bg: "bg-blue-50 dark:bg-blue-950/40",
    border: "border-blue-200 dark:border-blue-900",
    bar: "bg-blue-500",
  },
  green: {
    text: "text-emerald-700 dark:text-emerald-400",
    bg: "bg-emerald-50 dark:bg-emerald-950/40",
    border: "border-emerald-200 dark:border-emerald-900",
    bar: "bg-emerald-500",
  },
  orange: {
    text: "text-orange-700 dark:text-orange-400",
    bg: "bg-orange-50 dark:bg-orange-950/40",
    border: "border-orange-200 dark:border-orange-900",
    bar: "bg-orange-500",
  },
  red: {
    text: "text-red-700 dark:text-red-400",
    bg: "bg-red-50 dark:bg-red-950/40",
    border: "border-red-200 dark:border-red-900",
    bar: "bg-red-500",
  },
};

function tierFor(percent: number): Tier {
  if (percent === 100) return "blue";
  if (percent >= 75) return "green";
  if (percent >= 40) return "orange";
  return "red";
}

export function ChecklistSection() {
  const { profile, toggleTask, taskState } = useCompliance();
  const [selectedPhaseId, setSelectedPhaseId] = useState<string | null>(null);

  if (!profile || profile.role === "non-concerne") {
    return (
      <div>
        <h2 className="text-2xl font-semibold tracking-tight">Votre plan d&apos;action</h2>
        <p className="mt-2 text-muted-foreground">
          {profile?.role === "non-concerne"
            ? "Aucune obligation RGPD identifiée pour l'instant — revenez dès que votre situation change (voir les points de vigilance de votre résultat)."
            : "Faites le test de maturité ci-dessus pour faire apparaître votre plan d'action personnalisé."}
        </p>
      </div>
    );
  }

  const phases = tasksByPhase(profile).map((phase, index) => {
    const completed = phase.tasks.filter((task) => taskState(task.id) === "compliant").length;
    const total = phase.tasks.length;
    const percent = total === 0 ? 0 : Math.round((completed / total) * 100);
    return { ...phase, index, completed, total, percent, tier: tierFor(percent) };
  });

  const selectedPhase = phases.find((p) => p.phaseId === selectedPhaseId) ?? null;

  return (
    <div id="checklist">
      <h2 className="text-2xl font-semibold tracking-tight">Votre plan d&apos;action</h2>
      <p className="mt-2 text-muted-foreground">
        Sélectionnez une phase pour voir le détail des actions à réaliser.
      </p>

      {!selectedPhase ? (
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {phases.map((phase) => {
            const tier = TIER_STYLES[phase.tier];
            return (
              <button
                key={phase.phaseId}
                onClick={() => setSelectedPhaseId(phase.phaseId)}
                className={`text-left rounded-xl border ${tier.border} bg-card p-5 hover:shadow-md transition-all`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span
                    className={`inline-flex items-center justify-center w-8 h-8 rounded-full text-sm font-bold ${tier.bg} ${tier.text}`}
                  >
                    {phase.index + 1}
                  </span>
                  <span className={`text-2xl font-extrabold tabular-nums ${tier.text}`}>
                    {phase.percent}%
                  </span>
                </div>
                <h3 className="font-semibold text-sm leading-snug">{phase.phaseTitle}</h3>
                <div className="mt-3 h-1.5 w-full rounded-full bg-muted overflow-hidden">
                  <div
                    className={`h-full rounded-full ${tier.bar} transition-[width] duration-500 ease-out`}
                    style={{ width: `${phase.percent}%` }}
                  />
                </div>
                <p className="mt-2 text-xs text-muted-foreground">
                  {phase.completed}/{phase.total} conformes
                </p>
              </button>
            );
          })}
        </div>
      ) : (
        <div className="mt-8">
          <button
            onClick={() => setSelectedPhaseId(null)}
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mb-4"
          >
            <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Toutes les phases
          </button>

          <section
            className={`rounded-xl border p-6 ${TIER_STYLES[selectedPhase.tier].bg} ${TIER_STYLES[selectedPhase.tier].border}`}
          >
            <div className="flex items-center justify-between mb-5">
              <h3 className={`font-semibold text-lg ${TIER_STYLES[selectedPhase.tier].text}`}>
                {selectedPhase.phaseTitle}
              </h3>
              <div className="flex items-center gap-3">
                <span className="text-xs font-medium text-muted-foreground">
                  {selectedPhase.completed}/{selectedPhase.total} conformes
                </span>
                <span className={`text-sm font-bold tabular-nums ${TIER_STYLES[selectedPhase.tier].text}`}>
                  {selectedPhase.percent}%
                </span>
              </div>
            </div>
            <ul className="space-y-3">
              {selectedPhase.tasks.map((task) => {
                const state = taskState(task.id);
                const linked = Boolean(task.questionId);
                return (
                  <li key={task.id}>
                    <button
                      onClick={() => toggleTask(task.id)}
                      disabled={linked}
                      className={`w-full flex items-start gap-3 text-left group ${linked ? "cursor-default" : ""}`}
                    >
                      {state === "compliant" ? (
                        <CheckCircle2
                          className="h-5 w-5 mt-0.5 flex-shrink-0 text-emerald-500"
                          aria-hidden="true"
                        />
                      ) : state === "non_compliant" ? (
                        <XCircle className="h-5 w-5 mt-0.5 flex-shrink-0 text-red-500" aria-hidden="true" />
                      ) : (
                        <Circle
                          className={`h-5 w-5 mt-0.5 flex-shrink-0 text-muted-foreground/40 ${
                            linked ? "" : "group-hover:text-muted-foreground transition-colors"
                          }`}
                          aria-hidden="true"
                        />
                      )}
                      <div>
                        <span
                          className={`text-sm ${
                            state === "non_compliant"
                              ? "text-red-600 dark:text-red-400 line-through"
                              : state === "unspecified"
                                ? "text-muted-foreground"
                                : ""
                          }`}
                        >
                          {task.label}
                        </span>
                        {task.info && (
                          <p className="text-xs text-muted-foreground mt-0.5">{task.info}</p>
                        )}
                        {linked && (
                          <p className="text-xs text-muted-foreground/70 italic mt-0.5">
                            Déterminé par votre test
                          </p>
                        )}
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>
        </div>
      )}
    </div>
  );
}
