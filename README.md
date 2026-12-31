# Nexvora Capital — Multi-Page Website (Clean Owner-Ready Template v4)

## Original Nexvora Logo Included

- **Header logo:** `assets/nexvora-logo.png` (original gold-and-silver Nexvora Capital mark with transparent background, placed at the top left beside the **NEXVORA CAPITAL** name across all **12 pages**).
- **Browser favicon:** `assets/favicon.png` (square `128x128` icon wired into every page's `<head>`).
- To swap the logo later, replace `assets/nexvora-logo.png` or update `brandLogoUrl` inside `site-config.js`.

All personal details, emails, phone/WhatsApp links, social handles, partner codes,
banking details, personal location, bot names, and prop-firm specifics have been
removed and replaced with safe placeholders.

## Quick Setup: Add the Real Owner's Details in ONE File

Open **`site-config.js`** in any code editor (e.g., VS Code) and fill in:

1. **Brand Identity**: `brandName`, `brandPrefix`, `brandSuffix`, `copyrightOwner`
2. **Owner Contact Info**: `ownerName`, `ownerHandle`, `location`, `supportEmail`, `phoneDisplay`, `whatsappNumber` (digits only with country code, no `+` or spaces)
3. **Social Links**: `tiktok`, `instagram`, `youtube`, `facebook`, `telegram`
4. **Pricing & Intake Status**: `pricing.monthlyPrice`, `pricing.lifetimePrice`, `intake.open`, `intake.closedLabel`
5. **Partner Broker**: `partnerBroker.name`, `partnerBroker.code`, `partnerBroker.referralUrl`, `partnerBroker.markets`
6. **Trading Bots**: `bots` array (names, tags, descriptions, feature bullets)
7. **Prop Firms**: `propFirms` array (names, summaries, bullets)
8. **Payment Methods**: `paymentMethods` array (titles & instructions)
9. **Legal Date**: `policyLastUpdated`

Save `site-config.js` and refresh the browser — all **12 HTML pages** update automatically.

## Included Files (18 total)
- `site-config.js` — Single file holding all owner details
- `script.js` — Shared config hydration, nav/dropdowns, modals, calculators, trade journal & WhatsApp launchers
- `style.css` — Shared dark-navy & gold responsive stylesheet
- `index.html`, `mentorship.html`, `bots.html`, `brokers.html`, `tools.html`, `reviews.html`, `about.html`, `faq.html`, `contact.html`, `refund-policy.html`, `privacy-policy.html`, `terms.html`
- `assets/nexvora-logo.png` — Transparent PNG of the original Nexvora logo mark
- `assets/favicon.png` — Square browser tab favicon
- `README.md` — This setup guide

> Note: Keep every file in the same folder when previewing locally or pushing to GitHub Pages.
> Also remember to update the static `<meta name="description">` and `<title>` tags if you change the brand name.
