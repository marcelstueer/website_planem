import { describe, expect, it } from "vitest";
import { MOBILITY_FAQ_COUNT, mobilityFaqs } from "./mobility-faqs";

describe("FAQ zu Mobilitätskonzepten", () => {
  it("shows three questions on the overview, two on Wirtschaftlichkeit, one on the Stellplatzcheck", () => {
    expect(mobilityFaqs("uebersicht")).toHaveLength(3);
    expect(mobilityFaqs("wirtschaftlichkeit")).toHaveLength(2);
    expect(mobilityFaqs("stellplatzcheck").map((f) => f.q)).toEqual(["Wie funktioniert der Stellplatzcheck?"]);
  });
  it("assigns every question to exactly one page", () => {
    const all = [...mobilityFaqs("uebersicht"), ...mobilityFaqs("wirtschaftlichkeit"), ...mobilityFaqs("stellplatzcheck")].map((f) => f.q);
    expect(all).toHaveLength(MOBILITY_FAQ_COUNT);
    expect(new Set(all).size).toBe(all.length);
  });
});
