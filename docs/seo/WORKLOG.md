# SEO / AEO / GEO work log

One entry per working session: what changed, what was verified, what the data says, what is next.
Only things that were actually done and checked go under "Done". Search Console data lags about 3 days.

## Baseline (Search Console, www.contractorleads.us)

| Window | Impressions | Clicks | Avg. position |
|---|---|---|---|
| 11 Oct – 7 Nov 2026 (28 days) | 215 | 7 | ~72 |
| 7 Aug – 7 Nov 2026 (3 months) | 1,072 | 27 | ~61 |

Daily impressions fell from ~20 in August to ~5 in late October. The intent, metadata,
noindex, location and tool changes went live between 7 and 10 November, so their effect
starts showing in data from about 13 November.

## 2026-11-10

**Data read:** Search Console connected to OpenSEO today (property `https://www.contractorleads.us/`).
- Query "contractor leads" (homeowner intent) is most of the homepage's impressions, at position ~72.
- General contractor state pages are close to page 1 for construction searches: "contractor leads ohio"
  (GC Ohio, pos ~21), "commercial construction leads texas" (pos 19), "construction leads montana" (pos 24),
  "local contractor leads" (pos 10). None of these pages said "construction".
- URL Inspection: home, /industries/roofing, /industries/general-contractors/ohio and
  /blog/how-much-do-contractor-leads-cost are indexed. /pricing and /contractor-email-finder are
  "Discovered – currently not indexed". /industries/roofing/texas is "Crawled – currently not indexed"
  (last crawl 2 Aug, before the rewrite). /locations, /tools and /email-lists are unknown to Google.
- Old /trades/* URLs still collect impressions; verified live they 308-redirect to /industries/*.

**Done (verified locally: build, crawl of 517 sitemap URLs, JSON-LD validation):**
- General contractor hub and all 50 GC state pages now target construction searches:
  title "Find Construction & General Contractor Leads in [State]" (or "Construction Leads in [State]:
  General Contractors" for long names), matching H1, description and keywords.
- Fixed "general contractors companies" wording on the GC hub, the GC state pages' pitch section
  and the state FAQ (also in FAQPage schema): now "general contractors" / "a general contractor".

**Needs the owner (cannot be done from here):**
- Search Console → Sitemaps: submit `sitemap.xml` (index), `sitemap-locations.xml` and `sitemap-tools.xml`.
- Search Console → URL Inspection → Request indexing for /locations, /tools, /email-lists, /pricing,
  /contractor-email-finder (Google allows about 10 a day per property).
- Backlinks and brand mentions need accounts (directories, G2/Capterra, Product Hunt, partner sites).

**Analytics (later on 10 Nov):** the site loads GTM-PCXWCRLQ, but the published container has no
tags (`"tags":[]` in gtm.js), so GA4 was not collecting anything. GA4 G-0GD48CBLXK is now loaded
directly (gtag.js; enhanced measurement covers client-side page changes), with `sign_up` on
registration and `generate_lead` on enterprise bookings. Verified locally: a page view request to
google-analytics.com/g/collect with tid=G-0GD48CBLXK. Owner to do: mark `sign_up` and `generate_lead`
as key events in GA4, and connect the GA4 property in OpenSEO (Integrations) so sessions can read it.

**Next:**
1. Re-read Search Console for the 7–10 Nov changes (first data ~13 Nov); track the GC construction pages.
2. Internal links to /pricing and /contractor-email-finder from indexed, crawled pages (blog, hubs),
   so Google crawls them.
3. Expand the 7 thin help articles or noindex them.
4. Email-list pages for more trades, one at a time, only with trade-specific content.
5. Comparison and "best tool for X" pages for AI answers (GEO), with sources.

## 2026-11-11

**Data read:** Search Console data runs to 8 Nov, so the 7–10 Nov changes are not in it yet
(last 7 days: 42 impressions, 2 clicks). Only two queries in the top 40 for 28 days.
URL Inspection: /locations and /email-lists moved from "unknown" to "Discovered – currently not
indexed" (found via sitemap.xml). /pricing, /contractor-email-finder still "Discovered"; /tools
still unknown; /industries/general-contractors/texas "Crawled – not indexed" (last crawl 8 Aug).
Pages are discovered but not crawled, which points at crawl priority (few strong internal and
external links), not at a technical block.

**Done (verified locally: build, crawl of 510 sitemap URLs, JSON-LD validation, mobile check):**
- Homepage "Most searched" block (high on the most-crawled page): now links /locations, /email-lists
  and /tools from the page body, uses B2B "find" anchors ("Find roofing leads", "Construction leads in
  Ohio"), and no longer links the noindexed /exclusive-contractor-leads.
- 7 thin product help articles (under 500 words) set to noindex, follow and removed from
  sitemap-help.xml (`NOINDEX_HELP_SLUGS` in academy-content.ts). They stay reachable for customers.

**Needs the owner:** unchanged from 10 Nov (submit sitemaps, request indexing, GA4 key events,
GA4 in OpenSEO, backlinks/listings).

**Next:**
1. Read Search Console once data covers 7–10 Nov (from ~13 Nov).
2. Link /pricing, /contractor-email-finder and /tools from the most relevant blog posts in context.
3. Expand one high-intent guide per day with question-based answers (AEO) and sources (GEO).

## 2026-11-11 (afternoon: growth session)

**Data read (Search Console, 6 months to 8 Nov):** /blog ranks better than the homepage for
"contractor leads" (pos ~49 vs ~71) and for "contract leads" (~30). The only agency-intent page query
with impressions outside the trade pages is "businesses with no website" →
/blog/how-to-find-businesses-without-websites (pos 64–91). "Contractor lead management / lead tracking"
(~75 impressions) is contractors looking for a CRM: wrong audience, not targeted.
Competitors in that SERP: short dev.to / Hashnode posts and Apify scraper listings; for trade lists,
Bytescraper city lists, Orbital and Prospeo "roofing email list" pages (we cover these with /email-lists
and state pages).

**Indexing audit (URL Inspection, 20 URLs):** indexed: /industries, hvac, plumbing, electrical,
general-contractors, remodeling hubs, /features, /blog, /about, the no-website guide, cold email,
owner-name, LSA guide, /alternatives. Discovered, not crawled: /blog/google-maps-lead-generation,
/contractor-lead-generation-software (plus /pricing, /contractor-email-finder, /locations, /email-lists).
Unknown to Google: /industries/solar, /google-maps-scraper, /faq, /blog/can-spam-cold-email-contractors,
/tools. All of these return 200, index/follow, self canonical, are in the sitemaps and allowed by
robots.txt: no technical block, crawl priority only. The LSA guide's VideoObject warning in Search
Console is from the 23 Oct crawl; the live page has no video markup any more.

**Page speed (live, from the container):** LCP 1.2–1.6 s on hubs, state pages, guides and pricing;
home 2.6 s; CLS 0. About 1 MB of JavaScript per page; /pricing loads ~660 KB of CSS (about twice the
other pages) — to investigate.

**Done (verified locally: build, crawl of 510 sitemap URLs, JSON-LD, mobile):**
- /blog/how-to-find-businesses-without-websites expanded 914 → 1,635 words: step-by-step Google Maps
  method, false "no website" checks, weak-website signals table, trades to start with, contact details,
  compliance; 2 new FAQs; FTC source; dateModified 11 Nov; new meta description.
- /blog: "How do agencies find contractor leads?" answer and a topic map linking trade hubs, /locations,
  /email-lists, /contractor-email-finder, /tools, /pricing and key guides.
- Contextual auto-links in all guides: "verified emails" → /contractor-email-finder, "10 free leads" →
  /pricing, "cost per job / break-even close rate" → lead cost calculator, "by state" → /locations.

**Needs the owner:** request indexing in Search Console for /industries/solar, /google-maps-scraper,
/faq, /tools, /pricing, /contractor-email-finder, /locations, /email-lists (about 10 a day).

## 2026-11-12

**Data read:** Search Console now runs to 9 Nov. Daily impressions 16 (7 Nov) and 13 (9 Nov) vs ~5/day
in late October; too early to call a trend. Homepage shows at ~95 for "best contractor lead generation
companies", "best lead generation companies for contractors" and "hvac lead generation companies"
(10 impressions); the matching guide /blog/best-contractor-lead-generation-companies is indexed
(crawled 3 Nov) but was not the page Google chose.
/pricing CSS check: /pricing loads the same two stylesheets as /features, so yesterday's "660 KB" was
a measurement artefact (the files fetched twice with and without the deploy query), not a duplicate.

**Done (verified locally: build, crawl of 510 sitemap URLs, JSON-LD, mobile):**
- /blog/best-contractor-lead-generation-companies 1,028 → 1,515 words: pricing models table (pay per
  lead, pay per call, LSAs, agency retainer), HVAC / roofing / plumbing lead vendor section, questions
  to ask before signing, 2 new FAQs (pay-per-call vendors, shared leads), Google LSA source,
  dateModified 12 Nov, "hvac lead generation companies" and "lead vendors for hvac" as keywords.
- Homepage "Most searched" links the guide ("Best contractor lead generation companies"), so Google
  sees the guide as the site's page for that topic; /alternatives (indexed, linked in the footer) left
  the block to make room.

**Needs the owner:** unchanged (Search Console indexing requests, directory listings, Railway bill).

**Next:** Search Console comparison when data covers 10–11 Nov; homepage LCP (2.6 s); one guide a day.

## 2026-11-12 (owner's Ahrefs/Semrush baseline)

**Data read (owner's export, 12 Nov):** Ahrefs DR 7, Semrush Authority Score 2. 904 referring domains,
893 of them auto-generated spam created June–Sept 2026 (not built by us); 9 real. Semrush US: 10
organic keywords (contract leads #19, contractor leads #55, contractors leads #59); 0 AI citations.
Own sites link sitewide: funnelsthatprint.com (788 links), devsynx.com (76).
Real backlinks still point at 5 old WordPress-era URLs that returned 404.

**Done (verified on a local production build):**
- 308 redirects for the 5 old URLs: HVAC marketing → /blog/hvac-marketing-agency, Facebook ads →
  /blog/facebook-ads-for-contractors, electrician marketing → /blog/electrical-contractor-leads,
  plumbing marketing → /blog/plumbing-contractor-leads, /service-packages → /pricing.
- docs/seo/contractorleads_disavow.txt: 893 domains marked Disavow in the export (real links and own
  sites excluded).
- Best-companies guide H2 now "Best HVAC, roofing and plumbing lead generation companies"
  ("best hvac lead generation companies": 320/mo, KD 8 per the export).

**Needs the owner:** upload the disavow file in Google's Disavow Tool and in Bing Webmaster
(Configure My Site → Disavow Links); change the funnelsthatprint.com and devsynx.com sitewide links to
one contextual link each (those sites are not in this repository).

**Keyword targets from the export (agency fit, low difficulty) for the next sessions:**
"business with no websites" 390 / KD 2 (guide expanded 11 Nov); "best hvac lead generation companies"
320 / KD 8 and "hvac lead generation companies" 260 / KD 12 (guide expanded 12 Nov);
"local lead generation" 1,600 / KD 28 and "local lead generation business" 210 / KD 26 (new guide:
starting a local lead generation business for home-service trades); "how to find b2b leads" 260 / KD 20;
"landscaping lead generation services" 110 / KD 26. Contractor-buying-leads terms ("buy hvac leads",
"plumbing leads for sale") stay out of scope: wrong audience for the product.
- Owner uploaded contractorleads_disavow.txt in Google's Disavow Tool on 12 Nov 2026, 13:55 UTC+5
  (property https://www.contractorleads.us/): "893 domains and 0 URLs are disavowed" (screenshot).
  Future backlink exports: compare against this list; add new spam domains to the same file and
  re-upload with "Replace".

## 2026-11-13

**Data read:** Search Console runs to 10 Nov (10 impressions that day; 7–10 Nov: 16, 5, 13, 10). Same
queries as yesterday, all on the homepage at ~85–99 ("best contractor lead generation companies",
"hvac lead generation companies"); the expanded guide was only crawled before its update.

**Done (verified locally: build, crawl of 511 sitemap URLs, JSON-LD, mobile):**
- New guide /blog/local-lead-generation-business ("local lead generation" 1,600/mo KD 28 and "local
  lead generation business" 210/mo KD 26 in the owner's Semrush export; no existing page covered it):
  business models table, choosing a trade and city, building a lead source (with Google Business Profile
  guideline warning), finding contractor buyers, pricing and terms, TCPA/CAN-SPAM consent (one-to-one
  consent rule vacated Jan 2025), 90-day plan, 4 FAQs, 3 sources. 1,389 words.
- Linked from the /blog "Start here" map; auto-link for "local lead generation", "lead generator(s)"
  and "rank and rent" in other guides.

**Needs the owner:** unchanged (Search Console indexing requests, directory listings, own-site links,
Railway bill).

**Next:** "how to find b2b leads" (260/mo, KD 20) as a section or guide aimed at home-service trades;
check whether Google picks the best-companies guide over the homepage once it is recrawled.

## 2026-11-14

**Data read:** Search Console to 11 Nov (5 impressions that day); no new queries. Live site still on the
12 Nov release (dpl bab47c3): the 13 Nov guide is merged but not deployed (Railway past due).

**Done (verified on a local production build):** /llms-full.txt built from site content (268 KB, 54
sections) and linked from /llms.txt; 6 short meta descriptions rewritten (prompt audit: 0 out of range).
Details in SEO_FIX_REPORT.md.

**Needs the owner:** Railway payment and redeploy; CONFIG facts listed in SEO_FIX_REPORT.md.

**Next:** upgrade the 11 near-duplicate trade hubs (avg similarity 0.445) with trade-specific content.

## 2026-11-15

**Data read:** Search Console to 12 Nov. The 11 non-priority trades' state pages (noindexed since
7 Nov) still show a few impressions at positions 90-210; their hubs are indexable.

**Done (verified on a local production build with scripts/seo-audit.mjs):** trade-specific content for
the 11 non-priority hubs (quick answer, buys, timing, searches, pitch mistakes, FAQs). Industries
near-duplicate average 0.445 → 0.331; sitemap lastmod 15 Nov for those hubs.

**Needs the owner:** CONFIG facts in SEO_FIX_REPORT.md; Search Console indexing requests.

**Next:** location pages (near-duplicate 0.388): add state-specific content to bring them under 0.35.

## 2026-11-16

**Data read:** Search Console to 13 Nov: 17 impressions on 13 Nov (highest day since early October;
one day, not yet a trend), all at positions 60-90.

**Done (verified on a local production build with scripts/seo-audit.mjs):** state location pages get
state-specific pitch angles and city searches for their top 3 trades; identical boilerplate removed.
Locations near-duplicate average 0.388 → 0.285. LOCATIONS_UPDATED set to 16 Nov.

**Needs the owner:** CONFIG facts in SEO_FIX_REPORT.md; Search Console indexing requests.

**Next:** Phase 8 (AEO): short answer blocks and question-led headings on the money pages
(/features, /pricing, /contractor-email-finder, /contractor-lead-generation-software).
- 16 Nov (afternoon): metadata pass on all 511 pages and Speakable/short-answer AEO work; details in
  SEO_FIX_REPORT.md. Search Console 28 days: home page still the page shown for "contractor leads"
  (56 impressions, pos ~89), "exclusive contractor leads" (23), "hvac lead generation companies" (14).
- 16 Nov (evening): deep performance diagnosis, `docs/seo/DIAGNOSIS-2026-11-16.md`. Shipped a temporary
  `sitemap-legacy.xml` (37 old /trades URLs still held by Google since 28 Jul). Baseline recorded for
  15 Dec / 15 Jan comparison.
- 16 Nov (night): GEO. New comparison guide /blog/best-email-finder-for-local-businesses (the page type
  AI answers cite for "best tool to find contractor owner emails"; the site had none). Blog tables now
  render [label](/path) links. Audit script skips sitemap-legacy.xml. All sitemap URLs resubmitted to IndexNow.

## 17 Nov 2026

**Data read (Search Console, to 16 Nov):** impressions up to 17-33/day on 13-16 Nov (5-16/day the week
before), almost all on the homepage at position ~89; 0 clicks. New in the last 7 days: "best contractor
lead generation companies" (21 impr., pos 97, homepage), "best lead service for contractors" (6), "leads
for contractors" (5). No query at positions 5-40 with more than 1 impression.
**URL Inspection:** /blog/best-contractor-lead-generation-companies indexed (crawled 3 Nov) and already
linked from the homepage with that exact anchor, so no change made. /pricing, /contractor-email-finder,
/locations/texas still "Discovered"; /industries/roofing/texas still "Crawled - not indexed" (2 Aug);
/trades/remodeling/georgia not recrawled yet (28 Jul), so the legacy sitemap has not been read yet;
/blog/best-email-finder-for-local-businesses unknown to Google (published yesterday).
**Done and verified:** mobile lab performance (Pixel 7, 4x CPU, ~6 Mbps): homepage LCP 1.6-1.9 s in 4 of
5 runs (one cold run 2.7 s), LCP element = hero image, painted ~30 ms after first paint; /pricing,
/industries/roofing/texas and the new guide ~1.1-1.4 s; CLS ≤ 0.043. The "homepage LCP 2.6 s" backlog
item is closed. No page changes today: the data does not support any, and pages changed 9-16 Nov have
not been recrawled.
**Needs the owner:** Search Console "Request indexing" for the 20 URLs in DIAGNOSIS-2026-11-16.md plus
/blog/best-email-finder-for-local-businesses; resubmit sitemap.xml; Bing Webmaster Tools sitemap;
directory listings.
**Next:** check whether Google has fetched sitemap-legacy.xml (/trades URLs recrawled); keep watching
the "best contractor lead generation" query group for the guide to replace the homepage.
- 17 Nov (full SEO/AEO/GEO cycle): live audit of 512 URLs clean (0 errors in every check). OpenSEO has 2
  credits, so no paid keyword or SERP data; keyword work used Search Console and free SERP reads.
  Implemented: /locations gets a 50-state comparison table (largest cities, demand drivers, trades to pitch
  first, linked to each state and trade + state page) and a methodology note; /industries gets an 18-trade
  table (what owners buy first, when they plan marketing). Both built only from state-profiles.ts and
  trade-hub-content.ts. Word count: /locations 440 → ~1,300, /industries 466 → ~1,200. Tables stack on
  mobile (0 px horizontal overflow). Checked and left unchanged: best-companies guide intent, author/
  Organization schema, redirects, 404s, parameter canonicals, robots.txt.
- 17 Nov (GEO, evening): Bing Webmaster API: site verified; Bing crawled /, /pricing, /contractor-email-finder,
  /locations and /blog/best-email-finder-for-local-businesses (16 Nov). Bing performance: 14 impressions, 0
  clicks; several long, AI-style grounding queries show our pages at positions 1-10. Submitted 98 priority URLs
  with SubmitUrlBatch (daily quota 100 → 2) and resubmitted sitemap.xml + 4 child sitemaps (Bing's feed showed
  84 URLs of 512). Added docs/seo/DIRECTORY-LISTINGS.md: ready-to-paste, fact-checked listing copy for G2,
  Capterra, AlternativeTo, Product Hunt, Crunchbase (owner must create the accounts).

## 18 Nov 2026

**Data read:** Search Console 11-17 Nov: 1 click (17 Nov, first since 5 Nov), impressions 11-33/day. The
"best lead generation companies / services / websites for contractors" group (~60 impr. this week) is shown
on the homepage at positions 87-100; the one time Google showed the guide for it, it ranked 7. GA4 (connected
17 Nov, data to 16 Nov): 74 direct sessions, 1 chatgpt.com session (AI assistant), 0 key events.
URL Inspection: /blog/best-email-finder-for-local-businesses unknown → Discovered; /trades/remodeling/georgia
now lists the sitemap as its source but is not recrawled yet (28 Jul); /pricing, /locations still Discovered;
/industries/roofing/texas still Crawled - not indexed (2 Aug).
**Done and verified (local production build, audit 0 errors):** to steer that query group to the guide:
two contextual links from indexed guides (/blog/how-to-get-contractor-leads, /blog/how-much-do-contractor-
leads-cost) with the searched anchors; new FAQ "What are the best lead generation websites for contractors?"
on the guide (FAQPage now 7 questions; facts match the guide's own marketplace section); guide dateModified
18 Nov.
**Needs the owner:** GA4: mark sign_up and generate_lead as key events (current key events are GA4 defaults
the site never sends). Search Console Request indexing for the priority URLs; directory listings
(docs/seo/DIRECTORY-LISTINGS.md).
**Next:** watch whether the guide replaces the homepage for that query group; re-check /trades recrawl.
- 18 Nov (full cycle, afternoon): 90-day Search Console has only 6 query+page rows in positions 1-20
  (all 1-8 impressions); nothing new to optimise there. Two new findings, both fixed:
  1. The 550 trade + state pages of the 11 non-priority trades (noindex since 22 Oct) are still
     "Submitted and indexed": Google last crawled them 15-21 Oct (URL Inspection on 4 samples) and they
     keep appearing at positions 90-210. Added temporary sitemap-removed.xml (550 URLs, lastmod 22 Oct) so
     they are recrawled and dropped. Remove after 31 Jan 2027.
  2. GA4 measured the logged-in app and admin (/email-accounts, /inbox, /campaigns, /admin/customers/<id>
     were the top pages), so marketing reports were mostly product usage and admin customer IDs went to
     Google. GA4 is now disabled on the private sections from robots.txt (shared list in
     lib/private-sections.ts); /register, /login and /ref stay measured. Verified in Chromium: public and
     funnel pages send page_view, app/admin paths send nothing, including client-side navigations.
- 18 Nov (evening), ROOT CAUSE FOUND (owner's Search Console crawl stats, Aug-Nov): "Other file type" =
  9,580 of 12,600 Google crawl requests (76%), HTML only 12%; the examples are Next.js RSC payloads
  (e.g. /locations/california?_rsc=..., /industries/hvac/california?_rsc=...). Google spent three of
  every four crawls on these instead of pages, which is why money pages stayed "Discovered, not crawled"
  and state pages were not recrawled since August. Fix: robots.txt now disallows /*?_rsc= and /*&_rsc=
  for every group (tested with Google matching rules: _rsc URLs blocked; pages, UTM URLs, sitemaps,
  llms.txt allowed). Also: no manual action; host status "robots.txt fetch: high fail rate in the past"
  (likely the late-September drop; owner to expand the row for dates).
- 18 Nov 17:24 UTC (first 12-hour run): baseline recorded in docs/seo/TRACKING.md. No page changes: all
  18 Nov fixes are waiting for Google to recrawl.
- 19 Nov 05:24 UTC run: tracking row added; 100 more URLs to Bing; noindex removal confirmed on 2 samples.
- 19 Nov: honest investigation (docs/seo/INVESTIGATION-2026-11-19.md). Shipped funnel measurement: GA4 cta_click (all /register links) and sign_up_error with reason (free_email/other).
- 19 Nov: new lead page /contractor-list (interactive list builder → /register with the chosen list); footer link, sitemap-core, llms.txt.
- 19 Nov 17:24 UTC run: /contractor-list indexed within hours; homepage positions for 'lead services' queries improved to 51-60.

## 20 Nov 2026: keyword map implementation (contractorleads.us)

Source: owner's keyword map CSV and recovery plan PDF (20 Nov). Shipped in PR #62, live and checked.
- Homepage repositioned to "lead generation for marketing agencies" (title, meta, H1, quick answer).
- /contractor-list retargeted to contractor directory / database / list of contractors.
- New: /contractor-email-list, /businesses-without-websites, /local-business-email-list. /email-lists 308 to /contractor-email-list.
- Homeowner-intent guides 308 to /contractor-list.
- IndexNow: 12 URLs submitted. New URLs added to the Google Indexing API lists.
- Not in this repo: qualifiedleadsx.com, brandscalinghacks.com, funnelsthatprint.com rows of the map.
- Owner tasks from the plan: disavow update (Semrush), G2 / Capterra / Product Hunt / SaaSHub / AlternativeTo listings, Request indexing for the 3 new URLs in Search Console.

## 23 Nov 2026: keyword plan (23 Nov) for contractorleads.us

Rules followed: content/SEO only, no em dashes in new copy, pages changed in the last 7 days only got title/meta/FAQ,
no Google Indexing API.
- / : meta + 5 FAQs (C8). /industries/hvac: 1 FAQ (C9). 6 guide links to the new pages (C10).
- P1 pages (/businesses-without-websites, /contractor-list, /contractor-email-list): already target their keywords
  in title, H1 and FAQ since 20 Nov; left unchanged (7-day rule).
- Not done: homepage comparison/HVAC/exclusive sections (homepage changed 20 Nov; FAQs used instead).
  Footer sister-site links: owner asked not to touch the sitewide footer. Disavow: copied the 12 Nov file
  (893 domains, Google format) to docs/disavow.txt; not uploaded.
- Pre-existing em dashes remain in older card copy (industries, nav, some descriptions): follow-up.

## 23 Nov 2026 (2): page content plan for contractorleads.us

- Pricing fixed everywhere to the checkout config: $19.99 / 750 credits, $49 / 2,500, $99 / 6,000 (C11).
  The plan's "$19" was a placeholder; the confirmed starting price is $19.99.
- All 5 plan pages were changed in the last 7 days, so per the plan only meta and FAQs were updated now (C12).
  Section copy, H1 changes and in-copy internal links are queued in docs/seo/CONTENT-PLAN-2026-11-23.md:
  apply on/after 27 Nov (/, /industries/hvac: 30 Nov).
- Wording adjusted to stay true to the product: there is no "no website" filter (each lead is labelled
  No website / Website found), so "filter by no website" became "look for the No website label";
  "in seconds" became "in one search"; "first list free" clarified as 10 leads; "verified emails on every lead"
  became "where available"; /trades link to be /industries (redirect).
- HVAC hub title kept: the plan's title is 62 characters (limit 60).

## 26 Nov 2026: two-day SEO/AEO/GEO pass, day 1

- Metadata audit of all 165 indexable pages (titles, descriptions, H1s, slugs): no duplicates, all titles <= 60,
  descriptions 139-158, slugs lowercase and hyphenated. Fixed the weak ones:
  - 11 Help Center pages: keyword-first SEO titles (in-app Academy titles unchanged).
  - /features: title "Contractor Leads Features: Lead Finder, AI Scores, Outreach"; H1 now says what the page is
    (was "Contractor prospecting without the five-tab circus").
- Technical: homepage hero text rendered with CSS animation instead of JS (it sat at opacity 0 until hydration).
  Mobile LCP (Moto G4, CPU x4, local): ~0.4-0.6 s warm vs ~4.5-5 s measured live before.
- Copy quality: 196 em dashes removed from public marketing copy and Help articles (owner rule).
- Checked: http -> https www 301, trailing slash / uppercase 308, BreadcrumbList valid, llms-full has no noindexed URLs.
- Found, not changed (owner decision): footer "X in City subscribed to Growth" toast uses a hardcoded fake list
  (footer-live-purchases.tsx, type FakePurchase). Fabricated social proof.
- Day 2 (27 Nov, 7-day rule): /locations/{state} noindex + drop from sitemap + llms.txt.

## 27 Nov 2026 - Two-day pass, day 2 (technical)

- /locations/{state} (50 pages): now `noindex, follow` (7-day rule cleared: template last changed 20 Nov).
  Evidence: 0 Google impressions on any /locations URL in 28 days (31 Oct-27 Nov). Canonicals unchanged.
- /locations hub stays `index, follow`; it still links to all 50 state pages so link equity keeps flowing.
- sitemap-locations.xml now lists only /locations (was 51 URLs).
- public/llms.txt: removed the 10 /locations/{state} links and the /industries/[trade]/[state] pattern line
  (those pages are noindex since the week 1 city plan step), so AI crawlers are not pointed at noindexed URLs.
- Metadata audit re-run on all 115 sitemap pages: 0 issues (title 30-62 chars, description 110-160, one H1,
  no duplicate titles/descriptions/H1s, no em dashes, no noindex URL in the sitemap).
- Sitemap check: 153 URLs across 8 sitemaps; all 200 + indexable except the 38 intentional /trades 308s in the
  temporary legacy sitemap.
- Build, tests (113 passed, 21 skipped) green.
- Content-plan section copy (CONTENT-PLAN-2026-11-23.md) not applied today: those pages changed after 23 Nov.
  Earliest dates by the 7-day rule: /contractor-list and /local-business-email-list 30 Nov;
  /contractor-email-list and /businesses-without-websites 1 Dec; / and /industries/hvac 30 Nov+.
- Live check: /locations/texas serves noindex,follow; sitemap-locations.xml = 1 URL; llms.txt has 0 state links.
  IndexNow: 10 state URLs + sitemap-locations.xml + llms.txt submitted (12).

## 29 Nov 2026 - 7-day rule lifted by the owner; daily blog + landing pages + AEO

- Plan: docs/seo/DAILY-BLOG-PLAN.md (quality rules, daily indexing routine, 30-day calendar). Daily scheduled run at 11:12 UTC.
- 3 new guides (src/lib/blog-posts-daily.ts): /blog/contractor-lead-generation-services (targets the GSC cluster
  "contractor lead generation services / companies", homepage pos ~90), /blog/how-to-find-web-design-clients,
  /blog/cold-email-template-business-without-website.
- Homepage: "Latest prospecting guides" block (6 newest, picked server-side) so each new post is one click from the
  most-crawled page; 3 "most searched" links that pointed to noindexed trade+state pages now go to
  /businesses-without-websites, /contractor-list, /local-business-email-list.
- CONTENT-PLAN-2026-11-23 section copy applied to /, /businesses-without-websites, /contractor-list,
  /contractor-email-list, /industries/hvac (H1s, quick answers, section intros, in-text links).
- AEO blocks on 9 money pages: "Key facts" line built from src/lib/plans.ts, "Updated November 2026" under the H1,
  question H2 + 40-60 word answer where missing.
- llms.txt: today's 3 guides + 1 missing guide added. 21 prose em dashes removed from marketing/blog copy.
- Verified locally: build, tsc, lint (0 errors), tests, 118 sitemap pages with valid titles/descriptions, one H1,
  FAQ schema = visible FAQs, no mobile overflow.

## 30 Nov 2026 - Full SEO/AEO/GEO run (page standard, 6 new pages, technical)

7-day rule respected: pages changed 29 Nov (/, /pricing, the 5 list pages, /industries/hvac, /features 26 Nov) were not edited.

New pages (main keyword, to validate):
| URL | Main keyword |
|---|---|
| /email-lists/landscaping | landscaping email list |
| /email-lists/painting | painting contractor email list |
| /email-lists/cleaning-services | cleaning business email list |
| /email-lists/pest-control | pest control email list |
| /email-lists/flooring | flooring contractor email list |
| /email-lists/concrete | concrete contractor email list |

Upgraded pages (before -> after):
| URL | Title before -> after | Other |
|---|---|---|
| /contractor-lead-generation-software | "Contractor Lead Generation Software: Find B2B Leads" -> "Contractor Lead Generation Software for B2B Prospecting" | 59-word answer, pricing section from plans.ts, 7 FAQs (wrong 2,000/5,000 credit figures fixed to 2,500/6,000), Updated line, WebPage dateModified |
| /apollo-alternative | "Apollo.io Alternative to Find Local Contractor Leads" -> "Apollo Alternative for Local Contractor Prospecting" | H1 now contains "Apollo alternative", unsourced claims softened, pipeline stages corrected to New/Contacted/Qualified/Closed, 7 FAQs |
| /email-lists/roofing, /email-lists/hvac | unchanged titles | 7 FAQs each, links to roofing SEO and HVAC agency guides |
| All 13 /email-lists pages (template) | unchanged titles | question H2s, numbered steps, pricing section from plans.ts, Updated line, sibling links |
| /blog/best-contractor-lead-generation-companies | title kept | 59-word answer, numbered "how to choose", question H2s, 7 FAQs, link to /contractor-lead-generation-software |
| /blog/how-much-do-contractor-leads-cost | title kept | 60-word answer, cost-per-lead steps, 6 FAQs, link to /contractor-lead-generation-software |
| /blog/plumbing-contractor-leads | title kept | 59-word answer, buy vs build table, 6 FAQs, link to /email-lists/plumbing |

Technical:
- 11 meta descriptions over 155 chars shortened (industries hub, enterprise booking, 2 trade hubs via template, 5 help articles, 2 guides). /local-business-email-list (158) left: edited 29 Nov.
- Organization + WebSite schema now on every page (root layout, shared @id).
- llms-full.txt now includes pricing and every live landing and email-list page; llms.txt lists the 6 new pages.
- Checked: all 8 named crawlers get 200 and identical HTML; robots.txt allows them; 404 and account pages are noindex.
- Crawl after changes: 124 sitemap URLs, 0 broken links, 0 redirect chains, one H1 everywhere, FAQ schema = visible text, no mobile/desktop overflow.
Not changed (needs owner): homepage "Trusted by" logo strip (10 unnamed logos, one is a German pediatric practice); cannot verify they are customers.

## 30 Nov 2026 - Daily blog (day 4)

- New guide: /blog/how-to-find-businesses-with-bad-websites ("How to find businesses with bad websites", web designers and agencies selling redesigns). 1,963 words, 59-word answer, 2 tables, 6 numbered steps, 5 FAQs, sources: PageSpeed Insights, web.dev Core Web Vitals, Lighthouse docs, FTC CAN-SPAM.
- Linked from /blog/how-to-find-businesses-without-websites (weak websites section) and /blog/how-to-get-clients-for-marketing-agency (outbound section); both last changed 23 Nov.
- Added to llms.txt. Verified locally: one H1, title 54, description 151, FAQ schema matches, in /sitemap-blog.xml, /blog and the homepage latest-guides block.
- Yesterday's guides: /blog/contractor-lead-generation-services "Discovered - currently not indexed"; /blog/cold-email-template-business-without-website "unknown to Google".

## 6 Dec 2026 - Real social profiles (owner supplied)

- Organization sameAs (every page) before: linkedin.com/company/contractorleads, youtube.com/@contractorleads, facebook.com/contractorleads (placeholders that were not the real profiles).
  After: LinkedIn /company/contractorleadsus, YouTube @thecontractorleads, Facebook profile.php?id=61596956833259, Instagram contractorleadsusa.
- Footer: LinkedIn, YouTube and Facebook now point to the real profiles; Instagram and the Facebook community group added.
- Blog author box LinkedIn link and About page YouTube link now use the real profiles.
- llms.txt Company section lists all five profiles. The community group is linked but kept out of sameAs (it is a group, not the brand profile).

## 6 Dec 2026 - Audit (claude-seo plugin + Search Console) and sitemap index fix

- Installed the claude-seo plugin (29 skills, 20 agents) and ran its crawler on 200 URLs: all 200 status 200, 0 broken links,
  0 redirect chains, 0 duplicate titles/H1s on indexable pages; 15 thin pages (help articles, legal, /enterprise/book,
  /register variants which canonicalise to /register).
- Bug fixed: /sitemap.xml reported a fixed lastmod (20 Nov) for core, blog, help, industries and compare child sitemaps, so
  Google had no signal that sitemap-blog/-core changed after 20 Nov (guides of 29-30 Nov were "unknown to Google").
  Each child now reports the newest lastmod of its own URLs (core 30 Nov, blog 30 Nov, industries 29 Nov).
- URL Inspection (4 of 9 key pages indexed): indexed /contractor-list, /businesses-without-websites,
  /email-lists/landscaping, /industries/roofing; Discovered not indexed /pricing, /apollo-alternative,
  /blog/google-maps-lead-generation; unknown /contractor-lead-generation-software, /blog/how-to-find-web-design-clients.

## 8 Dec 2026 - International expansion, phase 1 (owner request)

- New section /countries: hub + 4 country pages (United Kingdom, Australia, Canada, New Zealand) + 18 city guides
  (London, Manchester, Birmingham, Glasgow, Leeds; Sydney, Melbourne, Brisbane, Perth, Adelaide; Toronto, Vancouver,
  Calgary, Montreal, Ottawa; Auckland, Wellington, Christchurch). 23 URLs in the new sitemap-countries.xml.
- Only countries the Lead Finder searches (TIER_ONE_COUNTRIES). Germany and UAE NOT built: the product cannot search
  them yet, so a page would promise something the app does not do. Needs a product decision first.
- Each country page: direct answer, who it is for, 5 numbered steps (HowTo schema), local trade wording table, licensing by
  region, public registers, email law summary with regulator link, outreach notes, city links, 6 FAQs, Service schema with
  areaServed. City pages: market, areas to search, 4 trades with city-specific reasons, local rules, 4 FAQs.
- No statistics or market sizes. Regulator URLs are official home pages; they could not be fetched from the build
  environment (network policy), so they need a manual click-check.
- Linked from /locations, the homepage "most searched" list and llms.txt. Hub and country pages are index,follow.
- Verified locally: build, tsc, lint, tests, one H1, valid JSON-LD, no overflow on phone or desktop, 148 sitemap pages pass.

## 9 Dec 2026 - SEO Fix Plan of 9 Dec (owner PDF), Fix 1 + Option B

Decision 1: Option B applied (agencies who want contractor data). It matches the product; Option A (selling homeowner
leads to contractors) would need claims the product cannot support, so no Option A page was built.

Fix 1, clean the index:
- sitemap-legacy.xml removed (38 /trades URLs that redirect). Sitemap now holds only final, indexable 200 URLs (151).
- Trade + state pages: 897 stay noindex,follow with self-canonical. Kept indexable and added to the sitemap, because they
  are the only three with Google clicks since 24 Jul: /industries/general-contractors/ohio (24 impr., 1 click),
  /industries/general-contractors/kansas (1 click), /industries/cleaning-services/minnesota (1 click).
- robots.txt checked: only app paths and ?_rsc= fetches are blocked, no public page.

Fix 2, key pages (before -> after):
| Page | Title | Description / H1 |
|---|---|---|
| / | "Lead Generation for Marketing Agencies / Contractor Leads" -> "Contractor Leads Database: Find Local Business Leads" | H1 "Lead generation for marketing agencies, scored and ready to pitch." -> "Contractor leads database for agencies, scored and ready to pitch." |
| /industries | "Find Contractor Leads by Trade: Roofing, HVAC, Plumbing" -> "Contractor Leads by Trade: Roofing, HVAC, Plumbing, Solar" | Description from the plan, with "real business counts" replaced (the page shows none); H1 "Contractor leads by trade: a list of contractors for every vertical" |
| /contractor-email-list (the email-lists hub) | unchanged | Brief applied: pricing and export section, how agencies use the lists, 4 new FAQs (accuracy, freshness, state/city filter, CSV), SoftwareApplication + Offer schema, keywords list of contractors / b2b leads database |
| /blog/how-to-get-clients-for-marketing-agency | unchanged | Description and keyword retargeted to "how to find clients for marketing agency" (no duplicate guide) |
| /local-business-email-list | unchanged | Description 158 -> 147 chars |

Not built, with reason: /google-maps-scraper-alternative (the existing /google-maps-scraper page already targets the
keyword); sample rows and a verification rate on the hub (no real published figures); /email-lists as a separate hub
(it 308s to /contractor-email-list by the 20 Nov keyword plan).
Internal links: the 3 kept state pages are linked from the homepage, /locations and their trade hubs.
Verified locally: build, tsc, lint, tests, 151 sitemap URLs all 200 + indexable, one H1, no overflow.
- /register (and its query-string variants): noindex,follow; long dash removed from its title.

## 11 Dec 2026 - US city guides (30 metros) and location indexing

Why: over the last 3 months, the only searches where the site ranks inside the top 40 with a location in the query are
state pages (contractor leads ohio 19, electrical marketing louisiana 16, commercial construction leads texas 19,
construction leads montana 24, new hampshire roofing contractor 35). Head terms sit near position 90.

New pages (31):
- 30 city guides at /locations/{state}/{city}: Houston, Dallas, San Antonio, Austin, Fort Worth, Miami, Tampa, Orlando,
  Jacksonville, Atlanta, Los Angeles, San Diego, San Francisco, San Jose, Sacramento, Phoenix, Las Vegas, Denver, Seattle,
  Portland, New York City, Chicago, Philadelphia, Boston, Charlotte, Nashville, Columbus, Detroit, Minneapolis, Indianapolis.
  Each is written by hand for that city (about 1,100 words of unique copy): quick answer, market, 10 to 14 areas to search,
  four first searches, four trades with local reasons, seasonal timing, who licenses contractors, five FAQs.
  No populations, counts, prices or results are stated. Schema: BreadcrumbList, WebPage, Service (areaServed City), FAQPage.
- /blog/contractor-leads-by-city: step-by-step guide that links the city guides (hub and spoke).

Changed pages:
- /locations: new "Contractor leads by city" section linking all 30 guides, plus links to five more state lists.
- /locations/{state} (16 states): "City guides" block linking that state's guides.
- Homepage popular links: four city guides and the by-city guide.
- Trade + state pages made indexable again and added to the sitemap, because Google showed them for a state search:
  general-contractors/texas, general-contractors/montana, electrical/louisiana, roofing/new-hampshire, remodeling/north-carolina.
- sitemap-locations.xml: 1 -> 31 URLs. sitemap-industries.xml: 21 -> 26 URLs. llms.txt: city guides listed.

Verified locally: build, tsc, tests (113 pass), 187 sitemap URLs all 200 and indexable, one H1 each, FAQ schema matches
visible text, no duplicate titles or descriptions, no long dashes, no overflow on phone or desktop.

## 15 Dec 2026 - Daily run 1: trade email-list pages and homepage links

Why: in the last 28 days the site had about 3,000 Google impressions, about 98% on the homepage at position 90 for
"contractor lead generation" searches (the wrong audience). The trade email-list pages rank 1 to 9 when shown but had
1 to 5 impressions each, /email-lists/roofing was "Discovered, currently not indexed", and the homepage had no link to
any trade email-list page.

Changed (13 pages share one template):
- Titles: "{Trade} Email List: Find Verified Contacts" -> "{Trade} Email List by City and State" (roofing, HVAC,
  plumbing, electrical, solar, general contractors, remodeling). "... Verified Owner Contacts" -> "... Owner Contacts by
  Area" or "by City or State" (landscaping, painting, cleaning, pest control, flooring, concrete). Reason: match how buyers
  search (trade + email list + place) and stop claiming every contact is verified, which the product cannot prove.
- Descriptions: "every email verified" and "verified emails" -> "each email checked" and "checked emails", the wording the
  newer six pages already used.
- H1: "{Trade} email list, built fresh and verified" -> "{Trade} email list, built fresh from live data".
- Homepage popular links: added the roofing, HVAC, plumbing and electrical email-list pages.

Checked, not changed: /pricing (title and description fine, no retired features mentioned; still not indexed, owner
should request indexing). /apollo-alternative exists at the root; /alternatives/apollo-alternative never existed.

Owner actions still open: mark sign_up as a key event in Google Analytics; approve directory listings; Hostinger
sending block.

### 15 Dec 2026, second batch: stop hubs linking to noindexed state pages

Why: of 30 URLs inspected today, 12 were indexed, 10 were "Discovered, currently not indexed" (pricing, the roofing,
HVAC, plumbing and electrical email lists, apollo-alternative, google-maps-scraper, lead generation software, countries,
two guides) and 8 were "URL is unknown to Google" (/locations, two city guides, /faq, /contractor-email-finder,
outscraper-alternative). All return 200, index,follow, self-canonical and are in the sitemap, so this is crawl demand,
not a technical block. Meanwhile each trade hub linked 50 noindexed trade + state pages and /locations linked 157.

Changed:
- /industries/{trade} (priority trades): the "by state" grid of 50 links now lists only indexable trade + state pages
  for that trade, 15 city guides and /locations. Section title "by state" -> "by city and state".
- /locations: trade names in the state table link to the trade hub unless that trade + state page is indexable.
- The noindexed pages still exist and are still reachable from /locations/{state}.

Expected effect: Googlebot spends fewer visits on pages it may not index. This is a likely contributor, not a proven cause.

## 16 Dec 2026 - Daily run 2: stop advertising retired tools, fix "verified" wording

Numbers (16 Nov to 13 Dec, Search Console): 3,098 impressions, 3 clicks, average position about 89. Baseline on
15 Dec was about 3,000 impressions, 3 clicks, position about 90. No real change yet, which is expected one day after
the first batch.

Index check (10 URLs): / and /alternatives indexed. /pricing, /email-lists/roofing, /email-lists/hvac,
/apollo-alternative, /google-maps-scraper are still "Discovered, currently not indexed". /locations and /faq moved
from "URL is unknown to Google" to "Discovered, currently not indexed". /contractor-email-finder is still unknown.
Google's last homepage crawl was 5 Dec, so it has not yet seen the 15 Dec changes.

Why this batch: the features page, the FAQ and several descriptions still sold email and SMS sending, Outreach
Studio, the $15.50 Messaging add-on, Meta ads intel, the pipeline CRM and the AI assistant. All of those were retired
from the product. A buyer who signs up for them finds they are gone, and the same text is in the FAQ schema that AI
assistants read.

Changed:
- /features: title "... Lead Finder, AI Scores, Outreach" -> "... Lead Finder, Owner Data, Export". Description, hero,
  short answer, steps, comparison table and FAQ rewritten to the product as it is: search, Hot/Warm/Nurture tiers, owner
  lookup, email ownership check, Email Verifier, Bulk Email Finder, CSV and Excel export, segments, integrations, team
  seats. "Step 3: Reach out" became "Step 3: Check".
- /faq: title "... Email and Affiliates" -> "... Exports and Affiliates". "Does Contractor Leads send emails for me?"
  now answers no. Removed the Gmail threading and Outreach Studio questions; added how email ownership is checked.
  Removed the Messaging add-on price and "client reports".
- Descriptions, "verified emails" -> "checked emails" and retired claims removed: homepage, /google-maps-scraper,
  /contractor-lead-generation-software, /contractor-email-finder (title too: "... Find Owner Emails, Verified" ->
  "... Find Owner Emails by Trade"), /alternatives/hunter-alternative, /alternatives/outscraper-alternative.
- Homepage hero line and the site-wide organization description no longer mention outreach scripts.
- Site-wide product schema: removed Meta Ads Intel, Outreach Studio, mailbox warmup and Pipeline CRM from the feature
  list; added Bulk Email Finder and saved leads and segments.

Not done, for later runs: body copy on the homepage and the other alternatives pages (PhantomBuster, UpLead, Prospeo)
still mentions outreach; /sms-marketing-for-contractors and /contractor-crm describe retired tools and need an owner
decision (rewrite or redirect); /locations state descriptions still say "verified emails".

## 17 Dec 2026 - Full SEO investigation with live data
- Pulled live GSC (28d): ~3,200 impressions, 2 clicks, homepage absorbs 3,137 at avg position 89.9. All demand queries (contractor lead generation 420 imp, contractor leads 245, lead generation for contractors 234) sit at position 77-99, zero clicks. Striking-distance band (pos 5-20) is empty.
- Live index inspection: /contractor-list indexed; /pricing, /contractor-lead-generation-software, /apollo-alternative, /email-lists/roofing, /locations/texas/houston = Discovered-not-indexed; /contractor-email-finder = unknown to Google; /industries/roofing/texas = Crawled-not-indexed (last crawl 2 Aug).
- GA4: 0 key events in 28 days across all channels (no conversion tracking).
- Sitemap: 187 URLs across 8 children. Not bloated; no pruning needed.
- Verified on-page/technical/schema/internal-linking/sitemap are already complete and correct. Homepage links to all money pages (30-link cluster); /pricing linked from 39 files yet not indexed -> proves internal linking is not the blocker.
- Conclusion: bottleneck is domain authority (near-zero backlinks) + Google rationing index budget. Fixed by links + time + Request Indexing, not code.
- Actions taken: submitted 10 money-page URLs to IndexNow (Bing/Yandex). Wrote SEO-OVERHAUL-REPORT-2026-12-17.md (full deliverable: data, keyword->URL map, competitor framing, backlink plan ref, 90-day roadmap, KPIs, owner action list).
- No code change this session (none would move rankings; on-page already done). CLS fix shipped prior day remains live.

## 17 Dec 2026 - Comparison pages: retired outreach claims removed

Reason: all nine /alternatives pages still promoted features that are retired (Outreach Studio, generated cold email, SMS and call scripts, "first email already drafted"). That is an accuracy defect on buyer-intent pages. No new pages, no title changes.

Pages: outscraper, apify-google-maps-scraper, phantombuster, zoominfo, lusha, d7-lead-finder, uplead, hunter and prospeo alternative.

What changed on every page:
- Comparison table: the "Outreach generation" row is removed.
- "Where it falls short" points and switch steps no longer refer to outreach drafts or Outreach Studio. They now refer to the marketing audit, owner names, contact details, CRM push and CSV export.

Meta descriptions, before and after:
- Apify: "...get live contractor data with owner names, AI scores and outreach." to "...get live contractor data with owner names, checked emails and AI scores." (148)
- PhantomBuster: "...live Google data, verified owner names, AI lead scores and outreach scripts." to "...live Google data, owner names, checked emails and AI lead scores, no LinkedIn needed." (151)
- Lusha: "...then get owner names, marketing scores and outreach." to "...then get owner names, checked emails and marketing scores." (154)
- D7 Lead Finder: "Contractor Leads adds AI gap scores, verified owner names, Meta ad status and outreach to local contractor data." to "Contractor Leads adds AI gap scores, owner names, checked emails and Meta ad status for local contractors." (145)
- UpLead: "...owner names, AI lead scores and outreach. 10 free leads." to "...owner names, checked emails and AI lead scores. 10 free leads." (155)
- Prospeo: "...then get owner names, AI lead scores and outreach." to "...then get owner names, checked emails and AI scores." (152)

H1, before and after:
- Prospeo: "The Prospeo alternative built for finding and pitching local contractors" to "The Prospeo alternative built for finding local contractors"

Checked: one H1, title 60 or fewer, description 120 to 155, self canonical and no overflow at 390px and 1280px on all nine pages.

Not done, for later runs:
- /locations state text and the trade hubs still say "verified emails". Hold until the owner confirms the paid data providers are live, because that decides the wording.
- The comparison pages still list "Meta ad status per business". Confirm with the owner whether that feature is still offered.
- /sms-marketing-for-contractors and /contractor-crm still describe retired tools (owner decision: rewrite or redirect).

## 17 Dec 2026 - Parent company and Google Business Profile (owner request)

- The Google Business Profile the owner supplied is named "Vaishali Media Productions LLC" (confirmed by opening the link). It is the parent company's profile, not a Contractor Leads profile.
- Organization schema: added `parentOrganization` (Vaishali Media Productions LLC, alternate name VMPL, New Delhi, IN) with the profile link in its `sameAs`. The profile is not in Contractor Leads' own `sameAs`.
- Footer, registered office block: added a visible link "Vaishali Media Productions LLC on Google" so the schema matches visible content.
- The parent block lives in one constant (`PARENT_COMPANY` in the SEO module) so it can be copied to the owner's other sites.
- Open point for the owner: the site shows the registered office in Sheridan, WY, while the profile is in Rajouri Garden, New Delhi. Both are shown as they are; nothing was changed.

## 18 Dec 2026

Pages: /contractor-list, /industries

- Why: both hubs are indexed and rank well (contractor-list avg position 2.7, industries 5.8) but linked none of the per-trade email list pages. Several of those pages are still unknown to Google.
- Change: added a "Contractor email lists by trade" section to both hubs linking all 13 trade email list pages.
- Change: contractor-list copy now says "checked emails" in the meta description, schema description, hero and CTA.
- Checks: one H1, titles 55 and 57 chars, descriptions 145 and 142 chars, self canonical, no overflow at 390px.
- Owner decision: keep both addresses (Sheridan WY registered office, New Delhi parent). No change made.
- GSC 28 days (18 Nov to 15 Dec): about 3,300 impressions, 3 clicks, homepage avg position about 90. Previous run: about 3,200 impressions, 2 clicks.
- Not indexed yet: /pricing, /contractor-email-finder, /contractor-lead-generation-software (discovered, not indexed); /apollo-alternative, /email-lists/roofing (unknown to Google).

## 19 Dec 2026

Pages: /local-business-email-list, /features

- Why: both pages are indexed (local-business-email-list avg position 46.5 for "email listings for businesses", features avg position 26) but linked none of the trade email list pages. Google still has /email-lists/roofing, /hvac and /plumbing as "Discovered, currently not indexed".
- Change: /local-business-email-list gets a "Contractor email lists by trade" section linking all 13 trade email lists. /features gets an "Email lists by trade" row under the trades list.
- Title, before and after: "Local Business Email List: Verified B2B Emails by City" to "Local Business Email List: Checked B2B Emails by City" (53).
- Description, before and after: "...e-commerce brands, with verified emails. 10 free." to "...e-commerce brands, with checked emails. 10 free." (146).
- Same wording fix in the hero, step card, FAQ question, schema description and CTA. "Verified" stays where it refers to owner names matched to a business.
- Checks: one H1, titles 53 and 58, descriptions 146 and 155, self canonical, no overflow at 390px and 1280px.
- Index status: /industries/roofing recrawled 18 Dec; /industries/hvac "Crawled, currently not indexed" (last crawl 2 Aug); /pricing and /alternatives/apollo-alternative "unknown to Google".
- GSC 28 days (19 Nov to 16 Dec): about 3,300 impressions, 3 clicks, homepage avg position 90.2. Previous run: about 3,300, 3 clicks, about 90.
- Noted, not acted on: /industries/roofing gets "commercial roofing leads" impressions at position 77. Those are contractors looking for jobs, not the buyer, so no change.

## 20 Dec 2026

Pages: /businesses-without-websites (main), plus a retired-feature fix on /pricing, the trade hubs, the trade + state pages and the landscaping trade card.

- Why: /businesses-without-websites is the only buyer page with a click in 28 days (avg position 48). Its queries: "companies without websites", "how to find companies that need websites", "businesses with no website". It still told users to save leads "to your pipeline" (the pipeline CRM is retired) and said "verified emails".
- Description, before and after: "Find businesses without websites in any US city. Search by trade, see contact details and pitch web design in minutes. Your first list is free." (143) to "Find businesses without websites in any US city by trade, with owner names, phones and checked emails, then pitch web design. Your first list is free." (150). Title unchanged (60).
- Body: "save the leads to your pipeline" to "save the leads in your workspace"; "verified email" to "checked email" in the step, comparison table, hero and schema description. New FAQ (also in FAQ schema): "How do I find companies that need websites?"
- Defect, retired feature: "outreach scripts" removed from the landscaping trade card text (shown on blog and hub cards), the trade hub CTA, the trade + state hero text, and one sentence on /pricing about what a lead includes. Prices and offers unchanged.
- Checks: one H1, titles 51 to 60, descriptions 144 to 150, self canonical, no overflow at 390px and 1280px on /businesses-without-websites, /pricing, /industries/landscaping, /industries/roofing/texas, /blog/how-to-find-businesses-without-websites.
- GSC 28 days (20 Nov to 17 Dec): about 3,250 impressions, 3 clicks, homepage avg position 90.3. Previous run: about 3,300, 3 clicks, 90.2.
- Not touched (7-day rule): the trade email list template and trade hub copy beyond the defect fix.

## 21 Dec 2026

Pages: /apollo-alternative, /google-maps-scraper, /contractor-lead-generation-software, plus a redirect from /alternatives/apollo-alternative.

- Why: all three are buyer pages Google has not indexed (/apollo-alternative and /google-maps-scraper "Discovered, currently not indexed"; /contractor-lead-generation-software "unknown to Google"). They are already linked from the homepage, hubs and blog, so links are not the gap. Their bodies still sold retired features: Outreach Studio, AI email, SMS and call scripts, a built-in pipeline CRM, sending from Gmail, Outlook or SMTP, and SMS through the Messaging add-on. A buyer who signs up for those finds them gone.
- Redirect: /alternatives/apollo-alternative returned 404. The 19 and 20 Dec reports listed that URL by mistake. It now 308-redirects to /apollo-alternative.
- /apollo-alternative: removed the "Outreach Studio per Lead" table row. Cards "Outreach that names the gap" and "Built-in pipeline CRM" became "Emails checked before export" and "Saved leads and segments". FAQ no longer says it "drafts the outreach" or has a pipeline CRM.
- /google-maps-scraper: removed the "Outreach Studio Scripts" table row; Growth plan card text "Full CRM webhook push, GoHighLevel & Outreach Studio." to "Full CRM webhook push and GoHighLevel." Prices unchanged.
- /contractor-lead-generation-software: feature cards, role bullets, comparison table, steps 3 and 4, hero, short answer, schema description and two FAQs rewritten to the product as it is. "Can I send outreach from the software?" now answers no. "Verified" to "checked" for emails.
- Titles and descriptions unchanged (51/148, 54/150, 55/145).
- Kept as is pending the owner: "Meta Ads Intel" / ad status mentions.
- Checks: one H1, self canonical, no overflow at 390px and 1280px, no retired-feature text on the three pages, redirect returns 308.
- GSC 28 days: about 3,250 impressions, 3 clicks, homepage avg position about 90 (flat). /contractor-list was recrawled 21 Dec; the homepage was last crawled 5 Dec.

## 22 Dec 2026

Pages: the 13 trade email list pages (/email-lists/{trade}, one shared template). Titles and descriptions unchanged.

- Why: /email-lists/roofing, /hvac, /plumbing and /electrical are still "Discovered, currently not indexed". Each list page linked only the next three trades, so most lists got three links from their siblings. /email-lists/concrete is indexed and is a good source of links. The 7-day wait after the 15 Dec template edit ended today.
- Change: the related links on every trade list now include all 12 other trade lists (was 3).
- Checks: one H1, titles 44 to 54, descriptions 148 to 155, self canonical, no self-link, no overflow at 390px and 1280px (roofing, HVAC, plumbing, electrical, concrete).
- GSC 28 days (22 Nov to 19 Dec): about 3,120 impressions, 3 clicks, homepage avg position 90.3. Previous run: about 3,250, 3 clicks, about 90. /businesses-without-websites moved from position 48 to 32.
- Noted for later: /help/email-smtp-inbox-sequences gets impressions but documents email sending, which is retired.
