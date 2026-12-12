/**
 * Billing with the lead quality bar, against a real Postgres.
 * Needs DATABASE_URL; skipped when no database is configured.
 */
import { afterAll, describe, expect, it } from "vitest";
import { prisma } from "@/lib/prisma";
import { unlockLeads } from "@/lib/lead-access";
import { freeLeadIds } from "@/lib/lead-quality";
import { getDataQualityReport } from "@/lib/admin-data-quality";
import { userSeesOutreach } from "@/lib/outreach-visibility";
import { CREDIT_COSTS } from "@/lib/constants";

const HAS_DB = Boolean(process.env.DATABASE_URL);
const d = HAS_DB ? describe : describe.skip;
const createdUsers: string[] = [];
const createdLeads: string[] = [];
const stamp = `${Date.now()}-${Math.round(Math.random() * 1e6)}`;

async function setup(credits: number) {
  const user = await prisma.user.create({
    data: {
      email: `quality-${stamp}-${createdUsers.length}@example.test`,
      passwordHash: "x",
      creditsRemaining: credits,
    },
  });
  createdUsers.push(user.id);
  const search = await prisma.search.create({
    data: { userId: user.id, industry: "Roofing", country: "US", locationScope: "local" },
  });
  const mk = async (data: { phone?: string; email?: string; emailStatus?: string }) => {
    const lead = await prisma.lead.create({
      data: {
        businessName: `Quality Test ${stamp} ${createdLeads.length}`,
        searchId: search.id,
        leadScore: 50,
        ...data,
      },
    });
    createdLeads.push(lead.id);
    return lead;
  };
  return { user, mk };
}

d("billing with the quality bar", () => {
  afterAll(async () => {
    await prisma.lead.deleteMany({ where: { id: { in: createdLeads } } });
    await prisma.user.deleteMany({ where: { id: { in: createdUsers } } });
  });

  it("charges contactable leads and gives the rest free", async () => {
    const { user, mk } = await setup(10);
    const leads = [
      await mk({ phone: "7135550142" }),
      await mk({ email: "owner@acme-roofing.test" }),
      await mk({}),
      await mk({ email: "x@dead.test", emailStatus: "invalid" }),
    ];
    const free = freeLeadIds(leads);
    expect(free).toHaveLength(2);

    const billed = await unlockLeads({
      userId: user.id,
      leadIds: leads.map((l) => l.id),
      action: "lead_generate",
      allowPartial: true,
      freeLeadIds: free,
    });

    expect(billed.newlyUnlocked).toHaveLength(2);
    expect(billed.freeUnlocked).toHaveLength(2);
    expect(billed.charged).toBe(2 * CREDIT_COSTS.lead);
    expect(billed.creditsRemaining).toBe(10 - 2 * CREDIT_COSTS.lead);
    expect(billed.unlockedIds).toHaveLength(4);

    const rows = await prisma.leadUnlock.findMany({ where: { userId: user.id } });
    expect(rows.filter((r) => r.credits === 0)).toHaveLength(2);

    // Running it again charges nothing.
    const again = await unlockLeads({
      userId: user.id,
      leadIds: leads.map((l) => l.id),
      action: "lead_generate",
      allowPartial: true,
      freeLeadIds: free,
    });
    expect(again.charged).toBe(0);
  });

  it("unlocks free leads even with no credits, and skips the paid ones", async () => {
    const { user, mk } = await setup(0);
    const paid = await mk({ phone: "7135550143" });
    const freeLead = await mk({});
    const billed = await unlockLeads({
      userId: user.id,
      leadIds: [paid.id, freeLead.id],
      action: "lead_generate",
      allowPartial: true,
      freeLeadIds: [freeLead.id],
    });
    expect(billed.charged).toBe(0);
    expect(billed.freeUnlocked).toEqual([freeLead.id]);
    expect(billed.skippedForCredits).toBe(1);
    expect(billed.unlockedIds).toEqual([freeLead.id]);
  });

  it("still refuses when there are no credits and nothing is free", async () => {
    const { user, mk } = await setup(0);
    const paid = await mk({ phone: "7135550144" });
    await expect(
      unlockLeads({ userId: user.id, leadIds: [paid.id], action: "lead_generate", allowPartial: true }),
    ).rejects.toThrow("INSUFFICIENT_CREDITS");
  });

  it("behaves as before when no free list is passed", async () => {
    const { user, mk } = await setup(5);
    const a = await mk({});
    const billed = await unlockLeads({ userId: user.id, leadIds: [a.id] });
    expect(billed.charged).toBe(CREDIT_COSTS.lead);
    expect(billed.freeUnlocked).toEqual([]);
  });

  it("data quality report adds up", async () => {
    const report = await getDataQualityReport();
    for (const w of report.windows) {
      expect(w.passesBar + w.failsBar).toBe(w.total);
      expect(w.withUsableEmail).toBeLessThanOrEqual(w.withEmail);
    }
    expect(report.windows[2].total).toBeGreaterThanOrEqual(report.windows[0].total);
    expect(report.unlocksLast30.free).toBeGreaterThanOrEqual(3);
  });

  it("hides outreach from an account that never used it, shows it once used", async () => {
    const { user } = await setup(1);
    expect(await userSeesOutreach({ id: user.id, role: "AGENCY" })).toBe(false);
    expect(await userSeesOutreach({ id: user.id, role: "SUPER_ADMIN" })).toBe(true);
    await prisma.script.create({
      data: { userId: user.id, type: "email", title: "t", content: "c" } as never,
    });
    expect(await userSeesOutreach({ id: user.id, role: "AGENCY" })).toBe(true);
  });
});
