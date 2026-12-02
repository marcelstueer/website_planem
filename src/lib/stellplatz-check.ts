/**
 * Rechenlogik des Stellplatzreduzierungschecks (Beispiel: Stellplatzsatzung
 * der Landeshauptstadt Düsseldorf vom 28.08.2019). Reine Funktionen ohne
 * Browser-Zugriffe, damit sie beim statischen Erzeugen der Seite laufen.
 */

export const N_MIN = 1;
export const N_MAX = 2000;
/** § 3 Abs. 7 greift erst, wenn mehr als so viele Stellplätze notwendig sind. */
export const SUSPENSION_THRESHOLD = 10;

export type Measure = { id: string; title: string; detail: string; needsLargeWorkforce?: boolean };

/** Maßnahmen nach Anlage 4 der Satzung, je „bis zu 10 %“. Eigene Kurzfassungen. */
export const MEASURES: readonly Measure[] = [
  { id: "info", title: "Mobilitätsinformationen", detail: "Infos für neue Nutzer, Abfahrtsmonitore in zentraler Lage, Mobilitätsberatung vor Ort." },
  { id: "parkraum", title: "Parkraumbewirtschaftung", detail: "Stellplätze nur gegen Entgelt: mindestens 20 € je Monat offen, mindestens 40 € je Monat überdacht. Tagesberechtigung ab 1/20 der Monatskosten, bis zu drei Stunden kostenfrei möglich." },
  { id: "oepnv", title: "ÖPNV-Vergünstigung", detail: "Jobticket, Semesterticket oder Quartiersticket." },
  { id: "fahrgemeinschaft", title: "Fahrgemeinschaftsförderung", detail: "Nur bei Nutzungen mit mehr als 50 Beschäftigten.", needsLargeWorkforce: true },
  { id: "carsharing", title: "Förderung Car-Sharing", detail: "Car-Sharing-Station oder Car-Pooling-Plattform." },
  { id: "rad", title: "Radverkehrsförderung", detail: "Verleih von Spezialrädern und Anhängern, Reparaturangebote." },
  { id: "radverleih", title: "Förderung Fahrradvermietsystem", detail: "Mietstation auf dem Grundstück, Vergünstigung für Nutzer." },
  { id: "station", title: "Mobilitätsstation", detail: "Zum Beispiel Ladesäulenstruktur." },
];

/** Ganze Zahl im erlaubten Bereich oder null. Punkte und Leerzeichen als Tausendertrenner erlaubt. */
export function parseWhole(raw: string, min: number, max: number): number | null {
  const cleaned = raw.trim().replace(/[.\s]/g, "");
  if (!/^\d+$/.test(cleaned)) return null;
  const n = Number(cleaned);
  return n >= min && n <= max ? n : null;
}

/** 10 % von n, auf ganze Stellplätze aufgerundet (§ 3 Abs. 5). Ganzzahlig gerechnet. */
export function tenPercentCeil(n: number): number {
  return Math.floor((n + 9) / 10);
}

/** Aussetzbare Stellplätze nach § 3 Abs. 7; null, wenn die Regel nicht greift (n ≤ 10). */
export function suspendable(n: number): number | null {
  return n > SUSPENSION_THRESHOLD ? tenPercentCeil(n) : null;
}

/** Fahrradersatz nach § 3 Abs. 8: bis zu ein Viertel (abgerundet), je Stellplatz vier Fahrradabstellplätze. */
export function bikeReplacement(n: number): { replaced: number; bikeSpaces: number } {
  const replaced = Math.floor(n / 4);
  return { replaced, bikeSpaces: replaced * 4 };
}

/** Reines Rechenbeispiel: Stellplätze mal angenommene Kosten je Stellplatz. */
export function costExample(spaces: number, costPerSpace: number): number {
  return spaces * costPerSpace;
}
