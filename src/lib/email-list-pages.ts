import type { LandingPage } from "@/lib/landing-pages";
import { ADMIN_PLANS, PLAN_MONTHLY_CREDITS, STARTER_FREE_LEADS } from "@/lib/plans";

/**
 * "[Trade] email list" pages (/email-lists and /email-lists/[trade]).
 *
 * Competitors (Prospeo, Orbital, ByteScraper, BizKonnect) rank for "hvac email list",
 * "roofing contractor email list" and similar with list-selling pages. These pages answer
 * the same search honestly: Contractor Leads does not sell a static list, it builds a
 * fresh, verified one from live Google data for the trade and area you choose.
 *
 * Each trade page carries trade-specific segments, buyers, licensing context, timing,
 * state links and FAQs, so the pages are not one template with the trade name swapped.
 * No record counts or accuracy rates are claimed: the size of a list depends on the
 * area searched, and we do not publish numbers we cannot back up.
 *
 * Page standard: one H1 with the main keyword, a 40-60 word direct answer, question-style
 * section headings, numbered how-to steps, pricing from src/lib/plans.ts, buy vs build
 * comparison, 5-8 FAQs of 40-80 words, links to the parent page, the trade hub, the
 * trade blog post and pricing. Dates live in src/lib/page-dates.ts ("/email-lists/<slug>").
 */

type TradeListInput = {
  /** Trade slug from TRADE_PAGES in src/lib/seo.ts (also the /industries/[slug] hub). */
  slug: string;
  /** "Roofing" */
  name: string;
  /** "roofing contractor" (singular, lower case) */
  noun: string;
  /** "roofing companies" */
  plural: string;
  /** Short owner word: "roofers", "HVAC owners" */
  people: string;
  /** Main keyword when it is not "<noun> email list", e.g. "landscaping email list". */
  keyword?: string;
  /** Trade name as shown in the app's trade picker when it differs from `name`. */
  appTrade?: string;
  /** The trade's agency playbook on the blog ("[trade] leads" keyword). */
  blogPost?: { slug: string; label: string; anchor: string };
  titleTag: string;
  metaDescription: string;
  secondaryKeywords: string[];
  quickAnswerExtra: string;
  segments: string[][];
  buyers: string[];
  license: string;
  timing: string;
  contactHabits: string;
  states: Array<[string, string]>;
  faqs: Array<{ q: string; a: string }>;
};

const PARENT = { name: "Contractor email list", path: "/contractor-email-list" };

const cap = (x: string) => x.charAt(0).toUpperCase() + x.slice(1);
const keywordOf = (t: TradeListInput) => t.keyword ?? `${t.noun} email list`;
/** "a" or "an" for the word that follows. */
const article = (x: string) => (/^[aeiou]/i.test(x) || /^hvac/i.test(x) ? "an" : "a");
/** Lower-case a trade name for running text, keeping acronyms such as "HVAC". */
const lowerName = (x: string) => (x === x.toUpperCase() ? x : x.toLowerCase());

function priceLabel(id: "starter" | "growth" | "agency"): string {
  const price = ADMIN_PLANS.find((p) => p.value === id)?.priceMonthly ?? 0;
  return `$${Number.isInteger(price) ? price : price.toFixed(2)}`;
}

function planLine(id: "starter" | "growth" | "agency", label: string): string {
  return `${label}: ${priceLabel(id)} a month for ${PLAN_MONTHLY_CREDITS[id].toLocaleString("en-US")} credits`;
}

function buyVsBuild(t: TradeListInput) {
  const kw = keywordOf(t);
  return {
    heading: `Should you buy ${article(kw)} ${kw} or build one?`,
    body: `Most "${kw}" results sell a spreadsheet compiled weeks or months earlier. Contractor Leads works the other way: you choose the area, it pulls the ${t.plural} listed on Google today, finds the owner and checks every address before you export. Our [buy vs build guide](/blog/buy-vs-build-contractor-email-list) covers the trade-offs in detail.`,
    table: {
      headers: ["", "Bought list", "Built in Contractor Leads"],
      rows: [
        ["Freshness", "A snapshot from when it was compiled", "Pulled from live Google data when you search"],
        ["Coverage", "Fixed regions chosen by the seller", "Any city, county, state or radius you pick"],
        ["Owner names", "Often missing or out of date", "Found from the website and public sources where they can be verified"],
        ["Email checks", "Rarely re-checked before delivery", "Every email labelled safe, catch-all, role-based or invalid"],
        ["Marketing context", "Contact fields only", "Rating, reviews, website and ad signals, AI gap scores"],
        ["Cost model", "Per list or per record, paid up front", "1 credit per lead, 10 free leads to start"],
      ],
    },
  };
}

function fields(t: TradeListInput) {
  return {
    heading: `What does each ${t.noun} record include?`,
    body: `Every row is a real business, not a guessed address. Fields that cannot be confirmed are left blank instead of filled with a pattern guess.`,
    table: {
      headers: ["Field", "Why it matters"],
      rows: [
        ["Business name, address, phone, website", "From the company's Google listing"],
        ["Owner or decision-maker name", "So you write to a person, not info@"],
        ["Email with verification status", "Send only to addresses likely to arrive"],
        ["Google rating and review count", "Size up the business before you call"],
        ["AI website, SEO, PPC and marketing scores", "Find the gap to open with"],
        ["Meta ad status", "Know whether they already advertise"],
      ],
    },
  };
}

function buyersSection(t: TradeListInput) {
  const kw = keywordOf(t);
  const playbook = t.blogPost
    ? ` For how agencies find, qualify and pitch these businesses, see our [${t.blogPost.anchor}](/blog/${t.blogPost.slug}).`
    : "";
  return {
    heading: `Who is ${article(kw)} ${kw} for?`,
    body: `It is for teams that sell to ${t.plural} and use the list for outbound email, calling and direct mail. It is not a source of homeowner jobs: Contractor Leads finds businesses to sell to, not customers for them.${playbook}`,
    bullets: t.buyers,
  };
}

function howTo(t: TradeListInput) {
  const kw = keywordOf(t);
  const steps = [
    `Pick ${t.appTrade ?? t.name} as the trade and choose a market: a city, a county, a radius or a whole state (see the [${lowerName(t.name)} leads hub](/industries/${t.slug}))`,
    `Filter by rating, review count and AI scores to keep the ${t.plural} that fit your offer`,
    "Run owner enrichment to add decision-maker names and emails where they can be verified",
    "Export only emails marked safe to CSV or Excel, or send them to GoHighLevel, HubSpot or Zapier, and keep catch-all addresses for a separate, slower campaign",
    "Send from a warmed-up mailbox in small daily batches, with a clear opt-out in every email",
  ];
  return {
    heading: `How do you build ${article(kw)} ${kw}?`,
    body: `The whole process runs inside Contractor Leads in five steps and takes minutes for a city-sized list.`,
    bullets: steps.map((s, i) => `Step ${i + 1}: ${s}`),
  };
}

function pricing(t: TradeListInput) {
  const kw = keywordOf(t);
  return {
    heading: `How much does ${article(kw)} ${kw} cost?`,
    body: `You pay per lead, not per list: 1 credit = 1 lead, and your first ${STARTER_FREE_LEADS} leads are free with no credit card. A list of 200 ${t.plural} uses 200 credits, so you can test a small area before you widen the search. See [pricing](/pricing) for what each plan includes.`,
    bullets: [planLine("starter", "Starter"), planLine("growth", "Growth"), planLine("agency", "Agency")],
  };
}

function compliance(t: TradeListInput) {
  return {
    heading: `How do you email ${t.people} legally?`,
    body: `In the US, cold email to businesses is allowed under the CAN-SPAM Act when you identify yourself honestly, use an accurate subject line, include a physical postal address and honour opt-outs within 10 business days. The rules apply to every email you send, so build them into the template rather than the list. Our [CAN-SPAM guide for contractor outreach](/blog/can-spam-cold-email-contractors) has a checklist. Outside the US, Canada (CASL), the UK and the EU have stricter rules.`,
    callout: {
      title: "Keep bounces low",
      text: "Send to safe emails first. Bounce rates above a few percent hurt the reputation of the mailbox you send from, which pushes later emails toward spam.",
    },
  };
}

function tradePage(t: TradeListInput, siblings: TradeListInput[]): LandingPage {
  const kw = keywordOf(t);
  const stateLinks = t.states.map(([slug, name]) => `[${t.plural} in ${name}](/industries/${t.slug}/${slug})`);
  return {
    slug: `email-lists/${t.slug}`,
    kind: "product",
    serviceType: cap(kw),
    primaryKeyword: kw,
    secondaryKeywords: t.secondaryKeywords,
    titleTag: t.titleTag,
    metaDescription: t.metaDescription,
    breadcrumb: `${t.name} email list`,
    parent: PARENT,
    eyebrow: `${t.name} email list`,
    h1: `${cap(kw)}, built fresh and verified`,
    heroDescription: `Build ${article(kw)} ${kw} for any area from live Google data, with owner names and every email checked before you send.`,
    quickAnswer: {
      q: `How do I get ${article(kw)} ${kw}?`,
      a: `Choose ${t.appTrade ?? t.name} and an area in Contractor Leads. It pulls the ${t.plural} listed on Google there, finds owner names and emails from their websites and public sources, and labels every address safe, catch-all, role-based or invalid. ${t.quickAnswerExtra}`,
    },
    intro: `${cap(article(kw))} ${kw} is only as good as the day it was made. Contractor Leads builds yours when you need it: the ${t.plural} on Google in the area you choose, the owner behind each one where it can be confirmed, and an email checked before it reaches your campaign. You start with ${STARTER_FREE_LEADS} free leads and pay 1 credit per lead after that.`,
    sections: [
      buyVsBuild(t),
      fields(t),
      {
        heading: `Which ${lowerName(t.name)} segments should you separate?`,
        body: `${t.name} is not one market. Splitting your list by segment lets you write a first line that fits the business.`,
        table: { headers: ["Segment", "What to know before you email"], rows: t.segments },
      },
      buyersSection(t),
      howTo(t),
      pricing(t),
      {
        heading: `What should you know about licensing, timing and how ${t.people} read email?`,
        body: `${t.license} ${t.timing} ${t.contactHabits}`,
      },
      {
        heading: `Which states should you start with for ${t.plural}?`,
        body: `Start with a state page to see the market, then search any city in it: ${stateLinks.join(", ")}.`,
      },
      compliance(t),
    ],
    faqs: [
      {
        q: `Can I buy ${article(kw)} ${kw} from Contractor Leads?`,
        a: `We do not sell a pre-made list. You build your own from live Google data for the area you choose, which keeps it current and limited to the ${t.plural} you actually want. Your first ${STARTER_FREE_LEADS} leads are free, then each lead costs 1 credit, and you can export to CSV or Excel at any time.`,
      },
      {
        q: `How accurate are the ${t.noun} emails?`,
        a: `Every email is checked and labelled safe, catch-all, role-based or invalid before you export, and owner names are only added when they can be matched to the business. You decide which statuses to send to; most teams send to safe emails first and keep catch-all addresses for a slower follow-up campaign.`,
      },
      ...t.faqs,
      {
        q: `Can I email ${t.people} without their permission?`,
        a: `In the US, CAN-SPAM allows business cold email without prior consent if you use honest sender details and subject lines, include a postal address and process opt-outs within 10 business days. Canada, the UK and the EU have stricter consent rules. Take legal advice for your market before a large campaign.`,
      },
    ],
    related: [
      { href: "/contractor-email-list", label: "All contractor email lists" },
      { href: `/industries/${t.slug}`, label: `${cap(t.noun)} leads by city and state` },
      ...(t.blogPost ? [{ href: `/blog/${t.blogPost.slug}`, label: t.blogPost.label }] : []),
      ...siblings.map((x) => ({ href: `/email-lists/${x.slug}`, label: `${cap(keywordOf(x))}` })),
      { href: "/blog/buy-vs-build-contractor-email-list", label: "Buy vs build an email list" },
      { href: "/blog/can-spam-cold-email-contractors", label: "CAN-SPAM for contractor outreach" },
      { href: "/pricing", label: "Pricing and free leads" },
    ],
    cta: { href: "/register", label: `Build ${article(t.name)} ${lowerName(t.name)} list free` },
    ctaBand: {
      title: `Build your ${kw} today`,
      description: `Pick an area, add owner names and verified emails, and export. Your first ${STARTER_FREE_LEADS} leads are free, no card needed.`,
    },
  };
}

const TRADES: TradeListInput[] = [
  {
    slug: "roofing",
    blogPost: { slug: "how-to-get-more-roofing-leads", label: "How to get more roofing leads", anchor: "guide to getting more roofing leads" },
    name: "Roofing",
    noun: "roofing contractor",
    plural: "roofing companies",
    people: "roofers",
    titleTag: "Roofing Contractor Email List: Find Verified Contacts",
    metaDescription: "Find a roofing contractor email list for any city or state from live Google data, with owner names and every email verified. Start with 10 free leads.",
    secondaryKeywords: ["roofing company email list", "roofers email list", "list of roofing companies", "roofing contractors list"],
    quickAnswerExtra: "Export the safe emails to CSV or Excel and send from a warmed-up mailbox.",
    segments: [
      ["Residential replacement", "Owner-run, high-ticket jobs; they care about lead flow and reviews"],
      ["Storm and insurance restoration", "Demand spikes after hail and wind; timing beats everything"],
      ["Commercial and flat roofing", "Longer sales cycles; bids, property managers and maintenance contracts"],
      ["Metal roofing specialists", "Smaller niche with premium pricing and a strong story to market"],
      ["Repair-only and gutters", "Smaller tickets; often family businesses with little marketing"],
    ],
    buyers: [
      "Marketing agencies selling [roofing SEO](/blog/roofing-seo), Local Services Ads and storm landing pages",
      "Roofing material distributors and manufacturers' reps",
      "Aerial measurement, estimating and CRM software companies",
      "Financing providers and insurance-claims software",
      "Recruiters and staffing firms hiring crews and project managers",
    ],
    license: "Roofing licensing varies a lot by state: some states license roofers directly (Florida and Arizona do, and California uses a specialty roofing classification), while others, such as Texas, have no statewide roofing license and leave it to cities. Where a state license exists, the license record is a good way to confirm the owner's name.",
    timing: "Roofers are easiest to reach before storm season and in the quieter winter months; after a big storm they are on roofs all day and inbox replies drop.",
    contactHabits: "Many owner-run roofers use a Gmail or Outlook address listed on their website or Google profile, which is why a domain-only email finder often misses them.",
    states: [["texas", "Texas"], ["florida", "Florida"], ["georgia", "Georgia"], ["north-carolina", "North Carolina"], ["colorado", "Colorado"], ["oklahoma", "Oklahoma"]],
    faqs: [
      {
        q: "How many roofing companies can I find in one search?",
        a: "It depends on the area. A single city returns the roofers listed on Google there, and a state search covers many more. Because you pay per lead, you can start with a small area, check the quality and then widen the search. Results can be filtered by rating, reviews and AI scores before you spend credits on enrichment.",
      },
      {
        q: "Can I target storm-hit areas with a roofing email list?",
        a: "Yes. Search the counties or cities affected by a storm and build a list for just that area. Restoration roofers there are busy, so short, specific emails and a follow-up a week or two later usually work better than a long pitch on day one.",
      },
      {
        q: "What do roofing companies usually buy from vendors?",
        a: "Most often marketing that brings in replacement and repair jobs: websites, local SEO, Google Ads, Local Services Ads and review tools. Many also buy measurement and estimating software, a CRM and financing they can offer homeowners. Offers tied to more signed jobs or faster estimates tend to get more attention than general brand work.",
      },
      {
        q: "Can I find roofers with no website or few reviews?",
        a: "Yes. Each roofing company record shows whether it has a website, its Google rating and review count, its Meta ad status and AI scores for website, SEO, ads and marketing. Filter for roofers with no site, few reviews or no ads to build a list of businesses with a visible gap your offer can fix.",
      },
    ],
  },
  {
    slug: "hvac",
    blogPost: { slug: "hvac-marketing-agency", label: "HVAC marketing agency guide", anchor: "HVAC marketing agency guide" },
    name: "HVAC",
    noun: "HVAC contractor",
    plural: "HVAC companies",
    people: "HVAC owners",
    titleTag: "HVAC Contractor Email List: Find Verified Contacts",
    metaDescription: "Find an HVAC contractor email list from live Google data: heating and AC companies with owner names and verified emails, for any area. 10 free leads.",
    secondaryKeywords: ["hvac email list", "hvac company email list", "hvac contractors list", "list of hvac companies"],
    quickAnswerExtra: "Filter by reviews and AI scores to reach the owner-run shops most likely to buy.",
    segments: [
      ["Residential service and replacement", "The core market: repair calls, system replacements and maintenance plans"],
      ["Commercial and mechanical", "Rooftop units, service agreements with facilities; more managers between you and the owner"],
      ["New construction HVAC", "Work through builders and GCs; volume depends on local building activity"],
      ["Heat pump and ductless specialists", "Growing niche tied to electrification and rebate programmes"],
      ["Refrigeration", "Restaurants and grocery clients; emergency-driven service"],
    ],
    buyers: [
      "Marketing agencies selling Google Ads, Local Services Ads and maintenance-plan campaigns",
      "HVAC equipment distributors and manufacturers' reps",
      "Field service management, dispatch and call-tracking software",
      "Consumer financing and warranty providers",
      "Trade schools and recruiters hiring technicians",
    ],
    license: "Most states license HVAC contractors (Texas through TDLR, California with a warm-air heating and AC classification, Florida with Class A and B air-conditioning licenses), and technicians who handle refrigerant need federal EPA Section 608 certification. State license lookups often show the license holder, which helps confirm the owner.",
    timing: "HVAC owners plan before each peak: late winter and spring ahead of cooling season, and late summer ahead of heating season. During heat waves and cold snaps they rarely answer outreach.",
    contactHabits: "Established shops often route email through an office manager, so the owner's direct address is worth the extra enrichment step.",
    states: [["texas", "Texas"], ["florida", "Florida"], ["arizona", "Arizona"], ["california", "California"], ["georgia", "Georgia"], ["north-carolina", "North Carolina"]],
    faqs: [
      {
        q: "Should I separate residential and commercial HVAC companies?",
        a: "Yes. Residential shops respond to messages about calls, reviews and maintenance plans, while commercial mechanical contractors care about bids, service agreements and technician capacity. Build two lists and write a different first line for each, using reviews and website signals to tell them apart.",
      },
      {
        q: "When is the best time to email HVAC contractors?",
        a: "Before the busy seasons: roughly February to April before cooling season and August to September before heating season. Avoid the first days of a heat wave or cold snap, when owners and technicians are fully booked and unlikely to read sales email.",
      },
      {
        q: "Can I tell which HVAC companies already run ads?",
        a: "Yes. Each HVAC company record shows its Meta ad status and AI scores for website, SEO and ads, so you can split shops that already advertise from those that do not. The first group may want better results from current spend, while the second needs a starting point, so each group should get a different email.",
      },
      {
        q: "Can I send an HVAC contractor list to my CRM?",
        a: "Yes. Export the list to CSV or Excel, or send it to GoHighLevel, HubSpot or Zapier, and run your sequence from there. Keep the email status column so you can send to safe addresses first and treat catch-all addresses separately, and keep the AI scores to write a first line about a real gap.",
      },
    ],
  },
  {
    slug: "plumbing",
    blogPost: { slug: "plumbing-contractor-leads", label: "Plumbing contractor leads for agencies", anchor: "plumbing contractor leads guide" },
    name: "Plumbing",
    noun: "plumbing contractor",
    plural: "plumbing companies",
    people: "plumbers",
    titleTag: "Plumbing Contractor Email List: Find Verified Contacts",
    metaDescription: "Find a plumbing contractor email list for any area from live Google data, with owner names and verified emails ready to export. Start with 10 free leads.",
    secondaryKeywords: ["plumber email list", "plumbing company email list", "list of plumbing companies", "plumbers list"],
    quickAnswerExtra: "Separate emergency service shops from drain and new-construction specialists before you write.",
    segments: [
      ["Service and repair", "Emergency calls and urgent jobs; speed-to-answer and reviews matter most"],
      ["Drain, sewer and hydro-jetting", "Equipment-heavy, high-margin work with strong search demand"],
      ["Water heaters and repiping", "Replacement jobs with clear pricing; good for ad campaigns"],
      ["New construction plumbing", "Work through builders; relationships matter more than search"],
      ["Commercial plumbing", "Facilities, restaurants and property managers; contracts and compliance"],
    ],
    buyers: [
      "Marketing agencies selling emergency-plumber SEO, Google Ads and Local Services Ads",
      "Plumbing supply houses and manufacturers' reps",
      "Camera inspection, jetting and equipment dealers",
      "Field service, booking and answering-service software",
      "Home warranty companies recruiting service partners",
    ],
    license: "Plumbing is licensed in nearly every state, usually with apprentice, journeyman and master levels, and some states license at the city or county level instead. The master or contractor license holder is usually the owner or a key decision-maker.",
    timing: "Plumbing demand is steadier than most trades, with spikes in winter freezes. Mid-week mornings tend to be the best time to reach owners, outside the first hours of the dispatch day.",
    contactHabits: "Small plumbing companies often list one shared inbox, so an owner name in the greeting makes a noticeable difference to reply rates.",
    states: [["california", "California"], ["texas", "Texas"], ["florida", "Florida"], ["new-york", "New York"], ["pennsylvania", "Pennsylvania"], ["illinois", "Illinois"]],
    faqs: [
      {
        q: "Which plumbing companies respond best to outreach?",
        a: "Owner-run service plumbers with good reviews but a dated website or no ads usually respond best: they have enough work to afford help and feel the cost of missed calls. Large franchise locations often have corporate marketing and are harder to sell to directly.",
      },
      {
        q: "Can I find plumbers in a specific county or radius?",
        a: "Yes. Search any city, county or radius around an address, which suits supply houses, agencies and software resellers that only serve a local area. You can combine several searches into one list, remove duplicates and then export the plumbers with safe emails to CSV or Excel.",
      },
    ],
  },
  {
    slug: "electrical",
    blogPost: { slug: "electrical-contractor-leads", label: "Electrical contractor leads for agencies", anchor: "electrical contractor leads guide" },
    name: "Electrical",
    noun: "electrical contractor",
    plural: "electrical contractors",
    people: "electricians",
    titleTag: "Electrical Contractor Email List: Find Verified Contacts",
    metaDescription: "Find an electrical contractor email list from live Google data: electricians with owner names and verified emails for any city or state. 10 free leads.",
    secondaryKeywords: ["electrician email list", "electrical contractors list", "list of electrical contractors", "electrical company email list"],
    quickAnswerExtra: "Split residential service electricians from commercial contractors for sharper messaging.",
    segments: [
      ["Residential service", "Repairs, panel upgrades and troubleshooting; driven by search and reviews"],
      ["EV charger and panel installs", "Growing demand; good fit for manufacturers and installer networks"],
      ["Generators and backup power", "Seasonal and storm-driven; often paired with dealer programmes"],
      ["Commercial and industrial", "Bids and contracts through GCs; longer sales cycles"],
      ["Low-voltage and solar electrical", "Specialists in data, security or solar interconnection"],
    ],
    buyers: [
      "Marketing agencies selling local SEO and Google Ads to electricians",
      "Electrical supply houses and distributors",
      "EV charger, generator and battery manufacturers building installer networks",
      "Estimating, field service and invoicing software",
      "Recruiters and apprenticeship programmes",
    ],
    license: "Electrical work is licensed in almost every state, often at journeyman and master levels plus a separate contractor license, with some states delegating to cities. The master electrician or license qualifier is often the owner in smaller firms.",
    timing: "Electricians are busy year-round; storm seasons add generator work, and spring and early summer bring more remodel and EV-charger installs.",
    contactHabits: "Commercial electrical contractors are used to receiving bid invitations by email, so a clear subject line that says what you offer gets read more than a vague one.",
    states: [["california", "California"], ["texas", "Texas"], ["florida", "Florida"], ["new-york", "New York"], ["ohio", "Ohio"], ["washington", "Washington"]],
    faqs: [
      {
        q: "Can I find electricians who install EV chargers or generators?",
        a: "Yes. Search for electrical contractors in your area, then use their websites and AI scores to spot those that mention EV chargers, generators or solar. Many teams build one broad list and then segment it by the services each company lists.",
      },
      {
        q: "Do electrical contractors use personal email addresses?",
        a: "Smaller shops often do, with a Gmail or Outlook address on their website or Google profile. Contractor Leads finds and verifies those as well as company-domain addresses, and labels each one, so you can decide which to include. Domain-only email finders tend to miss these electricians entirely.",
      },
    ],
  },
  {
    slug: "solar",
    blogPost: { slug: "solar-contractor-leads", label: "Solar contractor leads for agencies", anchor: "solar contractor leads guide" },
    name: "Solar",
    noun: "solar installer",
    plural: "solar companies",
    people: "solar installers",
    titleTag: "Solar Installer Email List: Find Verified Contacts",
    metaDescription: "Find a solar installer email list from live Google data, with owner names and verified emails for any state or city. Start with 10 free leads.",
    secondaryKeywords: ["solar company email list", "solar contractors list", "list of solar companies", "solar installer contact list"],
    quickAnswerExtra: "Solar companies change quickly, so a list built on the day you send stays far more accurate.",
    segments: [
      ["Residential installers", "Rooftop systems sold to homeowners; cost per lead is their main worry"],
      ["Commercial solar", "Business and municipal projects; longer cycles and larger contracts"],
      ["Battery and storage specialists", "Growing segment tied to backup power and rate changes"],
      ["Sales organisations and dealers", "Sell under another company's install crews; marketing-heavy"],
      ["Solar roofers", "Roofing companies that also install solar; a bridge between two markets"],
    ],
    buyers: [
      "Marketing agencies and lead-generation companies serving solar",
      "Panel, inverter and battery distributors",
      "Solar financing, loan and lease providers",
      "Design, permitting and proposal software",
      "Recruiters hiring sales reps and installers",
    ],
    license: "Solar installers usually need an electrical license or a solar specialty license, depending on the state (California has a dedicated solar classification), and many hold the voluntary NABCEP certification.",
    timing: "Solar demand follows incentives and utility rates as much as seasons, so installer turnover is high; companies open, merge and close often, which makes old lists go stale quickly.",
    contactHabits: "Solar companies are used to vendor outreach, so a specific, measurable offer stands out more than a general introduction.",
    states: [["california", "California"], ["texas", "Texas"], ["florida", "Florida"], ["arizona", "Arizona"], ["north-carolina", "North Carolina"], ["new-jersey", "New Jersey"]],
    faqs: [
      {
        q: "Why do solar company lists go out of date so fast?",
        a: "The solar market changes with incentives, interest rates and utility rules, so installers open, rebrand, merge and close more often than in most trades. A list built from live Google data on the day you send avoids emailing companies that no longer exist.",
      },
      {
        q: "Can I separate residential and commercial solar companies?",
        a: "Yes, by searching and then filtering on what each company's website and reviews describe. Residential installers care about homeowner lead costs and closing rates, while commercial solar firms focus on project pipelines, financing and permitting, so they need different emails and often different offers.",
      },
    ],
  },
  {
    slug: "general-contractors",
    blogPost: { slug: "general-contractor-leads", label: "General contractor leads for agencies", anchor: "general contractor leads guide" },
    name: "General contractor",
    noun: "general contractor",
    plural: "general contractors",
    people: "general contractors",
    titleTag: "General Contractor Email List: Find Verified Contacts",
    metaDescription: "Find a general contractor email list from live Google data: GCs with owner names and verified emails for any city or state. Start with 10 free leads.",
    secondaryKeywords: ["general contractors email list", "construction company email list", "list of general contractors", "gc email list"],
    quickAnswerExtra: "Separate residential builders from commercial GCs, since they buy very different services.",
    segments: [
      ["Residential builders and custom homes", "Owner-led firms; reputation, portfolio and referrals drive work"],
      ["Commercial general contractors", "Bid-driven, with estimators and project managers between you and the owner"],
      ["Design-build firms", "Sell design and construction together; strong fit for content and branding"],
      ["ADU and additions specialists", "Growing niche in states that encourage accessory dwellings"],
      ["Tenant improvement", "Office and retail fit-outs for landlords and businesses"],
    ],
    buyers: [
      "Subcontractors looking for GCs to bid for",
      "Building material suppliers and equipment rental companies",
      "Estimating, takeoff and project management software",
      "Insurance, bonding and lending providers",
      "Marketing agencies and recruiters serving construction",
    ],
    license: "General contractor licensing varies more than any other trade: some states license GCs statewide (California, Florida, Arizona and North Carolina, for example), while others, including Texas, leave it to cities or counties. Where a license exists, the record often names the qualifier.",
    timing: "GCs plan and bid in winter and early spring for the building season, so that is when vendor and subcontractor outreach tends to land best.",
    contactHabits: "Commercial GCs often publish a bids or estimating inbox; for vendor sales, the owner or a principal is usually the better contact.",
    states: [["california", "California"], ["texas", "Texas"], ["florida", "Florida"], ["new-york", "New York"], ["washington", "Washington"], ["colorado", "Colorado"]],
    faqs: [
      {
        q: "Can subcontractors use this to find general contractors to work with?",
        a: "Yes. Subcontractors build lists of GCs in their service area to introduce their crews and get on bid lists. Filter for commercial or residential builders based on their websites, and send short introductions with your trade, licences, insurance and service area.",
      },
      {
        q: "Is a general contractor list different from a construction company list?",
        a: "Largely the same searchers, but general contractors manage whole projects and hire trades, while construction company searches can include specialists such as concrete or framing firms. Contractor Leads also has separate searches for concrete, remodeling and other trades, so you can build each list on its own or combine them.",
      },
    ],
  },
  {
    slug: "remodeling",
    blogPost: { slug: "remodeling-contractor-leads", label: "Remodeling contractor leads for agencies", anchor: "remodeling contractor leads guide" },
    name: "Remodeling",
    noun: "remodeling contractor",
    plural: "remodeling companies",
    people: "remodelers",
    titleTag: "Remodeling Contractor Email List: Find Verified Contacts",
    metaDescription: "Find a remodeling contractor email list from live Google data: kitchen, bath and whole-home remodelers with verified owner emails. 10 free leads.",
    secondaryKeywords: ["remodeler email list", "home improvement contractor email list", "list of remodeling companies", "kitchen remodeler email list"],
    quickAnswerExtra: "Segment kitchen and bath specialists from whole-home and design-build firms before you write.",
    segments: [
      ["Kitchen and bath", "The biggest segment; showroom-led or owner-led, strong on visuals"],
      ["Basement finishing", "Regional (more common where basements are standard); seasonal demand"],
      ["Whole-home renovation", "Large projects with long sales cycles and careful buyers"],
      ["Design-build remodelers", "Sell the design process; good fit for content, video and branding"],
      ["Aging-in-place and accessibility", "Specialised niche with referral partners in healthcare"],
    ],
    buyers: [
      "Marketing agencies selling SEO, Houzz and Google Ads management",
      "Cabinet, countertop, flooring and fixture suppliers",
      "Design, estimating and project management software",
      "Home improvement financing companies",
      "Photographers and video producers for project portfolios",
    ],
    license: "Several states require a home improvement contractor registration or license for remodeling work (Maryland, Connecticut, Massachusetts and New Jersey among them), while others license remodelers as general contractors or leave it to local rules.",
    timing: "Remodelers book projects months ahead, so autumn and winter planning conversations work well; spring is their busiest selling season.",
    contactHabits: "Many remodelers are design-led small firms where the owner reads every email, which rewards a personal, visual pitch such as a short audit of their project gallery.",
    states: [["california", "California"], ["texas", "Texas"], ["florida", "Florida"], ["new-york", "New York"], ["illinois", "Illinois"], ["massachusetts", "Massachusetts"]],
    faqs: [
      {
        q: "How do I find kitchen and bath remodelers specifically?",
        a: "Search remodeling contractors in your area, then look at each company's website and reviews to tag kitchen and bath specialists. Building one list and segmenting it this way catches firms that list several services under a general remodeling name, which a keyword-only search would miss.",
      },
      {
        q: "What do remodelers usually buy from vendors?",
        a: "Most often marketing that shows their work (websites, project galleries, Houzz and Google profiles), financing they can offer homeowners, and materials or software that shorten the time from design to signed contract. Offers tied to bigger average jobs or fewer lost quotes get the most attention.",
      },
    ],
  },
  {
    slug: "landscaping",
    name: "Landscaping",
    noun: "landscaping company",
    plural: "landscaping companies",
    people: "landscapers",
    keyword: "landscaping email list",
    blogPost: { slug: "landscaping-leads", label: "Landscaping leads for agencies", anchor: "landscaping leads guide" },
    titleTag: "Landscaping Email List: Verified Owner Contacts by Area",
    metaDescription: "Build a landscaping email list for any city or state from live Google data, with owner names and checked emails ready before spring. 10 free leads.",
    secondaryKeywords: ["landscaper email list", "lawn care company email list", "list of landscaping companies", "landscaping contractors list"],
    quickAnswerExtra: "Split lawn maintenance crews from design-build and hardscape firms, and email them in late winter before the spring rush.",
    segments: [
      ["Lawn care and maintenance", "Recurring weekly or seasonal contracts; route density and retention matter most"],
      ["Landscape design and installation", "Project work with higher tickets; portfolio photos sell the job"],
      ["Hardscaping and outdoor living", "Patios, walls, outdoor kitchens; long sales cycles and big jobs"],
      ["Irrigation and lighting", "Specialist installs and service calls; often paired with maintenance"],
      ["Commercial grounds and snow removal", "HOAs, property managers and businesses; contracts and bids, year-round in colder areas"],
    ],
    buyers: [
      "Marketing agencies selling local SEO, Google Ads and websites with project galleries",
      "Equipment dealers for mowers, trimmers and trucks",
      "Nursery, sod, stone and hardscape material suppliers",
      "Route planning, scheduling and invoicing software",
      "Recruiters and staffing firms hiring seasonal crews",
    ],
    license: "Licensing for landscaping depends on the work and the state. Basic lawn care often needs only a business license, while applying pesticides or herbicides usually requires a state applicator license, and irrigation or larger hardscape jobs can fall under contractor licensing in some states. Check the state board before you mention credentials in an email.",
    timing: "Landscapers plan and buy in late winter, before the spring rush; once the season starts, owners are in the field and slow to reply. Autumn clean-ups and, in colder areas, snow removal give a second window.",
    contactHabits: "Many landscaping companies are owner-operators who check email in the evening or from a phone, so short emails with one clear question get more replies than long proposals.",
    states: [["florida", "Florida"], ["california", "California"], ["texas", "Texas"], ["georgia", "Georgia"], ["north-carolina", "North Carolina"]],
    faqs: [
      {
        q: "Can I separate lawn care companies from landscape designers?",
        a: "Yes. Search landscaping companies in your area, then use each company's website, reviews and AI scores to tag maintenance crews, design and installation firms and hardscape specialists. Lawn care owners care about route density and recurring contracts, while design-build firms care about larger projects and portfolio photos, so each group needs its own first line.",
      },
      {
        q: "When is the best time to email landscaping companies?",
        a: "Late winter is usually best, when owners plan the season and have time to read email. Once spring work starts, most landscapers are on job sites from early morning and reply slowly. In colder areas, late autumn is a second window as maintenance slows and snow removal contracts are being planned.",
      },
      {
        q: "Do landscapers use personal email addresses?",
        a: "Many small landscaping companies list a Gmail or Outlook address on their website or Google profile instead of a company domain. Contractor Leads finds and checks those addresses as well as domain emails and labels each one, so owner-operators are not dropped from your list the way they often are with domain-only email finders.",
      },
      {
        q: "Can I build a list of commercial landscaping companies only?",
        a: "Yes, by searching your market and then keeping the companies whose websites mention HOAs, property management, commercial grounds or snow contracts. Commercial landscapers often have an office manager or estimator between you and the owner, so owner enrichment is worth running before you send, and a clear subject line about their contract work helps.",
      },
    ],
  },
  {
    slug: "painting",
    name: "Painting",
    noun: "painting contractor",
    plural: "painting companies",
    people: "painters",
    blogPost: { slug: "painting-contractor-leads", label: "Painting contractor leads for agencies", anchor: "painting contractor leads guide" },
    titleTag: "Painting Contractor Email List: Verified Owner Contacts",
    metaDescription: "Build a painting contractor email list from live Google data: residential and commercial painters with owner names and checked emails. 10 free leads.",
    secondaryKeywords: ["painter email list", "painting company email list", "list of painting contractors", "house painters list"],
    quickAnswerExtra: "Separate residential repaint companies from commercial painters before you write, since they buy different services.",
    segments: [
      ["Residential repaint", "Interior and exterior repaints for homeowners; reviews and fast estimates win jobs"],
      ["Cabinet painting and refinishing", "Smaller niche with strong before-and-after photos and good margins"],
      ["Commercial painting", "Offices, retail and multifamily; bids, property managers and repeat contracts"],
      ["New construction painting", "Work through builders and GCs; relationships matter more than search"],
      ["Specialty coatings", "Epoxy floors, decks, staining and industrial coatings; equipment-heavy work"],
    ],
    buyers: [
      "Marketing agencies selling local SEO, Google Ads and estimate-booking campaigns",
      "Paint manufacturers and paint store reps",
      "Spray equipment and supply dealers",
      "Estimating, scheduling and CRM software",
      "Recruiters hiring painters and crew leads",
    ],
    license: "Painting licensing varies by state: some states license painting contractors directly or require a contractor license above a set job value, while others leave it to local rules. Painters who disturb paint in homes and child-occupied buildings built before 1978 also need EPA Lead-Safe (RRP) certification, which is a useful detail to check before you email.",
    timing: "Exterior painting is seasonal in most of the US, so painters plan in late winter and early spring. Interior and cabinet work fills the colder months, which is a good time to pitch interior-focused campaigns.",
    contactHabits: "Painting companies are often run by an owner who also estimates jobs, so emails that arrive early in the morning or late in the afternoon, outside site hours, tend to be read first.",
    states: [["california", "California"], ["texas", "Texas"], ["florida", "Florida"], ["new-york", "New York"], ["arizona", "Arizona"]],
    faqs: [
      {
        q: "Should I separate residential and commercial painters?",
        a: "Yes. Residential painters care about estimate requests, reviews and before-and-after photos, while commercial painters focus on bids, property managers and repeat contracts. Build one list for your area, then use each company's website and reviews to split the two groups, and write a different first line for each so the email feels relevant from the start.",
      },
      {
        q: "When is the best time to email painting contractors?",
        a: "Late winter and early spring work well for exterior painters, before their busiest months start. Interior and cabinet painters can be reached in autumn and winter, when exterior work slows in colder areas. Mid-week mornings, before crews head out, are often a better send time than Monday or Friday afternoons.",
      },
      {
        q: "Can I find painters who offer cabinet refinishing or epoxy floors?",
        a: "Yes. Search painting companies in your area, then check their websites and AI scores to tag those that list cabinet painting, epoxy coatings or staining. Specialty painters often have strong project photos but thin websites, which gives agencies and suppliers a clear reason to reach out with a specific offer.",
      },
      {
        q: "What do painting companies usually buy from vendors?",
        a: "Most often marketing that fills the estimate calendar: websites, Google Ads, local SEO and review tools. They also buy paint and spray equipment, estimating and scheduling software, and help hiring crews. Offers tied to more booked estimates or a fuller off-season schedule usually get more attention than general branding.",
      },
    ],
  },
  {
    slug: "cleaning-services",
    name: "Cleaning business",
    appTrade: "Cleaning Services",
    noun: "cleaning business",
    plural: "cleaning companies",
    people: "cleaning business owners",
    blogPost: { slug: "cleaning-business-leads", label: "Cleaning business leads for agencies", anchor: "cleaning business leads guide" },
    titleTag: "Cleaning Business Email List: Verified Owner Contacts",
    metaDescription: "Build a cleaning business email list from live Google data: maid services and commercial cleaners with owner names and checked emails. 10 free leads.",
    secondaryKeywords: ["cleaning company email list", "janitorial company email list", "maid service email list", "list of cleaning companies"],
    quickAnswerExtra: "Separate residential maid services from commercial janitorial companies, since they sell to very different clients.",
    segments: [
      ["Residential house cleaning", "Recurring weekly and bi-weekly clients; retention and online booking matter most"],
      ["Commercial and janitorial", "Offices, medical and retail; contracts, bids and night crews"],
      ["Move-in, move-out and deep cleaning", "One-off jobs tied to home sales and rentals; often a door-opener for recurring work"],
      ["Carpet, window and specialty cleaning", "Equipment-based services; often sold alongside other home services"],
      ["Short-term rental turnover", "Cleaning between guest stays; schedules depend on hosts and property managers"],
    ],
    buyers: [
      "Marketing agencies selling local SEO, Google Ads and booking-focused websites",
      "Cleaning supply and equipment distributors",
      "Scheduling, booking and payment software for cleaning companies",
      "Insurance and bonding providers",
      "Recruiters and staffing firms hiring cleaners",
    ],
    license: "Most cleaning businesses need only a general business license where they operate, and many carry liability insurance and bonding because clients ask for it. Specialist work, such as biohazard cleanup or some commercial contracts, can carry extra requirements.",
    timing: "Cleaning demand is steady all year, with peaks around spring cleaning, move-in and move-out periods and the holidays. Recurring clients are the core of the business, so retention and booking offers can be pitched in any month.",
    contactHabits: "Many cleaning businesses are small, owner-led teams where the owner handles bookings and email from a phone, so a short email with one clear offer works better than an attachment or a long deck.",
    states: [["california", "California"], ["texas", "Texas"], ["florida", "Florida"], ["new-york", "New York"], ["illinois", "Illinois"]],
    faqs: [
      {
        q: "Should I separate maid services from commercial cleaning companies?",
        a: "Yes. Residential maid services care about recurring clients, online booking and reviews, while commercial and janitorial companies focus on contracts, bids and staffing. Build one list for your area, then use each company's website and reviews to split the two, and write a first line that matches the clients each one serves.",
      },
      {
        q: "Do cleaning companies use personal email addresses?",
        a: "Many small cleaning businesses list a Gmail or Outlook address on their website or Google profile instead of a company domain. Contractor Leads finds and checks those addresses as well as domain emails and labels each one, so owner-run companies stay on your list instead of being dropped by a domain-only email finder.",
      },
      {
        q: "When is the best time to email cleaning business owners?",
        a: "Demand is steady, so timing matters less than in seasonal trades. Late winter, ahead of spring cleaning, and late summer, ahead of the holiday season, are good windows for growth offers. Mid-morning on weekdays, after crews are dispatched, is often when owners catch up on email.",
      },
      {
        q: "What do cleaning businesses usually buy from vendors?",
        a: "Most often marketing that brings recurring clients: websites with online booking, local SEO, Google Ads and review tools. They also buy scheduling and payment software, supplies and equipment, insurance and help hiring staff. Offers tied to more recurring clients or fewer cancellations get more attention than one-off promotions.",
      },
    ],
  },
  {
    slug: "pest-control",
    name: "Pest control",
    appTrade: "Pest Control",
    noun: "pest control company",
    plural: "pest control companies",
    people: "pest control owners",
    keyword: "pest control email list",
    blogPost: { slug: "pest-control-leads", label: "Pest control leads for agencies", anchor: "pest control leads guide" },
    titleTag: "Pest Control Email List: Verified Owner Contacts by Area",
    metaDescription: "Build a pest control email list from live Google data: exterminators and termite specialists with owner names and checked emails. 10 free leads.",
    secondaryKeywords: ["exterminator email list", "pest control company email list", "list of pest control companies", "pest control contractors list"],
    quickAnswerExtra: "Split general pest companies from termite, wildlife and mosquito specialists, and email them in late winter before peak season.",
    segments: [
      ["General residential pest", "Recurring quarterly or monthly plans; plan sign-ups are the main goal"],
      ["Termite and wood-destroying insects", "Higher-ticket treatments and inspections, often tied to home sales"],
      ["Wildlife and rodent removal", "Urgent calls with exclusion and repair work; strong search demand"],
      ["Mosquito and lawn pest", "Seasonal services, often sold alongside lawn care"],
      ["Commercial pest control", "Restaurants, warehouses and healthcare; contracts and compliance reports"],
    ],
    buyers: [
      "Marketing agencies selling local SEO, Google Ads and Local Services Ads",
      "Pest control product and equipment distributors",
      "Routing, scheduling and service management software",
      "Call answering and booking services",
      "Recruiters hiring licensed technicians",
    ],
    license: "Pest control is regulated at the state level: companies and technicians that apply pesticides need state licensing or certification, usually issued by the state department of agriculture or a structural pest control board. Requirements and categories differ by state, so check the state agency before mentioning credentials. License records can help confirm who runs the company.",
    timing: "Pest pressure rises in spring and summer for many pests, so pest control companies plan marketing in late winter. Recurring plans keep revenue steady all year, which makes plan sign-ups a year-round offer.",
    contactHabits: "Larger pest control companies often route email through an office or branch manager, while owner-run shops answer directly, so the owner enrichment step matters more for multi-truck companies.",
    states: [["florida", "Florida"], ["texas", "Texas"], ["california", "California"], ["georgia", "Georgia"], ["arizona", "Arizona"]],
    faqs: [
      {
        q: "Can I separate termite specialists from general pest companies?",
        a: "Yes. Search pest control companies in your area, then use each company's website, reviews and AI scores to tag termite, wildlife, mosquito and general pest services. Termite work is higher-ticket and often tied to home sales, while general pest companies focus on recurring plans, so each group needs a different offer.",
      },
      {
        q: "When is the best time to email pest control companies?",
        a: "Late winter usually works best, when owners plan the season before spring and summer pest pressure rises. Once peak season starts, technicians and owners are busy on routes and reply more slowly. Because recurring plans run all year, offers about plan sign-ups or retention can still land outside the peak.",
      },
      {
        q: "Can I tell which pest control companies already advertise?",
        a: "Yes. Each pest control record shows its Meta ad status, Google rating and review count, and AI scores for website, SEO, ads and marketing. Companies with strong reviews but no ads or a dated website often have the clearest gap, and franchise locations may have corporate marketing, which you can check before you write.",
      },
      {
        q: "Should I contact franchise pest control locations?",
        a: "It depends on what you sell. Franchise locations often get marketing, software and supplies from the brand, so local owners may have less say over those purchases. Independent and owner-run companies usually decide for themselves, which makes them a better fit for most agencies and software vendors. Their websites and names usually show which is which.",
      },
    ],
  },
  {
    slug: "flooring",
    name: "Flooring",
    noun: "flooring contractor",
    plural: "flooring companies",
    people: "flooring contractors",
    blogPost: { slug: "flooring-contractor-leads", label: "Flooring contractor leads for agencies", anchor: "flooring contractor leads guide" },
    titleTag: "Flooring Contractor Email List: Verified Owner Contacts",
    metaDescription: "Build a flooring contractor email list from live Google data: installers and flooring stores with owner names and checked emails. 10 free leads.",
    secondaryKeywords: ["flooring company email list", "flooring installer email list", "list of flooring contractors", "flooring stores list"],
    quickAnswerExtra: "Separate install-only contractors from flooring stores with showrooms, since they buy different marketing.",
    segments: [
      ["Flooring stores and showrooms", "Retail plus installation; showroom visits and product pages matter"],
      ["Install-only contractors", "Work for homeowners, stores and builders; often owner-run with thin websites"],
      ["Hardwood refinishing", "Sanding and refinishing jobs; strong before-and-after photos"],
      ["Tile and stone", "Kitchens, baths and showers; overlaps with remodelers"],
      ["Commercial flooring", "Offices, retail and multifamily; bids through GCs and property managers"],
    ],
    buyers: [
      "Marketing agencies selling local SEO, Google Ads and product-page websites",
      "Flooring manufacturers and distributors",
      "Tool, adhesive and installation supply dealers",
      "Estimating, measuring and showroom software",
      "Home improvement financing companies",
    ],
    license: "Flooring installers fall under general or specialty contractor licensing in some states and need only a business license in others, and flooring stores are usually licensed as retailers. Where a state contractor license exists, the record often names the qualifier.",
    timing: "Flooring demand follows home sales and renovation season, with many homeowners planning projects in late winter and spring and again before the holidays, so a few weeks before those windows is a good time to reach owners.",
    contactHabits: "Stores with showrooms often have a manager reading the main inbox, while install-only contractors read email themselves between jobs, so the owner name in the greeting matters most for the smaller firms.",
    states: [["texas", "Texas"], ["california", "California"], ["florida", "Florida"], ["georgia", "Georgia"], ["ohio", "Ohio"]],
    faqs: [
      {
        q: "Should I target flooring stores or flooring installers?",
        a: "It depends on your offer. Flooring stores with showrooms care about foot traffic, product pages and financing, while install-only contractors care about steady jobs and estimate requests. Build one list for your area, then use each company's website and reviews to split stores from installers, and write a different first line for each.",
      },
      {
        q: "Can I find hardwood refinishing or tile specialists?",
        a: "Yes. Search flooring contractors in your area, then check their websites and AI scores to tag those that list hardwood refinishing, tile or stone work. Specialists often have good project photos but few service pages, which gives agencies a specific gap to mention and suppliers a clear reason to reach out.",
      },
      {
        q: "When is the best time to email flooring contractors?",
        a: "A few weeks before the busy windows works best: late winter ahead of spring projects and late summer ahead of the holiday rush, when homeowners want floors done before guests arrive. Stores may also plan around manufacturer promotions, so ask about their calendar rather than assuming one season fits every company.",
      },
      {
        q: "What do flooring companies usually buy from vendors?",
        a: "Most often marketing that brings in estimate requests and showroom visits: websites with product pages, local SEO, Google Ads and review tools. They also buy flooring products and installation supplies, measuring and estimating software, and financing they can offer homeowners. Offers tied to more booked measures usually get attention.",
      },
    ],
  },
  {
    slug: "concrete",
    name: "Concrete",
    noun: "concrete contractor",
    plural: "concrete companies",
    people: "concrete contractors",
    blogPost: { slug: "concrete-contractor-leads", label: "Concrete contractor leads for agencies", anchor: "concrete contractor leads guide" },
    titleTag: "Concrete Contractor Email List: Verified Owner Contacts",
    metaDescription: "Build a concrete contractor email list from live Google data: flatwork, foundation and decorative firms with owner names and checked emails. 10 free leads.",
    secondaryKeywords: ["concrete company email list", "concrete contractors list", "list of concrete companies", "concrete flatwork contractors list"],
    quickAnswerExtra: "Separate residential flatwork from foundation and commercial firms, and email them in late winter before the pour season.",
    segments: [
      ["Residential flatwork", "Driveways, patios and sidewalks; owner-run crews with seasonal demand"],
      ["Decorative concrete", "Stamped, stained and polished work; photos and portfolios sell the job"],
      ["Foundations and structural", "Work through builders and GCs; schedules follow new construction"],
      ["Concrete repair and leveling", "Lifting, crack repair and resurfacing; smaller tickets, steady search demand"],
      ["Commercial concrete", "Parking lots, slabs and tilt-up work; bids, estimators and longer cycles"],
    ],
    buyers: [
      "Marketing agencies selling local SEO, Google Ads and project-gallery websites",
      "Ready-mix suppliers and building material dealers",
      "Equipment rental and tool dealers",
      "Estimating, takeoff and scheduling software",
      "Subcontractors and GCs looking for concrete partners",
    ],
    license: "Concrete contractors are licensed as specialty or general contractors in some states and by cities or counties in others. Driveway and sidewalk work that touches the public right of way often needs a city permit, so local rules matter as much as state licensing.",
    timing: "Concrete work depends on weather, so most companies plan marketing in late winter and push hardest in spring and summer. In colder states work slows sharply in winter, which is when owners have the most time to read email.",
    contactHabits: "Concrete owners are often on pours from early morning, so short emails that can be read on a phone, sent mid-morning or late afternoon, tend to get more replies than long proposals.",
    states: [["texas", "Texas"], ["florida", "Florida"], ["california", "California"], ["arizona", "Arizona"], ["colorado", "Colorado"]],
    faqs: [
      {
        q: "Should I separate residential and commercial concrete companies?",
        a: "Yes. Residential flatwork and decorative contractors care about homeowner estimate requests, photos and reviews, while commercial and foundation firms focus on bids, GCs and schedules. Build one list for your area, then use each company's website and reviews to split the two groups, and write a first line that fits each.",
      },
      {
        q: "When is the best time to email concrete contractors?",
        a: "Late winter is usually best, before the pour season starts and while owners plan the year. In colder states winter is the quiet season, so outreach then gets more attention. Once spring work begins, keep emails short and send mid-morning or late afternoon, when owners are more likely to be off a pour.",
      },
      {
        q: "Can subcontractors and suppliers use a concrete contractor list?",
        a: "Yes. Ready-mix suppliers, equipment rental companies and other trades build concrete lists to introduce their services and find partners. Search the area you serve, filter by reviews and website signals to find active companies, and send a short introduction with your service area, capacity and what makes you easy to work with.",
      },
      {
        q: "Do concrete contractors use personal email addresses?",
        a: "Many owner-run concrete companies list a Gmail or Outlook address on their website or Google profile rather than a company domain. Contractor Leads finds and checks those addresses as well as domain emails and labels each one, so smaller crews stay on your list instead of being missed by a domain-only email finder.",
      },
    ],
  },
];

export const EMAIL_LIST_TRADES = TRADES.map((t) => ({ slug: t.slug, name: t.name }));

/** Each page links to the next three trades in the list (wrapping), so every page gets three sibling links in. */
function siblingsOf(i: number): TradeListInput[] {
  return [1, 2, 3].map((d) => TRADES[(i + d) % TRADES.length]);
}

export const EMAIL_LIST_PAGES: LandingPage[] = TRADES.map((t, i) => tradePage(t, siblingsOf(i)));
