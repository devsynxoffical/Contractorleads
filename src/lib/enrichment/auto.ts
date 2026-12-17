import { ADMIN_STAFF_ROLES } from "@/lib/roles";
import { createEnrichmentJob } from "./jobs";
import { getEnrichmentSettings, providerStatuses } from "./registry";
import type { EnrichmentTarget } from "./types";

/**
 * Automatic paid enrichment after a search (owner decision of 17 Dec 2026).
 *
 * Leads a paying workspace was billed for are queued as one background job on the normal
 * engine, so the same stop rules, acceptance, attempt records and private storage apply.
 * The job carries no customer fee: the lookup is part of the lead the workspace already
 * paid for. Free and trial workspaces keep the free sources only.
 */

export type AutoEnrichUser = { id: string; role?: string | null; subscriptionStatus?: string | null };

export type AutoEnrichLead = {
  id: string;
  businessName: string;
  website?: string | null;
  ownerName?: string | null;
  email?: string | null;
  phone?: string | null;
  city?: string | null;
  state?: string | null;
  country?: string | null;
};

/** Paying = an active subscription. Staff accounts count so the team can test it. */
export function isPayingWorkspace(user: AutoEnrichUser): boolean {
  if (user.role && (ADMIN_STAFF_ROLES as readonly string[]).includes(user.role)) return true;
  return (user.subscriptionStatus || "").toLowerCase().trim() === "active";
}

/**
 * Queue the job. Returns the job id, or null when nothing was queued (setting off, free
 * workspace, no paid provider connected, no leads). Never throws: a search must not fail
 * because enrichment could not be queued.
 */
export async function scheduleAutoEnrichment(
  user: AutoEnrichUser,
  searchId: string,
  leads: AutoEnrichLead[],
): Promise<string | null> {
  try {
    if (!leads.length || !isPayingWorkspace(user)) return null;
    const settings = await getEnrichmentSettings();
    if (!settings.autoEnrich?.enabled) return null;
    const providers = await providerStatuses();
    const paid = providers.filter((p) => p.paid && p.available);
    if (!paid.length) return null;

    const wantsMobile = settings.autoEnrich.mobile && paid.some((p) => p.targets.includes("mobile"));
    const targets: EnrichmentTarget[] = wantsMobile ? ["owner", "work_email", "mobile"] : ["owner", "work_email"];
    const job = await createEnrichmentJob({
      userId: user.id,
      name: "Automatic contact lookup",
      source: "leads",
      targets,
      preset: { revealMobile: wantsMobile },
      budgetCredits: 0,
      feePerRow: 0,
      idempotencyKey: `auto:${searchId}`,
      rows: leads.map((l) => ({
        leadId: l.id,
        businessName: l.businessName,
        website: l.website ?? null,
        ownerName: l.ownerName ?? null,
        email: l.email ?? null,
        phone: l.phone ?? null,
        city: l.city ?? null,
        state: l.state ?? null,
        country: l.country ?? null,
      })),
    });
    return job.id;
  } catch (err) {
    console.error("[auto-enrich] could not queue:", err instanceof Error ? err.message : err);
    return null;
  }
}
