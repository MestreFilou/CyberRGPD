import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { LOCALES, hasLocale } from "@/lib/i18n";
import { staticPageMetadata } from "@/lib/metadata";
import { roleContent, vigilanceItems } from "@/lib/compliance/results-content";
import type { Role } from "@/lib/compliance/types";
import { PersonalizedSections } from "./personalized-sections";

type Params = { lang: string; role: string };

const ROLES: Role[] = [
  "responsable-traitement",
  "sous-traitant",
  "responsables-conjoints",
  "non-concerne",
];

function isRole(value: string): value is Role {
  return (ROLES as string[]).includes(value);
}

export async function generateStaticParams() {
  return LOCALES.flatMap((lang) => ROLES.map((role) => ({ lang, role })));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { lang, role } = await params;
  if (!hasLocale(lang) || !isRole(role)) return {};
  const content = roleContent[role];
  return staticPageMetadata({
    lang,
    path: `/resultats/${role}`,
    title: content.title,
    description: content.headline,
  });
}

export default async function ResultatPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { lang, role } = await params;
  if (!hasLocale(lang) || !isRole(role)) notFound();
  const content = roleContent[role];

  return (
    <main className="container mx-auto max-w-2xl px-4 py-16">
      <h1 className="text-2xl font-semibold">{content.title}</h1>
      <p className="mt-2 text-lg text-muted-foreground">{content.headline}</p>

      <div className="mt-8 grid gap-4">
        {content.intro.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>

      {content.obligations.map((section) => (
        <div key={section.heading} className="mt-8">
          <h2 className="mb-2 text-lg font-semibold">{section.heading}</h2>
          <div className="grid gap-2 text-muted-foreground">
            {section.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>
      ))}

      <div className="mt-8">
        <PersonalizedSections role={role} locale={lang} />
      </div>

      <div className="mt-8">
        <h2 className="mb-2 text-lg font-semibold">Points de vigilance</h2>
        <ul className="list-disc space-y-1 pl-5 text-muted-foreground">
          {vigilanceItems.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>

      <p className="mt-8 text-sm text-muted-foreground">
        <Link href={`/${lang}/questionnaire`} className="underline">
          Refaire le test
        </Link>
      </p>
    </main>
  );
}
