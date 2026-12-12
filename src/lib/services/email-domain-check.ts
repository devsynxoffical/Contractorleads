import { resolveDomainMx, ROLE_ACCOUNT_METADATA } from "@/lib/email-verifier";

/**
 * Free, fast email check used while a search is running: does the domain
 * exist and does it accept mail? This is a DNS lookup only. It does not prove
 * the mailbox exists, so it never reports "safe".
 */
export type EmailDomainCheck = {
  /** False when the lookup timed out, so nothing is known. */
  checked: boolean;
  /** Domain exists and publishes a mail server. */
  acceptsMail: boolean;
  /** Value for Lead.emailStatus: role | invalid | unknown */
  emailStatus: "role" | "invalid" | "unknown";
  emailSubStatus: "domain_accepts_mail" | "role_based" | "no_mail_server" | "not_checked";
  emailBounceRisk: "medium" | "critical" | null;
};

const NOT_CHECKED: EmailDomainCheck = {
  checked: false,
  acceptsMail: true,
  emailStatus: "unknown",
  emailSubStatus: "not_checked",
  emailBounceRisk: null,
};

export function isRoleAddress(email: string): boolean {
  const local = email.split("@")[0]?.toLowerCase().trim() ?? "";
  return Object.prototype.hasOwnProperty.call(ROLE_ACCOUNT_METADATA, local);
}

export async function checkEmailDomain(
  email: string,
  timeoutMs = 1500,
): Promise<EmailDomainCheck> {
  const domain = email.split("@")[1]?.toLowerCase().trim();
  if (!domain) {
    return {
      checked: true,
      acceptsMail: false,
      emailStatus: "invalid",
      emailSubStatus: "no_mail_server",
      emailBounceRisk: "critical",
    };
  }

  let timer: ReturnType<typeof setTimeout> | undefined;
  const timeout = new Promise<null>((resolve) => {
    timer = setTimeout(() => resolve(null), timeoutMs);
  });
  let result: Awaited<ReturnType<typeof resolveDomainMx>> | null = null;
  try {
    result = await Promise.race([resolveDomainMx(domain), timeout]);
  } catch {
    result = null;
  } finally {
    if (timer) clearTimeout(timer);
  }
  if (!result) return NOT_CHECKED;

  if (!result.domainExists || result.mxRecords.length === 0) {
    return {
      checked: true,
      acceptsMail: false,
      emailStatus: "invalid",
      emailSubStatus: "no_mail_server",
      emailBounceRisk: "critical",
    };
  }

  const role = isRoleAddress(email);
  return {
    checked: true,
    acceptsMail: true,
    emailStatus: role ? "role" : "unknown",
    emailSubStatus: role ? "role_based" : "domain_accepts_mail",
    emailBounceRisk: "medium",
  };
}

/**
 * Database fields to write for an email found during a search. Returns an
 * empty object when a stronger check (mailbox-level) is already stored for the
 * same address, so a DNS lookup never downgrades a real verification.
 */
export function emailCheckFields(
  email: string | null,
  check: EmailDomainCheck | null,
  existing?: {
    email?: string | null;
    emailVerifySource?: string | null;
  } | null,
) {
  const sameAddress = Boolean(
    email && existing?.email && existing.email.toLowerCase() === email.toLowerCase(),
  );
  if (!email || !check || !check.checked) {
    // The stored status belongs to a different (or removed) address: clear it
    // so an old result is never shown against a new email.
    if (existing?.email && !sameAddress) {
      return {
        emailStatus: "unknown",
        emailSubStatus: null,
        emailBounceRisk: null,
        emailVerifySource: null,
        emailVerifiedAt: null,
      };
    }
    return {};
  }
  if (
    sameAddress &&
    existing?.emailVerifySource &&
    existing.emailVerifySource !== "mx_dns"
  ) {
    return {};
  }
  return {
    emailStatus: check.emailStatus,
    emailSubStatus: check.emailSubStatus,
    emailBounceRisk: check.emailBounceRisk,
    emailVerifySource: "mx_dns",
    emailVerifiedAt: new Date(),
  };
}
