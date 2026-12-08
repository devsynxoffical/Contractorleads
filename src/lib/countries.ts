/**
 * Country pages (/countries and /countries/[country]).
 *
 * Only countries the Lead Finder really searches are listed (see TIER_ONE_COUNTRIES in
 * constants.ts): the United Kingdom, Australia, Canada and New Zealand, next to the United
 * States, which keeps its own pages (/locations, /industries). Do not add a country here
 * until the product can search it.
 *
 * Content rules: no statistics, market sizes or rankings. Licensing and email rules are stated
 * in general terms with the official body named, and each page links to that body.
 */

export type CountrySlug = "united-kingdom" | "australia" | "canada" | "new-zealand";

export type CountryPage = {
  slug: CountrySlug;
  /** ISO code used by the app's country picker. */
  code: "GB" | "AU" | "CA" | "NZ";
  name: string;
  /** "the UK", "Australia" */
  inName: string;
  short: string;
  titleTag: string;
  metaDescription: string;
  h1: string;
  heroDescription: string;
  /** 40 to 60 word direct answer. */
  answer: string;
  /** What local people call the trades, so searches and pitches use the right words. */
  wording: Array<[us: string, local: string]>;
  wordingNote: string;
  /** How licensing works, by region. */
  licensingIntro: string;
  regions: Array<{ name: string; note: string }>;
  /** Public registers that help confirm a business or its owner. */
  registers: Array<{ name: string; use: string }>;
  emailLaw: {
    name: string;
    summary: string;
    points: string[];
    regulator: string;
    url: string;
  };
  outreach: string[];
  faqs: Array<{ q: string; a: string }>;
  sources: Array<{ label: string; url: string }>;
};

export const COUNTRIES_UPDATED = "2026-12-08";

export const COUNTRY_PAGES: CountryPage[] = [
  {
    slug: "united-kingdom",
    code: "GB",
    name: "United Kingdom",
    inName: "the UK",
    short: "UK",
    titleTag: "Find Contractors in the UK: Trade Leads for Agencies",
    metaDescription:
      "Find UK tradespeople and contractors by trade and town, with owner names, checked emails and marketing scores. Built for agencies. First 10 leads free.",
    h1: "Find contractors and tradespeople in the UK",
    heroDescription:
      "Search builders, roofers, plumbers, electricians and heating engineers in any UK town or city. Every business comes back with contact details and marketing scores, ready for your agency to pitch.",
    answer:
      "To find contractors in the UK, search a trade and a town in Contractor Leads. It pulls the businesses listed on Google there, marks each one No website or Website found, adds the owner where it can be matched and labels every email, so your agency can pitch the ones with a clear marketing gap.",
    wording: [
      ["Contractor", "Tradesperson, builder, contractor"],
      ["HVAC contractor", "Heating engineer, air conditioning installer"],
      ["General contractor", "Builder, building contractor"],
      ["Remodeling", "Renovation, refurbishment, extensions"],
      ["Yard care and landscaping", "Gardening, landscaping"],
      ["ZIP code", "Postcode"],
    ],
    wordingNote:
      "Use the local word in your search and in your pitch. A plumber in Leeds does not call the business an HVAC company, and an email that says so reads as mass mail from abroad.",
    licensingIntro:
      "The UK has no single licence for building contractors. Trust is shown through registration for specific work and through voluntary schemes, which makes them useful details to mention in a pitch.",
    regions: [
      {
        name: "England and Wales",
        note: "Gas work requires Gas Safe Register registration. Electricians commonly self-certify through competent person schemes such as NICEIC or NAPIT, and window installers often use FENSA.",
      },
      {
        name: "Scotland",
        note: "Scotland has its own building standards system. Gas Safe Register registration applies here too, and many electricians are members of SELECT, the Scottish trade body.",
      },
      {
        name: "Northern Ireland",
        note: "Gas Safe Register registration applies for gas work. Building control is run by the local councils.",
      },
      {
        name: "All four nations",
        note: "TrustMark is the government endorsed quality scheme for work in and around the home, and many firms show it on their website and vans.",
      },
    ],
    registers: [
      { name: "Companies House", use: "Free public register of limited companies and their directors. Useful for confirming who runs a limited company." },
      { name: "Gas Safe Register", use: "Public check of businesses registered to do gas work." },
      { name: "TrustMark", use: "Public directory of registered businesses by trade and area." },
    ],
    emailLaw: {
      name: "PECR and UK GDPR",
      summary:
        "UK email marketing rules depend on who you are emailing. Limited companies and other corporate bodies can be emailed without prior consent. Sole traders and some partnerships are treated like individuals and need consent.",
      points: [
        "Check the business type first: many UK tradespeople are sole traders.",
        "Always say who you are and give a simple way to opt out, then honor it.",
        "A named person's work email is personal data, so keep a record of why you hold it and remove people who ask.",
        "When in doubt, phone or post is the safer first contact for a sole trader.",
      ],
      regulator: "Information Commissioner's Office (ICO)",
      url: "https://ico.org.uk/",
    },
    outreach: [
      "One time zone: GMT in winter and BST in summer. Schedule sends for UK working hours.",
      "Prices in pounds, distances in miles, postcodes instead of ZIP codes.",
      "British spelling in copy sent to UK businesses.",
      "Tradespeople are on site during the day: early morning and early evening get more answers by phone.",
    ],
    faqs: [
      {
        q: "Can I search UK contractors by town or postcode?",
        a: "Yes. Choose United Kingdom in the Lead Finder, then a trade and a town, city or county. Results come from live Google data for that area on the day you search, and each lead costs one credit. Your first 10 leads are free.",
      },
      {
        q: "What do UK businesses call an HVAC contractor?",
        a: "Most UK firms describe themselves as heating engineers, boiler installers or air conditioning installers. HVAC is used mainly for commercial work. Search and pitch with the local term so your message matches how the owner describes the business.",
      },
      {
        q: "Is it legal to cold email UK tradespeople?",
        a: "It depends on the business type. Under PECR, limited companies can be emailed without prior consent if you identify yourself and offer an opt-out. Sole traders and some partnerships need consent first. Check the ICO guidance before you send, and use phone or post for sole traders.",
      },
      {
        q: "How do I find the owner of a UK trade business?",
        a: "Contractor Leads adds the owner or decision-maker where it can be matched from the business's own public footprint. For limited companies you can confirm directors for free on Companies House. Sole traders usually trade under their own name.",
      },
      {
        q: "Does Contractor Leads sell homeowner leads in the UK?",
        a: "No. Contractor Leads helps marketing agencies, web designers and B2B sellers find trade businesses to sell to. It does not sell customer enquiries or jobs to tradespeople.",
      },
      {
        q: "How much does it cost to build a UK contractor list?",
        a: "Pricing is the same in every country: one credit per lead, with plans from $19.99 a month for 750 credits, billed in US dollars. Your first 10 leads are free and need no credit card.",
      },
    ],
    sources: [
      { label: "ICO: direct marketing and PECR guidance", url: "https://ico.org.uk/" },
      { label: "Gas Safe Register", url: "https://www.gassaferegister.co.uk/" },
      { label: "Companies House", url: "https://www.gov.uk/government/organisations/companies-house" },
      { label: "TrustMark", url: "https://www.trustmark.org.uk/" },
    ],
  },
  {
    slug: "australia",
    code: "AU",
    name: "Australia",
    inName: "Australia",
    short: "Australia",
    titleTag: "Find Contractors in Australia: Tradie Leads for Agencies",
    metaDescription:
      "Find Australian tradies and contractors by trade, city and state, with owner names, checked emails and marketing scores. For agencies. First 10 leads free.",
    h1: "Find contractors and tradies in Australia",
    heroDescription:
      "Search builders, plumbers, electricians, roofers and air conditioning businesses in any Australian city or state. Every business comes back with contact details and marketing scores for your agency to act on.",
    answer:
      "To find contractors in Australia, search a trade and a city or state in Contractor Leads. It pulls the businesses listed on Google there, marks each one No website or Website found, adds the owner where it can be matched and labels every email, so your agency can pitch the tradies with a clear marketing gap.",
    wording: [
      ["Contractor", "Tradie, trade business, contractor"],
      ["HVAC contractor", "Air conditioning and refrigeration, heating and cooling"],
      ["Electrician", "Electrician, sparky"],
      ["General contractor", "Builder"],
      ["Remodeling", "Renovation"],
      ["ZIP code", "Postcode"],
    ],
    wordingNote:
      "Use the local word in your search and pitch. Australian owners say tradie, builder and air con, and copy that uses American trade terms looks like it was not written for them.",
    licensingIntro:
      "Building and trade licensing in Australia is set by each state and territory, so the licence a business holds depends on where it works. Mentioning the right regulator shows you understand the market.",
    regions: [
      { name: "New South Wales", note: "Trade and building licences are issued through NSW Fair Trading." },
      { name: "Queensland", note: "The Queensland Building and Construction Commission (QBCC) licenses builders and trade contractors." },
      { name: "Victoria", note: "Builders and plumbers are registered or licensed through Victoria's building regulator, and electricians through Energy Safe Victoria." },
      { name: "Western Australia", note: "Building, plumbing and electrical licensing is handled by the state's building and energy regulator." },
      { name: "South Australia", note: "Building work contractors and trades are licensed through Consumer and Business Services (CBS)." },
      { name: "Tasmania, ACT and Northern Territory", note: "Each has its own licensing regime, so check the local regulator before you describe a licence in a pitch." },
    ],
    registers: [
      { name: "ABN Lookup", use: "Free public register of Australian Business Numbers. Useful for confirming a business name and its entity type." },
      { name: "State licence checks", use: "NSW Fair Trading, QBCC and other state regulators offer public licence searches." },
    ],
    emailLaw: {
      name: "Spam Act 2003",
      summary:
        "Commercial email in Australia needs consent, clear sender identification and a working unsubscribe. Consent can be express or inferred.",
      points: [
        "Consent may be inferred when a work email is published openly and your message relates to that person's role, unless the listing says no commercial email.",
        "Say who you are and how to contact you in every message.",
        "Include an unsubscribe that works, and act on requests promptly.",
        "Do not use bought lists gathered by address-harvesting software.",
      ],
      regulator: "Australian Communications and Media Authority (ACMA)",
      url: "https://www.acma.gov.au/",
    },
    outreach: [
      "Several time zones: Perth is behind Sydney and Melbourne, and not every state uses daylight saving. Schedule by city.",
      "Prices in Australian dollars, distances in kilometers, postcodes instead of ZIP codes.",
      "Seasons are reversed from the US: air conditioning demand peaks around December to February.",
      "Tradies start early. Early morning and late afternoon calls get more answers.",
    ],
    faqs: [
      {
        q: "Can I search Australian tradies by city or state?",
        a: "Yes. Choose Australia in the Lead Finder, then a trade and a city, suburb or state. Results come from live Google data for that area on the day you search, and each lead costs one credit. Your first 10 leads are free.",
      },
      {
        q: "What is the Australian term for an HVAC contractor?",
        a: "Most Australian businesses describe the work as air conditioning, refrigeration and air conditioning, or heating and cooling. Search and pitch with those words. HVAC is understood in commercial work but is less common on a residential tradie's website.",
      },
      {
        q: "Is cold email legal in Australia?",
        a: "Commercial email is covered by the Spam Act 2003. You need consent, which can be inferred when a business email is published openly and your message relates to that role. You must also identify yourself and include a working unsubscribe. Check ACMA guidance before sending.",
      },
      {
        q: "How do I confirm an Australian trade business is real?",
        a: "Check the business name on ABN Lookup, the free public register, and use the state regulator's licence search, such as NSW Fair Trading or QBCC in Queensland. Recent Google reviews are another sign that the business is active.",
      },
      {
        q: "Does Contractor Leads sell job leads to tradies?",
        a: "No. Contractor Leads helps marketing agencies, web designers and B2B sellers find trade businesses to sell to. It does not sell customer enquiries or jobs to tradies.",
      },
      {
        q: "How much does an Australian contractor list cost?",
        a: "Pricing is the same in every country: one credit per lead, with plans from $19.99 a month for 750 credits, billed in US dollars. Your first 10 leads are free and need no credit card.",
      },
    ],
    sources: [
      { label: "ACMA: spam and commercial email rules", url: "https://www.acma.gov.au/" },
      { label: "ABN Lookup", url: "https://abr.business.gov.au/" },
      { label: "Queensland Building and Construction Commission", url: "https://www.qbcc.qld.gov.au/" },
      { label: "NSW Fair Trading", url: "https://www.fairtrading.nsw.gov.au/" },
    ],
  },
  {
    slug: "canada",
    code: "CA",
    name: "Canada",
    inName: "Canada",
    short: "Canada",
    titleTag: "Find Contractors in Canada: Trade Leads for Agencies",
    metaDescription:
      "Find Canadian contractors by trade, city and province, with owner names, checked emails and marketing scores. Built for agencies. First 10 leads free.",
    h1: "Find contractors in Canada by city and province",
    heroDescription:
      "Search roofers, HVAC companies, plumbers, electricians and renovators in any Canadian city or province. Every business comes back with contact details and marketing scores for your agency to act on.",
    answer:
      "To find contractors in Canada, search a trade and a city or province in Contractor Leads. It pulls the businesses listed on Google there, marks each one No website or Website found, adds the owner where it can be matched and labels every email, so your agency can pitch the ones with a clear marketing gap.",
    wording: [
      ["Contractor", "Contractor, tradesperson"],
      ["HVAC contractor", "HVAC, heating and cooling, furnace and air conditioning"],
      ["Remodeling", "Renovation, home renovation"],
      ["Yard care", "Landscaping, snow removal in winter"],
      ["ZIP code", "Postal code"],
      ["State", "Province or territory"],
    ],
    wordingNote:
      "Canadian trade terms are close to US ones, with renovation used far more than remodeling. In Quebec, French is the main business language, so write to Montreal and Quebec City businesses in French or in both languages.",
    licensingIntro:
      "Trades in Canada are regulated by each province and territory, and many cities add a municipal business licence. Naming the right body shows an owner you know their market.",
    regions: [
      { name: "Ontario", note: "Skilled Trades Ontario oversees trade certification, the Electrical Safety Authority licenses electrical contractors, and the TSSA covers fuels work." },
      { name: "British Columbia", note: "Technical Safety BC oversees electrical and gas work, and residential builders are licensed through BC Housing." },
      { name: "Quebec", note: "Contractors are licensed by the Régie du bâtiment du Québec (RBQ). French is the main business language." },
      { name: "Alberta", note: "The province runs trade certification, and many municipalities require their own business licence." },
      { name: "Other provinces and territories", note: "Each sets its own trade and contractor rules, so check the provincial regulator before you describe a licence in a pitch." },
    ],
    registers: [
      { name: "Provincial licence searches", use: "RBQ in Quebec, the Electrical Safety Authority in Ontario and Technical Safety BC offer public contractor lookups." },
      { name: "Provincial and federal business registries", use: "Public registries confirm a corporation's name and status." },
    ],
    emailLaw: {
      name: "Canada's anti-spam legislation (CASL)",
      summary:
        "CASL is stricter than US law. You need consent before you send a commercial email, and consent can be express or implied.",
      points: [
        "Consent can be implied when a business email is published openly without a no-solicitation note and your message relates to that person's role.",
        "Identify yourself and anyone you send on behalf of, with a mailing address.",
        "Include an unsubscribe that works and act on requests quickly.",
        "Keep a record of where each address came from, because the sender must be able to show consent.",
      ],
      regulator: "Canadian Radio-television and Telecommunications Commission (CRTC)",
      url: "https://crtc.gc.ca/",
    },
    outreach: [
      "Six time zones from Newfoundland to the Pacific. Schedule by city.",
      "Prices in Canadian dollars, distances in kilometers, postal codes instead of ZIP codes.",
      "Winter drives demand for furnace, roofing repair and snow removal work; landscaping peaks in a short summer.",
      "Write in French, or in both languages, for Quebec businesses.",
    ],
    faqs: [
      {
        q: "Can I search Canadian contractors by city or province?",
        a: "Yes. Choose Canada in the Lead Finder, then a trade and a city or province. Results come from live Google data for that area on the day you search, and each lead costs one credit. Your first 10 leads are free.",
      },
      {
        q: "Is cold email legal in Canada?",
        a: "Commercial email is covered by CASL, which requires consent. Consent can be implied when a business email is published openly without a no-solicitation note and your message relates to the recipient's role. You must identify yourself and include an unsubscribe. Check CRTC guidance before sending.",
      },
      {
        q: "Do I need to write in French for Quebec contractors?",
        a: "French is the main business language in Quebec, so a French or bilingual message is the respectful choice for Montreal and Quebec City businesses. Contractor Leads returns the business details as they appear on Google, and you write the outreach in the language that fits.",
      },
      {
        q: "How do I check a Canadian contractor's licence?",
        a: "Licensing is provincial. Use the public lookup of the body that covers the trade, such as the RBQ in Quebec, the Electrical Safety Authority in Ontario or Technical Safety BC. Recent Google reviews are another sign that the business is active.",
      },
      {
        q: "Does Contractor Leads sell homeowner leads in Canada?",
        a: "No. Contractor Leads helps marketing agencies, web designers and B2B sellers find contractors to sell to. It does not sell customer enquiries or jobs to contractors.",
      },
      {
        q: "How much does a Canadian contractor list cost?",
        a: "Pricing is the same in every country: one credit per lead, with plans from $19.99 a month for 750 credits, billed in US dollars. Your first 10 leads are free and need no credit card.",
      },
    ],
    sources: [
      { label: "CRTC: Canada's anti-spam legislation", url: "https://crtc.gc.ca/" },
      { label: "Skilled Trades Ontario", url: "https://www.skilledtradesontario.ca/" },
      { label: "Régie du bâtiment du Québec", url: "https://www.rbq.gouv.qc.ca/" },
      { label: "Technical Safety BC", url: "https://www.technicalsafetybc.ca/" },
    ],
  },
  {
    slug: "new-zealand",
    code: "NZ",
    name: "New Zealand",
    inName: "New Zealand",
    short: "New Zealand",
    titleTag: "Find Contractors in New Zealand: Leads for Agencies",
    metaDescription:
      "Find New Zealand builders and tradies by trade, city and region, with owner names, checked emails and marketing scores. For agencies. First 10 leads free.",
    h1: "Find contractors and tradies in New Zealand",
    heroDescription:
      "Search builders, plumbers, electricians, roofers and heat pump installers in any New Zealand city or region. Every business comes back with contact details and marketing scores for your agency to act on.",
    answer:
      "To find contractors in New Zealand, search a trade and a city or region in Contractor Leads. It pulls the businesses listed on Google there, marks each one No website or Website found, adds the owner where it can be matched and labels every email, so your agency can pitch the tradies with a clear marketing gap.",
    wording: [
      ["Contractor", "Tradie, builder, contractor"],
      ["HVAC contractor", "Heat pump installer, air conditioning"],
      ["Electrician", "Electrician, sparky"],
      ["General contractor", "Builder"],
      ["Remodeling", "Renovation"],
      ["State", "Region"],
    ],
    wordingNote:
      "Heat pumps are the everyday word for home heating and cooling in New Zealand, so search heat pump installers, not HVAC. Tradie and builder are the natural words for a pitch.",
    licensingIntro:
      "New Zealand licensing is national, which makes it simpler than Australia or Canada. A few registers cover most regulated trade work.",
    regions: [
      { name: "Building work", note: "Restricted building work must be done or supervised by a Licensed Building Practitioner (LBP)." },
      { name: "Plumbing, gas and drainage", note: "Registration and licensing is run by the Plumbers, Gasfitters and Drainlayers Board." },
      { name: "Electrical work", note: "Electrical workers are registered through the Electrical Workers Registration Board." },
      { name: "Regions", note: "Rules are the same across Auckland, Wellington, Canterbury and the other regions. Local councils handle building consents." },
    ],
    registers: [
      { name: "Companies Office register", use: "Free public register of New Zealand companies and their directors." },
      { name: "LBP public register", use: "Public search of Licensed Building Practitioners." },
    ],
    emailLaw: {
      name: "Unsolicited Electronic Messages Act 2007",
      summary:
        "Commercial email in New Zealand needs consent, accurate sender information and a working unsubscribe. Consent can be express, inferred or deemed.",
      points: [
        "Consent may be deemed when a work email is published openly without a no-spam note and your message relates to that person's role.",
        "Say clearly who sent the message and how to contact them.",
        "Include an unsubscribe that works and act on requests promptly.",
        "Do not use lists gathered by address-harvesting software.",
      ],
      regulator: "Department of Internal Affairs (DIA)",
      url: "https://www.dia.govt.nz/",
    },
    outreach: [
      "One main time zone, ahead of Australia. Schedule sends for New Zealand working hours.",
      "Prices in New Zealand dollars, distances in kilometers.",
      "Seasons are reversed from the US: heat pump and insulation demand rises ahead of the June to August winter.",
      "A small market: a short, personal message does better than volume.",
    ],
    faqs: [
      {
        q: "Can I search New Zealand tradies by city or region?",
        a: "Yes. Choose New Zealand in the Lead Finder, then a trade and a city or region. Results come from live Google data for that area on the day you search, and each lead costs one credit. Your first 10 leads are free.",
      },
      {
        q: "What do New Zealand businesses call HVAC work?",
        a: "Most New Zealand businesses talk about heat pumps and air conditioning. Search for heat pump installers and use that wording in your pitch. HVAC is used mainly for commercial buildings.",
      },
      {
        q: "Is cold email legal in New Zealand?",
        a: "Commercial email is covered by the Unsolicited Electronic Messages Act 2007. You need consent, which can be deemed when a business email is published openly and your message relates to that role. You must identify yourself and include a working unsubscribe. Check Department of Internal Affairs guidance first.",
      },
      {
        q: "How do I check a New Zealand builder is licensed?",
        a: "Search the public register of Licensed Building Practitioners for builders, and the registers of the Plumbers, Gasfitters and Drainlayers Board and the Electrical Workers Registration Board for those trades. The Companies Office register confirms company directors.",
      },
      {
        q: "Does Contractor Leads sell job leads to tradies?",
        a: "No. Contractor Leads helps marketing agencies, web designers and B2B sellers find trade businesses to sell to. It does not sell customer enquiries or jobs to tradies.",
      },
      {
        q: "How much does a New Zealand contractor list cost?",
        a: "Pricing is the same in every country: one credit per lead, with plans from $19.99 a month for 750 credits, billed in US dollars. Your first 10 leads are free and need no credit card.",
      },
    ],
    sources: [
      { label: "Department of Internal Affairs: spam rules", url: "https://www.dia.govt.nz/" },
      { label: "Licensed Building Practitioners", url: "https://www.lbp.govt.nz/" },
      { label: "Companies Office", url: "https://www.companiesoffice.govt.nz/" },
      { label: "Plumbers, Gasfitters and Drainlayers Board", url: "https://www.pgdb.co.nz/" },
    ],
  },
];

export function getCountryPage(slug: string): CountryPage | undefined {
  return COUNTRY_PAGES.find((c) => c.slug === slug);
}
