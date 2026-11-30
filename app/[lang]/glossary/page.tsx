import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GlossaryList } from "@/components/glossary-list";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CollectionJsonLd } from "@/components/seo/collection-jsonld";
import { glossary } from "@/next-md-blog.config";
import { siteConfig } from "@/site.config";
import { LOCALES, hreflangFor, type Locale } from "@/lib/i18n";
import { toCollectionItems } from "@/lib/collection";
import { homeCrumb } from "@/lib/breadcrumbs";
import { getDictionary, hasLocale } from "../dictionaries";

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
    metadataBase: new URL(siteConfig.url),
    title: "Glossaire RGPD",
    description: "Le vocabulaire du RGPD expliqué simplement : CNIL, DPO, AIPD, sous-traitant, et plus.",
    alternates: {
      canonical: `${siteConfig.url}/${lang}/glossary`,
      languages: hreflangFor(siteConfig.url, "/glossary"),
    },
  };
}

export default async function GlossaryIndex({
  params,
}: {
  params: Promise<Params>;
}) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const locale = lang;
  const dict = await getDictionary(locale);
  const terms = await glossary.getAll({ locale });
  const url = `${siteConfig.url}/${lang}/glossary`;

  return (
    <>
      <CollectionJsonLd
        url={url}
        name="Glossaire RGPD"
        description="Le vocabulaire du RGPD expliqué simplement."
        inLanguage={locale}
        items={toCollectionItems(terms, glossary, locale)}
      />
      <main id="main-content" className="container mx-auto px-4 py-12">
        <Breadcrumbs
          items={[homeCrumb(locale, dict), { name: "Glossaire" }]}
        />
        <h1 className="mt-4 text-3xl md:text-4xl font-semibold tracking-tight">
          Glossaire
        </h1>
        <p className="mt-2 text-muted-foreground">
          Le vocabulaire du RGPD expliqué simplement, terme par terme.
        </p>
        <GlossaryList
          basePath={`/${locale}/glossary`}
          terms={terms.map((t) => ({
            slug: t.slug,
            title: (t.frontmatter.title as string) ?? t.slug,
            description: t.frontmatter.description as string | undefined,
          }))}
        />
      </main>
    </>
  );
}
