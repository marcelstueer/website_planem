/**
 * Förderprogramme für /aktuelles/foerderprogramme.
 * Neue Programme hier ergänzen; Reihenfolge im Array = Reihenfolge auf der Seite.
 * Texte stammen vom Inhaber; Zahlen und Fristen nur mit Quelle und Stand eintragen.
 */
import type { Segment } from "@/components/AffectsYou";

export type FoerderZielgruppe = "unternehmen" | "kommunen" | "immobilien";
export type FoerderThema = "mobilitaet" | "energieeffizienz";

export const ZIELGRUPPEN: { id: FoerderZielgruppe; label: string }[] = [
  { id: "unternehmen", label: "Unternehmen" },
  { id: "kommunen", label: "Kommunen" },
  { id: "immobilien", label: "Immobilien & Bauherren" },
];
export const THEMEN: { id: FoerderThema; label: string }[] = [
  { id: "mobilitaet", label: "Mobilität" },
  { id: "energieeffizienz", label: "Energieeffizienz" },
];

/** Zielgruppe der Förderseite → gültiger Wert des Kontaktformulars. */
export const KONTAKT_SEGMENT: Record<FoerderZielgruppe, Segment> = {
  unternehmen: "unternehmen",
  kommunen: "kommune",
  immobilien: "sonstige",
};

export type Foerderprogramm = {
  id: string;
  titel: string;
  neu: boolean;
  zielgruppen: FoerderZielgruppe[];
  thema: FoerderThema;
  situation: string;
  hilfe: string;
  vorteil: string;
  eckdaten: string[];
  quelleUrl: string;
  /** Stand der Angaben, z. B. "15.12.2026" */
  stand: string;
};

const STAND = "15.12.2026";

export const foerderprogramme: Foerderprogramm[] = [
  {
    id: "kommunalrichtlinie-nki",
    titel: "Klimaschutz in Kommune und Verein – bis zu 90 % Zuschuss vom Bund (Kommunalrichtlinie)",
    neu: true,
    zielgruppen: ["kommunen"],
    thema: "mobilitaet",
    situation: "Die Beleuchtung in Sporthalle, Bauhof oder Schule ist veraltet und verbraucht viel Strom. Fahrräder stehen ungeordnet vor Rathaus, Schule oder Bahnhof, und für das Thema Mobilität fehlt im Haus die Zeit, es strukturiert anzugehen. Gleichzeitig ist das Budget knapp.",
    hilfe: "Wir klären mit Ihnen, welche Maßnahmen förderfähig sind und sich lohnen – von der Fokusberatung zum Thema Mobilität über die Planung von Radabstellanlagen und Mobilitätsstationen bis zur energetischen Bewertung der Hallenbeleuchtung. Für den Antrag liefern wir die fachlichen Grundlagen, zum Beispiel den Nachweis der geforderten Treibhausgaseinsparung.",
    vorteil: "Der Bund übernimmt je nach Maßnahme 25 bis 70 % der Kosten, finanzschwache Kommunen erhalten bis zu 90 %. Anträge sind weiterhin ganzjährig möglich. Wichtig für 2027: Wegen des Bundeshaushalts werden neue Anträge voraussichtlich erst im 1. Quartal 2028 bewilligt – planen Sie den Zeitraum bis zur Bewilligung deshalb von Anfang an mit ein.",
    eckdaten: [
      "Fördergeber: Bund, Nationale Klimaschutzinitiative (BMUKN); Projektträger: ZUG gGmbH",
      "Für: Kommunen und ihre Betriebe und Einrichtungen, Unternehmen mit mind. 25 % kommunaler Beteiligung, Zweckverbände, gemeinnützige Träger sowie gemeinnützige Vereine für die von ihnen betriebenen Einrichtungen (z. B. Sporthallen)",
      "Sanierung Innen- und Hallenbeleuchtung: 25 % (finanzschwache Kommunen 40 %), mind. 50 % Treibhausgaseinsparung",
      "Fokusberatung, z. B. zum Thema Mobilität: 70 % (finanzschwache Kommunen 90 %)",
      "Radabstellanlagen und Mobilitätsstationen: 50 % (finanzschwache Kommunen 65 %)",
      "Anträge ganzjährig; Richtlinie gilt bis 31.12.2027 (Beihilfen nach AGVO bis 30.06.2027)",
      "Wichtig ab 2027: Ab 16.01.2027 keine neuen Anträge mehr für Außen- und Straßenbeleuchtung (Nr. 4.2.1); die Beleuchtung von Sportanlagen bleibt förderfähig. Anträge, die ab 2027 eingehen, werden voraussichtlich erst im 1. Quartal 2028 bewilligt; bereits bewilligte Mittel werden weiter ausgezahlt.",
      "Quelle Änderungen 2027: Bundesumweltministerium, Pressemitteilung „Bundeshaushalt 2027: Anpassungen am Förderangebot der NKI“ – https://www.bundesumweltministerium.de/pressemitteilung/bundeshaushalt-2027-anpassungen-am-foerderangebot-der-nki",
    ],
    quelleUrl: "https://www.klimaschutz.de/sites/default/files/dateien/241010%20KRL2024_bf.pdf",
    stand: "29.12.2026",
  },
  {
    id: "progres-ladeinfrastruktur-konzept",
    titel: "Bis zu 90 % Zuschuss für das Ladeinfrastruktur-Konzept Ihrer Kommune (progres.nrw)",
    neu: true,
    zielgruppen: ["kommunen"],
    thema: "mobilitaet",
    situation: "Bürgerinnen und Bürger fragen nach öffentlichen Lademöglichkeiten. Wo Ladesäulen sinnvoll sind, welche Flächen und Netzanschlüsse in Frage kommen und wie viele Ladepunkte die Kommune braucht, ist aber offen.",
    hilfe: "Wir unterstützen Sie bei der Vorbereitung des Förderantrags und verknüpfen das Ladeinfrastruktur-Konzept mit Ihrem Mobilitätskonzept und geplanten Mobilstationen, damit Bedarf, Flächen und Ladepunkte zu Ihren Mobilitätszielen passen.",
    vorteil: "Das Land NRW übernimmt bis zu 90 % der Beraterkosten. Sie erhalten eine belastbare Planungsgrundlage, mit der Sie Betreiber gezielt ansprechen und Flächen vorausschauend sichern.",
    eckdaten: [
      "Fördergeber: Land NRW (MWIKE), Bezirksregierung Arnsberg",
      "Für: Gemeinden, Gemeindeverbände, Zweckverbände, kommunale Betriebe ohne wirtschaftliche Tätigkeit",
      "Förderung: bis zu 90 % der zuwendungsfähigen Ausgaben, höchstens 70.000 €",
      "Anträge laufend im Rahmen der Haushaltsmittel; Richtlinie gilt bis 30.06.2027",
      "Wichtig: Die Beratung muss neutral und unabhängig sein, beauftragt wird erst nach der Entscheidung über den Antrag.",
    ],
    quelleUrl: "https://www.bra.nrw.de/energie-bergbau/foerderprogramme-fuer-klimaschutz-und-energiewende/foerderbereiche/lademoeglichkeiten/foerderung-von-kommunalen-konzepten-fuer-oeffentlich-zugaenglicher-ladeinfrastruktur",
    stand: STAND,
  },
  {
    id: "progres-ladepunkte-beschaeftigte",
    titel: "Ladepunkte für Ihre Beschäftigten: 40 % Zuschuss vom Land NRW (progres.nrw)",
    neu: false,
    zielgruppen: ["unternehmen", "kommunen"],
    thema: "mobilitaet",
    situation: "Immer mehr Mitarbeitende fahren elektrisch und fragen nach Lademöglichkeiten am Arbeitsplatz. Gleichzeitig sind Netzanschluss, Lastmanagement und Kosten unklar.",
    hilfe: "Wir planen die Ladeinfrastruktur für Ihren Firmenparkplatz: Bedarf, Lastmanagement, Netzanschluss und Kopplung mit PV, eingebunden in Ihr betriebliches Mobilitätsmanagement. Den Förderantrag und den Verwendungsnachweis begleiten wir.",
    vorteil: "Bis zu 40 % Zuschuss je Ladepunkt, eine Ladelösung, die zu Ihrem Netzanschluss passt, und ein Angebot, das Ihren Betrieb als Arbeitgeber attraktiver macht.",
    eckdaten: [
      "Fördergeber: Land NRW (MWIKE), Bezirksregierung Arnsberg",
      "Für: Unternehmen jeder Rechtsform, Freiberufler, Kommunen und kommunale Betriebe",
      "Förderung: bis zu 40 % (große Unternehmen bis zu 20 %), höchstens 1.500 € je Ladepunkt",
      "Voraussetzungen: Stellplätze für Beschäftigte, Strom aus erneuerbaren Energien, Installation durch Fachunternehmen, Beginn erst nach dem Zuwendungsbescheid",
      "Anträge laufend; Richtlinie gilt bis 30.06.2027, Überarbeitung im 1. Quartal 2027 angekündigt",
    ],
    quelleUrl: "https://www.bra.nrw.de/-4312",
    stand: STAND,
  },
  {
    id: "foeri-mm-mobilitaetsmanagement",
    titel: "Mobilitätsmanagement und Mobilstationen: 80 % Förderung in NRW (FöRi-MM)",
    neu: false,
    zielgruppen: ["kommunen", "unternehmen"],
    thema: "mobilitaet",
    situation: "Parkdruck, steigende Kosten für Stellplätze und Pendelverkehr belasten Ihre Kommune oder Ihren Betrieb. Sie möchten Alternativen zum Auto anbieten, wissen aber nicht, wo Sie anfangen sollen.",
    hilfe: "Wir erstellen Mobilitätskonzepte, bauen betriebliches Mobilitätsmanagement auf und planen Mobilstationen. Für die Förderung bereiten wir den Antrag mit Ihnen vor.",
    vorteil: "Das Land fördert bis zu 80 % der externen Leistungen. Sie bekommen ein umsetzbares Konzept, das Parkraum entlastet und Wege für Beschäftigte und Bürger einfacher macht.",
    eckdaten: [
      "Fördergeber: Land NRW (MUNV), Bezirksregierungen",
      "Für: Gemeinden, Kreise, Körperschaften des öffentlichen Rechts, IHK/HWK, Unternehmen (De-minimis)",
      "Förderung: bis zu 80 %; Mobilstationen bis 300.000 € zuwendungsfähige Ausgaben",
      "Antrag jeweils bis 30.06. des Vorjahres – für Vorhaben 2028 also bis 30.06.2027. Unternehmen informieren vorab das Netzwerkbüro Betriebliche Mobilität NRW (IHK Dortmund).",
      "Richtlinie gilt 01.07.2025 bis 30.06.2030",
    ],
    quelleUrl: "https://recht.nrw.de/mbnrw/2025-43",
    stand: STAND,
  },
  {
    id: "sks-ii-sportstaetten",
    titel: "Sporthalle, Sportplatz, Bad sanieren: Bundesprogramm SKS II, Interessenbekundung bis 01.02.2027",
    neu: false,
    zielgruppen: ["kommunen"],
    thema: "energieeffizienz",
    situation: "Die Sporthalle oder das Bad Ihrer Kommune ist sanierungsbedürftig, die Energiekosten sind hoch, das Budget ist knapp. Vereine drängen auf eine Lösung.",
    hilfe: "Wir erstellen die energetische Bestandsanalyse und das Sanierungskonzept, weisen die geforderten Energiestandards nach, rechnen Kosten und Wirtschaftlichkeit und bereiten die Projektskizze für die Interessenbekundung vor. Vereine beraten wir, wie sie ihre Kommune für eine Einreichung gewinnen.",
    vorteil: "Der Bund hat in den bisherigen Runden 45 % der Kosten übernommen, bei Haushaltsnotlage bis zu 75 %. Mit einer fundierten Skizze steigen die Chancen in der Auswahl.",
    eckdaten: [
      "Fördergeber: Bundesministerium für Wohnen, Stadtentwicklung und Bauwesen (BMWSB) / BBSR",
      "Für: Städte, Gemeinden und Landkreise (Vereinssportstätten nur über die Kommune)",
      "Interessenbekundung digital bis 01.02.2027; Auswahl durch den Haushaltsausschuss des Bundestags, danach Zuwendungsantrag",
    ],
    quelleUrl: "https://www.bmwsb.bund.de/DE/stadtentwicklung/foerderprogramme-stadtentwicklung/sanierung-kommunaler-sportstaetten/sanierung-kommunaler-sportstaetten_node.html",
    stand: STAND,
  },
  {
    id: "kfw-522-422-heizung",
    titel: "Neue Heizung im Nichtwohngebäude: 30 % Zuschuss (KfW 522 / 422) – Obergrenze sinkt ab Februar 2027",
    neu: false,
    zielgruppen: ["unternehmen", "kommunen", "immobilien"],
    thema: "energieeffizienz",
    situation: "Die alte Heizung in Ihrem Büro-, Gewerbe- oder kommunalen Gebäude muss ersetzt werden. Sie fragen sich, ob eine Wärmepumpe passt und wie Sie die Förderung sicher bekommen.",
    hilfe: "Wir berechnen die Heizlast, legen die Wärmepumpe aus, vergleichen Varianten (auch für Hallen) und begleiten Antrag und Nachweis.",
    vorteil: "30 % Zuschuss auf die förderfähigen Kosten und eine Anlage, die zu Ihrem Gebäude passt. Wer früh plant, nutzt die aktuellen Obergrenzen: Sie sinken ab 01.02.2027 schrittweise.",
    eckdaten: [
      "Fördergeber: Bund (BMWE) / KfW; 522 für Unternehmen, Freiberufler, Vereine u. a., 422 für Kommunen",
      "Zuschuss: 30 % der förderfähigen Kosten, Obergrenze nach Nettogrundfläche (z. B. bis 150 m² 28.000 €)",
      "Gebäude mindestens 5 Jahre alt; Liefervertrag vor Antrag nur mit aufschiebender oder auflösender Bedingung",
      "Anträge laufend",
    ],
    quelleUrl: "https://www.kfw.de/inlandsfoerderung/Unternehmen/Energie-und-Umwelt/F%C3%B6rderprodukte/Heizungsf%C3%B6rderung-f%C3%BCr-Unternehmen-%E2%80%93-Nichtwohngeb%C3%A4ude-(522)/",
    stand: STAND,
  },
  {
    id: "eew-anlagen-prozesse",
    titel: "Energiekosten im Betrieb senken: Bundesförderung EEW für Anlagen und Prozesse",
    neu: false,
    zielgruppen: ["unternehmen"],
    thema: "energieeffizienz",
    situation: "Energie ist für Ihren Betrieb ein großer Kostenblock. Pumpen, Druckluft, Prozesswärme oder alte Motoren laufen ineffizient, aber Sie wissen nicht, welche Maßnahme sich lohnt.",
    hilfe: "Wir starten mit einem Energieaudit nach DIN EN 16247 oder auf Basis ISO 50001, erstellen das Einsparkonzept für die Förderung, legen Wärmepumpen und Prozesswärme aus und begleiten Antrag und Verwendungsnachweis.",
    vorteil: "Zuschüsse je nach Maßnahme und Unternehmensgröße, für erneuerbare Prozesswärme bis zu 60 % (kleine Unternehmen). Sie investieren gezielt dort, wo die Einsparung am größten ist.",
    eckdaten: [
      "Fördergeber: Bund (BMWE) / BAFA (Zuschuss), KfW (Kredit 295)",
      "Für: Unternehmen (einzelne Module nur für KMU bzw. kleine Unternehmen)",
      "Module: Querschnittstechnologien, Prozesswärme aus erneuerbaren Energien, Mess-/Steuer-/Regeltechnik, Optimierung von Anlagen und Prozessen, Transformationsplan, Elektrifizierung kleiner Unternehmen",
      "Antrag vor Maßnahmenbeginn; Antragstellung laut Förderdatenbank bis 31.12.2028",
      "Neu ab 01.01.2027: Bei Wärmepumpen gelten neue Anforderungen an das Kältemittel (BAFA-Merkblatt vom 14.12.2026).",
    ],
    quelleUrl: "https://www.bafa.de/DE/Energie/Energieeffizienz/Energieeffizienz_und_Prozesswaerme/energieeffizienz_und_prozesswaerme_node.html",
    stand: STAND,
  },
];

/** Filter der Förderseite: je Gruppe eine Auswahl, "alle" lässt die Gruppe offen. */
export function filterProgramme(list: Foerderprogramm[], zielgruppe: FoerderZielgruppe | "alle", thema: FoerderThema | "alle", suchbegriff = "") {
  const begriffe = suchbegriff.trim().toLocaleLowerCase("de").split(/\s+/).filter(Boolean);
  return list.filter((p) => {
    const text = [p.titel, p.situation, p.hilfe, p.vorteil, ...p.eckdaten, quelleDomain(p.quelleUrl)].join(" ").toLocaleLowerCase("de");
    return (zielgruppe === "alle" || p.zielgruppen.includes(zielgruppe)) && (thema === "alle" || p.thema === thema) && begriffe.every((begriff) => text.includes(begriff));
  });
}

/** Anzeige-Domain der Quelle ohne "www.". */
export function quelleDomain(url: string) {
  return new URL(url).hostname.replace(/^www\./, "");
}
