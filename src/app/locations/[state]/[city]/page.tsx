import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MarketingSiteShell, MarketingSubpageHero } from "@/components/marketing/marketing-site-shell";
import { SubpageCtaBand, SubpageSection } from "@/components/marketing/marketing-subpage";
import { FaqList, HeroChecks, KeyFacts, QuickAnswer } from "@/components/marketing/keyword-page-parts";
import { JsonLd, breadcrumbJsonLd, faqPageJsonLd, serviceJsonLd, webPageJsonLd } from "@/components/seo/json-ld";
import { buildMetadata, getTradeBySlug } from "@/lib/seo";
import { US_CITIES, US_CITIES_UPDATED, citiesForState, getUSCity, usCityPath } from "@/lib/us-cities";

type Params = { params: Promise<{ state: string; city: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return US_CITIES.map((c) => ({ state: c.state, city: c.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { state, city } = await params;
  const c = getUSCity(state, city);
  if (!c) return {};
  return buildMetadata({
    title: c.titleTag,
    description: c.metaDescription,
    path: usCityPath(c),
    keywords: [
      `contractors in ${c.name}`,
      `${c.name} contractor leads`,
      `${c.name} contractor list`,
      `contractor email list ${c.name} ${c.stateCode}`,
    ],
  });
}

const prose = "mx-auto max-w-3xl text-[15px] leading-relaxed text-slate-700";
const link = "font-semibold text-fuchsia-700 hover:underline";

export default async function USCityPage({ params }: Params) {
  const { state, city } = await params;
  const c = getUSCity(state, city);
  if (!c) notFound();
  const path = usCityPath(c);
  const sameState = citiesForState(c.state).filter((x) => x.slug !== c.slug);
  const others = US_CITIES.filter((x) => x.state !== c.state);
  // A stable, different set of other-state guides on each page.
  const start = US_CITIES.findIndex((x) => x.slug === c.slug && x.state === c.state);
  const more = Array.from({ length: Math.min(6, others.length) }, (_, i) => others[(start * 3 + i * 5) % others.length]).filter(
    (x, i, a) => a.findIndex((y) => y.slug === x.slug && y.state === x.state) === i,
  );

  return (
    <MarketingSiteShell>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Locations", path: "/locations" },
            { name: c.stateName, path: `/locations/${c.state}` },
            { name: c.name, path },
          ]),
          webPageJsonLd({ name: c.h1, description: c.metaDescription, path, dateModified: US_CITIES_UPDATED, speakable: true }),
          serviceJsonLd({
            name: `Contractor lead finder for ${c.name}, ${c.stateCode}`,
            description: c.metaDescription,
            path,
            serviceType: "B2B contractor lead finder software",
            audience: "Marketing agencies, web designers and B2B sellers",
            areaServed: { "@type": "City", name: c.name, containedInPlace: { "@type": "State", name: c.stateName } },
          }),
          faqPageJsonLd(c.faqs, path),
        ]}
      />

      <MarketingSubpageHero
        eyebrow={`${c.name}, ${c.stateName}`}
        title={c.h1}
        description={`Search trade businesses across ${c.name} and the towns around it, with owner names, checked emails and marketing scores for your agency to act on.`}
        updated={US_CITIES_UPDATED}
      >
        <HeroChecks items={[`${c.name}, ${c.stateCode}`, "Owner names", "Labelled emails", "10 free leads"]} />
      </MarketingSubpageHero>

      <SubpageSection tone="soft" eyebrow="Quick answer" title={`How do agencies find contractors in ${c.name}?`}>
        <QuickAnswer>{c.answer}</QuickAnswer>
        <KeyFacts className="mx-auto mt-4 max-w-3xl" />
      </SubpageSection>

      <SubpageSection tone="light" eyebrow="The market" title={`What is the contractor market like in ${c.name}?`}>
        <p className={prose}>{c.market}</p>
      </SubpageSection>

      <SubpageSection tone="tint" eyebrow="Where to search" title={`Which parts of the ${c.name} area should you search?`}>
        <p className={prose}>Search one area at a time. Smaller searches return tighter lists and make your pitch more local.</p>
        <ul className="mx-auto mt-4 flex max-w-4xl flex-wrap justify-center gap-2">
          {c.areas.map((a) => (
            <li key={a} className="rounded-full border border-violet-200 bg-white px-3.5 py-1.5 text-[13.5px] font-medium text-slate-700">
              {a}
            </li>
          ))}
        </ul>
      </SubpageSection>

      <SubpageSection tone="light" eyebrow="First searches" title={`Four searches to run first in ${c.name}`}>
        <ol className="mx-auto grid max-w-4xl gap-3 sm:grid-cols-2">
          {c.searches.map((s, i) => (
            <li key={s.search} className="rounded-2xl border border-violet-100 bg-white p-5">
              <h3 className="text-[15.5px] font-semibold text-slate-900">
                <span className="mr-2 text-fuchsia-700">{i + 1}.</span>
                {s.search}
              </h3>
              <p className="mt-1.5 text-[14px] leading-relaxed text-slate-600">{s.why}</p>
            </li>
          ))}
        </ol>
      </SubpageSection>

      <SubpageSection tone="soft" eyebrow="Trades" title={`Which trades are worth pitching in ${c.name}?`}>
        <div className="mx-auto grid max-w-4xl gap-3 sm:grid-cols-2">
          {c.bestTrades.map((t) => {
            const trade = getTradeBySlug(t.trade);
            return (
              <div key={t.trade} className="rounded-2xl border border-violet-100 bg-white p-5">
                <h3 className="text-[15.5px] font-semibold text-slate-900">
                  {trade ? (
                    <Link href={`/industries/${trade.slug}`} className="hover:text-fuchsia-700">
                      {trade.name}
                    </Link>
                  ) : (
                    t.trade
                  )}
                </h3>
                <p className="mt-1.5 text-[14px] leading-relaxed text-slate-600">{t.why}</p>
              </div>
            );
          })}
        </div>
      </SubpageSection>

      <SubpageSection tone="light" eyebrow="Timing" title={`When is the best time to reach ${c.name} contractors?`}>
        <p className={prose}>{c.seasons}</p>
      </SubpageSection>

      <SubpageSection tone="tint" eyebrow="Licensing and email rules" title={`Who licenses contractors in ${c.name}?`}>
        <div className={`${prose} space-y-3`}>
          <p>{c.licensing}</p>
          <p>
            <span className="font-semibold">Email rules.</span> Business email in the United States is covered by the CAN-SPAM Act. Identify
            yourself honestly, keep the subject line accurate, include a postal address and honor every opt-out. See the{" "}
            <Link href={`/locations/${c.state}`} className={link}>
              {c.stateName} overview
            </Link>{" "}
            for the trades with the strongest demand across the state.
          </p>
        </div>
      </SubpageSection>

      <SubpageSection tone="light" eyebrow="FAQ" title={`Contractors in ${c.name}: common questions`}>
        <FaqList faqs={c.faqs} />
        <p className="mx-auto mt-6 max-w-3xl text-center text-[13.5px] text-slate-600">
          {sameState.length > 0 && (
            <>
              More {c.stateName} guides:{" "}
              {sameState.map((s, i) => (
                <span key={s.slug}>
                  {i > 0 ? ", " : ""}
                  <Link href={usCityPath(s)} className={link}>
                    {s.name}
                  </Link>
                </span>
              ))}
              .{" "}
            </>
          )}
          Other cities:{" "}
          {more.map((s, i) => (
            <span key={`${s.state}-${s.slug}`}>
              {i > 0 ? ", " : ""}
              <Link href={usCityPath(s)} className={link}>
                {s.name}
              </Link>
            </span>
          ))}
          . Also see{" "}
          <Link href="/locations" className={link}>
            all locations
          </Link>
          ,{" "}
          <Link href="/contractor-list" className={link}>
            contractor list
          </Link>{" "}
          and{" "}
          <Link href="/pricing" className={link}>
            pricing
          </Link>
          .
        </p>
      </SubpageSection>

      <SubpageCtaBand
        title={`Find your first 10 contractors in ${c.name} free`}
        description="Pick a trade and an area, see who has a marketing gap, and reach the owner."
        primaryLabel="Start free"
        secondaryHref="/pricing"
        secondaryLabel="View plans"
        note="10 free leads · No credit card required"
      />
    </MarketingSiteShell>
  );
}
