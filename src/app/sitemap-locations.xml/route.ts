import { seoBaseUrl } from "@/lib/seo";
import { LOCATIONS_UPDATED } from "@/lib/page-dates";
import { US_CITIES, US_CITIES_UPDATED, usCityPath } from "@/lib/us-cities";

export const dynamic = "force-static";

/** Location pages: the /locations hub and the US city guides (state pages are noindex, see city page plan). */
export async function GET() {
  const base = seoBaseUrl();
  const paths: Array<[string, string, string]> = [
    ["/locations", LOCATIONS_UPDATED, "0.85"],
    ...US_CITIES.map((c): [string, string, string] => [usCityPath(c), US_CITIES_UPDATED, "0.7"]),
  ];
  const urls = paths
    .map(
      ([p, lastmod, priority]) => `  <url>
    <loc>${base}${p}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>${priority}</priority>
  </url>`,
    )
    .join("\n");
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`, {
    headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "public, max-age=86400, s-maxage=86400" },
  });
}
