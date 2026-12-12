import { describe, expect, it } from "vitest";
import { isRetiredPath } from "@/lib/outreach-nav";

describe("retired screens", () => {
  it("blocks the outreach, Academy and AI chat screens", () => {
    for (const p of [
      "/campaigns",
      "/campaigns/new",
      "/inbox",
      "/email-accounts",
      "/sms",
      "/scripts",
      "/leads/pipeline",
      "/reports",
      "/setup/email",
      "/academy/some-guide",
      "/ask-expert/settings",
      "/facebook",
    ]) {
      expect(isRetiredPath(p), p).toBe(true);
    }
  });

  it("leaves lead screens, public pages and the API alone", () => {
    for (const p of [
      "/",
      "/dashboard",
      "/leads",
      "/leads/search",
      "/leads/saved",
      "/email-verifier",
      "/email",
      "/email-lists",
      "/sms-marketing-for-contractors",
      "/setup",
      "/setup/api",
      "/billing",
      "/blog/facebook-ads-for-contractors",
      "/api/campaigns",
      "/admin/email",
    ]) {
      expect(isRetiredPath(p), p).toBe(false);
    }
  });
});
