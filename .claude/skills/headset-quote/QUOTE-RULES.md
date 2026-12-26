# Quote Page Rules - Every Mistake Made, Never Repeat

These rules were learned the hard way. Every one is a real fuckup that cost time. Read before touching any quote page.

## Template Rules

1. **cacp16563.html is the canonical template for under-20 orders.** NOT nadene.html (old, missing sections). NOT roxana.html (20+ only, different structure for under-20).
2. **Never delegate quote creation to agents.** They miss sections, use wrong templates, invent add-ons. Use the generate.js script only.
3. **Never manually edit quote HTML with sed.** Every sed patch introduced new bugs. Fix the script, regenerate.

## Section Order (must match template exactly)

1. Hero (name, headset count, country)
2. Equipment cards (headphone + transmitter)
3. See Them in Action - THREE videos:
   - "Deeper Drops, Bigger Releases" (breathwork video)
   - "Total Immersion" (healing-but-fun video)
   - "No Venue, No Speakers, No Limits" (eiffel-tower-rave video)
4. Scale App section (ALWAYS visible, not hidden behind 20hp gate)
5. What's Included (with subheadings for under-20 orders)
6. Package selector (primary + 20hp upsell)
7. Quote Summary (line items + add-ons)
8. ROI Calculator (purple slider)
9. Growth Stages (3 stages)
10. Timeline (Order > Manufacturing > Shipping > Setup)
11. Founder section (Meet Nic Huzz with video)
12. WhatsApp CTA + sticky mobile CTA
13. Footer

## What's Included Section

For under-20 orders, split into two groups with subheadings:

**"With every order"** (7 items):
- Headphones (N paid + 2 free promo)
- 1 Transmitter
- 1 Charging Cable
- Setup Guide
- 1-Year Warranty
- Priority WhatsApp Support
- 1 Month Free Access to Scale App

**"Upgrade to 20+ headphones to also get"** (4 items, purple accent border):
- Free Shipping
- Custom Logo
- Custom Light Colours
- $100 Meta Ad Credit (unless --no-meta-ads)

For 20+ orders: show all items in one group, all visible.

## Add-on Checkboxes

- **Custom Logo** ($150 / local currency equivalent) - paid add-on under 20, Included at 20+
- **Custom Light Colours** ($50 / local currency equivalent) - paid add-on under 20, Included at 20+
- **NEVER use:** Marketing Footage Pack, Marketing Poster Templates, Website Creation

## Things That Are NOT On Quote Pages

- No payment details (bank, IBAN, Wise, Stripe). Quotes are not invoices.
- No "Generate Invoice" button
- No "Best value" tag on the 20hp package

## Scale App Section

- ALWAYS visible (never display:none)
- Footer text: "Included with every order. No setup fee." (NOT "20+ headphones")
- Compact 2-card design: $100 Meta Ad Credit + Scale App
- Meta Ad Credit text: "We create and fund your first Meta ad campaign." (no "You fill your event, we cover the ads.")

## Shipping Rules

- Under 20 headsets: shipping is charged (check SHIPPING.md for rates by country)
- 20+ headsets: shipping is FREE (Included)
- If shipping rate unknown: show "TBC"
- UK 10hp: $98. US 10hp: $125. Germany 10hp: $102.

## 20hp Upsell Package (always present on under-20 orders)

- Shows 22 headphones (20 paid + 2 free)
- Shipping: Included
- Logo: Included
- Lights: Included
- $100 Meta Ad Credit: Included
- Price: $1,098 USD (or local currency equivalent)
- No "Best value" tag

## Currency

- Default: USD ($)
- Auto-detect from country: UK = GBP (£), Australia = AUD (A$), Canada = CAD (C$)
- ALL prices must use the same currency throughout: HTML, JS, ROI calculator, growth stages
- Convert from USD base price, round each line item, then sum (don't convert the total)

## Pre-ticked Checkboxes (when customer asked for logo/lights)

- Set `checked` attribute on the HTML checkbox
- `updateTotal()` MUST run on page load so initial total includes ticked add-ons
- Package card price MUST include ticked add-on values
- When switching to 20hp (add-ons become Included) then back to primary, re-check the boxes
- Store tick preference: `var defaultLogoTicked = true;`

## JS Requirements

- All `document.getElementById()` calls must null-check (elements may be removed)
- `updateTotal()` must run on page load (after checkbox event listeners are attached)
- Currency symbol must be a variable, not hardcoded '$' or '£'
- `selectPackage()` must update: hero subtitle, included headphones text, paid label/value, shipping, logo toggle, lights toggle, total, ROI defaults, WhatsApp message

## Date

- Always today's date. Never hardcode a past date.
- Format: "26 December 2026" (not "December 26, 2026")

## WhatsApp Message

- Include headset count and use case
- Format: "Hi Nic, I'd like to confirm my order for N headphones + 1 transmitter for my [use case]"
