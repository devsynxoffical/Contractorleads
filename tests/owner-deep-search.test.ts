import { describe, expect, it, vi } from "vitest";

vi.mock("@/lib/prisma", () => ({ prisma: {} }));

import {
  deepOwnerSearch,
  ownerFromLinkedInHit,
  ownerFromProfileHit,
  parseLinkedInTitle,
  runPostSearchOwnerSearch,
} from "@/lib/services/owner-deep-search";

const BIZ = "Summit Peak Roofing";
const hit = (url: string, title: string, snippet: string) => ({ url, title, snippet });

describe("owner from a business profile page", () => {
  it("reads the BBB business management line", () => {
    const o = ownerFromProfileHit(
      hit(
        "https://www.bbb.org/us/tx/austin/profile/roofing/summit-peak-roofing-123",
        "Summit Peak Roofing | BBB Business Profile",
        "Business Management: Mr. Daniel R. Okafor, Owner. Contact Information ...",
      ),
      BIZ,
    );
    expect(o).toMatchObject({ name: "Daniel Okafor", role: "Owner" });
    expect(o?.sourceUrl).toContain("bbb.org");
  });

  it("reads a Facebook page that names the owner", () => {
    const o = ownerFromProfileHit(
      hit(
        "https://www.facebook.com/summitpeakroofing/",
        "Summit Peak Roofing - Austin TX | Facebook",
        "Family business owned and operated by Maria Delgado since 2009.",
      ),
      BIZ,
    );
    expect(o).toMatchObject({ name: "Maria Delgado", role: "Owner" });
  });

  it("ignores a directory page that lists several contractors", () => {
    expect(
      ownerFromProfileHit(
        hit(
          "https://www.bbb.org/us/tx/austin/category/roofing-contractors",
          "Roofing Contractors near Austin, TX | Better Business Bureau",
          "Summit Peak Roofing ... Lone Star Roofs. Owner: Kevin Brandt ...",
        ),
        BIZ,
      ),
    ).toBeNull();
  });

  it("ignores sites that are not business profiles, staff who are not owners, and non-names", () => {
    expect(
      ownerFromProfileHit(hit("https://randomblog.com/x", "Summit Peak Roofing review", "Owner: Daniel Okafor"), BIZ),
    ).toBeNull();
    expect(
      ownerFromProfileHit(
        hit("https://www.facebook.com/summitpeakroofing/", "Summit Peak Roofing | Facebook", "Call Jenna Wells, Office Manager, for a quote."),
        BIZ,
      ),
    ).toBeNull();
    expect(
      ownerFromProfileHit(
        hit("https://www.facebook.com/summitpeakroofing/", "Summit Peak Roofing | Facebook", "locally owned by great people, owner: quality roofing"),
        BIZ,
      ),
    ).toBeNull();
  });
});

describe("owner LinkedIn profile", () => {
  it("parses a LinkedIn result title", () => {
    expect(parseLinkedInTitle("Daniel Okafor - Owner - Summit Peak Roofing | LinkedIn")).toEqual({
      name: "Daniel Okafor",
      headline: "Owner - Summit Peak Roofing",
    });
    expect(parseLinkedInTitle("Summit Peak Roofing | LinkedIn")).toBeNull();
  });

  it("accepts a profile with an owner title at this business", () => {
    const p = ownerFromLinkedInHit(
      hit("https://www.linkedin.com/in/daniel-okafor-12ab34", "Daniel Okafor - Owner - Summit Peak Roofing | LinkedIn", "Austin, Texas"),
      BIZ,
    );
    expect(p).toMatchObject({ name: "Daniel Okafor", role: "Owner", confidence: 92 });
    expect(p?.url).toBe("https://www.linkedin.com/in/daniel-okafor-12ab34/");
  });

  it("rejects an employee of the business", () => {
    expect(
      ownerFromLinkedInHit(
        hit("https://www.linkedin.com/in/jenna-wells", "Jenna Wells - Estimator - Summit Peak Roofing | LinkedIn", "Austin"),
        BIZ,
      ),
    ).toBeNull();
  });

  it("rejects an owner of some other business", () => {
    expect(
      ownerFromLinkedInHit(
        hit("https://www.linkedin.com/in/kevin-brandt", "Kevin Brandt - Owner - Lone Star Roofs | LinkedIn", "Roofing in Austin"),
        BIZ,
      ),
    ).toBeNull();
  });

  it("with a known owner, accepts only that person's profile", () => {
    const own = hit("https://www.linkedin.com/in/maria-delgado", "Maria Delgado - Summit Peak Roofing | LinkedIn", "Austin");
    expect(ownerFromLinkedInHit(own, BIZ, "Maria Delgado")?.confidence).toBe(95);
    const other = hit("https://www.linkedin.com/in/daniel-okafor", "Daniel Okafor - President - Summit Peak Roofing | LinkedIn", "");
    expect(ownerFromLinkedInHit(other, BIZ, "Maria Delgado")).toBeNull();
  });
});

describe("deep owner search", () => {
  it("finds the owner on a profile page, then that owner's LinkedIn", async () => {
    const queries: string[] = [];
    const search = async (q: string) => {
      queries.push(q);
      if (q.includes("site:bbb.org")) {
        return [hit("https://www.bbb.org/p/summit-peak-roofing", "Summit Peak Roofing | BBB", "Business Management: Mr. Daniel Okafor, Owner")];
      }
      return [
        hit("https://www.linkedin.com/in/jenna-wells", "Jenna Wells - Estimator - Summit Peak Roofing | LinkedIn", ""),
        hit("https://www.linkedin.com/in/daniel-okafor", "Daniel Okafor - Summit Peak Roofing | LinkedIn", ""),
      ];
    };
    const r = await deepOwnerSearch({ id: "1", businessName: BIZ, city: "Austin", state: "TX" }, search);
    expect(r).toMatchObject({
      ownerName: "Daniel Okafor",
      ownerRole: "Owner",
      linkedinUrl: "https://www.linkedin.com/in/daniel-okafor/",
    });
    expect(queries[1]).toContain('"Daniel Okafor"');
  });

  it("skips the owner query when the owner is known and returns nothing when nothing matches", async () => {
    const queries: string[] = [];
    const search = async (q: string) => {
      queries.push(q);
      return [];
    };
    const r = await deepOwnerSearch({ id: "1", businessName: BIZ, ownerName: "Maria Delgado" }, search);
    expect(queries).toHaveLength(1);
    expect(r.ownerName).toBeNull();
    expect(r.linkedinUrl).toBeNull();
  });

  it("background run fills lead objects, saves, and survives a failing search", async () => {
    const saved: string[] = [];
    const leads = [
      { id: "a", businessName: BIZ, city: "Austin", ownerName: null, linkedinOwnerUrl: null },
      { id: "b", businessName: "Broken Co Plumbing", ownerName: null, linkedinOwnerUrl: null },
      { id: "c", businessName: "Done Electric", ownerName: "Sam Ortiz", linkedinOwnerUrl: "https://www.linkedin.com/in/sam-ortiz/" },
    ];
    const search = async (q: string) => {
      if (q.includes("Broken")) throw new Error("search down");
      if (q.includes("site:bbb.org")) {
        return [hit("https://www.facebook.com/summitpeak", "Summit Peak Roofing | Facebook", "Owner: Daniel Okafor")];
      }
      return [];
    };
    const stats = await runPostSearchOwnerSearch(leads, {
      search,
      save: async (id) => {
        saved.push(id);
      },
    });
    expect(stats).toEqual({ checked: 2, ownersFound: 1, linkedinFound: 0 });
    expect(saved).toEqual(["a"]);
    expect(leads[0].ownerName).toBe("Daniel Okafor");
  });
});
