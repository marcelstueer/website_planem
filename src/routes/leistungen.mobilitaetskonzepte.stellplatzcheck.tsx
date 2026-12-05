import { createFileRoute } from "@tanstack/react-router";
import { StellplatzCheck } from "@/components/StellplatzCheck";
import { ContentSection, FaqList, ServiceSubpage } from "@/components/ServiceSubpage";
import { mobilityFaqs } from "@/lib/mobility-faqs";
import { MOBILITY_PAGES, MOBILITY_PARENT, subpageHead } from "@/lib/service-subpages";

const PATH = "/leistungen/mobilitaetskonzepte/stellplatzcheck";
const TITLE = "Stellplatzreduzierungscheck für Bauvorhaben | planem";
const DESC = "Der Stellplatzcheck zeigt zur Orientierung, welche Spielräume eine Stellplatzsatzung eröffnen kann – am Beispiel Düsseldorf. Nicht rechtsverbindlich.";
const faqs = mobilityFaqs("stellplatzcheck");

export const Route = createFileRoute("/leistungen/mobilitaetskonzepte/stellplatzcheck")({
  head: () => subpageHead({ title: TITLE, description: DESC, crumbs: [MOBILITY_PARENT, { label: "Stellplatzcheck", to: PATH }], faqs }),
  component: StellplatzcheckPage,
});

function StellplatzcheckPage() {
  return (
    <ServiceSubpage parent={MOBILITY_PARENT} pages={MOBILITY_PAGES} current={PATH} eyebrow="Mobilitätskonzepte / Check" title={"Stellplatz\u00ADreduzierungs\u00ADcheck: so rechnet eine Kommune"}>
      <section className="py-16 md:py-24">
        <div className="site-container">
          <StellplatzCheck />
        </div>
      </section>
      <ContentSection label="FAQ" title="Häufige Fragen" muted>
        <FaqList faqs={faqs} />
      </ContentSection>
    </ServiceSubpage>
  );
}
