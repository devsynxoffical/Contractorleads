import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  HiOutlineArrowRight,
  HiOutlineCheck,
  HiOutlineMapPin,
  HiOutlineMegaphone,
  HiOutlineSparkles,
  HiOutlineUserCircle,
} from "react-icons/hi2";
import {
  MarketingSiteShell,
  MarketingSubpageHero,
} from "@/components/marketing/marketing-site-shell";
import {
  SubpageCard,
  SubpageCtaBand,
  SubpageLinkGrid,
  SubpageSection,
} from "@/components/marketing/marketing-subpage";
import { Reveal } from "@/components/marketing/marketing-ui";
import {
  JsonLd,
  breadcrumbJsonLd,
  faqPageJsonLd,
} from "@/components/seo/json-ld";
import { leadFinderDeepLink } from "@/lib/marketing-us-regions";
import {
  SEO_REGIONS,
  TRADE_PAGES,
  INDEXED_STATE_PAGES,
  buildMetadata,
  getRegionBySlug,
  getTradeBySlug,
  isPriorityTrade,
  lowerTradeLabel,
  tradeCompaniesLabel,
  tradeFindLabel,
  pickMetaText,
  joinList,
} from "@/lib/seo";
import { buildStateInsight, getStateProfile, topCitiesForState } from "@/lib/state-profiles";
import { StateInsights } from "@/components/marketing/state-insights";
import { EMAIL_LIST_TRADES } from "@/lib/email-list-pages";
import { buildStatePitch } from "@/lib/state-pitch";
import { getStateLocalNote } from "@/lib/state-local-notes";

type Params = { params: Promise<{ slug: string; region: string }> };

export function generateStaticParams() {
  const params: Array<{ slug: string; region: string }> = [];
  for (const trade of TRADE_PAGES) {
    for (const region of SEO_REGIONS) {
      params.push({ slug: trade.slug, region: region.slug });
    }
  }
  return params;
}

/** "Roofing Contractor Leads", but "General Contractor Leads" (not "General Contractors Contractor Leads"). */
function tradeLeadsLabel(name: string) {
  return /contractors$/i.test(name) ? `${name.replace(/s$/i, "")} Leads` : `${name} Contractor Leads`;
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug, region: regionSlug } = await params;
  const trade = getTradeBySlug(slug);
  const region = getRegionBySlug(regionSlug);
  if (!trade || !region) return {};


  // List intent ("roofing companies in Texas"), which matches what the page offers. The old
  // "[Trade] Contractor Leads in [State]" phrasing is mostly searched by contractors who
  // want homeowner leads, so those results are dominated by lead sellers.
  const leads = tradeLeadsLabel(trade.name);
  const companies = tradeCompaniesLabel(trade.slug, trade.name);
  // "Find [Trade] Leads in [State]" + "Company List": the find-leads phrasing with list intent.
  const find = tradeFindLabel(trade);
  // General contractor state pages show up for "construction leads [state]" and
  // "commercial construction leads [state]" (Search Console), so they say "construction".
  const isGc = trade.slug === "general-contractors";
  const titleOptions = [
    ...(isGc
      ? [`Find Construction & General Contractor Leads in ${region.name}`, `Construction Leads in ${region.name}: General Contractors`]
      : []),
    `Find ${find} in ${region.name}: Company List & Owner Emails`,
    `Find ${find} in ${region.name}: Company List`,
    `Find ${find} in ${region.name}`,
    `${companies} in ${region.name}`,
  ];
  const title = pickMetaText(titleOptions, 30, 60);

  // 140-158 chars when possible; only true statements (no modeled numbers in search results).
  // Naming the state's largest cities makes each description specific to its page.
  const lower = lowerTradeLabel(companies);
  const metaCities = topCitiesForState(region.code);
  const descOptions = [
    ...(isGc
      ? [
          `Find construction and general contractor leads in ${region.name}: residential and commercial GCs with owner names, checked emails and AI scores. 10 free leads.`,
          `Find construction and general contractor leads in ${region.name}: GCs with owner names, checked emails and AI scores. 10 free leads.`,
        ]
      : []),
    `Find ${lowerTradeLabel(find)} in ${region.name}: ${lower} in ${joinList(metaCities.slice(0, 3))} with owner names, checked emails and AI marketing scores. 10 free leads.`,
    `Find ${lowerTradeLabel(find)} in ${region.name}: ${lower} in ${joinList(metaCities.slice(0, 3))} with owner names, checked emails and AI scores. 10 free leads.`,
    `Find ${lowerTradeLabel(find)} in ${region.name}: ${lower} in ${joinList(metaCities.slice(0, 2))} with owner names, checked emails and AI scores. 10 free leads.`,
    `Find ${lowerTradeLabel(find)} in ${region.name}: ${lower} in ${metaCities[0] ?? region.name} and statewide, with owner names, checked emails and AI scores.`,
    `Find ${lowerTradeLabel(find)} in ${region.name}: ${lower} with owner names, checked emails and AI scores, from live Google data. 10 free leads.`,
    `Find ${lowerTradeLabel(find)} in ${region.name}: ${lower} with owner names, checked emails and AI scores. 10 free leads.`,
    `${companies} in ${region.name} with owner names, checked emails and AI scores. 10 free leads.`,
  ];
  const description = pickMetaText(descOptions, 140, 155);

  return buildMetadata({
    title,
    description,
    path: `/industries/${trade.slug}/${region.slug}`,
    keywords: [
      ...(isGc
        ? [
            `construction leads ${region.name}`,
            `commercial construction leads ${region.name}`,
            `construction companies in ${region.name}`,
          ]
        : []),
      `find ${lowerTradeLabel(find)} in ${region.name}`,
      `${lowerTradeLabel(find)} ${region.name}`,
      `${lower} in ${region.name}`,
      `list of ${lower} in ${region.name}`,
      `${leads.toLowerCase()} ${region.name}`,
      `${region.name} ${trade.name.toLowerCase()} contractors`,
      `${trade.name.toLowerCase()} leads for agencies`,
      "verified contractor leads",
    ],
    // Trade + state pages are noindex,follow (city page plan, 25 Nov 2026), except the few that
    // earned Google clicks (SEO fix plan, 9 Dec 2026). The 18 /industries/{trade} hubs stay indexable.
    noIndex: !INDEXED_STATE_PAGES.has(`${trade.slug}/${region.slug}`),
  });
}

export default async function TradeRegionPage({ params }: Params) {
  const { slug, region: regionSlug } = await params;
  const trade = getTradeBySlug(slug);
  const region = getRegionBySlug(regionSlug);
  if (!trade || !region) notFound();

  const priority = isPriorityTrade(trade.slug);
  const lower = lowerTradeLabel(trade.name);
  const companiesLower = lowerTradeLabel(tradeCompaniesLabel(trade.slug, trade.name));
  const profile = getStateProfile(region.code);
  if (!profile) notFound();
  const topCities = topCitiesForState(region.code);
  const baseInsight = buildStateInsight(trade.slug, trade.name, region.name, profile, topCities);
  // Hand-written, sourced local notes for the few state pages with search demand.
  const localNote = getStateLocalNote(trade.slug, region.slug);
  const insight = localNote ? { ...baseInsight, faqs: [...baseInsight.faqs, ...localNote.faqs] } : baseInsight;
  const pitch = buildStatePitch(trade.slug, region.name, profile, topCities);
  // The four neighbouring (or nearest) states, per the internal linking plan.
  const neighbourRegions = profile.neighbours
    .map((code) => SEO_REGIONS.find((r) => r.code === code))
    .filter(Boolean) as typeof SEO_REGIONS;
  const otherTrades = TRADE_PAGES.filter((t) => t.slug !== trade.slug);
  const finderHref = leadFinderDeepLink(trade.name, region.code);

  const workflow = [
    {
      title: `1. Filter to ${region.name}`,
      body: `Set the market to ${region.name} (${region.code}), pick ${trade.name}, and filter by city or radius.`,
      icon: HiOutlineMapPin,
    },
    {
      title: "2. Read AI Scores",
      body: "Identify businesses with weak website and PPC presence that convert fastest on marketing pitches.",
      icon: HiOutlineSparkles,
    },
    {
      title: "3. Enrich Decision-Maker",
      body: "Extract verified owner names and review active Facebook/Meta ads intelligence.",
      icon: HiOutlineUserCircle,
    },
    {
      title: "4. Export or Push to Your CRM",
      body: "Download CSV or Excel, or push the Hot tier to GoHighLevel, HubSpot or Zapier.",
      icon: HiOutlineMegaphone,
    },
  ];

  return (
    <MarketingSiteShell>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Industries", path: "/industries" },
          { name: trade.name, path: `/industries/${trade.slug}` },
          {
            name: region.name,
            path: `/industries/${trade.slug}/${region.slug}`,
          },
        ])}
      />
      {priority && <JsonLd data={faqPageJsonLd(insight.faqs, `/industries/${trade.slug}/${region.slug}`)} />}

      <MarketingSubpageHero
        eyebrow={`${trade.name} · ${region.name}`}
        title={
          trade.slug === "general-contractors"
            ? `Find construction and general contractor leads in ${region.name}`
            : `Find ${lowerTradeLabel(tradeFindLabel(trade))} in ${region.name}`
        }
        description={`Build a fresh list of ${lowerTradeLabel(tradeCompaniesLabel(trade.slug, trade.name))} in ${region.name} (${region.code}) for agency outreach: live Google data, owner names, checked emails and AI opportunity scores.`}
      >
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/register"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-pink-600 via-fuchsia-600 to-violet-600 px-5 py-2.5 text-[14px] font-semibold text-white transition hover:opacity-95"
          >
            Start free: {region.name} {trade.name}
            <HiOutlineArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href={`/industries/${trade.slug}#states`}
            className="inline-flex rounded-full border border-white/25 bg-white/10 px-5 py-2.5 text-[14px] font-semibold text-white backdrop-blur transition hover:bg-white/20"
          >
            All {trade.name} states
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
        </ul>
      </MarketingSubpageHero>

      {/* State-specific guidance built from real state facts */}
      <section className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <StateInsights
          tradeName={trade.name}
          leadsLabel={tradeFindLabel(trade)}
          companiesLabel={tradeCompaniesLabel(trade.slug, trade.name)}
          stateName={region.name}
          stateCode={region.code}
          profile={profile}
          insight={insight}
          topCities={topCities}
          finderHref={finderHref}
        />
        {localNote ? (
          <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <h2 className="font-[family-name:var(--font-display)] text-[22px] font-bold text-slate-900">
              {localNote.heading}
            </h2>
            <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-slate-700">{localNote.intro}</p>
            <ul className="mt-5 space-y-3">
              {localNote.facts.map((f) => (
                <li key={f.text} className="flex gap-3 text-[15px] leading-relaxed text-slate-700">
                  <HiOutlineCheck className="mt-1 h-4 w-4 shrink-0 text-fuchsia-600" aria-hidden />
                  <span>
                    {f.text} <span className="text-[13px] text-slate-500">Source: {f.source}.</span>
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-5 max-w-3xl text-[15px] leading-relaxed text-slate-700">{localNote.takeaway}</p>
          </div>
        ) : null}
        <p className="mt-6 text-center text-[14.5px] text-slate-700">
          Prospecting other trades too?{" "}
          <Link href={`/locations/${region.slug}`} className="font-semibold text-fuchsia-700 underline decoration-fuchsia-200 underline-offset-2 hover:decoration-fuchsia-500">
            Find contractor leads in {region.name}
          </Link>{" "}
          across all 18 trades.
        </p>
        {EMAIL_LIST_TRADES.some((t) => t.slug === trade.slug) ? (
          <p className="mt-6 text-center text-[14.5px] text-slate-700">
            Want a ready-to-send file?{" "}
            <Link href={`/email-lists/${trade.slug}`} className="font-semibold text-fuchsia-700 underline decoration-fuchsia-200 underline-offset-2 hover:decoration-fuchsia-500">
              Build a {lower} email list for {region.name}
            </Link>{" "}
            with owner names and checked emails.
          </p>
        ) : null}

        {pitch ? (
          <div className="mt-10 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <h2 className="font-[family-name:var(--font-display)] text-[22px] font-bold text-slate-900">
              Searches to check before you pitch {companiesLower} in {region.name}
            </h2>
            <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-slate-700">{pitch.angle}</p>
            <p className="mt-2 max-w-3xl text-[14.5px] leading-relaxed text-slate-600">
              Search each one in Google for the prospect&apos;s city. If the company is missing from the map pack or the first page, that gap is your opening line.
            </p>
            {pitch.grid.length ? (
              <div className="mt-5 overflow-x-auto">
                <table className="w-full min-w-[520px] border-collapse text-left text-[14px]">
                  <caption className="sr-only">
                    {trade.name} searches to check by city in {region.name}
                  </caption>
                  <thead>
                    <tr className="border-b border-slate-200 text-[12px] uppercase tracking-wider text-slate-500">
                      <th scope="col" className="py-2 pr-4 font-semibold">City</th>
                      <th scope="col" className="py-2 font-semibold">Searches to check</th>
                    </tr>
                  </thead>
                  <tbody>
                    {pitch.grid.map((row) => (
                      <tr key={row.city} className="border-b border-slate-100 align-top">
                        <th scope="row" className="py-2.5 pr-4 font-semibold text-slate-900">{row.city}</th>
                        <td className="py-2.5 text-slate-700">{row.searches.join(" · ")}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : null}
            <p className="mt-5 text-[13px] text-slate-600">
              Other searches {companiesLower} in {region.name} want to rank for: {pitch.terms.slice(3).join(", ")}.
            </p>
            <div className="mt-6 rounded-2xl bg-slate-50 p-5">
              <h3 className="text-[15px] font-bold text-slate-900">Example opener for {companiesLower} in {region.name}</h3>
              <p className="mt-2 font-mono text-[13.5px] leading-relaxed text-slate-700">{pitch.opener}</p>
              <p className="mt-2 text-[12.5px] text-slate-500">
                Edit it to what you actually found for that company; never claim a gap you have not checked.
              </p>
            </div>
          </div>
        ) : null}
      </section>

      {/* Compact 4-Step Process Section */}
      <SubpageSection
        tone="dark"
        eyebrow="Workflow"
        title={`From search to first reply in ${region.name}`}
        description="Four steps in one workspace: no exporting, no second tool, no manual research pass."
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {workflow.map((step, i) => {
            const Icon = step.icon;
            return (
              <Reveal key={step.title} delay={0.05 * i}>
                <SubpageCard
                  tone="dark"
                  icon={<Icon className="h-5 w-5" />}
                  title={step.title}
                  body={step.body}
                />
              </Reveal>
            );
          })}
        </div>
      </SubpageSection>

      {/* Neighbouring Markets */}
      <SubpageSection
        tone="light"
        eyebrow="Neighbouring markets"
        title={`${trade.name} leads in states near ${region.name}`}
        description={`${profile.allBordering ? "Neighbouring" : "Neighbouring and nearby"} states for ${trade.name.toLowerCase()} prospecting, plus the full ${trade.name} state list.`}
      >
        <Reveal>
          <SubpageLinkGrid
            columns={4}
            items={neighbourRegions.map((r) => ({
              href: `/industries/${trade.slug}/${r.slug}`,
              label: r.name,
            }))}
          />
        </Reveal>
        <Reveal delay={0.1}>
          <Link
            href={`/industries/${trade.slug}#states`}
            className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-fuchsia-200 bg-fuchsia-50 px-4 py-2 text-[13px] font-semibold text-fuchsia-800 transition hover:border-fuchsia-300"
          >
            Browse all {SEO_REGIONS.length} US states
            <HiOutlineArrowRight className="h-3.5 w-3.5" />
          </Link>
        </Reveal>
        <p className="mt-4 text-center text-[12px] text-slate-500">
          Signed in?{" "}
          <Link href={finderHref} className="font-semibold text-fuchsia-700 hover:underline">
            Open Lead Finder for {region.name} {trade.name}
          </Link>
        </p>
      </SubpageSection>

      {/* Other Trades in this State */}
      <SubpageSection
        tone="soft"
        eyebrow="Other industries"
        title={`Other trades in ${region.name}`}
        description={`The same live data and scoring works across every vertical we cover in ${region.name}.`}
      >
        <Reveal>
          <SubpageLinkGrid
            columns={4}
            items={otherTrades.map((t) => ({
              href: isPriorityTrade(t.slug)
                ? `/industries/${t.slug}/${region.slug}`
                : `/industries/${t.slug}`,
              label: t.name,
            }))}
          />
        </Reveal>
      </SubpageSection>

      <SubpageCtaBand
        title={`Find ${lower} leads in ${region.name}`}
        description={`Run a live ${region.name} search, get AI scores and owner contacts, and send your first sequence the same day.`}
        primaryLabel="Start free trial"
        secondaryHref="/pricing"
        secondaryLabel="View plans"
        note="10 free leads on Starter · No credit card required"
      />
    </MarketingSiteShell>
  );
}
