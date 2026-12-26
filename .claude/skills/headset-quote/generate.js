#!/usr/bin/env node
/**
 * Quote Page Generator
 *
 * Reads cacp16563.html as the canonical template, substitutes customer fields,
 * and writes the output. Zero creativity. Pure substitution.
 *
 * Usage:
 *   node .claude/skills/headset-quote/generate.js \
 *     --name "Charles" \
 *     --country "United Kingdom" \
 *     --headsets 15 \
 *     --shipping 98 \
 *     --use-case "breathwork sessions" \
 *     --slug charles \
 *     [--business "Some Business"] \
 *     [--currency GBP] \
 *     [--gbp-rate 0.78]
 */

const fs = require('fs');
const path = require('path');

// Parse args
const args = {};
for (let i = 2; i < process.argv.length; i += 2) {
  const key = process.argv[i].replace(/^--/, '');
  args[key] = process.argv[i + 1];
}

// Required fields
const required = ['name', 'country', 'headsets', 'slug'];
for (const r of required) {
  if (!args[r]) {
    console.error(`Missing required argument: --${r}`);
    console.error('Usage: node generate.js --name "Name" --country "Country" --headsets 15 --slug name [--shipping 98] [--use-case "breathwork sessions"] [--business "Biz"] [--currency GBP] [--gbp-rate 0.78]');
    process.exit(1);
  }
}

// Constants
const HEADSET_PRICE = 45;
const TRANSMITTER_PRICE = 179;
const CABLE_PRICE = 19;
const FREE_HEADSETS = 2;
const LOGO_PRICE_UNDER_20 = 150;
const LIGHTS_PRICE_UNDER_20 = 50;
const FREE_SHIPPING_THRESHOLD = 20;

// Computed values
const paid = parseInt(args.headsets);
const total = paid + FREE_HEADSETS;
const headsetCost = paid * HEADSET_PRICE;
const equipmentTotal = headsetCost + TRANSMITTER_PRICE + CABLE_PRICE;
const shippingCost = parseInt(args.shipping || '0');
const shippingTBC = !args.shipping;
const shippingIncluded = paid >= FREE_SHIPPING_THRESHOLD;
const shippingLabel = shippingIncluded ? 'Included' : (shippingTBC ? `$${shippingCost} (TBC)` : `$${shippingCost}`);
const totalWithShipping = shippingIncluded ? equipmentTotal : equipmentTotal + shippingCost;
const logoPrice = paid >= FREE_SHIPPING_THRESHOLD ? 0 : LOGO_PRICE_UNDER_20;
const lightsPrice = paid >= FREE_SHIPPING_THRESHOLD ? 0 : LIGHTS_PRICE_UNDER_20;
const useCase = args['use-case'] || 'sessions';
const business = args.business || '';
const currency = args.currency || 'USD';
const gbpRate = parseFloat(args['gbp-rate'] || '0.78');
const isGBP = currency === 'GBP';
const today = new Date();
const dateStr = today.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

// 20hp upsell values (always the same)
const upsellPaid = 20;
const upsellTotal = upsellPaid + FREE_HEADSETS;
const upsellHeadsetCost = upsellPaid * HEADSET_PRICE;
const upsellEquipmentTotal = upsellHeadsetCost + TRANSMITTER_PRICE + CABLE_PRICE;

// GBP conversions
const toGBP = (usd) => Math.round(usd * gbpRate);
const fmtGBP = (usd) => `\u00A3${toGBP(usd).toLocaleString()}`;

// Read template
const projectRoot = path.resolve(__dirname, '../../..');
const templatePath = path.join(projectRoot, 'prototype/quotes/cacp16563.html');
let html = fs.readFileSync(templatePath, 'utf8');

// === SUBSTITUTIONS ===

// 1. Hero subtitle
html = html.replace(
  /12 Headphones \+ 1 Transmitter, United States/g,
  `${total} Headphones + 1 Transmitter, ${args.country}`
);

// 2. Date badge
html = html.replace(
  /Valid for 14 days - Prepared 19 December 2026/g,
  `Valid for 14 days - Prepared ${dateStr}`
);

// 3. Included headphones text
html = html.replace(
  /12 Headphones \(10 paid \+ 2 free promo\)/g,
  `${total} Headphones (${paid} paid + ${FREE_HEADSETS} free promo)`
);

// 4. Package selector - primary package
html = html.replace(/data-pkg="12"/g, `data-pkg="${total}"`);
html = html.replace(/value="12" checked/g, `value="${total}" checked`);
html = html.replace(/selectPackage\(12\)/g, `selectPackage(${total})`);
html = html.replace(
  /<span class="package-label">12 Headphones<\/span>/,
  `<span class="package-label">${total} Headphones</span>`
);
html = html.replace(
  /10 paid \+ 2 free promo<\/div>\s*<div class="promo-tag">2 free headphones included<\/div>\s*<div class="package-price">\s*\$748/,
  `${paid} paid + ${FREE_HEADSETS} free promo</div>\n          <div class="promo-tag">${FREE_HEADSETS} free headphones included</div>\n          <div class="package-price">\n            $${totalWithShipping.toLocaleString()}`
);

// 5. Package selector - shipping text on primary
const primaryShipText = shippingIncluded ? 'inc. shipping' : (shippingTBC ? `inc. $${shippingCost} shipping (TBC)` : `inc. $${shippingCost} shipping`);
html = html.replace(
  /inc\. \$100 shipping \(TBC\)/,
  primaryShipText
);

// 6. Remove best-value tag
html = html.replace(/<div class="best-value-tag">Best value<\/div>\n/g, '');

// 7. Quote summary - paid label
html = html.replace(
  /10x Premium Headphones <span class="unit-price">\(\$45 each\)<\/span>/,
  `${paid}x Premium Headphones <span class="unit-price">($${HEADSET_PRICE} each)</span>`
);

// 8. Quote summary - paid value
html = html.replace(
  /id="paid-value">\$450</,
  `id="paid-value">$${headsetCost.toLocaleString()}<`
);

// 9. Quote summary - shipping
html = html.replace(
  /Shipping to United States/g,
  `Shipping to ${args.country}`
);
html = html.replace(
  /id="shipping-value">\$100 \(TBC\)</,
  shippingIncluded
    ? `id="shipping-value" style="color:#16a34a;">Included<`
    : `id="shipping-value">${shippingLabel}<`
);

// 10. Quote summary - total
html = html.replace(
  /id="quote-total">\$748</,
  `id="quote-total">$${totalWithShipping.toLocaleString()}<`
);

// 11. Shipping note
html = html.replace(
  /Typical delivery to the United States/g,
  `Typical delivery to ${args.country}`
);

// 12. Timeline shipping country
html = html.replace(
  /Shipped direct to your door in the United States\./g,
  `Shipped direct to your door in ${args.country}.`
);

// 13. JS packages object
const jsPackages = `var packages = {
  ${total}: { total: ${total}, paid: ${paid}, free: ${FREE_HEADSETS}, headsetCost: ${headsetCost}, equipmentTotal: ${equipmentTotal}, shippingIncluded: ${shippingIncluded}, shippingLabel: '${shippingLabel}', shippingCost: ${shippingCost}, logoPrice: ${logoPrice}, lightsPrice: ${lightsPrice} },
  ${upsellTotal}: { total: ${upsellTotal}, paid: ${upsellPaid}, free: ${FREE_HEADSETS}, headsetCost: ${upsellHeadsetCost}, equipmentTotal: ${upsellEquipmentTotal}, shippingIncluded: true, shippingLabel: 'Included', logoPrice: 0, lightsPrice: 0 }
};`;
html = html.replace(
  /var packages = \{[\s\S]*?\};/,
  jsPackages
);

// 14. JS currentPkg
html = html.replace(/var currentPkg = 12;/, `var currentPkg = ${total};`);

// 15. JS selectPackage country in subtitle
html = html.replace(
  /pkg\.total \+ ' Headphones \+ 1 Transmitter, United States'/g,
  `pkg.total + ' Headphones + 1 Transmitter, ${args.country}'`
);

// 16. WhatsApp message
html = html.replace(
  /for my breathwork sessions/g,
  `for my ${useCase}`
);

// 17. ROI defaults
html = html.replace(
  /id="roi-attendees" value="12"/,
  `id="roi-attendees" value="${total}"`
);
html = html.replace(
  /id="roi-investment">\$748</,
  `id="roi-investment">$${totalWithShipping.toLocaleString()}<`
);

// 18. Scale section - always visible
html = html.replace(
  /id="scale-section" style="padding:3rem 0;display:none;"/,
  'id="scale-section" style="padding:3rem 0;"'
);

// 19. Remove JS that hides scale
html = html.replace(
  /document\.getElementById\('scale-section'\)\.style\.display = pkg\.paid >= 20 \? '' : 'none';/,
  ''
);

// 20. Scale footer text
html = html.replace(
  /Included with orders of 20\+ headphones\. No setup fee\./,
  'Included with every order. No setup fee.'
);

// 21. What's Included - add subheadings and upgrade items for under-20 orders
if (paid < FREE_SHIPPING_THRESHOLD) {
  // Add "With every order" subheading before the included grid
  html = html.replace(
    '<h2 class="section-heading">What\'s Included</h2>\n      <div class="included-grid">',
    '<h2 class="section-heading">What\'s Included</h2>\n      <p style="text-align:center;font-size:0.85rem;color:var(--gray-medium);margin-bottom:1.5rem;margin-top:-1rem;">With every order</p>\n      <div class="included-grid">'
  );

  // Replace hidden items with visible upgrade section
  html = html.replace(
    /        <div class="included-item" id="included-lights-item" style="display:none;">[\s\S]*?<\/div>\s*<div class="included-item" id="included-adcredit-item" style="display:none;">[\s\S]*?<\/div>\s*<\/div>/,
    `      </div>
      <p style="text-align:center;font-size:0.85rem;color:var(--purple-dark);font-weight:600;margin:2rem 0 1rem;">Upgrade to 20+ headphones to also get</p>
      <div class="included-grid">
        <div class="included-item" style="border:1px solid rgba(94,23,235,0.15);background:rgba(94,23,235,0.03);">
          <span class="icon">\uD83D\uDE9A</span>
          <p><strong>Free Shipping</strong> Air DDP (door to door, customs included) anywhere in the world.</p>
        </div>
        <div class="included-item" style="border:1px solid rgba(94,23,235,0.15);background:rgba(94,23,235,0.03);">
          <span class="icon">\uD83C\uDFF7\uFE0F</span>
          <p><strong>Custom Logo</strong> Your logo printed on the side panel of every headphone. Free at 20+.</p>
        </div>
        <div class="included-item" style="border:1px solid rgba(94,23,235,0.15);background:rgba(94,23,235,0.03);">
          <span class="icon">\uD83C\uDFA8</span>
          <p><strong>Custom Light Colours</strong> Match your brand colours across all 3 LED channels. Free.</p>
        </div>
        <div class="included-item" style="border:1px solid rgba(94,23,235,0.15);background:rgba(94,23,235,0.03);">
          <span class="icon">\uD83D\uDCE3</span>
          <p><strong>$100 Meta Ad Credit</strong> We create and fund your first Meta ad campaign.</p>
        </div>
      </div>`
  );
}

// Write output
const outputPath = path.join(projectRoot, `prototype/quotes/${args.slug}.html`);
fs.writeFileSync(outputPath, html);
console.log(`Quote generated: ${outputPath}`);
console.log(`URL: buysilentdiscoheadphones.com/quotes/${args.slug}`);
console.log(`---`);
console.log(`${total} headphones (${paid} paid + ${FREE_HEADSETS} free)`);
console.log(`Headsets: $${headsetCost} | TX: $${TRANSMITTER_PRICE} | Cable: $${CABLE_PRICE}`);
console.log(`Shipping: ${shippingIncluded ? 'Included (20+)' : shippingLabel}`);
console.log(`Total: $${totalWithShipping}`);
if (paid < FREE_SHIPPING_THRESHOLD) {
  console.log(`Logo: $${logoPrice} add-on | Lights: $${lightsPrice} add-on`);
  console.log(`20hp upsell: $${upsellEquipmentTotal} (shipping, logo, lights all free)`);
}
