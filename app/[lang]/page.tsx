import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ShieldCheck, Compass, ClipboardList, BookOpen, ChevronRight } from "lucide-react";
import { siteConfig } from "@/site.config";
import { LOCALES, hreflangFor } from "@/lib/i18n";
import { getDictionary, hasLocale } from "./dictionaries";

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
  const dict = await getDictionary(lang);
  return {
    metadataBase: new URL(siteConfig.url),
    title: dict.metadata.homeTitle,
    description: dict.metadata.homeDescription,
    alternates: {
      canonical: `${siteConfig.url}/${lang}`,
      languages: hreflangFor(siteConfig.url, "/"),
    },
  };
}

const STATS = [
  { value: "2018", label: "Entrée en application du RGPD (25 mai 2018)" },
  { value: "72h", label: "Délai pour notifier une violation de données à la CNIL (art. 33)" },
  { value: "8", label: "Droits garantis aux personnes concernées (art. 12 à 22)" },
  { value: "20 M€", label: "Plafond maximal de sanction, ou 4 % du CA mondial (art. 83)" },
];

const SECTIONS = [
  {
    icon: Compass,
    color: "text-blue-600 dark:text-blue-400",
    bg: "bg-blue-50 dark:bg-blue-950/40",
    border: "border-blue-100 dark:border-blue-900",
    href: "/questionnaire",
    title: "Quel est votre rôle face au RGPD ?",
    description:
      "Un test rapide pour déterminer si vous êtes responsable de traitement, sous-traitant ou responsables conjoints — et les obligations précises qui en découlent.",
    cta: "Faire le test",
  },
  {
    icon: ClipboardList,
    color: "text-emerald-600 dark:text-emerald-400",
    bg: "bg-emerald-50 dark:bg-emerald-950/40",
    border: "border-emerald-100 dark:border-emerald-900",
    href: "/se-conformer",
    title: "Se conformer, étape par étape",
    description:
      "Un plan d'action personnalisé, organisé par phases (cartographie, registre, droits, sécurité, gouvernance...), avec suivi de votre progression.",
    cta: "Voir mon plan",
  },
  {
    icon: BookOpen,
    color: "text-amber-600 dark:text-amber-400",
    bg: "bg-amber-50 dark:bg-amber-950/40",
    border: "border-amber-100 dark:border-amber-900",
    href: "/glossary",
    title: "Glossaire RGPD",
    description:
      "Les définitions claires des notions clés : DPO, AIPD, sous-traitant, base légale, CNIL, registre des traitements...",
    cta: "Consulter le glossaire",
  },
] as const;

export default async function HomePage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const locale = lang;

  return (
    <main id="main-content" className="overflow-x-hidden">
      {/* Hero */}
      <section className="bg-gradient-to-b from-primary/5 to-background border-b">
        <div className="container mx-auto px-4 py-20 md:py-28">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary mb-6">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              Règlement (UE) 2016/679
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-foreground leading-tight">
              Le <span className="text-primary">RGPD</span>, expliqué simplement
            </h1>
            <p className="mt-6 text-lg md:text-xl text-muted-foreground max-w-2xl">
              Que vous découvriez le sujet ou que vous le pratiquiez déjà : comprenez votre rôle,
              vos obligations, et avancez pas à pas vers la conformité — sans jargon inutile.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={`/${locale}/questionnaire`}
                className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
              >
                Quel est mon rôle ?
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href={`/${locale}/se-conformer`}
                className="inline-flex items-center gap-2 rounded-md border bg-background px-5 py-2.5 text-sm font-medium hover:bg-accent transition-colors"
              >
                Voir le plan d&apos;action
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b relative overflow-hidden bg-gradient-to-b from-muted/40 to-background dark:from-neutral-950 dark:to-background">
        <div
          className="pointer-events-none absolute inset-x-0 -top-24 h-64 opacity-30 dark:opacity-20"
          style={{ background: "radial-gradient(ellipse 70% 60% at 50% 0%, hsl(var(--primary)/0.35), transparent)" }}
          aria-hidden="true"
        />
        <div className="container mx-auto px-4 py-10">
          <dl className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {STATS.map((s) => (
              <div
                key={s.label}
                className="group relative flex flex-col items-center text-center rounded-xl border border-border/50 dark:border-white/10 bg-background/70 dark:bg-neutral-900/50 backdrop-blur-sm p-6 cursor-default transition-all duration-300 hover:scale-105 hover:border-primary/40 hover:shadow-lg"
              >
                <div
                  className="pointer-events-none absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: "radial-gradient(ellipse 80% 60% at 50% 0%, hsl(var(--primary)/0.12), transparent)" }}
                  aria-hidden="true"
                />
                <dt className="relative text-4xl md:text-5xl font-extrabold text-primary tracking-tight tabular-nums">
                  {s.value}
                </dt>
                <dd className="relative mt-2 text-xs text-muted-foreground leading-snug">
                  {s.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Purpose */}
      <section className="container mx-auto px-4 py-16">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">Pourquoi ce site ?</h2>
          <p className="mt-4 text-muted-foreground">
            Le RGPD s&apos;applique dès qu&apos;une organisation traite des données personnelles —
            un client, un salarié, un simple formulaire de contact suffisent. Pourtant ses
            exigences sont souvent perçues comme complexes et réservées aux juristes. CyberGDPR a
            pour mission de les rendre compréhensibles et actionnables, quel que soit votre point
            de départ.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SECTIONS.map((section) => {
            const Icon = section.icon;
            return (
              <Link
                key={section.href}
                href={`/${locale}${section.href}`}
                className={`group flex flex-col gap-4 rounded-xl border ${section.border} ${section.bg} p-6 hover:shadow-md transition-all`}
              >
                <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-background shadow-sm">
                  <Icon className={`h-5 w-5 ${section.color}`} aria-hidden="true" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                    {section.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                    {section.description}
                  </p>
                </div>
                <span className={`text-sm font-medium ${section.color} inline-flex items-center gap-1`}>
                  {section.cta}
                  <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* CTA banner */}
      <section className="container mx-auto px-4 py-16">
        <div className="rounded-2xl border bg-card p-8 md:p-12 text-center max-w-3xl mx-auto">
          <h2 className="text-2xl font-semibold tracking-tight">Prêt à faire le point ?</h2>
          <p className="mt-3 text-muted-foreground">
            Identifiez votre rôle et vos obligations en quelques questions, puis suivez votre
            progression vers la conformité.
          </p>
          <Link
            href={`/${locale}/questionnaire`}
            className="mt-6 inline-flex items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            Quel est mon rôle ?
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}
