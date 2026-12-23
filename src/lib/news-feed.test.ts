import { describe, expect, it } from "vitest";
import { currentEntries, feedEntries, truncateWords } from "./news-feed";
import { foerderprogramme } from "./foerderprogramme";
import type { SiteEvent } from "./events";

describe("Aktuelles-Kurzmeldungen", () => {
  it("übernimmt jedes Förderprogramm mit direktem Link zum Haupttext", () => {
    const entries = currentEntries(foerderprogramme, [], "2026-12-23");
    expect(entries.map((e) => e.hash)).toEqual(foerderprogramme.map((p) => p.id));
    expect(entries.map((e) => e.title)).toEqual(foerderprogramme.map((p) => p.titel));
    expect(entries.every((e) => e.href === "/aktuelles/foerderprogramme" && e.internal)).toBe(true);
    expect(entries[0]?.date).toBe("2026-12-16");
    const feed = feedEntries((_key, fallback) => fallback ?? "");
    expect(feed.filter((e) => e.source === "foerderprogramm")).toHaveLength(foerderprogramme.length);
  });
  it("übernimmt neue Veranstaltungen und blendet vergangene wie auf der Terminseite aus", () => {
    const event: SiteEvent = { date: "2026-12-23", title: "Testtermin", organizer: "Test", location: "Online", text: "Einordnung", url: "https://example.org" };
    const entries = currentEntries([], [{ ...event, date: "2026-12-22" }, event, { ...event, date: "2027-01-10" }], "2026-12-23");
    expect(entries.map((e) => e.date)).toEqual(["2026-12-23", "2027-01-10"]);
    expect(entries[0]).toMatchObject({ href: "/aktuelles/veranstaltungen", hash: "veranstaltung-2026-12-23-Testtermin", internal: true, text: event.text });
  });
});

describe("truncateWords", () => {
  it("keeps short text unchanged", () => {
    expect(truncateWords("Kurzer Text", 200)).toBe("Kurzer Text");
  });
  it("cuts long text at a word boundary within the limit", () => {
    const out = truncateWords("wort ".repeat(80), 200);
    expect(out.length).toBeLessThanOrEqual(200);
    expect(out.endsWith("wort …")).toBe(true);
  });
});
