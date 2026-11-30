import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import { LOCALES, hasLocale } from "@/lib/i18n";
import { siteConfig } from "@/site.config";
import { getAuthUser } from "@/lib/auth/get-user";
import { db } from "@/db";
import { user as userTable } from "@/db/schema";
import { ProfileView } from "./profile-view";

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
    title: `Mon profil | ${siteConfig.name}`,
    robots: { index: false, follow: false },
  };
}

export default async function ProfilPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  const authUser = await getAuthUser();
  if (!authUser) redirect(`/${lang}/login`);

  const [profile] = await db
    .select()
    .from(userTable)
    .where(eq(userTable.id, authUser.id));
  if (!profile) redirect(`/${lang}/login`);
  if (!profile.onboardingCompletedAt) redirect(`/${lang}/onboarding`);

  return (
    <ProfileView
      locale={lang}
      profile={{
        name: profile.name,
        email: profile.email,
        username: profile.username,
        roleFonction: profile.roleFonction,
        entrepriseTaille: profile.entrepriseTaille,
        rgpdFamiliarite: profile.rgpdFamiliarite,
        objectifSite: profile.objectifSite,
        scoreConformite: profile.scoreConformite,
        profilRgpd: profile.profilRgpd,
        tachesCochees: profile.tachesCochees,
      }}
    />
  );
}
