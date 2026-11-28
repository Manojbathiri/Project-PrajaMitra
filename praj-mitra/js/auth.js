/**
 * Frontend-only authentication & local state helper for PrajaMitra.
 * Stores demo users, sessions, and audit logs in browser localStorage.
 */
(function () {
  const USERS_KEY = "pm-users";
  const SESSION_KEY = "pm-session";
  const ACTIVITY_KEY = "pm-activity";
  const FAVOURITES_KEY = "pm-favourites";
  const FEEDBACK_KEY = "pm-feedback";

  function normalizeRole(role) {
    return role === "admin" ? "admin" : "user";
  }

  function isAdmin(session) {
    return Boolean(session && normalizeRole(session.role) === "admin");
  }

  const defaultUsers = [
    {
      id: "usr-admin",
      name: "Manoj",
      email: "admin@prajamitra.in",
      phone: "9876543210",
      password: btoa("Admin@123"),
      role: "admin",
      category: "Administrator",
      language: "en",
      status: "Active",
      joinedAt: "2026-09-12"
    },
    {
      id: "usr-citizen",
      name: "Ravi Kumar",
      email: "citizen@prajamitra.in",
      phone: "9123456780",
      password: btoa("Citizen@123"),
      role: "user",
      category: "Farmer",
      language: "te",
      status: "Active",
      joinedAt: "2026-10-04"
    },
    {
      id: "usr-volunteer",
      name: "Lakshmi Devi",
      email: "lakshmi@prajamitra.in",
      phone: "9988776655",
      password: btoa("Mitra@123"),
      role: "user",
      category: "Community Citizen",
      language: "te",
      status: "Active",
      joinedAt: "2026-10-22"
    }
  ];

  const defaultFeedback = [
    {
      id: "fb-1",
      userId: "usr-citizen",
      userName: "Ravi Kumar",
      userEmail: "citizen@prajamitra.in",
      category: "Schemes",
      subject: "PM-KISAN e-KYC step clarification",
      message: "The visual 5-step process for PM-KISAN e-KYC helped me check Aadhaar mobile linking before visiting the CSC.",
      status: "Reviewed",
      createdAt: "2026-11-25"
    },
    {
      id: "fb-2",
      userId: "usr-volunteer",
      userName: "Lakshmi Devi",
      userEmail: "lakshmi@prajamitra.in",
      category: "Application Guides",
      subject: "Ration card e-KYC checklist request",
      message: "Could you keep Fair Price Shop biometric timing notes updated in the Ration Card checklist?",
      status: "New",
      createdAt: "2026-11-26"
    }
  ];

  const defaultActivity = [
    { id: "act-1", time: "2026-11-26 18:10", actor: "Manoj", action: "Verified PM-KISAN portal URL", type: "scheme" },
    { id: "act-2", time: "2026-11-26 15:40", actor: "Lakshmi Devi", action: "Updated Aadhaar checklist guidance", type: "guide" },
    { id: "act-3", time: "2026-11-25 11:20", actor: "Ravi Kumar", action: "Completed Digital Learning UPI safety module", type: "user" }
  ];

  function getUsers() {
    try {
      const raw = localStorage.getItem(USERS_KEY);
      if (!raw) {
        localStorage.setItem(USERS_KEY, JSON.stringify(defaultUsers));
        return defaultUsers.map(u => ({ ...u }));
      }
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length) {
        let changed = false;
        parsed.forEach(u => {
          if (u && (u.id === "usr-admin" || u.email === "admin@prajamitra.in") && u.name === "Ananya Rao") {
            u.name = "Manoj";
            changed = true;
          }
        });
        if (changed) localStorage.setItem(USERS_KEY, JSON.stringify(parsed));
        return parsed;
      }
      return defaultUsers.map(u => ({ ...u }));
    } catch {
      return defaultUsers.map(u => ({ ...u }));
    }
  }

  function saveUsers(users) {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  }

  function getActivities() {
    try {
      const raw = localStorage.getItem(ACTIVITY_KEY);
      if (!raw) {
        localStorage.setItem(ACTIVITY_KEY, JSON.stringify(defaultActivity));
        return defaultActivity.map(a => ({ ...a }));
      }
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        let changed = false;
        parsed.forEach(a => {
          if (a && a.actor === "Ananya Rao") {
            a.actor = "Manoj";
            changed = true;
          }
        });
        if (changed) localStorage.setItem(ACTIVITY_KEY, JSON.stringify(parsed));
        return parsed;
      }
      return [];
    } catch {
      return [];
    }
  }

  function logActivity(actor, action, type = "system") {
    const list = getActivities();
    const now = new Date();
    const pad = n => String(n).padStart(2, "0");
    const stamp = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}`;
    list.unshift({
      id: "act-" + Date.now(),
      time: stamp,
      actor,
      action,
      type
    });
    localStorage.setItem(ACTIVITY_KEY, JSON.stringify(list.slice(0, 30)));
  }

  function getSession() {
    try {
      const lsRaw = localStorage.getItem(SESSION_KEY);
      const ssRaw = sessionStorage.getItem(SESSION_KEY);
      const raw = lsRaw || ssRaw;
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (parsed && (parsed.id === "usr-admin" || parsed.email === "admin@prajamitra.in") && parsed.name === "Ananya Rao") {
        parsed.name = "Manoj";
        if (lsRaw) localStorage.setItem(SESSION_KEY, JSON.stringify(parsed));
        if (ssRaw) sessionStorage.setItem(SESSION_KEY, JSON.stringify(parsed));
      }
      return parsed;
    } catch {
      return null;
    }
  }

  function setSession(user, remember = true) {
    const sessionData = {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      category: user.category || "Citizen",
      language: user.language || "en",
      loggedInAt: new Date().toISOString()
    };
    const serialized = JSON.stringify(sessionData);
    localStorage.removeItem(SESSION_KEY);
    sessionStorage.removeItem(SESSION_KEY);
    if (remember) {
      localStorage.setItem(SESSION_KEY, serialized);
    } else {
      sessionStorage.setItem(SESSION_KEY, serialized);
    }
    return sessionData;
  }

  function logout() {
    const session = getSession();
    if (session) {
      logActivity(session.name, "Signed out of PrajaMitra", "auth");
    }
    localStorage.removeItem(SESSION_KEY);
    sessionStorage.removeItem(SESSION_KEY);
  }

  function login(email, password, remember = true) {
    const cleanEmail = String(email || "").trim().toLowerCase();
    const users = getUsers();
    const user = users.find(u => u.email.toLowerCase() === cleanEmail);

    if (!user) {
      return { ok: false, notFound: true, error: "No account found with that email address." };
    }
    if (user.status === "Suspended") {
      return { ok: false, error: "This account has been suspended by an administrator." };
    }
    if (user.password !== btoa(String(password || ""))) {
      return { ok: false, wrongPassword: true, error: "Incorrect password. Please try again." };
    }

    const session = setSession(user, remember);
    logActivity(user.name, `Signed in (${user.role})`, "auth");
    return { ok: true, session };
  }

  function register(payload) {
    const name = String(payload.name || "").trim();
    const email = String(payload.email || "").trim().toLowerCase();
    const phone = String(payload.phone || "").trim();
    const password = String(payload.password || "");
    const category = String(payload.category || "Citizen").trim();
    const language = payload.language === "te" ? "te" : "en";
    const role = "user";

    if (name.length < 2) {
      return { ok: false, error: "Please enter your full name (at least 2 characters)." };
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return { ok: false, error: "Please enter a valid email address." };
    }
    if (phone && !/^[6-9]\d{9}$/.test(phone)) {
      return { ok: false, error: "Please enter a valid 10-digit Indian mobile number or leave it blank." };
    }
    if (password.length < 8) {
      return { ok: false, error: "Password must be at least 8 characters long." };
    }

    const users = getUsers();
    if (users.some(u => u.email.toLowerCase() === email)) {
      return { ok: false, error: "An account with this email already exists. Please sign in." };
    }

    const today = new Date().toISOString().slice(0, 10);
    const newUser = {
      id: "usr-" + Date.now(),
      name,
      email,
      phone: phone || "—",
      password: btoa(password),
      role,
      category,
      language,
      status: "Active",
      joinedAt: today
    };

    users.push(newUser);
    saveUsers(users);
    const session = setSession(newUser, true);
    logActivity(newUser.name, `Registered new ${role} account`, "auth");
    return { ok: true, session };
  }

  function resetDemoUsers() {
    saveUsers(defaultUsers);
    localStorage.setItem(ACTIVITY_KEY, JSON.stringify(defaultActivity));
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getFavourites(userKey) {
    const session = getSession();
    const key = String(userKey || (session ? session.email : "guest")).toLowerCase();
    try {
      const raw = localStorage.getItem(FAVOURITES_KEY);
      let map = raw ? JSON.parse(raw) : null;
      if (!map || typeof map !== "object") {
        map = { "citizen@prajamitra.in": ["sch-1", "sch-5"] };
        localStorage.setItem(FAVOURITES_KEY, JSON.stringify(map));
      } else if (!Array.isArray(map["citizen@prajamitra.in"]) && !raw) {
        map["citizen@prajamitra.in"] = ["sch-1", "sch-5"];
      }
      return Array.isArray(map[key]) ? map[key] : [];
    } catch {
      return [];
    }
  }

  function isFavourite(schemeId, userKey) {
    return getFavourites(userKey).includes(schemeId);
  }

  function toggleFavourite(schemeId, userKey) {
    const session = getSession();
    const key = String(userKey || (session ? session.email : "guest")).toLowerCase();
    let map = {};
    try {
      const raw = localStorage.getItem(FAVOURITES_KEY);
      map = raw ? JSON.parse(raw) : { "citizen@prajamitra.in": ["sch-1", "sch-5"] };
      if (!map || typeof map !== "object") map = {};
    } catch {
      map = {};
    }
    const list = Array.isArray(map[key]) ? [...map[key]] : [];
    const idx = list.indexOf(schemeId);
    let saved = false;
    if (idx >= 0) {
      list.splice(idx, 1);
      saved = false;
    } else {
      list.push(schemeId);
      saved = true;
    }
    map[key] = list;
    localStorage.setItem(FAVOURITES_KEY, JSON.stringify(map));
    if (session) {
      logActivity(session.name, `${saved ? "Saved" : "Removed"} scheme ${schemeId} in favourites`, "scheme");
    }
    return { saved, list };
  }

  function getFeedback() {
    try {
      const raw = localStorage.getItem(FEEDBACK_KEY);
      if (!raw) {
        localStorage.setItem(FEEDBACK_KEY, JSON.stringify(defaultFeedback));
        return defaultFeedback.map(f => ({ ...f }));
      }
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveFeedback(list) {
    localStorage.setItem(FEEDBACK_KEY, JSON.stringify(list));
  }

  function submitFeedback(payload) {
    const session = getSession();
    const subject = String(payload.subject || "").trim();
    const category = String(payload.category || "General").trim();
    const message = String(payload.message || "").trim();
    if (subject.length < 3) {
      return { ok: false, error: "Please enter a short feedback subject." };
    }
    if (message.length < 8) {
      return { ok: false, error: "Please share at least 8 characters in your feedback message." };
    }
    const list = getFeedback();
    const item = {
      id: "fb-" + Date.now(),
      userId: session ? session.id : "guest",
      userName: session ? session.name : String(payload.userName || "Citizen"),
      userEmail: session ? session.email : String(payload.userEmail || "guest@prajamitra.in"),
      category,
      subject,
      message,
      status: "New",
      createdAt: new Date().toISOString().slice(0, 10)
    };
    list.unshift(item);
    saveFeedback(list);
    logActivity(item.userName, `Submitted feedback: ${subject}`, "feedback");
    return { ok: true, item };
  }

  function renderAuthNav() {
    const inPages = /\/pages\//.test(location.pathname.replace(/\\/g, "/"));
    const prefix = inPages ? "" : "pages/";
    const session = getSession();
    const role = session ? normalizeRole(session.role) : "guest";
    const lang = window.getCurrentLanguage ? window.getCurrentLanguage() : "en";
    const te = lang === "te";

    const currentFile = location.pathname.replace(/\\/g, "/").split("/").pop() || "index.html";
    const drawerSlot = document.getElementById("drawerAuthNav");
    if (drawerSlot) {
      if (!session) {
        drawerSlot.innerHTML = `
          <div class="drawer-guest-card mb-2">
            <div class="fw-bold small mb-1" data-i18n="drawerNewTitle">${te ? "ప్రజామిత్రకు కొత్తవారా?" : "New to PrajaMitra?"}</div>
            <div class="small text-muted mb-2" style="font-size:0.78rem;line-height:1.45;" data-i18n="drawerGuestNote">
              ${te ? "పథకాలను సేవ్ చేయడానికి మరియు చెక్‌లిస్ట్‌లను ట్రాక్ చేయడానికి ఖాతాను సృష్టించండి." : "Create an account to save schemes and track your checklists."}
            </div>
            <a class="btn btn-sm drawer-cta-pill" href="${prefix}login.html" data-i18n="navLoginRegister">${te ? "లాగిన్ / కొత్త ఖాతా" : "Login / Register"}</a>
          </div>
          <a href="${prefix}settings.html" class="drawer-link ${currentFile === "settings.html" ? "active" : ""}">
            <i class="fa-solid fa-gear"></i><span data-i18n="navGeneralPrefs">${te ? "సాధారణ ప్రాధాన్యతలు" : "General Preferences"}</span>
          </a>
        `;
      } else {
        const isAdm = role === "admin";
        const roleLabel = isAdm ? (te ? "అడ్మిన్" : "Admin") : (te ? "యూజర్" : "User");
        const profileLabel = te ? "నా ప్రొఫైల్" : "My Profile";
        const settingsLabel = te ? "ఖాతా సెట్టింగ్స్" : "Account Settings";
        const logoutLabel = te ? "లాగ్‌అవుట్" : "Logout";
        drawerSlot.innerHTML = `
          <div class="d-flex align-items-center justify-content-between gap-2 mb-2 px-1">
            <span class="user-pill" title="${escapeHtml(session.email)} (${escapeHtml(roleLabel)})">
              <i class="fa-solid ${isAdm ? "fa-shield-halved" : "fa-circle-user"}"></i>
              <span>${escapeHtml(session.name)}</span>
            </span>
          </div>
          <nav class="drawer-links" aria-label="Account links">
            <a href="${prefix}profile.html" class="drawer-link ${currentFile === "profile.html" ? "active" : ""}">
              <i class="fa-regular fa-user"></i><span data-i18n="navProfile">${profileLabel}</span>
            </a>
            <a href="${prefix}settings.html" class="drawer-link ${currentFile === "settings.html" ? "active" : ""}">
              <i class="fa-solid fa-gear"></i><span data-i18n="navAccountSettings">${settingsLabel}</span>
            </a>
            <button type="button" id="drawerLogoutBtn" class="drawer-link drawer-logout-link w-100 text-start border-0 bg-transparent">
              <i class="fa-solid fa-right-from-bracket"></i><span data-i18n="logoutBtn">${logoutLabel}</span>
            </button>
          </nav>
        `;
        document.getElementById("drawerLogoutBtn")?.addEventListener("click", () => {
          logout();
          location.href = inPages ? "login.html" : "index.html";
        });
      }
    }

    const slot = document.getElementById("authNav");
    if (!slot) return;

    if (!session) {
      slot.innerHTML = `
        <a class="btn btn-green btn-sm" href="${prefix}login.html" data-i18n="navLoginRegister">${te ? "లాగిన్ / కొత్త ఖాతా" : "Login / Register"}</a>
      `;
    } else {
      const firstName = escapeHtml(session.name.split(" ")[0]);
      const isAdm = role === "admin";
      const dashLink = isAdm
        ? `<a class="btn btn-outline-green btn-sm" href="${prefix}admin.html"><i class="fa-solid fa-gauge-high me-1"></i><span data-i18n="navAdminDash">Admin Dashboard</span></a>`
        : `<a class="btn btn-outline-green btn-sm" href="${prefix}user-dashboard.html"><i class="fa-solid fa-table-columns me-1"></i><span data-i18n="navUserDash">User Dashboard</span></a>`;
      slot.innerHTML = `
        <span class="user-pill" title="${escapeHtml(session.email)} (${escapeHtml(role)})">
          <i class="fa-solid ${isAdm ? "fa-shield-halved" : "fa-circle-user"}"></i>
          <span>${firstName}</span>
        </span>
        ${dashLink}
        <button type="button" id="navLogoutBtn" class="btn btn-outline-green btn-sm" data-i18n="logoutBtn">Logout</button>
      `;
      const logoutBtn = document.getElementById("navLogoutBtn");
      logoutBtn?.addEventListener("click", () => {
        logout();
        location.href = inPages ? "login.html" : "index.html";
      });
    }
  }

  const PREFS_KEY = "pm-prefs";

  function getDefaultPreferences() {
    const savedTheme = localStorage.getItem("pm-theme");
    return {
      appearance: savedTheme === "dark" || savedTheme === "light" ? savedTheme : "light",
      largeText: false,
      highContrast: false,
      reduceMotion: false,
      notifSchemes: true,
      notifDeadlines: true,
      notifServices: true
    };
  }

  function getPreferences() {
    const defaults = getDefaultPreferences();
    try {
      const raw = localStorage.getItem(PREFS_KEY);
      if (!raw) return defaults;
      const parsed = JSON.parse(raw);
      return Object.assign({}, defaults, parsed && typeof parsed === "object" ? parsed : {});
    } catch (_) {
      return defaults;
    }
  }

  function savePreferences(partial) {
    const next = Object.assign({}, getPreferences(), partial || {});
    localStorage.setItem(PREFS_KEY, JSON.stringify(next));
    if (next.appearance === "dark" || next.appearance === "light") {
      localStorage.setItem("pm-theme", next.appearance);
    } else if (next.appearance === "system") {
      const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
      localStorage.setItem("pm-theme", prefersDark ? "dark" : "light");
    }
    if (typeof window.applyThemeAndA11y === "function") {
      window.applyThemeAndA11y();
    }
    return next;
  }

  function resetPreferences() {
    localStorage.removeItem(PREFS_KEY);
    localStorage.setItem("pm-theme", "light");
    const defaults = {
      appearance: "light",
      largeText: false,
      highContrast: false,
      reduceMotion: false,
      notifSchemes: true,
      notifDeadlines: true,
      notifServices: true
    };
    localStorage.setItem(PREFS_KEY, JSON.stringify(defaults));
    if (typeof window.applyThemeAndA11y === "function") {
      window.applyThemeAndA11y();
    }
    return defaults;
  }

  function migrateEmailScopedKey(baseKey, oldEmail, newEmail) {
    try {
      const oldScoped = `${baseKey}-${oldEmail}`;
      const newScoped = `${baseKey}-${newEmail}`;
      const raw = localStorage.getItem(oldScoped);
      if (raw !== null && localStorage.getItem(newScoped) === null) {
        localStorage.setItem(newScoped, raw);
        localStorage.removeItem(oldScoped);
      }
    } catch (_) {}
  }

  function updateProfile(payload) {
    const session = getSession();
    if (!session) {
      return { ok: false, error: "Please log in to update your profile." };
    }
    const name = String(payload && payload.name || "").trim();
    const email = String(payload && payload.email || "").trim().toLowerCase();
    const phone = String(payload && payload.phone || "").trim();
    const category = String(payload && payload.category || "").trim();
    const preferredLang = payload && payload.preferredLang === "te" ? "te" : "en";
    const avatarBadge = String(payload && payload.avatarBadge || "").trim();

    if (name.length < 2) {
      return { ok: false, error: "Display name must be at least 2 characters." };
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return { ok: false, error: "Please enter a valid email address." };
    }
    if (phone && !/^[0-9+\-\s()]{7,18}$/.test(phone)) {
      return { ok: false, error: "Please enter a valid contact phone number." };
    }

    const users = getUsers();
    const idx = users.findIndex(u => String(u.email || "").toLowerCase() === String(session.email || "").toLowerCase());
    if (idx === -1) {
      return { ok: false, error: "Account record not found." };
    }

    const duplicate = users.some((u, i) => i !== idx && String(u.email || "").toLowerCase() === email);
    if (duplicate) {
      return { ok: false, error: "Another account already uses that email address." };
    }

    const oldEmail = String(users[idx].email || "").toLowerCase();
    const existingRole = normalizeRole(users[idx].role);

    // Role stays immutable via profile edits; only name/contact/preferences update.
    users[idx] = Object.assign({}, users[idx], {
      name,
      email,
      phone,
      category: category || users[idx].category || "General Citizen",
      language: preferredLang,
      preferredLang,
      avatarBadge: avatarBadge || users[idx].avatarBadge || "",
      role: existingRole
    });
    saveUsers(users);

    if (oldEmail !== email) {
      migrateEmailScopedKey("pm-favourites", oldEmail, email);
      migrateEmailScopedKey("pm-reminders", oldEmail, email);
      migrateEmailScopedKey("pm-user-checks", oldEmail, email);
      if (localStorage.getItem("pm-remember-email") === oldEmail) {
        localStorage.setItem("pm-remember-email", email);
      }
    }

    const nextSession = Object.assign({}, session, {
      name: users[idx].name,
      email: users[idx].email,
      category: users[idx].category,
      phone: users[idx].phone,
      language: preferredLang,
      preferredLang: users[idx].preferredLang,
      avatarBadge: users[idx].avatarBadge,
      role: existingRole
    });
    setSession(nextSession, Boolean(localStorage.getItem(SESSION_KEY)));
    if (typeof window.setLanguage === "function") {
      window.setLanguage(preferredLang);
    } else {
      localStorage.setItem("pm-language", preferredLang);
    }
    logActivity(users[idx].name, `Updated profile details (${email})`, "auth");
    renderAuthNav();
    return { ok: true, user: users[idx], session: nextSession };
  }

  function changePassword(currentPassword, newPassword) {
    const session = getSession();
    if (!session) {
      return { ok: false, error: "Please log in to change your password." };
    }
    const curr = String(currentPassword || "");
    const next = String(newPassword || "");
    if (!curr) {
      return { ok: false, error: "Please enter your current password." };
    }
    if (next.length < 8) {
      return { ok: false, error: "New password must be at least 8 characters long." };
    }

    const users = getUsers();
    const idx = users.findIndex(u => String(u.email || "").toLowerCase() === String(session.email || "").toLowerCase());
    if (idx === -1) {
      return { ok: false, error: "Account record not found." };
    }
    if (String(users[idx].password || "") !== btoa(curr)) {
      return { ok: false, error: "Current password is incorrect." };
    }
    if (curr === next) {
      return { ok: false, error: "New password must be different from your current password." };
    }

    users[idx] = Object.assign({}, users[idx], {
      password: btoa(next),
      passwordUpdatedAt: new Date().toISOString()
    });
    saveUsers(users);
    logActivity(users[idx].name, `Updated account password (${users[idx].email})`, "auth");
    return { ok: true };
  }

  function findAccountByEmail(email) {
    const clean = String(email || "").trim().toLowerCase();
    if (!clean) return null;
    return getUsers().find(u => String(u.email || "").toLowerCase() === clean) || null;
  }

  function resetPasswordByEmail(email, verifyInput, newPassword) {
    const cleanEmail = String(email || "").trim().toLowerCase();
    const verifyVal = String(verifyInput || "").trim().toLowerCase();
    const next = String(newPassword || "");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      return { ok: false, error: "Please enter a valid registered email address." };
    }
    const users = getUsers();
    const idx = users.findIndex(u => String(u.email || "").toLowerCase() === cleanEmail);
    if (idx === -1) {
      return { ok: false, notFound: true, error: "No account found with that email address." };
    }
    if (users[idx].status === "Suspended") {
      return { ok: false, error: "This account is suspended. Please contact an administrator." };
    }
    const recName = String(users[idx].name || "").trim().toLowerCase();
    const recPhone = String(users[idx].phone || "").replace(/\D/g, "");
    const inputDigits = verifyVal.replace(/\D/g, "");
    const nameMatch = verifyVal.length >= 2 && (recName === verifyVal || recName.includes(verifyVal));
    const phoneMatch = recPhone.length >= 4 && inputDigits.length >= 4 && recPhone.endsWith(inputDigits.slice(-4));
    if (!nameMatch && !phoneMatch) {
      return { ok: false, error: "Verification failed. Enter the account holder's registered name or mobile digits." };
    }
    if (next.length < 8) {
      return { ok: false, error: "New password must be at least 8 characters long." };
    }
    users[idx] = Object.assign({}, users[idx], {
      password: btoa(next),
      passwordUpdatedAt: new Date().toISOString()
    });
    saveUsers(users);
    logActivity(users[idx].name, `Reset password via recovery (${cleanEmail})`, "auth");
    return { ok: true, email: users[idx].email, role: normalizeRole(users[idx].role) };
  }

  window.PMAuth = {
    normalizeRole,
    isAdmin,
    getUsers,
    saveUsers,
    getActivities,
    logActivity,
    getSession,
    setSession,
    login,
    register,
    logout,
    resetDemoUsers,
    getFavourites,
    isFavourite,
    toggleFavourite,
    getFeedback,
    saveFeedback,
    submitFeedback,
    renderAuthNav,
    getPreferences,
    savePreferences,
    resetPreferences,
    updateProfile,
    changePassword,
    findAccountByEmail,
    resetPasswordByEmail,
    escapeHtml
  };
})();
