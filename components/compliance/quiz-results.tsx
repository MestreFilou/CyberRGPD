"use client";

import { useRouter } from "next/navigation";
import { CheckCircle2, AlertTriangle, XCircle, RotateCcw, ArrowRight } from "lucide-react";
import { useCompliance, type QuizBadge } from "./compliance-context";

const BADGE_CONFIG: Record<
  QuizBadge,
  { Icon: typeof CheckCircle2; color: string; bg: string; border: string }
> = {
  green: {
    Icon: CheckCircle2,
    color: "text-emerald-700 dark:text-emerald-400",
    bg: "bg-emerald-50 dark:bg-emerald-950/30",
    border: "border-emerald-200 dark:border-emerald-900",
  },
  orange: {
    Icon: AlertTriangle,
    color: "text-orange-700 dark:text-orange-400",
    bg: "bg-orange-50 dark:bg-orange-950/30",
    border: "border-orange-200 dark:border-orange-900",
  },
  red: {
    Icon: XCircle,
    color: "text-red-700 dark:text-red-400",
    bg: "bg-red-50 dark:bg-red-950/30",
    border: "border-red-200 dark:border-red-900",
  },
};

const LABELS = {
  badgeLabel: { green: "Conforme", orange: "Partiel", red: "Non-conforme — risque de sanctions" },
  desc: {
    green: "Votre niveau de mise en conformité est solide. Continuez à appliquer votre plan d'action pour le maintenir.",
    orange: "Des bases sont en place, mais des actions importantes restent à mener pour réduire votre exposition au risque.",
    red: "Des lacunes critiques exposent votre organisation à un risque de sanctions RGPD. Le plan d'action ci-dessous est prioritaire.",
  },
} as const;

export function QuizResults() {
  const { quizScorePercent, quizBadge, resetQuiz } = useCompliance();
  const router = useRouter();
  const cfg = BADGE_CONFIG[quizBadge];
  const Icon = cfg.Icon;

  function handleRestart() {
    resetQuiz();
    router.refresh();
  }

  return (
    <div className={`rounded-2xl border p-6 md:p-8 text-center ${cfg.bg} ${cfg.border}`}>
      <Icon className={`h-10 w-10 mx-auto mb-4 ${cfg.color}`} aria-hidden="true" />
      <p className="text-sm text-muted-foreground">Votre score de mise en conformité</p>
      <p className={`text-5xl font-extrabold tracking-tight mt-1 ${cfg.color}`}>
        {quizScorePercent}%
      </p>
      <span
        className={`inline-block mt-3 text-xs font-bold uppercase tracking-wider rounded-full px-3 py-1 ${cfg.color} ${cfg.bg} border ${cfg.border}`}
      >
        {LABELS.badgeLabel[quizBadge]}
      </span>
      <p className="mt-4 text-sm text-muted-foreground max-w-md mx-auto">
        {LABELS.desc[quizBadge]}
      </p>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <a
          href="#checklist"
          className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
        >
          Voir mon plan de conformité personnalisé
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
        <button
          onClick={handleRestart}
          className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          Refaire le test
        </button>
      </div>
    </div>
  );
}
