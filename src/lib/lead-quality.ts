/**
 * Lead quality bar. A lead that fails the bar is still shown to the customer,
 * but it is unlocked free of charge: no credit is taken for a business the
 * customer has no way to contact.
 *
 * Pure functions only (no database, no network) so the rule is easy to test
 * and to tighten later.
 */

export type LeadQualityInput = {
  phone?: string | null;
  email?: string | null;
  /** safe | catchall | role | invalid | unknown */
  emailStatus?: string | null;
  /** verified | invalid | risky | manual */
  verificationStatus?: string | null;
};

export type LeadQualityVerdict = {
  /** True when the lead is good enough to charge a credit for. */
  billable: boolean;
  reason: "contactable" | "no_contact_details";
  hasPhone: boolean;
  hasUsableEmail: boolean;
};

/** At least 7 digits: enough to be a real number in any supported country. */
export function hasDialablePhone(phone?: string | null): boolean {
  if (!phone) return false;
  return phone.replace(/\D/g, "").length >= 7;
}

/** An email counts only when it is well formed and not known to be dead. */
export function hasUsableEmail(lead: LeadQualityInput): boolean {
  const email = lead.email?.trim();
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return false;
  if (lead.emailStatus === "invalid") return false;
  if (lead.verificationStatus === "invalid") return false;
  return true;
}

export function assessLeadQuality(lead: LeadQualityInput): LeadQualityVerdict {
  const phone = hasDialablePhone(lead.phone);
  const email = hasUsableEmail(lead);
  const billable = phone || email;
  return {
    billable,
    reason: billable ? "contactable" : "no_contact_details",
    hasPhone: phone,
    hasUsableEmail: email,
  };
}

/** Ids of the leads in a result set that must not cost the customer a credit. */
export function freeLeadIds<T extends LeadQualityInput & { id: string }>(
  leads: T[],
): string[] {
  return leads.filter((l) => !assessLeadQuality(l).billable).map((l) => l.id);
}
