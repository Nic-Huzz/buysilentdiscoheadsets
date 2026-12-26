# Quote Generator Bugs & Spec for V2

## Bugs found in V1 (all discovered on Charles quote, Dec 26 2026)

### 1. No multi-currency support
- Script only outputs USD
- GBP was hacked on with sed commands, causing inconsistencies
- **Fix:** Auto-detect currency from country. UK = GBP, AU = AUD, CA = CAD, default USD
- Convert ALL values from a single base calculation, not per-line-item
- Currency symbol must appear in: HTML text, JS package data, JS selectPackage labels, JS updateTotal output, JS calcROI output, ROI slider labels, growth stage examples

### 2. Pre-ticked checkboxes don't update initial total
- When `--tick-logo` or `--tick-lights` is used, checkboxes are `checked` in HTML
- But `updateTotal()` doesn't run on page load, so displayed total excludes add-ons
- **Fix:** Add `updateTotal();` before `calcROI();` at end of script

### 3. Pre-ticked checkboxes get unchecked on package switch
- Switching to 22hp runs `logoCb.checked = false` (because logo is "Included")
- Switching back to 17hp runs the else branch but doesn't re-check
- **Fix:** In the else branch, set `logoCb.checked = true` when tick flags are active
- Store tick preference in a variable: `var defaultLogoTicked = true;`

### 4. Package card price doesn't include pre-ticked add-ons
- Card shows base price (£756) but total shows base + add-ons (£912)
- Customer sees two different numbers for the same package
- **Fix:** When tick flags are used, add their prices to the package card display price

### 5. JS references deleted HTML elements
- `included-lights-item` and `included-adcredit-item` elements removed from "Upgrade to 20+" section
- JS still references them, throws null error, blocks all subsequent updates
- **Fix:** Null-check all getElementById calls, or don't remove elements (hide with CSS instead)

### 6. No `--no-meta-ads` flag
- Currently requires manual deletion of Meta Ad Credit section
- **Fix:** Add flag that removes: Scale section ad credit card, included-adcredit-item, adcredit-line, JS references

## V2 Spec

### Input parameters

| Param | Required | Description |
|-------|----------|-------------|
| `--name` | Yes | Customer name |
| `--country` | Yes | Full country name. Auto-determines currency + shipping |
| `--headsets` | Yes | Paid headset count |
| `--slug` | Yes | URL slug |
| `--shipping` | No | Override shipping cost in USD. Omit = TBC. 20+ = auto free |
| `--use-case` | No | WhatsApp message text. Default "sessions" |
| `--business` | No | Business name for subtitle |
| `--tick-logo` | No | Pre-tick custom logo checkbox |
| `--tick-lights` | No | Pre-tick custom lights checkbox |
| `--no-meta-ads` | No | Remove $100 Meta Ad Credit entirely |

### Currency auto-detection

| Country contains | Currency | Symbol | Rate (from USD) |
|-----------------|----------|--------|----------------|
| "United Kingdom", "UK", "England", "Scotland", "Wales" | GBP | £ | 0.78 |
| "Australia" | AUD | A$ | 1.54 |
| "Canada" | CAD | C$ | 1.37 |
| Default | USD | $ | 1.00 |

Rates should be configurable at top of script.

### Pricing calculation (must be consistent)

```
baseHeadsetPrice = 45 USD
convertedHeadsetPrice = round(baseHeadsetPrice * rate)
headsetTotal = paid * convertedHeadsetPrice
transmitterPrice = round(179 * rate)
cablePrice = round(19 * rate)
equipmentTotal = headsetTotal + transmitterPrice + cablePrice

if paid >= 20:
  shipping = 0 (Included)
  logoPrice = 0 (Included)
  lightsPrice = 0 (Included)
else:
  shipping = round(shippingUSD * rate) or TBC
  logoPrice = round(150 * rate)
  lightsPrice = round(50 * rate)

baseTotal = equipmentTotal + shipping
tickedAddons = (tickLogo ? logoPrice : 0) + (tickLights ? lightsPrice : 0)
displayTotal = baseTotal + tickedAddons
```

ALL displayed values must come from this single calculation. No separate conversions.

### JS requirements

1. All currency symbols in JS must use the detected symbol (not hardcoded $)
2. `updateTotal()` must run on page load
3. Package switch must preserve tick state: store `defaultLogoTicked` and `defaultLightsTicked` booleans
4. All getElementById calls must null-check
5. Package card price must include pre-ticked add-on values
6. When `--no-meta-ads`: remove the ad credit card from Scale section, remove adcredit-item from included, remove adcredit-line from quote summary, remove JS references

### Template requirements (from this session's learnings)

1. Scale section: always visible (`display:none` removed)
2. Scale footer: "Included with every order. No setup fee."
3. No payment section (quotes are not invoices)
4. No "Generate Invoice" button
5. No "Best value" tag on 20hp package
6. "With every order" / "Upgrade to 20+ headphones to also get" subheadings in What's Included
7. Upgrade items: Free Shipping, Custom Logo, Custom Light Colours, $100 Meta Ad Credit (unless --no-meta-ads)
8. 3 video sections: Breathwork > Total Immersion > No Venue No Speakers No Limits
9. Date: today's date automatically
