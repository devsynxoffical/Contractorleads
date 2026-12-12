import { describe, expect, it } from "vitest";
import {
  emailOwnership,
  isNonTargetPlace,
  snippetEmailFits,
  storedEmailStillFits,
} from "@/lib/services/lead-relevance";

describe("non-target places", () => {
  it("drops publications, associations and public bodies", () => {
    for (const name of [
      "Floor Covering Weekly",
      "Roofing Contractor Magazine",
      "National Association of Home Builders",
      "Austin Chamber of Commerce",
      "City of Dallas Building Inspection",
      "Plumbers Union Local 68",
      "Lincoln High School",
    ]) {
      expect(isNonTargetPlace({ name }, "flooring contractor"), name).toBe(true);
    }
  });

  it("keeps real contractors", () => {
    for (const name of [
      "Good News Plumbing LLC",
      "Daily Roofing & Repair",
      "Weekly Lawn Care Co",
      "Times Square Electric",
      "Union Heating and Air",
      "Herald Construction Group",
    ]) {
      expect(isNonTargetPlace({ name }, "plumber"), name).toBe(false);
    }
  });

  it("uses the Google place type", () => {
    expect(isNonTargetPlace({ name: "Trade Skills Center", primaryType: "school" }, "electrician")).toBe(true);
    expect(isNonTargetPlace({ name: "Apex Electric", primaryType: "electrician" }, "electrician")).toBe(false);
  });

  it("does not filter a search that asks for these", () => {
    expect(isNonTargetPlace({ name: "Lincoln High School", primaryType: "school" }, "private schools")).toBe(false);
  });
});

describe("email ownership", () => {
  it("classifies by domain", () => {
    expect(emailOwnership("info@apexroofing.com", { website: "https://www.apexroofing.com" })).toBe("business_domain");
    expect(emailOwnership("apexroofing@gmail.com", { website: "apexroofing.com" })).toBe("free_mail");
    expect(emailOwnership("mflinn@hearst.com", { website: "floorcoveringweekly.com" })).toBe("foreign");
    expect(
      emailOwnership("office@parentgroup.com", {
        website: "apexroofing.com",
        sourceUrl: "https://apexroofing.com/contact",
      }),
    ).toBe("own_website");
  });

  it("accepts search result emails only with proof", () => {
    const biz = { name: "Apex Roofing LLC", website: "https://apexroofing.com" };
    expect(snippetEmailFits("info@apexroofing.com", "Contact us", biz)).toBe(true);
    expect(snippetEmailFits("apexroofs@gmail.com", "Apex Roofing - call or email apexroofs@gmail.com", biz)).toBe(true);
    expect(snippetEmailFits("apexroofs@gmail.com", "Top 10 roofers in Austin apexroofs@gmail.com", biz)).toBe(false);
    expect(snippetEmailFits("sales@otherroofing.com", "Apex Roofing vs Other Roofing sales@otherroofing.com", biz)).toBe(false);
  });

  it("drops a stored email on another company's domain", () => {
    expect(storedEmailStillFits("mflinn@hearst.com", { website: "floorcoveringweekly.com" })).toBe(false);
    expect(storedEmailStillFits("info@apexroofing.com", { website: "apexroofing.com" })).toBe(true);
    expect(storedEmailStillFits("someone@other.com", { website: null })).toBe(true);
    expect(
      storedEmailStillFits("office@parentgroup.com", {
        website: "apexroofing.com",
        sourceUrl: "https://apexroofing.com/contact",
      }),
    ).toBe(true);
  });
});
