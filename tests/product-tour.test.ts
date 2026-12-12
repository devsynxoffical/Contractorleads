import { describe, expect, it } from "vitest";
import { getProductTourSteps, PRODUCT_TOUR_STEPS } from "@/lib/product-tour";

const RETIRED = ["/leads/pipeline", "/setup/email", "/academy", "/inbox", "/campaigns"];

describe("product tour", () => {
  it("is unchanged for accounts that use outreach", () => {
    expect(getProductTourSteps({ outreach: true, legacy: true })).toBe(PRODUCT_TOUR_STEPS);
  });

  it("never points a lead-only account at a retired screen", () => {
    const steps = getProductTourSteps({ outreach: false, legacy: false });
    expect(steps.map((s) => s.id)).toEqual(["welcome", "lead-finder", "hot-saved", "done"]);
    for (const s of steps) {
      expect(RETIRED).not.toContain(s.href);
      const text = [s.title, s.body, ...(s.bullets ?? [])].join(" ");
      expect(text).not.toMatch(/SMTP|Academy|Pipeline|inbox|Ask Expert/i);
    }
  });

  it("keeps Academy for an account with chat history but no outreach", () => {
    const ids = getProductTourSteps({ outreach: false, legacy: true }).map((s) => s.id);
    expect(ids).toContain("academy");
    expect(ids).not.toContain("email");
  });
});
