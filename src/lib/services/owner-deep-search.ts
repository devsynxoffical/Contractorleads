import { prisma } from "@/lib/prisma";
import { searchPublicWeb, type WebSearchResult } from "./web-search";
import { normalizeLinkedInProfileUrl } from "./linkedin";
import {
  identityEvidence,
  strictBusinessNameMatch,
  type BusinessIdentity,
} from "./business-match";
import { plausiblePersonName } from "./owner-discovery";
import { classifyRole } from "./sme-intelligence";

/**
 * Deeper owner search, run in the background after a lead search returns.
 *
 * The search itself only has a few seconds per lead, so it often comes back
 * without an owner. This pass takes its time and looks in the places small
 * contractors actually name their owner:
 *
 * 1. The business's own profile pages on BBB, Facebook, Instagram, BuildZoom,
 *    Manta, Houzz and similar (read from public search results, never by
 *    logging in to or scraping those sites).
 * 2. The owner's personal LinkedIn profile, accepted only when the profile
 *    names this business and the person holds an owner-type title, or the
 *    profile belongs to the owner we already know.
 *
 * Nothing is overwritten: only missing fields are filled, each with the page
 * it came from. Set POST_SEARCH_OWNER_SEARCH=off to disable.
 */

export type DeepSearchLead = {
  id: string;
  businessName: string;
  city?: string | null;
  state?: string | null;
  phone?: string | null;
  website?: string | null;
  ownerName?: string | null;
  linkedinOwnerUrl?: string | null;
};

export type DeepOwnerResult = {
  ownerName: string | null;
  ownerRole: string | null;
  ownerSourceUrl: string | null;
  ownerConfidence: number;
  linkedinUrl: string | null;
  linkedinConfidence: number;
};

const EMPTY: DeepOwnerResult = {
  ownerName: null,
  ownerRole: null,
  ownerSourceUrl: null,
  ownerConfidence: 0,
  linkedinUrl: null,
  linkedinConfidence: 0,
};

type Search = (query: string, limit?: number) => Promise<WebSearchResult[]>;

/** Profile sites where one page belongs to one business. */
const PROFILE_SITES = [
  "bbb.org",
  "facebook.com",
  "instagram.com",
  "buildzoom.com",
  "manta.com",
  "houzz.com",
  "angi.com",
  "nextdoor.com",
];

const OWNER_ROLE_SRC =
  "co-?owner|owner(?:\\s*/\\s*operator)?|co-?founder|founder|president|principal|proprietor|ceo|chief executive officer|managing (?:director|member|partner)";
const OWNER_ROLE_RE = new RegExp(`\\b(${OWNER_ROLE_SRC})\\b`, "i");

const HONORIFIC = "(?:Mr|Mrs|Ms|Miss|Dr)\\.?\\s+";
const NAME_WORD = "[A-ZÀ-ÖØ][a-zÀ-öø-ÿ'’-]{1,24}";
const NAME = `(?:${HONORIFIC})?(${NAME_WORD}(?:\\s+[A-Z]\\.)?(?:\\s+${NAME_WORD}){1,2})`;

/** "John Smith, Owner" / "John Smith - President" / "John Smith (Owner)" */
const NAME_THEN_ROLE = new RegExp(
  `${NAME}\\s*(?:,|—|–|-|:|\\(|\\|)\\s*(${OWNER_ROLE_SRC})\\b`,
  "gi",
);
/** "Owner: John Smith" / "Business Management: Mr. John Smith, Owner" / "owned by John Smith" */
const ROLE_THEN_NAME = new RegExp(
  `\\b(${OWNER_ROLE_SRC}|business management|principal contacts?|business owner)\\s*(?::|—|–|-|,|is)\\s*${NAME}`,
  "gi",
);
const OWNED_BY = new RegExp(
  `\\b(?:owned(?:\\s+and\\s+operated)?|founded|started|run|operated)\\s+by\\s+${NAME}`,
  "gi",
);

function clean(value: string): string {
  return value.replace(/\s+/g, " ").trim();
}

/** Drop a middle initial and honorific so "Mr. John A. Smith" becomes "John Smith". */
function tidyName(raw: string): string {
  return clean(raw.replace(/\s+[A-Z]\.(?=\s)/g, " "));
}

function formatRole(role: string): string {
  const r = clean(role).toLowerCase();
  if (r === "ceo" || r.startsWith("chief executive")) return "CEO";
  if (/business (management|owner)|principal contacts?/.test(r)) return "Owner";
  return r.replace(/\b[a-z]/g, (c) => c.toUpperCase());
}

function sameSite(url: string, sites: string[]): boolean {
  try {
    const host = new URL(url).hostname.toLowerCase().replace(/^www\./, "");
    return sites.some((s) => host === s || host.endsWith(`.${s}`));
  } catch {
    return false;
  }
}

function sameName(a: string, b: string): boolean {
  const norm = (v: string) =>
    tidyName(v)
      .toLowerCase()
      .replace(/[^a-zà-öø-ÿ\s]/g, "")
      .split(/\s+/)
      .filter(Boolean);
  const x = norm(a);
  const y = norm(b);
  if (x.length < 2 || y.length < 2) return false;
  return x[0] === y[0] && x[x.length - 1] === y[y.length - 1];
}

export type OwnerHit = {
  name: string;
  role: string;
  confidence: number;
  sourceUrl: string;
};

/**
 * Read an owner out of one search result for a business profile page.
 * The page title must carry the full business name, so a directory listing
 * page that mixes several contractors is never used, and the result must
 * also show the lead's own city, state, phone or website.
 */
export function ownerFromProfileHit(
  hit: WebSearchResult,
  businessName: string,
  identity: BusinessIdentity,
): OwnerHit | null {
  if (!sameSite(hit.url, PROFILE_SITES)) return null;
  if (!strictBusinessNameMatch(hit.title, businessName, { allowSingleWord: true })) return null;
  // Same name is not enough: the page must also show this business's city,
  // state, phone or website, or it may be a namesake somewhere else.
  if (!identityEvidence(`${hit.title} ${hit.snippet}`, hit.url, identity)) return null;

  const text = clean(`${hit.title}. ${hit.snippet}`);
  const found: OwnerHit[] = [];
  const add = (rawName: string, rawRole: string, confidence: number) => {
    // The patterns ignore case for the role, so they can run on into the next
    // words ("Maria Delgado since"). Keep only the leading capitalised words.
    const words = tidyName(rawName).split(" ");
    const end = words.findIndex((w) => !/^[A-ZÀ-ÖØ]/.test(w));
    const name = (end === -1 ? words : words.slice(0, end)).join(" ");
    if (!plausiblePersonName(name, businessName)) return;
    if (classifyRole(rawRole).isGatekeeper) return;
    found.push({ name, role: formatRole(rawRole), confidence, sourceUrl: hit.url });
  };

  for (const m of text.matchAll(ROLE_THEN_NAME)) add(m[2], m[1], 88);
  for (const m of text.matchAll(NAME_THEN_ROLE)) add(m[1], m[2], 86);
  for (const m of text.matchAll(OWNED_BY)) add(m[1], "Owner", 84);

  if (!found.length) return null;
  return found.reduce((a, b) => (b.confidence > a.confidence ? b : a));
}

export type LinkedInTitle = {
  name: string;
  headline: string;
};

/** "John Smith - Owner - ABC Roofing | LinkedIn" -> name and the rest. */
export function parseLinkedInTitle(title: string): LinkedInTitle | null {
  const stripped = clean(title.replace(/\s*[|·-]\s*LinkedIn\s*$/i, ""));
  const parts = stripped.split(/\s+[-–—|]\s+/);
  if (parts.length < 2) return null;
  const name = tidyName(parts[0]);
  if (!plausiblePersonName(name)) return null;
  return { name, headline: clean(parts.slice(1).join(" - ")) };
}

export type LinkedInOwnerHit = {
  name: string;
  role: string | null;
  url: string;
  confidence: number;
};

/**
 * Decide whether a LinkedIn profile result is this business's owner.
 *
 * A profile that merely mentions the business is not enough: an estimator or
 * office manager works there too. Accepted when either
 *  - the profile is the owner we already know (same first and last name) and
 *    the result carries the full business name, or
 *  - the headline carries an owner-type title together with the full business
 *    name, and the result shows the lead's city or state.
 */
export function ownerFromLinkedInHit(
  hit: WebSearchResult,
  businessName: string,
  knownOwner?: string | null,
  identity: BusinessIdentity = {},
): LinkedInOwnerHit | null {
  const url = normalizeLinkedInProfileUrl(hit.url);
  if (!url) return null;
  const parsed = parseLinkedInTitle(hit.title);
  if (!parsed) return null;

  const text = `${hit.title} ${hit.snippet}`;
  if (!strictBusinessNameMatch(text, businessName, { allowSingleWord: true })) return null;
  if (!plausiblePersonName(parsed.name, businessName)) return null;

  const roleMatch = OWNER_ROLE_RE.exec(parsed.headline);
  const headlineNamesBusiness = strictBusinessNameMatch(parsed.headline, businessName, {
    allowSingleWord: true,
  });

  if (knownOwner && sameName(parsed.name, knownOwner)) {
    return {
      name: parsed.name,
      role: roleMatch ? formatRole(roleMatch[1]) : null,
      url,
      confidence: headlineNamesBusiness ? 95 : 88,
    };
  }
  if (knownOwner) return null; // a different person at the same business

  // No owner on file: the profile headline itself must name the business with
  // an owner title, and the result must show the lead's city or state, so an
  // owner of a same-named business elsewhere is not attached.
  if (!roleMatch || !headlineNamesBusiness) return null;
  if (!identityEvidence(text, hit.url, identity)) return null;
  if (classifyRole(parsed.headline).isGatekeeper) return null;
  return {
    name: parsed.name,
    role: formatRole(roleMatch[1]),
    url,
    confidence: 92,
  };
}

function quoted(value: string): string {
  return `"${value.replace(/"/g, "")}"`;
}

/** Run the deeper owner and LinkedIn search for one lead. */
export async function deepOwnerSearch(
  lead: DeepSearchLead,
  search: Search = searchPublicWeb,
): Promise<DeepOwnerResult> {
  const business = clean(lead.businessName || "");
  if (!business) return EMPTY;
  const place = clean([lead.city, lead.state].filter(Boolean).join(" "));
  const knownOwner =
    lead.ownerName && plausiblePersonName(lead.ownerName, business)
      ? clean(lead.ownerName)
      : null;

  const result: DeepOwnerResult = { ...EMPTY };

  // 1. Owner from the business's own profile pages.
  if (!knownOwner) {
    const sites = PROFILE_SITES.map((s) => `site:${s}`).join(" OR ");
    const hits = await search(
      `${quoted(business)} ${place} (owner OR founder OR president OR "owned by") (${sites})`,
      10,
    ).catch(() => []);
    let best: OwnerHit | null = null;
    for (const hit of hits) {
      const owner = ownerFromProfileHit(hit, business, lead);
      if (owner && (!best || owner.confidence > best.confidence)) best = owner;
    }
    if (best) {
      result.ownerName = best.name;
      result.ownerRole = best.role;
      result.ownerSourceUrl = best.sourceUrl;
      result.ownerConfidence = best.confidence;
    }
  }

  // 2. The owner's personal LinkedIn profile.
  if (!lead.linkedinOwnerUrl) {
    const owner = knownOwner ?? result.ownerName;
    const query = owner
      ? `${quoted(owner)} ${quoted(business)} site:linkedin.com/in`
      : `site:linkedin.com/in ${quoted(business)} ${place} (owner OR founder OR president OR ceo)`;
    const hits = await search(query, 8).catch(() => []);
    let best: LinkedInOwnerHit | null = null;
    for (const hit of hits) {
      const profile = ownerFromLinkedInHit(hit, business, owner, lead);
      if (profile && (!best || profile.confidence > best.confidence)) best = profile;
    }
    if (best) {
      result.linkedinUrl = best.url;
      result.linkedinConfidence = best.confidence;
      if (!owner) {
        result.ownerName = best.name;
        result.ownerRole = best.role;
        result.ownerSourceUrl = best.url;
        result.ownerConfidence = best.confidence;
      } else if (!result.ownerRole && best.role) {
        result.ownerRole = best.role;
      }
    }
  }

  return result;
}

/** Save what was found. Only fills fields that are still empty. */
export async function saveDeepOwnerResult(
  leadId: string,
  found: DeepOwnerResult,
): Promise<boolean> {
  if (!found.ownerName && !found.linkedinUrl) return false;
  const current = await prisma.lead.findUnique({
    where: { id: leadId },
    select: {
      ownerName: true,
      ownerTitle: true,
      linkedinOwnerUrl: true,
      decisionMakerLinkedIn: true,
    },
  });
  if (!current) return false;

  const data: Record<string, unknown> = {};
  if (found.ownerName && !current.ownerName) {
    const parts = found.ownerName.split(/\s+/);
    Object.assign(data, {
      ownerName: found.ownerName,
      ownerTitle: found.ownerRole,
      ownerSourceUrl: found.ownerSourceUrl,
      ownerConfidence: found.ownerConfidence,
      decisionMakerFound: true,
      decisionMakerName: found.ownerName,
      decisionMakerFirstName: parts[0] ?? null,
      decisionMakerLastName: parts.length > 1 ? parts[parts.length - 1] : null,
      decisionMakerTitle: found.ownerRole,
      decisionMakerSource: found.ownerSourceUrl,
      decisionMakerConfidence: found.ownerConfidence,
    });
  } else if (found.ownerRole && current.ownerName && !current.ownerTitle) {
    data.ownerTitle = found.ownerRole;
  }
  if (found.linkedinUrl && !current.linkedinOwnerUrl) {
    data.linkedinOwnerUrl = found.linkedinUrl;
    data.linkedinOwnerConfidenceScore = found.linkedinConfidence;
    if (!current.decisionMakerLinkedIn) data.decisionMakerLinkedIn = found.linkedinUrl;
  }
  if (!Object.keys(data).length) return false;
  await prisma.lead.update({ where: { id: leadId }, data });
  return true;
}

function withTimeout<T>(p: Promise<T>, ms: number, fallback: T): Promise<T> {
  return new Promise((resolve) => {
    const timer = setTimeout(() => resolve(fallback), ms);
    p.then(
      (v) => {
        clearTimeout(timer);
        resolve(v);
      },
      () => {
        clearTimeout(timer);
        resolve(fallback);
      },
    );
  });
}

/**
 * Run the deeper search for the leads of one search that still lack an owner
 * or the owner's LinkedIn. Updates the lead objects in place so the email
 * step that follows can use a newly found owner. Never throws.
 */
export async function runPostSearchOwnerSearch<T extends DeepSearchLead>(
  leads: T[],
  opts: {
    maxLeads?: number;
    concurrency?: number;
    search?: Search;
    save?: (leadId: string, found: DeepOwnerResult) => Promise<unknown>;
  } = {},
): Promise<{ checked: number; ownersFound: number; linkedinFound: number }> {
  const stats = { checked: 0, ownersFound: 0, linkedinFound: 0 };
  if (process.env.POST_SEARCH_OWNER_SEARCH === "off") return stats;

  const save = opts.save ?? saveDeepOwnerResult;
  const queue = leads
    .filter((l) => l.id && l.businessName && (!l.ownerName || !l.linkedinOwnerUrl))
    // Leads with no owner at all come first: that is the bigger gap.
    .sort((a, b) => Number(Boolean(a.ownerName)) - Number(Boolean(b.ownerName)))
    .slice(0, opts.maxLeads ?? 30);

  let next = 0;
  const worker = async () => {
    while (next < queue.length) {
      const lead = queue[next++];
      try {
        const found = await withTimeout(deepOwnerSearch(lead, opts.search), 15000, EMPTY);
        stats.checked++;
        if (!found.ownerName && !found.linkedinUrl) continue;
        await save(lead.id, found);
        if (found.ownerName && !lead.ownerName) {
          lead.ownerName = found.ownerName;
          stats.ownersFound++;
        }
        if (found.linkedinUrl && !lead.linkedinOwnerUrl) {
          lead.linkedinOwnerUrl = found.linkedinUrl;
          stats.linkedinFound++;
        }
      } catch {
        // One lead failing must not stop the rest.
      }
    }
  };
  await Promise.all(Array.from({ length: opts.concurrency ?? 2 }, worker));
  return stats;
}
