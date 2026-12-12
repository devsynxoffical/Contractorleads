/**
 * Lead relevance checks. Pure functions (no database, no network).
 *
 * 1. Is this place a real prospect, or a magazine, association, school or
 *    public body that only shares a keyword with the search?
 * 2. Does an email really belong to the business it is stored against?
 */
import { FREE_EMAIL_PROVIDERS } from "@/lib/email-verifier";
import { strictBusinessNameMatch } from "./business-match";
import { websiteDomain } from "./lead-identity";

/** Google place types that are never a prospect unless searched for by name. */
const NON_TARGET_TYPES = new Set([
  "school",
  "primary_school",
  "secondary_school",
  "preschool",
  "university",
  "library",
  "museum",
  "church",
  "mosque",
  "synagogue",
  "hindu_temple",
  "place_of_worship",
  "city_hall",
  "local_government_office",
  "courthouse",
  "embassy",
  "police",
  "fire_station",
  "post_office",
  "park",
  "cemetery",
]);

const NON_TARGET_NAME =
  /\b(magazine|newspaper|gazette|tribune|trade\s+association|association\s+of|chamber\s+of\s+commerce|labor\s+union|union\s+local|local\s+\d{1,4}|school\s+district|high\s+school|elementary\s+school|community\s+college|university|department\s+of|city\s+of|county\s+of|public\s+library|museum)\b/i;

/** Publication style names: "Floor Covering Weekly", "Roofing News". */
const PUBLICATION_ENDING = /\b(weekly|daily|news|times|herald|magazine|journal)$/i;

const NON_TARGET_WORDS =
  /magazine|newspaper|news|weekly|journal|publication|publisher|media|association|chamber|union|school|college|university|education|government|library|museum|church|worship|park|cemetery/i;

export type RelevancePlace = {
  name: string;
  types?: string[];
  primaryType?: string;
};

/**
 * True when the place is clearly not the kind of business the search asked
 * for. A search that itself asks for one of these (for example "schools")
 * is never filtered.
 */
export function isNonTargetPlace(place: RelevancePlace, industry?: string | null): boolean {
  if (industry && NON_TARGET_WORDS.test(industry)) return false;
  const name = place.name.trim();
  if (NON_TARGET_NAME.test(name) || PUBLICATION_ENDING.test(name)) return true;
  if (place.primaryType && NON_TARGET_TYPES.has(place.primaryType)) return true;
  return false;
}

function emailDomain(email: string): string {
  const at = email.lastIndexOf("@");
  return at === -1 ? "" : email.slice(at + 1).trim().toLowerCase();
}

function sameOrSubdomain(a: string, b: string): boolean {
  return a === b || a.endsWith(`.${b}`) || b.endsWith(`.${a}`);
}

export type EmailOwnership = "business_domain" | "free_mail" | "own_website" | "foreign";

/**
 * Where an email sits relative to the business.
 * - business_domain: on the business's own website domain.
 * - free_mail: gmail, yahoo and similar.
 * - own_website: another domain, but published on the business's own site.
 * - foreign: another company's domain with no link to the business.
 */
export function emailOwnership(
  email: string,
  opts: { website?: string | null; sourceUrl?: string | null },
): EmailOwnership {
  const domain = emailDomain(email);
  const site = websiteDomain(opts.website);
  if (site && domain && sameOrSubdomain(domain, site)) return "business_domain";
  if (FREE_EMAIL_PROVIDERS.has(domain)) return "free_mail";
  const source = websiteDomain(opts.sourceUrl);
  if (site && source && sameOrSubdomain(source, site)) return "own_website";
  return "foreign";
}

/**
 * An email seen in a public search result is kept only when it is on the
 * business's own domain, or it is a free-mail address and the same result
 * names the business in full. Another company's domain is never accepted.
 */
export function snippetEmailFits(
  email: string,
  hitText: string,
  business: { name: string; website?: string | null },
): boolean {
  const kind = emailOwnership(email, { website: business.website });
  if (kind === "business_domain") return true;
  if (kind === "free_mail") return strictBusinessNameMatch(hitText, business.name);
  return false;
}

/**
 * A stored email is kept on a new search only when it still fits the
 * business. With no website on file there is nothing to compare against,
 * so the stored value stays.
 */
export function storedEmailStillFits(
  email: string,
  opts: { website?: string | null; sourceUrl?: string | null },
): boolean {
  if (!websiteDomain(opts.website)) return true;
  return emailOwnership(email, opts) !== "foreign";
}
