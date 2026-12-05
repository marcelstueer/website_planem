/**
 * Alle FAQ zu Mobilitätskonzepten in einer Liste. Jede Frage gehört zu genau
 * einer Seite; sichtbare Liste und FAQPage-JSON-LD lesen beide von hier.
 */
export type MobilityFaqPage = "uebersicht" | "stellplatzcheck" | "wirtschaftlichkeit";
export type Faq = { q: string; a: string };

const ALL: readonly (Faq & { page: MobilityFaqPage })[] = [
  { page: "uebersicht", q: "Ist ein Mobilitätskonzept in meiner Kommune verpflichtend oder freiwillig?", a: "Das regelt die jeweilige Stellplatzsatzung. Immer mehr Kommunen verlangen ein Mobilitätskonzept als Teil des Stellplatznachweises in der Baugenehmigung oder erlauben damit eine Abweichung vom Regelschlüssel. Häufig ist es ein freiwilliges Instrument, das sich wirtschaftlich deutlich lohnt." },
  { page: "uebersicht", q: "Wie lange dauert die Erstellung eines Mobilitätskonzepts?", a: "Je nach Umfang und Abstimmungsbedarf mit der Kommune in der Regel einige Wochen. Idealerweise wird das Konzept früh in der Entwurfsphase begonnen, damit die Ergebnisse direkt in die Planung der Tiefgarage und Außenanlagen einfließen." },
  { page: "uebersicht", q: "Wie viele Stellplätze kann ich mit einem Mobilitätskonzept einsparen?", a: "In vielen Kommunen lässt sich der Stellplatzschlüssel mit einem qualifizierten Mobilitätskonzept um bis zu 40 Prozent reduzieren, in Modellprojekten sogar um bis zu 70 Prozent. Der konkrete Wert hängt von Landesbauordnung, kommunaler Stellplatzsatzung, Lage und ÖPNV-Anbindung ab – wir prüfen das für Ihr Projekt individuell." },
  { page: "wirtschaftlichkeit", q: "Was kostet die Erstellung eines Mobilitätskonzepts im Vergleich zur Einsparung?", a: "Die Kosten richten sich nach Projektgröße und Abstimmungsaufwand. Da ein einzelner Tiefgaragenstellplatz oft 20.000 bis 40.000 Euro in der Herstellung kostet, amortisiert sich ein Mobilitätskonzept in der Regel bereits mit wenigen eingesparten Stellplätzen." },
  { page: "wirtschaftlichkeit", q: "Welche Förderungen gibt es aktuell für Ladeinfrastruktur?", a: "Auf Bundesebene steht mit dem Programm „Ladeinfrastruktur in Mehrparteienhäusern“ des BMV ein Volumen von bis zu 500 Millionen Euro bereit. Hinzu kommen Landesprogramme wie progres.nrw oder Charge@BW. Wir zeigen Ihnen, welche Programme für Ihr Vorhaben infrage kommen." },
  { page: "stellplatzcheck", q: "Wie funktioniert der Stellplatzcheck?", a: "Der Stellplatzcheck zeigt zur Orientierung, welche Spielräume eine Stellplatzsatzung eröffnen kann – am Beispiel der Düsseldorfer Stellplatzsatzung. Ihre Eingaben werden nicht gespeichert und nicht übertragen. Das Ergebnis ist nicht rechtsverbindlich; in Ihrer Kommune gelten eigene Regeln, über die die zuständige Bauaufsichtsbehörde entscheidet." },
];

export const MOBILITY_FAQ_COUNT = ALL.length;

export function mobilityFaqs(page: MobilityFaqPage): Faq[] {
  return ALL.filter((f) => f.page === page).map(({ q, a }) => ({ q, a }));
}
