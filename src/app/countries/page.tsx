import type { Metadata } from "next";
import Link from "next/link";
import { HiOutlineArrowRight } from "react-icons/hi2";
import { MarketingSiteShell, MarketingSubpageHero } from "@/components/marketing/marketing-site-shell";
import { SubpageCtaBand, SubpageSection } from "@/components/marketing/marketing-subpage";
import { FaqList, HeroChecks, KeyFacts, QuickAnswer } from "@/components/marketing/keyword-page-parts";
import { JsonLd, breadcrumbJsonLd, faqPageJsonLd, webPageJsonLd } from "@/components/seo/json-ld";
import { COUNTRIES_UPDATED, COUNTRY_PAGES } from "@/lib/countries";
import { COUNTRY_CITIES } from "@/lib/country-cities";
import { buildMetadata } from "@/lib/seo";

const PATH = "/countries";

export const metadata: Metadata = buildMetadata({
  title: "Contractor Leads by Country: US, UK, Canada, Australia",
  description:
    "Find contractors and trade businesses in the US, UK, Canada, Australia and New Zealand. One tool for agencies, with local trade terms and email rules.",
  path: PATH,
  keywords: ["contractor leads by country", "international contractor leads", "uk contractor leads", "australia tradie leads", "canada contractor leads"],
});

const FAQS = [
  {
    q: "Which countries does Contractor Leads cover?",
    a: "The Lead Finder searches five countries: the United States, the United Kingdom, Canada, Australia and New Zealand. You pick the country, then a trade and a city, region, state or province, and the businesses come from live Google data for that area.",
  },
  {
    q: "Is the price different outside the United States?",
    a: "No. Pricing is the same in every country: one credit per lead, plans from $19.99 a month for 750 credits, billed in US dollars. Your first 10 leads are free and need no credit card.",
  },
  {
    q: "Are the email rules the same in every country?",
    a: "No. The US follows CAN-SPAM, which allows business cold email with an opt-out. Canada, Australia and New Zealand require consent, which can be implied or inferred in some business cases, and the UK treats sole traders differently from limited companies. Each country page explains the rule and links to the regulator.",
  },
  {
    q: "Can I search more than one country at once?",
    a: "Yes. The Lead Finder has an Any country option that runs a country-wide search across all five supported countries. Most agencies get better lists by choosing one country and one city at a time.",
  },
];

export default function CountriesHubPage() {
  return (
    <MarketingSiteShell>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Countries", path: PATH },
          ]),
          webPageJsonLd({
            type: "CollectionPage",
            name: "Contractor leads by country",
            description: "Country and city pages for finding contractors and trade businesses in the US, UK, Canada, Australia and New Zealand.",
            path: PATH,
            dateModified: COUNTRIES_UPDATED,
            speakable: true,
          }),
          faqPageJsonLd(FAQS, PATH),
        ]}
      />
      <MarketingSubpageHero
        eyebrow="Countries"
        title="Contractor leads by country"
        description="Find contractors and trade businesses to sell to in five countries. Each country page covers local trade terms, licensing and the email rules that apply."
        updated={COUNTRIES_UPDATED}
      >
        <HeroChecks items={["5 countries", "Local trade terms", "Email rules explained", "10 free leads"]} />
      </MarketingSubpageHero>

      <SubpageSection tone="soft" eyebrow="Quick answer" title="Where can agencies find contractor leads outside the US?">
        <QuickAnswer>
          Contractor Leads searches live Google data in the United States, the United Kingdom, Canada, Australia and New
          Zealand. Choose a country, a trade and a city, and each business comes back marked No website or Website found,
          with the owner where it can be matched and a labelled email. The country pages below explain local wording and
          email law.
        </QuickAnswer>
        <KeyFacts className="mx-auto mt-4 max-w-3xl" />
      </SubpageSection>

      <SubpageSection tone="light" eyebrow="Countries" title="Choose a country">
        <div className="grid gap-4 sm:grid-cols-2">
          <Link
            href="/locations"
            className="group rounded-3xl border border-violet-100 bg-white p-6 shadow-sm transition hover:border-fuchsia-300 hover:shadow-md"
          >
            <h3 className="font-[family-name:var(--font-display)] text-[19px] font-bold text-slate-900">United States</h3>
            <p className="mt-2 text-[14.5px] leading-relaxed text-slate-600">
              All 50 states, with trade demand and the largest markets in each one.
            </p>
            <span className="mt-3 inline-flex items-center gap-1.5 text-[14px] font-semibold text-fuchsia-700">
              Contractor leads by state <HiOutlineArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" aria-hidden />
            </span>
          </Link>
          {COUNTRY_PAGES.map((c) => {
            const cities = COUNTRY_CITIES.filter((x) => x.country === c.slug);
            return (
              <div key={c.slug} className="rounded-3xl border border-violet-100 bg-white p-6 shadow-sm">
                <h3 className="font-[family-name:var(--font-display)] text-[19px] font-bold text-slate-900">
                  <Link href={`/countries/${c.slug}`} className="hover:text-fuchsia-700">
                    {c.name}
                  </Link>
                </h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-slate-600">{c.licensingIntro}</p>
                <p className="mt-3 text-[13.5px] leading-relaxed text-slate-600">
                  {cities.map((city, i) => (
                    <span key={city.slug}>
                      {i > 0 ? ", " : ""}
                      <Link href={`/countries/${c.slug}/${city.slug}`} className="font-semibold text-fuchsia-700 hover:underline">
                        {city.name}
                      </Link>
                    </span>
                  ))}
                </p>
                <Link
                  href={`/countries/${c.slug}`}
                  className="group mt-3 inline-flex items-center gap-1.5 text-[14px] font-semibold text-fuchsia-700"
                >
                  Find contractors in {c.inName} <HiOutlineArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" aria-hidden />
                </Link>
              </div>
            );
          })}
        </div>
      </SubpageSection>

      <SubpageSection tone="soft" eyebrow="FAQ" title="Contractor leads by country: common questions">
        <FaqList faqs={FAQS} />
      </SubpageSection>

      <SubpageCtaBand
        title="Build your first list in any of five countries"
        description="Pick a country, a trade and a city. Your first 10 leads are free."
        primaryLabel="Start free"
        secondaryHref="/pricing"
        secondaryLabel="View plans"
        note="10 free leads · No credit card required"
      />
    </MarketingSiteShell>
  );
}
