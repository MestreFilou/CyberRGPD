"use server";

import { headers } from "next/headers";
import { eq } from "drizzle-orm";
import { auth, authEnabled } from "@/lib/auth";
import { db } from "@/db";
import { user } from "@/db/schema";
import type { OnboardingAnswers } from "@/components/auth/onboarding-fields";

export async function completeOnboarding(answers: OnboardingAnswers) {
  if (!authEnabled || !auth) {
    throw new Error("L'authentification n'est pas configurée.");
  }
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) throw new Error("Non authentifié.");

  await db
    .update(user)
    .set({
      roleFonction: answers.roleFonction,
      rgpdFamiliarite: answers.rgpdFamiliarite,
      objectifSite: answers.objectifSite,
      onboardingCompletedAt: new Date(),
    })
    .where(eq(user.id, session.user.id));
}
