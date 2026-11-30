"use server";

import { eq } from "drizzle-orm";
import { db } from "@/db";
import { user } from "@/db/schema";
import { getAuthUser } from "@/lib/auth/get-user";
import type { QualificationResult } from "./types";

type ProgressInput = {
  tasks: Record<string, boolean>;
  scorePercent: number;
  profile: QualificationResult | null;
};

/** Écrase l'avancement DB avec le snapshot courant — utilisé à chaque coche/réponse d'un utilisateur déjà connecté. */
export async function saveComplianceProgress(input: ProgressInput) {
  const authedUser = await getAuthUser();
  if (!authedUser) return;
  await db
    .update(user)
    .set({
      tachesCochees: input.tasks,
      scoreConformite: Math.round(input.scorePercent),
      ...(input.profile ? { profilRgpd: input.profile } : {}),
    })
    .where(eq(user.id, authedUser.id));
}

/**
 * Fusionne la progression invité (sessionStorage) dans le profil DB juste
 * après un signup/login réussi. Fusion "le plus avancé gagne" — une tâche
 * déjà cochée en base ou un score déjà plus haut sur un autre appareil ne
 * sont jamais rétrogradés par un snapshot local moins avancé.
 */
export async function bridgeGuestProgress(input: ProgressInput) {
  const authedUser = await getAuthUser();
  if (!authedUser) return null;

  const [row] = await db
    .select({ tasks: user.tachesCochees, score: user.scoreConformite })
    .from(user)
    .where(eq(user.id, authedUser.id));

  const dbTasks = row?.tasks ?? {};
  const mergedTasks: Record<string, boolean> = { ...dbTasks, ...input.tasks };
  for (const [taskId, done] of Object.entries(dbTasks)) {
    if (done) mergedTasks[taskId] = true;
  }
  const mergedScore = Math.max(row?.score ?? 0, Math.round(input.scorePercent));

  await db
    .update(user)
    .set({
      tachesCochees: mergedTasks,
      scoreConformite: mergedScore,
      ...(input.profile ? { profilRgpd: input.profile } : {}),
    })
    .where(eq(user.id, authedUser.id));

  return { tasks: mergedTasks, scorePercent: mergedScore };
}
