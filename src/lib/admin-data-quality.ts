import { prisma } from "@/lib/prisma";
import type { Prisma } from "@prisma/client";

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

export type DataQualityReport = {
  generatedAt: string;
  windows: QualityWindow[];
  unlocksLast30: { paid: number; free: number };
};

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

  const [last7, last30, all, paid, free] = await Promise.all([
    windowCounts("last7", "Last 7 days", new Date(now - 7 * day)),
    windowCounts("last30", "Last 30 days", since30),
    windowCounts("all", "All time", null),
    prisma.leadUnlock.count({
      where: { createdAt: { gte: since30 }, credits: { gt: 0 } },
    }),
    prisma.leadUnlock.count({
      where: { createdAt: { gte: since30 }, credits: 0 },
    }),
  ]);

  return {
    generatedAt: new Date(now).toISOString(),
    windows: [last7, last30, all],
    unlocksLast30: { paid, free },
  };
}
