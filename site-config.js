/**
 * =========================================================================
 *  REAL OWNER CONFIGURATION — EDIT THIS ONE FILE TO POPULATE ALL 12 PAGES
 * =========================================================================
 *  Leave any field empty ("") while preparing the site; safe placeholder
 *  text will display automatically and no unconfigured links will break.
 *  When you fill in a value and refresh any HTML page, every header,
 *  footer, contact card, form, broker box, and policy page updates at once.
 */

window.SITE_CONFIG = {
  // --- Brand Identity ---
  brandName: "Nexvora Capital",
  brandPrefix: "NEXVORA",       // Gradient first word in the header logo
  brandSuffix: "CAPITAL",       // Plain trailing word(s) in the header logo
  brandLogoUrl: "assets/nexvora-logo.png", // Bundled original Nexvora logo (transparent PNG)
  brandLogoAlt: "",             // Leave empty to default to "<brandName> logo"
  copyrightOwner: "",           // Defaults to brandName if empty

  // --- Real Owner / Contact Details ---
  ownerName: "",                // e.g. "Jane Banda"
  ownerHandle: "",              // e.g. "@janefx"
  location: "",                 // e.g. "City, Country"
  supportEmail: "",             // e.g. "support@yourdomain.com"
  phoneDisplay: "",             // e.g. "+1 555 123 4567"
  whatsappNumber: "",           // Digits ONLY with country code, no + or spaces (e.g. "15551234567")

  // --- Owner Social Media Links ---
  // Leave url empty ("") to keep a placeholder link. Set hideIfEmpty: true to hide unused networks.
  socialLinks: {
    tiktok:    { label: "TikTok",    handle: "", url: "" },
    instagram: { label: "Instagram", handle: "", url: "" },
    youtube:   { label: "YouTube",   handle: "", url: "" },
    facebook:  { label: "Facebook",  handle: "", url: "" },
    telegram:  { label: "Telegram",  handle: "", url: "" }
  },

  // --- Pricing (Kept from original template; change anytime) ---
  pricing: {
    monthlyPrice: "K1,000",
    monthlyPeriod: "/month",
    lifetimePrice: "$200",
    lifetimePeriod: "/once"
  },

  // --- Mentorship Intake Button (mentorship.html) ---
  intake: {
    open: true,
    openLabel: "Enrol in Monthly Access",
    closedLabel: "Closed – Wait For Next Class"
  },

  // --- Partner Broker Details (index.html, brokers.html, faq.html) ---
  partnerBroker: {
    name: "",                   // e.g. "Broker Name"
    code: "",                   // e.g. "ABC12345"
    referralUrl: "",            // e.g. "https://broker.com/?ref=ABC12345"
    markets: "Forex pairs, Metals, and Synthetic Indices"
  },

  // --- Trading Bots / Expert Advisors (bots.html & reviews.html dropdown) ---
  // Leave entries as-is or edit them with the owner's real EA names & features.
  bots: [
    {
      tag: "MT5 Expert Advisor",
      name: "[Bot / EA Name 1]",
      description: "[Add description of the owner's primary Expert Advisor — trend filtering, risk control, and entry logic.]",
      features: [
        "Trend-direction & momentum filtering",
        "Automatic breakeven protection",
        "Flexible hold-for-target or scalp exits",
        "Suited for experienced or coached traders"
      ]
    },
    {
      tag: "MT5 Scalping Engine",
      name: "[Bot / EA Name 2]",
      description: "[Add description of the owner's second Expert Advisor — supported pairs, timeframes, and stop management.]",
      features: [
        "Configurable breakeven trigger & offset",
        "Trailing stop & profit-target controls",
        "Floating close & risk safeguards",
        "Built for disciplined drawdown management"
      ]
    },
    {
      tag: "24/7 Setup Scanner",
      name: "[Scanner / Tool Name 3]",
      description: "[Add description of any companion indicator, alert tool, or scanner offered by the owner.]",
      features: [
        "Round-the-clock MT5 market monitoring",
        "Supports disciplined rule-based entries",
        "Reduces emotional chart-staring & FOMO",
        "Pairs directly with bootcamp concepts"
      ]
    }
  ],

  // --- Prop Firms (brokers.html) ---
  propFirms: [
    {
      name: "[Prop Firm Name 1]",
      summary: "[Add evaluation overview, phase targets, and payout notes for this prop firm.]",
      bullets: [
        "Track daily & max drawdown caps",
        "Avoid revenge sizing after losses",
        "Use demo testing for EA inputs"
      ]
    },
    {
      name: "[Prop Firm Name 2]",
      summary: "[Add consistency rule details, profit splits, and account types supported.]",
      bullets: [
        "Plan profit pacing per trading day",
        "Protect green days with breakeven",
        "Log every trade in your journal"
      ]
    },
    {
      name: "[Prop Firm Name 3]",
      summary: "[Add drawdown type (balance vs equity), news rules, and platform notes.]",
      bullets: [
        "Verify equity vs balance drawdown",
        "Check news window restrictions",
        "Align bot lot sizes to 0.5%–1% risk"
      ]
    }
  ],

  // --- Accepted Payment Methods (mentorship.html) ---
  paymentMethods: [
    {
      title: "[Payment Method 1]",
      details: "[Add mobile money / local payment details in site-config.js]"
    },
    {
      title: "[Payment Method 2]",
      details: "[Add bank name and transfer details in site-config.js]"
    },
    {
      title: "[Payment Method 3]",
      details: "[Add card / digital wallet / crypto details in site-config.js]"
    }
  ],

  // --- About Page Custom Story (optional overrides) ---
  aboutStory1: "",
  aboutStory2: "",

  // --- Policy Pages ---
  policyLastUpdated: ""         // e.g. "January 15, 2027"
};
