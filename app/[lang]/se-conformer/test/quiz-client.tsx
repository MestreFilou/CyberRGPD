"use client";

import { useRouter } from "next/navigation";
import type { Locale } from "@/lib/i18n";
import { MaturityQuiz } from "@/components/compliance/maturity-quiz";

export function MaturityQuizClient({ locale }: { locale: Locale }) {
  const router = useRouter();

  return (
    <MaturityQuiz locale={locale} onComplete={() => router.push(`/${locale}/se-conformer`)} />
  );
}
