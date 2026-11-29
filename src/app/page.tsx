import type { Metadata } from "next";
import { MarketingPage } from "@/components/marketing/marketing-page";
import { getMarketingPlansLive } from "@/components/marketing/marketing-plans-data";
import {
  JsonLd,
  faqPageJsonLd,
  organizationJsonLd,
  softwareApplicationJsonLd,
  websiteJsonLd,
  speakablePageJsonLd,
} from "@/components/seo/json-ld";
import { SEO, buildMetadata } from "@/lib/seo";
import { BLOG_POSTS } from "@/lib/blog-content";

export const metadata: Metadata = buildMetadata({
  title: SEO.defaultTitle,
  description: SEO.defaultDescription,
  path: "/",
});

/** Live admin prices — do not prerender at build (DB not available on Railway). */
export const dynamic = "force-dynamic";

export default async function RootPage() {
  const plans = await getMarketingPlansLive();
  // Newest guides first, so each new post is one click from the most-crawled page.
  const latestGuides = [...BLOG_POSTS]
    .sort((a, b) => b.publishedDate.localeCompare(a.publishedDate))
    .slice(0, 6)
    .map((p) => ({ slug: p.slug, title: p.title, summary: p.summary }));
  // Logged-in users can still visit the marketing homepage; header shows Dashboard.
  return (
    <>
      <JsonLd data={organizationJsonLd()} />
      <JsonLd data={websiteJsonLd()} />
      <JsonLd data={softwareApplicationJsonLd()} />
      <JsonLd data={faqPageJsonLd()} />
      <JsonLd data={speakablePageJsonLd({ name: "Contractor Leads", path: "/" })} />
      <MarketingPage plans={plans} latestGuides={latestGuides} />
    </>
  );
}
