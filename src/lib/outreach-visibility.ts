import { outreachRestored } from "@/lib/outreach-nav";

/**
 * Outreach tools (campaigns, mailboxes, inbox, SMS, scripts, pipeline board,
 * client reports) are retired for every account, admins included. The product
 * is a lead platform only.
 *
 * Nothing is deleted: the data stays in the database. Set OUTREACH_TOOLS=all
 * to bring the screens, links and sending jobs back.
 */
export async function userSeesOutreach(): Promise<boolean> {
  return outreachRestored();
}

/** Academy, the AI chat and the Facebook hub follow the same switch. */
export async function userSeesLegacyTools(): Promise<boolean> {
  return outreachRestored() || process.env.LEGACY_TOOLS === "all";
}
