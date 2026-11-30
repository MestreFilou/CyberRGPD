import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Shield } from "lucide-react";
import { LOCALES, hasLocale } from "@/lib/i18n";
import { getDictionary } from "../../dictionaries";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { homeCrumb } from "@/lib/breadcrumbs";
import { ComplianceProvider } from "@/components/compliance/compliance-context";
import { MaturityQuizClient } from "./quiz-client";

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
  return {
    title: "Évaluez votre maturité RGPD",
    robots: { index: false, follow: false },
  };
}

export default async function ComplianceTestPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);

  return (
    <ComplianceProvider>
      <main id="main-content" className="container mx-auto px-4 py-12 max-w-2xl">
        <Breadcrumbs
          items={[
            homeCrumb(lang, dict),
            { name: "Se conformer", href: `/${lang}/se-conformer` },
            { name: "Évaluez votre maturité RGPD" },
          ]}
        />

        <div className="mt-6 mb-8">
          <div className="inline-flex items-center gap-2 text-sm font-medium text-primary mb-3">
            <Shield className="h-4 w-4" aria-hidden="true" />
            Test de maturité RGPD
          </div>
          <h1 className="text-3xl font-bold tracking-tight">Évaluez votre maturité RGPD</h1>
          <p className="mt-3 text-muted-foreground">
            Répondez honnêtement à chaque question. À la fin, vous serez automatiquement
            redirigé·e vers votre plan de conformité personnalisé.
          </p>
        </div>

        <div className="rounded-2xl border bg-card p-6 md:p-8">
          <MaturityQuizClient locale={lang} />
        </div>
      </main>
    </ComplianceProvider>
  );
}
