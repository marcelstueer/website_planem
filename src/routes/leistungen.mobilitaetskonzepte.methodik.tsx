import { createFileRoute } from "@tanstack/react-router";
import { BatteryCharging, Bike, Car, MonitorSmartphone } from "lucide-react";
import { ServiceSubpage } from "@/components/ServiceSubpage";
import { MOBILITY_PAGES, MOBILITY_PARENT, subpageHead } from "@/lib/service-subpages";

const PATH = "/leistungen/mobilitaetskonzepte/methodik";
const TITLE = "Methodik: Nutzeranalyse im Mobilitätskonzept | planem";
const DESC = "Grundlage jedes Mobilitätskonzepts ist eine sozioökonomische Nutzeranalyse. Daraus ergeben sich der tatsächliche Stellplatzbedarf und passende Bausteine.";

export const Route = createFileRoute("/leistungen/mobilitaetskonzepte/methodik")({
  head: () => subpageHead({ title: TITLE, description: DESC, crumbs: [MOBILITY_PARENT, { label: "Methodik", to: PATH }] }),
  component: MethodikPage,
});

const modules = [
  { icon: Bike, title: "Lastenrad-Stellplätze und Verleihsysteme", text: "Flächen und Sharing-Angebote für Einkauf, Kinder und Transport – ein echter Ersatz für den Zweitwagen." },
  { icon: Car, title: "Carsharing-Stationen", text: "Fest in das Bauvorhaben eingebunden oder über einen Kooperationspartner organisiert." },
  { icon: MonitorSmartphone, title: "Digitale ÖPNV-Infoscreens", text: "Echtzeit-Abfahrten im Eingangsbereich machen den Umstieg auf Bus und Bahn selbstverständlich." },
  { icon: BatteryCharging, title: "E-Ladeinfrastruktur", text: "Anzahl und Dimensionierung der Ladepunkte – privat und besucherzugänglich, inklusive Lastmanagement." },
  { icon: Bike, title: "Fahrradabstellanlagen", text: "Ausreichende Anzahl, hoher Komfort, ebenerdige Erreichbarkeit und wirksamer Diebstahlschutz." },
];

function FunnelDiagram() {
  const inputs = ["Haushaltsgröße", "Einkommen", "Altersstruktur", "Pkw-Besitzquote", "ÖPNV-Lage"];
  return (
    <svg viewBox="0 0 640 300" role="img" aria-label="Schema Nutzeranalyse Mobilitätskonzept: sozioökonomische Daten werden zum tatsächlichen Stellplatzbedarf verdichtet" className="w-full text-foreground">
      <defs>
        <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="currentColor" strokeOpacity=".07" /></pattern>
      </defs>
      <rect width="640" height="300" fill="url(#grid)" />
      {inputs.map((t, i) => (
        <g key={t}>
          <rect x="12" y={20 + i * 54} width="150" height="34" fill="none" stroke="currentColor" strokeOpacity=".5" />
          <text x="87" y={42 + i * 54} textAnchor="middle" fontSize="12" fill="currentColor">{t}</text>
          <line x1="162" y1={37 + i * 54} x2="250" y2={150} stroke="currentColor" strokeOpacity=".35" strokeDasharray="3 3" />
        </g>
      ))}
      <path d="M250 60 L410 120 L410 180 L250 240 Z" fill="none" stroke="var(--color-primary)" strokeWidth="1.5" />
      <text x="330" y="146" textAnchor="middle" fontSize="12" fill="currentColor">Nutzer-</text>
      <text x="330" y="162" textAnchor="middle" fontSize="12" fill="currentColor">analyse</text>
      <line x1="410" y1="150" x2="470" y2="150" stroke="var(--color-primary)" strokeWidth="1.5" />
      <path d="M464 145 L472 150 L464 155" fill="none" stroke="var(--color-primary)" strokeWidth="1.5" />
      <rect x="476" y="110" width="152" height="80" fill="none" stroke="var(--color-primary)" strokeWidth="1.5" />
      <text x="552" y="144" textAnchor="middle" fontSize="12" fill="currentColor">tatsächlicher</text>
      <text x="552" y="162" textAnchor="middle" fontSize="12" fill="currentColor">Stellplatzbedarf</text>
    </svg>
  );
}

function MethodikPage() {
  return (
    <ServiceSubpage parent={MOBILITY_PARENT} pages={MOBILITY_PAGES} current={PATH} eyebrow="Mobilitätskonzepte / Methodik" title="Unsere Methodik: die Nutzeranalyse">
      <section className="py-16 md:py-24">
        <div className="site-container">
        <div className="max-w-2xl space-y-5 leading-8 text-muted-foreground">
          <p>Grundlage jedes Konzepts ist eine <strong className="font-medium text-foreground">sozioökonomische Nutzeranalyse</strong>. Haushaltsgröße, Einkommensstruktur, Altersverteilung und die Pkw-Besitzquote im Quartier fließen gemeinsam mit der Lage und dem ÖPNV-Angebot in die Bedarfsermittlung ein.</p>
          <p>Daraus ergibt sich, wie viele Stellplätze tatsächlich benötigt werden und welche besonderen Erfordernisse bestehen – etwa für Familien, Senior:innen oder gewerbliche Nutzungen.</p>
        </div>
        <figure className="mt-10 border border-border bg-background p-4 md:p-6">
          <FunnelDiagram />
          <figcaption className="mt-3 text-xs text-muted-foreground">Schema: Daten rein – Bedarf raus.</figcaption>
        </figure>
        <h2 className="mt-12 text-2xl font-light md:text-3xl">Mögliche Bausteine je nach Analyseergebnis</h2>
        <ul className="mt-6 grid gap-px border border-border bg-border sm:grid-cols-2">
          {modules.map(({ icon: Icon, title, text }) => (
            <li key={title} className="bg-background p-6">
              <Icon className="size-5 text-primary" strokeWidth={1.25} aria-hidden />
              <h3 className="mt-4 font-medium">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{text}</p>
            </li>
          ))}
        </ul>
        </div>
      </section>
    </ServiceSubpage>
  );
}
