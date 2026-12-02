import { describe, expect, it } from "vitest";
import { MEASURES, bikeReplacement, costExample, parseWhole, suspendable, tenPercentCeil } from "./stellplatz-check";

describe("Stellplatzreduzierungscheck", () => {
  it("lists the eight measures of Anlage 4, only Fahrgemeinschaft needs more than 50 employees", () => {
    expect(MEASURES).toHaveLength(8);
    expect(MEASURES.filter((m) => m.needsLargeWorkforce).map((m) => m.id)).toEqual(["fahrgemeinschaft"]);
  });
  it("N=8: 1 per measure, § 3 Abs. 7 does not apply, 2 replaceable by 8 bike spaces", () => {
    expect(tenPercentCeil(8)).toBe(1);
    expect(suspendable(8)).toBeNull();
    expect(bikeReplacement(8)).toEqual({ replaced: 2, bikeSpaces: 8 });
  });
  it("N=24: up to 3 per measure, 3 suspendable, 6 replaceable by 24 bike spaces", () => {
    expect(tenPercentCeil(24)).toBe(3);
    expect(suspendable(24)).toBe(3);
    expect(bikeReplacement(24)).toEqual({ replaced: 6, bikeSpaces: 24 });
  });
  it("N=100: up to 10 per measure, 10 suspendable, 25 replaceable by 100 bike spaces", () => {
    expect(tenPercentCeil(100)).toBe(10);
    expect(suspendable(100)).toBe(10);
    expect(bikeReplacement(100)).toEqual({ replaced: 25, bikeSpaces: 100 });
  });
  it("§ 3 Abs. 7 needs more than 10 spaces", () => {
    expect(suspendable(10)).toBeNull();
    expect(suspendable(11)).toBe(2);
  });
  it("rounds the bike replacement down", () => {
    expect(bikeReplacement(7).replaced).toBe(1);
    expect(bikeReplacement(3).replaced).toBe(0);
  });
  it("accepts whole numbers from 1 to 2000 only", () => {
    expect(parseWhole("24", 1, 2000)).toBe(24);
    expect(parseWhole("2000", 1, 2000)).toBe(2000);
    expect(parseWhole("0", 1, 2000)).toBeNull();
    expect(parseWhole("2001", 1, 2000)).toBeNull();
    expect(parseWhole("12,5", 1, 2000)).toBeNull();
    expect(parseWhole("", 1, 2000)).toBeNull();
  });
  it("cost example is a plain multiplication", () => {
    expect(costExample(10, 25000)).toBe(250000);
  });
});
