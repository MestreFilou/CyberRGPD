"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  EMPTY_COMPLIANCE_STATE,
  type AnswerValue,
  type ComplianceState,
  type QualificationResult,
  type TaskState,
} from "@/lib/compliance/types";
import { getQuestionsForProfile } from "@/lib/compliance/questions";
import { tasksByPhase } from "@/lib/compliance/tasks";
import { loadComplianceState, saveComplianceState } from "@/lib/compliance/storage";
import { computeQuizScorePercent } from "@/lib/compliance/scoring";
import { deriveTaskState, deriveAllTaskCompletion } from "@/lib/compliance/derive";
import { saveComplianceProgress } from "@/lib/compliance/sync-actions";
import { authClient } from "@/lib/auth-client";

export type QuizBadge = "green" | "orange" | "red";

interface ComplianceContextValue {
  /** Faux tant que le client n'a pas lu le storage une première fois — évite un flash à 0% au premier rendu. */
  hydrated: boolean;
  profile: QualificationResult | null;
  setProfile: (profile: QualificationResult) => void;

  questions: ReturnType<typeof getQuestionsForProfile>;
  answers: Record<string, AnswerValue>;
  answerQuestion: (questionId: string, value: AnswerValue) => void;
  resetQuiz: () => void;
  quizAnsweredCount: number;
  quizTotalCount: number;
  quizComplete: boolean;
  quizScorePercent: number;
  quizBadge: QuizBadge;

  tasks: Record<string, boolean>;
  toggleTask: (taskId: string) => void;
  taskState: (taskId: string) => TaskState;
  tasksCompletedCount: number;
  tasksTotalCount: number;
  tasksProgressPercent: number;

  resetAll: () => void;
}

const ComplianceContext = createContext<ComplianceContextValue | null>(null);

export function ComplianceProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<ComplianceState>(EMPTY_COMPLIANCE_STATE);
  const [hydrated, setHydrated] = useState(false);

  // Invité → sessionStorage ; connecté → localStorage pour l'UI en direct
  // (voir lib/compliance/storage.ts).
  const { data: session } = authClient.useSession();
  const userId = session?.user?.id;
  const persistent = Boolean(userId);

  useEffect(() => {
    // Lecture d'un store externe synchrone (storage) post-hydratation — le
    // premier rendu client doit matcher le SSR (état vide), donc ce n'est
    // volontairement pas un lazy initializer.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setState(loadComplianceState(persistent));
    setHydrated(true);
  }, [persistent]);

  useEffect(() => {
    if (hydrated) saveComplianceState(state, persistent);
  }, [state, hydrated, persistent]);

  // Les utilisateurs connectés voient leur progression répercutée en base à
  // chaque changement — les invités restent en sessionStorage uniquement
  // (saveComplianceProgress ne fait rien sans session, voir sync-actions.ts).
  useEffect(() => {
    if (!hydrated || !userId) return;
    saveComplianceProgress({
      tasks: deriveAllTaskCompletion(state),
      scorePercent: computeQuizScorePercent(state),
      profile: state.profile,
    }).catch(() => {
      // Best-effort — un échec de synchronisation reste local pour ce tick.
    });
  }, [hydrated, userId, state]);

  const setProfile = useCallback((profile: QualificationResult) => {
    setState((s) => ({ ...s, profile }));
  }, []);

  const answerQuestion = useCallback((questionId: string, value: AnswerValue) => {
    setState((s) => {
      const answers = { ...s.quiz.answers, [questionId]: value };
      return { ...s, quiz: { ...s.quiz, answers } };
    });
  }, []);

  const markQuizComplete = useCallback(() => {
    setState((s) => ({ ...s, quiz: { ...s.quiz, completedAt: new Date().toISOString() } }));
  }, []);

  const resetQuiz = useCallback(() => {
    setState((s) => ({ ...s, quiz: { answers: {}, completedAt: null } }));
  }, []);

  const toggleTask = useCallback((taskId: string) => {
    setState((s) => ({ ...s, tasks: { ...s.tasks, [taskId]: !s.tasks[taskId] } }));
  }, []);

  const taskState = useCallback(
    (taskId: string) => deriveTaskState(taskId, state.quiz.answers, state.tasks),
    [state.quiz.answers, state.tasks],
  );

  const resetAll = useCallback(() => {
    setState(EMPTY_COMPLIANCE_STATE);
  }, []);

  const questions = useMemo(() => getQuestionsForProfile(state.profile), [state.profile]);

  const quizAnsweredCount = useMemo(
    () => questions.filter((q) => state.quiz.answers[q.id] !== undefined).length,
    [questions, state.quiz.answers],
  );
  const quizTotalCount = questions.length;
  const quizComplete = state.quiz.completedAt !== null;

  const quizScorePercent = useMemo(() => computeQuizScorePercent(state), [state]);

  const quizBadge: QuizBadge =
    quizScorePercent >= 75 ? "green" : quizScorePercent >= 40 ? "orange" : "red";

  const phases = useMemo(
    () => (state.profile ? tasksByPhase(state.profile) : []),
    [state.profile],
  );
  const allTasks = useMemo(() => phases.flatMap((p) => p.tasks), [phases]);
  const tasksTotalCount = allTasks.length;
  const tasksCompletedCount = useMemo(
    () =>
      allTasks.filter(
        (t) => deriveTaskState(t.id, state.quiz.answers, state.tasks) === "compliant",
      ).length,
    [allTasks, state.quiz.answers, state.tasks],
  );
  const tasksProgressPercent =
    tasksTotalCount === 0 ? 0 : Math.round((tasksCompletedCount / tasksTotalCount) * 100);

  // Marque le quiz comme terminé dès que toutes les questions ont une réponse.
  useEffect(() => {
    if (!quizComplete && quizTotalCount > 0 && quizAnsweredCount === quizTotalCount) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      markQuizComplete();
    }
  }, [quizAnsweredCount, quizTotalCount, quizComplete, markQuizComplete]);

  const value: ComplianceContextValue = {
    hydrated,
    profile: state.profile,
    setProfile,
    questions,
    answers: state.quiz.answers,
    answerQuestion,
    resetQuiz,
    quizAnsweredCount,
    quizTotalCount,
    quizComplete,
    quizScorePercent,
    quizBadge,
    tasks: state.tasks,
    toggleTask,
    taskState,
    tasksCompletedCount,
    tasksTotalCount,
    tasksProgressPercent,
    resetAll,
  };

  return <ComplianceContext.Provider value={value}>{children}</ComplianceContext.Provider>;
}

export function useCompliance(): ComplianceContextValue {
  const ctx = useContext(ComplianceContext);
  if (!ctx) throw new Error("useCompliance must be used within a ComplianceProvider");
  return ctx;
}
