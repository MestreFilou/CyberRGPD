"use client";

import { loadComplianceState, saveComplianceState } from "./storage";
import { deriveAllTaskCompletion } from "./derive";
import { computeQuizScorePercent } from "./scoring";
import { bridgeGuestProgress } from "./sync-actions";

/**
 * À appeler juste après une connexion/inscription réussie : envoie la
 * progression invité (sessionStorage) au serveur pour fusion "le plus
 * avancé gagne" avec la base (voir lib/compliance/sync-actions.ts), puis
 * répercute le résultat fusionné dans le localStorage du compte.
 */
export async function bridgeGuestProgressToAccount() {
  const guest = loadComplianceState(false);
  const merged = await bridgeGuestProgress({
    tasks: deriveAllTaskCompletion(guest),
    scorePercent: computeQuizScorePercent(guest),
    profile: guest.profile,
  });
  if (merged) {
    saveComplianceState({ ...guest, tasks: merged.tasks }, true);
  }
}
