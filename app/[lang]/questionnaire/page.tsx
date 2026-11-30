import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LOCALES, hasLocale } from "@/lib/i18n";
import { siteConfig } from "@/site.config";
import { staticPageMetadata } from "@/lib/metadata";
import { QuestionnaireClient } from "./questionnaire-client";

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
    path: "/questionnaire",
    title: "Quel est votre rôle face au RGPD ?",
    description: `Déterminez votre rôle (responsable de traitement, sous-traitant, responsables conjoints) et vos obligations RGPD en quelques questions — ${siteConfig.name}.`,
  });
}

export default async function QuestionnairePage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return <QuestionnaireClient locale={lang} />;
}
