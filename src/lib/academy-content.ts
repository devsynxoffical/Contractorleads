/**
 * Help center content: how-to guides, FAQs, and blog-style explainers.
 * Users self-serve here instead of pinging admin for routine product questions.
 */

export type AcademyCategoryId =
  | "getting-started"
  | "leads"
  | "pipeline"
  | "email"
  | "billing"
  | "integrations"
  | "referrals"
  | "ai";

export type AcademyArticleSection = {
  heading: string;
  body: string;
  bullets?: string[];
  tip?: string;
  href?: string;
  hrefLabel?: string;
};

export type AcademyArticle = {
  slug: string;
  type: "guide" | "blog";
  category: AcademyCategoryId;
  title: string;
  summary: string;
  readingMinutes: number;
  updatedAt: string;
  tags: string[];
  sections: AcademyArticleSection[];
};

export type AcademyFaq = {
  id: string;
  category: AcademyCategoryId;
  question: string;
  answer: string;
  relatedSlugs?: string[];
};

export const ACADEMY_CATEGORIES: Array<{
  id: AcademyCategoryId;
  label: string;
  description: string;
}> = [
  {
    id: "getting-started",
    label: "Getting started",
    description: "First login, workspace setup, and your first search",
  },
  {
    id: "leads",
    label: "Leads & search",
    description: "Lead Finder, scoring, Hot leads, the map, and exports",
  },
  {
    id: "pipeline",
    label: "Saved leads & segments",
    description: "Saving, favorites, notes, segments, and working a list",
  },
  {
    id: "email",
    label: "Emails",
    description: "Finding and checking emails, and sending from your own mailbox",
  },
  {
    id: "billing",
    label: "Plans & credits",
    description: "What credits cost and how upgrades work",
  },
  {
    id: "integrations",
    label: "Integrations",
    description: "API, MCP, SSO, and CRM webhooks",
  },
  {
    id: "referrals",
    label: "Referrals",
    description: "Earn cash commission when agencies you refer buy a plan",
  },
  {
    id: "ai",
    label: "Getting help",
    description: "Help center, email, WhatsApp, and phone support",
  },
];

export const ACADEMY_ARTICLES: AcademyArticle[] = [
  {
    slug: "welcome-to-contractor-leads",
    type: "guide",
    category: "getting-started",
    title: "Welcome to Contractor Leads",
    summary:
      "Start here: what Contractor Leads does, who it is for, and the path from sign-up to your first Hot contractor lead, with every main screen explained.",
    readingMinutes: 8,
    updatedAt: "2026-12-24",
    tags: ["onboarding", "overview", "first login"],
    sections: [
      {
        heading: "Who this is for",
        body: "Contractor Leads is built for marketing agencies, media buyers, appointment setters and sales teams who sell services to home-service contractors: roofing, HVAC, plumbing, electrical, landscaping and related trades. You use it to find real businesses, score them, save the ones worth a call, and export or push them to the tools you already sell from.",
        bullets: [
          "Agencies selling SEO, ads, websites or CRM to contractors",
          "In-house growth teams building lists of local contractors",
          "SDRs and setters who need a daily call list with context",
        ],
        tip: "This is not a marketplace for homeowners hiring a contractor, and it does not sell homeowner leads.",
      },
      {
        heading: "What you get in one workspace",
        body: "Live contractor businesses from Google data, with lead scores (Hot, Warm, Nurture), phone, website, rating and review signals, and owner names and checked emails where they can be found.",
        bullets: [
          "Lead Finder: search by trade and place; 1 credit per lead returned",
          "Hot Leads: the highest-scoring leads, your daily call list",
          "Saved Leads: the keepers you want to follow up",
          "Lead Segments: saved lists you can filter and export",
          "Lead Map: every mapped lead as a pin",
          "Bulk Email Finder and Email Verifier: find and check emails for a list",
          "Exports and CRM webhooks: CSV, Excel, or a push to your own CRM",
        ],
      },
      {
        heading: "Main sidebar map",
        body: "After login you land in the app. Learn these destinations once:",
        bullets: [
          "Home: credits snapshot and quick links",
          "Lead Finder: run searches",
          "Hot, Saved, All Leads and Map: work the list",
          "Lead Segments: saved lists",
          "Email Verifier and Bulk Email Finder: email tools",
          "Setup hub: API, CRM webhooks and business profile",
          "Workspace settings: teams, billing and security",
        ],
      },
      {
        heading: "Your first 10 minutes",
        body: "Complete these steps in order. After that, your team can prospect every day without guessing where things live.",
        bullets: [
          "1. Fill company name, services, ideal client and goal on Business profile",
          "2. Open Lead Finder and run one small search in your best market",
          "3. Open a Hot lead and read its score, phone, website and rating",
          "4. Save 3 to 5 keepers and add a note to each",
          "5. Export them to CSV or Excel, or push them to your CRM",
        ],
        href: "/leads/search",
        hrefLabel: "Open Lead Finder →",
      },
      {
        heading: "Data integrity rule",
        body: "If a field is empty, enrichment could not confirm it. The product never invents owner names, emails or social URLs. Blank is honest: treat it as \"not found\", not as a bug.",
        tip: "Work from the phone, website, Google Maps link and rating that are present.",
      },
      {
        heading: "Where to get help",
        body: "Use this help center for how-to questions. For anything else, email hello@contractorleads.us or message us on WhatsApp at +1 (331) 284-3670. Account suspension, plan changes and credit top-ups you cannot buy yourself go to support.",
        href: "/help",
        hrefLabel: "Browse the help center →",
      },
    ],
  },
  {
    slug: "setup-hub-complete-walkthrough",
    type: "guide",
    category: "getting-started",
    title: "Setup hub: complete walkthrough",
    summary:
      "The Setup Hub explained: business profile, API and CRM webhooks, what each card means, when it shows Ready, and the order most agencies should follow.",
    readingMinutes: 6,
    updatedAt: "2026-12-24",
    tags: ["setup", "onboarding", "profile", "webhooks"],
    sections: [
      {
        heading: "Open Setup hub",
        body: "Setup hub is the checklist for connecting Contractor Leads to the rest of your stack. Each card shows Ready (green) or Needs setup (amber). You can open any card later; nothing changes until you save.",
        href: "/setup",
        hrefLabel: "Open Setup hub →",
      },
      {
        heading: "1. Business profile",
        body: "Fill the services you sell, who you sell to, your geography and your main goal. It keeps the team on the same page about which leads to keep.",
        href: "/settings",
        hrefLabel: "Open Business profile →",
      },
      {
        heading: "2. CRM webhooks (Growth and above)",
        body: "Send saved leads to Slack, GoHighLevel, Zapier, Make or HubSpot as they are saved. Paste the destination URL, enable it, then send a test ping to confirm your CRM receives the sample.",
        href: "/setup/crm",
        hrefLabel: "Open CRM webhooks →",
      },
      {
        heading: "3. API and MCP (Growth and above)",
        body: "Only needed if you automate search or connect AI agents. Generate keys here when your plan includes API and MCP access. Store keys like passwords.",
        href: "/setup/api",
        hrefLabel: "Open API setup →",
      },
      {
        heading: "Recommended order",
        body: "Business profile first, then CRM webhooks if you work from a CRM, then API only when someone on the team owns automation.",
        tip: "If a card stays \"Needs setup\", open it and complete the form. The status refreshes after a successful save.",
      },
    ],
  },
  {
    slug: "how-to-use-lead-finder",
    type: "guide",
    category: "leads",
    title: "How to use Lead Finder (step by step)",
    summary:
      "How to use Lead Finder: every search field explained (trade, country, location, result size, credits) and how to read the results grid for contractors.",
    readingMinutes: 10,
    updatedAt: "2026-12-24",
    tags: ["search", "credits", "geography", "lead finder"],
    sections: [
      {
        heading: "Open Lead Finder",
        body: "Go to Lead Finder in the sidebar. This is the only place that generates new leads and spends search credits. Everything else (Hot, Saved, Segments, Map) works from leads you already generated or saved.",
        href: "/leads/search",
        hrefLabel: "Open Lead Finder →",
      },
      {
        heading: "Step 1: Pick an industry",
        body: "Choose the contractor trade you sell into (Roofing, HVAC, Plumbing, Electrical and so on). Match the trade to the offer you actually sell. Searching \"General Contractor\" when you only sell roofing SEO usually wastes credits on weak fits.",
        tip: "If your trade is thin in a small city, try a related trade or widen the area before switching offers.",
      },
      {
        heading: "Step 2: Choose a country",
        body: "Supported countries: United States, Canada, United Kingdom, Australia and New Zealand. Pick the market you can sell into. Mixing US cities with the UK country setting returns poor or empty results.",
      },
      {
        heading: "Step 3: Set the location",
        body: "Two modes:",
        bullets: [
          "Entire country: maximum breadth; good for national offers or a first market scan",
          "Specific area: state or region, city, or postal code plus radius when you sell locally",
        ],
        tip: "Start local if your case studies are city-based. Use Entire country when you need volume.",
      },
      {
        heading: "Step 4: Result size and credits",
        body: "You can generate as many leads as your credit balance allows: 1 credit per lead returned. Example: 100 credits is about 100 leads.",
        bullets: [
          "Credits are spent on returned leads, not on clicks",
          "Running the same search again spends credits again, so save keepers instead",
          "An out-of-credits error (402) means stop searching until your balance is restored",
        ],
      },
      {
        heading: "Step 5: Read the results",
        body: "Each row is a business with a score tier (Hot, Warm, Nurture), rating signals and contacts where they were found. Open a row for the full detail page before you decide to save or skip.",
        bullets: [
          "Hot: call or email today",
          "Warm: solid follow-up this week",
          "Nurture: keep for later or skip if capacity is low",
        ],
      },
      {
        heading: "When search returns nothing",
        body: "Widen the area, check the city spelling, try Entire country, switch to a related trade, or confirm the country. Do not rapidly retry the identical empty search.",
        tip: "If the error mentions Google Places, it is a platform issue. Email hello@contractorleads.us so we can fix it.",
      },
      {
        heading: "After a good search",
        body: "Save the keepers, open Hot Leads for today's list, add notes as you call, then export the list or push it to your CRM.",
        href: "/leads/hot",
        hrefLabel: "Go to Hot Leads →",
      },
    ],
  },
  {
    slug: "reading-lead-scores-and-enrichment",
    type: "guide",
    category: "leads",
    title: "Reading lead scores and enrichment fields",
    summary:
      "Lead scores explained: what Hot, Warm and Nurture mean, which fields are checked or left blank, and how to use score, website and rating to pick leads.",
    readingMinutes: 7,
    updatedAt: "2026-12-24",
    tags: ["score", "hot", "warm", "enrichment", "yelp"],
    sections: [
      {
        heading: "Score tiers in plain English",
        body: "Every lead gets an opportunity score rolled into Hot, Warm or Nurture. The score helps you decide who to call first. It does not guarantee the contractor will buy.",
        bullets: [
          "Hot: strongest fit signals; put these first",
          "Warm: worth a call; do not ignore them if Hot is thin today",
          "Nurture: lower urgency; park them unless you need volume",
        ],
      },
      {
        heading: "What feeds the score",
        body: "Signals include the business's presence on Google, review and rating strength, and website cues. Read the lead page before you call so you have one specific thing to talk about.",
      },
      {
        heading: "Where data comes from",
        body: "Leads come live from Google Places, are cross-checked with Yelp where possible, and are enriched from public sources such as the company website, LinkedIn, Houzz, Nextdoor and Facebook. Enrichment is best effort.",
        tip: "Blank owner, email or social fields mean \"not found\". The app never makes up contact data.",
      },
      {
        heading: "How to work a lead page",
        body: "On any lead page:",
        bullets: [
          "Confirm the business name, phone, website and maps link",
          "Read the score tier and the email status",
          "Save it if it fits the clients you sell to",
          "Call or email from your own phone or mailbox, then add a note",
          "Use previous and next to stay inside the current list (Hot, Saved or All)",
        ],
      },
      {
        heading: "Favorites and notes",
        body: "Use favorites for must-call accounts and notes for call outcomes (\"left voicemail\", \"booked Tuesday\", \"not a fit, commercial only\"). Notes stop the next teammate from repeating a call that went nowhere.",
      },
    ],
  },
  {
    slug: "lead-map-and-exports",
    type: "guide",
    category: "leads",
    title: "Lead Map and exports (CSV / Excel)",
    summary:
      "How to plan sales territories with Lead Map pins, export CSV and Excel files from Contractor Leads, and push saved leads into the CRM you already use.",
    readingMinutes: 6,
    updatedAt: "2026-12-24",
    tags: ["map", "export", "csv", "excel", "territory"],
    sections: [
      {
        heading: "Lead Map",
        body: "Leads with coordinates or a Google Maps link appear as pins. Filter by score tier and open the lead page from a pin. The map is included on every plan.",
        href: "/leads/map",
        hrefLabel: "Open Lead Map →",
      },
      {
        heading: "Exports",
        body: "Export CSV or Excel from list views when you need a dialer file, a client deliverable or an offline review.",
        bullets: [
          "Filter and save first: cleaner files, fewer junk rows",
          "Export only the safe emails if you plan to email the list",
          "Respect client agreements when sharing contractor contact files",
        ],
      },
      {
        heading: "Push to your CRM",
        body: "On Growth and above, CRM webhooks send each saved lead to Slack, GoHighLevel, Zapier, Make or HubSpot, so your team works from the tool it already uses.",
        href: "/setup/crm",
        hrefLabel: "Open CRM webhooks →",
      },
      {
        heading: "Desk rhythm with the map",
        body: "Search, filter to Hot, check the map for clusters in your territory, save the cluster, then export it or push it to your CRM.",
      },
    ],
  },
  {
    slug: "hot-leads-saved-leads-pipeline",
    type: "guide",
    category: "pipeline",
    title: "Hot leads, saved leads, and segments",
    summary:
      "Hot Leads, Saved Leads and Lead Segments explained: how the three lists differ, when to use each, and how notes and favorites keep your team in sync.",
    readingMinutes: 7,
    updatedAt: "2026-12-24",
    tags: ["saved", "hot", "segments", "lists", "notes"],
    sections: [
      {
        heading: "Three lists, three jobs",
        body: "Most \"where did my lead go?\" questions come from mixing these up. Each list has one job:",
        bullets: [
          "Hot Leads: a quality filter showing your top-scoring leads; your daily call list",
          "Saved Leads: everything you chose to keep for follow-up",
          "Lead Segments: saved lists you build around a trade, a city or a campaign idea",
        ],
      },
      {
        heading: "Hot Leads",
        body: "A filtered view of your highest-scoring leads. Use it as your morning call list. Opening a lead from Hot keeps previous and next inside the Hot list.",
        href: "/leads/hot",
        hrefLabel: "Open Hot Leads →",
      },
      {
        heading: "Saved Leads",
        body: "Anything you save from search or from a lead page lands here. If you only glance at a lead and leave, it is not saved. Saved leads are also what CRM webhooks send to your CRM.",
        href: "/leads/saved",
        hrefLabel: "Open Saved Leads →",
      },
      {
        heading: "Lead Segments",
        body: "Group leads into named lists, such as \"Dallas roofers, no website\" or \"HVAC, under 20 reviews\". Filter a segment and export it when you need a file for a client or a dialer.",
        href: "/segments",
        hrefLabel: "Open Lead Segments →",
      },
      {
        heading: "Favorites and notes",
        body: "On a saved lead, mark must-call accounts as favorites and write a note after every real touch: who you spoke to, what they said, and the next step. Your teammates see the same notes.",
      },
      {
        heading: "Where deal stages live",
        body: "Track deal stages (contacted, qualified, won, lost) in the CRM you already use. Push saved leads there with CRM webhooks, or export them to CSV or Excel and import them.",
        href: "/setup/crm",
        hrefLabel: "Open CRM webhooks →",
      },
      {
        heading: "Suggested weekly rhythm",
        body: "Monday: work the new Hot leads. Midweek: follow up the saved leads with notes that show a next step. Friday: clean up the saved list and push or export what is ready. Search again only when the list is truly thin.",
      },
    ],
  },
  {
    slug: "pipeline-playbook-closing-contractors",
    type: "blog",
    category: "pipeline",
    title: "Playbook: from saved lead to signed contractor",
    summary:
      "A practical sales rhythm for agencies closing contractor clients: research before you call, earn the next step, protect the meeting, and log every outcome.",
    readingMinutes: 7,
    updatedAt: "2026-12-24",
    tags: ["playbook", "sales", "notes", "workflow"],
    sections: [
      {
        heading: "Before the first touch: research",
        body: "Open the lead, look at the website and reviews, and write one specific hook in the notes: a slow mobile site, strong reviews but no ads, no booking button. Then call or email with that hook, never a generic \"we do marketing\" message.",
      },
      {
        heading: "After the first touch: earn the next step",
        body: "The goal of the first touch is a reply or a booked call, not a long pitch. Follow up from your own mailbox or phone. If they reply, answer the same day.",
      },
      {
        heading: "When there is interest: protect the meeting",
        body: "Once there is a clear next step (a call booked, a proposal requested, the decision-maker confirmed), put the date, time and offer in the notes. If the meeting falls through, try a new angle or log why it ended.",
      },
      {
        heading: "Log wins and losses",
        body: "Write the outcome in the notes, win or loss (\"budget\", \"in-house\", \"not a fit\"). That history stops teammates from pitching the same dead end next month.",
      },
      {
        heading: "Keep stages in your CRM",
        body: "Contractor Leads finds and scores the leads. Your CRM tracks the deal. Push saved leads to Slack, GoHighLevel, Zapier, Make or HubSpot with CRM webhooks, or export them to CSV or Excel.",
        href: "/setup/crm",
        hrefLabel: "CRM webhooks setup →",
      },
    ],
  },
  {
    slug: "email-smtp-inbox-sequences",
    type: "guide",
    category: "email",
    title: "Emails: finding, checking, and sending from your mailbox",
    summary:
      "How Contractor Leads finds and checks contractor emails, what each email status means, and how to send safely from your own mailbox or sending tool.",
    readingMinutes: 7,
    updatedAt: "2026-12-24",
    tags: ["email", "email status", "verifier", "deliverability", "export"],
    sections: [
      {
        heading: "What Contractor Leads does with email",
        body: "Contractor Leads finds business emails and owner names where they can be found, and checks each email before you use it. It does not send email for you. You export the list, or push it to your CRM, and send from your own mailbox or sending tool.",
      },
      {
        heading: "Email statuses",
        body: "Every email carries a status from the check:",
        bullets: [
          "Safe: the address passed the check; the best choice for cold email",
          "Catchall: the domain accepts any address, so the mailbox cannot be confirmed",
          "Role Acct: a shared inbox such as info@ or office@",
          "Invalid: do not send; it will bounce",
          "Unverified: not checked yet",
        ],
        tip: "Sending only to Safe emails keeps your bounce rate low and protects your sending domain.",
      },
      {
        heading: "Find emails for a list",
        body: "Bulk Email Finder looks up emails, owner names and phone numbers for a list of businesses you already have.",
        href: "/leads/bulk-finder",
        hrefLabel: "Open Bulk Email Finder →",
      },
      {
        heading: "Check emails you already have",
        body: "Email Verifier checks addresses from any source: mail server records, disposable domains and whether the mailbox exists.",
        href: "/email-verifier",
        hrefLabel: "Open Email Verifier →",
      },
      {
        heading: "Export and send from your own tools",
        body: "Export to CSV or Excel, or push saved leads to your CRM. Then send from the mailbox or sending tool you already use.",
        bullets: [
          "Start a new mailbox at 20 to 30 emails a day and grow slowly",
          "Keep the first email short and about one specific thing you noticed",
          "Include your postal address and a clear opt-out line (CAN-SPAM)",
        ],
      },
    ],
  },
  {
    slug: "gmail-app-password-setup",
    type: "guide",
    category: "email",
    title: "Gmail app password setup for SMTP",
    summary:
      "How to create a Gmail app password for your own sending tool, the exact SMTP settings, Google Workspace notes, daily limits and fixes for common errors.",
    readingMinutes: 6,
    updatedAt: "2026-12-24",
    tags: ["gmail", "app password", "smtp", "security", "google workspace"],
    sections: [
      {
        heading: "When you need an app password",
        body: "Many sending tools and CRMs connect to Gmail over SMTP. Google does not let third-party apps sign in with your normal password, so you create an app password: a separate 16-character code you can revoke at any time without changing your main password. Contractor Leads does not send email, so you enter this code in your own sending tool, not here.",
      },
      {
        heading: "Before you start",
        body: "Check these first, because each one hides the App passwords option:",
        bullets: [
          "2-Step Verification must be on for the Google account you will send from",
          "Accounts that use only security keys for 2-Step Verification, or are enrolled in Advanced Protection, cannot create app passwords",
          "Google Workspace accounts need the admin to allow it; if the option is missing, ask whoever manages your company's Google account",
          "Use the account you will actually send from",
        ],
      },
      {
        heading: "Create the app password in Google",
        body: "Do this on the Google account you will send from:",
        bullets: [
          "Open your Google Account, go to Security, then 2-Step Verification, and confirm it is on",
          "Go to the App passwords page (search for \"App passwords\" in your Google Account if you cannot find it)",
          "Enter a name you will recognize, such as the name of your sending tool, and create it",
          "Copy the 16-character password Google shows; it is only shown once",
          "Paste it into your sending tool as the SMTP password",
        ],
      },
      {
        heading: "Gmail SMTP settings",
        body: "Use these values in your sending tool:",
        bullets: [
          "SMTP server: smtp.gmail.com",
          "Port: 587 with STARTTLS (recommended), or 465 with SSL",
          "Username: your full Gmail or Google Workspace address",
          "Password: the 16-character app password, without spaces",
          "From address: the same address as the username, or an alias already set up in Gmail",
        ],
      },
      {
        heading: "Sending limits to respect",
        body: "Google limits how much each account can send per day: about 500 recipients a day for a regular Gmail account and about 2,000 a day for a Google Workspace account. Cold email should stay far below those limits: start with 20 to 30 emails a day on a new mailbox and increase slowly. Hitting a limit locks sending for up to 24 hours.",
      },
      {
        heading: "Common Gmail errors and fixes",
        body: "Most connection failures come from one of these:",
        bullets: [
          "\"Username and password not accepted\": you used your normal password, or the app password was copied with spaces; create a new one and paste it again",
          "App passwords option missing: 2-Step Verification is off, the account uses security keys only, or a Workspace admin has disabled it",
          "Worked before, fails now: changing your Google password revokes all app passwords, so create a new one",
          "Temporary lock after many failed attempts: wait an hour, then test once with a fresh app password",
          "\"Daily sending quota exceeded\": you hit Google's daily limit; wait 24 hours and lower your daily volume",
        ],
      },
      {
        heading: "Protect your sending reputation",
        body: "A brand-new mailbox that suddenly sends 100 or more cold emails gets filtered. Send only to emails marked Safe, keep the first email short and specific to the contractor's trade, and include your postal address and an opt-out line to stay within CAN-SPAM.",
      },
    ],
  },
  {
    slug: "plans-credits-billing",
    type: "guide",
    category: "billing",
    title: "Plans, credits, and billing (full breakdown)",
    summary:
      "Plans, credits and billing: what a credit buys, the Starter, Growth, Agency and Enterprise plans, what each unlocks, and how to fix error 402.",
    readingMinutes: 7,
    updatedAt: "2026-12-24",
    tags: ["credits", "plans", "upgrade", "billing"],
    sections: [
      {
        heading: "Credit costs",
        body: "Credits pay for leads. Lead Finder spends 1 credit per lead returned, and you can only generate as many leads as your balance allows. Viewing leads you already have is free.",
      },
      {
        heading: "Plans and monthly credits",
        body: "New accounts get 10 free leads. The plans are:",
        bullets: [
          "Starter: $19.99 a month, 750 credits",
          "Growth: $49 a month, 2,500 credits, adds API, MCP and CRM webhooks",
          "Agency: $99 a month, 6,000 credits, adds team seats, SSO and workspaces",
          "Enterprise: custom limits and pricing",
        ],
        href: "/billing",
        hrefLabel: "Open Billing →",
      },
      {
        heading: "What each plan unlocks",
        body: "Remember this when something looks broken but is really locked:",
        bullets: [
          "Lead Map: every plan",
          "API, MCP and CRM webhooks: Growth and above",
          "Team seats, SSO and workspaces: Agency and above",
        ],
      },
      {
        heading: "Team seats",
        body: "Starter and Growth: 1 seat (the owner). Agency: up to 5. Enterprise: up to 25. The owner counts as one seat.",
        href: "/team",
        hrefLabel: "Open Users & teams →",
      },
      {
        heading: "Out of credits (402)",
        body: "Upgrade on Billing or email hello@contractorleads.us. Retrying the same search will keep failing until the balance is restored.",
      },
    ],
  },
  {
    slug: "five-mistakes-that-waste-credits",
    type: "blog",
    category: "billing",
    title: "Five mistakes that waste credits",
    summary:
      "Common search habits that burn balance without producing callable leads, and how to fix each one.",
    readingMinutes: 5,
    updatedAt: "2026-12-24",
    tags: ["credits", "tips", "cost control"],
    sections: [
      {
        heading: "1. Huge result counts on the first try",
        body: "Learn the market with a smaller batch, then scale. Oversized pulls burn credits before you know the trade and area fit.",
      },
      {
        heading: "2. Misspelled cities and the wrong country",
        body: "Confirm the country and the spelling. Empty results cost time, and repeated retries cost focus.",
      },
      {
        heading: "3. Ignoring Hot, Warm and Nurture",
        body: "Calling every Nurture lead first is expensive in human time. Work Hot first, then Warm.",
      },
      {
        heading: "4. Searching again instead of saving",
        body: "Save the keepers. Running the same search again does not improve the data; it only spends credits.",
      },
      {
        heading: "5. Searching a trade you do not sell to",
        body: "Match the trade to your offer. A list of general contractors does not help if you only sell roofing SEO.",
        href: "/help/how-to-use-lead-finder",
        hrefLabel: "Read the Lead Finder guide →",
      },
    ],
  },
  {
    slug: "api-mcp-sso-crm-webhooks",
    type: "guide",
    category: "integrations",
    title: "API, MCP, SSO, and CRM webhooks",
    summary:
      "When to enable developer access, how keys and limits work, and how to push saved leads into Slack, GoHighLevel, Zapier, Make or HubSpot.",
    readingMinutes: 7,
    updatedAt: "2026-12-24",
    tags: ["api", "webhooks", "automation", "mcp", "sso"],
    sections: [
      {
        heading: "Who needs this",
        body: "Most sales teams never open the API. Use integrations when you automate search, connect AI agents through MCP, or send leads into an external CRM.",
      },
      {
        heading: "API, MCP and SSO",
        body: "On Growth and above, generate keys and connect REST, MCP or SSO from Setup, then API. Store keys like passwords and rotate them if one leaks.",
        href: "/setup/api",
        hrefLabel: "Open API setup →",
      },
      {
        heading: "CRM webhooks",
        body: "Send each saved lead to Slack, GoHighLevel, Zapier, Make or HubSpot from Setup, then CRM webhooks. Confirm the destination URL accepts POST requests, send a test ping, and keep the signing secret private.",
        href: "/setup/crm",
        hrefLabel: "Open CRM webhooks →",
      },
      {
        heading: "Recommended order",
        body: "Business profile, then CRM webhooks, then API. Get a clean saved-lead routine first so you are not piping noise into Slack.",
        href: "/setup",
        hrefLabel: "Open Setup hub →",
      },
      {
        heading: "Enrichment sources",
        body: "Social and directory enrichment runs on individual lead pages. Blank social fields are still normal when enrichment cannot confirm a profile.",
        href: "/leads",
        hrefLabel: "Open leads →",
      },
    ],
  },
  {
    slug: "referral-cash-commission",
    type: "guide",
    category: "referrals",
    title: "Referral program: earn cash, not credits",
    summary:
      "Share your link, understand pending vs paid commission, request withdrawals, and hit milestone bonuses.",
    readingMinutes: 7,
    updatedAt: "2026-07-23",
    tags: ["affiliate", "commission", "withdraw", "paypal"],
    sections: [
      {
        heading: "How attribution works",
        body: "Share your personal referral link from the Referrals page. When an agency signs up with that link, they are attributed to you. Signup alone does not pay cash, it only creates the referral relationship (pending).",
        href: "/referrals",
        hrefLabel: "Open Referrals →",
      },
      {
        heading: "When you earn money",
        body: "Commission pays in cash when the referred agency purchases a paid plan. Amount is a percentage of that plan’s monthly list price (percentage and prices are configurable by admin).",
      },
      {
        heading: "Balance and withdrawals",
        body: "Available balance shows on Referrals. Request PayPal or bank payout above the minimum. Admin marks requests paid or rejected. Rejected amounts return to your balance so you can request again after fixing details.",
      },
      {
        heading: "Milestones",
        body: "Hitting paid-referral milestones can unlock cash bonuses. Progress bars on Referrals show how close you are.",
        tip: "Promote the product to agencies who will actually buy, unpaid signups do not move commission balance.",
      },
    ],
  },
  {
    slug: "ask-expert-vs-support",
    type: "guide",
    category: "ai",
    title: "Ask Expert vs support vs Academy",
    summary:
      "Three help surfaces: Academy for how-to docs, support bot for quick product answers, Ask Expert for paid marketing strategy.",
    readingMinutes: 6,
    updatedAt: "2026-07-23",
    tags: ["ai", "scripts", "support", "academy"],
    sections: [
      {
        heading: "Academy (start here for how-to)",
        body: "Guides, FAQs, and blogs you are reading now. No need to wait on admin for routine product questions. Search by keyword (credits, SMTP, Hot leads, webhooks).",
        href: "/academy",
        hrefLabel: "Academy hub →",
      },
      {
        heading: "Support chat (floating assistant)",
        body: "Quick product navigation help: credits, search errors, setup, blank fields. Not for campaign strategy or long-form copy.",
      },
      {
        heading: "Ask Expert (uses credits)",
        body: "Senior growth / media-buying style answers for offers, ads, funnels, and outreach copy. Personalized with your business profile. Save strong answers under My Scripts.",
        href: "/ask-expert",
        hrefLabel: "Open Ask Expert →",
      },
      {
        heading: "My Scripts",
        body: "Library of saved Ask Expert outputs: ad scripts, email angles, funnel outlines. Reuse instead of regenerating (and re-spending credits).",
        href: "/scripts",
        hrefLabel: "Open My Scripts →",
      },
    ],
  },
  {
    slug: "ask-expert-playbook",
    type: "blog",
    category: "ai",
    title: "Ask Expert: prompts that save credits",
    summary:
      "How to brief Ask Expert so one request produces usable ads, emails, and offers, without burning credits on vague chats.",
    readingMinutes: 7,
    updatedAt: "2026-07-23",
    tags: ["prompts", "copy", "credits", "scripts"],
    sections: [
      {
        heading: "Fill Business profile first",
        body: "Company, services, ICP, and goal make answers specific. Empty profiles produce generic copy you will throw away, after paying credits.",
        href: "/settings",
        hrefLabel: "Open Business profile →",
      },
      {
        heading: "One job per message",
        body: "Ask for one deliverable: “Write a Day 1 cold email for roofing contractors in Dallas who have no booking form.” Multi-topic prompts get muddy answers.",
      },
      {
        heading: "Give constraints",
        body: "Length, tone, offer, CTA, and proof. Example: “80 words, direct, $997 website audit, CTA = book 15-min call.”",
      },
      {
        heading: "Save winners to My Scripts",
        body: "When a reply is good, save it. Iterate from the script later instead of starting from zero.",
        href: "/scripts",
        hrefLabel: "Open My Scripts →",
      },
      {
        heading: "Do not use Ask Expert for",
        body: "“How do I connect SMTP?”, “Why is map locked?”, “What do credits cost?”, those are Academy / support questions and should not spend strategy credits.",
      },
    ],
  },
  {
    slug: "ask-expert-vs-support",
    type: "guide",
    category: "ai",
    title: "How to get help: help center, email, and WhatsApp",
    summary:
      "Where to find answers fast: the help center for how-to questions, and email, WhatsApp or phone for account, billing and data questions.",
    readingMinutes: 3,
    updatedAt: "2026-12-24",
    tags: ["support", "help", "contact", "whatsapp"],
    sections: [
      {
        heading: "Help center (start here)",
        body: "Guides and FAQs for every part of the product: searching, scores, saved leads, exports, emails, plans and integrations. Most how-to questions are answered here.",
        href: "/help",
        hrefLabel: "Browse the help center →",
      },
      {
        heading: "Email support",
        body: "Email hello@contractorleads.us for account access, billing, plan changes, credit questions or a lead whose data looks wrong. Include the lead name or search you mean.",
      },
      {
        heading: "WhatsApp and phone",
        body: "Message us on WhatsApp or call at +1 (331) 284-3670. The chat buttons in the corner of every page open WhatsApp with a greeting already filled in.",
      },
      {
        heading: "What to send with a question",
        body: "The email you log in with, the page you were on, and what you expected to see. A screenshot helps. Never send passwords or API keys.",
      },
    ],
  },
  {
    slug: "ask-expert-playbook",
    type: "blog",
    category: "ai",
    title: "Writing a first message from a lead's data",
    summary:
      "How to turn what a lead page shows (rating, reviews, website, score) into a short, specific first email or call opener that contractors answer.",
    readingMinutes: 5,
    updatedAt: "2026-12-24",
    tags: ["copy", "cold email", "cold calling", "personalization"],
    sections: [
      {
        heading: "Fill your business profile first",
        body: "Know your offer, your ideal client and your goal before you write. A clear offer makes every message shorter.",
        href: "/settings",
        hrefLabel: "Open Business profile →",
      },
      {
        heading: "One observation per message",
        body: "Pick one thing from the lead page: no website, a low review count, a strong rating with no ads, a slow site. Build the first line around it. One clear point beats a list of five.",
      },
      {
        heading: "Give yourself constraints",
        body: "Under 80 words, one offer, one ask. Example ask: a 15-minute call this week, or permission to send a short audit.",
      },
      {
        heading: "Save what works",
        body: "When a message gets replies, save it in your own sending tool or CRM as a template, and note in the lead's notes which version you sent.",
      },
      {
        heading: "Send only to checked emails",
        body: "Use emails marked Safe, send from your own mailbox in small daily batches, and include your postal address and an opt-out line.",
        href: "/help/email-smtp-inbox-sequences",
        hrefLabel: "Read the email guide →",
      },
    ],
  },
  {
    slug: "workspace-settings-teams",
    type: "guide",
    category: "getting-started",
    title: "Workspace settings, security, and teams",
    summary:
      "Where profile, security, billing, and Agency-only team seats live, and how to invite people without breaking seat limits.",
    readingMinutes: 6,
    updatedAt: "2026-12-24",
    tags: ["settings", "teams", "security", "workspace"],
    sections: [
      {
        heading: "Workspace settings menu",
        body: "Use the Workspace settings control in the sidebar for Users & teams, Billing, Security, Integrations and All settings. This is the map when someone says \"I can't find it.\"",
      },
      {
        heading: "Business profile",
        body: "Settings holds your company profile: services, ideal client and goals. Keep it current so the team agrees on which leads to keep.",
        href: "/settings",
        hrefLabel: "Open Business profile →",
      },
      {
        heading: "Security",
        body: "Use Security settings for your password and account protection. Never share passwords or API keys in chat or email threads.",
        href: "/settings/security",
        hrefLabel: "Open Security →",
      },
      {
        heading: "Users & teams",
        body: "Team seats unlock on Agency and above (Agency up to 5, Enterprise up to 25; the owner counts as 1). Invite members from Users & teams when your plan includes seats.",
        href: "/team",
        hrefLabel: "Open Users & teams →",
      },
      {
        heading: "Light and dark mode",
        body: "Use the moon and sun toggle in the top bar. The choice is saved for your account.",
      },
    ],
  },
  {
    slug: "daily-agency-workflow",
    type: "blog",
    category: "getting-started",
    title: "Daily agency workflow (end-to-end)",
    summary:
      "A full-day playbook: morning Hot list, a midday calling and email block, afternoon list clean-up, and when to search again.",
    readingMinutes: 6,
    updatedAt: "2026-12-24",
    tags: ["workflow", "playbook", "agency", "routine"],
    sections: [
      {
        heading: "Morning (30 to 45 minutes): build the call list",
        body: "Open Hot Leads. If it is thin, run one focused Lead Finder search with a small batch. Save the keepers. Check the map if you sell by territory.",
        bullets: [
          "Hot list first",
          "Save a lead before you contact it, so the notes stay with it",
          "Write one hook per lead before calling",
        ],
      },
      {
        heading: "Midday: calls and emails",
        body: "Call from your own phone and email from your own mailbox, using emails marked Safe. Add a note after every touch. Answer replies the same day.",
      },
      {
        heading: "Afternoon: list clean-up",
        body: "Update notes, favorite the accounts that showed interest, and push or export the leads that are ready for your CRM.",
      },
      {
        heading: "End of day: credits check",
        body: "Glance at your remaining credits on Home or Billing, and plan tomorrow's search size so you do not hit a 402 mid-week.",
        href: "/home",
        hrefLabel: "Open Home →",
      },
    ],
  },
  {
    slug: "troubleshooting-common-errors",
    type: "guide",
    category: "getting-started",
    title: "Troubleshooting: common errors and fixes",
    summary:
      "Fix common Contractor Leads errors: no leads found, credits 402, a locked API or CRM webhook, blank owner fields, failed exports and login problems.",
    readingMinutes: 6,
    updatedAt: "2026-12-24",
    tags: ["errors", "troubleshooting", "402"],
    sections: [
      {
        heading: "No leads found",
        body: "Widen the area, check the spelling, try Entire country, switch the trade, or confirm the country. Do not rapid-fire the same empty search.",
        href: "/leads/search",
        hrefLabel: "Open Lead Finder →",
      },
      {
        heading: "Credits or 402 error",
        body: "Your balance is empty or too low for the action. Upgrade on Billing or email hello@contractorleads.us. Retrying will not add credits.",
        href: "/billing",
        hrefLabel: "Open Billing →",
      },
      {
        heading: "Google Places or search platform errors",
        body: "If the error mentions Google Places, it is a platform issue, not your account. Email hello@contractorleads.us and we will fix it.",
      },
      {
        heading: "API, CRM webhooks or teams locked",
        body: "These depend on your plan. API, MCP and CRM webhooks: Growth and above. Team seats, SSO and workspaces: Agency and above. The Lead Map is on every plan.",
        href: "/billing",
        hrefLabel: "Compare on Billing →",
      },
      {
        heading: "Webhook test fails",
        body: "Check that the destination URL is complete and accepts POST requests, that delivery is enabled, then send the test ping again.",
        href: "/setup/crm",
        hrefLabel: "Open CRM webhooks →",
      },
      {
        heading: "Blank owner or social fields",
        body: "Not a bug. Enrichment could not confirm a value. Use the phone, website and rating that are present.",
      },
      {
        heading: "Login or suspended account",
        body: "Check your email and password, or reset the password. For a suspended account, email hello@contractorleads.us.",
      },
    ],
  },
];

export const ACADEMY_FAQS: AcademyFaq[] = [
  {
    id: "what-is-cl",
    category: "getting-started",
    question: "What is Contractor Leads used for?",
    answer:
      "It helps agencies find, score and save home-service contractor prospects, with owner names and checked emails where they can be found, then export them or push them to a CRM. It is not a homeowner hiring marketplace.",
    relatedSlugs: ["welcome-to-contractor-leads"],
  },
  {
    id: "first-steps",
    category: "getting-started",
    question: "I just signed up. What should I do first?",
    answer:
      "Fill your Business profile, run one small Lead Finder search, and save the Hot keepers. The welcome guide and the Setup walkthrough have the full checklist.",
    relatedSlugs: [
      "welcome-to-contractor-leads",
      "setup-hub-complete-walkthrough",
      "daily-agency-workflow",
    ],
  },
  {
    id: "where-is-feature",
    category: "getting-started",
    question: "Where do I find Setup, Map, Segments, or Billing?",
    answer:
      "In the sidebar: Lead Finder, Hot, Saved, All Leads and Map under leads; Lead Segments for saved lists; Setup hub for API and CRM webhooks; Workspace settings for Billing, teams and security.",
    relatedSlugs: ["welcome-to-contractor-leads", "workspace-settings-teams"],
  },
  {
    id: "no-leads",
    category: "leads",
    question: "Why did my search return no leads?",
    answer:
      "Widen the area (try Entire country), check the city spelling, switch the trade, or confirm the country. Empty social fields on a lead are normal and do not mean the search failed.",
    relatedSlugs: ["how-to-use-lead-finder", "troubleshooting-common-errors"],
  },
  {
    id: "credit-cost",
    category: "billing",
    question: "How many credits does a search cost?",
    answer:
      "1 credit per lead returned. Lead Finder can only generate as many leads as your balance allows. Viewing leads you already have is free.",
    relatedSlugs: ["plans-credits-billing", "five-mistakes-that-waste-credits"],
  },
  {
    id: "out-of-credits",
    category: "billing",
    question: "I got a credits or 402 error. What now?",
    answer:
      "Upgrade on Billing or email hello@contractorleads.us. Retrying the same search will keep failing until the balance is restored.",
    relatedSlugs: [
      "plans-credits-billing",
      "five-mistakes-that-waste-credits",
      "troubleshooting-common-errors",
    ],
  },
  {
    id: "plan-features",
    category: "billing",
    question: "Which plan has the Map, API, and teams?",
    answer:
      "The Lead Map is on every plan. API, MCP and CRM webhooks unlock on Growth and above. Team seats, SSO and workspaces unlock on Agency and above.",
    relatedSlugs: ["plans-credits-billing"],
  },
  {
    id: "hot-vs-saved",
    category: "pipeline",
    question: "What is the difference between Hot Leads and Saved Leads?",
    answer:
      "Hot Leads is a quality filter for your top scores, your daily call list. Saved Leads is everything you chose to keep. Lead Segments are named lists you build from your leads.",
    relatedSlugs: ["hot-leads-saved-leads-pipeline"],
  },
  {
    id: "pipeline-stages",
    category: "pipeline",
    question: "Where do I track deal stages?",
    answer:
      "In the CRM you already use. Push saved leads there with CRM webhooks, or export them to CSV or Excel. Inside Contractor Leads, use notes and favorites to record each touch.",
    relatedSlugs: [
      "hot-leads-saved-leads-pipeline",
      "pipeline-playbook-closing-contractors",
    ],
  },
  {
    id: "email-setup",
    category: "email",
    question: "Can I send email from Contractor Leads?",
    answer:
      "No. Contractor Leads finds and checks emails. Export the list or push it to your CRM, then send from your own mailbox or sending tool.",
    relatedSlugs: ["email-smtp-inbox-sequences", "gmail-app-password-setup"],
  },
  {
    id: "email-status",
    category: "email",
    question: "What does each email status mean?",
    answer:
      "Safe passed the check. Catchall means the domain accepts any address, so the mailbox cannot be confirmed. Role Acct is a shared inbox such as info@. Invalid will bounce. Unverified has not been checked yet.",
    relatedSlugs: ["email-smtp-inbox-sequences"],
  },
  {
    id: "gmail-steps",
    category: "email",
    question: "My sending tool rejects my Gmail password. What do I use?",
    answer:
      "A Google app password, created after turning on 2-Step Verification, not your normal Gmail password. Paste the 16-character code into your sending tool's SMTP settings.",
    relatedSlugs: ["gmail-app-password-setup"],
  },
  {
    id: "fabricated-data",
    category: "leads",
    question: "Why are owner or social fields blank?",
    answer:
      "The product never makes up data. Blank means enrichment could not confirm a value. Use the phone, website or maps link that is present.",
    relatedSlugs: [
      "welcome-to-contractor-leads",
      "reading-lead-scores-and-enrichment",
    ],
  },
  {
    id: "score-meaning",
    category: "leads",
    question: "What do Hot, Warm, and Nurture mean?",
    answer:
      "They are opportunity tiers. Hot: call or email today. Warm: solid follow-up this week. Nurture: lower urgency. Scores help you prioritize; they do not guarantee a sale.",
    relatedSlugs: ["reading-lead-scores-and-enrichment", "how-to-use-lead-finder"],
  },
  {
    id: "exports",
    category: "leads",
    question: "Can I export leads to CSV or Excel?",
    answer:
      "Yes, from list views. Filter and save first for cleaner files, and export only Safe emails if you plan to email the list.",
    relatedSlugs: ["lead-map-and-exports"],
  },
  {
    id: "referral-pay",
    category: "referrals",
    question: "Do referrals pay credits or money?",
    answer:
      "Cash commission when a referred agency buys a paid plan, not signup credits. Signup only attributes the referral (pending). Withdraw from the Referrals page once you have a balance.",
    relatedSlugs: ["referral-cash-commission"],
  },
  {
    id: "referral-withdraw",
    category: "referrals",
    question: "How do withdrawals work?",
    answer:
      "Request a PayPal or bank payout above the minimum on Referrals. Each request is marked paid or rejected; rejected amounts return to your balance.",
    relatedSlugs: ["referral-cash-commission"],
  },
  {
    id: "api-access",
    category: "integrations",
    question: "Where do I get an API key?",
    answer:
      "Setup, then API, on Growth and above. Generate a key there and respect the monthly limit shown on the page. Treat keys like passwords.",
    relatedSlugs: ["api-mcp-sso-crm-webhooks"],
  },
  {
    id: "webhooks",
    category: "integrations",
    question: "How do CRM and Slack webhooks work?",
    answer:
      "From Setup, then CRM webhooks, each saved lead is sent to Slack, GoHighLevel, Zapier, Make or HubSpot. Send a test ping after saving to confirm it arrives.",
    relatedSlugs: ["api-mcp-sso-crm-webhooks"],
  },
  {
    id: "teams",
    category: "getting-started",
    question: "Can I invite my team?",
    answer:
      "Users & teams unlocks on Agency and above (Agency up to 5 seats, Enterprise up to 25; the owner counts as 1). Use Workspace settings, then Users & teams.",
    relatedSlugs: ["workspace-settings-teams", "plans-credits-billing"],
  },
  {
    id: "contact-support",
    category: "ai",
    question: "How do I contact support?",
    answer:
      "Email hello@contractorleads.us, or message or call +1 (331) 284-3670 on WhatsApp or by phone. The chat button in the corner of each page opens WhatsApp with a greeting filled in.",
    relatedSlugs: ["ask-expert-vs-support"],
  },
  {
    id: "dark-mode",
    category: "getting-started",
    question: "How do I switch light or dark mode?",
    answer:
      "Use the moon and sun toggle in the top bar. The choice is saved for your account.",
    relatedSlugs: ["workspace-settings-teams"],
  },
  {
    id: "google-places-error",
    category: "leads",
    question: "Search errors mention Google Places. What can I do?",
    answer:
      "That is a platform issue, not your account. Email hello@contractorleads.us and we will fix it.",
    relatedSlugs: ["troubleshooting-common-errors"],
  },
];

/**
 * Short product how-to articles that are useful to customers but too thin to rank on their
 * own. They stay reachable (noindex, follow) and are left out of the help sitemap, so search
 * engines spend their crawling on pages that can rank. Remove a slug once its article is
 * expanded into a full guide.
 */
export const NOINDEX_HELP_SLUGS = new Set([
  "five-mistakes-that-waste-credits",
  "api-mcp-sso-crm-webhooks",
  "referral-cash-commission",
  "ask-expert-vs-support",
  "ask-expert-playbook",
  "workspace-settings-teams",
  "daily-agency-workflow",
]);

export function getAcademyArticle(slug: string) {
  return ACADEMY_ARTICLES.find((a) => a.slug === slug) ?? null;
}

export function getArticlesByCategory(category: AcademyCategoryId) {
  return ACADEMY_ARTICLES.filter((a) => a.category === category);
}

export function getFaqsByCategory(category?: AcademyCategoryId) {
  if (!category) return ACADEMY_FAQS;
  return ACADEMY_FAQS.filter((f) => f.category === category);
}

export function categoryLabel(id: AcademyCategoryId) {
  return ACADEMY_CATEGORIES.find((c) => c.id === id)?.label ?? id;
}

export function searchAcademy(query: string) {
  const q = query.trim().toLowerCase();
  if (!q) {
    return {
      articles: ACADEMY_ARTICLES,
      faqs: ACADEMY_FAQS,
    };
  }
  const articles = ACADEMY_ARTICLES.filter((a) => {
    const hay = [
      a.title,
      a.summary,
      a.tags.join(" "),
      ...a.sections.map((s) => `${s.heading} ${s.body}`),
    ]
      .join(" ")
      .toLowerCase();
    return hay.includes(q);
  });
  const faqs = ACADEMY_FAQS.filter((f) =>
    `${f.question} ${f.answer}`.toLowerCase().includes(q),
  );
  return { articles, faqs };
}
