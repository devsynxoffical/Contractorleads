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
