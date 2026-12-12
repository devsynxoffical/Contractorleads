import { describe, expect, it } from "vitest";
import {
  guessableDomain,
  ownerEmailCandidates,
  schedulePostSearchVerification,
  verifyLeadAfterSearch,
  type PostSearchDeps,
} from "@/lib/services/post-search-verify";
import type { EmailVerificationResult } from "@/lib/email-verifier";

type Answer = { status: string; smtp?: "passed" | "failed" | "unreachable" | "skipped"; source?: string };

function harness(answers: Record<string, Answer>, fallback: Answer = { status: "invalid", smtp: "failed" }) {
  const calls: string[] = [];
  const saved: Array<{ id: string; status: string }> = [];
  const owner: Array<{ id: string; email: string; alsoPrimary: boolean }> = [];
  const deps: PostSearchDeps = {
    verify: async (email) => {
      calls.push(email);
      const a = answers[email] ?? fallback;
      return {
        email,
        emailStatus: a.status,
        emailVerifySource: a.source ?? (a.smtp === "passed" || a.smtp === "failed" ? "smtp_handshake" : "mx_dns"),
        checks: { smtpCheck: a.smtp ?? "passed" },
      } as unknown as EmailVerificationResult;
    },
    saveVerification: async (id, r) => {
      saved.push({ id, status: r.emailStatus });
    },
    saveOwnerEmail: async (id, email, _r, alsoPrimary) => {
      owner.push({ id, email, alsoPrimary });
    },
  };
  return { deps, calls, saved, owner };
}

const base = { id: "L1", businessName: "Acme Roofing", website: "https://www.acmeroofing.com" };

describe("owner email candidates", () => {
  it("builds the common patterns from a full name", () => {
    expect(ownerEmailCandidates("María López Jr.", "acme.com")).toEqual([
      "maria@acme.com",
      "maria.lopez@acme.com",
      "mlopez@acme.com",
      "marialopez@acme.com",
    ]);
  });
  it("needs a first and last name", () => {
    expect(ownerEmailCandidates("Maria", "acme.com")).toEqual([]);
  });
  it("refuses shared hosts and free mail domains", () => {
    expect(guessableDomain("https://www.facebook.com/acmeroofing")).toBeNull();
    expect(guessableDomain("acme.wixsite.com/home")).toBeNull();
    expect(guessableDomain("gmail.com")).toBeNull();
    expect(guessableDomain("https://www.acmeroofing.com/contact")).toBe("acmeroofing.com");
  });
});

describe("after-search verification", () => {
  it("saves a real mailbox answer for the email already found", async () => {
    const h = harness({ "maria@acmeroofing.com": { status: "safe" } });
    const out = await verifyLeadAfterSearch(
      { ...base, email: "maria@acmeroofing.com", emailVerifySource: "mx_dns", ownerName: "Maria Lopez" },
      h.deps,
    );
    expect(out.mailboxChecked).toBe(true);
    expect(h.saved).toEqual([{ id: "L1", status: "safe" }]);
    expect(h.calls).toHaveLength(1); // already an owner address: no guessing
  });

  it("finds the owner address when only info@ was published", async () => {
    const h = harness({
      "info@acmeroofing.com": { status: "role" },
      "maria.lopez@acmeroofing.com": { status: "safe" },
    });
    const out = await verifyLeadAfterSearch(
      { ...base, email: "info@acmeroofing.com", emailVerifySource: "mx_dns", ownerName: "Maria Lopez" },
      h.deps,
    );
    expect(out.ownerEmailFound).toBe("maria.lopez@acmeroofing.com");
    expect(h.owner).toEqual([{ id: "L1", email: "maria.lopez@acmeroofing.com", alsoPrimary: false }]);
  });

  it("makes the confirmed owner address the main email when none existed", async () => {
    const h = harness({ "maria@acmeroofing.com": { status: "safe" } });
    const out = await verifyLeadAfterSearch({ ...base, ownerName: "Maria Lopez" }, h.deps);
    expect(out.ownerEmailFound).toBe("maria@acmeroofing.com");
    expect(h.owner[0].alsoPrimary).toBe(true);
  });

  it("never keeps a guess on a catch-all domain", async () => {
    const h = harness({}, { status: "catchall" });
    const out = await verifyLeadAfterSearch({ ...base, ownerName: "Maria Lopez" }, h.deps);
    expect(out.ownerEmailFound).toBeNull();
    expect(h.owner).toEqual([]);
    expect(h.calls).toHaveLength(1); // stops at the first catch-all answer
  });

  it("does not guess when the mail server cannot be reached", async () => {
    const h = harness({}, { status: "unknown", smtp: "unreachable" });
    const out = await verifyLeadAfterSearch(
      { ...base, email: "info@acmeroofing.com", ownerName: "Maria Lopez" },
      h.deps,
    );
    expect(out.mailboxChecked).toBe(false);
    expect(h.saved).toEqual([]);
    expect(h.calls).toEqual(["info@acmeroofing.com"]);
  });

  it("stores nothing when no pattern is confirmed, and tries at most four", async () => {
    const h = harness({});
    const out = await verifyLeadAfterSearch({ ...base, ownerName: "Maria Lopez" }, h.deps);
    expect(out.ownerEmailFound).toBeNull();
    expect(h.owner).toEqual([]);
    expect(h.calls).toHaveLength(4);
  });

  it("does not guess without a real owner name or on a shared host", async () => {
    const h = harness({}, { status: "safe" });
    await verifyLeadAfterSearch({ ...base, ownerName: "Acme Roofing" }, h.deps);
    await verifyLeadAfterSearch(
      { ...base, website: "https://facebook.com/acme", ownerName: "Maria Lopez" },
      h.deps,
    );
    expect(h.calls).toEqual([]);
  });

  it("does not recheck an address that already has a mailbox result", async () => {
    const h = harness({});
    await verifyLeadAfterSearch(
      { ...base, email: "maria@acmeroofing.com", emailStatus: "safe", emailVerifySource: "smtp_handshake" },
      h.deps,
    );
    expect(h.calls).toEqual([]);
  });

  it("caps the batch and survives a failing check", async () => {
    const h = harness({}, { status: "safe" });
    let n = 0;
    const deps: PostSearchDeps = {
      ...h.deps,
      verify: async (email) => {
        n += 1;
        if (n === 2) throw new Error("boom");
        return h.deps.verify(email);
      },
    };
    const leads = Array.from({ length: 10 }, (_, i) => ({
      id: `L${i}`,
      businessName: "Acme",
      email: `person${i}@acme${i}.com`,
    }));
    const out = await schedulePostSearchVerification(leads, { maxLeads: 5, concurrency: 2, deps });
    expect(out).toHaveLength(4);
    expect(n).toBe(5);
  });
});
