---
name: headset-quote
description: >-
  Use when creating a quote page for headset sales. Triggers on "quote for
  [name]", "create a quote", "new quote", or when a lead needs a quote page.
  Runs a Node.js script that mechanically generates from the canonical template.
  Do NOT manually edit quote HTML. Do NOT delegate to agents.
user_invocable: true
---

# Headset Quote Generator

Generate quote pages by running the generate.js script. Zero manual editing. Zero agent delegation.

## Usage

```bash
node .claude/skills/headset-quote/generate.js \
  --name "Name" \
  --country "Country" \
  --headsets 15 \
  --shipping 98 \
  --use-case "breathwork sessions" \
  --slug name-slug
```

## Required Parameters

| Param | Description |
|-------|-------------|
| `--name` | Customer first name |
| `--country` | Full country name (e.g. "United Kingdom", "United States", "Australia") |
| `--headsets` | Number of PAID headsets (2 free added automatically) |
| `--slug` | URL slug for the quote page filename |

## Optional Parameters

| Param | Default | Description |
|-------|---------|-------------|
| `--shipping` | 0 (shows TBC) | Shipping cost in USD. Omit if unknown. |
| `--use-case` | "sessions" | Use case for WhatsApp message (e.g. "breathwork sessions") |
| `--business` | "" | Business name for Bill To section |

## Shipping Rates (from SHIPPING.md)

| Country | 10hp (~5.5kg) | 20hp (~8kg) | 30hp+ |
|---------|--------------|-------------|-------|
| UK | $98 | Free (20+) | Free |
| US | $125 | Free (20+) | Free |
| Germany | $102 | Free (20+) | Free |
| Australia | Ask Nic | Free (20+) | Free |

## After Running

1. Verify the output: `open prototype/quotes/[slug].html`
2. Git commit and push: quote pages only go live after push
3. Share URL: `buysilentdiscoheadphones.com/quotes/[slug]`

## What the Script Does Automatically

- Reads cacp16563.html as the canonical template
- Calculates all pricing ($45/hp, $179/tx, $19 cable)
- Adds 2 free promo headsets
- Shows 20hp upsell package (with free shipping, logo, lights)
- Makes Scale section always visible
- Adds "With every order" / "Upgrade to 20+" subheadings in included list
- Removes payment section (quotes are not invoices)
- Removes "Best value" tag
- Sets today's date
- Updates ROI calculator defaults
- Updates WhatsApp CTA message

## Rules

1. Always run the script. Never manually edit quote HTML.
2. Always verify the output in browser before pushing.
3. Always git commit + push immediately after verification.
4. If the script output needs a fix, fix the SCRIPT, not the HTML.
