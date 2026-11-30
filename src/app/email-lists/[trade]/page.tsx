import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LandingPageView, landingMetadata } from "@/components/marketing/landing-page";
import { JsonLd, webPageJsonLd } from "@/components/seo/json-ld";
import { EMAIL_LIST_TRADES } from "@/lib/email-list-pages";
import { getLandingPage } from "@/lib/landing-pages";
import { pageUpdated } from "@/lib/page-dates";

type Params = { params: Promise<{ trade: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return EMAIL_LIST_TRADES.map((t) => ({ trade: t.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { trade } = await params;
  return landingMetadata(`email-lists/${trade}`);
}

export default async function Page({ params }: Params) {
  const { trade } = await params;
  if (!EMAIL_LIST_TRADES.some((t) => t.slug === trade)) notFound();
  const slug = `email-lists/${trade}`;
  const page = getLandingPage(slug);
  if (!page) notFound();
  const path = `/${slug}`;
  return (
    <>
      {/* Same @id as the page's WebPage node: adds description and dateModified to it. */}
      <JsonLd
        data={webPageJsonLd({
          name: page.h1,
          description: page.metaDescription,
          path,
          dateModified: pageUpdated(path),
        })}
      />
      {/* aeo: visible "Updated <Month Year>" line under the H1 and the plan pricing line under the quick answer. */}
      <LandingPageView slug={slug} aeo />
    </>
  );
}
