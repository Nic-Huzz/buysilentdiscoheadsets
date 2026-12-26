# Session Handoff: SEO Content Overhaul + Quote Pages + Content Brain (Dec 22-26, 2026)

## What was done

### SEO Content (18 pSEO pages + 5 blog pages + 1 new page)
- Created `/prototype/silent-disco-headphones-for-conferences/index.html` (new page, real AWS/IBM/Salesforce/EPSON case studies)
- Rewrote all 17 existing pSEO use-case pages from ~1,000 words templated to ~2,000 words unique (Cole method, 20/20 scores)
- Rewrote 5 top-performing blog pages: best-silent-disco-headphones, how-to-host, how-they-work, vs-bluetooth, buy-vs-rent
- Added ~95 contextual internal links across all 23 content pages
- Fixed ~81 errors across all pages ($39->$45, 500m->250m, em dashes, missing charging cable)
- Updated sitemap.xml with fresh lastmod dates
- Submitted all 23 URLs to IndexNow (Bing/Yandex)

### Content Brain (Supabase)
- Created `content_brain` table in Supabase project `qlwfcfypnoptsocdpxuv`
- Seeded with 6 domains: product_md, customers_md, audiences_md, technical_md, competitors_md, brand_md
- Full competitor pricing across UK/US/AU/CA markets
- SparkToro audience data for both personas (AV companies + wellness facilitators)
- Factory specs from Quietune catalog (model F8A)
- Use case verification status for all 18 page types
- Binaural beats technical detail + wellness session best practices

### Skills Built
- `/blog` skill: Cole method + content brain + SparkToro data, S1-S15 compliant
- Brand compliance checklist at `.claude/skills/blog/references/brand-compliance.md`

### Quote Pages
- Created 3 quotes: kezza.html (UK, 30hp), ben-brown.html (US, 10hp), lindsey.html (US, 10hp)
- Template: cacp16563.html is the canonical 10hp template (NOT nadene.html which is old)
- Roxana.html is the canonical 20hp+ template

### Invoices
- Ben (AV Hire Adelaide): charging cables invoice (A$371.20) - Stripe `in_1UpcuCERO3CdcRM8gEtX3HRA`
- Ben: transmitters invoice (A$825) - voided old one with fee, created clean one without
- Combined invoice HTML at `invoice-ben-combined.html`

### SEO Data Pulled (Dec 22, 2026 snapshot)
- Google Search Console: 103 clicks, 7.92K impressions, avg pos 13.6
- Google AI Overviews: 37 clicks, 1.09K impressions, 3.4% CTR
- Bing: 14 clicks, 447 impressions
- Copilot citations: 720 total, top page /best-silent-disco-headphones (267 citations)

## Decisions made

1. **New conferences page** created separately from corporate-events. Conferences = multi-track presentations + booths. Corporate = team building, parties, networking.
2. **Content brain in Supabase** (not local files). Same project as the app. Table `content_brain`, single row keyed by `project = 'headset-sales'`.
3. **Cole method** for all content writing. Nicolas Cole's online writing module loaded for every piece.
4. **Speculative pages kept honest**. Schools (enquiries only), guided tours (theoretical for Nic), restaurants (never sold, cafes rented for coffee raves), fundraisers (theoretical). No false customer claims.
5. **cacp16563.html is the canonical quote template** for 10hp orders. NOT nadene.html (old, missing sections). roxana.html for 20hp+.
6. **Quotes are not invoices**. No payment details, no bank info, no Generate Invoice button on quote pages.

## In progress / next steps

### Update `/headset-quote` generate.js (next session priority #1)
The skill exists at `.claude/skills/headset-quote/generate.js` and works for USD. Needs:
1. **Auto-detect currency from country** - UK/EU = GBP, Australia = AUD, Canada = CAD, default USD. No `--currency` flag needed.
2. **`--tick-logo` and `--tick-lights` flags** - pre-tick checkbox add-ons (for leads who specifically asked for them)
3. **`--no-meta-ads` flag** - remove the $100 Meta Ad Credit section entirely
4. **GBP/AUD/CAD conversion** - convert all prices, JS package data, ROI calculator, growth stage examples to local currency
5. **Consistent rounding** - calculate total from base, don't convert each line item separately

### Deploy as Supabase Edge Function
So Claude mobile/web/desktop can all generate quotes without Node.js:
1. Port generate.js logic to a Supabase edge function
2. Function reads cacp16563.html from storage, substitutes fields, commits to GitHub via API
3. Any Claude surface calls it via Supabase MCP
4. Vercel deploys automatically from the commit

### Send quote emails to 3 leads
- Kezza (UK, 30hp): buysilentdiscoheadphones.com/quotes/kezza
- Ben Brown (US, 10hp, sound healing): buysilentdiscoheadphones.com/quotes/ben-brown
- Lindsey, Ellis Foundation (US, 10hp, breathwork): buysilentdiscoheadphones.com/quotes/lindsey
- Check email templates at `/Users/nichuzz/.claude/projects/-Users-nichuzz-creations-Landingpages-Headset-sales/memory/project_email_templates.md`

### New blog pages to create (from SparkToro gaps)
- "How to Add Silent Disco to Your AV Hire Inventory" (AV audience, brain has everything)
- "Silent Disco Headphones Wholesale: Bulk Buyer's Guide" ($8.84 CPC)
- "How to Run a Silent Disco Yoga Class" (99% yoga affinity, needs Nic walkthrough)

### Pages still with old pricing (not touched this session)
- `prototype/index.html` (main landing page) - 1 error
- `prototype/silent-disco-headphones.html` (product specs) - 16 errors
- `prototype/about.html`, `diy-silent-disco/`, `silent-disco-equipment/`, `silent-disco-event-trends-2026/`, `silent-disco-headphones-bali/`
- 23 older quote pages (alice, chris, devon, etc.)

### Bing Webmaster Tools
- Site is set up and verified
- Dashboard: https://www.bing.com/webmasters?tid=5c6681d7-1e0a-4b08-bcc6-03226a96527d

### Duplicate URL issue
- `/best-silent-disco-headphones.html` and `/best-silent-disco-headphones` both rank, splitting 34 clicks
- Same for `/how-to-host-a-silent-disco`. Needs canonical redirect.

## Gotchas discovered

1. **Quote template drift is the #1 risk.** Agents given "use X as template" instructions miss sections, add wrong add-ons, put sections in wrong order. Must be mechanical copy, not creative generation.
2. **Shipping rules**: Free at 20+ headphones. Under 20: US $125, UK $98 (10hp). Check SHIPPING.md for exact rates.
3. **Quote add-ons**: Custom Logo + Custom Lights checkboxes ONLY. NOT Marketing Footage Pack, Marketing Poster Templates, or Website Creation.
4. **Scale App section**: Always visible on quotes (not hidden behind 20hp gate). Included with every order.
5. **Stripe CLI** (not MCP) for invoices. `stripe login` first, then `stripe invoiceitems create` + `stripe invoices create`. Use `--live` flag. Account: acct_1JhhqaERO3CdcRM8.
6. **On-ear headphones stay on during inversions** (confirmed by Nic).
7. **Not weather resistant** (confirmed by Nic). Don't mention rain use on any page.
8. **Charging cable charges 16 headphones from one plug** (confirmed by Nic).
9. **RF frequency customised to country** + can be matched to existing headsets.
10. **Model F8A** (Quietune/Shenzhen Diyin Electronics).

## Recommendations

1. **Build `/quote` skill immediately** - every quote this session required 4-6 fix commits because of template drift
2. **Fix the main landing page** (`prototype/index.html`) - it still has old pricing and is the homepage
3. **Fix the product specs page** (`prototype/silent-disco-headphones.html`) - 16 errors, linked from every page's nav
4. **Set up canonical redirects** for the duplicate .html / non-.html URLs to consolidate ranking authority
5. **Re-check GSC in 2-3 weeks** to measure the impact of the content overhaul (positions should start moving by mid-January 2027)
