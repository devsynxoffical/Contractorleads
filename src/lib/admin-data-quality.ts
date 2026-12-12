import { prisma } from "@/lib/prisma";
import type { Prisma } from "@prisma/client";
import { FREE_EMAIL_PROVIDERS } from "@/lib/email-verifier";
import { plausiblePersonName } from "@/lib/services/owner-discovery";
import { websiteDomain } from "@/lib/services/lead-identity";
import { ownerView, type OwnerSourceLead } from "@/lib/owner-consistency";

/**
 * Fill rates for the lead pool: how many leads carry each contact field, and
 * how many pass the quality bar in lead-quality.ts. Read-only counts.
 */

export type QualityWindow = {
  key: "last7" | "last30" | "all";
  label: string;
  total: number;
  withPhone: number;
  withEmail: number;
  withUsableEmail: number;
  emailChecked: number;
  emailInvalid: number;
  /** The mail server confirmed this exact mailbox exists. */
  mailboxConfirmed: number;
  /** A personal address for the owner or decision maker is stored. */
  withOwnerEmail: number;
  /** The owner's personal LinkedIn profile is stored. */
  withOwnerLinkedIn: number;
  withOwner: number;
  withWebsite: number;
  /** Has a phone or a usable email: charged when returned by a search. */
  passesBar: number;
  /** Neither phone nor usable email: unlocked free. */
  failsBar: number;
};

/** Stored data that does not agree with itself. Each count should be zero. */
export type MismatchAudit = {
  /** Leads examined: the most recent ones that carry owner data. */
  examined: number;
  /** Owner name that is not a person's name (a trade word or the business itself). */
  ownerNotAPerson: number;
  /** Owner email on a different domain than the business website. */
  ownerEmailOffDomain: number;
  /** Owner LinkedIn address that does not contain the owner's name. */
  linkedinNameMismatch: number;
  /** Main email on a different company domain than the website (free mail excluded). */
  emailOffDomain: number;
  /** Leads where the lead page and exports hold back some stored owner data. */
  ownerDataWithheld: number;
};

export type DataQualityReport = {
  generatedAt: string;
  windows: QualityWindow[];
  unlocksLast30: { paid: number; free: number };
  mismatches: MismatchAudit;
};

type AuditLead = OwnerSourceLead & {
  ownerName: string | null;
  email: string | null;
  website: string | null;
  decisionMakerEmail: string | null;
  linkedinOwnerUrl: string | null;
};

function emailDomain(email: string | null): string {
  const at = (email ?? "").lastIndexOf("@");
  return at === -1 ? "" : (email as string).slice(at + 1).trim().toLowerCase();
}

function sameOrSubdomain(a: string, b: string): boolean {
  return a === b || a.endsWith(`.${b}`) || b.endsWith(`.${a}`);
}

/** Pure check of one lead, so it can be tested without a database. */
export function auditLead(lead: AuditLead): Omit<MismatchAudit, "examined"> {
  const out = {
    ownerNotAPerson: 0,
    ownerEmailOffDomain: 0,
    linkedinNameMismatch: 0,
    emailOffDomain: 0,
    ownerDataWithheld: ownerView(lead).withheld.length ? 1 : 0,
  };
  const site = websiteDomain(lead.website);
  const owner = (lead.ownerName ?? "").trim();

  if (owner && !plausiblePersonName(owner, lead.businessName)) out.ownerNotAPerson = 1;

  const ownerMail = emailDomain(lead.decisionMakerEmail);
  if (ownerMail && site && !FREE_EMAIL_PROVIDERS.has(ownerMail) && !sameOrSubdomain(ownerMail, site)) {
    out.ownerEmailOffDomain = 1;
  }

  const mail = emailDomain(lead.email);
  if (mail && site && !FREE_EMAIL_PROVIDERS.has(mail) && !sameOrSubdomain(mail, site)) {
    out.emailOffDomain = 1;
  }

  if (owner && lead.linkedinOwnerUrl) {
    const slug = (lead.linkedinOwnerUrl.match(/linkedin\.com\/in\/([^/?#]+)/i)?.[1] ?? "")
      .toLowerCase()
      .replace(/[^a-z]/g, "");
    const parts = owner.toLowerCase().replace(/[^a-z\s]/g, "").split(/\s+/).filter((p) => p.length >= 2);
    const first = parts[0] ?? "";
    const last = parts[parts.length - 1] ?? "";
    if (slug && !(slug.includes(last) || slug.includes(first))) out.linkedinNameMismatch = 1;
  }
  return out;
}

async function mismatchAudit(): Promise<MismatchAudit> {
  const rows = await prisma.lead.findMany({
    where: {
      OR: [
        { ownerName: { not: null } },
        { decisionMakerEmail: { not: null } },
        { linkedinOwnerUrl: { not: null } },
      ],
    },
    orderBy: { createdAt: "desc" },
    take: 3000,
    select: {
      businessName: true,
      ownerName: true,
      email: true,
      website: true,
      decisionMakerEmail: true,
      linkedinOwnerUrl: true,
      phone: true,
      ownerTitle: true,
      ownerSourceUrl: true,
      decisionMakerName: true,
      decisionMakerTitle: true,
      decisionMakerRole: true,
      decisionMakerEmailVerification: true,
      decisionMakerDirectPhone: true,
      decisionMakerPhoneType: true,
      decisionMakerLinkedIn: true,
      decisionMakerSource: true,
    },
  });
  const total: MismatchAudit = {
    examined: rows.length,
    ownerNotAPerson: 0,
    ownerEmailOffDomain: 0,
    linkedinNameMismatch: 0,
    emailOffDomain: 0,
    ownerDataWithheld: 0,
  };
  for (const row of rows) {
    const r = auditLead(row);
    total.ownerNotAPerson += r.ownerNotAPerson;
    total.ownerEmailOffDomain += r.ownerEmailOffDomain;
    total.linkedinNameMismatch += r.linkedinNameMismatch;
    total.emailOffDomain += r.emailOffDomain;
    total.ownerDataWithheld += r.ownerDataWithheld;
  }
  return total;
}

const present = (field: "phone" | "email" | "ownerName" | "website") =>
  ({ AND: [{ [field]: { not: null } }, { [field]: { not: "" } }] }) as Prisma.LeadWhereInput;

const usableEmail: Prisma.LeadWhereInput = {
  AND: [
    present("email"),
    { emailStatus: { not: "invalid" } },
    { verificationStatus: { not: "invalid" } },
  ],
};

async function windowCounts(
  key: QualityWindow["key"],
  label: string,
  since: Date | null,
): Promise<QualityWindow> {
  const base: Prisma.LeadWhereInput = since ? { createdAt: { gte: since } } : {};
  const count = (where: Prisma.LeadWhereInput) =>
    prisma.lead.count({ where: { AND: [base, where] } });

  const [
    total,
    withPhone,
    withEmail,
    withUsableEmail,
    emailChecked,
    emailInvalid,
    mailboxConfirmed,
    withOwnerEmail,
    withOwnerLinkedIn,
    withOwner,
    withWebsite,
    passesBar,
  ] = await Promise.all([
    count({}),
    count(present("phone")),
    count(present("email")),
    count(usableEmail),
    count({ AND: [present("email"), { emailVerifySource: { not: null } }] }),
    count({ AND: [present("email"), { emailStatus: "invalid" }] }),
    count({ AND: [present("email"), { emailStatus: "safe" }] }),
    count({
      AND: [
        { decisionMakerEmail: { not: null } },
        { decisionMakerEmail: { not: "" } },
      ],
    }),
    count({
      AND: [
        { linkedinOwnerUrl: { not: null } },
        { linkedinOwnerUrl: { not: "" } },
      ],
    }),
    count(present("ownerName")),
    count(present("website")),
    count({ OR: [present("phone"), usableEmail] }),
  ]);

  return {
    key,
    label,
    total,
    withPhone,
    withEmail,
    withUsableEmail,
    emailChecked,
    emailInvalid,
    mailboxConfirmed,
    withOwnerEmail,
    withOwnerLinkedIn,
    withOwner,
    withWebsite,
    passesBar,
    failsBar: total - passesBar,
  };
}

export async function getDataQualityReport(): Promise<DataQualityReport> {
  const day = 24 * 60 * 60 * 1000;
  const now = Date.now();
  const since30 = new Date(now - 30 * day);

  const [last7, last30, all, paid, free, mismatches] = await Promise.all([
    windowCounts("last7", "Last 7 days", new Date(now - 7 * day)),
    windowCounts("last30", "Last 30 days", since30),
    windowCounts("all", "All time", null),
    prisma.leadUnlock.count({
      where: { createdAt: { gte: since30 }, credits: { gt: 0 } },
    }),
    prisma.leadUnlock.count({
      where: { createdAt: { gte: since30 }, credits: 0 },
    }),
    mismatchAudit(),
  ]);

  return {
    generatedAt: new Date(now).toISOString(),
    windows: [last7, last30, all],
    unlocksLast30: { paid, free },
    mismatches,
  };
}
