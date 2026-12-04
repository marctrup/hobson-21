import { describe, expect, it } from "vitest";
import { answerAtPortfolio, findUnit } from "./prototypePortfolioPapers";

describe("portfolio papers prototype", () => {
  it("answers the Russell Square rent with £45,000 quarterly in advance", () => {
    const a = answerAtPortfolio("Tell me what the rent is at First Floor, Russell Square.");
    expect(a.text).toBe("The current annual rent for First Floor, Russell Square is £45,000, payable quarterly in advance.");
    expect(a.unitId).toBe("russell-1f");
  });
  it("finds other Units while staying at portfolio scope", () => {
    expect(findUnit("rent at Unit 2 Camden Yard")?.id).toBe("camden-2");
  });
  it("asks which Unit when the building has several", () => {
    expect(answerAtPortfolio("What is the rent at Russell Square?").unitId).toBeUndefined();
  });
});
