# Daily blog, indexing and landing-page plan (contractorleads.us)

Started 29 Nov 2026. The owner lifted the 7-day rule on 29 Nov: pages may now change as often as needed.

## Where we stand (real data, 29 Nov)

- Google (1-28 Nov): ~1,282 impressions, 4 clicks. 97% of impressions land on the homepage at position ~90 for
  "contractor lead generation (services / companies)", "best lead service for contractors", "construction lead services".
- No query in the Google top 20. Small pages (/contractor-list, /contractor-email-list, /features, /blog) show at
  positions 3-9 on a handful of long-tail searches.
- AI assistants: chatgpt.com is the 2nd largest traffic source (13-14 sessions a week, ~70% engaged), so AEO/GEO
  is not zero, but it is small. Perplexity, Gemini and Copilot send nothing measurable yet.
- Indexing: 53 guides live; /pricing, /contractor-email-finder, /locations still not indexed by Google.

## Goal for the next 30 days

1. One new guide every day (30 guides), each answering one real agency or B2B-seller question.
2. Every guide discovered within 24 hours (sitemap lastmod, internal links, IndexNow, Search Console request).
3. Landing pages rebuilt around one question each, with a 40-60 word direct answer, key facts and FAQ schema,
   so Google and AI assistants can quote them.

## Daily blog rules (quality bar, so daily posting does not look like scaled thin content)

- One search question per post. Check the calendar below and the existing slugs; never repeat a topic or
  target a keyword a landing page already owns (no "hvac email list" post while /email-lists/hvac exists).
- 1,200-2,000 words, direct answer in the first 50 words, H2s phrased as questions people ask,
  at least one table or step list, 4-6 FAQs that match visible text, a CTA to the matching landing page.
- Real product steps only (what the app really does). No invented statistics, prices, rankings or quotes.
  Third-party facts link to a primary source (law text, vendor docs, Google help pages) in `sources`.
- 3+ internal links: one landing page, one related guide, /pricing or /contractor-list.
- Plain American English, no em dashes. Author is the existing site author block.
- After publishing: add the post to public/llms.txt under Guides; link it from 1-2 older related guides.

## Daily indexing routine (same day as publishing)

1. Merge to master; wait for the Railway deploy; confirm the URL returns 200, index,follow, self-canonical.
2. Confirm it is in /sitemap-blog.xml with today's lastmod and in /blog and /blog/rss.xml.
3. IndexNow: new URL + /blog + /sitemap-blog.xml (+ any older guide that got a new link).
4. Google: the owner clicks "Request indexing" in Search Console for the new URL (about 1 minute a day).
   The Google Indexing API key is no longer in this session; if the owner shares it again, use it for the new URL only.
5. Next day: inspect yesterday's URL with URL Inspection and log the state in TRACKING.md.

## 30-day calendar (agency and B2B-seller intent)

| Day | Date | Slug | Target question |
|---|---|---|---|
| 1 | 29 Nov | contractor-lead-generation-services | What do contractor lead generation services do, and which type fits? |
| 2 | 29 Nov | how-to-find-web-design-clients | How do web designers find local clients? |
| 3 | 29 Nov | cold-email-template-business-without-website | What do I send a business that has no website? |
| 4 | 30 Nov | how-to-find-businesses-with-bad-websites | How do I find businesses with outdated websites? |
| 5 | 1 Dec | how-to-find-businesses-not-running-ads | How do I find local businesses that are not advertising? |
| 6 | 2 Dec | what-is-a-catch-all-email | What is a catch-all email and should I send to it? |
| 7 | 3 Dec | role-based-email-addresses-cold-email | Should I cold email info@ and office@ addresses? |
| 8 | 4 Dec | how-many-cold-emails-per-day | How many cold emails can I send per day safely? |
| 9 | 5 Dec | spf-dkim-dmarc-setup-for-cold-email | How do I set up SPF, DKIM and DMARC for cold email? |
| 10 | 6 Dec | local-seo-audit-checklist-for-prospects | What should a local SEO audit for a prospect include? |
| 11 | 7 Dec | how-to-sell-google-ads-to-contractors | How do I sell Google Ads management to contractors? |
| 12 | 8 Dec | how-to-sell-reputation-management | How do I sell review management to local businesses? |
| 13 | 9 Dec | lead-scoring-for-agencies | How do agencies score local business prospects? |
| 14 | 10 Dec | how-to-niche-down-marketing-agency | Should my agency niche down to home services? |
| 15 | 11 Dec | how-to-price-marketing-services-for-contractors | How should an agency price retainers for contractors? |
| 16 | 12 Dec | how-to-get-roofing-clients-as-an-agency | How do agencies win roofing companies as clients? |
| 17 | 13 Dec | how-to-get-plumbing-clients-as-an-agency | How do agencies win plumbing companies as clients? |
| 18 | 14 Dec | how-to-get-landscaping-clients-as-an-agency | How do agencies win landscaping companies as clients? |
| 19 | 15 Dec | how-to-build-a-b2b-email-list | How do I build a B2B email list from scratch? |
| 20 | 16 Dec | free-small-business-email-list-sources | Where can I get a small business email list for free? |
| 21 | 17 Dec | how-to-find-new-businesses-in-my-area | How do I find newly opened businesses to pitch? |
| 22 | 18 Dec | cold-email-vs-cold-calling-local-businesses | Cold email or cold calling for local businesses? |
| 23 | 19 Dec | website-mockup-follow-up-email | How do I follow up after sending a website mockup? |
| 24 | 20 Dec | agency-sales-pipeline-stages | What sales pipeline stages should an agency track? |
| 25 | 21 Dec | contractor-marketing-audit-template | What goes in a marketing audit for a contractor? |
| 26 | 22 Dec | how-to-sell-ai-receptionist-to-contractors | How do I sell missed-call and AI answering to contractors? |
| 27 | 23 Dec | white-label-seo-for-contractors | Does white-label SEO work for contractor clients? |
| 28 | 24 Dec | google-maps-business-data-fields | What data can you get from a Google Maps listing? |
| 29 | 25 Dec | email-deliverability-checklist-cold-email | What is on a cold email deliverability checklist? |
| 30 | 26 Dec | local-business-prospecting-checklist | What is a complete local business prospecting checklist? |

Reorder only when Search Console shows a new query group with demand (log the reason in WORKLOG.md).

## Landing pages (29 Nov work, then weekly)

- Apply CONTENT-PLAN-2026-11-23.md section copy, titles and H1s (homepage, /businesses-without-websites,
  /contractor-list, /contractor-email-list, /industries/hvac).
- AEO block on every money page: question H2 + 40-60 word answer, a "Key facts" line with the real prices from
  src/lib/plans.ts, and an "Updated" date under the H1.
- Weekly (every Monday run): pick the landing page with the most impressions and the worst position, rewrite its
  answer block and FAQs to match the exact queries Search Console shows for it.

## AEO / GEO (AI answers)

- llms.txt lists every guide and landing page with a one-line answer; keep it updated daily.
- Each guide opens with a direct answer and carries FAQPage + Article schema with sources (already built in).
- Track chatgpt.com, perplexity.ai, gemini.google.com and copilot sessions in every 12-hour run.
- Owner tasks that move GEO most: Product Hunt, G2 and Capterra listings, a YouTube demo, real LinkedIn and
  Facebook pages (AI assistants cite brands that other sites mention).
