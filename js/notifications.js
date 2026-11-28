/**
 * Frontend Notification Store & Navbar Bell Component for PrajaMitra.
 * Syncs Admin Dashboard published updates directly to the Navbar Bell and Notifications page.
 */
(function () {
  const NOTIF_KEY = "pm-notifications";
  const READ_KEY = "pm-notifications-read";

  const CATEGORIES = {
    new_scheme: {
      en: "New Scheme",
      te: "కొత్త పథకం",
      icon: "fa-gift",
      badgeClass: "notif-badge-green"
    },
    new_service: {
      en: "New Service",
      te: "కొత్త సేవ",
      icon: "fa-sparkles",
      badgeClass: "notif-badge-teal"
    },
    start_date: {
      en: "Start Date",
      te: "ప్రారంభ తేదీ",
      icon: "fa-calendar-plus",
      badgeClass: "notif-badge-blue"
    },
    last_date: {
      en: "Deadline",
      te: "చివరి తేదీ",
      icon: "fa-calendar-xmark",
      badgeClass: "notif-badge-amber"
    },
    extended_deadline: {
      en: "Extended",
      te: "గడువు పొడిగింపు",
      icon: "fa-clock-rotate-left",
      badgeClass: "notif-badge-purple"
    },
    eligibility_change: {
      en: "Eligibility",
      te: "అర్హత మార్పు",
      icon: "fa-user-check",
      badgeClass: "notif-badge-indigo"
    },
    document_update: {
      en: "Documents",
      te: "పత్రాల అప్‌డేట్",
      icon: "fa-file-circle-check",
      badgeClass: "notif-badge-blue"
    },
    announcement: {
      en: "Announcement",
      te: "ప్రకటన",
      icon: "fa-bullhorn",
      badgeClass: "notif-badge-red"
    }
  };

  const APPLICATION_STATUSES = {
    "Open": { en: "Open", te: "దరఖాస్తులు తెరిచి ఉన్నాయి", badgeClass: "app-st-open" },
    "Upcoming": { en: "Upcoming", te: "త్వరలో ప్రారంభం", badgeClass: "app-st-upcoming" },
    "Closing Soon": { en: "Closing Soon", te: "త్వరలో ముగుస్తుంది", badgeClass: "app-st-closing" },
    "Closed": { en: "Closed", te: "గడువు ముగిసింది", badgeClass: "app-st-closed" },
    "Ongoing (no fixed deadline)": { en: "Ongoing (no fixed deadline)", te: "నిరంతరం (స్థిర గడువు లేదు)", badgeClass: "app-st-ongoing" },
    "Date Not Announced": { en: "Date Not Announced", te: "తేదీ ప్రకటించబడలేదు", badgeClass: "app-st-unannounced" }
  };

  const defaultNotifications = [
    {
      id: "ntf-1",
      category: "new_scheme",
      title: "PM Surya Ghar: Muft Bijli Rooftop Solar Portal Open",
      titleTe: "పీఎం సూర్య ఘర్: ముఫ్త్ బిజిలీ రూఫ్‌టాప్ సోలార్ పోర్టల్ ప్రారంభం",
      desc: "Households can apply online for up to 3 kW rooftop solar subsidy with direct DISCOM feasibility verification.",
      descTe: "గృహాలు నేరుగా DISCOM ఫీజిబిలిటీ తనిఖీతో 3 kW వరకు రూఫ్‌టాప్ సోలార్ సబ్సిడీ కోసం ఆన్‌లైన్‌లో దరఖాస్తు చేసుకోవచ్చు.",
      startDate: "2026-11-10",
      lastDate: "2027-03-31",
      applicationStatus: "Open",
      publishDate: "2026-11-26",
      lastVerified: "2026-11-26",
      url: "https://pmsuryaghar.gov.in/",
      status: "Published"
    },
    {
      id: "ntf-2",
      category: "new_service",
      title: "New Service: Face-Auth Digital Life Certificate on UMANG",
      titleTe: "కొత్త సేవ: ఉమంగ్ యాప్‌లో ఫేస్-ఆథ్ డిజిటల్ లైఫ్ సర్టిఫికెట్",
      desc: "Senior citizen pensioners can now submit Jeevan Pramaan from home using Aadhaar FaceRD without visiting a bank.",
      descTe: "సీనియర్ సిటిజన్ పెన్షనర్లు బ్యాంకుకు వెళ్లకుండానే ఆధార్ FaceRD ద్వారా ఇంటి నుండే జీవన్ ప్రమాణ్ సమర్పించవచ్చు.",
      startDate: "2026-11-01",
      lastDate: "",
      applicationStatus: "Ongoing (no fixed deadline)",
      publishDate: "2026-11-25",
      lastVerified: "2026-11-25",
      url: "https://web.umang.gov.in/",
      status: "Published"
    },
    {
      id: "ntf-3",
      category: "start_date",
      title: "NSP Scholarship Cycle: Fresh & Renewal Window Opened",
      titleTe: "NSP స్కాలర్‌షిప్: కొత్త & పునరుద్ధరణ దరఖాస్తులు ప్రారంభం",
      desc: "One-Time Registration (OTR) and fresh applications for central Pre-Matric & Post-Matric scholarships are now live.",
      descTe: "కేంద్ర ప్రీ-మెట్రిక్ & పోస్ట్-మెట్రిక్ స్కాలర్‌షిప్‌ల కోసం OTR మరియు కొత్త దరఖాస్తులు ఇప్పుడు ప్రారంభమయ్యాయి.",
      startDate: "2026-11-15",
      lastDate: "2026-12-31",
      applicationStatus: "Open",
      publishDate: "2026-11-24",
      lastVerified: "2026-11-26",
      url: "https://scholarships.gov.in/",
      status: "Published"
    },
    {
      id: "ntf-4",
      category: "last_date",
      title: "Application Deadline Approaching: Rabi Crop Insurance (PMFBY)",
      titleTe: "దరఖాస్తు చివరి తేదీ సమీపిస్తోంది: రబీ పంట బీమా (PMFBY)",
      desc: "Farmers enrolling for Rabi notified crops must complete premium payment before the seasonal cut-off date.",
      descTe: "రబీ నోటిఫైడ్ పంటలకు బీమా చేయించుకునే రైతులు గడువు తేదీలోపు ప్రీమియం చెల్లింపు పూర్తి చేయాలి.",
      startDate: "2026-10-15",
      lastDate: "2026-12-15",
      applicationStatus: "Closing Soon",
      publishDate: "2026-11-25",
      lastVerified: "2026-11-26",
      url: "https://pmfby.gov.in/",
      status: "Published"
    },
    {
      id: "ntf-5",
      category: "extended_deadline",
      title: "Extended Deadline: Free Online Aadhaar Document Update",
      titleTe: "గడువు పొడిగింపు: ఉచిత ఆన్‌లైన్ ఆధార్ పత్రాల అప్‌డేట్",
      desc: "UIDAI has extended the free Proof of Identity & Proof of Address upload window on myAadhaar portal.",
      descTe: "myAadhaar పోర్టల్‌లో గుర్తింపు & చిరునామా పత్రాలను ఉచితంగా అప్‌డేట్ చేసుకునే గడువును UIDAI పొడిగించింది.",
      startDate: "2026-09-14",
      lastDate: "2026-12-20",
      applicationStatus: "Open",
      publishDate: "2026-11-24",
      lastVerified: "2026-11-26",
      url: "https://uidai.gov.in/",
      status: "Published"
    },
    {
      id: "ntf-6",
      category: "eligibility_change",
      title: "Eligibility Update: Ayushman Bharat Senior Citizen Coverage (70+)",
      titleTe: "అర్హత మార్పు: 70+ వృద్ధులందరికీ ఆయుష్మాన్ భారత్ కవరేజ్",
      desc: "Senior citizens aged 70 and above are eligible for Ayushman Vaya Vandana health cover regardless of family income.",
      descTe: "కుటుంబ ఆదాయంతో సంబంధం లేకుండా 70 ఏళ్లు పైబడిన వృద్ధులందరూ ఆయుష్మాన్ వయ వందన ఆరోగ్య రక్షణకు అర్హులు.",
      startDate: "2026-10-29",
      lastDate: "",
      applicationStatus: "Ongoing (no fixed deadline)",
      publishDate: "2026-11-22",
      lastVerified: "2026-11-25",
      url: "https://pmjay.gov.in/",
      status: "Published"
    },
    {
      id: "ntf-7",
      category: "document_update",
      title: "Required Document Update: Ration Card e-KYC & Aadhaar Seeding",
      titleTe: "పత్రాల అప్‌డేట్: రేషన్ కార్డు సభ్యుల e-KYC & ఆధార్ సీడింగ్",
      desc: "Ensure every family member listed on your ration card has completed Aadhaar biometric e-KYC at a Fair Price Shop.",
      descTe: "మీ రేషన్ కార్డులో ఉన్న కుటుంబ సభ్యులందరూ రేషన్ దుకాణంలో ఆధార్ బయోమెట్రిక్ e-KYC పూర్తి చేసినట్లు నిర్ధారించుకోండి.",
      startDate: "2026-11-01",
      lastDate: "2026-12-25",
      applicationStatus: "Closing Soon",
      publishDate: "2026-11-23",
      lastVerified: "2026-11-26",
      url: "https://nfsa.gov.in/",
      status: "Published"
    },
    {
      id: "ntf-8",
      category: "announcement",
      title: "Important Advisory: Beware of Fake 'Digital Arrest' & KYC Scam Calls",
      titleTe: "ముఖ్య ప్రకటన: నకిలీ 'డిజిటల్ అరెస్ట్' & KYC మోసగాళ్ల పట్ల జాగ్రత్త",
      desc: "Police, CBI, or telecom officials never conduct arrests over video call. Report fraud calls immediately at 1930 or Sanchar Saathi.",
      descTe: "పోలీసులు, CBI లేదా టెలికాం అధికారులు వీడియో కాల్స్ ద్వారా అరెస్ట్ చేయరు. మోసపూరిత కాల్స్‌ను వెంటనే 1930 లేదా సంచార్ సాథీలో నివేదించండి.",
      startDate: "",
      lastDate: "",
      applicationStatus: "Ongoing (no fixed deadline)",
      publishDate: "2026-11-26",
      lastVerified: "2026-11-27",
      url: "https://sancharsaathi.gov.in/",
      status: "Published"
    }
  ];

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getLang() {
    return localStorage.getItem("pm-language") === "te" ? "te" : "en";
  }

  function getAll() {
    try {
      const raw = localStorage.getItem(NOTIF_KEY);
      if (!raw) {
        localStorage.setItem(NOTIF_KEY, JSON.stringify(defaultNotifications));
        return defaultNotifications.map(n => ({ ...n }));
      }
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : defaultNotifications.map(n => ({ ...n }));
    } catch {
      return defaultNotifications.map(n => ({ ...n }));
    }
  }

  function saveAll(list) {
    localStorage.setItem(NOTIF_KEY, JSON.stringify(list));
    updateBadges();
    renderBellDropdown();
  }

  function getPublished() {
    return getAll().filter(n => n.status === "Published");
  }

  function matchesNotificationPrefs(notif, prefs) {
    if (!prefs) return true;
    const cat = String(notif && notif.category || "");
    if (cat === "new_scheme" || cat === "eligibility_change") {
      return prefs.notifSchemes !== false;
    }
    if (cat === "start_date" || cat === "last_date" || cat === "extended_deadline") {
      return prefs.notifDeadlines !== false;
    }
    if (cat === "new_service" || cat === "document_update" || cat === "announcement") {
      return prefs.notifServices !== false;
    }
    return true;
  }

  function getFilteredPublished() {
    const prefs = (window.PMAuth && typeof window.PMAuth.getPreferences === "function")
      ? window.PMAuth.getPreferences()
      : null;
    return getPublished().filter(n => matchesNotificationPrefs(n, prefs));
  }

  function getReadIds() {
    try {
      const raw = localStorage.getItem(READ_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveReadIds(ids) {
    localStorage.setItem(READ_KEY, JSON.stringify([...new Set(ids)]));
    updateBadges();
    renderBellDropdown();
  }

  function markAsRead(id) {
    const ids = getReadIds();
    if (!ids.includes(id)) {
      ids.push(id);
      saveReadIds(ids);
    }
  }

  function markAllRead() {
    saveReadIds(getPublished().map(n => n.id));
  }

  function getUnreadCount() {
    const read = new Set(getReadIds());
    return getFilteredPublished().filter(n => !read.has(n.id)).length;
  }

  function resetDefaults() {
    localStorage.setItem(NOTIF_KEY, JSON.stringify(defaultNotifications));
    localStorage.removeItem(READ_KEY);
    updateBadges();
    renderBellDropdown();
  }

  function getCategoryInfo(catKey) {
    return CATEGORIES[catKey] || CATEGORIES.announcement;
  }

  function inferApplicationStatus(n) {
    if (n && n.applicationStatus && APPLICATION_STATUSES[n.applicationStatus]) {
      return n.applicationStatus;
    }
    if (!n) return "Date Not Announced";
    if (n.status === "Expired") return "Closed";
    if (n.category === "last_date") return "Closing Soon";
    if (n.lastDate) return "Open";
    if (n.startDate) return "Ongoing (no fixed deadline)";
    return "Ongoing (no fixed deadline)";
  }

  function getApplicationStatusInfo(statusOrNotif) {
    const key = typeof statusOrNotif === "string"
      ? (APPLICATION_STATUSES[statusOrNotif] ? statusOrNotif : "Date Not Announced")
      : inferApplicationStatus(statusOrNotif);
    return { key, ...APPLICATION_STATUSES[key] };
  }

  function formatDisplayDate(iso) {
    if (!iso) return "";
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso).trim());
    if (!m) return String(iso);
    const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    return `${m[3]} ${months[Number(m[2]) - 1] || m[2]} ${m[1]}`;
  }

  function localizeNotif(n, lang) {
    const useTe = lang === "te";
    return {
      ...n,
      displayTitle: (useTe && n.titleTe) ? n.titleTe : n.title,
      displayDesc: (useTe && n.descTe) ? n.descTe : n.desc
    };
  }

  function updateBadges() {
    const count = getUnreadCount();
    document.querySelectorAll("[data-notif-count]").forEach(el => {
      el.textContent = count > 99 ? "99+" : String(count);
      el.classList.toggle("d-none", count === 0);
    });
  }

  function renderBellDropdown() {
    const listEl = document.getElementById("pmBellList");
    const countPill = document.getElementById("pmBellNewPill");
    const headingEl = document.getElementById("pmBellTitle");
    const markAllEl = document.getElementById("pmBellMarkAll");
    const viewAllEl = document.getElementById("pmBellViewAll");
    if (!listEl) return;

    const lang = getLang();
    const isTe = lang === "te";
    const published = getFilteredPublished();
    const readSet = new Set(getReadIds());
    const unread = published.filter(n => !readSet.has(n.id)).length;

    if (headingEl) headingEl.textContent = isTe ? "తాజా ప్రకటనలు" : "PrajaMitra Notifications";
    if (markAllEl) markAllEl.textContent = isTe ? "అన్నీ చదివినట్లు గుర్తించు" : "Mark all read";
    if (viewAllEl) viewAllEl.innerHTML = isTe
      ? 'అన్ని నోటిఫికేషన్లు చూడండి <i class="fa-solid fa-arrow-right ms-1"></i>'
      : 'View all notifications <i class="fa-solid fa-arrow-right ms-1"></i>';
    if (countPill) {
      countPill.textContent = isTe ? `${unread} కొత్తవి` : `${unread} new`;
    }

    const inPages = /\/pages\//.test(location.pathname.replace(/\\/g, "/"));
    const notifUrl = inPages ? "notifications.html" : "pages/notifications.html";
    if (viewAllEl) viewAllEl.setAttribute("href", notifUrl);

    if (!published.length) {
      listEl.innerHTML = `<div class="p-3 text-center small text-muted">${isTe ? "ప్రస్తుతం నోటిఫికేషన్లు లేవు." : "No notifications available."}</div>`;
      return;
    }

    listEl.innerHTML = published.slice(0, 5).map(n => {
      const loc = localizeNotif(n, lang);
      const cat = getCategoryInfo(n.category);
      const isUnread = !readSet.has(n.id);
      const dateStr = n.lastDate
        ? `${isTe ? "చివరి తేదీ" : "Last date"}: ${n.lastDate}`
        : (n.publishDate ? `${isTe ? "ప్రచురణ" : "Published"}: ${n.publishDate}` : "");
      return `
        <a class="notif-drop-item ${isUnread ? "unread" : ""}" href="${notifUrl}" data-bell-id="${esc(n.id)}">
          <span class="notif-drop-icon ${esc(cat.badgeClass)}"><i class="fa-solid ${esc(cat.icon)}"></i></span>
          <div class="flex-grow-1 min-w-0">
            <div class="d-flex justify-content-between align-items-center gap-2 mb-1">
              <span class="notif-cat-pill ${esc(cat.badgeClass)}">${esc(isTe ? cat.te : cat.en)}</span>
              ${isUnread ? '<span class="notif-unread-dot" title="Unread"></span>' : ""}
            </div>
            <div class="notif-drop-title">${esc(loc.displayTitle)}</div>
            <div class="notif-drop-desc">${esc(loc.displayDesc)}</div>
            ${dateStr ? `<div class="notif-drop-date">${esc(dateStr)}</div>` : ""}
          </div>
        </a>
      `;
    }).join("");

    listEl.querySelectorAll("[data-bell-id]").forEach(item => {
      item.addEventListener("click", () => {
        markAsRead(item.dataset.bellId);
      });
    });
  }

  function mountBell() {
    const rightGroup = document.querySelector(".navbar .ms-auto");
    if (!rightGroup || document.getElementById("pmNotifBellWrap")) return;

    const inPages = /\/pages\//.test(location.pathname.replace(/\\/g, "/"));
    const notifUrl = inPages ? "notifications.html" : "pages/notifications.html";

    const wrap = document.createElement("div");
    wrap.id = "pmNotifBellWrap";
    wrap.className = "dropdown notif-bell-wrap";
    wrap.innerHTML = `
      <button type="button" id="pmNotifBellBtn" class="icon-btn position-relative" data-bs-toggle="dropdown" data-bs-auto-close="outside" aria-expanded="false" aria-label="Notifications">
        <i class="fa-regular fa-bell"></i>
        <span class="notif-bell-count d-none" data-notif-count>0</span>
      </button>
      <div class="dropdown-menu dropdown-menu-end notif-dropdown shadow" aria-labelledby="pmNotifBellBtn">
        <div class="notif-drop-header">
          <div class="d-flex align-items-center gap-2">
            <strong id="pmBellTitle">PrajaMitra Notifications</strong>
            <span class="notif-new-pill" id="pmBellNewPill">0 new</span>
          </div>
          <button type="button" id="pmBellMarkAll" class="btn btn-link btn-sm p-0 text-decoration-none" style="color:var(--green2);font-size:0.76rem;font-weight:700;">Mark all read</button>
        </div>
        <div class="notif-drop-list" id="pmBellList"></div>
        <div class="notif-drop-footer">
          <a id="pmBellViewAll" href="${notifUrl}" class="fw-bold small" style="color:var(--green2);">View all notifications <i class="fa-solid fa-arrow-right ms-1"></i></a>
        </div>
      </div>
    `;

    rightGroup.insertBefore(wrap, rightGroup.firstChild);
    document.getElementById("pmBellMarkAll")?.addEventListener("click", () => {
      markAllRead();
    });

    updateBadges();
    renderBellDropdown();
  }

  window.addEventListener("pm-lang-change", () => {
    renderBellDropdown();
  });

  window.addEventListener("pm-prefs-change", () => {
    updateBadges();
    renderBellDropdown();
  });

  window.PMNotifications = {
    CATEGORIES,
    APPLICATION_STATUSES,
    getAll,
    saveAll,
    getPublished,
    getFilteredPublished,
    getReadIds,
    markAsRead,
    markAllRead,
    getUnreadCount,
    resetDefaults,
    getCategoryInfo,
    getApplicationStatusInfo,
    formatDisplayDate,
    localizeNotif,
    updateBadges,
    mountBell
  };
})();
