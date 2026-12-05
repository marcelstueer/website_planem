import { createFileRoute } from "@tanstack/react-router";
import { ContentSection, FaqList, ServiceSubpage } from "@/components/ServiceSubpage";
import { mobilityFaqs } from "@/lib/mobility-faqs";
import { MOBILITY_PAGES, MOBILITY_PARENT, subpageHead } from "@/lib/service-subpages";

const PATH = "/leistungen/mobilitaetskonzepte/wirtschaftlichkeit";
const TITLE = "Wirtschaftlichkeit von Mobilitätskonzepten | planem";
const DESC = "Rechenbeispiel zum finanziellen Vorteil: wie ein qualifiziertes Mobilitätskonzept die Zahl der geforderten Stellplätze und damit Baukosten senken kann.";
const faqs = mobilityFaqs("wirtschaftlichkeit");

export const Route = createFileRoute("/leistungen/mobilitaetskonzepte/wirtschaftlichkeit")({
  head: () => subpageHead({ title: TITLE, description: DESC, crumbs: [MOBILITY_PARENT, { label: "Wirtschaftlichkeit", to: PATH }], faqs }),
  component: WirtschaftlichkeitPage,
});

function WirtschaftlichkeitPage() {
  return (
    <ServiceSubpage parent={MOBILITY_PARENT} pages={MOBILITY_PAGES} current={PATH} eyebrow="Mobilitätskonzepte / Wirtschaftlichkeit" title="Der finanzielle Vorteil für Ihr Projekt">
      <section className="py-16 md:py-24">
        <div className="site-container">
        <div className="grid border border-border bg-background md:grid-cols-3">
          {[
            { k: "Regulär", v: "80", d: "Stellplätze bei 100 WE und Schlüssel 0,8" },
            { k: "Mit Mobilitätskonzept", v: "64", d: "Stellplätze bei Mobilitätsfaktor 0,8" },
            { k: "Einsparung", v: "16", d: "Tiefgaragenplätze – bei 20.000–40.000 € je Platz: 320.000–640.000 €" },
          ].map((c, i) => (
            <div key={c.k} className={`p-7 ${i > 0 ? "border-t md:border-t-0 md:border-l" : ""}`}>
              <p className="eyebrow">{c.k}</p>
              <p className={`mt-4 text-6xl font-extralight ${i === 2 ? "text-primary" : ""}`}>{c.v}</p>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">{c.d}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 max-w-2xl space-y-5 leading-8 text-muted-foreground">
          <p>Das Rechenbeispiel orientiert sich an der Praxis der Stadt München: Bei einem Bauvorhaben mit 100 Wohneinheiten und einem Stellplatzschlüssel von 0,8 werden regulär 80 Stellplätze gefordert. Mit einem qualifizierten Mobilitätskonzept und einem Mobilitätsfaktor von 0,8 sinkt die Zahl auf 64.</p>
          <p>Viele Städte – darunter München, Hamburg, Frankfurt und Freiburg – reduzieren die Stellplatzbaupflicht bei Vorlage eines qualifizierten Mobilitätskonzepts deutlich, in Modellprojekten um bis zu 70 Prozent.</p>
          <p className="border-l-2 border-primary pl-4 text-foreground">Die genauen Reduzierungsmöglichkeiten unterscheiden sich je nach Kommune und Landesbauordnung – wir prüfen das für Ihr Projekt individuell.</p>
          <p className="text-xs">Quelle: <a className="underline hover:text-foreground" href="https://www.bbsr.bund.de/BBSR/DE/forschung/programme/zb/Auftragsforschung/2NachhaltigesBauenBauqualitaet/2015/stellplatzsatzungen/Endbericht.pdf" target="_blank" rel="noopener noreferrer">BBSR – Bundesinstitut für Bau-, Stadt- und Raumforschung, „Untersuchung von Stellplatzsatzungen“</a></p>
        </div>
        </div>
      </section>
      <ContentSection label="FAQ" title="Häufige Fragen" muted>
        <FaqList faqs={faqs} />
      </ContentSection>
    </ServiceSubpage>
  );
}
