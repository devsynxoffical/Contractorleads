/**
 * Last real content change per page, used for sitemap <lastmod>.
 *
 * Search engines use lastmod to decide what to recrawl, so each page reports when its
 * own content last changed instead of one site-wide date. Update the date for a page
 * whenever its visible content changes (not for code-only changes).
 */
export const PAGE_UPDATED: Record<string, string> = {
  "/": "2026-12-09",
  "/features": "2026-11-26",
  "/pricing": "2026-11-29",
  "/contractor-lead-generation-software": "2026-11-30",
  "/google-maps-scraper": "2026-11-29",
  "/apollo-alternative": "2026-11-30",
  "/alternatives": "2026-11-03",
  "/industries": "2026-12-09",
  "/blog": "2026-11-29",
  "/help": "2026-11-03",
  "/faq": "2026-11-05",
  "/about": "2026-11-03",
  "/affiliates": "2026-11-03",
  "/enterprise/book": "2026-11-03",
  "/privacy": "2026-11-03",
  "/terms": "2026-11-03",
  // Commercial landing pages (week 2 of the SEO page plan)
  "/contractor-lead-tracking": "2026-11-05",
  "/contractor-lead-management": "2026-11-05",
  "/contractor-crm": "2026-11-05",
  "/sms-marketing-for-contractors": "2026-11-05",
  "/contractor-email-finder": "2026-11-29",
  "/contractor-list": "2026-11-29",
  "/contractor-email-list": "2026-12-09",
  "/businesses-without-websites": "2026-11-29",
  "/local-business-email-list": "2026-12-09",
  // Contractor email list pages (first published 6 November; template upgrade and six new trades 30 November)
  "/email-lists/roofing": "2026-11-30",
  "/email-lists/hvac": "2026-11-30",
  "/email-lists/plumbing": "2026-11-30",
  "/email-lists/electrical": "2026-11-30",
  "/email-lists/solar": "2026-11-30",
  "/email-lists/general-contractors": "2026-11-30",
  "/email-lists/remodeling": "2026-11-30",
  "/email-lists/landscaping": "2026-11-30",
  "/email-lists/painting": "2026-11-30",
  "/email-lists/cleaning-services": "2026-11-30",
  "/email-lists/pest-control": "2026-11-30",
  "/email-lists/flooring": "2026-11-30",
  "/email-lists/concrete": "2026-11-30",
};

/** Trade hubs that received trade-specific content on this date. */
export const TRADE_HUB_UPDATED: Record<string, string> = {
  roofing: "2026-11-16",
  hvac: "2026-11-29",
  plumbing: "2026-11-16",
  electrical: "2026-11-16",
  solar: "2026-11-16",
  "general-contractors": "2026-11-16",
  remodeling: "2026-11-16",
  // Trade-specific content 9-15 Nov; page-specific titles and descriptions 16 Nov 2026.
  "home-improvement": "2026-11-16",
  "flooring": "2026-11-16",
  "landscaping": "2026-11-16",
  "painting": "2026-11-16",
  "concrete": "2026-11-16",
  "windows-and-doors": "2026-11-16",
  "fencing": "2026-11-16",
  "garage-doors": "2026-11-16",
  "pest-control": "2026-11-16",
  "cleaning-services": "2026-11-16",
  "pool-services": "2026-11-16",
};
/** Other trade hubs last changed when their titles were updated. */
export const TRADE_HUB_DEFAULT_UPDATED = "2026-11-07";

/** State pages were rebuilt on real state facts on this date. */
export const STATE_PAGES_UPDATED = "2026-11-16";

/** /locations hub and state location pages (first published). */
export const LOCATIONS_UPDATED = "2026-12-11";

/** /tools hub and free tool pages (first published). */
export const TOOLS_UPDATED = "2026-11-09";

/** Comparison pages without their own updatedDate. */
export const ALTERNATIVES_DEFAULT_UPDATED = "2026-11-03";

export function pageUpdated(path: string, fallback = "2026-11-03"): string {
  return PAGE_UPDATED[path] ?? fallback;
}

/** Last content change of a trade hub (/industries/[slug]). */
export function tradeHubUpdated(slug: string): string {
  return TRADE_HUB_UPDATED[slug] ?? TRADE_HUB_DEFAULT_UPDATED;
}

/** Visible "Updated November 2026" label for an ISO date (month and year, UTC). */
export function formatUpdatedLabel(iso: string): string {
  const d = new Date(`${iso}T00:00:00Z`);
  const month = d.toLocaleDateString("en-US", { month: "long", year: "numeric", timeZone: "UTC" });
  return `Updated ${month}`;
}
