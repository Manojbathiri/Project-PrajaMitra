const translations = window.PM_TRANSLATIONS || { en: {}, te: {} };

function mountPagesDrawer() {
  if (document.getElementById("pagesDrawer")) return;
  const normalizedPath = location.pathname.replace(/\\/g, "/");
  const inPages = /\/pages\//.test(normalizedPath);
  const rootPrefix = inPages ? "../" : "";
  const pagePrefix = inPages ? "" : "pages/";
  const currentFile = normalizedPath.split("/").pop() || "index.html";

  const session = window.PMAuth ? PMAuth.getSession() : null;
  const role = session && PMAuth.normalizeRole ? PMAuth.normalizeRole(session.role) : "guest";

  const publicPages = [
    { file: "index.html", href: `${rootPrefix}index.html`, icon: "fa-house", i18n: "navHome", label: "Home" },
    { file: "services.html", href: `${pagePrefix}services.html`, icon: "fa-compass", i18n: "navServices", label: "Services" },
    { file: "schemes.html", href: `${pagePrefix}schemes.html`, icon: "fa-landmark", i18n: "navSchemes", label: "Schemes" },
    { file: "notifications.html", href: `${pagePrefix}notifications.html`, icon: "fa-bell", i18n: "navNotifications", label: "Notifications", isNotif: true },
    { file: "calendar.html", href: `${pagePrefix}calendar.html`, icon: "fa-calendar-days", i18n: "navCalendar", label: "Scheme Calendar" },
    { file: "guides.html", href: `${pagePrefix}guides.html`, icon: "fa-list-check", i18n: "navGuides", label: "How-to Guides" },
    { file: "learning.html", href: `${pagePrefix}learning.html`, icon: "fa-laptop-code", i18n: "navLearning", label: "Digital Learning" }
  ];

  const currentHash = location.hash || "";
  let primaryLabelI18n = "drawerExplore";
  let primaryLabelText = "EXPLORE";
  let primaryPages = publicPages;
  let secondaryHtml = "";

  if (role === "admin") {
    primaryLabelI18n = "drawerAdminMgmt";
    primaryLabelText = "ADMIN MANAGEMENT";
    primaryPages = [
      { file: "admin.html", hash: "", href: `${pagePrefix}admin.html`, icon: "fa-gauge-high", i18n: "navAdminDash", label: "Admin Dashboard" },
      { file: "admin.html", hash: "#services", href: `${pagePrefix}admin.html#services`, icon: "fa-briefcase", i18n: "admMgrServices", label: "Services Manager" },
      { file: "admin.html", hash: "#schemes", href: `${pagePrefix}admin.html#schemes`, icon: "fa-landmark", i18n: "admMgrSchemes", label: "Schemes Manager" },
      { file: "admin.html", hash: "#notifications", href: `${pagePrefix}admin.html#notifications`, icon: "fa-bell", i18n: "admMgrNotifs", label: "Notifications Manager", isNotif: true },
      { file: "admin.html", hash: "#guides", href: `${pagePrefix}admin.html#guides`, icon: "fa-list-check", i18n: "admMgrGuides", label: "Application Guides" },
      { file: "admin.html", hash: "#feedback", href: `${pagePrefix}admin.html#feedback`, icon: "fa-comment-dots", i18n: "admMgrFeedback", label: "User Feedback" },
      { file: "admin.html", hash: "#users", href: `${pagePrefix}admin.html#users`, icon: "fa-users-gear", i18n: "admMgrUsers", label: "Users & Roles" },
      { file: "admin.html", hash: "#backup", href: `${pagePrefix}admin.html#backup`, icon: "fa-database", i18n: "admMgrBackup", label: "Data & Backup" }
    ];
    secondaryHtml = `
      <div class="mt-3 pt-3 border-top">
        <div class="drawer-section-label mb-2" data-i18n="drawerExplore">EXPLORE</div>
        <nav class="drawer-links" aria-label="Public pages">
          ${publicPages.map(p => `
            <a class="drawer-link ${currentFile === p.file ? "active" : ""}" href="${p.href}">
              <i class="fa-solid ${p.icon}"></i>
              <span data-i18n="${p.i18n}">${p.label}</span>
            </a>
          `).join("")}
        </nav>
      </div>
    `;
  } else if (role === "user") {
    primaryLabelI18n = "drawerCitizenMenu";
    primaryLabelText = "CITIZEN MENU";
    primaryPages = [
      { file: "user-dashboard.html", href: `${pagePrefix}user-dashboard.html`, icon: "fa-table-columns", i18n: "navUserDash", label: "User Dashboard" },
      ...publicPages
    ];
  } else {
    primaryLabelI18n = "drawerExplore";
    primaryLabelText = "EXPLORE";
    primaryPages = publicPages;
  }

  const roleBadgeClass = role === "admin" ? "bg-success-subtle text-success" : (role === "user" ? "bg-success-subtle text-success" : "bg-secondary-subtle text-secondary");
  const roleBadgeI18n = role === "admin" ? "roleAdmin" : (role === "user" ? "roleUser" : "roleGuest");
  const roleBadgeText = role === "admin" ? "ADMIN" : (role === "user" ? "USER" : "GUEST");
  const accountLabelI18n = session ? "drawerMyAccount" : "drawerAccount";
  const accountLabelText = session ? "MY ACCOUNT" : "ACCOUNT";

  const drawerHtml = `
    <div class="offcanvas offcanvas-start pm-drawer" tabindex="-1" id="pagesDrawer" aria-labelledby="pagesDrawerLabel">
      <div class="offcanvas-header">
        <div class="d-flex align-items-center justify-content-between gap-2 w-100 me-2" id="pagesDrawerLabel">
          <div class="d-flex align-items-center gap-2">
            <span class="brand-mark"><img src="${rootPrefix}assets/images/prajamitra-icon.svg" alt="PrajaMitra logo" class="brand-logo"></span>
            <div><strong style="color:var(--green);">PrajaMitra</strong><small class="d-block" style="font:500 .72rem 'Noto Sans Telugu',sans-serif;color:var(--green2);">ప్రజామిత్ర</small></div>
          </div>
          <span class="badge ${roleBadgeClass} drawer-role-pill" data-i18n="${roleBadgeI18n}">${roleBadgeText}</span>
        </div>
        <button type="button" class="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
      </div>
      <div class="offcanvas-body">
        <div>
          <div class="drawer-section-label mb-2" data-i18n="${primaryLabelI18n}">${primaryLabelText}</div>
          <nav class="drawer-links" aria-label="Primary navigation">
            ${primaryPages.map(p => {
              const isMatch = p.hash !== undefined
                ? (currentFile === p.file && currentHash === p.hash)
                : (currentFile === p.file);
              return `
              <a class="drawer-link ${isMatch ? "active" : ""}" href="${p.href}">
                <i class="fa-solid ${p.icon}"></i>
                <span data-i18n="${p.i18n}">${p.label}</span>
                ${p.isNotif ? '<span class="drawer-notif-badge d-none" data-notif-count>0</span>' : ""}
              </a>`;
            }).join("")}
          </nav>
          ${secondaryHtml}
        </div>
        <div class="drawer-auth-box">
          <div class="drawer-section-label mb-2" data-i18n="${accountLabelI18n}">${accountLabelText}</div>
          <div id="drawerAuthNav"></div>
        </div>
      </div>
    </div>
  `;
  document.body.insertAdjacentHTML("beforeend", drawerHtml);
}

mountPagesDrawer();
window.PMAuth?.renderAuthNav();
window.PMNotifications?.mountBell();

const langBtn = document.getElementById("languageToggle");
let currentLang = localStorage.getItem("pm-language") || "en";

function setLanguage(lang) {
  currentLang = lang === "te" ? "te" : "en";
  localStorage.setItem("pm-language", currentLang);
  document.documentElement.lang = currentLang;

  const pack = translations[currentLang] || translations.en || {};
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    if (pack[key] !== undefined) {
      el.innerHTML = pack[key];
    }
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    const key = el.dataset.i18nPlaceholder;
    if (pack[key] !== undefined) {
      el.setAttribute("placeholder", pack[key]);
    }
  });

  if (langBtn) langBtn.textContent = currentLang === "en" ? "తెలుగు" : "English";
  window.dispatchEvent(new CustomEvent("pm-lang-change", { detail: { lang: currentLang } }));
}

window.setLanguage = setLanguage;
window.getCurrentLanguage = () => currentLang;

if (langBtn) {
  langBtn.addEventListener("click", () => setLanguage(currentLang === "en" ? "te" : "en"));
}
const footerLanguageButtons = document.querySelectorAll("[data-language-choice]");
function syncFooterLanguageButtons() {
  footerLanguageButtons.forEach(button => {
    button.setAttribute("aria-pressed", String(button.dataset.languageChoice === currentLang));
  });
}
footerLanguageButtons.forEach(button => {
  button.addEventListener("click", () => setLanguage(button.dataset.languageChoice));
});
window.addEventListener("pm-lang-change", syncFooterLanguageButtons);
syncFooterLanguageButtons();
setLanguage(currentLang);

const themeBtn = document.getElementById("themeToggle");
function syncThemeIcon() {
  if (!themeBtn) return;
  themeBtn.innerHTML = document.body.classList.contains("dark")
    ? '<i class="fa-solid fa-sun"></i>'
    : '<i class="fa-solid fa-moon"></i>';
}
function applyThemeAndA11y() {
  const prefs = (window.PMAuth && typeof window.PMAuth.getPreferences === "function")
    ? window.PMAuth.getPreferences()
    : {
        appearance: localStorage.getItem("pm-theme") || "light",
        largeText: false,
        highContrast: false,
        reduceMotion: false
      };

  let isDark = prefs.appearance === "dark";
  if (prefs.appearance === "system") {
    isDark = Boolean(window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches);
  }
  document.body.classList.toggle("dark", isDark);
  document.body.classList.toggle("large-text", Boolean(prefs.largeText));
  document.body.classList.toggle("high-contrast", Boolean(prefs.highContrast));
  document.body.classList.toggle("reduce-motion", Boolean(prefs.reduceMotion));
  syncThemeIcon();
}
window.applyThemeAndA11y = applyThemeAndA11y;
applyThemeAndA11y();
if (window.matchMedia) {
  const mq = window.matchMedia("(prefers-color-scheme: dark)");
  if (typeof mq.addEventListener === "function") {
    mq.addEventListener("change", applyThemeAndA11y);
  }
}
if (themeBtn) {
  themeBtn.addEventListener("click", () => {
    const nextDark = !document.body.classList.contains("dark");
    const nextMode = nextDark ? "dark" : "light";
    if (window.PMAuth && typeof window.PMAuth.savePreferences === "function") {
      window.PMAuth.savePreferences({ appearance: nextMode });
    } else {
      localStorage.setItem("pm-theme", nextMode);
      applyThemeAndA11y();
    }
  });
}

const searchForm = document.getElementById("searchForm");
if (searchForm) {
  const searchInput = document.getElementById("siteSearch");
  const searchOut = document.getElementById("searchResults");

  function normalizeSearchText(str) {
    return String(str || "")
      .toLowerCase()
      .replace(/[-_]+/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function buildSearchIndex() {
    const inPages = /\/pages\//.test(location.pathname.replace(/\\/g, "/"));
    const pagePrefix = inPages ? "" : "pages/";
    const isTe = currentLang === "te";

    const services = (typeof getServices === "function" ? getServices() : (typeof serviceData !== "undefined" ? serviceData : [])).map(s => ({
      kind: isTe ? "సేవ" : "Service",
      title: s.title,
      category: s.category,
      desc: s.desc,
      url: s.url,
      localUrl: `${pagePrefix}services.html`,
      searchBlob: `${s.title} ${s.category} ${s.desc}`
    }));

    const schemes = (typeof getSchemes === "function" ? getSchemes() : (typeof schemeData !== "undefined" ? schemeData : [])).map(s => {
      const teObj = (window.PM_SCHEME_TE && window.PM_SCHEME_TE[s.id]) || {};
      return {
        kind: isTe ? "పథకం" : "Scheme",
        title: (isTe && teObj.title) ? teObj.title : s.title,
        category: (isTe && teObj.group) ? teObj.group : s.group,
        desc: (isTe && teObj.desc) ? teObj.desc : s.desc,
        url: s.url,
        localUrl: `${pagePrefix}schemes.html`,
        searchBlob: `${s.title} ${s.group} ${s.desc} ${teObj.title || ""} ${teObj.group || ""} ${teObj.desc || ""}`
      };
    });

    const extraGuides = [
      { kind: isTe ? "మార్గదర్శి" : "Guide", title: isTe ? "ఆధార్ నమోదు & అప్‌డేట్ గైడ్" : "Aadhaar: Enrolment & Update Guide", category: isTe ? "గుర్తింపు" : "How-to Guide", desc: "myAadhaar, biometrics, Seva Kendra checklist", url: `${pagePrefix}guides.html#aadhaar`, isLocal: true, searchBlob: "aadhaar update enrolment uidai guide checklist ఆధార్" },
      { kind: isTe ? "మార్గదర్శి" : "Guide", title: isTe ? "ఆదాయ & కుల ధృవపత్రాల గైడ్" : "Income & Caste Certificate Guide", category: isTe ? "ధృవపత్రాలు" : "How-to Guide", desc: "Meeseva, state portal, income & caste checklist", url: `${pagePrefix}guides.html#income`, isLocal: true, searchBlob: "income caste residence certificate meeseva ఆదాయ కుల" },
      { kind: isTe ? "మార్గదర్శి" : "Guide", title: isTe ? "పాన్ కార్డు & ఆధార్ లింకింగ్ గైడ్" : "PAN Card & Aadhaar Linking Guide", category: isTe ? "పన్ను" : "How-to Guide", desc: "PAN application, correction, Aadhaar link", url: `${pagePrefix}guides.html#pan`, isLocal: true, searchBlob: "pan card aadhaar link e-pan protean పాన్" },
      { kind: isTe ? "మార్గదర్శి" : "Guide", title: isTe ? "ఓటర్ ఐడి నమోదు గైడ్" : "Voter ID Registration & Corrections", category: isTe ? "ఎన్నికలు" : "How-to Guide", desc: "Form 6, Form 8, e-EPIC download", url: `${pagePrefix}guides.html#voter`, isLocal: true, searchBlob: "voter id election form 6 form 8 epic ఓటర్" },
      { kind: isTe ? "మార్గదర్శి" : "Guide", title: isTe ? "పాస్‌పోర్ట్ దరఖాస్తు గైడ్" : "Passport Application Guide", category: isTe ? "ప్రయాణం" : "How-to Guide", desc: "Passport Seva, ECNR, PSK appointment", url: `${pagePrefix}guides.html#passport`, isLocal: true, searchBlob: "passport seva psk police verification పాస్‌పోర్ట్" },
      { kind: isTe ? "మార్గదర్శి" : "Guide", title: isTe ? "డ్రైవింగ్ లైసెన్స్ (పరివాహన్)" : "Driving Licence (Parivahan) Guide", category: isTe ? "రవాణా" : "How-to Guide", desc: "Learner licence, DL test, RTO slot", url: `${pagePrefix}guides.html#driving`, isLocal: true, searchBlob: "driving licence learner parivahan rto డ్రైవింగ్ లైసెన్స్" },
      { kind: isTe ? "మార్గదర్శి" : "Guide", title: isTe ? "రేషన్ కార్డు & e-KYC గైడ్" : "Ration Card & e-KYC Guide", category: isTe ? "పౌర సరఫరాలు" : "How-to Guide", desc: "ONORC, Fair Price Shop, member updates", url: `${pagePrefix}guides.html#ration`, isLocal: true, searchBlob: "ration card nfsa e-kyc food security రేషన్" },
      { kind: isTe ? "డిజిటల్ అభ్యాసం" : "Learning", title: isTe ? "UPI & సైబర్ మోసాల భద్రత (1930)" : "UPI & Cyber Safety (Helpline 1930)", category: isTe ? "సైబర్ భద్రత" : "Digital Learning", desc: "UPI PIN safety, OTP scams, Digital Arrest, 1930 cybercrime", url: `${pagePrefix}learning.html#safety`, isLocal: true, searchBlob: "upi cyber safety fraud otp scam digital arrest 1930 smartphone email digilocker సైబర్" },
      { kind: isTe ? "క్యాలెండర్" : "Calendar", title: isTe ? "ప్రజామిత్ర – ప్రభుత్వ పథకాల క్యాలెండర్" : "PrajaMitra – Government Scheme Calendar", category: isTe ? "తేదీలు & గడువులు" : "Dates & Deadlines", desc: "Scheme open dates, deadlines, upcoming schemes, exams, scholarships & reminders", url: `${pagePrefix}calendar.html`, isLocal: true, searchBlob: "calendar deadline application open upcoming exam scholarship dates reminder క్యాలెండర్ గడువు పరీక్ష" },
      { kind: isTe ? "ఖాతా" : "Account", title: isTe ? "నా ప్రొఫైల్ & పాస్‌వర్డ్" : "My Profile & Password Security", category: isTe ? "ఖాతా" : "Account", desc: "Update profile details, contact number, category & password", url: `${pagePrefix}profile.html`, isLocal: true, searchBlob: "profile account password email name change password ప్రొఫైల్ పాస్‌వర్డ్" },
      { kind: isTe ? "సెట్టింగ్స్" : "Settings", title: isTe ? "సెట్టింగ్స్ & యాక్సెసిబిలిటీ" : "Settings, Theme & Accessibility", category: isTe ? "సెట్టింగ్స్" : "Settings", desc: "Language, Light/Dark/System theme, notification filters & larger text", url: `${pagePrefix}settings.html`, isLocal: true, searchBlob: "settings preferences language dark mode large text high contrast సెట్టింగ్స్" }
    ];

    const notifs = (window.PMNotifications ? window.PMNotifications.getPublished() : []).map(n => {
      const cat = window.PMNotifications.getCategoryInfo(n.category);
      const loc = window.PMNotifications.localizeNotif(n, currentLang);
      return {
        kind: isTe ? cat.te : cat.en,
        title: loc.displayTitle,
        category: isTe ? "నోటిఫికేషన్" : "Notification",
        desc: loc.displayDesc,
        url: `${pagePrefix}notifications.html`,
        isLocal: true,
        searchBlob: `${n.title} ${n.desc} ${n.titleTe || ""} ${n.descTe || ""} ${cat.en} ${cat.te} ${n.startDate || ""} ${n.lastDate || ""}`
      };
    });

    return [...services, ...schemes, ...notifs, ...extraGuides];
  }

  function runSiteSearch(showEmptyPrompt) {
    if (!searchInput || !searchOut) return;
    const rawQ = searchInput.value.trim();
    const normQ = normalizeSearchText(rawQ);
    if (!normQ) {
      searchOut.innerHTML = showEmptyPrompt
        ? (currentLang === "te"
            ? '<div class="search-empty">దయచేసి వెతకడానికి ఒక సేవ, పథకం లేదా అంశాన్ని నమోదు చేయండి.</div>'
            : '<div class="search-empty">Please enter a service, scheme, or topic to search.</div>')
        : "";
      return;
    }

    const terms = normQ.split(" ").filter(Boolean);
    const items = buildSearchIndex();
    const found = items.filter(item => {
      const hay = normalizeSearchText(item.searchBlob);
      return terms.every(term => hay.includes(term));
    }).slice(0, 10);

    const esc = window.PMAuth ? window.PMAuth.escapeHtml : (s => String(s || ""));
    if (!found.length) {
      searchOut.innerHTML = currentLang === "te"
        ? '<div class="search-empty">సరిపోయే ఫలితాలు కనుగొనబడలేదు. "Aadhaar", "PM-KISAN", "Scholarship", "Ration", లేదా "1930" ప్రయత్నించండి.</div>'
        : '<div class="search-empty">No matching results found. Try "Aadhaar", "PM-KISAN", "Scholarship", "Passport", or "UPI".</div>';
      return;
    }

    searchOut.innerHTML = found.map(x => {
      const targetHref = x.isLocal ? x.url : x.localUrl;
      const extBtn = x.isLocal
        ? ""
        : `<a class="search-ext-link" href="${esc(x.url)}" target="_blank" rel="noopener noreferrer" title="Official Portal"><i class="fa-solid fa-arrow-up-right-from-square"></i></a>`;
      return `
        <div class="search-result-item">
          <a class="search-result-main" href="${esc(targetHref)}">
            <span class="search-kind-badge">${esc(x.kind)}</span>
            <span>
              <strong>${esc(x.title)}</strong>
              <small class="text-muted ms-1">— ${esc(x.category)}</small>
            </span>
          </a>
          ${extBtn}
        </div>
      `;
    }).join("");
  }

  document.querySelectorAll("[data-quick-search]").forEach(btn => {
    btn.addEventListener("click", () => {
      if (!searchInput) return;
      searchInput.value = btn.dataset.quickSearch;
      runSiteSearch(true);
    });
  });

  searchInput?.addEventListener("input", () => runSiteSearch(false));
  searchForm.addEventListener("submit", e => {
    e.preventDefault();
    runSiteSearch(true);
  });
  window.addEventListener("pm-lang-change", () => {
    if (searchInput && searchInput.value.trim()) runSiteSearch(false);
  });
}

document.querySelectorAll(".checklist input").forEach((input, i) => {
  const key = "pm-check-" + location.pathname + "-" + i;
  input.checked = localStorage.getItem(key) === "1";
  input.addEventListener("change", () => localStorage.setItem(key, input.checked ? "1" : "0"));
});

const yearEl = document.getElementById("year");
if (yearEl && !yearEl.textContent.trim()) {
  yearEl.append(new Date().getFullYear());
}

(function mountBackToTop() {
  const navbar = document.querySelector(".navbar");
  if (navbar) {
    const syncNavbar = () => navbar.classList.toggle("is-scrolled", window.scrollY > 12);
    syncNavbar();
    window.addEventListener("scroll", syncNavbar, { passive: true });
  }

  if (document.getElementById("backToTop")) return;
  const button = document.createElement("button");
  button.type = "button";
  button.id = "backToTop";
  button.className = "back-to-top";
  button.setAttribute("aria-label", "Back to top");
  button.title = "Back to top";
  button.innerHTML = '<i class="fa-solid fa-arrow-up" aria-hidden="true"></i>';
  document.body.append(button);
  const syncLabel = () => {
    const label = window.getCurrentLanguage && window.getCurrentLanguage() === "te" ? "పైకి వెళ్లండి" : "Back to top";
    button.setAttribute("aria-label", label);
    button.title = label;
  };
  syncLabel();
  window.addEventListener("pm-lang-change", syncLabel);

  const syncVisibility = () => button.classList.toggle("is-visible", window.scrollY > 420);
  window.addEventListener("scroll", syncVisibility, { passive: true });
  button.addEventListener("click", () => {
    const reduceMotion = document.body.classList.contains("reduce-motion")
      || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  });
  syncVisibility();
})();

(function mountAccessibilityToolbar() {
  if (document.getElementById("pmAccessibilityToolbar")) return;
  const inPages = /\/pages\//.test(location.pathname.replace(/\\/g, "/"));
  const settingsHref = `${inPages ? "" : "pages/"}settings.html#accessibilitySection`;
  const toolbar = document.createElement("div");
  toolbar.className = "pm-a11y-toolbar";
  toolbar.id = "pmAccessibilityToolbar";
  toolbar.innerHTML = `
    <button type="button" class="pm-a11y-trigger" id="pmAccessibilityToggle" aria-controls="pmAccessibilityPanel" aria-expanded="false">
      <i class="fa-solid fa-universal-access" aria-hidden="true"></i><span class="visually-hidden" data-a11y-label="trigger">Accessibility options</span>
    </button>
    <div class="pm-a11y-panel" id="pmAccessibilityPanel" role="group" aria-labelledby="pmA11yTitle" hidden>
      <div class="pm-a11y-panel-head"><strong id="pmA11yTitle" data-a11y-label="title">Accessibility</strong><button type="button" class="pm-a11y-close" data-a11y-label="close" aria-label="Close accessibility options"><i class="fa-solid fa-xmark" aria-hidden="true"></i></button></div>
      <span class="pm-a11y-caption" data-a11y-label="textSize">Text size</span>
      <div class="pm-a11y-size-controls"><button type="button" data-a11y-action="normal" aria-pressed="true">A−<span data-a11y-label="normal">Normal</span></button><button type="button" data-a11y-action="large" aria-pressed="false">A+<span data-a11y-label="large">Larger</span></button></div>
      <button type="button" class="pm-a11y-contrast" id="pmA11yContrast" role="switch" aria-checked="false"><span data-a11y-label="contrast">High contrast</span><span class="pm-a11y-switch" aria-hidden="true"></span></button>
      <a class="pm-a11y-settings" href="${settingsHref}" data-a11y-label="more">More accessibility settings</a>
      <span class="visually-hidden" id="pmA11yStatus" aria-live="polite"></span>
    </div>`;
  document.body.append(toolbar);

  const toggle = toolbar.querySelector("#pmAccessibilityToggle");
  const panel = toolbar.querySelector("#pmAccessibilityPanel");
  const contrast = toolbar.querySelector("#pmA11yContrast");
  const status = toolbar.querySelector("#pmA11yStatus");
  const words = {
    en: { trigger: "Accessibility options", title: "Accessibility", close: "Close accessibility options", textSize: "Text size", normal: "Normal", large: "Larger", contrast: "High contrast", more: "More accessibility settings", on: "High contrast enabled", off: "High contrast disabled", normalSet: "Normal text size selected", largeSet: "Larger text size selected" },
    te: { trigger: "ప్రాప్యత ఎంపికలు", title: "ప్రాప్యత", close: "ప్రాప్యత ఎంపికలను మూసివేయండి", textSize: "అక్షర పరిమాణం", normal: "సాధారణం", large: "పెద్దది", contrast: "అధిక కాంట్రాస్ట్", more: "మరిన్ని ప్రాప్యత సెట్టింగ్‌లు", on: "అధిక కాంట్రాస్ట్ ప్రారంభించబడింది", off: "అధిక కాంట్రాస్ట్ నిలిపివేయబడింది", normalSet: "సాధారణ అక్షర పరిమాణం ఎంచుకున్నారు", largeSet: "పెద్ద అక్షర పరిమాణం ఎంచుకున్నారు" }
  };
  const currentWords = () => words[window.getCurrentLanguage?.() === "te" ? "te" : "en"];

  function syncToolbar() {
    const copy = currentWords();
    toolbar.querySelectorAll("[data-a11y-label]").forEach(el => {
      const key = el.dataset.a11yLabel;
      if (key === "close") el.setAttribute("aria-label", copy[key]);
      else el.textContent = copy[key];
    });
    const prefs = window.PMAuth?.getPreferences?.() || {};
    const isLarge = Boolean(prefs.largeText);
    const isContrast = Boolean(prefs.highContrast);
    toggle.setAttribute("aria-label", copy.trigger);
    toolbar.querySelector('[data-a11y-action="normal"]').setAttribute("aria-pressed", String(!isLarge));
    toolbar.querySelector('[data-a11y-action="large"]').setAttribute("aria-pressed", String(isLarge));
    contrast.setAttribute("aria-checked", String(isContrast));
  }

  function updatePreferences(partial, message) {
    if (window.PMAuth?.savePreferences) window.PMAuth.savePreferences(partial);
    else {
      const prefs = JSON.parse(localStorage.getItem("pm-prefs") || "{}");
      localStorage.setItem("pm-prefs", JSON.stringify({ ...prefs, ...partial }));
      window.applyThemeAndA11y?.();
    }
    syncToolbar();
    status.textContent = message;
  }

  function closePanel(returnFocus) {
    panel.hidden = true;
    toggle.setAttribute("aria-expanded", "false");
    if (returnFocus) toggle.focus();
  }

  toggle.addEventListener("click", () => {
    const opening = panel.hidden;
    panel.hidden = !opening;
    toggle.setAttribute("aria-expanded", String(opening));
    if (opening) toolbar.querySelector('[data-a11y-action="normal"]').focus();
  });
  toolbar.querySelector('[data-a11y-action="normal"]').addEventListener("click", () => updatePreferences({ largeText: false }, currentWords().normalSet));
  toolbar.querySelector('[data-a11y-action="large"]').addEventListener("click", () => updatePreferences({ largeText: true }, currentWords().largeSet));
  contrast.addEventListener("click", () => {
    const enabled = contrast.getAttribute("aria-checked") !== "true";
    updatePreferences({ highContrast: enabled }, currentWords()[enabled ? "on" : "off"]);
  });
  toolbar.querySelector(".pm-a11y-close").addEventListener("click", () => closePanel(true));
  document.addEventListener("click", event => {
    if (!toolbar.contains(event.target)) closePanel(false);
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !panel.hidden) closePanel(true);
  });
  window.addEventListener("pm-lang-change", syncToolbar);
  syncToolbar();
})();
