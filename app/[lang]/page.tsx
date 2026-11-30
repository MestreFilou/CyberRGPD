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

const PRINCIPLES = [
  "Licéité, loyauté et transparence",
  "Limitation des finalités",
  "Minimisation des données",
  "Exactitude",
  "Limitation de la conservation",
  "Intégrité et confidentialité",
  "Responsabilité (accountability)",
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
    color: "text-emerald-700 dark:text-emerald-400",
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
    color: "text-amber-700 dark:text-amber-400",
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
      <section className="relative isolate overflow-hidden bg-[#0b1a4a] text-white">
        <div
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(60rem 36rem at 85% 10%, rgba(59,111,255,.45), transparent 65%), radial-gradient(40rem 30rem at 0% 110%, rgba(20,184,220,.22), transparent 65%)",
          }}
          aria-hidden="true"
        />
        <div className="container mx-auto grid items-center gap-12 px-4 py-16 md:py-24 lg:grid-cols-[1.15fr_1fr]">
          <div className="rise max-w-2xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm font-medium">
              <ShieldCheck className="h-4 w-4 text-amber-300" aria-hidden="true" />
              Règlement (UE) 2016/679
            </div>
            <h1 className="text-4xl font-bold leading-[1.08] tracking-tight md:text-5xl lg:text-6xl">
              Le <span className="text-amber-300">RGPD</span>, expliqué simplement
            </h1>
            <p className="mt-6 text-lg text-blue-100 md:text-xl">
              Que vous découvriez le sujet ou que vous le pratiquiez déjà : comprenez votre rôle,
              vos obligations, et avancez pas à pas vers la conformité, sans jargon inutile.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={`/${locale}/questionnaire`}
                className="inline-flex items-center gap-2 rounded-lg bg-amber-300 px-5 py-3 text-sm font-semibold text-[#0b1a4a] shadow-lg transition hover:-translate-y-0.5 hover:bg-amber-200"
              >
                Quel est mon rôle ?
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href={`/${locale}/se-conformer`}
                className="inline-flex items-center gap-2 rounded-lg border border-white/30 bg-white/5 px-5 py-3 text-sm font-semibold transition hover:bg-white/15"
              >
                Voir le plan d&apos;action
              </Link>
            </div>
          </div>

          <div className="rise relative" style={{ animationDelay: "120ms" }}>
            <svg
              viewBox="0 0 400 400"
              className="orbit pointer-events-none absolute -inset-10 -z-10 m-auto hidden h-[130%] w-[130%] -translate-y-[6%] opacity-25 lg:block"
              aria-hidden="true"
            >
              <circle cx="200" cy="200" r="185" fill="none" stroke="white" strokeOpacity=".35" strokeDasharray="2 8" />
              <circle cx="200" cy="200" r="150" fill="none" stroke="white" strokeOpacity=".25" />
            </svg>
            <div className="rounded-2xl border border-white/15 bg-white/10 p-6 shadow-2xl backdrop-blur-md md:p-7">
              <p className="text-xs font-semibold uppercase tracking-widest text-amber-300">Article 5</p>
              <h2 className="mt-1 text-xl font-semibold">Les 7 principes à retenir</h2>
              <ol className="mt-5 grid gap-2.5">
                {PRINCIPLES.map((p, i) => (
                  <li key={p} className="flex items-center gap-3 text-sm text-blue-50">
                    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-md bg-white/15 text-xs font-semibold tabular-nums">
                      {i + 1}
                    </span>
                    {p}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b bg-card">
        <div className="container mx-auto px-4 py-10">
          <dl className="grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-4">
            {STATS.map((s) => (
              <div key={s.label} className="flex flex-col border-l-2 border-primary/40 pl-4">
                <dt className="order-2 mt-1 text-sm leading-snug text-muted-foreground">{s.label}</dt>
                <dd className="order-1 text-3xl font-bold tracking-tight text-primary tabular-nums md:text-4xl">
                  {s.value}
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
                className={`group flex flex-col gap-4 rounded-xl border ${section.border} ${section.bg} p-6 transition-all hover:-translate-y-1 hover:shadow-lg`}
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
        <div className="rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/10 via-card to-card p-8 md:p-12 text-center max-w-4xl mx-auto">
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
