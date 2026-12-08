import { seoBaseUrl } from "@/lib/seo";
import {
  ALTERNATIVES_DEFAULT_UPDATED,
  LOCATIONS_UPDATED,
  PAGE_UPDATED,
  TOOLS_UPDATED,
  TRADE_HUB_DEFAULT_UPDATED,
  TRADE_HUB_UPDATED,
} from "@/lib/page-dates";
import { COUNTRIES_UPDATED } from "@/lib/countries";
import { BLOG_POSTS } from "@/lib/blog-content";
import { ACADEMY_ARTICLES, NOINDEX_HELP_SLUGS } from "@/lib/academy-content";
import { ALTERNATIVES } from "@/lib/alternatives-content";

export const dynamic = "force-static";

/** Newest ISO date (YYYY-MM-DD) in the list. */
function newest(dates: Array<string | undefined>): string {
  return dates.filter((d): d is string => !!d).sort().at(-1) ?? "2026-11-03";
}

/**
 * Each child sitemap reports the newest lastmod of the URLs it lists, so Google re-reads a
 * child sitemap as soon as a page in it changes (a fixed date hid new guides and pages).
 */
export async function GET() {
  const base = seoBaseUrl();
  const children: Array<[string, string]> = [
    ["sitemap-core.xml", newest(Object.values(PAGE_UPDATED))],
    ["sitemap-industries.xml", newest([TRADE_HUB_DEFAULT_UPDATED, ...Object.values(TRADE_HUB_UPDATED)])],
    ["sitemap-locations.xml", LOCATIONS_UPDATED],
    ["sitemap-countries.xml", COUNTRIES_UPDATED],
    ["sitemap-tools.xml", TOOLS_UPDATED],
    ["sitemap-help.xml", newest(ACADEMY_ARTICLES.filter((a) => !NOINDEX_HELP_SLUGS.has(a.slug)).map((a) => a.updatedAt))],
    ["sitemap-blog.xml", newest(BLOG_POSTS.map((p) => p.updatedDate))],
    ["sitemap-compare.xml", newest([ALTERNATIVES_DEFAULT_UPDATED, ...ALTERNATIVES.map((a) => a.updatedDate)])],
    ["sitemap-legacy.xml", "2026-11-16"],
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${children
  .map(
    ([file, lastmod]) => `  <sitemap>
    <loc>${base}/${file}</loc>
    <lastmod>${lastmod}</lastmod>
  </sitemap>`,
  )
  .join("\n")}
</sitemapindex>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=86400, s-maxage=86400",
    },
  });
}
