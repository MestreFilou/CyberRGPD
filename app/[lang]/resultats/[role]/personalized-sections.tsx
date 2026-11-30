"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { loadComplianceState } from "@/lib/compliance/storage";
import {
  dpoSection,
  aipdSection,
  registreSection,
  transfertsSection,
  type Section,
} from "@/lib/compliance/results-content";
import type { Role } from "@/lib/compliance/types";
import type { Locale } from "@/lib/i18n";

export function PersonalizedSections({ role, locale }: { role: Role; locale: Locale }) {
  const { data: session, isPending } = authClient.useSession();

  // Lecture directe (pas d'effect) : côté serveur/pré-hydratation, le storage
  // n'existe pas encore (guard dans lib/compliance/storage.ts) → rendu vide
  // le temps que la session résolve, sans cascade de re-renders.
  if (isPending) return null;

  const profile = loadComplianceState(Boolean(session)).profile;

  if (!profile || profile.role !== role) {
    return (
      <div className="rounded-lg border border-dashed p-4 text-sm text-muted-foreground">
        Ceci est le résultat générique pour ce rôle.{" "}
        <Link href={`/${locale}/questionnaire`} className="underline">
          Passez le test
        </Link>{" "}
        pour obtenir votre résultat personnalisé (DPO, AIPD, registre, transferts) et suivre votre progression.
      </div>
    );
  }

  return (
    <div className="grid gap-8">
      <SectionBlock {...(profile.dpoObligatoire ? dpoSection.obligatoire : dpoSection.nonObligatoire)} />
      <SectionBlock {...(profile.aipdRequise ? aipdSection.requise : aipdSection.nonRequise)} />
      <SectionBlock {...(profile.registreAllege ? registreSection.allege : registreSection.complet)} />
      {profile.transfertsHorsUE && <SectionBlock {...transfertsSection.concerne} />}

      <Link
        href={`/${locale}/se-conformer`}
        className="inline-flex w-fit items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
      >
        Voir mon plan de conformité personnalisé
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </Link>
    </div>
  );
}

function SectionBlock({ heading, paragraphs }: Section) {
  return (
    <div>
      <h2 className="mb-2 text-lg font-semibold">{heading}</h2>
      <div className="grid gap-2 text-muted-foreground">
        {paragraphs.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
    </div>
  );
}
