import type { ReactNode } from "react";
import { Link, useLocation, type LinkProps } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { VOICE } from "@/lib/voice";
import type { Faq } from "@/lib/mobility-faqs";
import { nextPage, samePath } from "@/lib/service-subpages";

export type ServiceNavItem = { label: string; to: NonNullable<LinkProps["to"]> };

/** Nummerierter Inhaltsabschnitt, wie auf den Leistungsseiten üblich. */
export function ContentSection({ id, label, title, children, muted }: { id?: string; label: string; title: string; children: ReactNode; muted?: boolean }) {
  return (
    <section {...(id ? { id } : {})} className={`scroll-mt-24 py-16 md:py-24 ${muted ? "bg-secondary/60" : ""}`}>
      <div className="site-container grid gap-10 border-t border-border pt-8 md:grid-cols-[1fr_2.4fr]">
        <p className="eyebrow">{label}</p>
        <div>
          <h2 className="max-w-3xl text-3xl font-light leading-tight md:text-5xl">{title}</h2>
          <div className="mt-8">{children}</div>
        </div>
      </div>
    </section>
  );
}

export function FaqList({ faqs }: { faqs: readonly Faq[] }) {
  return (
    <Accordion type="single" collapsible className="border-t border-border">
      {faqs.map((f, i) => (
        <AccordionItem key={f.q} value={`f${i}`}>
          <AccordionTrigger className="text-left text-base font-medium">{f.q}</AccordionTrigger>
          <AccordionContent className="leading-7 text-muted-foreground">{f.a}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}

/** Kleine Unternavigation einer Leistung; am Handy seitlich wischbar. */
export function ServiceSubNav({ pages, ariaLabel }: { pages: readonly ServiceNavItem[]; ariaLabel: string }) {
  const pathname = useLocation({ select: (l) => l.pathname });
  return (
    <nav aria-label={ariaLabel} className="-mx-5 overflow-x-auto px-5 md:mx-0 md:px-0">
      <ul className="flex min-w-max gap-1 border-b border-border">
        {pages.map((p) => {
          const active = samePath(p.to, pathname);
          return (
            <li key={p.to}>
              <Link
                to={p.to}
                activeOptions={{ exact: true }}
                {...(active ? { "aria-current": "page" as const } : {})}
                className={`-mb-px block whitespace-nowrap border-b-2 px-4 py-3 text-sm transition-colors ${active ? "border-primary font-medium text-foreground" : "border-transparent text-muted-foreground hover:text-primary"}`}
              >
                {p.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

/**
 * Rahmen für Unterseiten einer Leistung: Brotkrumen, Unternavigation, Überschrift,
 * am Ende „Weiter mit …" und der Knopf „Gespräch anfragen".
 */
export function ServiceSubpage({ parent, pages, current, eyebrow, title, intro, children }: {
  parent: ServiceNavItem;
  pages: readonly ServiceNavItem[];
  current: string;
  eyebrow: string;
  title: string;
  intro?: string;
  children: ReactNode;
}) {
  const here = pages.find((p) => samePath(p.to, current));
  const next = nextPage(pages, current);
  return (
    <>
      <section className="border-b border-border pt-12 md:pt-16">
        <div className="site-container">
          <nav aria-label="Brotkrumen" className="text-sm text-muted-foreground">
            <Link to="/leistungen" className="hover:text-foreground">Leistungen</Link> <span aria-hidden>/</span>{" "}
            <Link to={parent.to} className="hover:text-foreground">{parent.label}</Link> <span aria-hidden>/</span>{" "}
            <span className="text-foreground" aria-current="page">{here?.label ?? title}</span>
          </nav>
          <div className="mt-10 grid gap-10 pb-12 md:grid-cols-[1fr_2.4fr] md:pb-16">
            <p className="eyebrow">{eyebrow}</p>
            <div className="reveal min-w-0">
              <h1 className="max-w-4xl hyphens-auto break-words text-3xl font-extralight leading-[1.1] sm:text-4xl md:text-6xl" lang="de">{title}</h1>
              {intro ? <p className="mt-7 max-w-2xl text-lg leading-8 text-muted-foreground">{intro}</p> : null}
            </div>
          </div>
          <ServiceSubNav pages={pages} ariaLabel={`${parent.label}: Unterseiten`} />
        </div>
      </section>

      {children}

      <section className="py-16 md:py-24">
        <div className="site-container flex flex-col justify-between gap-8 border-t border-border pt-10 md:flex-row md:items-end">
          <div>
            {next ? (
              <>
                <p className="eyebrow">Weiter mit</p>
                <Link to={next.to} className="group mt-4 inline-flex items-center gap-3 text-3xl font-light leading-tight hover:text-primary md:text-4xl">
                  {samePath(next.to, parent.to) ? `${parent.label}: ${next.label}` : next.label}
                  <ArrowRight className="size-6 shrink-0 text-primary transition-transform group-hover:translate-x-1" strokeWidth={1.25} aria-hidden />
                </Link>
              </>
            ) : null}
            <p className="mt-5 max-w-xl text-sm leading-6 text-muted-foreground">{VOICE.erstgespraech}</p>
          </div>
          <Button asChild size="lg"><Link to="/kontakt">Gespräch anfragen <ArrowRight /></Link></Button>
        </div>
      </section>
    </>
  );
}
