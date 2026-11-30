import type { Metadata } from "next";
import Link from "next/link";
import {
  HiOutlineArrowRight,
  HiOutlineCheck,
  HiOutlineGlobeAlt,
  HiOutlineSparkles,
  HiOutlineUserCircle,
  HiOutlineXMark,
  HiOutlineArrowPath,
  HiOutlineBriefcase,
} from "react-icons/hi2";
import { MarketingSiteShell } from "@/components/marketing/marketing-site-shell";
import {
  SubpageCtaBand,
  SubpageSection,
} from "@/components/marketing/marketing-subpage";
import { Reveal } from "@/components/marketing/marketing-ui";
import {
  JsonLd,
  breadcrumbJsonLd,
  faqPageJsonLd,
  softwareApplicationJsonLd,
  SPEAKABLE_CLASS,
  webPageJsonLd,
} from "@/components/seo/json-ld";
import { formatUpdatedLabel, pageUpdated } from "@/lib/page-dates";
import { ADMIN_PLANS, PLAN_MONTHLY_CREDITS, STARTER_FREE_LEADS } from "@/lib/plans";
import { buildMetadata } from "@/lib/seo";

const PATH = "/apollo-alternative";
const UPDATED = pageUpdated(PATH);

const DESCRIPTION =
  "An Apollo alternative for agencies that sell to local contractors: live Google data, owner names and gap scores. From $19.99 a month, 10 leads free.";

/** Paid plans, read from src/lib/plans.ts so prices and credits never drift. */
const PLAN_ROWS = ADMIN_PLANS.flatMap((p) =>
  p.value === "enterprise"
    ? []
    : [{ name: p.label, price: p.priceMonthly, credits: PLAN_MONTHLY_CREDITS[p.value] }],
);

export const metadata: Metadata = buildMetadata({
  title: "Apollo Alternative for Local Contractor Prospecting",
  description: DESCRIPTION,
  path: PATH,
  keywords: [
    "apollo alternative",
    "best apollo io alternative",
    "apollo.io alternatives free",
    "apollo io cheaper alternative",
    "apollo alternative for lead generation",
    "is apollo.io free",
    "alternatives to apollo",
  ],
});

const APOLLO_FAQS = [
  {
    q: "What is the best Apollo alternative for local businesses?",
    a: "For home-service contractors, a tool built on live Google business data usually works better than a B2B contact database. Most contractors are owner-run, have a Google Business Profile and have little presence on LinkedIn. Contractor Leads is built for that case: it finds contractors on Google, adds the owner's name from the business website and scores each lead.",
  },
  {
    q: "Is there a free Apollo alternative?",
    a: "Contractor Leads gives every new account 10 free scored leads with no credit card. After that, Starter is $19.99 a month for 750 credits, Growth is $49 for 2,500 and Agency is $99 for 6,000. One credit equals one lead, so you can test the data on your own trade and city before you pay anything.",
  },
  {
    q: "Is Apollo.io free?",
    a: "Apollo.io offers a free plan with usage limits. Those limits and its paid prices change over time, so check apollo.io/pricing for the current numbers before you rely on them. When you compare costs, count how many usable contractor records you get per month, not only the headline price, because coverage of small local trades differs between tools.",
  },
  {
    q: "Can Contractor Leads replace Apollo.io?",
    a: "For prospecting home-service contractors, yes. It finds the business, the owner and the marketing gaps, and it drafts the outreach. For B2B prospecting into companies with sales teams, HR departments and job titles on LinkedIn, keep a B2B database. Many agencies use both: Apollo for corporate accounts and Contractor Leads for local trades.",
  },
  {
    q: "Does Contractor Leads integrate with my CRM like Apollo.io does?",
    a: "Yes. On the Growth plan and above it pushes new leads and status changes to GoHighLevel, HubSpot, Zapier, Make, Slack or any custom webhook. CSV and Excel export work on every plan, including the free leads. The built-in pipeline CRM also tracks saved leads, stages and notes if you do not use another CRM.",
  },
  {
    q: "Which trades and areas does this Apollo alternative cover?",
    a: "Contractor Leads covers 18 home-service trades, including roofing, HVAC, plumbing, electrical, solar, remodeling and general contractors. Searches run across the United States, Canada, the United Kingdom, Australia and New Zealand, and you can narrow a search to a state, city, postal code or radius. It does not cover restaurants, dentists or corporate accounts.",
  },
  {
    q: "Does Contractor Leads sell homeowner leads?",
    a: "No. Contractor Leads is a B2B prospecting tool, like Apollo, but focused on local contractors. Its users are marketing agencies, media buyers and sales teams whose customers are contractors. It finds contractors for you to pitch. It does not send homeowner job requests to contractors, and it does not sell exclusive or shared homeowner leads.",
  },
];

export default function ApolloAlternativePage() {
  return (
    <MarketingSiteShell>
      <JsonLd
        data={[
          webPageJsonLd({
            name: "Apollo alternative for local contractor prospecting",
            description: DESCRIPTION,
            path: PATH,
            dateModified: UPDATED,
            speakable: true,
          }),
          softwareApplicationJsonLd(),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Apollo Alternative", path: PATH },
          ]),
          faqPageJsonLd(APOLLO_FAQS, PATH),
        ]}
      />

      {/* Hero Section */}
      <header className="relative overflow-hidden border-b border-white/10 bg-[#07040f] py-16 sm:py-24">
        <div
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            background:
              "radial-gradient(ellipse 70% 50% at 50% -10%, rgba(168,85,247,0.35), transparent 60%)",
          }}
          aria-hidden
        />
        <div className="relative mx-auto max-w-4xl px-5 text-center sm:px-8">
          <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-fuchsia-400">
            Platform Comparison
          </p>
          <h1 className="mt-3 font-[family-name:var(--font-display)] text-[clamp(2rem,5vw,3.25rem)] font-bold tracking-tight text-white">
            The Apollo alternative for agencies that sell to local contractors
          </h1>
          <p className="mt-2 text-[12px] font-medium text-white/45">
            <time dateTime={UPDATED}>{formatUpdatedLabel(UPDATED)}</time>
          </p>
          <p className={`${SPEAKABLE_CLASS} mx-auto mt-4 max-w-2xl text-[16px] leading-relaxed text-white/75`}>
            Apollo.io is built on a B2B contact database. Local contractors are often owner-run, with thin
            company data and no sales team on LinkedIn. Contractor Leads is an Apollo alternative for that
            gap: it searches live Google business data, finds the owner from the business website and
            scores each lead. Plans start at $19.99 a month.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/register"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-pink-600 via-fuchsia-600 to-violet-600 px-6 py-3 text-[14px] font-semibold text-white shadow-lg shadow-fuchsia-500/25 transition hover:opacity-95"
            >
              Try 10 free contractor leads
              <HiOutlineArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/google-maps-scraper"
              className="inline-flex rounded-full border border-white/20 bg-white/10 px-6 py-3 text-[14px] font-semibold text-white backdrop-blur transition hover:bg-white/20"
            >
              See Google Maps tool
            </Link>
          </div>
          <p className="mt-4 text-[12px] text-white/50">
            No credit card required · Starter starts at $19.99/mo (750 leads)
          </p>
        </div>
      </header>

      {/* When Apollo is Right vs Not */}
      <SubpageSection
        tone="light"
        eyebrow="Who it is for"
        title="When is Apollo the right tool, and when do you need an alternative?"
        description="Apollo fits corporate B2B prospecting. An Apollo alternative built on Google data fits agencies, media buyers and sales teams whose customers are local contractors."
      >
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-sm">
            <div className="flex items-center gap-2 text-indigo-700">
              <HiOutlineBriefcase className="h-6 w-6" />
              <h3 className="font-[family-name:var(--font-display)] text-[18px] font-bold text-slate-900">
                When Apollo.io shines
              </h3>
            </div>
            <p className="mt-3 text-[14px] text-slate-600">
              Apollo.io works well when you prospect B2B companies with established corporate
              departments:
            </p>
            <ul className="mt-4 space-y-2.5 text-[14px] text-slate-700">
              <li className="flex items-center gap-2">
                <HiOutlineCheck className="h-4 w-4 text-emerald-600 shrink-0" />
                Companies with 50+ corporate employees and HR titles
              </li>
              <li className="flex items-center gap-2">
                <HiOutlineCheck className="h-4 w-4 text-emerald-600 shrink-0" />
                Prospects with active corporate LinkedIn profiles
              </li>
              <li className="flex items-center gap-2">
                <HiOutlineCheck className="h-4 w-4 text-emerald-600 shrink-0" />
                Targeting VPs of Sales, CTOs, and HR Directors
              </li>
              <li className="flex items-center gap-2">
                <HiOutlineCheck className="h-4 w-4 text-emerald-600 shrink-0" />
                Complex multi-tier enterprise sequence workflows
              </li>
            </ul>
          </div>

          <div className="rounded-3xl border border-violet-100 bg-violet-50/30 p-6 sm:p-8 shadow-sm">
            <div className="flex items-center gap-2 text-fuchsia-700">
              <HiOutlineGlobeAlt className="h-6 w-6" />
              <h3 className="font-[family-name:var(--font-display)] text-[18px] font-bold text-slate-900">
                Where Contractor Leads wins
              </h3>
            </div>
            <p className="mt-3 text-[14px] text-slate-600">
              Contractor Leads is built for owner-run home-service businesses:
            </p>
            <ul className="mt-4 space-y-2.5 text-[14px] text-slate-700">
              <li className="flex items-center gap-2">
                <HiOutlineCheck className="h-4 w-4 text-emerald-600 shrink-0" />
                Roofers, plumbers, and HVAC shops with 2 to 20 staff
              </li>
              <li className="flex items-center gap-2">
                <HiOutlineCheck className="h-4 w-4 text-emerald-600 shrink-0" />
                Owner-operators who live on Google Maps, not LinkedIn
              </li>
              <li className="flex items-center gap-2">
                <HiOutlineCheck className="h-4 w-4 text-emerald-600 shrink-0" />
                Digital gap scoring (Website speed, SEO, PPC audit scores)
              </li>
              <li className="flex items-center gap-2">
                <HiOutlineCheck className="h-4 w-4 text-emerald-600 shrink-0" />
                Meta Ads Intel shows who runs Facebook ads
              </li>
            </ul>
          </div>
        </div>
      </SubpageSection>

      {/* Side by Side Comparison Table */}
      <SubpageSection
        tone="tint"
        eyebrow="Side-by-side"
        title="How does Contractor Leads compare with Apollo.io?"
        description="A direct comparison for agencies prospecting local trades and contractors."
      >
        <div className="overflow-x-auto rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm">
          <table className="w-full text-left text-[14px]">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-[12px] font-bold uppercase tracking-wider text-slate-700">
                <th className="py-3 px-4">Feature</th>
                <th className="py-3 px-4 text-fuchsia-700 font-bold">Contractor Leads</th>
                <th className="py-3 px-4">Apollo.io</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr>
                <td className="py-3.5 px-4 font-semibold text-slate-900">Primary Data Source</td>
                <td className="py-3.5 px-4 font-semibold text-fuchsia-700">Live Google Places at search time</td>
                <td className="py-3.5 px-4 text-slate-600">Stored B2B contact database</td>
              </tr>
              <tr>
                <td className="py-3.5 px-4 font-semibold text-slate-900">Local Contractor Coverage</td>
                <td className="py-3.5 px-4 text-emerald-600 font-semibold">Businesses listed on Google in the area you search</td>
                <td className="py-3.5 px-4 text-slate-600">Thin (often lacks trade owners)</td>
              </tr>
              <tr>
                <td className="py-3.5 px-4 font-semibold text-slate-900">Owner Enrichment</td>
                <td className="py-3.5 px-4 text-emerald-600 font-semibold">Scanned from business website</td>
                <td className="py-3.5 px-4 text-slate-600">From its stored contact database</td>
              </tr>
              <tr>
                <td className="py-3.5 px-4 font-semibold text-slate-900">AI Scoring for Marketing Gaps</td>
                <td className="py-3.5 px-4 text-emerald-600 font-semibold">Yes (Website, SEO, PPC 0 to 100)</td>
                <td className="py-3.5 px-4 text-slate-400">No (Requires manual research)</td>
              </tr>
              <tr>
                <td className="py-3.5 px-4 font-semibold text-slate-900">Facebook / Meta Ads Status</td>
                <td className="py-3.5 px-4 text-emerald-600 font-semibold">Built-in Meta Ads Intel</td>
                <td className="py-3.5 px-4 text-slate-400">No</td>
              </tr>
              <tr>
                <td className="py-3.5 px-4 font-semibold text-slate-900">Outreach Studio per Lead</td>
                <td className="py-3.5 px-4 text-emerald-600 font-semibold">AI email, SMS & call scripts</td>
                <td className="py-3.5 px-4 text-slate-600">B2B template builder</td>
              </tr>
              <tr>
                <td className="py-3.5 px-4 font-semibold text-slate-900">GoHighLevel Integration</td>
                <td className="py-3.5 px-4 text-emerald-600 font-semibold">Webhook push on Growth and above</td>
                <td className="py-3.5 px-4 text-slate-600">Check Apollo&apos;s integrations list</td>
              </tr>
              <tr>
                <td className="py-3.5 px-4 font-semibold text-slate-900">Free Starting Tier</td>
                <td className="py-3.5 px-4 font-semibold text-slate-900">10 free scored leads (no card)</td>
                <td className="py-3.5 px-4 text-slate-600">Limited free account</td>
              </tr>
              <tr>
                <td className="py-3.5 px-4 font-semibold text-slate-900">Entry Paid Price</td>
                <td className="py-3.5 px-4 font-semibold text-slate-900">$19.99/mo (750 credits)</td>
                <td className="py-3.5 px-4 text-slate-600">$49/user/mo (billed annually)</td>
              </tr>
            </tbody>
          </table>
          <p className="mt-4 text-[12px] text-slate-400">
            Apollo.io figures reflect its public pricing page as of October 2026 and may change; check apollo.io/pricing before relying on them.
          </p>
        </div>
      </SubpageSection>

      {/* Why Agencies Switch */}
      <SubpageSection
        tone="light"
        eyebrow="Key Benefits"
        title="Why use an Apollo alternative for local prospecting?"
      >
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-violet-100 bg-white p-6 shadow-sm">
            <h3 className="font-[family-name:var(--font-display)] text-[16px] font-bold text-slate-900">
              Live data, not stored records
            </h3>
            <p className="mt-2 text-[13px] leading-relaxed text-slate-600">
              Queries hit live Google Places data at search time, so you are not calling from a list
              compiled months ago.
            </p>
          </div>

          <div className="rounded-2xl border border-violet-100 bg-white p-6 shadow-sm">
            <h3 className="font-[family-name:var(--font-display)] text-[16px] font-bold text-slate-900">
              Scores that tell you what to sell
            </h3>
            <p className="mt-2 text-[13px] leading-relaxed text-slate-600">
              A plumber with a 30 Website score needs a new site. One with a 90 site but no Meta ads
              needs Facebook lead generation.
            </p>
          </div>

          <div className="rounded-2xl border border-violet-100 bg-white p-6 shadow-sm">
            <h3 className="font-[family-name:var(--font-display)] text-[16px] font-bold text-slate-900">
              Outreach that names the gap
            </h3>
            <p className="mt-2 text-[13px] leading-relaxed text-slate-600">
              Outreach Studio automatically generates the first sentence based on the business&apos;s
              specific scores and ad activity.
            </p>
          </div>

          <div className="rounded-2xl border border-violet-100 bg-white p-6 shadow-sm">
            <h3 className="font-[family-name:var(--font-display)] text-[16px] font-bold text-slate-900">
              Built-in pipeline CRM
            </h3>
            <p className="mt-2 text-[13px] leading-relaxed text-slate-600">
              Track leads through New, Contacted, Meeting, and Won, or push them to GoHighLevel
              on Growth and above.
            </p>
          </div>
        </div>
      </SubpageSection>

      {/* Migration in One Afternoon */}
      <SubpageSection
        tone="tint"
        eyebrow="How it works"
        title="How do you test an Apollo alternative in one afternoon?"
        description="Four steps to compare coverage against your current Apollo list, using your free leads."
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-violet-100 bg-white p-5 shadow-xs">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-violet-100 text-[13px] font-bold text-violet-700">
              1
            </span>
            <h3 className="mt-3 font-semibold text-slate-900 text-[15px]">Export current list</h3>
            <p className="mt-1 text-[13px] text-slate-600">
              Export your contractor contacts from Apollo as a CSV file to check their titles and coverage.
            </p>
          </div>

          <div className="rounded-2xl border border-violet-100 bg-white p-5 shadow-xs">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-violet-100 text-[13px] font-bold text-violet-700">
              2
            </span>
            <h3 className="mt-3 font-semibold text-slate-900 text-[15px]">Run Lead Finder</h3>
            <p className="mt-1 text-[13px] text-slate-600">
              Run the exact same trade and metro inside Contractor Leads to fetch live Google Places records.
            </p>
          </div>

          <div className="rounded-2xl border border-violet-100 bg-white p-5 shadow-xs">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-violet-100 text-[13px] font-bold text-violet-700">
              3
            </span>
            <h3 className="mt-3 font-semibold text-slate-900 text-[15px]">Compare intelligence</h3>
            <p className="mt-1 text-[13px] text-slate-600">
              Count how many records feature verified owner names, marketing opportunity scores, and ad status.
            </p>
          </div>

          <div className="rounded-2xl border border-violet-100 bg-white p-5 shadow-xs">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-violet-100 text-[13px] font-bold text-violet-700">
              4
            </span>
            <h3 className="mt-3 font-semibold text-slate-900 text-[15px]">Push Hot leads to CRM</h3>
            <p className="mt-1 text-[13px] text-slate-600">
              Sync the top-scoring Hot leads into GoHighLevel or your mailbox and begin calling.
            </p>
          </div>
        </div>
      </SubpageSection>

      {/* Pricing */}
      <SubpageSection
        id="pricing"
        tone="light"
        align="center"
        eyebrow="Pricing"
        title="How much does this Apollo alternative cost?"
        description={`One credit equals one lead. Every new account gets ${STARTER_FREE_LEADS} free leads with no credit card, and you can change or cancel a plan at any time.`}
      >
        <div className="grid gap-4 sm:grid-cols-3">
          {PLAN_ROWS.map((plan) => (
            <div key={plan.name} className="h-full rounded-2xl border border-violet-100 bg-white p-6 text-left shadow-sm">
              <h3 className="font-[family-name:var(--font-display)] text-[18px] font-semibold text-slate-900">
                {plan.name}
              </h3>
              <p className="mt-2 text-[28px] font-bold text-slate-900">
                ${plan.price}
                <span className="text-[14px] font-medium text-slate-500"> / month</span>
              </p>
              <p className="mt-1 text-[14px] font-semibold text-fuchsia-700">
                {plan.credits.toLocaleString("en-US")} leads a month
              </p>
            </div>
          ))}
        </div>
        <p className="mx-auto mt-6 max-w-3xl text-[13.5px] leading-relaxed text-slate-600">
          See every plan on the{" "}
          <Link href="/pricing" className="font-semibold text-fuchsia-700 hover:underline">
            pricing page
          </Link>
          . Want a list before the full workflow? Build a{" "}
          <Link href="/contractor-list" className="font-semibold text-fuchsia-700 hover:underline">
            contractor list
          </Link>
          , export a{" "}
          <Link href="/contractor-email-list" className="font-semibold text-fuchsia-700 hover:underline">
            contractor email list
          </Link>{" "}
          or find{" "}
          <Link href="/businesses-without-websites" className="font-semibold text-fuchsia-700 hover:underline">
            businesses without websites
          </Link>
          . For more detail, read{" "}
          <Link href="/blog/apollo-vs-google-maps-scraper" className="font-semibold text-fuchsia-700 hover:underline">
            Apollo vs a Google Maps scraper
          </Link>{" "}
          and{" "}
          <Link href="/blog/how-to-get-contractor-leads" className="font-semibold text-fuchsia-700 hover:underline">
            how to get contractor leads
          </Link>
          , or see our{" "}
          <Link href="/contractor-lead-generation-software" className="font-semibold text-fuchsia-700 hover:underline">
            contractor lead generation software
          </Link>{" "}
          overview.
        </p>
      </SubpageSection>

      {/* FAQs */}
      <SubpageSection
        tone="tint"
        eyebrow="Questions"
        title="Apollo alternative: common questions"
      >
        <div className="max-w-3xl mx-auto space-y-6">
          {APOLLO_FAQS.map((faq, idx) => (
            <div key={idx} className="rounded-2xl border border-violet-100 bg-white p-5 shadow-xs">
              <h3 className="font-[family-name:var(--font-display)] text-[16px] font-semibold text-slate-900">
                {faq.q}
              </h3>
              <p className="mt-2 text-[14px] leading-relaxed text-slate-600">
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </SubpageSection>

      <SubpageCtaBand
        title="Run your Apollo list's trade and city in Lead Finder"
        description="Compare live Google data and AI scores with your current list. Start with 10 free leads, no credit card."
        primaryLabel="Start free (10 leads)"
        secondaryHref="/pricing"
        secondaryLabel="View all plans"
        note="Starter $19.99/mo · Growth $49/mo · Agency $99/mo"
      />
    </MarketingSiteShell>
  );
}
