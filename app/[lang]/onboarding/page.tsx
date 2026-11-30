import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { LOCALES, hasLocale } from "@/lib/i18n";
import { siteConfig } from "@/site.config";
import { getAuthUser } from "@/lib/auth/get-user";
import { OnboardingClient } from "./onboarding-client";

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
    title: `Complétez votre profil | ${siteConfig.name}`,
    robots: { index: false, follow: false },
  };
}

export default async function OnboardingPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  const user = await getAuthUser();
  if (!user) redirect(`/${lang}/login`);
  const onboardingCompletedAt = (
    user as { onboardingCompletedAt?: string | Date | null }
  ).onboardingCompletedAt;
  if (onboardingCompletedAt) redirect(`/${lang}`);

  return <OnboardingClient locale={lang} />;
}
