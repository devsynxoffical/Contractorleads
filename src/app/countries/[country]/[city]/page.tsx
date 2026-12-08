import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MarketingSiteShell, MarketingSubpageHero } from "@/components/marketing/marketing-site-shell";
import { SubpageCtaBand, SubpageSection } from "@/components/marketing/marketing-subpage";
import { FaqList, HeroChecks, KeyFacts, QuickAnswer } from "@/components/marketing/keyword-page-parts";
import { JsonLd, breadcrumbJsonLd, faqPageJsonLd, serviceJsonLd, webPageJsonLd } from "@/components/seo/json-ld";
import { COUNTRIES_UPDATED, getCountryPage } from "@/lib/countries";
import { COUNTRY_CITIES } from "@/lib/country-cities";
import { buildMetadata, getTradeBySlug } from "@/lib/seo";

type Params = { params: Promise<{ country: string; city: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return COUNTRY_CITIES.map((c) => ({ country: c.country, city: c.slug }));
}

function find(country: string, city: string) {
  return COUNTRY_CITIES.find((c) => c.country === country && c.slug === city);
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { country, city } = await params;
  const c = find(country, city);
  if (!c) return {};
  return buildMetadata({
    title: c.titleTag,
    description: c.metaDescription,
    path: `/countries/${c.country}/${c.slug}`,
    keywords: [`contractors in ${c.name}`, `${c.name} contractor list`, `${c.name} contractor leads`, `find tradespeople in ${c.name}`],
  });
}

export default async function CountryCityPage({ params }: Params) {
  const { country, city } = await params;
  const c = find(country, city);
  const parent = getCountryPage(country);
  if (!c || !parent) notFound();
  const path = `/countries/${c.country}/${c.slug}`;
  const siblings = COUNTRY_CITIES.filter((x) => x.country === c.country && x.slug !== c.slug);

  return (
    <MarketingSiteShell>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Countries", path: "/countries" },
            { name: parent.name, path: `/countries/${parent.slug}` },
            { name: c.name, path },
          ]),
          webPageJsonLd({ name: c.h1, description: c.metaDescription, path, dateModified: COUNTRIES_UPDATED, speakable: true }),
          serviceJsonLd({
            name: `Contractor lead finder for ${c.name}`,
            description: c.metaDescription,
            path,
            serviceType: "B2B contractor lead finder software",
            audience: "Marketing agencies, web designers and B2B sellers",
            areaServed: { "@type": "City", name: c.name, containedInPlace: { "@type": "Country", name: parent.name } },
          }),
          faqPageJsonLd(c.faqs, path),
        ]}
      />

      <MarketingSubpageHero
        eyebrow={`${c.name}, ${c.region}`}
        title={c.h1}
        description={`Search trade businesses across ${c.name} and its surrounding areas, with contact details and marketing scores for your agency to act on.`}
        updated={COUNTRIES_UPDATED}
      >
        <HeroChecks items={[c.region, "Owner names", "Labelled emails", "10 free leads"]} />
      </MarketingSubpageHero>

      <SubpageSection tone="soft" eyebrow="Quick answer" title={`How do agencies find contractors in ${c.name}?`}>
        <QuickAnswer>{c.answer}</QuickAnswer>
        <KeyFacts className="mx-auto mt-4 max-w-3xl" />
      </SubpageSection>

      <SubpageSection tone="light" eyebrow="The market" title={`What is the trade market like in ${c.name}?`}>
        <p className="mx-auto max-w-3xl text-[15px] leading-relaxed text-slate-700">{c.market}</p>
      </SubpageSection>

      <SubpageSection tone="tint" eyebrow="Where to search" title={`Which areas of ${c.name} should you search?`}>
        <p className="mx-auto max-w-3xl text-[15px] leading-relaxed text-slate-700">
          Search one area at a time. Smaller searches return tighter lists and make your pitch more local.
        </p>
        <ul className="mx-auto mt-4 flex max-w-4xl flex-wrap justify-center gap-2">
          {c.areas.map((a) => (
            <li key={a} className="rounded-full border border-violet-200 bg-white px-3.5 py-1.5 text-[13.5px] font-medium text-slate-700">
              {a}
            </li>
          ))}
        </ul>
      </SubpageSection>

      <SubpageSection tone="light" eyebrow="Trades" title={`Which trades are worth pitching in ${c.name}?`}>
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

      <SubpageSection tone="soft" eyebrow="Local rules" title={`What licensing and email rules apply in ${c.name}?`}>
        <div className="mx-auto max-w-3xl space-y-3 text-[15px] leading-relaxed text-slate-700">
          <p>{c.localRules}</p>
          <p>
            <span className="font-semibold">{parent.emailLaw.name}.</span> {parent.emailLaw.summary} The{" "}
            <Link href={`/countries/${parent.slug}`} className="font-semibold text-fuchsia-700 hover:underline">
              {parent.name} guide
            </Link>{" "}
            explains the rules and local trade terms in full.
          </p>
        </div>
      </SubpageSection>

      <SubpageSection tone="light" eyebrow="FAQ" title={`Contractors in ${c.name}: common questions`}>
        <FaqList faqs={c.faqs} />
        <p className="mx-auto mt-6 max-w-3xl text-center text-[13.5px] text-slate-600">
          More cities in {parent.inName}:{" "}
          {siblings.map((s, i) => (
            <span key={s.slug}>
              {i > 0 ? ", " : ""}
              <Link href={`/countries/${s.country}/${s.slug}`} className="font-semibold text-fuchsia-700 hover:underline">
                {s.name}
              </Link>
            </span>
          ))}
          . Also see{" "}
          <Link href="/contractor-list" className="font-semibold text-fuchsia-700 hover:underline">
            contractor list
          </Link>{" "}
          and{" "}
          <Link href="/pricing" className="font-semibold text-fuchsia-700 hover:underline">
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
