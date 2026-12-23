import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { filterProgramme, foerderprogramme, KONTAKT_SEGMENT, quelleDomain, THEMEN, ZIELGRUPPEN, type FoerderThema, type FoerderZielgruppe } from "@/lib/foerderprogramme";

const TITLE = "Förderprogramme für Mobilität und Energieeffizienz | planem";
const DESC = "Aktuelle Förderprogramme für Kommunen, Unternehmen und Bauherren: Ladeinfrastruktur, Mobilitätsmanagement, Heizung und Energieeffizienz – mit Eckdaten, Quelle und Unterstützung durch planem.";

export const Route = createFileRoute("/aktuelles/foerderprogramme")({
  validateSearch: (search: Record<string, unknown>): { q?: string; zielgruppe?: string; thema?: string } => ({
    ...(typeof search["q"] === "string" ? { q: search["q"] } : {}),
    ...(typeof search["zielgruppe"] === "string" ? { zielgruppe: search["zielgruppe"] } : {}),
    ...(typeof search["thema"] === "string" ? { thema: search["thema"] } : {}),
  }),
  head: () => ({ meta: [
    { title: TITLE }, { name: "description", content: DESC },
    { property: "og:title", content: TITLE }, { property: "og:description", content: DESC },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: FoerderprogrammePage,
});

function Chips<T extends string>({ label, options, value, onChange }: { label: string; options: { id: T; label: string }[]; value: T | "alle"; onChange: (v: T | "alle") => void }) {
  const all: { id: T | "alle"; label: string }[] = [{ id: "alle", label: "Alle" }, ...options];
  return <div role="group" aria-label={label} className="flex flex-wrap items-center gap-2">
    <span className="mr-2 w-full text-sm font-semibold sm:w-24">{label}</span>
    {all.map((o) => {
      const active = o.id === value;
      return <button key={o.id} type="button" aria-pressed={active} onClick={() => onChange(o.id)}
        className={`border px-4 py-2 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${active ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background hover:border-primary hover:text-primary"}`}>{o.label}</button>;
    })}
  </div>;
}

function FoerderprogrammePage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const zielgruppe = ZIELGRUPPEN.find((z) => z.id === search.zielgruppe)?.id ?? "alle";
  const thema = THEMEN.find((t) => t.id === search.thema)?.id ?? "alle";
  const suchbegriff = search.q ?? "";
  const setZielgruppe = (value: FoerderZielgruppe | "alle") => { void navigate({ search: (prev) => { const { zielgruppe: _old, ...rest } = prev; return { ...rest, ...(value === "alle" ? {} : { zielgruppe: value }) }; }, replace: true, resetScroll: false }); };
  const setThema = (value: FoerderThema | "alle") => { void navigate({ search: (prev) => { const { thema: _old, ...rest } = prev; return { ...rest, ...(value === "alle" ? {} : { thema: value }) }; }, replace: true, resetScroll: false }); };
  const list = filterProgramme(foerderprogramme, zielgruppe, thema, suchbegriff);
  return <>
    <section className="bg-ink py-20 text-ink-foreground md:py-28"><div className="site-container grid gap-10 md:grid-cols-[1fr_2fr]">
      <p className="eyebrow !text-brand-light">Aktuelles</p>
      <div className="min-w-0"><h1 className="max-w-4xl text-4xl font-extralight leading-[1.05] sm:text-5xl md:text-7xl">Förderprogramme</h1>
        <p className="mt-7 max-w-2xl text-lg font-light leading-8 text-ink-muted">Welche Förderung passt zu Ihrem Vorhaben? Hier finden Sie aktuelle Programme für Mobilität und Energieeffizienz – jeweils mit Ihrer Ausgangslage, unserer Unterstützung, Ihrem Vorteil und den wichtigsten Eckdaten.</p></div>
    </div></section>
    <section className="py-16 md:py-20"><div className="site-container">
      <div className="grid gap-4 border border-border bg-secondary p-5 md:p-6">
        <div className="grid gap-2">
          <Label htmlFor="foerderprogramme-suche">Suchbegriff</Label>
          <Input id="foerderprogramme-suche" type="search" placeholder="Zum Beispiel Ladeinfrastruktur oder Heizung" value={suchbegriff}
            onChange={(event) => { const q = event.target.value; void navigate({ search: (prev) => { const { q: _old, ...rest } = prev; return { ...rest, ...(q ? { q } : {}) }; }, replace: true, resetScroll: false }); }} className="max-w-xl bg-background" />
        </div>
        <Chips label="Zielgruppe" options={ZIELGRUPPEN} value={zielgruppe} onChange={setZielgruppe} />
        <Chips label="Thema" options={THEMEN} value={thema} onChange={setThema} />
      </div>
      <p className="mt-5 text-sm text-muted-foreground" aria-live="polite">{list.length === 1 ? "1 Programm" : `${list.length} Programme`}</p>
      {list.length === 0 ? (
        <div className="mt-5 border border-border bg-secondary p-8"><p className="text-lg font-light">Zu dieser Auswahl ist derzeit kein Programm eingetragen.</p></div>
      ) : (
        <ul className="mt-5 grid gap-8">
          {list.map((p) => <li key={p.id} id={p.id} className="scroll-mt-24 border border-border bg-background p-6 md:p-10">
            {p.neu && <span className="mb-4 inline-flex border border-primary px-3 py-1 text-xs font-semibold uppercase tracking-[.16em] text-primary">Neu</span>}
            <h2 className="max-w-4xl text-2xl font-light leading-tight md:text-3xl">{p.titel}</h2>
            <div className="mt-6 grid gap-8 lg:grid-cols-[1.4fr_1fr]">
              <div className="space-y-4 leading-7 text-muted-foreground">
                <p><strong className="font-semibold text-foreground">Ihre Situation:</strong> {p.situation}</p>
                <p><strong className="font-semibold text-foreground">Wobei planem hilft:</strong> {p.hilfe}</p>
                <p><strong className="font-semibold text-foreground">Ihr Vorteil:</strong> {p.vorteil}</p>
              </div>
              <div className="border-l-4 border-primary bg-secondary p-5">
                <h3 className="text-sm font-semibold uppercase tracking-[.16em]">Eckdaten</h3>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6">{p.eckdaten.map((e) => <li key={e}>{e}</li>)}</ul>
              </div>
            </div>
            <p className="mt-6 flex flex-wrap gap-x-6 gap-y-1 text-sm text-muted-foreground">
              <span>Quelle: <a href={p.quelleUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-semibold text-primary hover:underline">{quelleDomain(p.quelleUrl)} <ArrowUpRight className="size-4" /></a></span>
              <span>Stand: {p.stand}</span>
            </p>
            <Button asChild className="mt-6 h-auto whitespace-normal py-3 text-left">
              <Link to="/kontakt" search={{ anliegen: `Förderprogramm: ${p.titel}`, zielgruppe: KONTAKT_SEGMENT[p.zielgruppen[0] ?? "unternehmen"], check: undefined }}>Förderfähigkeit kurz prüfen lassen <ArrowUpRight /></Link>
            </Button>
            <p className="mt-3 text-xs text-muted-foreground">Allgemeine Information ohne Gewähr. Maßgeblich sind die Richtlinie und der Fördergeber.</p>
          </li>)}
        </ul>
      )}
      <div className="mt-12 flex flex-wrap items-center gap-4"><p className="text-muted-foreground">Sie sind nicht sicher, welches Programm passt?</p><Button asChild><Link to="/kontakt">Gespräch anfragen <ArrowUpRight /></Link></Button></div>
    </div></section>
  </>;
}
