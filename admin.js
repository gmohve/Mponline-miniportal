/* ==========================================================================
   MPOnline — Two-Tier Officer & Kiosk Admin Portal (G2G & Analytics)
   ========================================================================== */

(function () {
  "use strict";

  const ROLE_PINS = {
    "1111": {
      id: "KIOSK",
      actor: "Kiosk_Operator",
      titleEn: "Kiosk Operator (Tier 1 — Scrutiny)",
      titleHi: "कियोस्क ऑपरेटर (स्तर 1 — प्रारंभिक जांच)",
      scopeEn: "Authority: Scrutinize pending applications & forward to Tehsildar. Final approval is restricted to Tehsildar.",
      scopeHi: "अधिकार: लंबित आवेदनों की जांच कर तहसीलदार को अग्रेषित करें। अंतिम स्वीकृति केवल तहसीलदार के पास है।"
    },
    "2222": {
      id: "TEHSILDAR",
      actor: "Tehsildar_Officer",
      titleEn: "Tehsildar / Revenue Officer (Tier 2 — Issuing Authority)",
      titleHi: "तहसीलदार / राजस्व अधिकारी (स्तर 2 — जारीकर्ता प्राधिकारी)",
      scopeEn: "Authority: Full G2G power to Approve & Digitally Sign, Reject with remarks, and resolve 181 Grievances.",
      scopeHi: "अधिकार: डिजिटल हस्ताक्षर के साथ स्वीकृत/अस्वीकृत करने और 181 शिकायतों के निराकरण का पूर्ण अधिकार।"
    }
  };

  const adminState = {
    role: null,
    auditOpen: false
  };

  function api() {
    return window.MPPortal;
  }

  function renderRoleBanner() {
    const P = api();
    const banner = document.getElementById("activeRoleBanner");
    if (!adminState.role) return;
    const isHi = P.getLang() === "hi";
    const title = isHi ? adminState.role.titleHi : adminState.role.titleEn;
    const scope = isHi ? adminState.role.scopeHi : adminState.role.scopeEn;

    banner.innerHTML = `
      <div>
        <div style="font-size:1rem; font-weight:800;">${P.escapeHtml(title)}</div>
        <div style="font-size:0.82rem; opacity:0.9;">${P.escapeHtml(scope)}</div>
      </div>
      <span class="status-tag status-approved" style="font-size:0.8rem;">
        &#10003; ${P.escapeHtml(adminState.role.actor)}
      </span>
    `;
  }

  function renderAnalytics() {
    const P = api();
    const apps = P.getApplications();
    const total = apps.length;
    const approved = apps.filter(a => a.status === "Approved").length;
    const verification = apps.filter(a => a.status === "Under Tehsildar Verification").length;
    const pending = apps.filter(a => a.status === "Pending Kiosk Scrutiny").length;
    const rejected = apps.filter(a => a.status === "Rejected").length;

    const decided = approved + rejected;
    const approvalRate = decided > 0 ? Math.round((approved / decided) * 100) : 0;

    const nowMs = Date.now();
    const withinSla = apps.filter(a => {
      const subMs = new Date(a.submittedAt).getTime();
      const refMs = (a.status === "Approved" || a.status === "Rejected")
        ? new Date(a.updatedAt || a.submittedAt).getTime()
        : nowMs;
      const elapsedDays = Math.max(0, (refMs - subMs) / (1000 * 60 * 60 * 24));
      return elapsedDays <= (a.sla || 7);
    }).length;
    const slaCompliance = total > 0 ? Math.round((withinSla / total) * 100) : 100;

    const isHi = P.getLang() === "hi";

    document.getElementById("adminStatsStrip").innerHTML = `
      <div class="stat-card">
        <span class="stat-label">${isHi ? "कुल आवेदन" : "Total Applications"}</span>
        <span class="stat-value tabular">${total}</span>
        <span class="stat-sub">${isHi ? "लाइव डेटाबेस" : "All Districts Combined"}</span>
      </div>
      <div class="stat-card">
        <span class="stat-label">${isHi ? "स्वीकृति दर (%)" : "Approval Rate %"}</span>
        <span class="stat-value tabular" style="color:var(--green);">${approvalRate}%</span>
        <span class="stat-sub">${approved} ${isHi ? "स्वीकृत" : "Approved"} / ${decided} ${isHi ? "निर्णित" : "Decided"}</span>
      </div>
      <div class="stat-card">
        <span class="stat-label">${isHi ? "SLA अनुपालन (%)" : "SLA Compliance %"}</span>
        <span class="stat-value tabular" style="color:var(--blue);">${slaCompliance}%</span>
        <span class="stat-sub">${withinSla} ${isHi ? "समय-सीमा के भीतर" : "Within Target SLA"}</span>
      </div>
      <div class="stat-card">
        <span class="stat-label">${isHi ? "लंबित कार्य कतार" : "Active Queue"}</span>
        <span class="stat-value tabular" style="color:var(--saffron);">${pending + verification}</span>
        <span class="stat-sub">${pending} Kiosk &middot; ${verification} Tehsil</span>
      </div>
    `;

    // District Breakdown Chart
    const distCounts = P.DISTRICTS.map(dist => ({
      name: dist,
      count: apps.filter(a => a.district === dist).length
    }));
    const maxDist = Math.max(1, ...distCounts.map(d => d.count));

    document.getElementById("districtChartContainer").innerHTML = distCounts.map(d => {
      const pct = Math.round((d.count / maxDist) * 100);
      return `
        <div class="bar-row">
          <span style="font-weight:600;">${P.escapeHtml(d.name)}</span>
          <div class="bar-track" aria-hidden="true">
            <div class="bar-fill" style="width:${pct}%"></div>
          </div>
          <strong class="tabular" style="text-align:right;">${d.count}</strong>
        </div>
      `;
    }).join("");

    // Stage Distribution Chart
    const stages = [
      { label: P.formatStatusLabel("Pending Kiosk Scrutiny"), count: pending, cls: "" },
      { label: P.formatStatusLabel("Under Tehsildar Verification"), count: verification, cls: "amber" },
      { label: P.formatStatusLabel("Approved"), count: approved, cls: "green" },
      { label: P.formatStatusLabel("Rejected"), count: rejected, cls: "red" }
    ];

    document.getElementById("stageChartContainer").innerHTML = stages.map(s => {
      const pct = total > 0 ? Math.round((s.count / total) * 100) : 0;
      return `
        <div class="bar-row">
          <span style="font-weight:600; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;" title="${P.escapeHtml(s.label)}">${P.escapeHtml(s.label)}</span>
          <div class="bar-track" aria-hidden="true">
            <div class="bar-fill ${s.cls}" style="width:${pct}%"></div>
          </div>
          <strong class="tabular" style="text-align:right;">${s.count}</strong>
        </div>
      `;
    }).join("");
  }

  function renderAdminTable() {
    const P = api();
    const apps = P.getApplications();
    const q = (document.getElementById("adminSearch").value || "").trim().toLowerCase();
    const statusFilter = document.getElementById("adminStatusFilter").value;
    const distFilter = document.getElementById("adminDistrictFilter").value;
    const isHi = P.getLang() === "hi";
    const isTehsildar = adminState.role && adminState.role.id === "TEHSILDAR";

    const filtered = apps.filter(a => {
      const matchesQ = !q ||
        a.id.toLowerCase().includes(q) ||
        a.applicantName.toLowerCase().includes(q) ||
        a.serviceNameEn.toLowerCase().includes(q) ||
        a.serviceNameHi.toLowerCase().includes(q);
      const matchesStatus = statusFilter === "ALL" || a.status === statusFilter;
      const matchesDist = distFilter === "ALL" || a.district === distFilter;
      return matchesQ && matchesStatus && matchesDist;
    });

    const tbody = document.getElementById("adminTableBody");
    if (filtered.length === 0) {
      tbody.innerHTML = `<tr><td colspan="5" style="text-align:center; padding:24px; font-weight:600;" class="body-muted">${isHi ? "कोई मिलान आवेदन नहीं मिला।" : "No applications match the active filters."}</td></tr>`;
      return;
    }

    tbody.innerHTML = filtered.map(app => {
      const stMeta = P.STATUS_MAP[app.status] || P.STATUS_MAP["Pending Kiosk Scrutiny"];
      const svcTitle = isHi ? app.serviceNameHi : app.serviceNameEn;

      let controlsHtml = "";
      if (!isTehsildar) {
        // Tier 1: Kiosk Operator (Can ONLY scrutinize & forward Pending Kiosk Scrutiny)
        const canForward = app.status === "Pending Kiosk Scrutiny";
        controlsHtml = `
          <input type="text" class="mini-input admin-remarks-input" value="${P.escapeHtml(app.remarks || "")}" placeholder="${isHi ? "कियोस्क जांच टिप्पणी..." : "Kiosk scrutiny remarks..."}" ${canForward ? "" : "disabled"} />
          <div class="action-row">
            <button type="button" class="btn btn-navy kiosk-forward-btn" style="flex:1; font-size:0.82rem; padding:6px 10px;" data-id="${P.escapeHtml(app.id)}" ${canForward ? "" : "disabled"}>
              ${isHi ? "तहसीलदार को भेजें" : "Forward to Tehsildar"}
            </button>
          </div>
          <span class="muted-meta" style="font-size:0.75rem;">${canForward ? (isHi ? "जांच के बाद अग्रेषित करें" : "Verify docs & forward") : (isHi ? "केवल तहसीलदार अंतिम निर्णय ले सकते हैं" : "Final action requires Tehsildar (2222)")}</span>
        `;
      } else {
        // Tier 2: Tehsildar / Revenue Officer (Full Approve, Reject, or Forward)
        const canForward = app.status === "Pending Kiosk Scrutiny";
        controlsHtml = `
          <input type="text" class="mini-input admin-remarks-input" value="${P.escapeHtml(app.remarks || "")}" placeholder="${isHi ? "अधिकारी टिप्पणी (अस्वीकृति हेतु अनिवार्य)..." : "Officer remarks (required for Reject)..."}" />
          <div class="action-row" style="flex-wrap:wrap;">
            ${canForward ? `<button type="button" class="btn btn-outline kiosk-forward-btn" style="font-size:0.8rem; padding:6px 10px;" data-id="${P.escapeHtml(app.id)}">${isHi ? "सत्यापन में लें" : "Move to Verify"}</button>` : ""}
            <button type="button" class="btn btn-primary tehsildar-approve-btn" style="flex:1; font-size:0.82rem; padding:6px 10px;" data-id="${P.escapeHtml(app.id)}">
              ${isHi ? "स्वीकृत व हस्ताक्षर" : "Approve & Sign"}
            </button>
            <button type="button" class="btn btn-danger tehsildar-reject-btn" style="font-size:0.82rem; padding:6px 10px;" data-id="${P.escapeHtml(app.id)}">
              ${isHi ? "अस्वीकृत" : "Reject"}
            </button>
          </div>
        `;
      }

      return `
        <tr data-row-id="${P.escapeHtml(app.id)}">
          <td>
            <div class="mono" style="font-weight:800; color:var(--navy);">${P.escapeHtml(app.id)}</div>
            <div class="tabular muted-meta" style="font-size:0.78rem;">${P.escapeHtml(P.formatDateTime(app.submittedAt))}</div>
          </td>
          <td>
            <div style="font-weight:700;">${P.escapeHtml(app.applicantName)}</div>
            <div class="mono muted-meta" style="font-size:0.78rem;">${P.escapeHtml(app.mobile)} &middot; ${P.escapeHtml(app.aadhaarMask)}</div>
          </td>
          <td>
            <div style="font-weight:600; color:var(--navy);">${P.escapeHtml(svcTitle)}</div>
            <div class="muted-meta" style="font-size:0.8rem;">${P.escapeHtml(app.district)}</div>
          </td>
          <td>
            <span class="status-tag ${stMeta.cls}">${P.escapeHtml(P.formatStatusLabel(app.status))}</span>
          </td>
          <td>
            <div class="action-cell">
              ${controlsHtml}
              <button type="button" class="btn btn-outline admin-track-jump" style="font-size:0.78rem; padding:6px 10px;" data-id="${P.escapeHtml(app.id)}">
                ${isHi ? "ट्रैकर में देखें" : "View in Tracker"} &rarr;
              </button>
            </div>
          </td>
        </tr>
      `;
    }).join("");

    // Bind Kiosk Forward handlers
    tbody.querySelectorAll(".kiosk-forward-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-id");
        const row = btn.closest("tr");
        const remarks = row.querySelector(".admin-remarks-input").value.trim();
        updateApplicationWorkflow(id, "Under Tehsildar Verification", remarks || "Kiosk scrutiny cleared. Forwarded to Tehsildar.", false);
      });
    });

    // Bind Tehsildar Approve handlers
    tbody.querySelectorAll(".tehsildar-approve-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        if (!isTehsildar) return;
        const id = btn.getAttribute("data-id");
        const row = btn.closest("tr");
        const remarks = row.querySelector(".admin-remarks-input").value.trim();
        updateApplicationWorkflow(id, "Approved", remarks || "Verified and digitally signed by Tehsildar.", true);
      });
    });

    // Bind Tehsildar Reject handlers (require remarks)
    tbody.querySelectorAll(".tehsildar-reject-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        if (!isTehsildar) return;
        const id = btn.getAttribute("data-id");
        const row = btn.closest("tr");
        const remarksInput = row.querySelector(".admin-remarks-input");
        const remarks = remarksInput.value.trim();
        if (remarks.length < 5) {
          remarksInput.classList.add("input-invalid");
          remarksInput.focus();
          P.showToast(isHi ? "अस्वीकृति के लिए कृपया कारण लिखें (न्यूनतम 5 अक्षर)।" : "Please enter rejection remarks (min 5 chars) before rejecting.");
          return;
        }
        remarksInput.classList.remove("input-invalid");
        updateApplicationWorkflow(id, "Rejected", remarks, false);
      });
    });

    // Jump to Tracker
    tbody.querySelectorAll(".admin-track-jump").forEach(btn => {
      btn.addEventListener("click", () => {
        P.jumpToTracker(btn.getAttribute("data-id"));
      });
    });
  }

  function updateApplicationWorkflow(appId, nextStatus, remarks, signCertificate) {
    const P = api();
    const apps = P.getApplications();
    const target = apps.find(a => a.id === appId);
    if (!target) return;

    target.status = nextStatus;
    target.remarks = remarks;
    target.updatedAt = new Date().toISOString();
    if (signCertificate) {
      target.verifyHash = P.computeVerifyHash(target);
    } else if (nextStatus !== "Approved") {
      target.verifyHash = "";
    }

    P.saveApplications(apps);

    const actor = adminState.role ? adminState.role.actor : "Officer";
    const verb = nextStatus === "Under Tehsildar Verification"
      ? `forwarded ${appId} to Tehsildar`
      : nextStatus === "Approved"
        ? `Approved & Digitally Signed ${appId}`
        : `Rejected ${appId}`;
    P.appendAuditLog(actor, verb);

    renderAnalytics();
    renderAdminTable();
    renderAuditLogTable();
    P.refreshCitizenViews();
    P.showToast(`${appId} -> ${P.formatStatusLabel(nextStatus)}`);
  }

  /* ========================================================================
     Officer Grievance 181 Resolution Queue
     ======================================================================== */
  function renderAdminGrievanceQueue() {
    const P = api();
    const list = P.getGrievances();
    const isHi = P.getLang() === "hi";
    const isTehsildar = adminState.role && adminState.role.id === "TEHSILDAR";

    document.getElementById("adminGrvRoleNote").textContent = isTehsildar
      ? (isHi ? "तहसीलदार निराकरण सक्रिय" : "Tehsildar Resolution Enabled")
      : (isHi ? "कियोस्क केवल दृश्य (निराकरण: तहसीलदार)" : "View-Only for Kiosk (Tehsildar resolves)");

    const area = document.getElementById("adminGrievanceBody");
    if (list.length === 0) {
      area.innerHTML = `<p class="body-muted">${P.escapeHtml(P.t("grvEmptyMsg"))}</p>`;
      return;
    }

    area.innerHTML = `<div class="stack-list">` + list.map(g => {
      const isResolved = g.status === "Resolved";
      return `
        <div class="grievance-item">
          <div class="card-head-row">
            <strong class="mono" style="color:var(--navy);">${P.escapeHtml(g.ticketId)} &middot; ${P.escapeHtml(g.appId)}</strong>
            <span class="status-tag ${isResolved ? "status-approved" : "status-verification"}">${P.escapeHtml(isResolved ? P.t("grvResolved") : P.t("grvOpen"))}</span>
          </div>
          <div style="font-size:0.9rem; font-weight:700;">${P.escapeHtml(g.category)} &mdash; ${P.escapeHtml(g.citizenName)} (<span class="mono">${P.escapeHtml(g.mobile)}</span>)</div>
          <p class="body-muted" style="margin:0; font-size:0.85rem;">${P.escapeHtml(g.description)}</p>
          <div class="action-row" style="flex-wrap:wrap; margin-top:4px;">
            <input type="text" class="mini-input grv-res-input" style="flex:1 1 240px;" value="${P.escapeHtml(g.resolutionRemarks || "")}" placeholder="${isHi ? "निराकरण टिप्पणी लिखें..." : "Enter resolution remarks..."}" ${isTehsildar && !isResolved ? "" : "disabled"} />
            ${isTehsildar && !isResolved ? `<button type="button" class="btn btn-navy grv-resolve-btn" data-ticket="${P.escapeHtml(g.ticketId)}">${isHi ? "निराकृत करें" : "Mark Resolved"}</button>` : ""}
          </div>
        </div>
      `;
    }).join("") + `</div>`;

    area.querySelectorAll(".grv-resolve-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        if (!isTehsildar) return;
        const ticketId = btn.getAttribute("data-ticket");
        const box = btn.closest(".grievance-item");
        const note = box.querySelector(".grv-res-input").value.trim() || "Grievance reviewed and resolved by Tehsildar.";
        const all = P.getGrievances();
        const item = all.find(x => x.ticketId === ticketId);
        if (item) {
          item.status = "Resolved";
          item.resolutionRemarks = note;
          item.updatedAt = new Date().toISOString();
          P.saveGrievances(all);
          P.appendAuditLog("Tehsildar_Officer", `Resolved 181 Grievance ${ticketId} (Ref: ${item.appId})`);
          renderAdminGrievanceQueue();
          renderAuditLogTable();
          P.refreshCitizenViews();
          P.showToast(`${ticketId}: Resolved`);
        }
      });
    });
  }

  /* ========================================================================
     Collapsible Live System Audit Log
     ======================================================================== */
  function renderAuditLogTable() {
    const P = api();
    const logs = P.getAuditLogs();
    const tbody = document.getElementById("auditLogTableBody");
    tbody.innerHTML = logs.map(entry => `
      <tr>
        <td class="mono" style="white-space:nowrap; font-weight:700;">[${P.escapeHtml(entry.time)}]</td>
        <td class="mono" style="color:var(--blue); font-weight:700;">${P.escapeHtml(entry.actor)}</td>
        <td>${P.escapeHtml(entry.action)}</td>
      </tr>
    `).join("");
  }

  function renderFullAdminDashboard() {
    if (!adminState.role) return;
    renderRoleBanner();
    renderAnalytics();
    renderAdminTable();
    renderAdminGrievanceQueue();
    renderAuditLogTable();
  }

  function authenticatePin(pinValue) {
    const P = api();
    const role = ROLE_PINS[(pinValue || "").trim()];
    const pinInput = document.getElementById("pinInput");
    const pinErr = document.getElementById("pinError");

    if (!role) {
      pinErr.textContent = P.t("pinErrorMsg");
      pinInput.classList.add("input-invalid");
      return;
    }

    adminState.role = role;
    pinErr.textContent = "";
    pinInput.classList.remove("input-invalid");
    pinInput.value = "";
    document.getElementById("adminPinGate").style.display = "none";
    document.getElementById("adminDashboard").style.display = "block";

    P.appendAuditLog(role.actor, `Authenticated into Officer Portal (${role.id})`);
    renderFullAdminDashboard();
  }

  function initAdminModule() {
    const P = api();
    if (!P) return;

    document.querySelectorAll(".role-quick-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const pin = btn.getAttribute("data-pin");
        document.getElementById("pinInput").value = pin;
        authenticatePin(pin);
      });
    });

    document.getElementById("pinForm").addEventListener("submit", e => {
      e.preventDefault();
      authenticatePin(document.getElementById("pinInput").value);
    });

    document.getElementById("lockAdminBtn").addEventListener("click", () => {
      if (adminState.role) {
        P.appendAuditLog(adminState.role.actor, "Logged out / locked Officer Portal");
      }
      adminState.role = null;
      document.getElementById("adminDashboard").style.display = "none";
      document.getElementById("adminPinGate").style.display = "block";
      document.getElementById("resetConfirmBar").style.display = "none";
    });

    document.getElementById("adminSearch").addEventListener("input", renderAdminTable);
    document.getElementById("adminStatusFilter").addEventListener("change", renderAdminTable);
    document.getElementById("adminDistrictFilter").addEventListener("change", renderAdminTable);

    document.getElementById("resetDemoBtn").addEventListener("click", () => {
      document.getElementById("resetConfirmBar").style.display = "flex";
    });
    document.getElementById("cancelResetBtn").addEventListener("click", () => {
      document.getElementById("resetConfirmBar").style.display = "none";
    });
    document.getElementById("confirmResetBtn").addEventListener("click", () => {
      P.resetAllDemoData();
      document.getElementById("resetConfirmBar").style.display = "none";
      renderFullAdminDashboard();
      P.showToast("Demo data restored to initial 4-stage dataset.");
    });

    const toggleAuditBtn = document.getElementById("toggleAuditBtn");
    toggleAuditBtn.addEventListener("click", () => {
      adminState.auditOpen = !adminState.auditOpen;
      document.getElementById("auditLogCollapse").style.display = adminState.auditOpen ? "block" : "none";
      toggleAuditBtn.setAttribute("aria-expanded", adminState.auditOpen ? "true" : "false");
      toggleAuditBtn.textContent = adminState.auditOpen ? P.t("hideAuditBtn") : P.t("showAuditBtn");
      if (adminState.auditOpen) renderAuditLogTable();
    });

    document.addEventListener("mpportal:dataChanged", () => {
      if (adminState.role) renderFullAdminDashboard();
    });
    document.addEventListener("mpportal:languageChanged", () => {
      if (adminState.role) {
        renderFullAdminDashboard();
        toggleAuditBtn.textContent = adminState.auditOpen ? P.t("hideAuditBtn") : P.t("showAuditBtn");
      }
    });
    document.addEventListener("mpportal:adminTabOpened", () => {
      if (adminState.role) renderFullAdminDashboard();
    });
  }

  document.addEventListener("DOMContentLoaded", initAdminModule);
})();
