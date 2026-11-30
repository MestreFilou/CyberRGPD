import type { ComplianceState } from "./types";
import { ANSWER_POINTS, getQuestionsForProfile } from "./questions";

export function computeQuizScorePercent(state: ComplianceState): number {
  const questions = getQuestionsForProfile(state.profile);
  if (questions.length === 0) return 0;
  const earned = questions.reduce(
    (sum, q) => sum + (ANSWER_POINTS[state.quiz.answers[q.id]] ?? 0),
    0,
  );
  return Math.round((earned / questions.length) * 100);
}
