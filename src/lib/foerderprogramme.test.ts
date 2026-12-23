import { describe, expect, it } from "vitest";
import { filterProgramme, foerderprogramme, KONTAKT_SEGMENT, quelleDomain } from "./foerderprogramme";

const ids = (z: Parameters<typeof filterProgramme>[1], t: Parameters<typeof filterProgramme>[2]) => filterProgramme(foerderprogramme, z, t).map((p) => foerderprogramme.indexOf(p) + 1);

describe("Förderprogramme", () => {
  it("zeigt ohne Filter alle sieben in der vorgegebenen Reihenfolge, die ersten beiden sind neu", () => {
    expect(ids("alle", "alle")).toEqual([1, 2, 3, 4, 5, 6, 7]);
    expect(foerderprogramme[0]?.id).toBe("kommunalrichtlinie-nki");
    expect(foerderprogramme.map((p) => p.neu)).toEqual([true, true, false, false, false, false, false]);
  });
  it("filtert nach Zielgruppe", () => {
    expect(ids("unternehmen", "alle")).toEqual([3, 4, 6, 7]);
    expect(ids("kommunen", "alle")).toEqual([1, 2, 3, 4, 5, 6]);
    expect(ids("immobilien", "alle")).toEqual([6]);
  });
  it("filtert nach Thema und kombiniert beide Gruppen", () => {
    expect(ids("alle", "mobilitaet")).toEqual([1, 2, 3, 4]);
    expect(ids("alle", "energieeffizienz")).toEqual([5, 6, 7]);
    expect(ids("unternehmen", "energieeffizienz")).toEqual([6, 7]);
    expect(ids("immobilien", "mobilitaet")).toEqual([]);
  });
  it("belegt das Kontaktformular mit der ersten Zielgruppe vor", () => {
    expect(foerderprogramme.map((p) => KONTAKT_SEGMENT[p.zielgruppen[0]!])).toEqual(["kommune", "kommune", "unternehmen", "kommune", "kommune", "unternehmen", "unternehmen"]);
  });
  it("sucht ohne Beachtung der Großschreibung in Titel, Text und Eckdaten", () => {
    expect(filterProgramme(foerderprogramme, "alle", "alle", "  HALLENBELEUCHTUNG  ").map((p) => p.id)).toEqual(["kommunalrichtlinie-nki"]);
    expect(filterProgramme(foerderprogramme, "alle", "alle", "ZUG gGmbH").map((p) => p.id)).toEqual(["kommunalrichtlinie-nki"]);
    expect(filterProgramme(foerderprogramme, "alle", "alle", "nichtvorhandenerbegriff")).toEqual([]);
    expect(filterProgramme(foerderprogramme, "alle", "alle", "   ")).toEqual(foerderprogramme);
  });
  it("kombiniert Suchbegriff und beide Kategorien", () => {
    expect(filterProgramme(foerderprogramme, "unternehmen", "energieeffizienz", "Heizlast").map((p) => p.id)).toEqual(["kfw-522-422-heizung"]);
    expect(filterProgramme(foerderprogramme, "unternehmen", "mobilitaet", "Heizlast")).toEqual([]);
  });
  it("nennt die Quelle als Domain", () => {
    expect(foerderprogramme.map((p) => quelleDomain(p.quelleUrl))).toEqual(["klimaschutz.de", "bra.nrw.de", "bra.nrw.de", "recht.nrw.de", "bmwsb.bund.de", "kfw.de", "bafa.de"]);
  });
});
