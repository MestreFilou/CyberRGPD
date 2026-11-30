import { EMPTY_COMPLIANCE_STATE, type ComplianceState } from "./types";

export const COMPLIANCE_STORAGE_KEY = "cybergdpr_compliance_v1";

/**
 * Invité (pas de session) → sessionStorage — la progression repart de zéro à
 * chaque nouvelle visite (fermeture de l'onglet/navigateur). Connecté →
 * localStorage pour que l'UI (quiz/checklist) survive à la navigation ; la
 * source de vérité durable reste la base (lib/compliance/sync-actions.ts).
 */
function backend(persistent: boolean): Storage | undefined {
  if (typeof window === "undefined") return undefined;
  return persistent ? window.localStorage : window.sessionStorage;
}

export function loadComplianceState(persistent: boolean): ComplianceState {
  const storage = backend(persistent);
  if (!storage) return EMPTY_COMPLIANCE_STATE;
  try {
    const raw = storage.getItem(COMPLIANCE_STORAGE_KEY);
    if (!raw) return EMPTY_COMPLIANCE_STATE;
    const parsed = JSON.parse(raw) as ComplianceState;
    if (parsed.version !== 1) return EMPTY_COMPLIANCE_STATE;
    return parsed;
  } catch {
    return EMPTY_COMPLIANCE_STATE;
  }
}

export function saveComplianceState(state: ComplianceState, persistent: boolean) {
  const storage = backend(persistent);
  if (!storage) return;
  try {
    storage.setItem(COMPLIANCE_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Storage indisponible (navigation privée, quota) — la progression ne persiste juste pas.
  }
}
