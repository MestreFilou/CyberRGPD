"use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronRight, Search } from "lucide-react";

type Term = { slug: string; title: string; description?: string };

/** Ignore la casse et les accents : « legale » trouve « légale ». */
const normalize = (s: string) =>
  s.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();

export function GlossaryList({ terms, basePath }: { terms: Term[]; basePath: string }) {
  const [query, setQuery] = useState("");
  const q = normalize(query.trim());
  const visible = terms.filter((t) => normalize(`${t.title} ${t.description ?? ""}`).includes(q));

  return (
    <>
      <div className="relative mt-8 max-w-md">
        <Search
          className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
          aria-hidden="true"
        />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Rechercher un terme : DPO, AIPD…"
          aria-label="Rechercher dans le glossaire"
          className="w-full rounded-lg border border-input bg-card py-2.5 pl-10 pr-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/40"
        />
      </div>
      <p className="mt-3 text-sm text-muted-foreground" role="status">
        {visible.length === 0
          ? "Aucun terme ne correspond."
          : `${visible.length} terme${visible.length > 1 ? "s" : ""}`}
      </p>
      <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((t) => (
          <li key={t.slug}>
            <Link
              href={`${basePath}/${t.slug}`}
              className="group flex h-full flex-col rounded-xl border bg-card p-5 transition-all hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-md"
            >
              <h2 className="font-semibold group-hover:text-primary">{t.title}</h2>
              {t.description && (
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{t.description}</p>
              )}
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary">
                Lire la définition
                <ChevronRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
