import { describe, expect, it } from "vitest";
import { assessLeadQuality, freeLeadIds, hasUsableEmail } from "@/lib/lead-quality";
import { emailCheckFields, isRoleAddress } from "@/lib/services/email-domain-check";
import { OUTREACH_NAV_HREFS } from "@/lib/outreach-nav";

describe("lead quality bar", () => {
  it("charges for a lead with a phone", () => {
    expect(assessLeadQuality({ phone: "(713) 555-0142" }).billable).toBe(true);
  });

  it("charges for a lead with a usable email and no phone", () => {
    const v = assessLeadQuality({ email: "owner@acmeroofing.com", emailStatus: "unknown" });
    expect(v.billable).toBe(true);
    expect(v.hasPhone).toBe(false);
  });

  it("gives a lead with no phone and no email free", () => {
    const v = assessLeadQuality({ phone: null, email: null });
    expect(v.billable).toBe(false);
    expect(v.reason).toBe("no_contact_details");
  });

  it("does not count an invalid or malformed email", () => {
    expect(hasUsableEmail({ email: "owner@dead.example", emailStatus: "invalid" })).toBe(false);
    expect(hasUsableEmail({ email: "owner@ok.com", verificationStatus: "invalid" })).toBe(false);
    expect(hasUsableEmail({ email: "not-an-email" })).toBe(false);
    expect(assessLeadQuality({ email: "x@dead.example", emailStatus: "invalid" }).billable).toBe(false);
  });

  it("does not count a phone that is too short to dial", () => {
    expect(assessLeadQuality({ phone: "555" }).billable).toBe(false);
  });

  it("lists only the failing leads as free", () => {
    const ids = freeLeadIds([
      { id: "a", phone: "7135550142" },
      { id: "b" },
      { id: "c", email: "x@dead.example", emailStatus: "invalid" },
      { id: "d", email: "info@ok.com" },
    ]);
    expect(ids).toEqual(["b", "c"]);
  });
});

describe("email domain check fields", () => {
  const ok = {
    checked: true,
    acceptsMail: true,
    emailStatus: "unknown" as const,
    emailSubStatus: "domain_accepts_mail" as const,
    emailBounceRisk: "medium" as const,
  };

  it("spots role addresses", () => {
    expect(isRoleAddress("info@acme.com")).toBe(true);
    expect(isRoleAddress("maria.lopez@acme.com")).toBe(false);
  });

  it("records a DNS check and never calls it safe", () => {
    const f = emailCheckFields("maria@acme.com", ok, null);
    expect(f.emailVerifySource).toBe("mx_dns");
    expect(f.emailStatus).toBe("unknown");
  });

  it("keeps a stronger stored verification for the same address", () => {
    const f = emailCheckFields("maria@acme.com", ok, {
      email: "Maria@acme.com",
      emailVerifySource: "smtp_handshake",
    });
    expect(f).toEqual({});
  });

  it("clears an old status when the address changed and no check ran", () => {
    const f = emailCheckFields("new@acme.com", null, {
      email: "old@acme.com",
      emailVerifySource: "smtp_handshake",
    });
    expect(f.emailStatus).toBe("unknown");
    expect(f.emailVerifySource).toBeNull();
  });

  it("writes nothing when there is no email and nothing stored", () => {
    expect(emailCheckFields(null, null, null)).toEqual({});
  });
});

describe("retired outreach menu", () => {
  it("never hides the lead tools", () => {
    for (const href of ["/leads/search", "/leads", "/email-verifier", "/billing", "/segments"]) {
      expect(OUTREACH_NAV_HREFS.has(href)).toBe(false);
    }
    expect(OUTREACH_NAV_HREFS.has("/campaigns")).toBe(true);
  });
});
