function resolveSiteUrl(): string {
  // 1. Explicit override always wins.
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  }
  // 2. On Vercel production, use the project's stable production URL.
  if (
    process.env.VERCEL_ENV === "production" &&
    process.env.VERCEL_PROJECT_PRODUCTION_URL
  ) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  // 3. On any other Vercel deployment (preview, branch), use the per-deploy URL
  //    so OG / canonical / sitemap point to the preview itself.
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }
  // 4. Local dev fallback.
  return "http://localhost:3000";
}

export const siteConfig = {
  name: "CyberGDPR",
  shortName: "CyberGDPR",
  description:
    "CyberGDPR simplifie le RGPD : comprendre vos obligations, savoir si vous êtes concerné, et trouver des pistes concrètes de mise en conformité.",
  url: resolveSiteUrl(),
  linkedin: "https://www.linkedin.com/in/lucas-paravano-cyber/",
  twitter: undefined as string | undefined,
  defaultAuthor: "Lucas Paravano",
  authors: [
    {
      name: "Lucas Paravano",
      url: "https://www.linkedin.com/in/lucas-paravano-cyber/",
      bio: "Auteur de CyberGDPR.",
      knowsAbout: ["RGPD", "Cybersécurité"],
      sameAs: ["https://www.linkedin.com/in/lucas-paravano-cyber/"],
    },
    // Auteur des articles livrés avec le modèle d'origine.
    { name: "Cyber-Courses", bio: "Auteur du modèle d'origine de ce site." },
  ],
  defaultOgImage: "/opengraph-image",
  organization: {
    // Projet personnel : ni société, ni adresse postale, ni e-mail publics.
    legalName: "Lucas Paravano",
    logo: "/icon.svg",
    founder: "Lucas Paravano",
    wikidata: undefined as string | undefined,
    sameAs: ["https://www.linkedin.com/in/lucas-paravano-cyber/"],
  },
  oembed: {
    /** Consume oEmbed: turn bare URLs in posts into rich embeds. */
    enabled: true,
    /** Max width hint sent to providers (px). */
    maxWidth: 800,
    /**
     * Best-effort discovery for hosts not in the curated provider registry
     * (fetches the page and parses its oEmbed <link>). Off by default — it adds
     * a network round-trip per unknown bare URL at build time.
     */
    discovery: false,
    /** Provide oEmbed: expose /oembed and discovery <link> tags for our pages. */
    provide: true,
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
    bing: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION,
  },
  analytics: {
    provider: process.env.NEXT_PUBLIC_ANALYTICS_PROVIDER as
      | "plausible"
      | "umami"
      | "ga4"
      | undefined,
    domain: process.env.NEXT_PUBLIC_ANALYTICS_DOMAIN,
    id: process.env.NEXT_PUBLIC_ANALYTICS_ID,
  },
} as const;

export type SiteConfig = typeof siteConfig;
