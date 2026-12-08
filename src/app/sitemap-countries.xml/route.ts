import { seoBaseUrl } from "@/lib/seo";
import { COUNTRIES_UPDATED, COUNTRY_PAGES } from "@/lib/countries";
import { COUNTRY_CITIES } from "@/lib/country-cities";

export const dynamic = "force-static";

/** Country hub, country pages and city guides outside the United States. */
export async function GET() {
  const base = seoBaseUrl();
  const paths: Array<[string, string]> = [
    ["/countries", "0.8"],
    ...COUNTRY_PAGES.map((c): [string, string] => [`/countries/${c.slug}`, "0.8"]),
    ...COUNTRY_CITIES.map((c): [string, string] => [`/countries/${c.country}/${c.slug}`, "0.6"]),
  ];
  const urls = paths
    .map(
      ([p, priority]) => `  <url>
    <loc>${base}${p}</loc>
    <lastmod>${COUNTRIES_UPDATED}</lastmod>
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
