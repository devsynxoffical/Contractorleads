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
