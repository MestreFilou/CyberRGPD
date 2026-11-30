import Link from "next/link";
import { siteConfig } from "@/site.config";
import type { Locale } from "@/lib/i18n";

type Dict = {
  footer: { rights: string; sitemap: string; rss: string };
};

export function SiteFooter({ locale, dict }: { locale: Locale; dict: Dict }) {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t mt-16">
      <div className="container mx-auto px-4 py-8 text-sm text-muted-foreground flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <p>
          © {year} {siteConfig.name}. {dict.footer.rights} Réalisé par{" "}
          <a
            href={siteConfig.linkedin}
            target="_blank"
            rel="noopener noreferrer me"
            className="underline hover:text-foreground"
          >
            {siteConfig.defaultAuthor}
          </a>
          .
        </p>
        <nav className="flex gap-4 flex-wrap" aria-label="Pied de page">
          <Link href={`/${locale}/sitemap`} className="hover:underline">
            {dict.footer.sitemap}
          </Link>
          <Link href={`/${locale}/contact`} className="hover:underline">
            Contact
          </Link>
          <a
            href={siteConfig.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
          >
            LinkedIn
          </a>
          <Link href={`/${locale}/privacy`} className="hover:underline">
            Confidentialité
          </Link>
          <Link href={`/${locale}/terms`} className="hover:underline">
            Mentions légales
          </Link>
          <Link href={`/${locale}/feed.xml`} className="hover:underline">
            {dict.footer.rss}
          </Link>
        </nav>
      </div>
    </footer>
  );
}
