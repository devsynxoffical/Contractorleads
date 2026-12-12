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

import { auditLead } from "@/lib/admin-data-quality";

describe("mismatch audit", () => {
  const base = {
    businessName: "Summit Peak Roofing",
    ownerName: "Daniel Okafor",
    email: "info@summitpeakroofing.com",
    website: "https://www.summitpeakroofing.com",
    decisionMakerEmail: "daniel@summitpeakroofing.com",
    linkedinOwnerUrl: "https://www.linkedin.com/in/daniel-okafor-12ab/",
  };
  const zero = { ownerNotAPerson: 0, ownerEmailOffDomain: 0, linkedinNameMismatch: 0, emailOffDomain: 0, ownerDataWithheld: 0 };

  it("passes a consistent lead and a business that publishes a free mail address", () => {
    expect(auditLead(base)).toEqual(zero);
    expect(auditLead({ ...base, email: "summitpeak@gmail.com" })).toEqual(zero);
  });

  it("flags each kind of mismatch", () => {
    expect(auditLead({ ...base, ownerName: "Quality Roofing" }).ownerNotAPerson).toBe(1);
    expect(auditLead({ ...base, decisionMakerEmail: "daniel@otherroofer.com" }).ownerEmailOffDomain).toBe(1);
    expect(auditLead({ ...base, email: "sales@otherroofer.com" }).emailOffDomain).toBe(1);
    expect(
      auditLead({ ...base, linkedinOwnerUrl: "https://www.linkedin.com/in/kevin-brandt/" }).linkedinNameMismatch,
    ).toBe(1);
  });
});

import { companyInTitle, emailFitsName, ownerView } from "@/lib/owner-consistency";

describe("owner consistency", () => {
  const good = {
    businessName: "Summit Peak Roofing",
    website: "https://summitpeakroofing.com",
    phone: "(512) 555-0142",
    ownerName: "Daniel Okafor",
    ownerTitle: "Owner",
    decisionMakerEmail: "daniel@summitpeakroofing.com",
    decisionMakerEmailVerification: "verified",
    decisionMakerDirectPhone: "(512) 555-0199",
    decisionMakerPhoneType: "direct_mobile",
    linkedinOwnerUrl: "https://www.linkedin.com/in/daniel-okafor-12ab/",
  };

  it("shows a consistent owner in full", () => {
    expect(ownerView(good)).toMatchObject({
      name: "Daniel Okafor",
      title: "Owner",
      email: "daniel@summitpeakroofing.com",
      emailConfirmed: true,
      phone: "(512) 555-0199",
      linkedin: "https://www.linkedin.com/in/daniel-okafor-12ab/",
      withheld: [],
    });
  });

  it("holds back a person whose title names another company, with their email", () => {
    const v = ownerView({
      businessName: "Floor Covering Weekly",
      website: "https://www.floorcoveringweekly.com",
      phone: "+1 212-649-7981",
      decisionMakerName: "Michael Longwill",
      decisionMakerRole: "Owner And President Of Airbase",
      decisionMakerEmail: "mflinn@hearst.com",
      decisionMakerEmailVerification: "verified",
      decisionMakerDirectPhone: "+1 212-649-7981",
      decisionMakerPhoneType: "main_company",
    });
    expect(v.name).toBeNull();
    expect(v.email).toBeNull();
    expect(v.phone).toBeNull();
    expect(v.withheld.join(" ")).toContain("Airbase");
  });

  it("holds back an owner email on another company's domain or one that is not this person's", () => {
    expect(ownerView({ ...good, decisionMakerEmail: "mflinn@hearst.com" }).email).toBeNull();
    expect(ownerView({ ...good, decisionMakerEmail: "kevin@summitpeakroofing.com" }).email).toBeNull();
    expect(ownerView({ ...good, decisionMakerEmail: "info@summitpeakroofing.com" }).email).toBeNull();
    expect(ownerView({ ...good, decisionMakerEmail: "dokafor@summitpeakroofing.com" }).email).toBe(
      "dokafor@summitpeakroofing.com",
    );
  });

  it("never shows the business line as the owner's direct phone, or an unconfirmed email as confirmed", () => {
    expect(ownerView({ ...good, decisionMakerDirectPhone: "512-555-0142" }).phone).toBeNull();
    expect(ownerView({ ...good, decisionMakerPhoneType: "main_company" }).phone).toBeNull();
    expect(ownerView({ ...good, decisionMakerEmailVerification: "unverified" }).emailConfirmed).toBe(false);
  });

  it("holds back a LinkedIn profile that is someone else's and a name that is not a person", () => {
    expect(ownerView({ ...good, linkedinOwnerUrl: "https://www.linkedin.com/in/kevin-brandt/" }).linkedin).toBeNull();
    const v = ownerView({ ...good, ownerName: "Quality Roofing" });
    expect(v.name).toBeNull();
    expect(v.email).toBeNull();
  });

  it("reads the company out of a title and keeps titles that name this business or a job function", () => {
    expect(companyInTitle("Owner And President Of Airbase")).toBe("Airbase");
    expect(companyInTitle("Director of Operations")).toBeNull();
    expect(ownerView({ ...good, ownerTitle: "Owner at Summit Peak Roofing LLC" }).name).toBe("Daniel Okafor");
    expect(ownerView({ ...good, ownerTitle: "Director of Operations" }).name).toBe("Daniel Okafor");
    expect(emailFitsName("mflinn@hearst.com", "Michael Longwill")).toBe(false);
  });
});
