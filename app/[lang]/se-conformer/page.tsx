import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ClipboardList } from "lucide-react";
import { LOCALES, hasLocale } from "@/lib/i18n";
import { staticPageMetadata } from "@/lib/metadata";
import { getDictionary } from "../dictionaries";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { homeCrumb } from "@/lib/breadcrumbs";
import { ComplianceProvider } from "@/components/compliance/compliance-context";
import { ComplianceProgressBar } from "@/components/compliance/progress-bar";
import { QuizEntryPoint } from "@/components/compliance/quiz-entry-point";
import { ChecklistSection } from "@/components/compliance/checklist-section";

type Params = { lang: string };

export async function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  return staticPageMetadata({
    lang,
    path: "/se-conformer",
    title: "Se conformer",
    description:
      "Évaluez votre maturité RGPD en quelques minutes, puis suivez votre plan d'action personnalisé.",
  });
}

export default async function SeConformerPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);

  return (
    <ComplianceProvider>
      <ComplianceProgressBar />

      <main id="main-content" className="container mx-auto px-4 py-12">
        <Breadcrumbs items={[homeCrumb(lang, dict), { name: "Se conformer" }]} />

        <div className="mt-6 mb-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 text-sm font-medium text-primary mb-3">
            <ClipboardList className="h-4 w-4" aria-hidden="true" />
            Conformité interactive
          </div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight">Se conformer</h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Évaluez votre maturité RGPD en quelques minutes, puis suivez votre plan d&apos;action
            personnalisé. Votre progression est sauvegardée automatiquement sur cet appareil.
          </p>
        </div>

        <div className="max-w-3xl mb-14">
          <QuizEntryPoint locale={lang} />
        </div>

        <div className="max-w-4xl">
          <ChecklistSection />
        </div>
      </main>
    </ComplianceProvider>
  );
}
