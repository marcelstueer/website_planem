import { describe, expect, it } from "vitest";
import { MOBILITY_PAGES, nextPage, oldAnchorTarget, samePath } from "./service-subpages";

describe("Unterseiten der Leistungen", () => {
  it("sends old anchors to their new subpage and leaves the others on the overview", () => {
    expect(oldAnchorTarget("#stellplatzcheck")).toBe("/leistungen/mobilitaetskonzepte/stellplatzcheck");
    expect(oldAnchorTarget("#kostenvorteile")).toBe("/leistungen/mobilitaetskonzepte/wirtschaftlichkeit");
    expect(oldAnchorTarget("#methodik")).toBe("/leistungen/mobilitaetskonzepte/methodik");
    expect(oldAnchorTarget("#ablauf")).toBeNull();
    expect(oldAnchorTarget("#foerderung")).toBeNull();
    expect(oldAnchorTarget("")).toBeNull();
  });
  it("does not treat the overview as active while a subpage is open", () => {
    expect(samePath("/leistungen/mobilitaetskonzepte", "/leistungen/mobilitaetskonzepte/")).toBe(true);
    expect(samePath("/leistungen/mobilitaetskonzepte", "/leistungen/mobilitaetskonzepte/methodik/")).toBe(false);
  });
  it("continues with the next subpage and returns to the overview after the last", () => {
    expect(nextPage(MOBILITY_PAGES, "/leistungen/mobilitaetskonzepte/stellplatzcheck/")?.label).toBe("Wirtschaftlichkeit");
    expect(nextPage(MOBILITY_PAGES, "/leistungen/mobilitaetskonzepte/methodik")?.label).toBe("Übersicht");
  });
});
