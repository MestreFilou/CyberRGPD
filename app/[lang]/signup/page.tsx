import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LOCALES, hasLocale } from "@/lib/i18n";
import { siteConfig } from "@/site.config";
import { authEnabled } from "@/lib/auth";
import { SignupClient } from "./signup-client";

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
    title: `Inscription | ${siteConfig.name}`,
    robots: { index: false, follow: false },
  };
}

export default async function SignupPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return <SignupClient locale={lang} authEnabled={authEnabled} />;
}
