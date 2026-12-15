import { describe, expect, it } from "vitest";
import { filterProgramme, foerderprogramme, KONTAKT_SEGMENT, quelleDomain } from "./foerderprogramme";

const ids = (z: Parameters<typeof filterProgramme>[1], t: Parameters<typeof filterProgramme>[2]) => filterProgramme(foerderprogramme, z, t).map((p) => foerderprogramme.indexOf(p) + 1);

describe("Förderprogramme", () => {
  it("zeigt ohne Filter alle sechs in der vorgegebenen Reihenfolge, nur der erste ist neu", () => {
    expect(ids("alle", "alle")).toEqual([1, 2, 3, 4, 5, 6]);
    expect(foerderprogramme.map((p) => p.neu)).toEqual([true, false, false, false, false, false]);
  });
  it("filtert nach Zielgruppe", () => {
    expect(ids("unternehmen", "alle")).toEqual([2, 3, 5, 6]);
    expect(ids("kommunen", "alle")).toEqual([1, 2, 3, 4, 5]);
    expect(ids("immobilien", "alle")).toEqual([5]);
  });
  it("filtert nach Thema und kombiniert beide Gruppen", () => {
    expect(ids("alle", "mobilitaet")).toEqual([1, 2, 3]);
    expect(ids("alle", "energieeffizienz")).toEqual([4, 5, 6]);
    expect(ids("unternehmen", "energieeffizienz")).toEqual([5, 6]);
    expect(ids("immobilien", "mobilitaet")).toEqual([]);
  });
  it("belegt das Kontaktformular mit der ersten Zielgruppe vor", () => {
    expect(foerderprogramme.map((p) => KONTAKT_SEGMENT[p.zielgruppen[0]!])).toEqual(["kommune", "unternehmen", "kommune", "kommune", "unternehmen", "unternehmen"]);
  });
  it("nennt die Quelle als Domain", () => {
    expect(foerderprogramme.map((p) => quelleDomain(p.quelleUrl))).toEqual(["bra.nrw.de", "bra.nrw.de", "recht.nrw.de", "bmwsb.bund.de", "kfw.de", "bafa.de"]);
  });
});
