import { prisma } from "@/lib/prisma";

/**
 * Outreach tools (campaigns, mailboxes, inbox, SMS, scripts, pipeline board,
 * client reports) are being retired in favour of a pure lead platform.
 *
 * They stay in the menu only for accounts that already use them, so nobody
 * loses access to running campaigns. The pages themselves are untouched.
 *
 * Set OUTREACH_TOOLS=all to show them to everyone again.
 */
export async function userSeesOutreach(user: {
  id: string;
  role: string;
  realAdminId?: string;
}): Promise<boolean> {
  if (process.env.OUTREACH_TOOLS === "all") return true;
  if (user.role === "SUPER_ADMIN" || user.role === "OWNER") return true;

  try {
    const where = { userId: user.id };
    const select = { id: true };
    const found = await Promise.all([
      prisma.campaign.findFirst({ where, select }),
      prisma.smtpAccount.findFirst({ where, select }),
      prisma.leadEmail.findFirst({ where, select }),
      prisma.leadSms.findFirst({ where, select }),
      prisma.script.findFirst({ where, select }),
    ]);
    return found.some(Boolean);
  } catch {
    // Never hide a paying customer's tools because a lookup failed.
    return true;
  }
}
