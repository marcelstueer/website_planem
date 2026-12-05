import { useEffect } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight, BatteryCharging, Calculator, ClipboardCheck, Coins, FileCheck2, Scale, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SeoSection } from "@/components/SeoSection";
import { SiteImage } from "@/components/SiteImage";
import { ContentSection as Section, FaqList } from "@/components/ServiceSubpage";
import { mobilityFaqs } from "@/lib/mobility-faqs";
import { faqJsonLd, oldAnchorTarget } from "@/lib/service-subpages";
import observationImage from "@/assets/mobility-real.jpg.asset.json";

const TITLE = "Mobilitätskonzepte für Architekten | Stellplätze sparen";
const faqs = mobilityFaqs("uebersicht");
const DESC = "Mobilitätskonzepte senken Baukosten: bis zu 70% weniger Stellplätze, individuelle Nutzeranalyse & Fördermittel für E-Mobilität. Jetzt informieren.";

export const Route = createFileRoute("/leistungen/mobilitaetskonzepte/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { name: "keywords", content: "Mobilitätskonzept Architekten, Stellplatzreduzierung Mobilitätskonzept, Stellplatzschlüssel reduzieren, qualifiziertes Mobilitätskonzept, Stellplatznachweis Baugenehmigung, Ladeinfrastruktur Förderung, Carsharing Bauvorhaben, sozioökonomische Nutzeranalyse" },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Mobilitätskonzepte zur Stellplatzreduzierung",
          serviceType: "Mobilitätskonzept für Bauvorhaben",
          description: DESC,
          provider: { "@type": "ProfessionalService", name: "planem | Ingenieur Marcel Stüer", email: "info@planem.de", address: { "@type": "PostalAddress", streetAddress: "Bohlweg 21", postalCode: "48147", addressLocality: "Münster", addressCountry: "DE" } },
          areaServed: ["Münster", "Münsterland", "Ostwestfalen", "Osnabrücker Land"],
          audience: { "@type": "BusinessAudience", audienceType: "Architekt:innen, Planungsbüros, Bauträger, Kommunen" },
        }),
      },
      faqJsonLd(faqs),
    ],
  }),
  component: MobilityConceptPage,
});

const benefits = [
  { icon: Coins, text: "Weniger Stellplätze = weniger Baukosten – ein Tiefgaragenplatz kostet oft 20.000–40.000 € in der Herstellung." },
  { icon: Scale, text: "Rechtssicher nach Landesbauordnung und kommunaler Stellplatzsatzung." },
  { icon: Users, text: "Individuelle Nutzeranalyse statt Pauschal-Schlüssel." },
  { icon: BatteryCharging, text: "Fördermittel für E-Mobilität von Anfang an mitgedacht." },
];

const teasers = [
  { icon: Calculator, title: "Stellplatzcheck", to: "/leistungen/mobilitaetskonzepte/stellplatzcheck" as const, text: "Zeigt zur Orientierung, welche Spielräume eine Stellplatzsatzung eröffnen kann – am Beispiel der Düsseldorfer Stellplatzsatzung." },
  { icon: Coins, title: "Wirtschaftlichkeit", to: "/leistungen/mobilitaetskonzepte/wirtschaftlichkeit" as const, text: "Der finanzielle Vorteil für Ihr Projekt, mit Rechenbeispiel." },
  { icon: Users, title: "Methodik", to: "/leistungen/mobilitaetskonzepte/methodik" as const, text: "Grundlage jedes Konzepts ist eine sozioökonomische Nutzeranalyse." },
];

const steps = [
  "Erstgespräch & Standortanalyse",
  "Nutzeranalyse (sozioökonomisch + Mobilitätsverhalten im Quartier)",
  "Entwicklung des Maßnahmenpakets (Stellplätze, Sharing, Ladeinfrastruktur, ÖPNV-Anbindung)",
  "Abstimmung mit der Kommune / Nachweis für die Baugenehmigung",
  "Fördermittel-Check",
  "Übergabe des fertigen Mobilitätskonzepts als Teil Ihres Bauantrags",
];

function MobilityConceptPage() {
  const navigate = useNavigate();
  // Alte Sprungmarken der früheren Einzelseite führen auf die neue Unterseite (nur im Browser, nie beim statischen Erzeugen).
  useEffect(() => {
    const target = oldAnchorTarget(window.location.hash);
    if (target) void navigate({ to: target, replace: true });
  }, [navigate]);

  return (
    <>
      <section className="border-b border-border py-16 md:py-24">
        <div className="site-container">
          <nav aria-label="Brotkrumen" className="mb-10 text-sm text-muted-foreground">
            <Link to="/leistungen" className="hover:text-foreground">Leistungen</Link> <span aria-hidden>/</span> <span className="text-foreground">Mobilitätskonzepte</span>
          </nav>
          <div className="grid gap-10 md:grid-cols-[1fr_2.4fr]">
            <p className="eyebrow">Leistung / Mobilität</p>
            <div className="reveal">
              <h1 className="max-w-4xl text-4xl font-extralight leading-[1.08] md:text-6xl">Mobilitätskonzepte für Architekten: Stellplätze reduzieren, Baukosten senken</h1>
              <p className="mt-7 max-w-2xl text-lg leading-8 text-muted-foreground">Mit einem qualifizierten Mobilitätskonzept sparen Sie in vielen Kommunen bis zu 40, in Modellprojekten sogar bis zu 70 Prozent der gesetzlich vorgeschriebenen Kfz-Stellplätze – und damit erhebliche Baukosten für Tiefgaragen und Stellflächen.</p>
              <div className="mt-9 flex flex-wrap gap-3">
                <Button asChild size="lg"><Link to="/kontakt">Kostenlose Erstberatung <ArrowRight /></Link></Button>
                <Button asChild size="lg" variant="outline"><a href="#ablauf">Ablauf ansehen</a></Button>
              </div>
              <p className="mt-5 text-sm"><Link to="/leistungen/mobilitaetskonzepte/stellplatzcheck" className="text-muted-foreground underline underline-offset-4 hover:text-primary">Stellplatzcheck ausprobieren</Link></p>
            </div>
          </div>
          <ul className="mt-16 grid border-y border-border sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map(({ icon: Icon, text }, i) => (
              <li key={text} className={`py-7 sm:px-6 ${i > 0 ? "border-t sm:border-t-0 sm:border-l" : ""} ${i === 2 ? "sm:border-l-0 sm:border-t lg:border-t-0 lg:border-l" : ""} ${i === 3 ? "sm:border-t lg:border-t-0" : ""}`}>
                <Icon className="size-6 text-primary" strokeWidth={1.25} aria-hidden />
                <p className="mt-5 text-sm leading-6">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Section id="grundlagen" label="01 / Grundlagen" title="Warum ein Mobilitätskonzept?">
        <div className="max-w-2xl space-y-5 leading-8 text-muted-foreground">
          <p>Ein Mobilitätskonzept beschreibt, wie die künftigen Nutzer:innen eines Gebäudes oder Quartiers mobil sein werden – und welche baulichen und organisatorischen Maßnahmen dafür nötig sind. Immer mehr Kommunen akzeptieren oder verlangen ein qualifiziertes Mobilitätskonzept als Teil des <strong className="font-medium text-foreground">Stellplatznachweises in der Baugenehmigung</strong>. Wer das Mobilitätskonzept früh in den Entwurf integriert, gewinnt Fläche, Gestaltungsspielraum und Wirtschaftlichkeit – bei gleichzeitig höherer Aufenthaltsqualität im Außenraum.</p>
          <p className="text-xs">Quelle: <a className="underline hover:text-foreground" href="https://www.bbsr.bund.de/BBSR/DE/forschung/programme/zb/Auftragsforschung/2NachhaltigesBauenBauqualitaet/2015/stellplatzsatzungen/Endbericht.pdf" target="_blank" rel="noopener noreferrer">BBSR – Untersuchung von Stellplatzsatzungen (Endbericht)</a></p>
        </div>
      </Section>

      <Section label="02 / Vertiefung" title="Mehr zu einzelnen Themen" muted>
        <ul className="grid gap-px border border-border bg-border md:grid-cols-3">
          {teasers.map(({ icon: Icon, title, text, to }) => (
            <li key={to} className="bg-background">
              <Link to={to} className="group flex h-full flex-col p-7 transition-colors hover:bg-secondary/60">
                <Icon className="size-6 text-primary" strokeWidth={1.25} aria-hidden />
                <h3 className="mt-6 text-xl font-medium group-hover:text-primary">{title}</h3>
                <p className="mt-3 flex-1 text-sm leading-6 text-muted-foreground">{text}</p>
                <span className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-primary">Mehr erfahren <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden /></span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="foerderung" label="03 / Förderung" title="Fördermittel, mitgedacht">
        <div className="grid gap-px border border-border bg-border md:grid-cols-2">
          <div className="bg-background p-7">
            <h3 className="font-medium">Bund: Ladeinfrastruktur in Mehrparteienhäusern</h3>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">Förderprogramm des Bundesministeriums für Verkehr (BMV) mit bis zu 500 Millionen Euro bundesweit für private Ladepunkte in Bestandsgebäuden, Start April 2026.</p>
          </div>
          <div className="bg-background p-7">
            <h3 className="font-medium">Länder: progres.nrw, Charge@BW & Co.</h3>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">Landesprogramme ergänzen die Bundesförderung – etwa Charge@BW mit bis zu 2.500 € je Ladepunkt. Die Konditionen unterscheiden sich je nach Bundesland.</p>
          </div>
        </div>
        <p className="mt-8 max-w-2xl leading-8 text-muted-foreground">Wir behalten die Förderlandschaft laufend im Blick und zeigen Ihnen, welche Programme für Ihr Projekt infrage kommen – so wird die <strong className="font-medium text-foreground">Ladeinfrastruktur-Förderung</strong> Teil der Planung statt nachträglicher Aufwand.</p>
        <p className="mt-4 text-xs text-muted-foreground">Quelle: <a className="underline hover:text-foreground" href="https://www.solarserver.de/2026/03/27/500-mio-euro-fuer-ladepunkte-neue-foerderung-fuer-mehrparteienhaeuser-startet/" target="_blank" rel="noopener noreferrer">BMV, Masterplan Ladeinfrastruktur 2030 (via solarserver.de)</a></p>
      </Section>

      <Section id="ablauf" label="04 / Ablauf" title="In sechs Schritten zum genehmigungsfähigen Konzept" muted>
        <ol className="grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s} className="bg-background p-6">
              <span className="font-mono text-sm text-primary">{String(i + 1).padStart(2, "0")}</span>
              <p className="mt-4 leading-7">{s}</p>
            </li>
          ))}
        </ol>
        <p className="mt-6 flex items-center gap-2 text-sm text-muted-foreground"><FileCheck2 className="size-4 text-primary" strokeWidth={1.25} /> Ergebnis: ein fertiges Mobilitätskonzept als Bestandteil Ihres Bauantrags.</p>
      </Section>

      <Section label="05 / FAQ" title="Häufige Fragen zum Mobilitätskonzept">
        <FaqList faqs={faqs} />
      </Section>

      <section className="py-20 md:py-28">
        <div className="site-container flex flex-col justify-between gap-8 border-t border-border pt-10 md:flex-row md:items-end">
          <div>
            <ClipboardCheck className="size-6 text-primary" strokeWidth={1.25} />
            <h2 className="mt-5 max-w-3xl text-3xl font-light leading-tight md:text-4xl">Lassen Sie uns gemeinsam prüfen, wie viele Stellplätze – und damit Baukosten – sich bei Ihrem Projekt einsparen lassen.</h2>
            <p className="mt-5 text-sm text-muted-foreground">Weitere Themen: <Link to="/leistungen" className="underline hover:text-foreground">alle Leistungen inkl. Energieeffizienzberatung</Link></p>
          </div>
          <Button asChild size="lg"><Link to="/kontakt">Termin vereinbaren <ArrowRight /></Link></Button>
        </div>
      </section>
<section className="py-20 md:py-28"><div className="site-container"><div className="grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-center"><SiteImage imageKey="aktuelles.observation" fallback={observationImage.url} alt="Baustellensituation mit markierter Radverkehrsführung in Münster" loading="lazy" width={1400} height={1000} className="aspect-[7/4] w-full object-cover" /><figcaption className="text-lg font-light leading-8 text-muted-foreground">So sieht es leider oft aus: Baustellen, eingeschränkte Radführungen und unattraktive Infrastruktur prägen vielerorts den Alltag. Doch statt diese Zustände einfach hinzunehmen, setzen wir genau hier an: Gemeinsam mit unseren Kunden und Partnern zu analysieren, Lösungen zu entwickeln, damit Konzepte entstehen, die nicht nur besser und sicherer sind, sondern durch sorgfältige Planung schnell umgesetzt werden und langfristig Mehrwert schaffen.</figcaption></div></div></section>
      <SeoSection />
    </>
  );
}
