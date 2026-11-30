import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/seo/json-ld";
import { siteConfig } from "@/site.config";
import { LOCALES, type Locale } from "@/lib/i18n";
import { staticPageMetadata } from "@/lib/metadata";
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
  return staticPageMetadata({
    lang,
    path: "/terms",
    title: "Mentions légales",
    description: `Éditeur, hébergeur et conditions d’utilisation de ${siteConfig.name}.`,
  });
}

export default async function TermsPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const locale = lang;
  const dict = await getDictionary(locale);
  const url = `${siteConfig.url}/${lang}/terms`;
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          "@id": url,
          url,
          name: "Mentions légales",
          inLanguage: locale,
          isPartOf: { "@id": `${siteConfig.url}/#website` },
          about: { "@id": `${siteConfig.url}/#organization` },
          datePublished: "2026-11-30",
        }}
      />
      <main
        id="main-content"
        className="container mx-auto px-4 py-12 max-w-3xl prose dark:prose-invert"
      >
        <Breadcrumbs
          items={[homeCrumb(locale, dict), { name: "Mentions légales" }]}
        />
        <h1>Mentions légales</h1>
        <p>
          <em>Dernière mise à jour : 30 novembre 2026.</em>
        </p>
        <h2>Éditeur</h2>
        <p>
          {siteConfig.name} est un projet personnel, non commercial, de{" "}
          <a href={siteConfig.linkedin} target="_blank" rel="noopener noreferrer">{siteConfig.defaultAuthor}</a>.
        </p>
        <h2>Hébergeur</h2>
        <p>
          Vercel Inc., États-Unis —{" "}
          <a href="https://vercel.com" target="_blank" rel="noopener noreferrer">vercel.com</a>.
        </p>
        <h2>Nature du contenu</h2>
        <p>
          Les contenus, le questionnaire et le plan d&apos;action ont une visée
          pédagogique. Ils sont fournis en l&apos;état et ne constituent pas un
          conseil juridique.
        </p>
        <h2>Crédits</h2>
        <p>Site réalisé à partir du modèle « website-template » de Cyber-Courses.</p>
      </main>
    </>
  );
}
