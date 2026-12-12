import { US_STATES } from "@/lib/constants";
import { phoneMatchKey, websiteDomain } from "./lead-identity";

/**
 * Strict checks that a piece of public text is about one specific business.
 *
 * Two businesses can share a name ("Summit Roofing" exists in many cities),
 * and a loose word match can pair "Kingsley Roofing" with "Kingsley Plumbing".
 * Anything that attaches a person to a lead must pass both checks here:
 * the full business name, and one independent proof it is the same business
 * (its city or state, its phone number, or its website domain).
 */

const LEGAL_SUFFIX = new Set([
  "inc", "incorporated", "llc", "pllc", "llp", "lp", "ltd", "limited",
  "co", "corp", "corporation", "company", "the",
]);

function tokens(value: string): string[] {
  return value
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[’']/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
}

/** Business name words with legal suffixes removed ("ABC Roofing, LLC" -> abc roofing). */
export function coreNameTokens(businessName: string): string[] {
  return tokens(businessName).filter((t) => !LEGAL_SUFFIX.has(t));
}

/**
 * True when the whole business name appears in the text as one phrase.
 * A one-word name is too weak on its own unless `allowSingleWord` is set
 * (use that only together with identity evidence).
 */
export function strictBusinessNameMatch(
  text: string,
  businessName: string,
  opts: { allowSingleWord?: boolean } = {},
): boolean {
  const name = coreNameTokens(businessName);
  if (!name.length) return false;
  if (name.length === 1 && (!opts.allowSingleWord || name[0].length < 5)) return false;
  const hay = ` ${tokens(text).filter((t) => t !== "the").join(" ")} `;
  return hay.includes(` ${name.join(" ")} `);
}

export type BusinessIdentity = {
  city?: string | null;
  state?: string | null;
  phone?: string | null;
  website?: string | null;
};

function stateForms(state?: string | null): { code: string | null; name: string | null } {
  const raw = (state ?? "").trim();
  if (!raw) return { code: null, name: null };
  const hit = US_STATES.find(
    (s) => s.code.toLowerCase() === raw.toLowerCase() || s.name.toLowerCase() === raw.toLowerCase(),
  );
  if (hit) return { code: hit.code, name: hit.name };
  return raw.length === 2 ? { code: raw.toUpperCase(), name: null } : { code: null, name: raw };
}

/**
 * Independent proof that a result is about this exact business. Returns what
 * matched, or null when nothing ties the result to the lead.
 */
export function identityEvidence(
  text: string,
  url: string,
  lead: BusinessIdentity,
): "phone" | "website" | "city" | "state" | null {
  const phone = phoneMatchKey(lead.phone);
  if (phone.length === 10) {
    const digits = text.replace(/[^\d]/g, "");
    if (digits.includes(phone)) return "phone";
  }

  const domain = websiteDomain(lead.website);
  if (domain && domain.includes(".")) {
    const hay = `${text} ${url}`.toLowerCase();
    if (hay.includes(domain)) return "website";
  }

  const hayTokens = ` ${tokens(`${text} ${url}`).join(" ")} `;
  const city = tokens(lead.city ?? "").join(" ");
  if (city.length >= 3 && hayTokens.includes(` ${city} `)) return "city";

  const { code, name } = stateForms(lead.state);
  if (name && hayTokens.includes(` ${tokens(name).join(" ")} `)) return "state";
  if (code) {
    // "Austin, TX" in text. Case matters in
    // text so the word "in" or "or" is never read as Indiana or Oregon.
    if (new RegExp(`(?:,\\s*|\\b)${code}\\b(?=\\s*(?:\\d{5}|[.,|)·-]|$))`).test(text)) return "state";
    // BBB profile addresses carry the state: bbb.org/us/tx/austin/profile/...
    // Not applied to other sites: linkedin.com/in/ is not Indiana.
    if (new RegExp(`bbb\\.org/us/${code.toLowerCase()}/`).test(url.toLowerCase())) return "state";
  }
  return null;
}
