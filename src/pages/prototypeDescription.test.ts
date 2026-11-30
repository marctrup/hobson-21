import { describe, expect, it } from "vitest";
import { distinctDescriptions, interpretDescriptionQuestion, SOHO_DESCRIPTIONS, timelineFor } from "./prototypeDescription";

describe("Prototype Description source handling", () => {
  it("keeps eleven distinct supplied papers and sets aside the repeated rent variation", () => {
    expect(SOHO_DESCRIPTIONS).toHaveLength(12);
    expect(distinctDescriptions()).toHaveLength(11);
    expect(timelineFor("unit").filter((item) => item.id.startsWith("rent-variation-2021"))).toHaveLength(1);
  });

  it("keeps earlier, current and future records separate", () => {
    const timeline = timelineFor("unit");
    expect(timeline.find((item) => item.id === "original-lease-1993")?.group).toBe("Earlier occupancy");
    expect(timeline.find((item) => item.id === "current-lease-2014")?.group).toBe("Current occupancy");
    expect(timeline.find((item) => item.id === "future-lease-agreement-2018")?.group).toBe("Future arrangement");
  });

  it("removes earlier history only for an occupancy question", () => {
    expect(timelineFor("occupancy").some((item) => item.group === "Earlier occupancy")).toBe(false);
    expect(timelineFor("occupancy").some((item) => item.group === "Future arrangement")).toBe(true);
  });
});

describe("Prototype Description questions", () => {
  it.each([
    ["Summarise Unit Soho House", "unit"],
    ["Tell me about this property", "unit"],
    ["Describe the current occupancy", "occupancy"],
    ["Summarise this occupation", "occupancy"],
  ] as const)("maps %s to the %s answer", (question, view) => {
    expect(interpretDescriptionQuestion(question)?.view).toBe(view);
  });

  it("opens checks without treating them as a summary", () => {
    expect(interpretDescriptionQuestion("What needs checking?")).toEqual({ view: "unit", showChecks: true });
  });

  it("does not invent an answer for an unrelated request", () => {
    expect(interpretDescriptionQuestion("What is the weather today?")).toBeNull();
  });
});
