import type { Metadata } from "next";
import { SITE_URL } from "@/lib/email-brand";
import { INDUSTRIES, US_STATES } from "@/lib/constants";

/**
 * Canonical marketing origin for metadata, sitemap, robots, and JSON-LD.
 * Always www, never Railway preview or apex, so Google indexes one host.
 */
export function seoBaseUrl() {
  return SITE_URL.replace(/\/$/, "");
}

/** Last date the core marketing pages changed. Bump when you edit copy; sitemaps use it for lastmod. */
/**
 * Trade + state pages that stay indexable (SEO fix plan, 9 Dec 2026): the only three that earned
 * Google clicks since launch. Every other /industries/{trade}/{state} page is noindex,follow.
 */
export const INDEXED_STATE_PAGES = new Set([
  "general-contractors/ohio",
  "general-contractors/kansas",
  "cleaning-services/minnesota",
  // 11 Dec 2026: pages Google showed for a state search at positions 16 to 35 in the last 3 months.
  "general-contractors/texas",
  "general-contractors/montana",
  "electrical/louisiana",
  "roofing/new-hampshire",
  "remodeling/north-carolina",
]);

export const CONTENT_LAST_UPDATED = "2026-11-20";

export const SEO = {
  siteName: "Contractor Leads",
  defaultTitle: "Contractor Leads Database for Marketing Agencies",
  titleTemplate: "%s | Contractor Leads",
  defaultDescription:
    "Contractor leads database for marketing agencies: find roofers, HVAC, plumbers and 15 more trades by city, with owner names and checked emails.",
  keywords: [
    "lead generation for marketing agencies",
    "local business leads",
    "contractor list",
    "list of contractors",
    "contractor directory",
    "contractor database",
    "contractor email list",
    "local business email list",
    "businesses without websites",
    "find businesses without websites",
    "leads for marketing agencies",
    "agency lead generation",
    "contractorleads.us",
    "Contractor Leads",
    "AI lead scoring",
    "contractor prospecting software",
    "google maps scraper",
    "apollo alternative",
  ],
  twitterHandle: "@contractorleads",
  locale: "en_US",
  ogImagePath: "/opengraph-image",
  social: {
    linkedin:
      process.env.NEXT_PUBLIC_SOCIAL_LINKEDIN?.trim() ||
      "https://www.linkedin.com/company/contractorleadsus",
    youtube:
      process.env.NEXT_PUBLIC_SOCIAL_YOUTUBE?.trim() ||
      "https://www.youtube.com/@thecontractorleads",
    facebook:
      process.env.NEXT_PUBLIC_SOCIAL_FACEBOOK?.trim() ||
      "https://www.facebook.com/profile.php?id=61596956833259",
    instagram:
      process.env.NEXT_PUBLIC_SOCIAL_INSTAGRAM?.trim() ||
      "https://www.instagram.com/contractorleadsusa/",
    /** Community group run by the company (not an identity profile, so kept out of sameAs). */
    facebookGroup:
      process.env.NEXT_PUBLIC_SOCIAL_FACEBOOK_GROUP?.trim() ||
      "https://www.facebook.com/groups/1918340795514736",
  },
} as const;

/** Profiles included in JSON-LD sameAs (non-empty only). */
/**
 * The company that owns Contractor Leads, and its Google Business Profile.
 * The profile belongs to the parent company (it is named "Vaishali Media Productions LLC"),
 * so it sits on the parent, never in the brand's own sameAs. The same block can be reused
 * on the other sites the company owns so they all point at one profile.
 */
export const PARENT_COMPANY = {
  name: "Vaishali Media Productions LLC",
  alternateName: "VMPL",
  googleBusinessProfile: "https://share.google/mzNtE3dN27B7hNJGo",
} as const;

export function seoSameAs(): string[] {
  return [
    SEO.social.linkedin,
    SEO.social.youtube,
    SEO.social.facebook,
    SEO.social.instagram,
  ].filter(Boolean);
}

export const MARKETING_FAQ: Array<{ q: string; a: string }> = [
  {
    q: "How do marketing agencies find clients?",
    a: "The fastest way is targeted prospecting: pick one trade and city, find businesses with a clear gap such as no website or few reviews, and send a short, specific pitch.",
  },
  {
    q: "What is the best lead generation tool for agencies that sell to contractors?",
    a: "Look for fresh data, checked emails, website and review signals, and a fair price per lead. Contractor Leads combines all of these, and your first list (10 leads) is free.",
  },
  {
    q: "Is Contractor Leads a contractor lead generation company?",
    a: "No. We do not sell homeowner leads to contractors. We help agencies and B2B sellers find contractors and local businesses to sell to.",
  },
  {
    q: "Can I buy contractor leads here?",
    a: "Yes, if you want contractors as your customers. Each contractor lead costs one credit and comes with owner details where they can be found. Your first list (10 leads) is free. We do not sell homeowner leads to contractors.",
  },
  {
    q: "How much does Contractor Leads cost?",
    a: "Plans start from $19.99 a month and every lead costs one credit. Your first list (10 leads) is free with no credit card.",
  },
  {
    q: "Which trades can I search?",
    a: "HVAC, roofing, plumbing, electrical, landscaping, remodeling, cleaning and many more home-service and local trades.",
  },
  {
    q: "What do you get with each contractor lead?",
    a: "Each contractor lead includes the business name, trade, address and phone from Google, its website or a No website flag, the Google rating and review count, the owner's name and a checked email where one can be found, Meta ad status, and scores from 0 to 100 for website, SEO and ads, ranked Hot, Warm or Nurture.",
  },
  {
    q: "How does lead generation for marketing agencies work?",
    a: "It works in four steps: pick a niche and a city, build a list of the businesses there, rank them by a visible gap such as no website or no ads, and send each owner a short message about that gap. Contractor Leads does the first three steps, and you send the message from your own email or phone.",
  },
];

export type TradeSeo = {
  slug: string;
  name: string;
  headline: string;
  description: string;
  angle: string;
  keywords: string[];
  /** Natural search phrase for titles when the display name reads badly (e.g. "Garage Door"). */
  titleName?: string;
};

function slugifyIndustry(name: string) {
  return name
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

const TRADE_COPY: Record<
  string,
  Pick<TradeSeo, "headline" | "description" | "angle" | "titleName">
> = {
  roofing: {
    headline: "Roofing contractor leads for agencies",
    description:
      "Find verified roofing contractors ready for marketing outreach, owners, phones, ratings, and AI-scored opportunity angles.",
    angle:
      "Storm markets, aging roofs, and competitive local SEOs make roofing one of the highest-intent trades for agencies.",
  },
  hvac: {
    headline: "HVAC contractor leads for agencies",
    description:
      "Prospect install and service HVAC companies with live contact data, Meta ad intel, and outreach-ready scores.",
    angle:
      "Seasonal demand swings and membership plans create recurring budget conversations with HVAC owners.",
  },
  plumbing: {
    headline: "Plumbing contractor leads for agencies",
    description:
      "Build lists of verified plumbers: emergency and remodel, with decision-maker contacts and reputation signals.",
    angle:
      "Emergency search volume and remodel upsells make plumbing a strong outbound + PPC hybrid vertical.",
  },
  electrical: {
    headline: "Electrical contractor leads for agencies",
    description:
      "Reach licensed electrical contractors with verified phones, websites, and marketing opportunity scores.",
    angle:
      "EV chargers, panel upgrades, and commercial work open clear digital marketing hooks.",
  },
  solar: {
    headline: "Solar contractor leads for agencies",
    description:
      "Find solar installers and EPCs with live Google data, owner enrichment, and ad-intelligence context.",
    angle:
      "High ticket sizes and aggressive competitor ads make solar ideal for agencies with Meta + search chops.",
  },
  landscaping: {
    headline: "Landscaping contractor leads for agencies",
    description:
      "Prospect landscaping and lawn-care businesses with live local data, owner names and marketing scores.",
    angle:
      "Recurring seasonal contracts and design-build projects give agencies clear packaging angles.",
  },
  remodeling: {
    headline: "Remodeling contractor leads for agencies",
    description:
      "Target kitchen, bath, and whole-home remodelers with owner contacts and opportunity scoring.",
    angle:
      "Long sales cycles reward agencies that bring creative, content, and lead-gen systems.",
  },
  painting: {
    headline: "Painting contractor leads for agencies",
    description:
      "Build verified lists of residential and commercial painting companies for agency outreach.",
    angle:
      "High local competition rewards agencies that can own Google Maps and review velocity.",
  },
  "home-improvement": {
    headline: "Home improvement contractor leads for agencies",
    description:
      "Find home improvement companies with owner names, checked emails, ratings and AI marketing-gap scores.",
    angle:
      "Broad home improvement firms sell many services, so they need clear positioning and steady lead flow.",
  },
  flooring: {
    headline: "Flooring contractor leads for agencies",
    description:
      "Find flooring installers and showrooms with owner contacts, reviews and AI-scored marketing gaps.",
    angle:
      "Flooring jobs are visual and comparison-shopped, which rewards strong galleries, reviews and ads.",
  },
  concrete: {
    headline: "Concrete contractor leads for agencies",
    description:
      "Find concrete contractors for driveways, patios and foundations with owner contacts and AI scores.",
    angle:
      "Many concrete firms run on referrals with little web presence, leaving room for local SEO and ads.",
  },
  "windows-and-doors": {
    titleName: "Window and Door",
    headline: "Window and door contractor leads for agencies",
    description:
      "Find window and door installers and replacement companies with owner contacts and AI marketing scores.",
    angle:
      "High-ticket replacement projects make window and door companies receptive to paid search and financing offers.",
  },
  fencing: {
    headline: "Fencing contractor leads for agencies",
    description:
      "Find fence installers and fencing companies with owner names, checked emails and AI opportunity scores.",
    angle:
      "Seasonal demand and quote-driven sales make fence companies a good fit for ads and fast follow-up systems.",
  },
  "garage-doors": {
    titleName: "Garage Door",
    headline: "Garage door contractor leads for agencies",
    description:
      "Find garage door repair and installation companies with owner contacts, reviews and AI marketing scores.",
    angle:
      "Urgent repair searches make garage door companies big buyers of Google Ads and Local Services Ads.",
  },
  "cleaning-services": {
    titleName: "Cleaning Company",
    headline: "Cleaning company leads for agencies",
    description:
      "Find commercial and residential cleaning companies with phones, websites, and AI fit scores.",
    angle:
      "Recurring revenue models make cleaning operators receptive to predictable lead systems.",
  },
  "pest-control": {
    headline: "Pest control contractor leads for agencies",
    description:
      "Prospect pest control operators with verified contact data and marketing opportunity scores.",
    angle:
      "Route density and seasonal spikes create strong PPC and LSA conversations.",
  },
  "pool-services": {
    titleName: "Pool Service",
    headline: "Pool service company leads for agencies",
    description:
      "Reach pool builders and service companies with live Google data, owner names and marketing scores.",
    angle:
      "High LTV customers and regional seasonality make pool trades agency-friendly.",
  },
  "general-contractors": {
    headline: "General contractor leads for agencies",
    description:
      "Find general contractors with verified owners, phones, and multi-channel opportunity scores.",
    angle:
      "GCs often buy multiple services: SEO, ads, CRM, once trust is established.",
  },
};

export const TRADE_PAGES: TradeSeo[] = INDUSTRIES.map((name) => {
  const slug = slugifyIndustry(name);
  const copy = TRADE_COPY[slug] ?? {
    headline: `${name} contractor leads for agencies`,
    description: `Find verified ${name.toLowerCase()} contractors with AI scoring, owner contacts, and outreach-ready data.`,
    angle: `${name} businesses are actively hiring agencies for local demand generation.`,
  };
  return {
    slug,
    name,
    ...copy,
    keywords: [
      `${(copy.titleName ?? name).toLowerCase()} contractor leads`,
      `${(copy.titleName ?? name).toLowerCase()} leads for agencies`,
      `verified ${(copy.titleName ?? name).toLowerCase()} contractors`,
      "contractor prospecting software",
    ],
  };
});

/**
 * How searchers who want a list of businesses phrase each trade ("roofing companies in
 * Texas", "electrical contractors in Ohio"). State pages target this list intent: the
 * "[trade] contractor leads" phrasing is mostly searched by contractors who want homeowner
 * leads, which Contractor Leads does not sell.
 */
const TRADE_COMPANIES: Record<string, string> = {
  roofing: "Roofing Companies",
  hvac: "HVAC Companies",
  plumbing: "Plumbing Companies",
  electrical: "Electrical Contractors",
  solar: "Solar Companies",
  "general-contractors": "General Contractors",
  remodeling: "Remodeling Companies",
  "home-improvement": "Home Improvement Companies",
  flooring: "Flooring Companies",
  landscaping: "Landscaping Companies",
  painting: "Painting Companies",
  concrete: "Concrete Contractors",
  "windows-and-doors": "Window and Door Companies",
  fencing: "Fence Companies",
  "garage-doors": "Garage Door Companies",
  "pest-control": "Pest Control Companies",
  "cleaning-services": "Cleaning Companies",
  "pool-services": "Pool Service Companies",
};

export function tradeCompaniesLabel(slug: string, name: string): string {
  return TRADE_COMPANIES[slug] ?? `${name} Companies`;
}

/**
 * Short "[Trade] Leads" phrase for "find" keywords (find roofing leads, find HVAC leads),
 * the phrasing Apollo ("Find B2B Leads") and Prospeo ("B2B roofing leads") rank with.
 */
export function tradeFindLabel(trade: { name: string; titleName?: string }): string {
  const name = trade.titleName ?? trade.name;
  if (/contractors$/i.test(name)) return `${name.replace(/s$/i, "")} Leads`;
  return `${name} Leads`;
}

/** Lower-case form for running text, keeping acronyms such as HVAC upper case. */
export function lowerTradeLabel(label: string): string {
  return label.toLowerCase().replace(/\bhvac\b/g, "HVAC");
}

export function getTradeBySlug(slug: string) {
  return TRADE_PAGES.find((t) => t.slug === slug) ?? null;
}

/**
 * 7 priority trades that receive unique state data blocks and indexation:
 * roofing, hvac, plumbing, electrical, solar, general-contractors, remodeling.
 * The other 11 trades are marked noindex, follow.
 */
export const PRIORITY_TRADE_SLUGS = [
  "roofing",
  "hvac",
  "plumbing",
  "electrical",
  "solar",
  "general-contractors",
  "remodeling",
] as const;

export function isPriorityTrade(slug: string): boolean {
  return (PRIORITY_TRADE_SLUGS as readonly string[]).includes(slug);
}

export type BuildMetadataInput = {
  title: string;
  description: string;
  path?: string;
  keywords?: string[];
  noIndex?: boolean;
  ogImage?: string;
  /** Use "article" for blog posts and guides so Open Graph carries publish dates. */
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
};

/**
 * Pick the first option whose length is in [min, max] (the length search results show in full
 * and that uses the space well); otherwise the first that fits under max; otherwise the last.
 */
export function pickMetaText(options: string[], min: number, max: number): string {
  return (
    options.find((o) => o.length >= min && o.length <= max) ??
    options.find((o) => o.length <= max) ??
    options[options.length - 1]
  );
}

/** "A", "A and B", "A, B and C" */
export function joinList(items: string[]): string {
  if (items.length <= 1) return items[0] ?? "";
  return `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}

export function buildMetadata(input: BuildMetadataInput): Metadata {
  const base = seoBaseUrl();
  const path = input.path || "/";
  const url = path === "/" ? base : `${base}${path.startsWith("/") ? path : `/${path}`}`;
  const ogImage = input.ogImage
    ? input.ogImage.startsWith("http")
      ? input.ogImage
      : `${base}${input.ogImage}`
    : `${base}${SEO.ogImagePath}`;

  return {
    title: {
      absolute: input.title,
    },
    description: input.description,
    keywords: input.keywords ?? [...SEO.keywords],
    alternates: { canonical: url },
    robots: input.noIndex
      ? { index: false, follow: true, googleBot: { index: false, follow: true } }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        },
    openGraph:
      input.type === "article"
        ? {
            type: "article",
            locale: SEO.locale,
            url,
            siteName: SEO.siteName,
            title: input.title,
            description: input.description,
            publishedTime: input.publishedTime,
            modifiedTime: input.modifiedTime ?? input.publishedTime,
            authors: input.authors,
            images: [{ url: ogImage, width: 1200, height: 630, alt: input.title }],
          }
        : {
            type: "website",
            locale: SEO.locale,
            url,
            siteName: SEO.siteName,
            title: input.title,
            description: input.description,
            images: [{ url: ogImage, width: 1200, height: 630, alt: input.title }],
          },
    twitter: {
      card: "summary_large_image",
      site: SEO.twitterHandle,
      creator: SEO.twitterHandle,
      title: input.title,
      description: input.description,
      images: [ogImage],
    },
  };
}

export function absoluteUrl(path = "/") {
  const base = seoBaseUrl();
  if (!path || path === "/") return base;
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

export type SeoRegion = {
  slug: string;
  name: string;
  code: string;
  kind: "state";
};

function regionSlug(name: string) {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/** All US states as SEO region landers (e.g. /industries/roofing/texas). */
export const SEO_REGIONS: SeoRegion[] = US_STATES.map((s) => ({
  slug: regionSlug(s.name),
  name: s.name,
  code: s.code,
  kind: "state" as const,
}));

export function getRegionBySlug(slug: string) {
  return SEO_REGIONS.find((r) => r.slug === slug) ?? null;
}

/** Public blog helpers, Academy articles published on the marketing site. */
export {
  ACADEMY_ARTICLES as BLOG_ARTICLES,
  ACADEMY_CATEGORIES as BLOG_CATEGORIES,
  getAcademyArticle as getBlogArticle,
  categoryLabel as blogCategoryLabel,
} from "@/lib/academy-content";

