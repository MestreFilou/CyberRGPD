"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Menu, ShieldCheck, X, LogOut, UserCircle, Loader2 } from "lucide-react";
import { useState } from "react";
import { siteConfig } from "@/site.config";
import { ThemeToggle } from "./theme-toggle";
import { LOCALES, localeLabels, withLocale, type Locale } from "@/lib/i18n";
import { authClient } from "@/lib/auth-client";

type Dict = {
  toggleTheme: string;
};

type NavItem = { label: string; href: string };

export function SiteHeader({ locale, dict }: { locale: Locale; dict: Dict }) {
  const [open, setOpen] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const pathname = usePathname() ?? "/";
  const router = useRouter();
  const { data: session } = authClient.useSession();

  const navItems: NavItem[] = [
    { label: "Mon rôle RGPD", href: `/${locale}/questionnaire` },
    { label: "Se conformer", href: `/${locale}/se-conformer` },
    { label: "Glossaire", href: `/${locale}/glossary` },
  ];

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <header className="border-b sticky top-0 z-40 backdrop-blur bg-background/80 max-w-full">
      <div className="container mx-auto flex h-14 items-center justify-between gap-6 px-4 max-w-full">
        <Link
          href={`/${locale}`}
          className="flex items-center gap-2 font-semibold tracking-tight flex-shrink-0"
        >
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-primary text-primary-foreground shadow-sm">
            <ShieldCheck className="h-4.5 w-4.5" aria-hidden="true" />
          </span>
          {siteConfig.shortName}
        </Link>

        <nav className="hidden lg:flex items-center gap-1 text-sm" aria-label="Navigation principale">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`px-3 py-1.5 rounded-md transition-colors hover:bg-accent hover:text-accent-foreground ${
                isActive(item.href)
                  ? "bg-accent text-accent-foreground font-medium"
                  : "text-muted-foreground"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1 flex-shrink-0">
          {LOCALES.length > 1 && <div className="flex items-center border rounded-md overflow-hidden mr-1">
            {LOCALES.map((l) => (
              <Link
                key={l}
                href={withLocale(pathname, l)}
                className={`px-2.5 py-1 text-xs font-semibold transition-colors ${
                  locale === l
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                }`}
                aria-current={locale === l ? "true" : undefined}
              >
                {localeLabels[l]}
              </Link>
            ))}
          </div>}
          <ThemeToggle label={dict.toggleTheme} />

          {session?.user ? (
            <div className="flex items-center">
              <Link
                href={`/${locale}/profil`}
                title={session.user.email}
                className="flex items-center gap-1.5 px-2 py-1 rounded-md text-xs font-medium text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
              >
                <UserCircle className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline max-w-[110px] truncate">
                  {session.user.displayUsername || session.user.email}
                </span>
              </Link>
              <button
                type="button"
                disabled={signingOut}
                title="Se déconnecter"
                onClick={async () => {
                  setSigningOut(true);
                  await authClient.signOut();
                  router.push(`/${locale}`);
                  router.refresh();
                }}
                className="p-1.5 rounded-md text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors disabled:opacity-60"
              >
                {signingOut ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                ) : (
                  <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </button>
            </div>
          ) : (
            <Link
              href={`/${locale}/login`}
              className="flex items-center gap-1.5 px-2 py-1 rounded-md text-xs font-medium text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
            >
              <UserCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Connexion</span>
            </Link>
          )}

          <button
            className="lg:hidden p-2 rounded-md hover:bg-accent"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          className="lg:hidden border-t bg-background px-4 py-3 flex flex-col gap-1"
          aria-label="Navigation mobile"
        >
          <Link
            href={`/${locale}`}
            className="px-3 py-2 rounded-md text-sm hover:bg-accent"
            onClick={() => setOpen(false)}
          >
            Accueil
          </Link>
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`px-3 py-2 rounded-md text-sm hover:bg-accent ${
                isActive(item.href) ? "bg-accent font-medium" : ""
              }`}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
