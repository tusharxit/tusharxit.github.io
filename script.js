/**
 * Tushar Popli — Interactive Portfolio Logic
 * Pure vanilla JS, zero dependencies, reads all content from window.PORTFOLIO_DATA
 */
(function () {
  "use strict";

  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  const esc = (str) =>
    String(str ?? "").replace(/[&<>"']/g, (c) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[c]));

  /* ------------------------------------------------------------------------
   * 1. Toast Notification
   * ------------------------------------------------------------------------ */
  let toastTimer = null;
  function showToast(message) {
    const el = $("#toast");
    if (!el) return;
    el.textContent = message;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.hidden = true;
    }, 2600);
  }

  async function copyText(text, successMsg) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      showToast(successMsg);
    } catch {
      showToast("Copy failed — please copy manually.");
    }
  }

  /* ------------------------------------------------------------------------
   * 2. Theme Toggle (persisted)
   * ------------------------------------------------------------------------ */
  function initTheme() {
    const saved = localStorage.getItem("tp-theme");
    const theme = saved === "light" || saved === "dark" ? saved : "dark";
    document.documentElement.setAttribute("data-theme", theme);
    const metaTheme = $('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute("content", theme === "light" ? "#eef2f6" : "#06080d");

    $("#themeToggle")?.addEventListener("click", () => {
      const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem("tp-theme", next);
      if (metaTheme) metaTheme.setAttribute("content", next === "light" ? "#eef2f6" : "#06080d");
    });
  }

  /* ------------------------------------------------------------------------
   * 3. Hydrate Profile & Sections from data.js
   * ------------------------------------------------------------------------ */
  function getPillarIcon(type) {
    const icons = {
      code: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>',
      shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><polyline points="9 12 11 14 15 10"></polyline></svg>',
      layers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>',
      spark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2l2.4 7.2L22 12l-7.6 2.8L12 22l-2.4-7.2L2 12l7.6-2.8L12 2z"></path></svg>'
    };
    return icons[type] || icons.code;
  }

  function hydrateProfile() {
    const p = DATA.profile;
    document.title = `${p.name} — Backend Developer Portfolio`;
    $("#brandMark").textContent = p.initials;
    $("#brandName").textContent = p.name;
    $("#heroExperienceBadge").textContent = p.experienceBadge;
    $("#heroAvailability").textContent = p.availability;
    $("#heroGreeting").textContent = p.greeting;
    $("#heroName").textContent = p.name;
    $("#heroSummary").textContent = p.summaryShort;
    $("#cardName").textContent = p.name;
    $("#cardLocation").textContent = p.location;
    if ($("#cardGithub") && p.github) $("#cardGithub").href = p.github;
    $("#cardLinkedin").href = p.linkedin;
    $("#contactEmailLink").href = `mailto:${p.email}`;
    $("#contactEmailLink").textContent = p.email;
    $("#contactPhoneLink").href = `tel:${p.phoneRaw}`;
    $("#contactPhoneLink").textContent = p.phoneDisplay;
    if ($("#contactGithubLink") && p.github) {
      $("#contactGithubLink").href = p.github;
      $("#contactGithubLink").textContent = p.githubLabel;
      $("#contactGithubOpen").href = p.github;
    }
    $("#contactLinkedinLink").href = p.linkedin;
    $("#contactLinkedinLink").textContent = p.linkedinLabel;
    $("#contactLinkedinOpen").href = p.linkedin;
    $("#contactLocation").textContent = p.location;
    $("#footerName").textContent = p.name;
    $("#footerYear").textContent = new Date().getFullYear();

    const avatarEl = $("#cardAvatar");
    const heroAvatarEl = $("#heroAvatarVisual");
    if (p.photo) {
      const imgHtml = `<img src="${esc(p.photo)}" alt="${esc(p.name)}">`;
      avatarEl.innerHTML = imgHtml;
      if (heroAvatarEl) heroAvatarEl.innerHTML = imgHtml;
    } else {
      const initHtml = `<span>${esc(p.initials)}</span>`;
      avatarEl.innerHTML = initHtml;
      if (heroAvatarEl) heroAvatarEl.innerHTML = initHtml;
    }

    $("#heroStats").innerHTML = p.highlights
      .map(
        (h) => `
        <div class="stat-item">
          <strong>${esc(h.value)}</strong>
          <span>${esc(h.label)}</span>
          <small>${esc(h.detail)}</small>
        </div>`
      )
      .join("");

    $("#aboutCopy").innerHTML = p.summaryAbout.map((para) => `<p>${esc(para)}</p>`).join("");

    $("#pillarsGrid").innerHTML = DATA.pillars
      .map(
        (pil) => `
        <article class="pillar-card">
          <div class="pillar-icon" aria-hidden="true">${getPillarIcon(pil.icon)}</div>
          <h3>${esc(pil.title)}</h3>
          <p>${esc(pil.description)}</p>
        </article>`
      )
      .join("");
  }

  /* ------------------------------------------------------------------------
   * 4. Typewriter Role Effect
   * ------------------------------------------------------------------------ */
  function initRoleTypewriter() {
    const el = $("#roleTypewriter");
    const roles = DATA.profile.headlineRoles;
    if (!el || !roles?.length) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      el.textContent = roles[0];
      return;
    }
    let idx = 0;
    let charIdx = roles[0].length;
    let deleting = true;

    function tick() {
      const current = roles[idx];
      if (!deleting) {
        charIdx++;
        el.textContent = current.slice(0, charIdx);
        if (charIdx === current.length) {
          deleting = true;
          return setTimeout(tick, 1800);
        }
        return setTimeout(tick, 62);
      } else {
        charIdx--;
        el.textContent = current.slice(0, charIdx);
        if (charIdx === 0) {
          deleting = false;
          idx = (idx + 1) % roles.length;
          return setTimeout(tick, 280);
        }
        return setTimeout(tick, 34);
      }
    }
    setTimeout(tick, 1800);
  }

  /* ------------------------------------------------------------------------
   * 5. 3D Tilt Effect on Digital Profile Card
   * ------------------------------------------------------------------------ */
  function initTiltCard() {
    const card = $("#idCard");
    if (!card || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      const rotY = (x - 0.5) * 14;
      const rotX = (0.5 - y) * 14;
      card.style.transform = `rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
      card.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
      card.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "rotateX(0deg) rotateY(0deg)";
    });
  }

  /* ------------------------------------------------------------------------
   * 6. Experience & Education Timeline
   * ------------------------------------------------------------------------ */
  function renderTimeline() {
    $("#timelineWork").innerHTML = DATA.experience
      .map(
        (exp) => `
        <article class="timeline-card">
          <div class="timeline-top">
            <div>
              <h3 class="timeline-role">${esc(exp.role)}</h3>
              <p class="timeline-org">${exp.url ? `<a href="${esc(exp.url)}" target="_blank" rel="noopener noreferrer" style="text-decoration:underline;text-underline-offset:3px;">${esc(exp.company)} ↗</a>` : esc(exp.company)}</p>
            </div>
            <div class="timeline-meta">
              <span>${esc(exp.period)}</span>
              <span>${esc(exp.location)} · ${esc(exp.type)}</span>
            </div>
          </div>
          <p class="timeline-summary">${esc(exp.summary)}</p>
          <ul class="timeline-list">
            ${exp.points.map((pt) => `<li>${esc(pt)}</li>`).join("")}
          </ul>
          ${
            exp.brands
              ? `<div class="brands-strip">
                  <span class="brands-label">Event Brands:</span>
                  ${exp.brands.map((b) => `<span class="brand-chip">${esc(b)}</span>`).join("")}
                </div>`
              : ""
          }
          <div class="tag-row">
            ${exp.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}
          </div>
        </article>`
      )
      .join("");

    if ($("#timelineDevops") && DATA.infrastructure?.length) {
      $("#timelineDevops").innerHTML = `
        <article class="timeline-card">
          <div class="timeline-top">
            <div>
              <h3 class="timeline-role">Infrastructure &amp; DevOps Experience</h3>
              <p class="timeline-org">Cloud, Hosting Automation &amp; Media Rendering</p>
            </div>
            <div class="timeline-meta">
              <span>Production</span>
              <span>AWS · GCP · cPanel API</span>
            </div>
          </div>
          <ul class="timeline-list">
            ${DATA.infrastructure.map((item) => `<li>${esc(item)}</li>`).join("")}
          </ul>
          <div class="tag-row">
            <span class="tag">AWS EC2</span>
            <span class="tag">AWS Lambda</span>
            <span class="tag">cPanel API</span>
            <span class="tag">Docker</span>
            <span class="tag">Nginx / Apache</span>
            <span class="tag">Remotion</span>
          </div>
        </article>`;
    }

    $("#timelineEducation").innerHTML = DATA.education
      .map(
        (edu) => `
        <article class="timeline-card">
          <div class="timeline-top">
            <div>
              <h3 class="timeline-role">${esc(edu.degree)}</h3>
              <p class="timeline-org">${esc(edu.institution)}</p>
            </div>
            <div class="timeline-meta">
              <span>${esc(edu.period)}</span>
              <span>${esc(edu.score)}</span>
            </div>
          </div>
          <ul class="timeline-list">
            ${edu.highlights.map((h) => `<li>${esc(h)}</li>`).join("")}
          </ul>
        </article>`
      )
      .join("");

    $$("[data-journey-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.getAttribute("data-journey-tab");
        $$("[data-journey-tab]").forEach((b) => {
          const active = b === btn;
          b.classList.toggle("active", active);
          b.setAttribute("aria-selected", String(active));
        });
        $("#timelineWork").hidden = target !== "work";
        if ($("#timelineDevops")) $("#timelineDevops").hidden = target !== "devops";
        $("#timelineEducation").hidden = target !== "education";
      });
    });
  }

  /* ------------------------------------------------------------------------
   * 7. Filterable Projects + Rich Case-Study Modal
   * ------------------------------------------------------------------------ */
  let currentProjectFilter = "All";
  let activeSkillHighlight = null;

  function renderProjectFilters() {
    const cats = ["All", ...new Set(DATA.projects.flatMap((p) => p.categories))];
    $("#projectFilters").innerHTML = cats
      .map(
        (cat) => `
        <button type="button" class="filter-btn ${cat === currentProjectFilter ? "active" : ""}" role="tab" aria-selected="${cat === currentProjectFilter}" data-project-filter="${esc(cat)}">
          ${esc(cat)}
        </button>`
      )
      .join("");

    $$("[data-project-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentProjectFilter = btn.getAttribute("data-project-filter");
        activeSkillHighlight = null;
        updateSkillHighlightUI();
        renderProjectFilters();
        renderProjects();
      });
    });
  }

  function buildProjectMockupHTML(proj) {
    if (proj.previewType === "viblo-pipeline") {
      return `
        <div class="mockup-window">
          <div class="mockup-bar"><span></span><span></span><span></span><small>viblo.ai / top-project</small></div>
          <div class="mockup-body mockup-mvc">
            <div class="mockup-stat-row">
              <div class="mockup-tile"><small>Creators</small><strong>100,000+</strong></div>
              <div class="mockup-tile"><small>Impact</small><strong>UGC &amp; Faceless</strong></div>
            </div>
            <div class="mockup-flow-line">
              <span>Prompt</span><i>→</i><span>Node.js</span><i>→</i><span>MySQL</span><i>→</i><span>Video</span>
            </div>
            <div class="mock-chip-strip"><span>Node.js</span><span>MySQL</span><span>Top Booming App</span></div>
          </div>
        </div>`;
    }
    if (proj.previewType === "agents-flow") {
      return `
        <div class="mockup-window">
          <div class="mockup-bar"><span></span><span></span><span></span><small>buzzagents-ai / rest-api</small></div>
          <div class="mockup-body mockup-mvc">
            <div class="mockup-stat-row">
              <div class="mockup-tile"><small>Backend</small><strong>CodeIgniter</strong></div>
              <div class="mockup-tile"><small>Publishing</small><strong>IG · YouTube</strong></div>
            </div>
            <div class="mockup-flow-line">
              <span>Agent</span><i>→</i><span>REST API</span><i>→</i><span>Schedule</span><i>→</i><span>Publish</span>
            </div>
            <div class="mock-chip-strip"><span>PHP</span><span>MySQL</span><span>Social APIs</span></div>
          </div>
        </div>`;
    }
    if (proj.previewType === "webhook-flow") {
      return `
        <div class="mockup-window">
          <div class="mockup-bar"><span></span><span></span><span></span><small>gramgenie / webhooks</small></div>
          <div class="mockup-body mockup-chat">
            <div class="mock-bubble user">IG Webhook: comment "GUIDE"</div>
            <div class="mock-bubble bot">Node.js trigger matched → Auto-reply sent</div>
            <div class="mock-json-pill">{ "db": "postgresql", "event": "dm_sent" }</div>
          </div>
        </div>`;
    }
    return `
      <div class="mockup-window">
        <div class="mockup-bar"><span></span><span></span><span></span><small>infra / aws-cpanel-api</small></div>
        <div class="mockup-body mockup-table">
          <div class="mock-row mock-head"><span>Service</span><span>Role</span><span>Status</span></div>
          <div class="mock-row"><code>EC2</code><span>Production App</span><em class="mock-pass">Live</em></div>
          <div class="mock-row"><code>Lambda</code><span>Background Jobs</span><em class="mock-pass">Live</em></div>
          <div class="mock-row"><code>cPanel API</code><span>Auto-Deploy</span><em class="mock-pass">Live</em></div>
          <div class="mock-row"><code>Remotion</code><span>Video Render</span><em class="mock-pass">Live</em></div>
        </div>
      </div>`;
  }

  function renderProjects() {
    const filtered =
      currentProjectFilter === "All"
        ? DATA.projects
        : DATA.projects.filter((p) => p.categories.includes(currentProjectFilter));

    $("#projectsGrid").innerHTML = filtered
      .map((proj, index) => {
        const isHighlighted = activeSkillHighlight && activeSkillHighlight.projectIds.includes(proj.id);
        const isDimmed = activeSkillHighlight && !isHighlighted;
        const isReversed = index % 2 === 1;
        return `
        <article class="project-showcase ${isReversed ? "is-reversed" : ""} ${isHighlighted ? "is-highlighted" : ""} ${isDimmed ? "is-dimmed" : ""}" data-accent="${esc(proj.accent)}">
          <div class="project-showcase-copy">
            <div class="project-showcase-meta">
              <span class="project-badge">Featured Project · ${esc(proj.category)}</span>
              <span class="project-org">${esc(proj.organization)}</span>
            </div>
            <h3>${esc(proj.title)}</h3>
            <div class="project-glass-card">
              <p>${esc(proj.summary)}</p>
            </div>
            <div class="tag-row">
              ${proj.tech.slice(0, 5).map((t) => `<span class="tag">${esc(t)}</span>`).join("")}
            </div>
            <div class="project-showcase-actions">
              <button type="button" class="project-open-btn" data-project-id="${esc(proj.id)}">
                <span>View Case Study</span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </button>
              <span class="project-role-label">${esc(proj.role)}</span>
            </div>
          </div>
          <button type="button" class="project-visual-frame" data-project-id="${esc(proj.id)}" aria-label="Open ${esc(proj.title)} case study">
            <div class="project-visual-glow" aria-hidden="true"></div>
            ${buildProjectMockupHTML(proj)}
          </button>
        </article>`;
      })
      .join("");

    $$("[data-project-id]").forEach((el) => {
      el.addEventListener("click", () => openProjectModal(el.getAttribute("data-project-id")));
    });
  }

  function buildProjectPreviewHTML(proj) {
    if (proj.previewType === "viblo-pipeline") {
      return `
        <div class="preview-box">
          <div class="flow-grid">
            <div class="flow-step"><span class="step-num">01</span><strong>Creator Input</strong><span>UGC / Faceless prompt</span></div>
            <div class="flow-step"><span class="step-num">02</span><strong>Node.js Backend</strong><span>Core feature logic</span></div>
            <div class="flow-step"><span class="step-num">03</span><strong>MySQL Database</strong><span>Data &amp; video state</span></div>
            <div class="flow-step"><span class="step-num">04</span><strong>100K+ Scale</strong><span>Top-performing app</span></div>
          </div>
          ${proj.url ? `<div style="margin-top:0.9rem;"><a href="${esc(proj.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Visit viblo.ai ↗</a></div>` : ""}
          <p class="preview-caption">${esc(proj.previewCaption)}</p>
        </div>`;
    }
    if (proj.previewType === "agents-flow") {
      return `
        <div class="preview-box">
          <div class="flow-grid">
            <div class="flow-step"><span class="step-num">01</span><strong>User Data</strong><span>Custom AI training</span></div>
            <div class="flow-step"><span class="step-num">02</span><strong>REST APIs</strong><span>PHP (CodeIgniter)</span></div>
            <div class="flow-step"><span class="step-num">03</span><strong>Campaign Engine</strong><span>MySQL scheduling</span></div>
            <div class="flow-step"><span class="step-num">04</span><strong>Multi-Platform</strong><span>Instagram &amp; YouTube</span></div>
          </div>
          <p class="preview-caption">${esc(proj.previewCaption)}</p>
        </div>`;
    }
    if (proj.previewType === "webhook-flow") {
      return `
        <div class="preview-box">
          <div class="flow-grid">
            <div class="flow-step"><span class="step-num">01</span><strong>IG Event</strong><span>Real-time webhook</span></div>
            <div class="flow-step"><span class="step-num">02</span><strong>Node.js Engine</strong><span>Keyword matching</span></div>
            <div class="flow-step"><span class="step-num">03</span><strong>PostgreSQL</strong><span>Workflows &amp; state</span></div>
            <div class="flow-step"><span class="step-num">04</span><strong>Auto-Engage</strong><span>Replies &amp; scheduling</span></div>
          </div>
          <p class="preview-caption">${esc(proj.previewCaption)}</p>
        </div>`;
    }
    if (proj.previewType === "infra-stack") {
      return `
        <div class="preview-box">
          <div class="flow-grid">
            <div class="flow-step"><span class="step-num">01</span><strong>AWS EC2</strong><span>Production hosting</span></div>
            <div class="flow-step"><span class="step-num">02</span><strong>AWS Lambda</strong><span>Serverless jobs</span></div>
            <div class="flow-step"><span class="step-num">03</span><strong>cPanel API</strong><span>Auto-deploy &amp; DNS</span></div>
            <div class="flow-step"><span class="step-num">04</span><strong>Remotion</strong><span>Video rendering</span></div>
          </div>
          <p class="preview-caption">${esc(proj.previewCaption)}</p>
        </div>`;
    }
    return "";
  }

  function openProjectModal(id) {
    const proj = DATA.projects.find((p) => p.id === id);
    if (!proj) return;
    $("#projectModalOrg").textContent = `${proj.organization} · ${proj.category}`;
    $("#projectModalTitle").textContent = proj.title;
    $("#projectModalBody").innerHTML = `
      <p>${esc(proj.summary)}</p>
      <h3 class="modal-section-title">Key Contributions</h3>
      <ul class="modal-list">${proj.highlights.map((h) => `<li>${esc(h)}</li>`).join("")}</ul>
      <h3 class="modal-section-title">Technology Stack</h3>
      <div class="tag-row">${proj.tech.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>
      <h3 class="modal-section-title">Interactive Walkthrough</h3>
      ${buildProjectPreviewHTML(proj)}
    `;

    const modal = $("#projectModal");
    modal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeModal(modal) {
    if (!modal) return;
    modal.hidden = true;
    if ($("#projectModal").hidden && $("#resumeModal").hidden) {
      document.body.style.overflow = "";
    }
  }

  /* ------------------------------------------------------------------------
   * 8. Interactive Skills Explorer (click skill -> highlights projects)
   * ------------------------------------------------------------------------ */
  let currentSkillGroup = "all";

  function renderSkillTabs() {
    const tabs = [{ id: "all", label: "All Skills" }, ...DATA.skillGroups.map((g) => ({ id: g.id, label: g.label }))];
    $("#skillTabs").innerHTML = tabs
      .map(
        (t) => `
        <button type="button" class="filter-btn ${t.id === currentSkillGroup ? "active" : ""}" role="tab" aria-selected="${t.id === currentSkillGroup}" data-skill-tab="${esc(t.id)}">
          ${esc(t.label)}
        </button>`
      )
      .join("");

    $$("[data-skill-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentSkillGroup = btn.getAttribute("data-skill-tab");
        renderSkillTabs();
        renderSkills(true);
      });
    });
  }

  function updateSkillHighlightUI() {
    const hint = $("#activeSkillHint");
    if (!activeSkillHighlight) {
      hint.hidden = true;
      hint.innerHTML = "";
      return;
    }
    const count = activeSkillHighlight.projectIds.length;
    hint.hidden = false;
    hint.innerHTML = `
      <span>${esc(activeSkillHighlight.name)}: ${count ? `${count} linked project${count > 1 ? "s" : ""}` : "applied across events & roles"}</span>
      <button type="button" class="link-btn" id="clearSkillHighlight" style="color:inherit;font-weight:700;">Clear</button>
    `;
    $("#clearSkillHighlight")?.addEventListener("click", () => {
      activeSkillHighlight = null;
      updateSkillHighlightUI();
      renderSkillsConstellation();
      renderSkills(false);
      renderProjects();
    });
  }

  function selectSkillByName(name) {
    const allSkills = DATA.skillGroups.flatMap((g) => g.skills);
    const found = allSkills.find((s) => s.name === name);
    if (!found) return;
    if (activeSkillHighlight && activeSkillHighlight.name === name) {
      activeSkillHighlight = null;
    } else {
      activeSkillHighlight = found;
      currentProjectFilter = "All";
      renderProjectFilters();
      if (found.projectIds.length) {
        showToast(`Highlighted ${found.projectIds.length} project(s) using ${found.name}`);
        $("#projects")?.scrollIntoView({ behavior: "smooth", block: "start" });
      } else {
        showToast(`${found.name} is a core strength across roles & events`);
      }
    }
    updateSkillHighlightUI();
    renderSkillsConstellation();
    renderSkills(false);
    renderProjects();
  }

  function renderSkillsConstellation() {
    const host = $("#skillsConstellation");
    if (!host) return;
    const orbs = [
      { code: "NODE", label: "Node.js", target: "Node.js" },
      { code: "PHP", label: "PHP", target: "PHP" },
      { code: "EXP", label: "Express.js", target: "Express.js" },
      { code: "CI", label: "CodeIgniter", target: "CodeIgniter" },
      { code: "LAR", label: "Laravel", target: "Laravel" },
      { code: "SQL", label: "MySQL", target: "MySQL" },
      { code: "PG", label: "PostgreSQL", target: "PostgreSQL" },
      { code: "MDB", label: "MongoDB", target: "MongoDB" },
      { code: "RDS", label: "Redis", target: "Redis" },
      { code: "AWS", label: "AWS (EC2, Lambda)", target: "AWS (EC2, Lambda)" },
      { code: "DKR", label: "Docker", target: "Docker" },
      { code: "API", label: "REST APIs", target: "REST APIs" }
    ];

    const topRow = orbs.slice(0, 7);
    const bottomRow = orbs.slice(7);

    const renderOrb = (o) => {
      const active = activeSkillHighlight && activeSkillHighlight.name === o.target;
      return `
        <button type="button" class="constellation-orb ${active ? "active" : ""}" data-orb-skill="${esc(o.target)}" title="Highlight projects using ${esc(o.label)}">
          <span>${esc(o.code)}</span>
        </button>`;
    };

    host.innerHTML = `
      <div class="constellation-rows">
        <div class="constellation-row">${topRow.map(renderOrb).join("")}</div>
        <div class="constellation-row constellation-row-sub">${bottomRow.map(renderOrb).join("")}</div>
      </div>
      <div class="constellation-stage" aria-hidden="true">
        <svg class="constellation-lines" viewBox="0 0 600 110" preserveAspectRatio="none">
          <path d="M90 0 C120 55, 250 65, 300 110" />
          <path d="M160 0 C185 52, 265 65, 300 110" />
          <path d="M230 0 C250 48, 280 65, 300 110" />
          <path d="M300 0 L300 110" />
          <path d="M370 0 C350 48, 320 65, 300 110" />
          <path d="M440 0 C415 52, 335 65, 300 110" />
          <path d="M510 0 C480 55, 350 65, 300 110" />
        </svg>
        <div class="orbit-wrap">
          <div class="orbit-glow"></div>
          <div class="orbit-ring orbit-ring-1"></div>
          <div class="orbit-ring orbit-ring-2"></div>
          <div class="orbit-ring orbit-ring-3"></div>
          <div class="orbit-core"><span>${esc(DATA.profile.initials)}</span></div>
          <span class="orbit-dot dot-1"></span>
          <span class="orbit-dot dot-2"></span>
          <span class="orbit-dot dot-3"></span>
          <span class="orbit-dot dot-4"></span>
          <span class="orbit-dot dot-5"></span>
          <span class="orbit-dot dot-6"></span>
        </div>
      </div>
    `;

    $$("[data-orb-skill]", host).forEach((btn) => {
      btn.addEventListener("click", () => selectSkillByName(btn.getAttribute("data-orb-skill")));
    });
  }

  function renderSkills(animateBars = true) {
    const allSkills = DATA.skillGroups.flatMap((g) => g.skills);
    const list = currentSkillGroup === "all" ? allSkills : allSkills.filter((s) => s.group === currentSkillGroup);

    $("#skillsGrid").innerHTML = list
      .map((s) => {
        const isActive = activeSkillHighlight && activeSkillHighlight.name === s.name;
        const projCount = s.projectIds.length;
        return `
        <button type="button" class="skill-item ${isActive ? "active" : ""}" data-skill-name="${esc(s.name)}">
          <div class="skill-item-top">
            <span class="skill-name">${esc(s.name)}</span>
            <span class="skill-meta">${projCount ? `${projCount} proj` : "core"} · ${s.level}%</span>
          </div>
          <div class="skill-bar" aria-hidden="true">
            <div class="skill-bar-fill" data-level="${s.level}" style="width:${animateBars ? 0 : s.level}%"></div>
          </div>
        </button>`;
      })
      .join("");

    if (animateBars) {
      requestAnimationFrame(() => {
        $$(".skill-bar-fill").forEach((bar) => {
          bar.style.width = `${bar.getAttribute("data-level")}%`;
        });
      });
    }

    $$("[data-skill-name]").forEach((btn) => {
      btn.addEventListener("click", () => selectSkillByName(btn.getAttribute("data-skill-name")));
    });
  }

  /* ------------------------------------------------------------------------
   * 9. Printable Resume Preview Modal
   * ------------------------------------------------------------------------ */
  function buildResumeSheet() {
    const p = DATA.profile;
    const sheet = $("#resumeSheet");
    sheet.innerHTML = `
      <header class="rs-head">
        <div>
          <h1>${esc(p.name)}</h1>
          <p class="rs-subtitle">Backend Developer · Node.js, PHP, MySQL, PostgreSQL, REST APIs, AWS &amp; DevOps</p>
        </div>
        <div class="rs-contact">
          <div>${esc(p.email)} | ${esc(p.phoneDisplay)}</div>
          <div>${esc(p.githubLabel)} | ${esc(p.linkedinLabel)}</div>
          <div>${esc(p.location)}</div>
        </div>
      </header>

      <section class="rs-section">
        <h2>Profile Summary</h2>
        <p style="margin:0;color:#334155;font-size:0.86rem;">${esc(p.summaryShort)}</p>
      </section>

      <section class="rs-section">
        <h2>Work Experience</h2>
        ${DATA.experience
          .map(
            (e) => `
          <div class="rs-item">
            <div class="rs-item-top"><span>${esc(e.role)}</span><span>${esc(e.period)}</span></div>
            <div class="rs-item-sub"><span>${esc(e.company)}</span><span>${esc(e.location)}</span></div>
            <ul>${e.points.map((pt) => `<li>${esc(pt)}</li>`).join("")}</ul>
          </div>`
          )
          .join("")}
      </section>

      <section class="rs-section">
        <h2>Key Projects</h2>
        ${DATA.projects
          .filter((pr) => pr.id !== "cloud-infra")
          .map(
            (pr) => `
          <div class="rs-item">
            <div class="rs-item-top"><span>${esc(pr.title)} — ${esc(pr.organization)}</span><span>${esc(pr.category)}</span></div>
            <ul>
              <li>${esc(pr.summary)}</li>
              <li><strong>Tech Stack:</strong> ${esc(pr.tech.join(", "))}</li>
            </ul>
          </div>`
          )
          .join("")}
      </section>

      <section class="rs-section">
        <h2>Infrastructure &amp; DevOps Experience</h2>
        <div class="rs-item">
          <ul>${DATA.infrastructure.map((pt) => `<li>${esc(pt)}</li>`).join("")}</ul>
        </div>
      </section>

      <section class="rs-section">
        <h2>Education</h2>
        ${DATA.education
          .map(
            (ed) => `
          <div class="rs-item">
            <div class="rs-item-top"><span>${esc(ed.degree)}</span><span>${esc(ed.period)}</span></div>
            <div class="rs-item-sub"><span>${esc(ed.institution)}</span><span>${esc(ed.score)}</span></div>
          </div>`
          )
          .join("")}
      </section>

      <section class="rs-section" style="margin-bottom:0;">
        <h2>Technical Skills</h2>
        <div class="rs-skills">
          ${DATA.skillGroups
            .map((g) => `<div><strong>${esc(g.label)}:</strong> ${esc(g.skills.map((s) => s.name).join(", "))}</div>`)
            .join("")}
        </div>
      </section>
    `;
  }

  function openResumeModal() {
    buildResumeSheet();
    $("#resumeModal").hidden = false;
    document.body.style.overflow = "hidden";
  }

  /* ------------------------------------------------------------------------
   * 10. Interactive Portfolio Assistant (JSON Intent Routing Demo)
   * ------------------------------------------------------------------------ */
  let showJsonPayload = false;
  let chatbotInitialized = false;

  const BOT_INTENTS = [
    {
      intent: "projects.viblo_ai",
      keywords: ["viblo", "viblo.ai", "ugc", "faceless", "video", "100k", "100000", "creator", "best", "top", "boomed"],
      entities: { project: "Viblo.ai", stack: ["Node.js", "MySQL"], scale: "100,000+ creators" },
      reply:
        "Viblo.ai (viblo.ai) is Tushar's most successful project! As a Backend Developer, he worked on its Node.js & MySQL backend to power UGC and faceless video creation features. The platform now serves more than 100,000+ creators.",
      links: [{ label: "View Projects", href: "#projects" }]
    },
    {
      intent: "projects.list",
      keywords: ["project", "work", "built", "buzz", "buzzagents", "gram", "gramgenie", "instagram", "youtube", "agent", "webhook"],
      entities: { count: 4 },
      reply:
        "Key backend projects:\n• Viblo.ai — Top project (100K+ creators): UGC & faceless video backend (Node.js, MySQL)\n• BuzzAgentsAI — REST APIs & social auto-publishing for AI agents (PHP CodeIgniter, MySQL)\n• GramGenie — Real-time Instagram Business webhook automation (Node.js, PostgreSQL)\n• Cloud & DevOps — AWS EC2, Lambda, cPanel API auto-deploy & Remotion video rendering",
      links: [{ label: "Explore Projects", href: "#projects" }]
    },
    {
      intent: "experience.timeline",
      keywords: ["experience", "job", "company", "vega6", "digipanda", "career", "work history", "year"],
      entities: { current_company: "Vega6 Webware Technologies Pvt. Ltd.", role: "Backend Developer" },
      reply:
        "Tushar is currently a Backend Developer at Vega6 Webware Technologies Pvt. Ltd. (Nov 2024 – Present), building scalable web and Android app backends with PHP, Node.js, and MySQL.\nPreviously at Digipanda Consulting Pvt. Ltd. (May 2024 – Oct 2024), he built CRUD modules and enhanced backend services.",
      links: [{ label: "See Timeline", href: "#experience" }]
    },
    {
      intent: "skills.stack",
      keywords: ["skill", "tech", "stack", "node", "express", "php", "laravel", "codeigniter", "mysql", "postgres", "postgresql", "mongo", "mongodb", "redis", "api", "rest", "postman", "git"],
      entities: { primary: ["Node.js", "PHP", "MySQL", "PostgreSQL", "REST APIs"] },
      reply:
        "Tushar's backend stack:\n• Languages: PHP, JavaScript, HTML5, CSS3\n• Frameworks: Node.js, Express.js, CodeIgniter, Laravel\n• Databases: MySQL, PostgreSQL, MongoDB, Redis\n• Tools & Cloud: Git, Docker, Postman, AWS (EC2, Lambda), GCP, cPanel API, Nginx, Apache, Remotion",
      links: [{ label: "View Skills", href: "#skills" }]
    },
    {
      intent: "infra.devops",
      keywords: ["devops", "aws", "ec2", "lambda", "gcp", "cpanel", "docker", "nginx", "apache", "deploy", "remotion", "infra", "cloud"],
      entities: { cloud: ["AWS EC2", "AWS Lambda", "GCP", "cPanel API"] },
      reply:
        "Infrastructure & DevOps highlights:\n• Production hosting on AWS EC2 and cPanel-based servers\n• Serverless background processing with AWS Lambda\n• Custom domain provisioning & auto-deployment via cPanel API\n• Dynamic video rendering with Remotion",
      links: [{ label: "Infra & DevOps Tab", href: "#experience", tab: "devops" }]
    },
    {
      intent: "education.details",
      keywords: ["education", "college", "degree", "bca", "study", "ims", "institute", "noida"],
      entities: { degree: "BCA", institution: "Institute of Management Studies, Noida" },
      reply:
        "Tushar completed his Bachelor of Computer Applications (BCA) from Institute of Management Studies, Noida, India (April 2021 – May 2024).",
      links: [{ label: "View Education", href: "#experience", tab: "education" }]
    },
    {
      intent: "contact.info",
      keywords: ["contact", "email", "mail", "phone", "call", "number", "hire", "reach", "linkedin", "github", "connect", "available"],
      entities: { email: DATA.profile.email, github: DATA.profile.githubLabel, linkedin: DATA.profile.linkedinLabel },
      reply: `Connect with Tushar:\n• Email: ${DATA.profile.email}\n• Phone: ${DATA.profile.phoneDisplay}\n• GitHub: ${DATA.profile.githubLabel}\n• LinkedIn: ${DATA.profile.linkedinLabel}`,
      links: [{ label: "Go to Contact", href: "#contact" }, { label: "Open Resume", action: "resume" }]
    },
    {
      intent: "resume.pdf",
      keywords: ["resume", "cv", "pdf", "download", "print"],
      entities: { format: "printable_pdf" },
      reply: "Opening a clean, print-ready Backend Developer resume preview you can save as PDF.",
      links: [{ label: "Open Resume Preview", action: "resume" }]
    },
    {
      intent: "greeting",
      keywords: ["hi", "hello", "hey", "namaste", "good morning", "good evening"],
      entities: {},
      reply: "Hey! I'm Tushar's Backend Portfolio Assistant. Ask me about Viblo.ai, BuzzAgentsAI, GramGenie, his Node.js/PHP/AWS stack, experience, or contact details!",
      links: [{ label: "Projects", href: "#projects" }, { label: "Contact", href: "#contact" }]
    }
  ];

  function resolveBotIntent(input) {
    const clean = input.toLowerCase();
    let best = null;
    let bestScore = 0;
    for (const item of BOT_INTENTS) {
      let score = 0;
      for (const kw of item.keywords) {
        if (clean.includes(kw)) score++;
      }
      if (score > bestScore) {
        bestScore = score;
        best = item;
      }
    }
    if (best) return best;
    return {
      intent: "fallback.default",
      entities: { raw_query: input },
      reply: "Good question! I'm tuned to answer about Tushar's skills, projects, experience, education, resume, and contact details. Try tapping one of the quick buttons below!",
      links: [{ label: "View Projects", href: "#projects" }, { label: "Contact", href: "#contact" }]
    };
  }

  function appendChatMsg({ sender, text, links = [], intentObj = null }) {
    const box = $("#chatbotMessages");
    const div = document.createElement("div");
    div.className = `chat-msg ${sender}`;

    const textHtml = esc(text).replace(/\n/g, "<br>");
    let html = `<div>${textHtml}</div>`;

    if (links.length) {
      html += `<div class="chat-action-links">${links
        .map((l) =>
          l.action === "resume"
            ? `<button type="button" class="chat-jump-btn" data-bot-action="resume">${esc(l.label)}</button>`
            : `<button type="button" class="chat-jump-btn" data-bot-href="${esc(l.href)}" ${l.tab ? `data-bot-tab="${esc(l.tab)}"` : ""}>${esc(l.label)} →</button>`
        )
        .join("")}</div>`;
    }

    if (intentObj) {
      const payload = JSON.stringify(
        { intent: intentObj.intent, entities: intentObj.entities, redirect: links[0]?.href || "resume_modal" },
        null,
        2
      );
      html += `<pre class="chat-json" ${showJsonPayload ? "" : "hidden"}>${esc(payload)}</pre>`;
    }

    div.innerHTML = html;
    box.appendChild(div);
    box.scrollTop = box.scrollHeight;

    $$("[data-bot-href]", div).forEach((b) => {
      b.addEventListener("click", () => {
        const href = b.getAttribute("data-bot-href");
        const tab = b.getAttribute("data-bot-tab");
        if (tab) {
          $(`[data-journey-tab="${tab}"]`)?.click();
        }
        $(href)?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });

    $$("[data-bot-action='resume']", div).forEach((b) => {
      b.addEventListener("click", openResumeModal);
    });
  }

  function handleUserQuery(query) {
    const trimmed = query.trim();
    if (!trimmed) return;
    appendChatMsg({ sender: "user", text: trimmed });
    const matched = resolveBotIntent(trimmed);
    setTimeout(() => {
      appendChatMsg({
        sender: "bot",
        text: matched.reply,
        links: matched.links,
        intentObj: matched
      });
    }, 240);
  }

  function openChatbot(showGreetingPrompt = false) {
    const panel = $("#chatbotPanel");
    const fab = $("#chatbotFab");
    panel.hidden = false;
    fab.setAttribute("aria-expanded", "true");
    if (!chatbotInitialized) {
      chatbotInitialized = true;
      appendChatMsg({
        sender: "bot",
        text: "Hi! I'm TusharBot — a JSON-routed assistant for Tushar's Backend Developer portfolio. Tap { } anytime to inspect the structured API intent & entity payload!",
        links: [{ label: "Viblo.ai & Projects", href: "#projects" }],
        intentObj: { intent: "welcome.init", entities: { role: "Backend Developer", top_project: "Viblo.ai" } }
      });
    }
    if (showGreetingPrompt) {
      $("#chatbotInput")?.focus();
    }
  }

  function initChatbot() {
    const panel = $("#chatbotPanel");
    const fab = $("#chatbotFab");

    fab?.addEventListener("click", () => {
      if (panel.hidden) {
        openChatbot(true);
      } else {
        panel.hidden = true;
        fab.setAttribute("aria-expanded", "false");
      }
    });

    $("#heroChatbotBtn")?.addEventListener("click", () => openChatbot(true));
    $("#closeChatbot")?.addEventListener("click", () => {
      panel.hidden = true;
      fab.setAttribute("aria-expanded", "false");
    });

    $("#jsonToggleBtn")?.addEventListener("click", (e) => {
      showJsonPayload = !showJsonPayload;
      e.currentTarget.classList.toggle("active", showJsonPayload);
      e.currentTarget.setAttribute("aria-pressed", String(showJsonPayload));
      $$(".chat-json").forEach((pre) => (pre.hidden = !showJsonPayload));
      showToast(showJsonPayload ? "Showing JSON API intent payloads" : "JSON payloads hidden");
    });

    $$("[data-prompt]").forEach((chip) => {
      chip.addEventListener("click", () => handleUserQuery(chip.getAttribute("data-prompt")));
    });

    $("#chatbotForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = $("#chatbotInput");
      handleUserQuery(input.value);
      input.value = "";
    });
  }

  /* ------------------------------------------------------------------------
   * 11. Share, Copy, Contact Form, Mobile Menu, Scroll Tracking
   * ------------------------------------------------------------------------ */
  async function handleShare() {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${DATA.profile.name} — Backend Developer Portfolio`,
          text: DATA.profile.summaryShort,
          url
        });
        return;
      } catch {
        // User cancelled or unsupported — fall through to copy
      }
    }
    copyText(url, "Portfolio link copied to clipboard!");
  }

  function initActions() {
    $("#shareBtn")?.addEventListener("click", handleShare);
    $("#bannerShareBtn")?.addEventListener("click", handleShare);

    $$("[data-copy-target]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.getAttribute("data-copy-target");
        if (target === "email") copyText(DATA.profile.email, `Copied ${DATA.profile.email}`);
        if (target === "phone") copyText(DATA.profile.phoneDisplay, `Copied ${DATA.profile.phoneDisplay}`);
      });
    });

    ["#openResumeBtn", "#mobileResumeBtn", "#cardResumeBtn", "#bannerResumeBtn", "#footerResumeBtn"].forEach((sel) => {
      $(sel)?.addEventListener("click", () => {
        $("#mobileDrawer").hidden = true;
        $("#mobileMenuBtn")?.setAttribute("aria-expanded", "false");
        openResumeModal();
      });
    });

    $("#printResumeBtn")?.addEventListener("click", () => window.print());
    $("#closeProjectModal")?.addEventListener("click", () => closeModal($("#projectModal")));
    $("#closeResumeModal")?.addEventListener("click", () => closeModal($("#resumeModal")));

    $$(".modal-backdrop").forEach((bd) => {
      bd.addEventListener("click", (e) => {
        if (e.target === bd) closeModal(bd);
      });
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (!$("#projectModal").hidden) closeModal($("#projectModal"));
        else if (!$("#resumeModal").hidden) closeModal($("#resumeModal"));
        else if (!$("#chatbotPanel").hidden) {
          $("#chatbotPanel").hidden = true;
          $("#chatbotFab").setAttribute("aria-expanded", "false");
        }
      }
    });

    // Contact form -> pre-filled mailto
    $("#contactForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = $("#senderName").value.trim();
      const email = $("#senderEmail").value.trim();
      const topic = $("#senderTopic").value;
      const message = $("#senderMessage").value.trim();
      const feedback = $("#formFeedback");

      if (!name || !email || !message) {
        feedback.textContent = "Please fill in your name, email, and message.";
        feedback.classList.add("error");
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        feedback.textContent = "Please enter a valid email address.";
        feedback.classList.add("error");
        return;
      }

      const subject = encodeURIComponent(`[Portfolio · ${topic}] Message from ${name}`);
      const body = encodeURIComponent(`Hi ${DATA.profile.name},\n\n${message}\n\nBest regards,\n${name}\n(${email})`);
      window.location.href = `mailto:${DATA.profile.email}?subject=${subject}&body=${body}`;
      feedback.classList.remove("error");
      feedback.textContent = "Opening your email app with the message ready to send!";
      showToast("Email draft opened!");
    });

    // Mobile drawer
    const menuBtn = $("#mobileMenuBtn");
    const drawer = $("#mobileDrawer");
    menuBtn?.addEventListener("click", () => {
      const willOpen = drawer.hidden;
      drawer.hidden = !willOpen;
      menuBtn.setAttribute("aria-expanded", String(willOpen));
    });
    $$("a", drawer).forEach((link) => {
      link.addEventListener("click", () => {
        drawer.hidden = true;
        menuBtn?.setAttribute("aria-expanded", "false");
      });
    });
  }

  function initScrollEffects() {
    const progress = $("#scrollProgress");
    const sections = $$("main section[id]");
    const navLinks = $$(".nav-links a");

    function onScroll() {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      const pct = max > 0 ? (doc.scrollTop / max) * 100 : 0;
      progress.style.width = `${pct.toFixed(1)}%`;

      let currentId = "";
      for (const sec of sections) {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= 160) currentId = sec.id;
      }
      navLinks.forEach((a) => {
        a.classList.toggle("active", a.getAttribute("href") === `#${currentId}`);
      });
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            if (entry.target.id === "skillsGrid") {
              $$(".skill-bar-fill", entry.target).forEach((bar) => {
                bar.style.width = `${bar.getAttribute("data-level")}%`;
              });
            }
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    $$(".reveal").forEach((el) => observer.observe(el));
  }

  /* ------------------------------------------------------------------------
   * Boot
   * ------------------------------------------------------------------------ */
  initTheme();
  hydrateProfile();
  initRoleTypewriter();
  initTiltCard();
  renderTimeline();
  renderProjectFilters();
  renderProjects();
  renderSkillTabs();
  renderSkillsConstellation();
  renderSkills(false);
  initChatbot();
  initActions();
  initScrollEffects();
})();
