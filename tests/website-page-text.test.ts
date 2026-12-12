import { describe, expect, it, vi } from "vitest";

const pages: Record<string, string> = {
  "https://acme-roofing.test/":
    '<html><head><script>var est = "since 1901";</script><style>.a{}</style></head><body><h1>Acme Roofing</h1><p>Family owned since 1998.</p><a href="/about">About</a><a href="mailto:info@acme-roofing.test">Email</a></body></html>',
  "https://acme-roofing.test/about":
    "<html><body><p>Our team of 12 roofers serves Houston.</p><p>Owner: Maria Lopez</p></body></html>",
};

vi.mock("@/lib/safe-fetch", () => ({
  safeFetch: vi.fn(async (url: string) => {
    const html = pages[url] ?? pages[url.replace(/\/$/, "")];
    return {
      ok: Boolean(html),
      headers: { get: () => "text/html; charset=utf-8" },
      text: async () => html ?? "",
    };
  }),
}));

import { extractWebsitePeople } from "@/lib/services/website-people";
import { extractEstablishedYear } from "@/lib/services/sme-intelligence";

describe("website page text", () => {
  it("returns visible text from the pages read, without scripts", async () => {
    const result = await extractWebsitePeople("https://acme-roofing.test/", { budgetMs: 4000 });
    expect(result.pageText).toContain("Family owned since 1998");
    expect(result.pageText).toContain("team of 12 roofers");
    expect(result.pageText).not.toContain("1901");
    expect(result.email).toBe("info@acme-roofing.test");
    expect(result.allEmails).toContain("info@acme-roofing.test");
  });

  it("finds the founding year in page text, and none in page addresses", async () => {
    const result = await extractWebsitePeople("https://acme-roofing.test/", { budgetMs: 4000 });
    expect(extractEstablishedYear(result.pageText ?? "").establishedYear).toBe(1998);
    expect(extractEstablishedYear(result.pagesChecked.join(" ")).establishedYear).toBeNull();
  });
});
