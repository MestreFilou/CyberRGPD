import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/seo/json-ld";
import { siteConfig } from "@/site.config";
import { authEnabled } from "@/lib/auth";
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
    path: "/privacy",
    title: "Politique de confidentialité",
    description: `Les données traitées par ${siteConfig.name}, pourquoi, et comment exercer vos droits.`,
  });
}

export default async function PrivacyPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const locale = lang;
  const dict = await getDictionary(locale);
  const url = `${siteConfig.url}/${lang}/privacy`;
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          "@id": url,
          url,
          name: "Politique de confidentialité",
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
          items={[homeCrumb(locale, dict), { name: "Politique de confidentialité" }]}
        />
        <h1>Politique de confidentialité</h1>
        <p>
          <em>Dernière mise à jour : 30 novembre 2026.</em>
        </p>
        <h2>Responsable du traitement</h2>
        <p>
          {siteConfig.name} est un projet personnel de {siteConfig.defaultAuthor},
          joignable via <a href={siteConfig.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>.
        </p>
        <h2>Données traitées</h2>
        <ul>
          <li>
            <strong>Journaux techniques</strong> (adresse IP, navigateur) : traités
            par l&apos;hébergeur, Vercel, pour servir et sécuriser le site.
          </li>
          <li>
            <strong>Mesure d&apos;audience et de performance</strong> : pages vues et
            temps de chargement, via Vercel Web Analytics et Speed Insights.
          </li>
          <li>
            <strong>Réponses au questionnaire et tâches cochées</strong> : sans
            compte, elles restent dans votre navigateur (sessionStorage) et
            s&apos;effacent à la fermeture de l&apos;onglet.
          </li>
          <li>
            <strong>Préférence de thème</strong> (clair ou sombre) : conservée dans
            votre navigateur (localStorage).
          </li>
        </ul>
        {!authEnabled && (
          <p>
            La création de compte est désactivée : aucune donnée de compte
            n&apos;est collectée.
          </p>
        )}
        {authEnabled && (
          <p>
            Si vous créez un compte : e-mail, nom, mot de passe (haché), réponses à
            l&apos;accueil, profil RGPD, progression, ainsi que l&apos;adresse IP et le
            navigateur de vos sessions. Un cookie de session, strictement
            nécessaire, maintient la connexion.
          </p>
        )}
        <h2>Finalités et bases légales</h2>
        <p>
          Fournir et sécuriser le site, et mesurer son usage : intérêt légitime
          (art. 6.1.f du RGPD). Gérer un compte, lorsque cette fonction est active :
          exécution du service demandé (art. 6.1.b).
        </p>
        <h2>Destinataires et transferts</h2>
        <p>
          Les données techniques sont traitées par Vercel Inc., établie aux
          États-Unis ; elles peuvent donc être transférées hors de l&apos;Union
          européenne. Voir la{" "}
          <a href="https://vercel.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer">
            politique de confidentialité de Vercel
          </a>
          .
        </p>
        <h2>Vos droits</h2>
        <p>
          Vous disposez des droits d&apos;accès, de rectification, d&apos;effacement, de
          limitation et d&apos;opposition (art. 15 à 18 et 21), ainsi que de portabilité
          pour les données d&apos;un compte (art. 20). Pour les
          exercer, contactez {siteConfig.defaultAuthor} via <a href={siteConfig.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>. Vous
          pouvez aussi saisir la{" "}
          <a href="https://www.cnil.fr/fr/plaintes" target="_blank" rel="noopener noreferrer">
            CNIL
          </a>
          .
        </p>
      </main>
    </>
  );
}
