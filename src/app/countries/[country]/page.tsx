import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { HiOutlineArrowRight } from "react-icons/hi2";
import { MarketingSiteShell, MarketingSubpageHero } from "@/components/marketing/marketing-site-shell";
import { SubpageCtaBand, SubpageLinkGrid, SubpageSection } from "@/components/marketing/marketing-subpage";
import { CompareTable, FaqList, HeroChecks, KeyFacts, QuickAnswer } from "@/components/marketing/keyword-page-parts";
import { JsonLd, breadcrumbJsonLd, faqPageJsonLd, serviceJsonLd, webPageJsonLd } from "@/components/seo/json-ld";
import { COUNTRIES_UPDATED, COUNTRY_PAGES, getCountryPage } from "@/lib/countries";
import { COUNTRY_CITIES } from "@/lib/country-cities";
import { TRADE_PAGES, buildMetadata } from "@/lib/seo";

type Params = { params: Promise<{ country: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return COUNTRY_PAGES.map((c) => ({ country: c.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { country } = await params;
  const c = getCountryPage(country);
  if (!c) return {};
  return buildMetadata({
    title: c.titleTag,
    description: c.metaDescription,
    path: `/countries/${c.slug}`,
    keywords: [`contractor leads ${c.short}`, `find contractors in ${c.inName}`, `${c.short} contractor list`, `${c.short} contractor email list`],
  });
}

const STEPS = (inName: string, name: string) => [
  `Choose ${name} as the country in the Lead Finder.`,
  "Pick a trade, using the local word for it, and a city, region or postcode area.",
  "Review the list: each business is marked No website or Website found, with its Google rating, reviews and marketing scores.",
  "Open the leads with a clear gap, check the owner and the email label, and unlock the ones you want. One credit per lead.",
  `Export to CSV, Excel or your CRM, or write outreach that follows the email rules in ${inName}.`,
];

export default async function CountryPage({ params }: Params) {
  const { country } = await params;
  const c = getCountryPage(country);
  if (!c) notFound();
  const path = `/countries/${c.slug}`;
  const cities = COUNTRY_CITIES.filter((x) => x.country === c.slug);
  const others = COUNTRY_PAGES.filter((x) => x.slug !== c.slug);
  const steps = STEPS(c.inName, c.name);

  return (
    <MarketingSiteShell>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Countries", path: "/countries" },
            { name: c.name, path },
          ]),
          webPageJsonLd({ name: c.h1, description: c.metaDescription, path, dateModified: COUNTRIES_UPDATED, speakable: true }),
          serviceJsonLd({
            name: `Contractor lead finder for ${c.inName}`,
            description: c.metaDescription,
            path,
            serviceType: "B2B contractor lead finder software",
            audience: "Marketing agencies, web designers and B2B sellers",
            areaServed: { "@type": "Country", name: c.name },
          }),
          faqPageJsonLd(c.faqs, path),
          {
            "@context": "https://schema.org",
            "@type": "HowTo",
            name: `How to find contractors in ${c.inName}`,
            step: steps.map((text, i) => ({ "@type": "HowToStep", position: i + 1, text })),
          },
        ]}
      />

      <MarketingSubpageHero eyebrow={`Contractor leads: ${c.name}`} title={c.h1} description={c.heroDescription} updated={COUNTRIES_UPDATED}>
        <HeroChecks items={["Any city or region", "Owner names", "Labelled emails", "10 free leads"]} />
      </MarketingSubpageHero>

      <SubpageSection tone="soft" eyebrow="Quick answer" title={`How do agencies find contractors in ${c.inName}?`}>
        <QuickAnswer>{c.answer}</QuickAnswer>
        <KeyFacts className="mx-auto mt-4 max-w-3xl" />
      </SubpageSection>

      <SubpageSection tone="light" eyebrow="Who it is for" title={`Who uses a ${c.short} contractor list?`}>
        <div className="mx-auto max-w-3xl space-y-3 text-[15px] leading-relaxed text-slate-700">
          <p>
            Marketing agencies, web designers and B2B sellers who sell to trade businesses in {c.inName}: websites, SEO,
            ads, software, insurance, tools and supplies. Contractor Leads does not sell customer enquiries to
            tradespeople. It gives you the businesses to pitch.
          </p>
          <p>
            New to selling to trades? Start with{" "}
            <Link href="/businesses-without-websites" className="font-semibold text-fuchsia-700 hover:underline">
              businesses without websites
            </Link>{" "}
            or build a{" "}
            <Link href="/contractor-email-list" className="font-semibold text-fuchsia-700 hover:underline">
              contractor email list
            </Link>
            .
          </p>
        </div>
      </SubpageSection>

      <SubpageSection tone="tint" eyebrow="How it works" title={`How do you build a contractor list in ${c.inName}?`}>
        <ol className="mx-auto max-w-3xl list-decimal space-y-2.5 pl-5 text-[15px] leading-relaxed text-slate-700">
          {steps.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
      </SubpageSection>

      <SubpageSection tone="light" eyebrow="Local wording" title={`What are trades called in ${c.inName}?`}>
        <CompareTable headers={["US term", `In ${c.inName}`]} rows={c.wording.map(([us, local]) => [us, local])} />
        <p className="mx-auto mt-4 max-w-3xl text-[14.5px] leading-relaxed text-slate-600">{c.wordingNote}</p>
      </SubpageSection>

      <SubpageSection tone="soft" eyebrow="Licensing" title={`How are contractors licensed in ${c.inName}?`}>
        <p className="mx-auto max-w-3xl text-[15px] leading-relaxed text-slate-700">{c.licensingIntro}</p>
        <dl className="mx-auto mt-5 grid max-w-4xl gap-3 sm:grid-cols-2">
          {c.regions.map((r) => (
            <div key={r.name} className="rounded-2xl border border-violet-100 bg-white p-5">
              <dt className="text-[15px] font-semibold text-slate-900">{r.name}</dt>
              <dd className="mt-1.5 text-[14px] leading-relaxed text-slate-600">{r.note}</dd>
            </div>
          ))}
        </dl>
        <h3 className="mx-auto mt-8 max-w-3xl font-[family-name:var(--font-display)] text-[17px] font-bold text-slate-900">
          Public registers you can check
        </h3>
        <ul className="mx-auto mt-3 max-w-3xl list-disc space-y-1.5 pl-5 text-[14.5px] leading-relaxed text-slate-700">
          {c.registers.map((r) => (
            <li key={r.name}>
              <span className="font-semibold">{r.name}:</span> {r.use}
            </li>
          ))}
        </ul>
      </SubpageSection>

      <SubpageSection tone="light" eyebrow="Email rules" title={`Is cold email to contractors legal in ${c.inName}?`}>
        <div className="mx-auto max-w-3xl">
          <p className="text-[15px] leading-relaxed text-slate-700">
            <span className="font-semibold">{c.emailLaw.name}.</span> {c.emailLaw.summary}
          </p>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[14.5px] leading-relaxed text-slate-700">
            {c.emailLaw.points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
          <p className="mt-3 text-[13.5px] leading-relaxed text-slate-500">
            This is a summary, not legal advice. Read the guidance from the{" "}
            <a href={c.emailLaw.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-fuchsia-700 hover:underline">
              {c.emailLaw.regulator}
            </a>{" "}
            before you send. For US outreach see our{" "}
            <Link href="/blog/can-spam-cold-email-contractors" className="font-semibold text-fuchsia-700 hover:underline">
              CAN-SPAM guide
            </Link>
            .
          </p>
        </div>
      </SubpageSection>

      <SubpageSection tone="tint" eyebrow="Outreach" title={`What should you know before you pitch in ${c.inName}?`}>
        <ul className="mx-auto max-w-3xl list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-slate-700">
          {c.outreach.map((o) => (
            <li key={o}>{o}</li>
          ))}
        </ul>
      </SubpageSection>

      {cities.length ? (
        <SubpageSection tone="light" eyebrow="Cities" title={`Which cities in ${c.inName} can you search?`}>
          <p className="mx-auto mb-5 max-w-3xl text-center text-[14.5px] text-slate-600">
            Any city, town or region works in the Lead Finder. These guides cover the largest markets.
          </p>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {cities.map((city) => (
              <Link
                key={city.slug}
                href={`/countries/${c.slug}/${city.slug}`}
                className="group flex items-center justify-between rounded-2xl border border-violet-100 bg-white px-4 py-3.5 text-[14.5px] font-semibold text-slate-800 shadow-sm transition hover:border-fuchsia-300 hover:shadow-md"
              >
                <span>
                  Contractors in {city.name}
                  <span className="block text-[12.5px] font-normal text-slate-500">{city.region}</span>
                </span>
                <HiOutlineArrowRight className="h-4 w-4 text-fuchsia-600 transition group-hover:translate-x-0.5" aria-hidden />
              </Link>
            ))}
          </div>
        </SubpageSection>
      ) : null}

      <SubpageSection tone="soft" eyebrow="Trades" title="Which trades can you search?">
        <SubpageLinkGrid items={TRADE_PAGES.map((t) => ({ href: `/industries/${t.slug}`, label: t.name }))} columns={4} />
        <p className="mt-5 text-center text-[13.5px] text-slate-600">
          Other countries:{" "}
          <Link href="/locations" className="font-semibold text-fuchsia-700 hover:underline">
            United States
          </Link>
          {others.map((o) => (
            <span key={o.slug}>
              ,{" "}
              <Link href={`/countries/${o.slug}`} className="font-semibold text-fuchsia-700 hover:underline">
                {o.name}
              </Link>
            </span>
          ))}
          . See{" "}
          <Link href="/pricing" className="font-semibold text-fuchsia-700 hover:underline">
            pricing
          </Link>
          .
        </p>
      </SubpageSection>

      <SubpageSection tone="light" eyebrow="FAQ" title={`Contractor leads in ${c.inName}: common questions`}>
        <FaqList faqs={c.faqs} />
        <p className="mx-auto mt-5 max-w-3xl text-[12.5px] leading-relaxed text-slate-500">
          Sources:{" "}
          {c.sources.map((s, i) => (
            <span key={s.url + s.label}>
              {i > 0 ? "; " : ""}
              <a href={s.url} target="_blank" rel="noopener noreferrer" className="underline hover:text-fuchsia-700">
                {s.label}
              </a>
            </span>
          ))}
          .
        </p>
      </SubpageSection>

      <SubpageCtaBand
        title={`Find your first 10 contractors in ${c.inName} free`}
        description="Pick a trade and a city, see who has a marketing gap, and reach the owner."
        primaryLabel="Start free"
        secondaryHref="/pricing"
        secondaryLabel="View plans"
        note="10 free leads · No credit card required"
      />
    </MarketingSiteShell>
  );
}
