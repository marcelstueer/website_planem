/**
 * Veranstaltungen. Nur freigegebene Termine eintragen (Freigabe durch Marcel Stüer).
 * Keine erfundenen Termine. Vergangene Termine werden automatisch ausgeblendet.
 */
export type SiteEvent = {
  /** ISO-Datum, z. B. "2026-12-03" */
  date: string;
  /** optional: Uhrzeit, z. B. "18:00 Uhr" */
  time?: string;
  title: string;
  /** Veranstalter */
  organizer: string;
  /** Ort oder "Online" */
  location: string;
  /** kurze Einordnung in eigenen Worten */
  text: string;
  /** Link zur Originalseite / Anmeldung */
  url: string;
};

export const events: SiteEvent[] = [
  {
    date: "2026-12-10",
    time: "10:00–15:30 Uhr",
    title: "Mobilitätstag.NRW 2026",
    organizer: "Mobilitätstag.NRW",
    location: "Düsseldorf, Ministerium für Umwelt, Naturschutz und Verkehr NRW",
    text: "Treffpunkt für Kommunen und Unternehmen rund um betriebliches Mobilitätsmanagement in NRW. Marcel Stüer ist vor Ort – sprechen Sie ihn gern zu Mobilitätskonzepten und Stellplatzreduzierung an.",
    url: "https://www.mobilitaetstag.nrw/",
  },
];
