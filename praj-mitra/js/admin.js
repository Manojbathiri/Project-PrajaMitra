/**
 * Frontend-only Admin Dashboard controller for PrajaMitra.
 * Manages Services, Schemes, Users, Analytics, and JSON Export in localStorage.
 */
(function () {
  const gateEl = document.getElementById("adminGate");
  const shellEl = document.getElementById("adminShell");
  const session = PMAuth.getSession();

  if (!session || session.role !== "admin") {
    gateEl.classList.remove("d-none");
    shellEl.classList.add("d-none");

    const gateMsg = document.getElementById("gateMessage");
    if (session && session.role !== "admin") {
      gateMsg.textContent = `You are currently signed in as "${session.name}" (${session.role}). Administrator privileges are required to view the dashboard.`;
    }

    document.getElementById("quickDemoAdminBtn")?.addEventListener("click", () => {
      const res = PMAuth.login("admin@prajamitra.in", "Admin@123", true);
      if (res.ok) {
        location.reload();
      }
    });
    return;
  }

  gateEl.classList.add("d-none");
  shellEl.classList.remove("d-none");

  const esc = PMAuth.escapeHtml;
  const adminBadge = document.getElementById("adminUserSummary");
  if (adminBadge) {
    adminBadge.innerHTML = `<strong>${esc(session.name)}</strong><div class="small text-muted">${esc(session.email)}</div>`;
  }

  document.getElementById("adminLogoutBtn")?.addEventListener("click", () => {
    PMAuth.logout();
    location.href = "login.html";
  });

  // Tab switching
  const navButtons = document.querySelectorAll(".admin-nav-btn[data-tab]");
  const tabPanels = document.querySelectorAll(".admin-tab-panel");

  function switchTab(tabId) {
    navButtons.forEach(btn => btn.classList.toggle("active", btn.dataset.tab === tabId));
    tabPanels.forEach(panel => panel.classList.toggle("d-none", panel.id !== `tab-${tabId}`));
  }

  function applyTabFromHash() {
    const rawHash = (location.hash || "").replace(/^#/, "").trim();
    if (!rawHash) return;
    const matchBtn = document.querySelector(`.admin-nav-btn[data-tab="${rawHash}"]`);
    if (matchBtn) {
      switchTab(rawHash);
    }
  }

  navButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      switchTab(btn.dataset.tab);
      if (history.replaceState) {
        history.replaceState(null, "", btn.dataset.tab === "overview" ? "admin.html" : `#${btn.dataset.tab}`);
      }
    });
  });

  window.addEventListener("hashchange", applyTabFromHash);
  applyTabFromHash();

  // Toast helper
  const toastEl = document.getElementById("adminToast");
  const toastBody = document.getElementById("adminToastBody");
  function notify(msg) {
    if (!toastEl || !toastBody || typeof bootstrap === "undefined") return;
    toastBody.textContent = msg;
    bootstrap.Toast.getOrCreateInstance(toastEl, { delay: 2600 }).show();
  }

  function todayISO() {
    return new Date().toISOString().slice(0, 10);
  }

  let showAllCategories = false;
  let overviewActivityFilter = "all";

  function formatActivityTime(stamp) {
    const m = /^(\d{4})-(\d{2})-(\d{2})\s+(\d{2}):(\d{2})$/.exec(String(stamp || "").trim());
    if (!m) return stamp || "";
    const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
    let hr = Number(m[4]);
    const ampm = hr >= 12 ? "PM" : "AM";
    hr = hr % 12 || 12;
    return `${m[3]} ${months[Number(m[2]) - 1] || m[2]} ${m[1]} · ${hr}:${m[5]} ${ampm}`;
  }

  function classifyActivity(act, adminNamesSet) {
    const text = String(act.action || "").toLowerCase();
    const isAdminActor = adminNamesSet.has(String(act.actor || "").toLowerCase()) ||
      /\b(admin|verified|updated scheme|added scheme|added service|published notification|added application guide|deleted|exported)\b/.test(text);
    const roleLabel = isAdminActor ? "Admin" : "Citizen";

    let icon = "fa-circle-dot";
    let title = act.action;
    let badge = "Activity";
    let badgeCls = "act-pill-neutral";

    if (/signed in/.test(text)) {
      icon = isAdminActor ? "fa-shield-halved" : "fa-user-check";
      title = isAdminActor ? "Admin signed in" : "Citizen signed in";
      badge = "Login";
      badgeCls = "act-pill-green";
    } else if (/signed out/.test(text)) {
      icon = "fa-right-from-bracket";
      title = isAdminActor ? "Admin signed out" : "Citizen signed out";
      badge = "Logout";
      badgeCls = "act-pill-neutral";
    } else if (/registered/.test(text)) {
      icon = "fa-user-plus";
      title = act.action;
      badge = "Registered";
      badgeCls = "act-pill-blue";
    } else if (/verified/.test(text)) {
      icon = "fa-circle-check";
      title = act.action;
      badge = "Verified";
      badgeCls = "act-pill-green";
    } else if (/feedback/.test(text)) {
      icon = "fa-comment-dots";
      title = act.action;
      badge = "Feedback";
      badgeCls = "act-pill-amber";
    } else {
      icon = "fa-pen-to-square";
      title = act.action;
      badge = "Updated";
      badgeCls = "act-pill-blue";
    }

    return { isAdminActor, roleLabel, icon, title, badge, badgeCls };
  }

  function renderActivityRows(container, list, users) {
    if (!container) return;
    const adminNamesSet = new Set(
      users.filter(u => u.role === "admin").map(u => String(u.name || "").toLowerCase())
    );
    container.innerHTML = list.length
      ? list.map(act => {
        const meta = classifyActivity(act, adminNamesSet);
        return `
          <div class="act-row">
            <span class="act-icon-box"><i class="fa-solid ${meta.icon}"></i></span>
            <div class="flex-grow-1 min-w-0">
              <div class="fw-semibold" style="color:var(--ink);font-size:0.9rem;">${esc(meta.title)}</div>
              <div class="small text-muted">${esc(act.actor)} &middot; ${esc(meta.roleLabel)}</div>
              <div class="text-muted" style="font-size:0.74rem;">${esc(formatActivityTime(act.time))}</div>
            </div>
            <span class="act-type-pill ${meta.badgeCls}">${esc(meta.badge)}</span>
          </div>
        `;
      }).join("")
      : '<p class="text-muted small mb-0">No matching activity recorded.</p>';
  }

  // Render Overview KPIs, Breakdown Charts, and Activity Feed
  function renderOverview() {
    const services = getServices();
    const schemes = getSchemes();
    const users = PMAuth.getUsers();
    const activities = PMAuth.getActivities();
    const publishedNotifs = typeof PMNotifications !== "undefined" ? PMNotifications.getPublished() : [];

    document.getElementById("kpiServices").textContent = services.length;
    document.getElementById("kpiSchemes").textContent = schemes.length;
    document.getElementById("kpiUsers").textContent = users.length;
    document.getElementById("kpiVerified").textContent = schemes.filter(s => s.status === "Verified").length;
    const kpiNotifEl = document.getElementById("kpiNotifs");
    if (kpiNotifEl) kpiNotifEl.textContent = publishedNotifs.length;

    // Service Distribution: sorted descending, top 5 by default + View All Categories toggle
    const catCounts = {};
    services.forEach(s => {
      catCounts[s.category] = (catCounts[s.category] || 0) + 1;
    });
    const sortedCats = Object.entries(catCounts).sort((a, b) => b[1] - a[1]);
    const maxCat = Math.max(1, ...sortedCats.map(c => c[1]));
    const visibleCats = showAllCategories ? sortedCats : sortedCats.slice(0, 5);
    const toggleCatsBtn = document.getElementById("toggleAllCatsBtn");
    if (toggleCatsBtn) {
      toggleCatsBtn.classList.toggle("d-none", sortedCats.length <= 5);
      toggleCatsBtn.textContent = showAllCategories
        ? "Show Top 5"
        : `View All Categories (${sortedCats.length})`;
    }
    const catChart = document.getElementById("serviceChart");
    catChart.innerHTML = visibleCats.length
      ? visibleCats.map(([cat, count]) => `
        <div class="chart-row compact">
          <div class="d-flex justify-content-between small mb-1">
            <span class="fw-semibold">${esc(cat)}</span>
            <span class="text-muted fw-semibold">${count}</span>
          </div>
          <div class="chart-track"><div class="chart-fill" style="width:${Math.round((count / maxCat) * 100)}%"></div></div>
        </div>
      `).join("")
      : '<p class="text-muted small mb-0">No services available.</p>';

    // Account Distribution: Doughnut chart + Legend + Active & Recent Registration summary
    const roleCounts = { admin: 0, user: 0 };
    users.forEach(u => {
      const r = PMAuth.normalizeRole ? PMAuth.normalizeRole(u.role) : (u.role === "admin" ? "admin" : "user");
      roleCounts[r] = (roleCounts[r] || 0) + 1;
    });
    const totalUsers = users.length;
    const denom = Math.max(1, totalUsers);
    const userPct = Math.round((roleCounts.user / denom) * 100);
    const adminPct = totalUsers ? (100 - userPct) : 0;
    const activeCount = users.filter(u => u.status !== "Suspended").length;
    const latestUser = users[0] || null;

    document.getElementById("userBreakdownChart").innerHTML = `
      <div class="pm-donut-wrap mb-3">
        <div class="pm-donut" style="background: conic-gradient(#287a57 0% ${userPct}%, #d6a83d ${userPct}% 100%);">
          <div class="pm-donut-hole">
            <strong>${totalUsers}</strong>
            <span>Accounts</span>
          </div>
        </div>
        <div class="flex-grow-1 d-grid gap-2 small">
          <div class="d-flex justify-content-between align-items-center">
            <span><span class="pm-cal-dot me-2" style="background:#287a57;"></span>Citizen Accounts</span>
            <strong>${roleCounts.user} (${userPct}%)</strong>
          </div>
          <div class="d-flex justify-content-between align-items-center">
            <span><span class="pm-cal-dot me-2" style="background:#d6a83d;"></span>Admin Accounts</span>
            <strong>${roleCounts.admin} (${adminPct}%)</strong>
          </div>
        </div>
      </div>
      <div class="border-top pt-3 d-grid gap-2 small">
        <div class="d-flex justify-content-between">
          <span class="text-muted">Active accounts</span>
          <strong>${activeCount} / ${totalUsers}</strong>
        </div>
        <div class="d-flex justify-content-between">
          <span class="text-muted">Latest registered account</span>
          <strong>${latestUser ? esc(latestUser.name) + " (" + esc(latestUser.joinedAt || "—") + ")" : "—"}</strong>
        </div>
      </div>
    `;

    // Overview Recent Activity (latest 6 filtered)
    const adminNamesSet = new Set(
      users.filter(u => u.role === "admin").map(u => String(u.name || "").toLowerCase())
    );
    const filteredActs = activities.filter(act => {
      if (overviewActivityFilter === "all") return true;
      const isAdm = classifyActivity(act, adminNamesSet).isAdminActor;
      return overviewActivityFilter === "admin" ? isAdm : !isAdm;
    });
    renderActivityRows(document.getElementById("activityFeed"), filteredActs.slice(0, 6), users);
    renderFullActivityLogs();
  }

  function renderFullActivityLogs() {
    const wrap = document.getElementById("fullActivityLogList");
    if (!wrap) return;
    const users = PMAuth.getUsers();
    const adminNamesSet = new Set(
      users.filter(u => u.role === "admin").map(u => String(u.name || "").toLowerCase())
    );
    const q = (document.getElementById("actLogSearchInput")?.value || "").trim().toLowerCase();
    const roleVal = document.getElementById("actLogRoleSelect")?.value || "all";
    const list = PMAuth.getActivities().filter(act => {
      const meta = classifyActivity(act, adminNamesSet);
      const matchRole = roleVal === "all" || (roleVal === "admin" ? meta.isAdminActor : !meta.isAdminActor);
      const matchQ = !q || `${act.actor} ${act.action} ${act.time}`.toLowerCase().includes(q);
      return matchRole && matchQ;
    });
    renderActivityRows(wrap, list, users);
  }

  document.getElementById("toggleAllCatsBtn")?.addEventListener("click", () => {
    showAllCategories = !showAllCategories;
    renderOverview();
  });

  document.querySelectorAll("[data-act-filter]").forEach(btn => {
    btn.addEventListener("click", () => {
      overviewActivityFilter = btn.dataset.actFilter;
      document.querySelectorAll("[data-act-filter]").forEach(b => {
        b.classList.toggle("btn-green", b === btn);
        b.classList.toggle("btn-outline-green", b !== btn);
      });
      renderOverview();
    });
  });

  document.getElementById("viewAllActivityBtn")?.addEventListener("click", () => switchTab("activity"));
  document.getElementById("actLogSearchInput")?.addEventListener("input", renderFullActivityLogs);
  document.getElementById("actLogRoleSelect")?.addEventListener("change", renderFullActivityLogs);

  // ---------------- SERVICES CRUD ----------------
  const serviceSearch = document.getElementById("serviceSearchInput");
  const serviceCatFilter = document.getElementById("serviceCategoryFilter");
  const serviceTbody = document.getElementById("servicesTableBody");
  const serviceModalEl = document.getElementById("serviceModal");
  const serviceModal = serviceModalEl ? new bootstrap.Modal(serviceModalEl) : null;

  function populateCategoryFilter() {
    const cats = [...new Set(getServices().map(s => s.category))];
    const prev = serviceCatFilter.value;
    serviceCatFilter.innerHTML = '<option value="all">All Categories</option>' +
      cats.map(c => `<option value="${esc(c)}">${esc(c)}</option>`).join("");
    if (cats.includes(prev)) serviceCatFilter.value = prev;
  }

  function renderServicesTable() {
    populateCategoryFilter();
    const q = serviceSearch.value.trim().toLowerCase();
    const cat = serviceCatFilter.value;
    const rows = getServices().filter(s => {
      const matchQ = !q || (s.title + " " + s.category + " " + s.desc).toLowerCase().includes(q);
      const matchCat = cat === "all" || s.category === cat;
      return matchQ && matchCat;
    });

    serviceTbody.innerHTML = rows.length
      ? rows.map(s => `
        <tr>
          <td>
            <div class="fw-semibold">${esc(s.title)}</div>
            <div class="text-muted small text-truncate" style="max-width:290px;">${esc(s.desc)}</div>
          </td>
          <td><span class="tag">${esc(s.category.toUpperCase())}</span></td>
          <td><span class="status-badge ${s.status === "Draft" ? "warn" : "ok"}">${esc(s.status || "Published")}</span></td>
          <td class="small text-muted">${esc(s.updatedAt || todayISO())}</td>
          <td><a href="${esc(s.url)}" target="_blank" rel="noopener" class="small fw-semibold">Portal <i class="fa-solid fa-arrow-up-right-from-square ms-1"></i></a></td>
          <td class="text-end text-nowrap">
            <button type="button" class="btn btn-sm btn-outline-green me-1" data-edit-service="${esc(s.id)}" title="Edit"><i class="fa-solid fa-pen"></i></button>
            <button type="button" class="btn btn-sm btn-outline-danger" data-delete-service="${esc(s.id)}" title="Delete"><i class="fa-solid fa-trash"></i></button>
          </td>
        </tr>
      `).join("")
      : '<tr><td colspan="6" class="text-center text-muted py-4">No matching services found.</td></tr>';
  }

  serviceSearch?.addEventListener("input", renderServicesTable);
  serviceCatFilter?.addEventListener("change", renderServicesTable);

  document.getElementById("addServiceBtn")?.addEventListener("click", () => {
    document.getElementById("serviceModalTitle").textContent = "Add Public Service";
    document.getElementById("serviceForm").reset();
    document.getElementById("serviceIdField").value = "";
    serviceModal?.show();
  });

  serviceTbody?.addEventListener("click", e => {
    const editBtn = e.target.closest("[data-edit-service]");
    const delBtn = e.target.closest("[data-delete-service]");
    if (editBtn) {
      const item = getServices().find(s => s.id === editBtn.dataset.editService);
      if (!item) return;
      document.getElementById("serviceModalTitle").textContent = "Edit Public Service";
      document.getElementById("serviceIdField").value = item.id;
      document.getElementById("serviceTitleField").value = item.title;
      document.getElementById("serviceCategoryField").value = item.category;
      document.getElementById("serviceStatusField").value = item.status || "Published";
      document.getElementById("serviceUrlField").value = item.url;
      document.getElementById("serviceDescField").value = item.desc;
      serviceModal?.show();
    } else if (delBtn) {
      const id = delBtn.dataset.deleteService;
      const list = getServices();
      const target = list.find(s => s.id === id);
      if (!target) return;
      saveServices(list.filter(s => s.id !== id));
      PMAuth.logActivity(session.name, `Removed service "${target.title}"`, "service");
      renderAll();
      notify(`Deleted "${target.title}"`);
    }
  });

  document.getElementById("serviceForm")?.addEventListener("submit", e => {
    e.preventDefault();
    const id = document.getElementById("serviceIdField").value;
    const title = document.getElementById("serviceTitleField").value.trim();
    const category = document.getElementById("serviceCategoryField").value.trim();
    const status = document.getElementById("serviceStatusField").value;
    const url = document.getElementById("serviceUrlField").value.trim();
    const desc = document.getElementById("serviceDescField").value.trim();

    if (!title || !category || !url || !desc) return;
    const list = getServices();
    if (id) {
      const idx = list.findIndex(s => s.id === id);
      if (idx !== -1) {
        list[idx] = { ...list[idx], title, category, status, url, desc, updatedAt: todayISO() };
        PMAuth.logActivity(session.name, `Updated service "${title}"`, "service");
        notify(`Updated "${title}"`);
      }
    } else {
      list.unshift({ id: "svc-" + Date.now(), title, category, status, url, desc, updatedAt: todayISO() });
      PMAuth.logActivity(session.name, `Added new service "${title}"`, "service");
      notify(`Added "${title}"`);
    }
    saveServices(list);
    serviceModal?.hide();
    renderAll();
  });

  // ---------------- SCHEMES CRUD ----------------
  const schemeSearch = document.getElementById("schemeSearchInput");
  const schemeGroupFilter = document.getElementById("schemeGroupFilter");
  const schemeTbody = document.getElementById("schemesTableBody");
  const schemeModalEl = document.getElementById("schemeModal");
  const schemeModal = schemeModalEl ? new bootstrap.Modal(schemeModalEl) : null;

  function populateGroupFilter() {
    const groups = [...new Set(getSchemes().map(s => s.group))];
    const prev = schemeGroupFilter.value;
    schemeGroupFilter.innerHTML = '<option value="all">All Target Groups</option>' +
      groups.map(g => `<option value="${esc(g)}">${esc(g)}</option>`).join("");
    if (groups.includes(prev)) schemeGroupFilter.value = prev;
  }

  function renderSchemesTable() {
    populateGroupFilter();
    const q = schemeSearch.value.trim().toLowerCase();
    const grp = schemeGroupFilter.value;
    const rows = getSchemes().filter(s => {
      const matchQ = !q || (s.title + " " + s.group + " " + s.desc).toLowerCase().includes(q);
      const matchG = grp === "all" || s.group === grp;
      return matchQ && matchG;
    });

    schemeTbody.innerHTML = rows.length
      ? rows.map(s => `
        <tr>
          <td>
            <div class="fw-semibold">${esc(s.title)}</div>
            <div class="text-muted small text-truncate" style="max-width:280px;">${esc(s.desc)}</div>
          </td>
          <td><span class="tag">${esc(s.group.toUpperCase())}</span></td>
          <td><span class="status-badge ${s.status === "Verified" ? "ok" : "warn"}">${esc(s.status || "Verified")}</span></td>
          <td class="small text-muted">${esc(s.verifiedAt || todayISO())}</td>
          <td><a href="${esc(s.url)}" target="_blank" rel="noopener" class="small fw-semibold">Official Link <i class="fa-solid fa-arrow-up-right-from-square ms-1"></i></a></td>
          <td class="text-end text-nowrap">
            <button type="button" class="btn btn-sm btn-outline-green me-1" data-verify-scheme="${esc(s.id)}" title="Mark Verified Today"><i class="fa-solid fa-check"></i></button>
            <button type="button" class="btn btn-sm btn-outline-green me-1" data-edit-scheme="${esc(s.id)}" title="Edit"><i class="fa-solid fa-pen"></i></button>
            <button type="button" class="btn btn-sm btn-outline-danger" data-delete-scheme="${esc(s.id)}" title="Delete"><i class="fa-solid fa-trash"></i></button>
          </td>
        </tr>
      `).join("")
      : '<tr><td colspan="6" class="text-center text-muted py-4">No matching schemes found.</td></tr>';
  }

  schemeSearch?.addEventListener("input", renderSchemesTable);
  schemeGroupFilter?.addEventListener("change", renderSchemesTable);

  document.getElementById("addSchemeBtn")?.addEventListener("click", () => {
    document.getElementById("schemeModalTitle").textContent = "Add Government Scheme";
    document.getElementById("schemeForm").reset();
    document.getElementById("schemeIdField").value = "";
    schemeModal?.show();
  });

  schemeTbody?.addEventListener("click", e => {
    const verifyBtn = e.target.closest("[data-verify-scheme]");
    const editBtn = e.target.closest("[data-edit-scheme]");
    const delBtn = e.target.closest("[data-delete-scheme]");

    if (verifyBtn) {
      const list = getSchemes();
      const item = list.find(s => s.id === verifyBtn.dataset.verifyScheme);
      if (!item) return;
      item.status = "Verified";
      item.verifiedAt = todayISO();
      saveSchemes(list);
      PMAuth.logActivity(session.name, `Verified scheme "${item.title}"`, "scheme");
      renderAll();
      notify(`Marked "${item.title}" as Verified`);
    } else if (editBtn) {
      const item = getSchemes().find(s => s.id === editBtn.dataset.editScheme);
      if (!item) return;
      document.getElementById("schemeModalTitle").textContent = "Edit Government Scheme";
      document.getElementById("schemeIdField").value = item.id;
      document.getElementById("schemeTitleField").value = item.title;
      document.getElementById("schemeGroupField").value = item.group;
      document.getElementById("schemeStatusField").value = item.status || "Verified";
      document.getElementById("schemeUrlField").value = item.url;
      document.getElementById("schemeDescField").value = item.desc;
      schemeModal?.show();
    } else if (delBtn) {
      const list = getSchemes();
      const target = list.find(s => s.id === delBtn.dataset.deleteScheme);
      if (!target) return;
      saveSchemes(list.filter(s => s.id !== target.id));
      PMAuth.logActivity(session.name, `Removed scheme "${target.title}"`, "scheme");
      renderAll();
      notify(`Deleted "${target.title}"`);
    }
  });

  document.getElementById("schemeForm")?.addEventListener("submit", e => {
    e.preventDefault();
    const id = document.getElementById("schemeIdField").value;
    const title = document.getElementById("schemeTitleField").value.trim();
    const group = document.getElementById("schemeGroupField").value.trim();
    const status = document.getElementById("schemeStatusField").value;
    const url = document.getElementById("schemeUrlField").value.trim();
    const desc = document.getElementById("schemeDescField").value.trim();

    if (!title || !group || !url || !desc) return;
    const list = getSchemes();
    if (id) {
      const idx = list.findIndex(s => s.id === id);
      if (idx !== -1) {
        list[idx] = { ...list[idx], title, group, status, url, desc, verifiedAt: todayISO() };
        PMAuth.logActivity(session.name, `Updated scheme "${title}"`, "scheme");
        notify(`Updated "${title}"`);
      }
    } else {
      list.unshift({ id: "sch-" + Date.now(), title, group, status, url, desc, verifiedAt: todayISO() });
      PMAuth.logActivity(session.name, `Added scheme "${title}"`, "scheme");
      notify(`Added "${title}"`);
    }
    saveSchemes(list);
    schemeModal?.hide();
    renderAll();
  });

  // ---------------- USERS MANAGEMENT ----------------
  const userSearch = document.getElementById("userSearchInput");
  const userRoleFilter = document.getElementById("userRoleFilter");
  const usersTbody = document.getElementById("usersTableBody");
  const userModalEl = document.getElementById("userModal");
  const userModal = userModalEl ? new bootstrap.Modal(userModalEl) : null;

  function renderUsersTable() {
    const q = userSearch.value.trim().toLowerCase();
    const roleFilter = userRoleFilter.value;
    const users = PMAuth.getUsers().filter(u => {
      const normRole = PMAuth.normalizeRole ? PMAuth.normalizeRole(u.role) : (u.role === "admin" ? "admin" : "user");
      const matchQ = !q || (u.name + " " + u.email + " " + (u.category || "")).toLowerCase().includes(q);
      const matchRole = roleFilter === "all" || normRole === roleFilter;
      return matchQ && matchRole;
    });

    usersTbody.innerHTML = users.length
      ? users.map(u => {
        const isSelf = u.email.toLowerCase() === session.email.toLowerCase();
        const normRole = PMAuth.normalizeRole ? PMAuth.normalizeRole(u.role) : (u.role === "admin" ? "admin" : "user");
        const roleClass = normRole === "admin" ? "info" : "ok";
        const statusClass = u.status === "Suspended" ? "danger" : "ok";
        return `
          <tr>
            <td>
              <div class="fw-semibold">${esc(u.name)} ${isSelf ? '<span class="badge bg-secondary ms-1">You</span>' : ""}</div>
              <div class="text-muted small">${esc(u.email)}</div>
            </td>
            <td class="small">${esc(u.category || "Citizen")}</td>
            <td class="small">${u.language === "te" ? "తెలుగు" : "English"}</td>
            <td><span class="status-badge ${roleClass}">${esc(normRole)}</span></td>
            <td><span class="status-badge ${statusClass}">${esc(u.status || "Active")}</span></td>
            <td class="small text-muted">${esc(u.joinedAt || "—")}</td>
            <td class="text-end text-nowrap">
              <button type="button" class="btn btn-sm btn-outline-green me-1" data-cycle-role="${esc(u.id)}" ${isSelf ? "disabled" : ""} title="Switch Role"><i class="fa-solid fa-user-gear"></i></button>
              <button type="button" class="btn btn-sm btn-outline-secondary me-1" data-toggle-status="${esc(u.id)}" ${isSelf ? "disabled" : ""} title="Toggle Active/Suspended"><i class="fa-solid fa-ban"></i></button>
              <button type="button" class="btn btn-sm btn-outline-danger" data-delete-user="${esc(u.id)}" ${isSelf ? "disabled" : ""} title="Remove User"><i class="fa-solid fa-trash"></i></button>
            </td>
          </tr>
        `;
      }).join("")
      : '<tr><td colspan="7" class="text-center text-muted py-4">No matching users found.</td></tr>';
  }

  userSearch?.addEventListener("input", renderUsersTable);
  userRoleFilter?.addEventListener("change", renderUsersTable);

  document.getElementById("addUserBtn")?.addEventListener("click", () => {
    document.getElementById("userForm").reset();
    userModal?.show();
  });

  document.getElementById("userForm")?.addEventListener("submit", e => {
    e.preventDefault();
    const name = document.getElementById("newUserName").value.trim();
    const email = document.getElementById("newUserEmail").value.trim().toLowerCase();
    const role = document.getElementById("newUserRole").value;
    const language = document.getElementById("newUserLang").value;
    const password = document.getElementById("newUserPass").value;
    const users = PMAuth.getUsers();

    if (!name || !email || password.length < 6) {
      notify("Provide valid name, email and 6+ char password.");
      return;
    }
    if (users.some(u => u.email.toLowerCase() === email)) {
      notify("A user with that email already exists.");
      return;
    }

    users.unshift({
      id: "usr-" + Date.now(),
      name,
      email,
      phone: "—",
      password: btoa(password),
      role,
      category: role === "admin" ? "Administrator" : "Citizen",
      language,
      status: "Active",
      joinedAt: todayISO()
    });
    PMAuth.saveUsers(users);
    PMAuth.logActivity(session.name, `Created ${role} account for ${name}`, "user");
    userModal?.hide();
    renderAll();
    notify(`Added user "${name}"`);
  });

  usersTbody?.addEventListener("click", e => {
    const roleBtn = e.target.closest("[data-cycle-role]");
    const statusBtn = e.target.closest("[data-toggle-status]");
    const delBtn = e.target.closest("[data-delete-user]");
    const users = PMAuth.getUsers();

    if (roleBtn) {
      const target = users.find(u => u.id === roleBtn.dataset.cycleRole);
      if (!target) return;
      const currentNorm = PMAuth.normalizeRole ? PMAuth.normalizeRole(target.role) : (target.role === "admin" ? "admin" : "user");
      target.role = currentNorm === "admin" ? "user" : "admin";
      PMAuth.saveUsers(users);
      PMAuth.logActivity(session.name, `Changed ${target.name}'s role to ${target.role}`, "user");
      renderAll();
      notify(`${target.name} is now ${target.role}`);
    } else if (statusBtn) {
      const target = users.find(u => u.id === statusBtn.dataset.toggleStatus);
      if (!target) return;
      target.status = target.status === "Suspended" ? "Active" : "Suspended";
      PMAuth.saveUsers(users);
      PMAuth.logActivity(session.name, `Set ${target.name} status to ${target.status}`, "user");
      renderAll();
      notify(`${target.name} marked ${target.status}`);
    } else if (delBtn) {
      const target = users.find(u => u.id === delBtn.dataset.deleteUser);
      if (!target) return;
      PMAuth.saveUsers(users.filter(u => u.id !== target.id));
      PMAuth.logActivity(session.name, `Removed user "${target.name}"`, "user");
      renderAll();
      notify(`Removed "${target.name}"`);
    }
  });

  // ---------------- NOTIFICATIONS CRUD ----------------
  const notifSearch = document.getElementById("notifSearchInput");
  const notifCatFilter = document.getElementById("notifCategoryFilter");
  const notifStatusFilter = document.getElementById("notifStatusFilter");
  const notifsTbody = document.getElementById("notifsTableBody");
  const notifModalEl = document.getElementById("notifModal");
  const notifModal = notifModalEl ? new bootstrap.Modal(notifModalEl) : null;

  function renderNotificationsTable() {
    if (!notifsTbody || typeof PMNotifications === "undefined") return;
    const q = notifSearch.value.trim().toLowerCase();
    const cat = notifCatFilter.value;
    const st = notifStatusFilter.value;

    const rows = PMNotifications.getAll().filter(n => {
      const matchQ = !q || (n.title + " " + n.desc + " " + (n.titleTe || "")).toLowerCase().includes(q);
      const matchCat = cat === "all" || n.category === cat;
      const matchSt = st === "all" || n.status === st;
      return matchQ && matchCat && matchSt;
    });

    notifsTbody.innerHTML = rows.length
      ? rows.map(n => {
        const catInfo = PMNotifications.getCategoryInfo(n.category);
        const appSt = PMNotifications.getApplicationStatusInfo(n);
        const statusCls = n.status === "Published" ? "ok" : n.status === "Draft" ? "warn" : "danger";
        return `
          <tr>
            <td>
              <div class="fw-semibold">${esc(n.title)}</div>
              <div class="text-muted small text-truncate" style="max-width:260px;">${esc(n.desc)}</div>
            </td>
            <td><span class="notif-cat-pill ${esc(catInfo.badgeClass)}">${esc(catInfo.en)}</span></td>
            <td class="small text-muted">
              <div>Start: ${esc(n.startDate || "—")}</div>
              <div>Last: ${esc(n.lastDate || "—")}</div>
              <div class="mt-1"><span class="app-status-pill ${esc(appSt.badgeClass)}">${esc(appSt.en)}</span></div>
            </td>
            <td class="small text-muted">
              <div>Pub: ${esc(n.publishDate || "—")}</div>
              <div>Ver: ${esc(n.lastVerified || "—")}</div>
            </td>
            <td><span class="status-badge ${statusCls}">${esc(n.status)}</span></td>
            <td><a href="${esc(n.url)}" target="_blank" rel="noopener" class="small fw-semibold">Source <i class="fa-solid fa-arrow-up-right-from-square ms-1"></i></a></td>
            <td class="text-end text-nowrap">
              <button type="button" class="btn btn-sm btn-outline-green me-1" data-verify-notif="${esc(n.id)}" title="Verify Today"><i class="fa-solid fa-check"></i></button>
              <button type="button" class="btn btn-sm btn-outline-green me-1" data-edit-notif="${esc(n.id)}" title="Edit"><i class="fa-solid fa-pen"></i></button>
              <button type="button" class="btn btn-sm btn-outline-danger" data-delete-notif="${esc(n.id)}" title="Delete"><i class="fa-solid fa-trash"></i></button>
            </td>
          </tr>
        `;
      }).join("")
      : '<tr><td colspan="7" class="text-center text-muted py-4">No matching notifications found.</td></tr>';
  }

  notifSearch?.addEventListener("input", renderNotificationsTable);
  notifCatFilter?.addEventListener("change", renderNotificationsTable);
  notifStatusFilter?.addEventListener("change", renderNotificationsTable);

  document.getElementById("addNotifBtn")?.addEventListener("click", () => {
    document.getElementById("notifModalTitle").textContent = "Add Notification";
    document.getElementById("notifForm").reset();
    document.getElementById("notifIdField").value = "";
    document.getElementById("notifPublishField").value = todayISO();
    document.getElementById("notifVerifiedField").value = todayISO();
    notifModal?.show();
  });

  notifsTbody?.addEventListener("click", e => {
    const verifyBtn = e.target.closest("[data-verify-notif]");
    const editBtn = e.target.closest("[data-edit-notif]");
    const delBtn = e.target.closest("[data-delete-notif]");
    const list = PMNotifications.getAll();

    if (verifyBtn) {
      const item = list.find(n => n.id === verifyBtn.dataset.verifyNotif);
      if (!item) return;
      item.lastVerified = todayISO();
      PMNotifications.saveAll(list);
      PMAuth.logActivity(session.name, `Verified notification "${item.title}"`, "notification");
      renderAll();
      notify(`Updated Last Verified date for "${item.title}"`);
    } else if (editBtn) {
      const item = list.find(n => n.id === editBtn.dataset.editNotif);
      if (!item) return;
      document.getElementById("notifModalTitle").textContent = "Edit Notification";
      document.getElementById("notifIdField").value = item.id;
      document.getElementById("notifTitleField").value = item.title;
      document.getElementById("notifCategoryField").value = item.category;
      document.getElementById("notifTitleTeField").value = item.titleTe || "";
      document.getElementById("notifDescField").value = item.desc;
      document.getElementById("notifDescTeField").value = item.descTe || "";
      document.getElementById("notifStartField").value = item.startDate || "";
      document.getElementById("notifLastField").value = item.lastDate || "";
      document.getElementById("notifPublishField").value = item.publishDate || todayISO();
      document.getElementById("notifVerifiedField").value = item.lastVerified || todayISO();
      document.getElementById("notifUrlField").value = item.url;
      const appStEl = document.getElementById("notifAppStatusField");
      if (appStEl) appStEl.value = PMNotifications.getApplicationStatusInfo(item).key;
      document.getElementById("notifStatusField").value = item.status || "Published";
      notifModal?.show();
    } else if (delBtn) {
      const target = list.find(n => n.id === delBtn.dataset.deleteNotif);
      if (!target) return;
      PMNotifications.saveAll(list.filter(n => n.id !== target.id));
      PMAuth.logActivity(session.name, `Deleted notification "${target.title}"`, "notification");
      renderAll();
      notify(`Deleted "${target.title}"`);
    }
  });

  document.getElementById("notifForm")?.addEventListener("submit", e => {
    e.preventDefault();
    const id = document.getElementById("notifIdField").value;
    const title = document.getElementById("notifTitleField").value.trim();
    const category = document.getElementById("notifCategoryField").value;
    const titleTe = document.getElementById("notifTitleTeField").value.trim();
    const desc = document.getElementById("notifDescField").value.trim();
    const descTe = document.getElementById("notifDescTeField").value.trim();
    const startDate = document.getElementById("notifStartField").value;
    const lastDate = document.getElementById("notifLastField").value;
    const publishDate = document.getElementById("notifPublishField").value || todayISO();
    const lastVerified = document.getElementById("notifVerifiedField").value || todayISO();
    const url = document.getElementById("notifUrlField").value.trim();
    const applicationStatus = document.getElementById("notifAppStatusField")?.value || "Open";
    const status = document.getElementById("notifStatusField").value;

    if (!title || !desc || !url) return;
    const list = PMNotifications.getAll();
    if (id) {
      const idx = list.findIndex(n => n.id === id);
      if (idx !== -1) {
        list[idx] = { ...list[idx], title, titleTe, category, desc, descTe, startDate, lastDate, applicationStatus, publishDate, lastVerified, url, status };
        PMAuth.logActivity(session.name, `Updated notification "${title}"`, "notification");
        notify(`Updated "${title}"`);
      }
    } else {
      list.unshift({ id: "ntf-" + Date.now(), title, titleTe, category, desc, descTe, startDate, lastDate, applicationStatus, publishDate, lastVerified, url, status });
      PMAuth.logActivity(session.name, `Published notification "${title}"`, "notification");
      notify(`Saved "${title}"`);
    }
    PMNotifications.saveAll(list);
    notifModal?.hide();
    renderAll();
  });

  // ---------------- APPLICATION GUIDES CRUD ----------------
  const guidesTbody = document.getElementById("guidesTableBody");
  const guideModalEl = document.getElementById("guideModal");
  const guideModal = guideModalEl ? new bootstrap.Modal(guideModalEl) : null;

  function renderGuidesTable() {
    if (!guidesTbody || typeof getGuideUpdates !== "function") return;
    const rows = getGuideUpdates();
    guidesTbody.innerHTML = rows.length
      ? rows.map(g => `
        <tr>
          <td>
            <div class="fw-semibold">${esc(g.title)}</div>
            <div class="text-muted small text-truncate" style="max-width:260px;">${esc(g.summary)}</div>
          </td>
          <td><span class="tag">${esc((g.category || "GUIDE").toUpperCase())}</span></td>
          <td class="small">${Array.isArray(g.steps) ? g.steps.length : 0} steps</td>
          <td class="small text-muted">${esc(g.updatedAt || todayISO())}</td>
          <td>${g.url ? `<a href="${esc(g.url)}" target="_blank" rel="noopener" class="small fw-semibold">Portal <i class="fa-solid fa-arrow-up-right-from-square ms-1"></i></a>` : "—"}</td>
          <td class="text-end text-nowrap">
            <button type="button" class="btn btn-sm btn-outline-green me-1" data-edit-guide="${esc(g.id)}" title="Edit"><i class="fa-solid fa-pen"></i></button>
            <button type="button" class="btn btn-sm btn-outline-danger" data-delete-guide="${esc(g.id)}" title="Delete"><i class="fa-solid fa-trash"></i></button>
          </td>
        </tr>
      `).join("")
      : '<tr><td colspan="6" class="text-center text-muted py-4">No custom application guide updates added yet.</td></tr>';
  }

  document.getElementById("addGuideBtn")?.addEventListener("click", () => {
    document.getElementById("guideModalTitle").textContent = "Add Application Guide Update";
    document.getElementById("guideForm").reset();
    document.getElementById("guideIdField").value = "";
    guideModal?.show();
  });

  guidesTbody?.addEventListener("click", e => {
    const editBtn = e.target.closest("[data-edit-guide]");
    const delBtn = e.target.closest("[data-delete-guide]");
    const list = getGuideUpdates();
    if (editBtn) {
      const item = list.find(g => g.id === editBtn.dataset.editGuide);
      if (!item) return;
      document.getElementById("guideModalTitle").textContent = "Edit Application Guide Update";
      document.getElementById("guideIdField").value = item.id;
      document.getElementById("guideTitleField").value = item.title;
      document.getElementById("guideCatField").value = item.category || "";
      document.getElementById("guideUrlField").value = item.url || "";
      document.getElementById("guideSummaryField").value = item.summary || "";
      document.getElementById("guideStepsField").value = Array.isArray(item.steps) ? item.steps.join("\n") : "";
      guideModal?.show();
    } else if (delBtn) {
      const target = list.find(g => g.id === delBtn.dataset.deleteGuide);
      if (!target) return;
      saveGuideUpdates(list.filter(g => g.id !== target.id));
      PMAuth.logActivity(session.name, `Removed guide "${target.title}"`, "guide");
      renderAll();
      notify(`Deleted guide "${target.title}"`);
    }
  });

  document.getElementById("guideForm")?.addEventListener("submit", e => {
    e.preventDefault();
    const id = document.getElementById("guideIdField").value;
    const title = document.getElementById("guideTitleField").value.trim();
    const category = document.getElementById("guideCatField").value.trim();
    const url = document.getElementById("guideUrlField").value.trim();
    const summary = document.getElementById("guideSummaryField").value.trim();
    const steps = document.getElementById("guideStepsField").value
      .split(/\r?\n/)
      .map(s => s.trim())
      .filter(Boolean);

    if (!title || !category || !summary || !steps.length) return;
    const list = getGuideUpdates();
    if (id) {
      const idx = list.findIndex(g => g.id === id);
      if (idx !== -1) {
        list[idx] = { ...list[idx], title, category, url, summary, steps, updatedAt: todayISO() };
        PMAuth.logActivity(session.name, `Updated guide "${title}"`, "guide");
        notify(`Updated guide "${title}"`);
      }
    } else {
      list.unshift({ id: "gui-upd-" + Date.now(), title, category, url, summary, steps, updatedAt: todayISO() });
      PMAuth.logActivity(session.name, `Added application guide "${title}"`, "guide");
      notify(`Added guide "${title}"`);
    }
    saveGuideUpdates(list);
    guideModal?.hide();
    renderAll();
  });

  // ---------------- USER FEEDBACK VIEWER ----------------
  const feedbackTbody = document.getElementById("feedbackTableBody");
  const feedbackFilter = document.getElementById("feedbackStatusFilter");

  function renderFeedbackTable() {
    if (!feedbackTbody) return;
    const stFilter = feedbackFilter ? feedbackFilter.value : "all";
    const rows = PMAuth.getFeedback().filter(f => stFilter === "all" || f.status === stFilter);
    feedbackTbody.innerHTML = rows.length
      ? rows.map(f => {
        const badgeCls = f.status === "Resolved" ? "ok" : f.status === "Reviewed" ? "info" : "warn";
        return `
          <tr>
            <td>
              <div class="fw-semibold">${esc(f.userName || "Citizen")}</div>
              <div class="text-muted small">${esc(f.userEmail || "")}</div>
            </td>
            <td>
              <span class="tag">${esc((f.category || "General").toUpperCase())}</span>
              <div class="fw-semibold mt-1">${esc(f.subject)}</div>
            </td>
            <td class="small" style="max-width:300px;">${esc(f.message)}</td>
            <td class="small text-muted">${esc(f.createdAt || "")}</td>
            <td><span class="status-badge ${badgeCls}">${esc(f.status || "New")}</span></td>
            <td class="text-end text-nowrap">
              <button type="button" class="btn btn-sm btn-outline-green me-1" data-cycle-feedback="${esc(f.id)}" title="Cycle status (New / Reviewed / Resolved)"><i class="fa-solid fa-check-double"></i></button>
              <button type="button" class="btn btn-sm btn-outline-danger" data-delete-feedback="${esc(f.id)}" title="Delete feedback"><i class="fa-solid fa-trash"></i></button>
            </td>
          </tr>
        `;
      }).join("")
      : '<tr><td colspan="6" class="text-center text-muted py-4">No matching citizen feedback entries.</td></tr>';
  }

  feedbackFilter?.addEventListener("change", renderFeedbackTable);

  feedbackTbody?.addEventListener("click", e => {
    const cycleBtn = e.target.closest("[data-cycle-feedback]");
    const delBtn = e.target.closest("[data-delete-feedback]");
    const list = PMAuth.getFeedback();
    if (cycleBtn) {
      const item = list.find(f => f.id === cycleBtn.dataset.cycleFeedback);
      if (!item) return;
      const order = ["New", "Reviewed", "Resolved"];
      item.status = order[(order.indexOf(item.status) + 1) % order.length];
      PMAuth.saveFeedback(list);
      PMAuth.logActivity(session.name, `Marked feedback "${item.subject}" as ${item.status}`, "feedback");
      renderAll();
      notify(`Feedback marked as ${item.status}`);
    } else if (delBtn) {
      const target = list.find(f => f.id === delBtn.dataset.deleteFeedback);
      if (!target) return;
      PMAuth.saveFeedback(list.filter(f => f.id !== target.id));
      PMAuth.logActivity(session.name, `Deleted feedback "${target.subject}"`, "feedback");
      renderAll();
      notify("Feedback entry deleted");
    }
  });

  // ---------------- EXPORT & RESET ----------------
  document.getElementById("exportDataBtn")?.addEventListener("click", () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      services: getServices(),
      schemes: getSchemes(),
      guides: typeof getGuideUpdates === "function" ? getGuideUpdates() : [],
      feedback: PMAuth.getFeedback(),
      notifications: typeof PMNotifications !== "undefined" ? PMNotifications.getAll() : [],
      users: PMAuth.getUsers().map(({ password, ...safe }) => safe),
      activities: PMAuth.getActivities()
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `prajamitra-backup-${todayISO()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    PMAuth.logActivity(session.name, "Exported JSON data snapshot", "system");
    renderOverview();
    notify("Downloaded JSON backup");
  });

  document.getElementById("resetDemoBtn")?.addEventListener("click", () => {
    resetDirectoryData();
    PMAuth.resetDemoUsers();
    if (typeof PMNotifications !== "undefined") PMNotifications.resetDefaults();
    PMAuth.logActivity(session.name, "Reset demo services, schemes, guides, notifications, and users", "system");
    renderAll();
    notify("Demo data restored to defaults");
  });

  function renderAll() {
    renderOverview();
    renderServicesTable();
    renderSchemesTable();
    renderNotificationsTable();
    renderGuidesTable();
    renderFeedbackTable();
    renderUsersTable();
  }

  renderAll();
})();
