const CFG = window.SITE_CONFIG || {};

function getNestedValue(obj, path) {
  return path.split(".").reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : undefined), obj);
}

function cleanText(value) {
  return typeof value === "string" ? value.trim() : "";
}

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = String(text ?? "");
  return div.innerHTML;
}

function getWhatsappDigits() {
  return cleanText(CFG.whatsappNumber).replace(/\D/g, "");
}

function buildWhatsappUrl(message) {
  const digits = getWhatsappDigits();
  if (!digits) return "";
  const encoded = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${digits}${encoded}`;
}

// Toast Notification Helper
const toastEl = document.getElementById("toast");
let toastTimer;

function showToast(message) {
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("show"), 3000);
}

// Hydrate All Owner Details From site-config.js
function applySiteConfig() {
  // 1. Update Header Brand Logo (Image + Text side by side)
  const prefix = cleanText(CFG.brandPrefix);
  const suffix = cleanText(CFG.brandSuffix);
  if (prefix || suffix) {
    document.querySelectorAll("[data-brand-logo-text]").forEach((el) => {
      el.innerHTML = `<span class="brand-gradient">${escapeHtml(prefix)}</span>${suffix ? " " + escapeHtml(suffix) : ""}`;
    });
  }

  const logoUrl = cleanText(CFG.brandLogoUrl);
  const logoAlt = cleanText(CFG.brandLogoAlt) || `${cleanText(CFG.brandName) || "Brand"} logo`;
  document.querySelectorAll("[data-brand-logo-img]").forEach((img) => {
    if (!logoUrl) {
      img.hidden = true;
      return;
    }
    img.alt = logoAlt;
    const showLogo = () => {
      img.hidden = false;
    };
    const hideLogo = () => {
      img.hidden = true;
    };
    img.addEventListener("load", showLogo);
    img.addEventListener("error", hideLogo);

    if (img.getAttribute("src") !== logoUrl) {
      img.setAttribute("src", logoUrl);
    } else if (img.complete) {
      if (img.naturalWidth > 0) {
        showLogo();
      } else {
        hideLogo();
      }
    }
  });

  // 2. Plain text bindings (keep raw HTML placeholder if config value is empty)
  document.querySelectorAll("[data-config-text]").forEach((el) => {
    const key = el.dataset.configText;
    let val = cleanText(getNestedValue(CFG, key));
    if (!val && key === "copyrightOwner") {
      val = cleanText(CFG.brandName);
    }
    if (!val && key === "aboutStory1") {
      const owner = cleanText(CFG.ownerName) || "[Owner Full Name]";
      const handle = cleanText(CFG.ownerHandle) || "[Owner Handle]";
      const loc = cleanText(CFG.location) || "[City, Country]";
      const brand = cleanText(CFG.brandName) || "Nexvora Capital";
      val = `Founded in ${loc} by ${owner} (${handle}), ${brand} focuses on solving a practical challenge facing retail traders: too many people jump into automated trading or live accounts without understanding market structure, drawdown control, or trading psychology.`;
    }
    if (val) {
      el.textContent = val;
    }
  });

  // 3. WhatsApp Links
  document.querySelectorAll("[data-wa-link]").forEach((el) => {
    const msg = el.dataset.waLink || "";
    const url = buildWhatsappUrl(msg);
    if (url) {
      el.setAttribute("href", url);
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener noreferrer");
      if (el.textContent.trim() === "[WhatsApp Link]") {
        el.textContent = "WhatsApp";
      }
    } else {
      el.setAttribute("href", "#");
      el.addEventListener("click", (e) => {
        e.preventDefault();
        showToast("Owner WhatsApp number not set yet — update site-config.js.");
      });
    }
  });

  // 4. Email Links
  const email = cleanText(CFG.supportEmail);
  document.querySelectorAll("[data-email-link]").forEach((el) => {
    if (email) {
      el.setAttribute("href", `mailto:${email}`);
      if (el.textContent.trim() === "[Owner Email]") {
        el.textContent = "Email";
      }
    } else {
      el.setAttribute("href", "#");
      el.addEventListener("click", (e) => {
        e.preventDefault();
        showToast("Owner email not set yet — update site-config.js.");
      });
    }
  });

  // 5. Partner Broker Referral Link
  const referralUrl = cleanText(CFG.partnerBroker && CFG.partnerBroker.referralUrl);
  document.querySelectorAll("[data-partner-link]").forEach((el) => {
    if (referralUrl) {
      el.setAttribute("href", referralUrl);
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener noreferrer");
    } else {
      el.setAttribute("href", "#");
      el.addEventListener("click", (e) => {
        e.preventDefault();
        showToast("Partner referral link not set yet — update partnerBroker.referralUrl in site-config.js.");
      });
    }
  });

  // 6. Social Links (Footer & Contact/Reviews slots)
  const socials = CFG.socialLinks || {};
  document.querySelectorAll("[data-social]").forEach((el) => {
    const key = el.dataset.social;
    const entry = socials[key];
    const url = entry ? cleanText(entry.url) : "";
    const label = entry ? cleanText(entry.label) : key;
    const handle = entry ? cleanText(entry.handle) : "";

    if (url) {
      el.setAttribute("href", url);
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener noreferrer");
      el.textContent = handle ? `${label} (${handle})` : label;
    } else {
      el.setAttribute("href", "#");
      el.addEventListener("click", (e) => {
        e.preventDefault();
        showToast(`Owner ${label} link not set yet — update socialLinks.${key} in site-config.js.`);
      });
    }
  });

  // Populate extra configured networks in footer (e.g. Facebook / Telegram) if filled
  const footerSocials = document.getElementById("footerSocials");
  if (footerSocials) {
    ["facebook", "telegram"].forEach((key) => {
      const entry = socials[key];
      if (entry && cleanText(entry.url)) {
        const a = document.createElement("a");
        a.href = cleanText(entry.url);
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.textContent = cleanText(entry.handle)
          ? `${entry.label} (${cleanText(entry.handle)})`
          : entry.label;
        footerSocials.insertBefore(a, footerSocials.firstChild);
      }
    });
  }

  // 7. Dynamic Bot Cards (bots.html)
  const botsGrid = document.getElementById("botsGrid");
  if (botsGrid && Array.isArray(CFG.bots) && CFG.bots.length) {
    botsGrid.innerHTML = CFG.bots
      .map(
        (bot) => `
        <article class="card bot-card">
          <div class="card-header">
            <span class="status-dot"></span>
            <span>${escapeHtml(bot.tag || "MT5 Tool")}</span>
          </div>
          <h3>${escapeHtml(bot.name)}</h3>
          <p style="color: var(--color-text-muted); margin: 12px 0 16px;">${escapeHtml(bot.description)}</p>
          <ul class="check-list">
            ${(bot.features || []).map((f) => `<li>${escapeHtml(f)}</li>`).join("")}
          </ul>
        </article>`
      )
      .join("");
  }

  // 8. Dynamic Prop Firm Cards (brokers.html)
  const propFirmsGrid = document.getElementById("propFirmsGrid");
  if (propFirmsGrid && Array.isArray(CFG.propFirms) && CFG.propFirms.length) {
    propFirmsGrid.innerHTML = CFG.propFirms
      .map(
        (firm) => `
        <article class="card">
          <h3>${escapeHtml(firm.name)}</h3>
          <p style="color: var(--color-text-muted); margin: 10px 0 14px;">${escapeHtml(firm.summary)}</p>
          <ul class="check-list">
            ${(firm.bullets || []).map((b) => `<li>${escapeHtml(b)}</li>`).join("")}
          </ul>
        </article>`
      )
      .join("");
  }

  // 9. Dynamic Payment Methods (mentorship.html)
  const paymentGrid = document.getElementById("paymentMethodsGrid");
  if (paymentGrid && Array.isArray(CFG.paymentMethods) && CFG.paymentMethods.length) {
    paymentGrid.innerHTML = CFG.paymentMethods
      .map(
        (pm) => `
        <div class="card">
          <h3>${escapeHtml(pm.title)}</h3>
          <p style="color: var(--color-text-muted); margin-top: 8px;">${escapeHtml(pm.details)}</p>
        </div>`
      )
      .join("");
  }

  // 10. Dynamic Review Dropdown Options (reviews.html)
  const revProgram = document.getElementById("revProgram");
  if (revProgram && Array.isArray(CFG.bots) && CFG.bots.length) {
    const options = ["Forex Bootcamp & Mentorship"];
    CFG.bots.forEach((b) => {
      if (cleanText(b.name)) options.push(cleanText(b.name));
    });
    const life = cleanText(CFG.pricing && CFG.pricing.lifetimePrice);
    const monthly = cleanText(CFG.pricing && CFG.pricing.monthlyPrice);
    options.push(life ? `Lifetime License (${life})` : "Lifetime License");
    options.push(monthly ? `Monthly Access (${monthly}/mo)` : "Monthly Access");

    revProgram.innerHTML = options
      .map((label) => `<option value="${escapeHtml(label)}">${escapeHtml(label)}</option>`)
      .join("");
  }

  // 11. Page <title> brand update if brandName customized
  const brandName = cleanText(CFG.brandName);
  if (brandName && brandName !== "Nexvora Capital" && document.title.includes("Nexvora Capital")) {
    document.title = document.title.replace("Nexvora Capital", brandName);
  }
}

applySiteConfig();

// Mobile Navigation Toggle
const mobileToggle = document.getElementById("mobileToggle");
const navLinks = document.getElementById("navLinks");

if (mobileToggle && navLinks) {
  mobileToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("active");
    mobileToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("active");
      mobileToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// Nav "More" Dropdown Toggle
document.querySelectorAll(".dropdown-trigger").forEach((trigger) => {
  trigger.addEventListener("click", (e) => {
    e.stopPropagation();
    const wrapper = trigger.closest(".nav-dropdown");
    const isOpen = wrapper.classList.toggle("open");
    trigger.setAttribute("aria-expanded", String(isOpen));
  });
});

document.addEventListener("click", () => {
  document.querySelectorAll(".nav-dropdown.open").forEach((el) => {
    el.classList.remove("open");
    const btn = el.querySelector(".dropdown-trigger");
    if (btn) btn.setAttribute("aria-expanded", "false");
  });
});

// Set Current Year in Footer
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}

// Copy Partner Code Button (reads dynamically from site-config.js)
document.querySelectorAll("[data-copy-config]").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const value = cleanText(getNestedValue(CFG, btn.dataset.copyConfig));
    if (!value) {
      showToast("Partner code not set yet — update partnerBroker.code in site-config.js.");
      return;
    }
    try {
      await navigator.clipboard.writeText(value);
      showToast(`Copied partner code: ${value}`);
    } catch {
      const temp = document.createElement("textarea");
      temp.value = value;
      document.body.appendChild(temp);
      temp.select();
      document.execCommand("copy");
      temp.remove();
      showToast(`Copied partner code: ${value}`);
    }
  });
});

// Mentorship Intake Status Toggle (driven by site-config.js)
const intakeCfg = CFG.intake || {};
const intakeStatusBtn = document.getElementById("intakeStatusBtn");

if (intakeStatusBtn) {
  if (intakeCfg.open === false) {
    intakeStatusBtn.textContent = cleanText(intakeCfg.closedLabel) || "Closed – Wait For Next Class";
    intakeStatusBtn.classList.remove("btn-gold");
    intakeStatusBtn.classList.add("btn-closed");
    intakeStatusBtn.setAttribute("aria-disabled", "true");
    intakeStatusBtn.addEventListener("click", (e) => {
      e.preventDefault();
      showToast("Intake is currently closed. Check back for the next class.");
    });
  } else if (cleanText(intakeCfg.openLabel)) {
    intakeStatusBtn.textContent = cleanText(intakeCfg.openLabel);
  }
}

// Modal Open / Close
function openModal(id) {
  const modal = document.getElementById(id);
  if (!modal) return;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}

function closeModal(id) {
  const modal = document.getElementById(id);
  if (!modal) return;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

document.querySelectorAll("[data-open-modal]").forEach((btn) => {
  btn.addEventListener("click", () => openModal(btn.dataset.openModal));
});

document.querySelectorAll("[data-close-modal]").forEach((el) => {
  el.addEventListener("click", () => closeModal(el.dataset.closeModal));
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    document.querySelectorAll(".modal.open").forEach((m) => closeModal(m.id));
  }
});

// Risk & Lot Calculator (tools.html)
const riskForm = document.getElementById("riskForm");
const dollarRiskEl = document.getElementById("dollarRisk");
const lotSizeEl = document.getElementById("lotSize");
const targetProfitEl = document.getElementById("targetProfit");

function calculateRisk() {
  if (!dollarRiskEl || !lotSizeEl) return;
  const balance = parseFloat(document.getElementById("balance").value) || 0;
  const riskPct = parseFloat(document.getElementById("riskPct").value) || 0;
  const slPips = parseFloat(document.getElementById("slPips").value) || 1;
  const rrRatioEl = document.getElementById("rrRatio");
  const rrRatio = rrRatioEl ? parseFloat(rrRatioEl.value) || 0 : 0;

  const dollarRisk = balance * (riskPct / 100);
  const lots = dollarRisk / (slPips * 10);

  dollarRiskEl.textContent = `$${dollarRisk.toFixed(2)}`;
  lotSizeEl.textContent = `${lots.toFixed(2)} Lots`;
  if (targetProfitEl) {
    targetProfitEl.textContent = `$${(dollarRisk * rrRatio).toFixed(2)}`;
  }
}

if (riskForm) {
  riskForm.addEventListener("submit", (e) => {
    e.preventDefault();
    calculateRisk();
  });
  calculateRisk();
}

// Prop-Firm Daily Drawdown Guard (tools.html)
const drawdownForm = document.getElementById("drawdownForm");
function calculateDrawdown() {
  const maxLossEl = document.getElementById("ddMaxLoss");
  const riskDollarEl = document.getElementById("ddRiskDollar");
  const maxLossesEl = document.getElementById("ddMaxLosses");
  if (!maxLossEl || !riskDollarEl || !maxLossesEl) return;

  const ddBalance = parseFloat(document.getElementById("ddBalance").value) || 0;
  const ddLimitPct = parseFloat(document.getElementById("ddLimitPct").value) || 0;
  const ddRiskPct = parseFloat(document.getElementById("ddRiskPct").value) || 0.1;

  const maxLoss = ddBalance * (ddLimitPct / 100);
  const riskDollar = ddBalance * (ddRiskPct / 100);
  const maxLosses = riskDollar > 0 ? Math.floor(maxLoss / riskDollar) : 0;

  maxLossEl.textContent = `$${maxLoss.toFixed(2)}`;
  riskDollarEl.textContent = `$${riskDollar.toFixed(2)}`;
  maxLossesEl.textContent = `${maxLosses} trades`;
}

if (drawdownForm) {
  drawdownForm.addEventListener("submit", (e) => {
    e.preventDefault();
    calculateDrawdown();
  });
  calculateDrawdown();
}

// Digital Trade Journal (tools.html - localStorage)
const journalForm = document.getElementById("journalForm");
const journalList = document.getElementById("journalList");
const clearJournalBtn = document.getElementById("clearJournalBtn");
const exportJournalBtn = document.getElementById("exportJournalBtn");
const STORAGE_KEY = "nexvora_trade_journal";

function getTrades() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function saveTrades(trades) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(trades));
}

function renderTrades() {
  if (!journalList) return;
  const trades = getTrades();
  journalList.innerHTML = "";

  const countEl = document.getElementById("journalCount");
  const winRateEl = document.getElementById("journalWinRate");
  const netPnlEl = document.getElementById("journalNetPnl");

  const wins = trades.filter((t) => t.pnl > 0).length;
  const netPnl = trades.reduce((sum, t) => sum + (Number(t.pnl) || 0), 0);
  const winRate = trades.length ? (wins / trades.length) * 100 : 0;

  if (countEl) countEl.textContent = String(trades.length);
  if (winRateEl) winRateEl.textContent = `${winRate.toFixed(0)}%`;
  if (netPnlEl) {
    netPnlEl.textContent = `${netPnl >= 0 ? "+" : "-"}$${Math.abs(netPnl).toFixed(2)}`;
    netPnlEl.style.color = netPnl >= 0 ? "#F5B921" : "#ef4444";
  }

  if (trades.length === 0) {
    journalList.innerHTML = `<li style="color:#9E9E9E;font-size:0.85rem;">No trades logged yet.</li>`;
    return;
  }

  trades.forEach((trade, index) => {
    const isWin = trade.pnl >= 0;
    const li = document.createElement("li");
    li.className = `journal-item ${isWin ? "win" : "loss"}`;
    li.innerHTML = `
      <span><strong>${escapeHtml(trade.pair)}</strong> (${escapeHtml(trade.direction)})</span>
      <span>
        <strong style="color:${isWin ? "#F5B921" : "#ef4444"}">
          ${isWin ? "+" : "-"}$${Math.abs(trade.pnl).toFixed(2)}
        </strong>
        <button class="delete-btn" data-index="${index}" title="Delete">&times;</button>
      </span>
    `;
    journalList.appendChild(li);
  });

  journalList.querySelectorAll(".delete-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const idx = parseInt(e.currentTarget.dataset.index, 10);
      const updated = getTrades();
      updated.splice(idx, 1);
      saveTrades(updated);
      renderTrades();
    });
  });
}

if (journalForm) {
  journalForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const pair = document.getElementById("pair").value.trim().toUpperCase();
    const direction = document.getElementById("direction").value;
    const pnl = parseFloat(document.getElementById("pnl").value);

    if (!pair || isNaN(pnl)) return;

    const trades = getTrades();
    trades.unshift({ pair, direction, pnl, date: new Date().toISOString().slice(0, 10) });
    saveTrades(trades);
    renderTrades();
    journalForm.reset();
    showToast("Trade logged locally.");
  });
  renderTrades();
}

if (clearJournalBtn) {
  clearJournalBtn.addEventListener("click", () => {
    if (!getTrades().length) return;
    if (confirm("Clear all locally saved trades from your browser?")) {
      saveTrades([]);
      renderTrades();
      showToast("Journal cleared.");
    }
  });
}

if (exportJournalBtn) {
  exportJournalBtn.addEventListener("click", () => {
    const trades = getTrades();
    if (!trades.length) {
      showToast("No trades to export yet.");
      return;
    }
    const rows = [["Date", "Pair", "Direction", "PnL_USD"]];
    trades.forEach((t) => {
      rows.push([t.date || "", `"${String(t.pair).replace(/"/g, '""')}"`, t.direction, Number(t.pnl).toFixed(2)]);
    });
    const csv = rows.map((r) => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "trade-journal.csv";
    link.click();
    URL.revokeObjectURL(url);
    showToast("Exported trade-journal.csv");
  });
}

// Contact Inquiry -> WhatsApp Launcher (contact.html)
const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!getWhatsappDigits()) {
      showToast("Owner WhatsApp number not set yet — update site-config.js.");
      return;
    }
    const name = document.getElementById("cName").value.trim();
    const topic = document.getElementById("cTopic").value;
    const message = document.getElementById("cMessage").value.trim();
    const brand = cleanText(CFG.brandName) || "your team";
    const url = buildWhatsappUrl(`Hi ${brand},\nName: ${name}\nTopic: ${topic}\nMessage: ${message}`);
    window.open(url, "_blank", "noopener,noreferrer");
  });
}

// Review Submission -> WhatsApp Launcher (reviews.html)
const reviewForm = document.getElementById("reviewForm");
if (reviewForm) {
  reviewForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!getWhatsappDigits()) {
      showToast("Owner WhatsApp number not set yet — update site-config.js.");
      return;
    }
    const name = document.getElementById("revName").value.trim();
    const program = document.getElementById("revProgram").value;
    const text = document.getElementById("revText").value.trim();
    const url = buildWhatsappUrl(`Hi, here is my verified review:\nName/Handle: ${name}\nProgram: ${program}\nReview: ${text}`);
    window.open(url, "_blank", "noopener,noreferrer");
  });
}
