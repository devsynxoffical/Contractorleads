/** Menu links of the retired outreach tools. Client-safe (no server imports). */
export const OUTREACH_NAV_HREFS = new Set([
  "/email-accounts",
  "/campaigns",
  "/inbox",
  "/inbox?tab=setup",
  "/sms",
  "/scripts",
  "/leads/pipeline",
  "/reports",
]);

/** Menu items being retired alongside outreach (Academy, AI chat, Facebook hub). */
export const LEGACY_NAV_HREFS = new Set<string>(["/ask-expert", "/academy", "/facebook"]);

/**
 * Screens that are retired. The middleware sends these to the dashboard, so
 * an old bookmark or link cannot open them. Matched on whole path segments:
 * "/sms" matches "/sms" and "/sms/x", never "/sms-marketing-for-contractors".
 */
export const RETIRED_PATH_PREFIXES = [
  "/campaigns",
  "/inbox",
  "/email-accounts",
  "/sms",
  "/scripts",
  "/leads/pipeline",
  "/reports",
  "/setup/email",
  "/academy",
  "/ask-expert",
  "/ai-tools",
  "/facebook",
] as const;

export function isRetiredPath(pathname: string): boolean {
  return RETIRED_PATH_PREFIXES.some(
    (p) => pathname === p || pathname.startsWith(`${p}/`),
  );
}

/** True only when OUTREACH_TOOLS=all brings the retired tools back. */
export function outreachRestored(): boolean {
  return process.env.OUTREACH_TOOLS === "all";
}

/**
 * Agency sales tools on the lead page (Facebook ads check, website and
 * opportunity scores, client pitch report, AI outreach studio, pipeline stage
 * and the email and report activity panel). Retired with outreach: the lead
 * page shows the lead's data only. Flip to true to bring them back.
 */
export const SALES_TOOLS_ENABLED: boolean = false;
