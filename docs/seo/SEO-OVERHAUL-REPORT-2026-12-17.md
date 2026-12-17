# SEO overhaul report: Contractor Leads (17 Dec 2026)

This report answers a full-site SEO brief (technical, keyword, on-page, content, competitor,
off-page, local, CRO, performance, validation, Search Console, 90-day plan). Every number here
comes from live Google Search Console, the GA4 property, live index inspection, the live sitemaps,
and the code in this repo. Nothing is invented. Where an item needs your account or an off-site
action, it is marked OWNER and the exact step is given.

Short version: the on-page, technical, schema, internal-linking and sitemap work is already done
and verified. The reason for under 1,000 impressions and almost no clicks is not on-page. It is
domain authority (no backlinks) plus Google declining to index the money pages. Those two are
fixed by links, time, and requesting indexing, not by more code.

---

## 1. What the live data actually shows (28 days: 17 Nov to 14 Dec 2026)

Source: Google Search Console, property https://www.contractorleads.us/

- Total impressions: about 3,200. Total clicks: 2. Average position: ~90.
- The homepage alone takes 3,137 of those impressions at average position 89.9. Only 7 pages
  get any impressions at all.
- Striking distance (queries at positions 5 to 20 with 10+ impressions): ZERO. Nothing is close
  to page one on a term with demand.

Top queries by impressions, all at page 8 to 10, all zero clicks:

| Query | Impressions | Avg position |
|---|---|---|
| contractor lead generation | 420 | 90.4 |
| contractor leads | 245 | 87.1 |
| lead generation for contractors | 234 | 92.8 |
| leads for contractors | 174 | 94.0 |
| contractor lead generation services | 164 | 93.6 |
| lead companies | 104 | 91.3 |
| contractor lead gen | 85 | 91.8 |
| contractor leads service | 69 | 91.0 |
| construction lead generation services | 67 | 95.4 |
| lead generation companies us | 66 | 93.8 |

Reading: there IS real demand for the exact terms this business should win. The site is relevant
enough to be shown, but ranks around position 90, so it gets no clicks. Position 90 to page one is
an authority gap. On-page changes do not close it.

The pages that DO surface rank well, which proves on-page targeting works:

| Page | Impressions | Avg position |
|---|---|---|
| /about | 6 | 3.2 |
| /contractor-email-list | 5 | 4.2 |
| /features | 6 | 4.7 |
| /privacy | 5 | 8.4 |

These rank on page one but for terms almost nobody searches, so they bring in a handful of
impressions.

## 2. Index status of the money pages (live URL inspection, 17 Dec)

| Page | Google index state |
|---|---|
| /contractor-list | Submitted and indexed (good) |
| /pricing | Discovered, currently not indexed |
| /contractor-lead-generation-software | Discovered, currently not indexed |
| /apollo-alternative | Discovered, currently not indexed |
| /contractor-email-finder | URL unknown to Google (never discovered) |
| /email-lists/roofing | Discovered, currently not indexed |
| /locations/texas/houston | Discovered, currently not indexed |
| /industries/roofing/texas | Crawled, not indexed (last crawl 2 Aug 2026) |

"Discovered, currently not indexed" means Google knows the URL (from the sitemap and internal
links) but has chosen not to index it. At this scale that is a low-authority signal: Google is
rationing crawl and index budget for the domain. /pricing is internally linked from 39 files and
still is not indexed, which proves internal linking is already sufficient and is not the blocker.

## 3. Conversion tracking (GA4, live)

- Key events recorded in the last 28 days across ALL channels: 0.

GA4 has no key events firing. Even if organic traffic arrived today, no signup or trial would be
counted as a conversion. This must be fixed before any traffic work can be judged. OWNER action,
see section 11.

---

## 4. Technical SEO: current verified state

All of the following were checked in the code and on the live site. They are already correct. No
change needed.

- XML sitemap: a sitemap index with 8 children, 187 URLs total, valid, accurate lastmod. Not
  bloated, so no pruning is needed.
- robots.txt: correct. Blocks app, admin and auth routes and RSC query strings; allows the
  marketing pages; declares the sitemap.
- Canonicals: self-referential and centralized in `buildMetadata` (`src/lib/seo.ts`). Google's
  chosen canonical matches the declared canonical on indexed pages.
- Meta robots, HTTP status, HTTPS, www vs non-www, redirects: http and non-www redirect to
  https www (301). 404 returns 404. No redirect chains found.
- Rendering: server-rendered HTML contains full content, H1, canonical and robots meta without
  JavaScript. JavaScript rendering is not a problem.
- Structured data: rich and valid. Organization, WebSite, SoftwareApplication, FAQPage,
  BreadcrumbList (breadcrumbs used in 36 files), Service, CollectionPage. Confirmed by Google's
  rich-results check on /contractor-list.
- Open Graph and Twitter cards: present and centralized.
- Headings: one H1 per page, correct hierarchy on the pages checked.
- Internal linking: the homepage carries a 30-link cluster to every money page and hub. Money
  pages are already linked and in the sitemap.
- Images: next/image across 17 files, auto WebP, correct dimensions, alt text present.
- Mobile: responsive, no horizontal overflow at 390px on the pages checked.
- hreflang: not applicable. The site is single-locale US English. Correctly absent.

### Technical change shipped this cycle

- Homepage hero layout shift (Core Web Vitals CLS). The hero headline animated each word as its
  own layer, which was recorded as layout shift and rewrapped the headline on mobile, pushing the
  page. Lab mobile CLS went from about 0.14 (failing) to about 0.03 (passing). Desktop and the
  pricing and features pages measure 0. Verified with Playwright, typecheck, 179 tests, a green
  production build, and a confirmed deploy. Live.

Honest note: there is no remaining on-page or technical defect whose fix would move rankings. The
foundation is complete. Adding more code changes now would be change for its own sake.

---

## 5. Keyword to URL map

Primary term per page, with the realistic opportunity given current authority. Demand figures are
28-day GSC impressions (real). "Hard" means an authority wall at position ~90 today. "Blocked"
means the page is not indexed yet, so no ranking is possible until it is.

| URL | Primary keyword | Supporting cluster | Demand (28d imp) | Realistic opportunity |
|---|---|---|---|---|
| / | contractor leads | contractor lead generation, leads for contractors | 245 / 420 / 174 | Hard (authority) |
| /contractor-lead-generation-software | contractor lead generation software | lead gen software for contractors | present | Blocked, then hard |
| /contractor-list | contractor list / contractor database | list of contractors by area | indexed, ranks ~2 to 3 | Winnable, needs demand |
| /contractor-email-list | contractor email list | email list by trade | ranks 4.2 | Winnable, needs demand |
| /email-lists/[trade] | [trade] contractor email list | roofing/hvac/plumbing email list | present | Blocked, then medium |
| /contractor-email-finder | contractor email finder | find contractor email/owner | undiscovered | Blocked (discovery) |
| /google-maps-scraper | google maps scraper | maps lead scraper | present | Hard (competitive) |
| /apollo-alternative | apollo alternative | apollo.io alternative for agencies | not indexed | Blocked, then medium |
| /industries/[trade] | [trade] contractor leads | hvac/roofing/plumbing contractor leads | 42 (hvac) | Medium, long-tail |
| /locations/[state]/[city] | contractors in [city] | [city] contractor leads/list | present | Medium, long-tail, needs index |
| /blog/how-much-do-contractor-leads-cost | contractor leads cost | price per contractor lead | 5 | Informational, winnable |
| /blog/best-contractor-lead-generation-companies | best contractor lead generation companies | top lead gen companies | present | Informational, competitive |

No cannibalization was found: for the head terms only the homepage ranks, and the focused pages
rank for their own distinct terms. The homepage legitimately owns the head terms as the brand hub.

Where the realistic wins are: not the head terms (authority wall), but long-tail trade-plus-city
and informational queries, and branded queries once directory listings exist. Those long-tail
pages must be indexed first (sections 2 and 11).

## 6. Content quality and topical authority

- No thin-content emergency: the money pages carry real, substantial content (3,500 to 4,800
  words of server HTML on the ones checked). 49 blog posts, 11 help articles, trade and location
  hubs exist.
- The gap is not volume, it is authority and indexing. Publishing more pages now mostly adds more
  "Discovered, not indexed" URLs. Improve and interlink what exists before adding more.
- Where new content earns its place: a small number of genuinely useful, link-worthy assets that
  attract backlinks (see section 8, the data asset). Not mass AI articles.

## 7. Competitor analysis (method and honest limits)

Real competitor backlink and keyword numbers need a paid backlink tool (Ahrefs, Semrush, Moz).
I will not invent those figures. What is known for free and is accurate:

- The SERPs for "contractor leads" and "lead generation for contractors" are dominated by
  marketplaces that SELL homeowner leads (Angi, HomeAdvisor, CraftJack, Bark, Thumbtack, Networx)
  and by lead-gen agencies. Contractor Leads is a different product (a prospecting tool for
  agencies), which is why ranking there is both hard and partly off-intent.
- For the prospecting-tool angle, the comparison set is Apollo, ZoomInfo, UpLead, Lusha, Seamless,
  D7 Lead Finder and Outscraper. The site already has /apollo-alternative and an alternatives hub
  aimed at this set.
- These competitors have thousands of referring domains built over years. The realistic move is
  not to beat them on the head term now, but to win narrow long-tail and branded queries and to
  build authority steadily.

OWNER or approval needed: if you want real competitor backlink and keyword-gap numbers, approve a
paid backlink tool and I will pull and analyze them.

## 8. Backlinks and off-page (the real bottleneck)

Current state (prior verification): essentially zero external referring domains. Google shows one
external referrer (a sister dev domain). This is the single reason rankings sit at position 90.

The ready-to-use listing kit already exists in this repo: `docs/seo/DIRECTORY-LISTINGS.md` (core
facts, descriptions, and the order to list in). Use it. Priority order:

1. Foundational citations and profiles: Crunchbase, LinkedIn company page, G2, Capterra, GetApp,
   Software Advice. These are the fastest real links and also feed AI answer engines.
2. Software directories: Product Hunt launch, AlternativeTo, SaaSHub, SourceForge, Slant,
   StackShare, BetaList.
3. A linkable data asset (digital PR): you own real contractor data. Publish one honest, original
   benchmark, for example "share of US roofing contractors with a working website and public
   email, by state." A single genuinely useful stat page earns editorial links that no directory
   can. I can draft this from your real data on request.
4. Unlinked brand mentions and broken-link building: ongoing, lower volume.

Rules: quality and relevance only. No paid link schemes, no PBNs, no spam. I will not claim any
link exists until it is live and verified.

OWNER: these are off-site submissions on your accounts. I prepare the copy; you submit. Tell me
which you want drafted next.

## 9. Local SEO

The product sells nationally to agencies, not to local walk-in customers, so classic local SEO
(Google Business Profile, map pack) is a minor factor. The location pages
(/locations/[state]/[city]) are the local play and they use correct structure. They need indexing
(authority) more than they need more local signals. No fabricated addresses or reviews. NAP in the
listing kit matches the legal entity.

## 10. CRO (conversion)

Do not touch prices, offers, legal pages or tracking elements (standing rule). What is safe and
worth doing once traffic tracking is live: confirm the trial call-to-action is above the fold on
mobile (it is), and that the "10 free leads, no card" trust line shows on the money pages (it
does). The real CRO blocker right now is section 3: with zero key events, conversions cannot be
measured, so no CRO test can be judged. Fix tracking first.

## 11. OWNER action list (these move the needle; I cannot do them for you)

In priority order:

1. Request Indexing in Search Console for each money page. This forces a crawl and very often flips
   "Discovered, not indexed" to indexed within days, bypassing the authority-driven rationing. Do
   these URLs:
   - https://www.contractorleads.us/pricing
   - https://www.contractorleads.us/contractor-lead-generation-software
   - https://www.contractorleads.us/apollo-alternative
   - https://www.contractorleads.us/contractor-email-finder
   - https://www.contractorleads.us/contractor-email-list
   - https://www.contractorleads.us/email-lists/roofing
   - https://www.contractorleads.us/features
   Open Search Console, paste each URL in the top inspect bar, click Request Indexing.
2. Mark key events in GA4 so conversions record: sign_up at minimum, plus trial_start and
   lead_export if they exist as events. GA4 Admin, Events, toggle "Mark as key event."
3. Start the directory listings in `docs/seo/DIRECTORY-LISTINGS.md`, top of the list first.
4. Fill the OWNER fields in that kit (founded year, confirm address).
5. Decide whether to approve a paid backlink tool for real competitor and link-gap data.

Already done on my side this cycle: shipped the CLS fix; submitted 10 money-page URLs to IndexNow
(reaches Bing, Yandex and the AI engines they feed; Google does not use IndexNow).

## 12. Validation and testing results (this cycle)

- Production build: green.
- Typecheck: clean.
- Unit tests: 179 passed, 27 skipped.
- Core Web Vitals (lab, mobile, measured from the production build): homepage CLS about 0.03
  (was 0.14); /pricing and /features CLS 0.
- Live checks: hero copy and markup confirmed on the live site after deploy; deploy status success.
- Index and performance data: pulled live from Search Console and GA4 (above).

## 13. 90-day roadmap

The constraint is authority and indexing, so the plan front-loads links and indexing, not more
pages. Effort is yours unless marked "me."

Weeks 1 to 2
- OWNER: Request Indexing for the 7 URLs in section 11. Set GA4 key events.
- OWNER: submit the 6 foundational listings (Crunchbase, LinkedIn, G2, Capterra, GetApp, Software
  Advice) from the kit.
- me: recheck index status after a week; report which pages flipped to indexed.

Weeks 3 to 4
- OWNER: Product Hunt launch, AlternativeTo, SaaSHub, SourceForge.
- me: draft the data-asset benchmark page from real contractor data for your review.
- me: pick the 5 best long-tail trade-plus-city pages (by internal demand and relevance) and
  tighten their titles, intros and internal links so they are the strongest indexing candidates.

Weeks 5 to 8
- OWNER: publish the approved data asset; begin light outreach to agency and trade blogs that cover
  prospecting tools, offering the benchmark.
- me: monitor Search Console weekly for any query entering positions 5 to 30; optimize that exact
  page when it happens (this is where on-page work finally pays off).
- OWNER: convert any unlinked brand mentions to links.

Weeks 9 to 12
- OWNER: second wave of niche directories and one guest post or podcast if available.
- me: monthly report on indexed-page count, impressions, average position on a tracked keyword set,
  referring domains, and organic key events.
- Reassess: if referring domains are climbing and pages are indexing, double down on the data-asset
  and outreach motion, since it is working.

## 14. KPIs to monitor (leading, not vanity)

- Indexed money pages (target: all 7 in section 11 indexed within 30 days).
- Referring domains (target: 10+ real external domains in 90 days, from near zero).
- Impressions on non-branded demand terms, and whether any query reaches positions 5 to 30.
- Average position on a fixed tracked set: contractor leads, contractor email list, apollo
  alternative, hvac contractor leads, contractors in houston.
- GA4 organic key events (meaningless until section 11.2 is done, then track signups from organic).
- Branded impressions once listings exist (early sign authority is being recognized).

---

## Honest bottom line

On-page SEO is not your problem and has not been for a while. Your pages are relevant, fast,
correctly marked up, and fully linked. You rank around position 90 for the right terms because
almost no other website links to yours, and Google will not index most of your pages until the
domain earns more trust. The work that moves this is: request indexing on the money pages, get the
first 10 real backlinks from the listing kit, set up conversion tracking, and give it time. More
code changes will not change the outcome.
