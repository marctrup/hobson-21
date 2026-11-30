import { describe, expect, it } from "vitest";
import { descriptionSubtitle, descriptionTitle, distinctDescriptions, interpretDescriptionQuestion, SOHO_DESCRIPTIONS, timelineFor } from "./prototypeDescription";

describe("Prototype Description source handling", () => {
  it("keeps eleven distinct supplied papers and sets aside the repeated rent variation", () => {
    expect(SOHO_DESCRIPTIONS).toHaveLength(12);
    expect(distinctDescriptions()).toHaveLength(11);
    expect(timelineFor("unit").filter((item) => item.id.startsWith("rent-variation-2021"))).toHaveLength(1);
  });

  it("labels each entry with the first words of its own extracted description, dropping a leading date", () => {
    const supplemental = SOHO_DESCRIPTIONS.find((item) => item.id === "supplemental-agreement-2013");
    expect(descriptionTitle(supplemental?.description ?? "")).toBe("Supplemental Agreement dated 3 January");
    expect(descriptionTitle("26 June 2000 Reversionary lease was agreed between the landlord and tenant")).toBe("Reversionary lease was agreed between");
    expect(descriptionTitle("Lease of restaurant unit at 3-5 Burlington Gardens, London W1, made in 1993.")).toBe("Lease of restaurant unit at");
  });

  it("sub-labels each entry with the extracted description's first sentence, unchanged", () => {
    const supplemental = SOHO_DESCRIPTIONS.find((item) => item.id === "supplemental-agreement-2013");
    expect(descriptionSubtitle(supplemental?.description ?? "")).toBe(
      "Supplemental Agreement dated 3 January 2013 between Bedell Corporate Trustees Limited and Atrium Trustees Limited, as joint trustees of the EPIC (Burlington Gardens) Unit Trust (Landlord), and Soho House UK Limited (Tenant).",
    );
    expect(descriptionSubtitle("Short sentence here. Second sentence.")).toBe("Short sentence here.");
    expect(descriptionSubtitle("x".repeat(300))).toBe(`${"x".repeat(240)}…`);
  });

  it("keeps earlier, current and future records separate", () => {
    const timeline = timelineFor("unit");
    expect(timeline.find((item) => item.id === "original-lease-1993")?.group).toBe("Earlier occupancy");
    expect(timeline.find((item) => item.id === "current-lease-2014")?.group).toBe("Current occupancy");
    expect(timeline.find((item) => item.id === "future-lease-agreement-2018")?.group).toBe("Future arrangement");
  });

  it("shows only the seven current occupancy papers for the current choice", () => {
    expect(timelineFor("occupancy").map((item) => item.id)).toEqual([
      "supplemental-agreement-2013", "current-lease-2014", "assignment-variation-2018",
      "rent-variation-2021", "rent-concession-2021", "sitting-out-licence-2021", "alterations-licence-2021",
    ]);
  });

  it("shows all eleven distinct papers for occupancy history, including earlier and future arrangements", () => {
    expect(timelineFor("unit")).toHaveLength(11);
    expect(timelineFor("unit").map((item) => item.group)).toEqual([
      "Earlier occupancy", "Earlier occupancy", ...Array(7).fill("Current occupancy"), "Future arrangement", "Future arrangement",
    ]);
  });
});

describe("Prototype Description questions", () => {
  it.each([
    ["Summarise Unit Soho House", "unit"],
    ["Tell me about this property", "unit"],
    ["Describe the current occupancy", "occupancy"],
    ["Summarise this occupation", "occupancy"],
    ["Summarise current occupancy", "occupancy"],
    ["Summarise occupancy history", "unit"],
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
