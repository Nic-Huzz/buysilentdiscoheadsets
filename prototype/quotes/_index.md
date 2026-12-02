# Quote Template Index
Last updated: 2026-12-02

---

## Base Templates

| Template | Style | Use for |
|----------|-------|---------|
| `daniel.html` | Multi-package, split-hero | < 20 headsets (all niches) |
| `alyce.html` | Single-package, centered hero | ≥ 20 headsets (all niches) |

> Warning: Confirm both are pushed to GitHub before using this system.

---

## NEVER FETCH THESE - identical across all quotes

- All CSS / style variables / responsive breakpoints
- Header bar (logo + "Personal Quote" tag)
- Equipment cards (headphone + transmitter specs)
- "What's Included" icons layout (only text/qty changes)
- "Order to Your Door" 4-step timeline layout
- "We've Got Your Back" upsells (Video Pack, Website, Scale App)
- FAQ section
- Footer + sticky CTA structure
- ROI calculator structure

---

## VARIABLE BLOCKS (exact line ranges - update after first fetch)

| Block | What it is | Lines (daniel.html) |
|-------|-----------|----------------|
| META | Page title + meta description | TBC |
| HERO_NAME | h1 "Your Quote, {Name}" | TBC |
| CISCO_QUOTE | Endorsement blurb (stays same) | TBC |
| PKG_A_LABEL | "Package A - X Headsets" | TBC |
| PKG_A_ITEMS | Line items + prices for Pkg A | TBC |
| PKG_B_LABEL | "Package B - X Headsets" | TBC |
| PKG_B_ITEMS | Line items + prices for Pkg B | TBC |
| USE_CASE | Video/niche section | TBC |
| ROI_DEFAULTS | JS default values (qty, price, sessions) | TBC |
| PKG_JS | Package switcher JS (totals, CTA, WhatsApp links) | TBC |
| WA_LINKS | WhatsApp CTA href messages | TBC |

> Warning: Line numbers marked TBC - lock these in after first full fetch of daniel.html.

---

## WHAT CHANGES PER QUOTE

| Variable | Description | Example (Kelly) |
|----------|-------------|-----------------|
| `{{SLUG}}` | Filename + URL slug | kelly |
| `{{NAME}}` | Lead first name | Kelly |
| `{{PKG_A_QTY}}` | Total headsets in Pkg A | 10 |
| `{{PKG_B_QTY}}` | Total headsets in Pkg B | 20 |
| `{{PKG_A_PAID}}` | Paid headsets in Pkg A | 8 |
| `{{PKG_B_PAID}}` | Paid headsets in Pkg B | 18 |
| `{{CURRENCY_SYMBOL}}` | Currency symbol | $ |
| `{{CURRENCY_CODE}}` | Currency code | USD |
| `{{UNIT_PRICE}}` | Price per headset | 45 |
| `{{TRANSMITTER_PRICE}}` | Price per transmitter | 179 |
| `{{CABLE_PRICE}}` | Price per cable | 19 |
| `{{PKG_A_SUBTOTAL}}` | Headsets subtotal Pkg A | 360 |
| `{{PKG_A_TOTAL}}` | Full total Pkg A (excl shipping) | 548 |
| `{{PKG_B_SUBTOTAL}}` | Headsets subtotal Pkg B | 810 |
| `{{PKG_B_TOTAL}}` | Full total Pkg B | 1167 |
| `{{PKG_A_SHIPPING}}` | Shipping line Pkg A | $100 TBC |
| `{{PKG_B_SHIPPING}}` | Shipping line Pkg B | Free |
| `{{LOGO_PRICE}}` | Custom logo add-on price | 150 |
| `{{USE_CASE}}` | Niche key (see variants below) | breathwork |
| `{{DELIVERY_COUNTRY}}` | Delivery destination text | USA |
| `{{WA_NUMBER}}` | WhatsApp number with country code | 61XXXXXXXXX |
| `{{WA_MESSAGE_A}}` | Pre-filled WA message for Pkg A | Hi, I'd like to order Package A - 10 headsets for Kelly |
| `{{WA_MESSAGE_B}}` | Pre-filled WA message for Pkg B | Hi, I'd like to order Package B - 20 headsets for Kelly |
| `{{DATE_PREPARED}}` | Quote date | 2 December 2026 |

---

## USE-CASE SECTION VARIANTS

| Key | Heading | Bullet 1 | Bullet 2 | Bullet 3 |
|-----|---------|----------|----------|----------|
| `breathwork` | "Deeper Drops, Bigger Releases" | Cocoon of sound - zero distractions | Crystal-clear cues for every participant | Deeper for all levels, every time |
| `dance` | "Epic Sound, Anywhere" | Beaches, rooftops, anywhere you want | LED visuals, no noise complaints | Unforgettable atmosphere |
| `yoga` | "Your Voice, Perfectly Delivered" | No shouting over wind or music | Run classes anywhere - no venue limits | Focused, connected participants |
| `fitness` | "Funnest Workout People Have Ever Experienced" | Burns more than CrossFit | Music hits different through headphones | Clients post it, classes go viral |
| `sound_baths` | "Every Frequency, Crystal Clear" | Layers of sound without bleed | Works indoors and outdoors | Participants feel fully immersed |

---

## EXISTING QUOTES

| File | Lead | Currency | Qty (A/B) | Use Case | Template | Last Updated |
|------|------|----------|-----------|----------|----------|--------------|
| daniel.html | Daniel | USD | 10/20 | Breathwork | Multi-pkg | TBC |
| david.html | David | USD | 10/20 | Breathwork | Multi-pkg | TBC |
| alice.html | Alice | USD | 25 | Fitness | Single-pkg | TBC |
| chris.html | Chris | USD | 20 | Dance | Single-pkg | TBC |
| shawna.html | Shawna | CAD | 12/22 | Breathwork | Multi-pkg | TBC |
| gayl.html | Gayl | USD | 15/22 | Breathwork | Multi-pkg | TBC |
| alyce.html | Alyce | AUD | 25 | Meditation | Single-pkg | TBC |
| charles.html | Charles | GBP | 3/12 | Breathwork | Multi-pkg | TBC |
| klubbers.html | Klubbers | USD | 12/22 | Dance | Multi-pkg | TBC |
| tanya.html | Tanya | CAD | 30 | Mixed | Single-pkg | TBC |
| dupree.html | Dupree | USD | 25 | Breathwork/Dance | Single-pkg | TBC |
| kelly-m.html | Kelly | USD | 12/22 | Breathwork | Multi-pkg | 2026-12-02 |

> Warning: Canonical single-package base = alyce.html. alice.html is a lead quote, not a template.

---

## WORKFLOW - How to build a new quote

1. Get from Huzz: name, use case(s), country, headset qty, any custom notes
2. Auto-decide: currency, template (multi vs single), package totals, promo line
3. Fetch _index.md (this file) - tiny, no truncation
4. Fetch only the VARIABLE BLOCKS from base template using line ranges
5. Duplicate base, swap all {{PLACEHOLDERS}}
6. Push as prototype/quotes/{{SLUG}}.html
7. Share URL: buysilentdiscoheadphones.com/quotes/{{SLUG}}

---

## NOTES

- WhatsApp number: 61423220241
- Scale App promo: currently 3 months free
- Warranty: currently 1-year (some old quotes say 10-month - update if spotted)
- Range: 250m (NOT 500m)
- Transmitter: $179 USD (updated Nov 2026)
- Promo: 2 free headsets with any order (min 10 paid). Extended through December 2026.
- Custom logo: Included free at 20+ headsets, paid add-on under 20
- Custom LED colours: 20+ options, included free at 20+ headsets
- Deploy from prototype/ directory to Vercel project "prototype" (NOT "headset-sales")
- All quotes use "Included" not "Free" for included items
- Never use em dashes - use periods, commas, or " - "
- Headphones are on-ear (never "over-ear")
- Founder bio: "priced for facilitators, not nightclubs" (NOT "51% less")
