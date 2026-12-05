import type { Faq } from "./mobility-faqs";

/** Adresse für absolute Verweise in strukturierten Daten (Brotkrumen). */
export const SITE_URL = "https://planem.lovable.app";

export type SubpageLink = { label: string; to: string };

/** Unterseiten einer Leistung: Übersicht zuerst, danach die Unterseiten in Lesereihenfolge. */
export const MOBILITY_PAGES = [
  { label: "Übersicht", to: "/leistungen/mobilitaetskonzepte" },
  { label: "Stellplatzcheck", to: "/leistungen/mobilitaetskonzepte/stellplatzcheck" },
  { label: "Wirtschaftlichkeit", to: "/leistungen/mobilitaetskonzepte/wirtschaftlichkeit" },
  { label: "Methodik", to: "/leistungen/mobilitaetskonzepte/methodik" },
] as const;

export const MOBILITY_PARENT = { label: "Mobilitätskonzepte", to: "/leistungen/mobilitaetskonzepte" } as const;

/** Alte Sprungmarken der früheren Einzelseite und ihre neue Unterseite. */
export const MOBILITY_OLD_ANCHORS = {
  stellplatzcheck: "/leistungen/mobilitaetskonzepte/stellplatzcheck",
  kostenvorteile: "/leistungen/mobilitaetskonzepte/wirtschaftlichkeit",
  methodik: "/leistungen/mobilitaetskonzepte/methodik",
} as const;

export function oldAnchorTarget(hash: string) {
  const key = hash.replace(/^#/, "");
  return key in MOBILITY_OLD_ANCHORS ? MOBILITY_OLD_ANCHORS[key as keyof typeof MOBILITY_OLD_ANCHORS] : null;
}

/** Vergleicht Adressen ohne abschließenden Schrägstrich. */
export function samePath(a: string, b: string): boolean {
  const norm = (p: string) => (p.length > 1 ? p.replace(/\/+$/, "") : p);
  return norm(a) === norm(b);
}

/** Nächste Seite in der Reihenfolge; nach der letzten geht es zurück zur Übersicht. */
export function nextPage<T extends SubpageLink>(pages: readonly T[], current: string): T | undefined {
  const at = pages.findIndex((p) => samePath(p.to, current));
  return at < 0 ? undefined : pages[(at + 1) % pages.length];
}

export function faqJsonLd(faqs: readonly Faq[]) {
  return {
    type: "application/ld+json",
    children: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    }),
  };
}

/** Kopfangaben einer Unterseite: Titel, Beschreibung, og-Angaben, Brotkrumen und FAQ nur, wenn sie dort sichtbar stehen. */
export function subpageHead(opts: { title: string; description: string; crumbs: readonly SubpageLink[]; faqs?: readonly Faq[] }) {
  const crumbs = [{ label: "Leistungen", to: "/leistungen" }, ...opts.crumbs];
  return {
    meta: [
      { title: opts.title },
      { name: "description", content: opts.description },
      { property: "og:title", content: opts.title },
      { property: "og:description", content: opts.description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.label, item: `${SITE_URL}${c.to}` })),
        }),
      },
      ...(opts.faqs && opts.faqs.length > 0 ? [faqJsonLd(opts.faqs)] : []),
    ],
  };
}
