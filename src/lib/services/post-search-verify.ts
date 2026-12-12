import { prisma } from "@/lib/prisma";
import {
  FREE_EMAIL_PROVIDERS,
  verifyEmailAddress,
  type EmailVerificationResult,
} from "@/lib/email-verifier";
import { saveLeadEmailVerification } from "@/lib/email-verifier-db";
import { websiteDomain } from "./lead-identity";
import { plausiblePersonName } from "./owner-discovery";
import { classifyEmail } from "./sme-intelligence";

/**
 * After a search returns, check the emails properly in the background, using
 * only free methods (our own mail gateway or a direct handshake, never a paid
 * provider):
 *
 * 1. Mailbox check on the email already found.
 * 2. When the owner is known but only a shared address (info@) or no address
 *    was found, try the common owner address patterns on the business domain
 *    and keep one only when the mailbox is confirmed.
 *
 * Nothing is guessed into a lead: an address is stored only after the mail
 * server confirms it and the domain is not a catch-all.
 *
 * Set POST_SEARCH_EMAIL_VERIFY=off to disable.
 */

export type VerifiableLead = {
  id: string;
  businessName: string;
  email?: string | null;
  emailStatus?: string | null;
  emailVerifySource?: string | null;
  ownerName?: string | null;
  website?: string | null;
  decisionMakerEmail?: string | null;
  decisionMakerEmailVerification?: string | null;
};

type Verify = (email: string) => Promise<EmailVerificationResult>;

export type PostSearchDeps = {
  verify: Verify;
  saveVerification: (leadId: string, result: EmailVerificationResult) => Promise<unknown>;
  saveOwnerEmail: (
    leadId: string,
    email: string,
    result: EmailVerificationResult,
    alsoPrimary: boolean,
  ) => Promise<unknown>;
};

/** Hosts where many unrelated businesses share one domain. */
const SHARED_HOSTS =
  /(^|\.)(facebook\.com|instagram\.com|linkedin\.com|yelp\.com|houzz\.com|nextdoor\.com|google\.com|business\.site|wixsite\.com|wix\.com|squarespace\.com|godaddysites\.com|weebly\.com|linktr\.ee|angi\.com|thumbtack\.com|homeadvisor\.com|bbb\.org|yellowpages\.com)$/i;

/** The business's own mail domain, or null when the website is a shared host. */
export function guessableDomain(website?: string | null): string | null {
  const domain = websiteDomain(website);
  if (!domain || !domain.includes(".")) return null;
  if (SHARED_HOSTS.test(domain)) return null;
  if (FREE_EMAIL_PROVIDERS.has(domain)) return null;
  return domain;
}

const clean = (part: string) =>
  part
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z]/g, "");

/** Most common owner address patterns, most likely first. At most four. */
export function ownerEmailCandidates(ownerName: string, domain: string): string[] {
  const parts = ownerName
    .replace(/\b(jr|sr|ii|iii|iv)\.?$/i, "")
    .trim()
    .split(/\s+/)
    .map(clean)
    .filter(Boolean);
  if (parts.length < 2) return [];
  const first = parts[0];
  const last = parts[parts.length - 1];
  if (first.length < 2 || last.length < 2) return [];
  return [
    `${first}@${domain}`,
    `${first}.${last}@${domain}`,
    `${first[0]}${last}@${domain}`,
    `${first}${last}@${domain}`,
  ];
}

/** The mail server gave a real answer for this mailbox (not just a DNS lookup). */
function mailboxAnswered(result: EmailVerificationResult): boolean {
  return (
    result.checks.smtpCheck === "passed" ||
    result.checks.smtpCheck === "failed" ||
    !["mx_dns", "syntax_check"].includes(result.emailVerifySource)
  );
}

export type PostSearchOutcome = {
  mailboxChecked: boolean;
  ownerEmailFound: string | null;
  probes: number;
};

export async function verifyLeadAfterSearch(
  lead: VerifiableLead,
  deps: PostSearchDeps,
): Promise<PostSearchOutcome> {
  const outcome: PostSearchOutcome = {
    mailboxChecked: false,
    ownerEmailFound: null,
    probes: 0,
  };

  let primaryStatus = lead.emailStatus ?? "unknown";
  let serverAnswers = true;

  // 1. Mailbox check on the email already found.
  const needsCheck =
    Boolean(lead.email) &&
    (!lead.emailVerifySource || lead.emailVerifySource === "mx_dns") &&
    primaryStatus !== "invalid";
  if (lead.email && needsCheck) {
    outcome.probes += 1;
    const result = await deps.verify(lead.email);
    if (mailboxAnswered(result)) {
      await deps.saveVerification(lead.id, result);
      outcome.mailboxChecked = true;
      primaryStatus = result.emailStatus;
    } else {
      // The mail server cannot be reached from here: guessing would prove nothing.
      serverAnswers = false;
    }
  }

  // 2. Owner address patterns, only where there is something to gain.
  const domain = guessableDomain(lead.website);
  const ownerKnown =
    Boolean(lead.ownerName) && plausiblePersonName(lead.ownerName!, lead.businessName);
  const hasOwnerAddress =
    Boolean(lead.decisionMakerEmail) ||
    (Boolean(lead.email) &&
      primaryStatus !== "invalid" &&
      classifyEmail(lead.email, domain).emailType === "decision_maker");
  if (
    !domain ||
    !ownerKnown ||
    hasOwnerAddress ||
    !serverAnswers ||
    primaryStatus === "catchall"
  ) {
    return outcome;
  }

  const primaryUsable = Boolean(lead.email) && primaryStatus !== "invalid";
  for (const candidate of ownerEmailCandidates(lead.ownerName!, domain)) {
    if (candidate === lead.email?.toLowerCase()) continue;
    outcome.probes += 1;
    const result = await deps.verify(candidate);
    // A catch-all domain accepts every address, and an unreachable server
    // answers nothing: neither can confirm a guess, so stop.
    if (result.emailStatus === "catchall" || !mailboxAnswered(result)) break;
    if (result.emailStatus === "safe" && result.checks.smtpCheck !== "skipped") {
      await deps.saveOwnerEmail(lead.id, candidate, result, !primaryUsable);
      outcome.ownerEmailFound = candidate;
      break;
    }
  }
  return outcome;
}

const liveDeps: PostSearchDeps = {
  verify: (email) => verifyEmailAddress(email, { skipExternalProvider: true }),
  saveVerification: saveLeadEmailVerification,
  saveOwnerEmail: async (leadId, email, result, alsoPrimary) => {
    await prisma.lead.update({
      where: { id: leadId },
      data: {
        decisionMakerEmail: email,
        decisionMakerEmailType: "decision_maker",
        decisionMakerEmailVerification: "verified",
        ...(alsoPrimary ? { email, emailSourceUrl: null } : {}),
      },
    });
    if (alsoPrimary) await saveLeadEmailVerification(leadId, result);
  },
};

/**
 * Fire-and-forget. Never throws and never delays the search response.
 * Capped so one large search cannot occupy the mail gateway.
 */
export function schedulePostSearchVerification(
  leads: VerifiableLead[],
  options: { maxLeads?: number; concurrency?: number; deps?: PostSearchDeps } = {},
): Promise<PostSearchOutcome[]> {
  if (process.env.POST_SEARCH_EMAIL_VERIFY === "off") return Promise.resolve([]);
  const deps = options.deps ?? liveDeps;
  const queue = leads
    .filter((l) => l.email || (l.ownerName && l.website))
    .slice(0, options.maxLeads ?? 60);
  const outcomes: PostSearchOutcome[] = [];

  const worker = async () => {
    for (let lead = queue.shift(); lead; lead = queue.shift()) {
      try {
        outcomes.push(await verifyLeadAfterSearch(lead, deps));
      } catch (err) {
        console.error("[post-search-verify]", lead.id, err);
      }
    }
  };
  const workers = Array.from(
    { length: Math.max(1, Math.min(options.concurrency ?? 3, queue.length)) },
    worker,
  );
  return Promise.all(workers)
    .then(() => outcomes)
    .catch(() => outcomes);
}

/**
 * Everything that runs after a search response is sent: first the deeper
 * owner and LinkedIn search, then the mailbox checks, so a newly found owner
 * can be used for the owner email patterns. Fire and forget; never throws.
 */
export async function schedulePostSearchEnrichment(
  leads: Array<VerifiableLead & { city?: string | null; state?: string | null; linkedinOwnerUrl?: string | null }>,
): Promise<void> {
  try {
    const { runPostSearchOwnerSearch } = await import("./owner-deep-search");
    await runPostSearchOwnerSearch(leads);
  } catch {
    // The email checks still run.
  }
  try {
    await schedulePostSearchVerification(leads);
  } catch {
    // Background work never surfaces an error.
  }
}
