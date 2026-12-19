import type { Metadata } from "next";
import Link from "next/link";
import type { IconType } from "react-icons";
import {
  HiOutlineArrowRight,
  HiOutlineBolt,
  HiOutlineChartBarSquare,
  HiOutlineCheck,
  HiOutlineEnvelope,
  HiOutlineFunnel,
  HiOutlineGlobeAmericas,
  HiOutlineMagnifyingGlass,
  HiOutlineMap,
  HiOutlineRectangleStack,
  HiOutlineShieldCheck,
  HiOutlineSparkles,
  HiOutlineUserCircle,
  HiOutlineXMark,
} from "react-icons/hi2";
import {
  MarketingSiteShell,
  MarketingSubpageHero,
} from "@/components/marketing/marketing-site-shell";
import {
  SubpageCard,
  SubpageCtaBand,
  SubpageSection,
  type SectionTone,
} from "@/components/marketing/marketing-subpage";
import { Reveal } from "@/components/marketing/marketing-ui";
import {
  JsonLd,
  breadcrumbJsonLd,
  faqPageJsonLd,
  softwareApplicationJsonLd,
  SPEAKABLE_CLASS,
  speakablePageJsonLd,
} from "@/components/seo/json-ld";
import { INDUSTRIES, TIER_ONE_COUNTRIES } from "@/lib/constants";
import { TRADE_PAGES, buildMetadata } from "@/lib/seo";
import { EMAIL_LIST_TRADES } from "@/lib/email-list-pages";

export const metadata: Metadata = buildMetadata({
  title: "Contractor Leads Features: Lead Finder, Owner Data, Export",
  description:
    "Find contractor leads by trade and city with a B2B lead finder: owner names, checked emails, lead tiers and CSV or Excel export in one tool. 10 free leads.",
  path: "/features",
  keywords: [
    "contractor lead generation software",
    "AI contractor lead scoring",
    "contractor prospecting software for agencies",
    "google maps scraper",
    "apollo alternative",
    "home service lead finder",
    "contractor email finder",
  ],
});

const COUNTRY_FLAGS: Record<string, string> = {
  US: "🇺🇸",
  CA: "🇨🇦",
  GB: "🇬🇧",
  AU: "🇦🇺",
  NZ: "🇳🇿",
};

type Feature = {
  title: string;
  body: string;
  icon: IconType;
};

/** Alternating bands so the page breathes like the homepage instead of one flat grid. */
const GROUP_TONES: SectionTone[] = ["tint", "light", "dark", "light"];

const FEATURE_GROUPS: Array<{
  eyebrow: string;
  heading: string;
  intro: string;
  features: Feature[];
}> = [
  {
    eyebrow: "Step 1: Find",
    heading: "Build the list from live data, not a stale spreadsheet",
    intro:
      "Every search hits live business data at the moment you run it, so the contractor you call today still exists, still trades, and still answers the phone.",
    features: [
      {
        title: "Lead Finder",
        body: "Search live Google Places data by trade, city, region, radius, or postcode. Looking for Maps data? Check our dedicated Google Maps scraper alternative and Apollo.io comparison.",
        icon: HiOutlineMagnifyingGlass,
      },
      {
        title: "Multi-country coverage",
        body: "Prospect across the United States, Canada, the United Kingdom, Australia, and New Zealand, with local address, region, and postcode formats handled for you.",
        icon: HiOutlineGlobeAmericas,
      },
      {
        title: "Lead Map",
        body: "See contractor density by metro before you spend a credit or a pound of ad budget, so you pick territories that can actually support a retainer.",
        icon: HiOutlineMap,
      },
    ],
  },
  {
    eyebrow: "Step 2: Qualify",
    heading: "Know who is worth a pitch before you open your mouth",
    intro:
      "Each lead is sorted and checked before you see it, so you spend time on businesses you can reach instead of cleaning a list by hand.",
    features: [
      {
        title: "Hot, Warm and Nurture tiers",
        body: "Every lead is sorted Hot, Warm, or Nurture, so you can open the Hot list first and work down from there.",
        icon: HiOutlineSparkles,
      },
      {
        title: "Owner enrichment",
        body: "Decision-maker names pulled from the business site and cross-checked, never guessed from a first.last@ pattern that bounces.",
        icon: HiOutlineUserCircle,
      },
      {
        title: "Email ownership check",
        body: "An email on another company's domain is dropped at search time. Owner details that do not match the business are held back instead of shown.",
        icon: HiOutlineEnvelope,
      },
      {
        title: "Social presence filter",
        body: "Require a verified LinkedIn profile, active social accounts, and an identified owner before a lead is allowed into your results.",
        icon: HiOutlineFunnel,
      },
      {
        title: "Verified sources",
        body: "Google, Yelp, and live website data only. When a field cannot be verified we leave it blank: a gap beats an invented phone number.",
        icon: HiOutlineShieldCheck,
      },
      {
        title: "Business and owner kept apart",
        body: "Each lead page lists business details and owner details in separate panels, with the company LinkedIn page next to the business email.",
        icon: HiOutlineChartBarSquare,
      },
    ],
  },
  {
    eyebrow: "Step 3: Check",
    heading: "Check contacts before they reach your sending tool",
    intro:
      "A bad address costs more than a missing one. These tools catch weak contacts before you export.",
    features: [
      {
        title: "Email Verifier",
        body: "Check one address or a whole list for syntax, disposable domains, MX records, and mailbox acceptance. Free for all users.",
        icon: HiOutlineShieldCheck,
      },
      {
        title: "Bulk Email Finder",
        body: "Look up emails, owner names, phone numbers, and LinkedIn profiles for a batch of businesses in one run.",
        icon: HiOutlineEnvelope,
      },
      {
        title: "CSV and Excel export",
        body: "Export any list on every plan, including the 10 free leads. Owner details that failed the match check are left out of the file.",
        icon: HiOutlineBolt,
      },
    ],
  },
  {
    eyebrow: "Step 4: Manage",
    heading: "Keep your lists in one place and feed the tools you already pay for",
    intro:
      "Contractor Leads does not ask you to abandon your CRM or your reporting stack. It fills them.",
    features: [
      {
        title: "Saved leads and segments",
        body: "Save the leads worth keeping and group them into segments by trade, city, or client, so each list is ready to export.",
        icon: HiOutlineRectangleStack,
      },
      {
        title: "Integrations",
        body: "Push new leads to GoHighLevel, Zapier, Make, HubSpot, Slack, or any custom webhook, and export to CSV when someone wants a spreadsheet.",
        icon: HiOutlineArrowRight,
      },
      {
        title: "Team seats",
        body: "Add teammates on the Agency plan so the whole team searches and saves from one account and one credit balance.",
        icon: HiOutlineUserCircle,
      },
    ],
  },
];

const WORKFLOW = [
  {
    step: "01",
    title: "Pick a market",
    body: "Choose a trade, a country, and a city or radius. Layer on filters for rating, review count, website quality, or social presence.",
  },
  {
    step: "02",
    title: "Let scoring sort them",
    body: "Leads come back scored Hot, Warm, or Nurture with the specific weaknesses that make each one a fit for what you sell.",
  },
  {
    step: "03",
    title: "Check the contacts",
    body: "Run the list through the free Email Verifier, and use the Bulk Email Finder to fill in emails for businesses you already have.",
  },
  {
    step: "04",
    title: "Export and send",
    body: "Save leads into segments, export to CSV or Excel, or push them to your CRM by webhook, then send from the email tool you already use.",
  },
];

const COMPARISON: Array<{ point: string; us: string; them: string }> = [
  {
    point: "Where the data comes from",
    us: "Live Google Places, Yelp, and the contractor's own website, fetched when you search",
    them: "A brokered list scraped months ago and resold to every agency in your niche",
  },
  {
    point: "Contact accuracy",
    us: "Owner names verified against the business site; unverified fields left blank",
    them: "Pattern-guessed emails that bounce and burn your sending domain",
  },
  {
    point: "Prioritisation",
    us: "Hot, Warm, and Nurture tiers on every lead",
    them: "An alphabetical spreadsheet with no signal about who needs you",
  },
  {
    point: "Mismatched data",
    us: "Emails on another company's domain are dropped; owner details that do not match are held back",
    them: "Contacts for the wrong business mixed into the list with no warning",
  },
  {
    point: "Coverage",
    us: "United States, Canada, United Kingdom, Australia, and New Zealand",
    them: "Usually a single country, often a single state",
  },
];

const FEATURE_FAQ = [
  {
    q: "Which countries does Contractor Leads cover?",
    a: "Contractor Leads supports five Tier-1 markets: the United States, Canada, the United Kingdom, Australia, and New Zealand. Each market uses its own address, region, and postal formats: states and ZIP codes in the US, provinces and postal codes in Canada, counties and postcodes in the UK, states and postcodes in Australia, and regions and postcodes in New Zealand. Distances are shown in miles or kilometres to match the market you are searching.",
  },
  {
    q: "Is this for marketing agencies or for contractors?",
    a: "It is built for marketing agencies, media buyers, and B2B sales teams that sell services to home-service contractors. It is not a directory for homeowners looking to hire a plumber or a roofer.",
  },
  {
    q: "How is this different from buying a contractor lead list?",
    a: "Purchased lists are static snapshots resold repeatedly, so contact data decays and every agency pitches the same businesses. Contractor Leads queries live business data at search time, verifies owner details against the company website, and scores each lead on the marketing gaps you can actually fix.",
  },
  {
    q: "Which trades can I prospect?",
    a: `You can search ${INDUSTRIES.length} home-service verticals including ${INDUSTRIES.slice(0, 6).join(", ")}, and more. Each trade has its own landing page explaining how that market buys marketing services.`,
  },
  {
    q: "Do I need my own OpenAI API key?",
    a: "No. Search, owner lookup, and lead sorting all run on our backend. There is nothing extra to configure or pay for separately.",
  },
  {
    q: "Can I push leads into my existing CRM?",
    a: "Yes. Contractor Leads delivers new leads and status changes to GoHighLevel, Zapier, Make, HubSpot, Slack, or any custom webhook endpoint, and you can export to CSV at any time.",
  },
  {
    q: "Does Contractor Leads send emails or texts for me?",
    a: "No. Contractor Leads is a lead-finding tool. It finds contractors and their contact details, and you export the list to CSV or Excel or push it to your CRM, then send from the email tool you already use.",
  },
];

export default function FeaturesPage() {
  return (
    <MarketingSiteShell>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Features", path: "/features" },
          ]),
          softwareApplicationJsonLd(),
          faqPageJsonLd(FEATURE_FAQ),
          speakablePageJsonLd({ name: "Contractor Leads features", path: "/features" }),
        ]}
      />
      <MarketingSubpageHero
        eyebrow="Features"
        title="Contractor Leads features: find, check and export contractor leads"
        description="Live business search, owner contacts, email checks, and export in one workspace, for agencies selling into home-service trades across five Tier-1 markets."
      >
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/register"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-pink-600 via-fuchsia-600 to-violet-600 px-5 py-2.5 text-[14px] font-semibold text-white transition hover:opacity-95"
          >
            Start free trial
            <HiOutlineArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/pricing"
            className="inline-flex rounded-full border border-violet-200 bg-white px-5 py-2.5 text-[14px] font-semibold text-slate-700 transition hover:border-fuchsia-300"
          >
            View plans
          </Link>
        </div>
        <ul className="mt-7 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[12.5px] font-medium text-white/70">
          <li className="inline-flex items-center gap-1.5">
            <HiOutlineCheck className="h-4 w-4 text-fuchsia-300" />
            10 free leads on Starter
          </li>
          <li className="inline-flex items-center gap-1.5">
            <HiOutlineCheck className="h-4 w-4 text-fuchsia-300" />
            No credit card required
          </li>
          <li className="inline-flex items-center gap-1.5">
            <HiOutlineCheck className="h-4 w-4 text-fuchsia-300" />
            {INDUSTRIES.length} trades, 5 countries
          </li>
        </ul>
      </MarketingSubpageHero>

      {/* Short answer (answer-first for search and AI assistants) */}
      <section className="mx-auto max-w-3xl px-5 pt-14 sm:px-8">
        <div className="rounded-2xl border border-fuchsia-200 bg-gradient-to-br from-fuchsia-50 to-violet-50 p-6">
          <h2 className="font-[family-name:var(--font-display)] text-[20px] font-bold text-slate-900 sm:text-[22px]">
            What does Contractor Leads do?
          </h2>
          <p className={`${SPEAKABLE_CLASS} mt-3 text-[15.5px] leading-relaxed text-slate-700`}>
            Contractor Leads finds home-service contractors for agencies and sales teams to pitch. It searches live
            Google data for 18 trades in the US, Canada, the UK, Australia and New Zealand, adds owner names and
            checked emails, sorts each business Hot, Warm or Nurture, and exports the list to CSV or Excel. The first 10 leads
            are free.
          </p>
        </div>
      </section>

      <SubpageSection
        id="coverage"
        tone="light"
        align="center"
        eyebrow="Coverage"
        title="Not a US-only tool"
        description="Contractor Leads searches live business data across five English-speaking Tier-1 markets. Pick your country and the whole app adapts: region labels, postal formats, distance units, and phone formatting all follow the market you sell into."
      >
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {TIER_ONE_COUNTRIES.map((country, i) => (
            <li key={country.code}>
              <Reveal delay={0.05 * i}>
                <div className="h-full rounded-2xl border border-violet-100 bg-[#faf8fc] p-4 text-center">
                  <span className="text-2xl" aria-hidden>
                    {COUNTRY_FLAGS[country.code]}
                  </span>
                  <p className="mt-2 text-[14px] font-semibold text-slate-900">
                    {country.name}
                  </p>
                  <p className="mt-1 text-[12px] leading-relaxed text-slate-500">
                    {country.regionLabel} · {country.postalLabel} ·{" "}
                    {country.distanceUnit}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </SubpageSection>

      {FEATURE_GROUPS.map((group, gi) => {
        const tone = GROUP_TONES[gi % GROUP_TONES.length];
        return (
          <SubpageSection
            key={group.eyebrow}
            id={`group-${gi}`}
            tone={tone}
            eyebrow={group.eyebrow}
            title={group.heading}
            description={group.intro}
            decor={gi === 1}
          >
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {group.features.map((f, fi) => {
                const Icon = f.icon;
                return (
                  <Reveal key={f.title} delay={0.05 * fi}>
                    <SubpageCard
                      tone={tone}
                      icon={<Icon className="h-5 w-5" />}
                      title={f.title}
                      body={f.body}
                    />
                  </Reveal>
                );
              })}
            </div>
          </SubpageSection>
        );
      })}

      <SubpageSection
        id="workflow"
        tone="tint"
        align="center"
        eyebrow="How it works"
        title="From empty screen to first booked call"
        description="Four steps, one workspace. Most agencies run their first scored batch within ten minutes of signing up."
      >
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {WORKFLOW.map((s, i) => (
            <li key={s.step}>
              <Reveal delay={0.06 * i}>
                <div className="h-full rounded-2xl border border-violet-100 bg-white p-5">
                  <span className="font-[family-name:var(--font-display)] text-[26px] font-bold leading-none text-fuchsia-200">
                    {s.step}
                  </span>
                  <h3 className="mt-3 font-[family-name:var(--font-display)] text-[16px] font-semibold text-slate-900">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-slate-600">
                    {s.body}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </SubpageSection>

      <SubpageSection
        id="compare"
        tone="light"
        align="center"
        eyebrow="Comparison"
        title="Contractor Leads vs a purchased lead list"
        description="Bought lists are cheap because they are already spent. Here is what changes when the data is fetched live and scored for fit."
      >
        <Reveal className="mx-auto max-w-5xl">
          <div className="overflow-hidden rounded-2xl border border-violet-100 bg-white shadow-sm">
            <table className="w-full border-collapse text-left">
              <caption className="sr-only">
                Feature comparison between Contractor Leads and purchased contractor lead
                lists
              </caption>
              <thead>
                <tr className="border-b border-violet-100 bg-[#faf8fc]">
                  <th
                    scope="col"
                    className="px-4 py-3 text-[12px] font-semibold uppercase tracking-[0.12em] text-slate-500"
                  >
                    What matters
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-3 text-[12px] font-semibold uppercase tracking-[0.12em] text-fuchsia-700"
                  >
                    Contractor Leads
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-3 text-[12px] font-semibold uppercase tracking-[0.12em] text-slate-400"
                  >
                    Purchased list
                  </th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON.map((row) => (
                  <tr
                    key={row.point}
                    className="border-b border-violet-50 align-top last:border-0"
                  >
                    <th
                      scope="row"
                      className="px-4 py-4 text-[13.5px] font-semibold text-slate-900"
                    >
                      {row.point}
                    </th>
                    <td className="px-4 py-4 text-[13.5px] leading-relaxed text-slate-700">
                      <span className="flex gap-2">
                        <HiOutlineCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                        {row.us}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-[13.5px] leading-relaxed text-slate-500">
                      <span className="flex gap-2">
                        <HiOutlineXMark className="mt-0.5 h-4 w-4 shrink-0 text-slate-300" />
                        {row.them}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-4 text-[13px]">
            <Link
              href="/contractor-lead-generation-software"
              className="inline-flex items-center gap-1.5 font-semibold text-fuchsia-700 hover:underline"
            >
              Evaluating contractor lead generation software? Read the buyer&apos;s guide →
            </Link>
            <span className="text-slate-300">·</span>
            <Link
              href="/google-maps-scraper"
              className="inline-flex items-center gap-1.5 font-semibold text-fuchsia-700 hover:underline"
            >
              Looking for Maps data? Google Maps Scraper alternative →
            </Link>
            <span className="text-slate-300">·</span>
            <Link
              href="/apollo-alternative"
              className="inline-flex items-center gap-1.5 font-semibold text-fuchsia-700 hover:underline"
            >
              Comparing with Apollo.io? See Contractor Leads vs Apollo →
            </Link>
          </div>
        </Reveal>
      </SubpageSection>

      <SubpageSection
        id="trades"
        tone="soft"
        align="center"
        eyebrow="Industries"
        title={`Every feature works across ${INDUSTRIES.length} home-service trades`}
        description="Open a trade to see how that market buys marketing and what a lead list for it looks like."
      >
        <Reveal>
          <ul className="flex flex-wrap justify-center gap-2">
            {TRADE_PAGES.map((t) => (
              <li key={t.slug}>
                <Link
                  href={`/industries/${t.slug}`}
                  className="inline-flex rounded-full border border-violet-100 bg-white px-3.5 py-1.5 text-[13px] font-semibold text-slate-700 transition hover:border-fuchsia-300 hover:text-fuchsia-700"
                >
                  {t.name}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-[13.5px] font-semibold text-slate-700">Email lists by trade</p>
          <ul className="mt-3 flex flex-wrap justify-center gap-2">
            {EMAIL_LIST_TRADES.map((t) => (
              <li key={t.slug}>
                <Link
                  href={`/email-lists/${t.slug}`}
                  className="inline-flex rounded-full border border-violet-100 bg-white px-3.5 py-1.5 text-[13px] font-semibold text-slate-700 transition hover:border-fuchsia-300 hover:text-fuchsia-700"
                >
                  {t.name} email list
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      </SubpageSection>

      <SubpageSection
        id="faq"
        tone="light"
        eyebrow="FAQs"
        title="Questions agencies ask before signing up"
      >
        <div className="mx-auto max-w-3xl space-y-3">
          {FEATURE_FAQ.map((item, i) => (
            <Reveal key={item.q} delay={0.04 * i}>
              <details className="rounded-2xl border border-violet-100 bg-white p-5 shadow-sm open:border-fuchsia-200">
                <summary className="cursor-pointer list-none font-[family-name:var(--font-display)] text-[16px] font-semibold text-slate-900 marker:hidden">
                  {item.q}
                </summary>
                <p className="mt-3 text-[14px] leading-relaxed text-slate-600">
                  {item.a}
                </p>
              </details>
            </Reveal>
          ))}
        </div>
      </SubpageSection>

      <SubpageCtaBand
        title="Run your first scored batch today"
        description="Start on Starter with 10 free leads, pick a trade and a market, and see what your next ten pitches should be."
        primaryLabel="Get started free"
        secondaryHref="/blog"
        secondaryLabel="Read the playbooks"
        note="No credit card required · Cancel anytime"
      />
    </MarketingSiteShell>
  );
}
