# SEO ops plan: contractorleads.us

Status key: PROPOSED (waiting for the owner), APPROVED, DONE.
Daily runs may only carry out APPROVED cleanup actions.

## 1. Trade + state pages (/industries/{trade}/{state})

Measured 23 Dec 2026 on a local production build. Main content only (header and footer removed).
Medians for the two noindex groups are taken across all 350 and 550 pages of each trade group. "Unique share" is the part of a page's text (8-word runs) that does not appear on 10 or more other pages of this set.

| Group | Pages | Median words | Median unique share | Robots now | In sitemap |
| --- | --- | --- | --- | --- | --- |
| Indexed state pages (list below) | 8 | 1,006 | 28% (one page 19%) | index, follow | yes |
| Priority trades x 50 states (roofing, HVAC, plumbing, electrical, solar, general contractors, remodeling) | 343 | 1,015 | 28.5% | noindex, follow | no |
| Other 11 trades x 50 states | 549 | 751 | 18.3% | noindex, follow | no |
| Total | 900 | 774 | 18.6% | | |

Same trade, different state: about 38% of text is identical (median Jaccard of 8-word runs).
Same state, different trade: about 44% is identical.

The 892 noindex pages are already out of the sitemap and their robots tag works.
They are the likely main part of Search Console's "Excluded by noindex" count. The Page indexing report is not available through the free API, so the 660 figure could not be split by reason here.

### Proposed actions (owner approval needed for B and C)

A. KEEP and improve (no approval needed, content only): the 8 indexed pages.
   - general-contractors/ohio (sourced Ohio section added 23 Dec)
   - general-contractors/kansas
   - general-contractors/texas
   - general-contractors/montana
   - electrical/louisiana
   - roofing/new-hampshire
   - remodeling/north-carolina
   - cleaning-services/minnesota (19% unique, the thinnest of the 8: give it a sourced local section next)
   One page at a time, only with facts from a named public source.

B. KEEP NOINDEX: the 343 priority-trade state pages. PROPOSED.
   They have more unique text, link visitors to the Lead Finder and pass links (follow).
   Re-check in 4 weeks. Promote a page to index only when Search Console shows demand and it has a hand-written local section.

C. MERGE: the 549 pages for the other 11 trades (home improvement, flooring, landscaping, painting, concrete, windows and doors, fencing, garage doors, pest control, cleaning services, pool services). PROPOSED.
   - 301 redirect each /industries/{trade}/{state} to its /industries/{trade} hub, which is indexable.
   - Keep cleaning-services/minnesota (it is in group A).
   - Remove the state links on those hubs and add one "Find by state in the Lead Finder" link instead.
   - Why: 751 words with only 18% unique text is thin. Merging cuts 549 low-value URLs Google keeps crawling.
   - Risk: low. None of these pages earned a click in the last 3 months. Single impressions were seen on landscaping/florida and home-improvement/missouri.

D. DELETE: none. Nothing is deleted.

Reply "approve B", "approve C" or "approve B and C". Until then, nothing in B or C changes.

## 2. Sitemap

Checked 23 Dec 2026: all 187 URLs in the 8 sitemaps return 200, are indexable and have a self canonical.
No noindex or redirected URL is in the sitemap, so nothing was removed.

## 3. Homepage

The homepage gets about 98% of impressions, at about position 90.
On 23 Dec its title, description and intro were aimed at agencies, and a "Can I buy contractor leads here?" FAQ was added (with FAQPage schema, which already existed).

## 4. New buyer pages

5 trade buyer pages are planned in seo-ops/keywords.csv. Status: PROPOSED, not published.

## 5. Help articles about retired features (added 24 Dec; owner chose E1 on 24 Dec, DONE)

The help center (/help/...) still has articles that teach retired features. They are indexable and in the sitemap:

- /help/hot-leads-saved-leads-pipeline (Pipeline CRM)
- /help/pipeline-playbook-closing-contractors (Pipeline CRM)
- /help/email-smtp-inbox-sequences (email sending and Day 1 to 3 sequences; already waiting for a decision since 15 Dec)
- /help/gmail-app-password-setup (connecting Gmail for sending)
- /help/ask-expert-vs-support and /help/ask-expert-playbook (AI assistant)

Smaller mentions (Academy, Ask Expert, AI assistant credits) also sit in /help, /help/welcome-to-contractor-leads, /help/how-to-use-lead-finder, /help/plans-credits-billing and /help/troubleshooting-common-errors.

Options for the owner:
E1. Rewrite the 6 articles around the features that exist (saved leads and segments, exports, CRM push). URLs stay.
E2. 301 redirect the 6 articles to /help and remove them from the sitemap.
E3. Keep them but noindex them.
In all three, the smaller mentions get cleaned up in the same run.
Nothing changes until the owner picks one.

## Owner decisions log
- 24 Dec 2026: Meta ad status stays on the site and may be promoted (owner: "Keep Meta ad status").

## 6. Claims vs the app (added 24 Dec pm, PROPOSED)
The app hides the Meta ad check, website score and PPC/SEO opportunity scores (one switch, off for all accounts). About 100 marketing spots still promise them.
F1. Turn them back on in the app; copy stays.
F2. Keep them off; rewrite copy to the lead score, SME score, owner names and checked emails.

## 7. Day 0 audit under the 2 Jan 2027 prompt (PROPOSED items need the owner)

Measured 2 Jan 2027 on the live site (crawl of all 8 sitemaps plus every internal link found) and Search Console (3 Oct 2026 to 1 Jan 2027, free tools).
Full page list: seo-ops/pages.csv. Query map with intent: seo-ops/keyword-map.csv.

### What is already right
- Sitemap: 187 URLs, all 200, all indexable, all with a self canonical. No noindex, redirect or parameter URL in it.
- robots.txt allows Googlebot, Bingbot, GPTBot, OAI-SearchBot, ChatGPT-User, PerplexityBot, ClaudeBot, Claude-SearchBot, Google-Extended and Applebot, blocks only app and admin paths, and names the sitemap.
- Every sitemap page: one H1, title 60 characters or fewer, description present and 160 or fewer, no duplicate titles or descriptions, all JSON-LD parses. Organization (with sameAs to LinkedIn, YouTube, Facebook, Instagram), WebSite and BreadcrumbList on every page; FAQPage on 167; Person on the About page.
- No orphan pages. Content is in the server HTML. Images checked on the homepage have width and height.
- /llms.txt exists. Fixed today: it still described retired features (outreach, pipeline CRM, cold email and SMS scripts, sending from a mailbox) and said "verified emails".

### Search Console, last 3 months
- 3,769 of about 3,900 impressions go to the homepage, at position 88.7, with 7 clicks.
- Of 3,671 query impressions: 2,291 (62%) are contractors looking to buy homeowner leads ("lead generation for contractors", "exclusive contractor leads", "contractor lead generation services"). The product does not sell those. 1,346 are unclear ("contractor leads", "contractor lead generation"). Only 12 clearly want a list of contractors.
- No page has a query at positions 8 to 40 with more than 6 impressions. There is no real striking-distance page yet.

### Internal links
- 205 noindex pages get internal links: /login and /register from every page (expected), and state hubs (/locations/texas and others) and trade + state pages from /locations and /contractor-list. These are follow links to noindex pages. Fine while plan B and C are open.
- 8 links from the 8 indexed trade + state pages go to the Lead Finder (a "Signed in?" shortcut). They return 307 to /login for visitors and are blocked in robots.txt. Left as is: it is a conversion link.

### Shared text (8-word runs shared with sibling pages)
| Group | Pages | Avg shared | Note |
| --- | --- | --- | --- |
| /email-lists/{trade} | 13 | 60% | 600 to 820 unique words each. PROPOSED G1 below. |
| /industries/{trade} hubs | 18 | 49% | 500 to 730 unique words each. Improve one hub at a time with trade-specific sections. |
| /alternatives/{tool} | 9 | 43% | 370 to 460 unique words each. Add tool-specific comparison facts from the tools' public pages. |
| /industries/{trade}/{state} (indexed 8) | 8 | 44% | See section 1, plan A. |
| /blog | 49 | 28% | Fine. 12 posts under 600 unique words. |
| /locations, /countries | 48 | 12 to 17% | Fine. |

### Lab speed (Lighthouse mobile, 2 Jan, GA and Meta scripts blocked in the test)
| Page | Score | LCP | CLS | TBT |
| --- | --- | --- | --- | --- |
| / | 62 | 3.3 s | 0 | 1,250 ms |
| /features | 84 | 1.7 s | 0 | 600 ms |
| /pricing | 83 | 1.7 s | 0 | 680 ms |
| /contractor-list | 85 | 1.7 s | 0 | 580 ms |
| /contractor-email-list | 87 | 1.7 s | 0 | 500 ms |
| /industries/roofing | 86 | 1.7 s | 0 | 510 ms |
Every page ships about 220 KB of unused JavaScript. The homepage hero is the slow part.

### Not done, needs the owner
- Competitor check (top 5 results for 10 buyer keywords): needs paid SERP data. Free tools cannot do it. Options: approve spending OpenSEO credits, or export the results by hand.
- Search Console Page indexing lists (not indexed, by reason): not available through the free API. Needs a manual export into seo-ops/data/.
- Monthly volume and difficulty: not measured (paid data).

### Proposed (owner approval needed)
G1. /email-lists/{trade} (13 pages, 60% shared text): rewrite each around that trade's own facts, one page a day, URLs stay. No redirects.
G2. Homepage speed: cut the hero's JavaScript and load below-the-fold parts later. This is a code change, not copy; layout stays the same.
G3. The 2 Jan prompt asks for 5 pages on "roofing leads, HVAC leads, exclusive contractor leads, solar leads, plumbing leads" with "pricing model, lead quality". Those searchers want homeowner leads, which the product does not sell, so such pages would mislead them. Proposal: build the 5 "{trade} company list" pages already in keywords.csv instead (agency intent). Owner to choose.
