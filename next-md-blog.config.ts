import { defineSite, defineCollection } from "@next-md-blog/core";
import { siteConfig } from "./site.config";
import { LOCALES } from "./lib/i18n";

/**
 * Site-wide settings. Shared across every collection.
 */
export const site = defineSite({
  siteName: siteConfig.name,
  siteUrl: siteConfig.url,
  defaultAuthor: siteConfig.defaultAuthor,
  authors: [...siteConfig.authors],
  twitterHandle: siteConfig.twitter,
  defaultLang: "fr",
  organization: {
    legalName: siteConfig.organization.legalName,
    logo: `${siteConfig.url}${siteConfig.organization.logo}`,
    sameAs: [...siteConfig.organization.sameAs],
    founder: siteConfig.organization.founder,
    ...(siteConfig.organization.wikidata
      ? { wikidata: siteConfig.organization.wikidata }
      : {}),
  },
});

/**
 * Blog collection — Article schema, RSS enabled.
 */
export const blog = defineCollection({
  id: "blog",
  contentDir: "content/blog",
  pathSegment: "blog",
  indexPath: "/blog",
  site,
  defaults: { speakable: true },
});

/**
 * Glossary collection — DefinedTerm schema (Schema.org), no RSS.
 * Same site, separate URL space (/[lang]/glossary/...).
 */
export const glossary = defineCollection({
  id: "glossary",
  contentDir: "content/glossary",
  pathSegment: "glossary",
  indexPath: "/glossary",
  schemaType: "DefinedTerm",
  rss: false,
  site,
});

export const collections = [blog, glossary] as const;
export { LOCALES };

// Default export kept for tooling that imports a single config module.
export default site;
