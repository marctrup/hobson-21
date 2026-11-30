import { describe, expect, it } from "vitest";
import {
  boundedOccupancyMatches,
  groupOccupanciesByPeriod,
  PORTFOLIO_OCCUPANCIES,
  searchOccupancies,
  UNIT_GROUP_OCCUPANCIES,
} from "./prototypeDescriptionScales";

describe("Description scale collections", () => {
  it("provides 24 distinct Units in the Unit Group example", () => {
    expect(UNIT_GROUP_OCCUPANCIES).toHaveLength(24);
    expect(new Set(UNIT_GROUP_OCCUPANCIES.map((record) => record.id)).size).toBe(24);
    expect(UNIT_GROUP_OCCUPANCIES.every((record) => record.groupName === "Burlington Gardens Estate")).toBe(true);
  });

  it("provides exactly 1,248 distinct Units across 42 portfolio Unit Groups", () => {
    expect(PORTFOLIO_OCCUPANCIES).toHaveLength(1248);
    expect(new Set(PORTFOLIO_OCCUPANCIES.map((record) => record.id)).size).toBe(1248);
    expect(new Set(PORTFOLIO_OCCUPANCIES.map((record) => record.groupName)).size).toBe(42);
  });
});

describe("Description scale presentation rules", () => {
  it("groups every record into latest-first periods without losing or duplicating Units", () => {
    const periods = groupOccupanciesByPeriod(PORTFOLIO_OCCUPANCIES);
    expect(periods.map((period) => period.period)).toEqual(["2026", "2025", "2024", "2023", "2022", "Earlier"]);
    expect(periods.reduce((total, period) => total + period.occupancies.length, 0)).toBe(1248);
    expect(periods[0].occupancies[0].startDate >= periods[0].occupancies[periods[0].occupancies.length - 1].startDate).toBe(true);
  });

  it("searches Unit, Unit Group, occupier and use", () => {
    expect(searchOccupancies(UNIT_GROUP_OCCUPANCIES, "Soho House").map((record) => record.unit)).toEqual(["Soho House"]);
    expect(searchOccupancies(PORTFOLIO_OCCUPANCIES, "Temple Row").every((record) => record.groupName === "Temple Row")).toBe(true);
    expect(searchOccupancies(UNIT_GROUP_OCCUPANCIES, "architects").map((record) => record.unit)).toEqual(["Unit 8"]);
    expect(searchOccupancies(UNIT_GROUP_OCCUPANCIES, "clinic").length).toBeGreaterThan(0);
  });

  it("bounds portfolio matches to eight while retaining the full match count separately", () => {
    const allMatches = searchOccupancies(PORTFOLIO_OCCUPANCIES, "Temple Row");
    const bounded = boundedOccupancyMatches(PORTFOLIO_OCCUPANCIES, "Temple Row");
    expect(allMatches).toHaveLength(31);
    expect(bounded).toHaveLength(8);
    expect(bounded).toEqual(allMatches.slice(0, 8));
  });
});
