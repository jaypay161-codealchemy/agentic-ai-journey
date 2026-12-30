(() => {
  const defaultProfile = {
    name: "Er. Jayesh Pawade",
    initials: "AI",
    headline: "Agentic AI Systems Builder & Cloud-Ready AI Engineer",
    tagline:
      "A transparent notebook of my evolution across 60+ hands-on labs, architectural block diagrams, and 2 end-to-end capstones—capturing what broke, what clicked, and how I now design reliable Agentic AI & Cloud systems. Explore the story, dive into the diagrams, and reach out if any of these ideas spark a conversation about what you’re building.",
    programTitle: "Professional Certificate Program in Agentic AI & Multi-Agent Systems",
    institution: "Learning Journal & Engineering Notebook · IIT Patna Vishlesan I-Hub × Simplilearn",
    cohortTimeline: "6 Chapters · 2 Verified Capstones · OpenRouter & Azure-Ready",
    links: {
      github: "https://github.com/jaypay161-codealchemy",
      linkedin: "https://www.linkedin.com/in/jayesh-pawade-73452513a",
      repo: "https://github.com/jaypay161-codealchemy/agentic-ai-journey",
      email: "",
      certificate: "assets/JAYESH-PAWADE.pdf",
    },
    videoDemos: {},
  };
  const profile = Object.assign({}, defaultProfile, window.PORTFOLIO_PROFILE || {});
  profile.links = Object.assign({}, defaultProfile.links, (window.PORTFOLIO_PROFILE && window.PORTFOLIO_PROFILE.links) || {});
  const data = window.PORTFOLIO_DATA || {};

  // -----------------------------------------------------------------------
  // 1. Safe Formatting & Profile Hydration
  // -----------------------------------------------------------------------
  const setText = (id, val) => {
    const el = document.getElementById(id);
    if (el && val) el.textContent = val;
  };
  const escapeHtml = (str) =>
    String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  const formatRichText = (str) =>
    escapeHtml(str).replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>');
  const setRich = (id, val) => {
    const el = document.getElementById(id);
    if (el && val !== undefined) el.innerHTML = formatRichText(val);
  };
  const setHref = (id, url) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (url && url !== "#") {
      el.href = url;
    } else {
      el.href = "#roadmap";
      el.removeAttribute("target");
    }
  };

  const displayName = profile.name && profile.name !== "Your Name" ? profile.name : "Agentic AI Portfolio";
  setText("brand-initials", profile.initials || "AI");
  setText("brand-name", displayName);
  setText("hero-institution", profile.institution);
  setText("hero-tagline", profile.tagline);
  setText("hero-role", profile.headline);
  setText("hero-cohort", profile.cohortTimeline);
  setText("footer-name", displayName);
  setText("footer-program", profile.programTitle);
  setText("footer-inst", profile.institution);

  if (profile.links) {
    setHref("nav-github", profile.links.github);
    setHref("nav-linkedin", profile.links.linkedin);
    setHref("cta-linkedin", profile.links.linkedin);
    setHref("cta-repo", profile.links.repo || profile.links.github);
    const emailEl = document.getElementById("cta-email");
    if (emailEl) {
      if (profile.links.email) {
        emailEl.href = profile.links.email;
        emailEl.classList.remove("hidden");
      } else {
        emailEl.classList.add("hidden");
      }
    }
    if (profile.links.certificate) {
      const certBtn = document.getElementById("hero-cert-btn");
      if (certBtn) {
        certBtn.href = profile.links.certificate;
        certBtn.classList.remove("hidden");
      }
    }
  }

  // -----------------------------------------------------------------------
  // 2. Scroll Spy & Mobile Navigation
  // -----------------------------------------------------------------------
  const navLinks = Array.from(document.querySelectorAll(".nav-links a[href^='#']"));
  if ("IntersectionObserver" in window && navLinks.length) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            navLinks.forEach((a) =>
              a.classList.toggle("active", a.getAttribute("href") === `#${entry.target.id}`)
            );
          }
        });
      },
      { rootMargin: "-22% 0px -68% 0px" }
    );
    navLinks.forEach((a) => {
      const target = document.querySelector(a.getAttribute("href"));
      if (target) spy.observe(target);
    });
  }

  const mobileNav = document.getElementById("mobile-nav");
  document.getElementById("mobile-menu-btn")?.addEventListener("click", () => {
    mobileNav?.classList.toggle("hidden");
  });
  mobileNav?.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => mobileNav.classList.add("hidden"));
  });

  // -----------------------------------------------------------------------
  // 3. Metrics Bridge & 4 Upgraded Engineering Pillars
  // -----------------------------------------------------------------------
  const iconSvg = {
    layers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="19" height="19"><path d="m12 2 10 5-10 5L2 7l10-5z"/><path d="m2 12 10 5 10-5"/><path d="m2 17 10 5 10-5"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="19" height="19"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>',
    network: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="19" height="19"><rect x="16" y="16" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="9" y="2" width="6" height="6" rx="1"/><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"/><path d="M12 12V8"/></svg>',
    compass: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="19" height="19"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>',
    cpu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/></svg>',
  };

  const categoryIcon = {
    "trust-safety": iconSvg.shield,
    protocols: iconSvg.network,
    "multi-agent": iconSvg.layers,
    "rag-observability": iconSvg.compass,
    production: iconSvg.cpu,
  };

  const metricsEl = document.getElementById("metrics-grid");
  if (metricsEl && data.metrics) {
    metricsEl.innerHTML = data.metrics
      .map(
        (m) => `
        <article class="metric-card">
          <div class="metric-val">${escapeHtml(m.value)}</div>
          <div class="metric-label">${escapeHtml(m.label)}</div>
          <div class="metric-detail">${escapeHtml(m.detail)}</div>
        </article>`
      )
      .join("");
  }

  const diffEl = document.getElementById("diff-grid");
  if (diffEl && data.differentiators) {
    diffEl.innerHTML = data.differentiators
      .map(
        (d) => `
        <article class="diff-card">
          <div class="diff-icon">${iconSvg[d.icon] || iconSvg.layers}</div>
          <h3>${escapeHtml(d.title)}</h3>
          <p>${formatRichText(d.body)}</p>
        </article>`
      )
      .join("");
  }

  // -----------------------------------------------------------------------
  // 4. Lightbox + Hero Drawing Zoom + 6-Chapter Vertical Ink Timeline
  // -----------------------------------------------------------------------
  const lightbox = document.getElementById("lightbox-modal");
  const lightboxImg = document.getElementById("lightbox-img");

  function openLightbox(src, caption) {
    if (!lightbox || !lightboxImg) return;
    lightboxImg.src = src;
    lightboxImg.alt = caption || "Full resolution preview";
    setText("lightbox-caption", caption || "Full Resolution Capture");
    lightbox.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lightbox?.classList.add("hidden");
    document.body.style.overflow = "";
  }

  document.getElementById("lightbox-close")?.addEventListener("click", closeLightbox);
  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  const heroZoomImg = document.querySelector(".hero-zoom-img");
  const heroZoomBtn = document.querySelector(".hero-zoom-btn");
  const openHeroZoom = () => {
    if (heroZoomImg) openLightbox(heroZoomImg.src, heroZoomImg.dataset.caption || heroZoomImg.alt);
  };
  heroZoomImg?.addEventListener("click", openHeroZoom);
  heroZoomBtn?.addEventListener("click", openHeroZoom);

  const storyEl = document.getElementById("story-chapters");
  const storySearch = document.getElementById("story-search");

  function renderStoryChapters(query = "") {
    if (!storyEl || !data.storyChapters) return;
    const q = query.trim().toLowerCase();
    const filtered = data.storyChapters.filter((ch) => {
      if (!q) return true;
      const hay = [
        ch.chapter,
        ch.modules,
        ch.title,
        ch.beforeThought,
        ch.breakthrough,
        ch.afterSkill,
        ch.narrative,
        ...ch.proofBadges,
        ...ch.labs,
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });

    if (!filtered.length) {
      storyEl.innerHTML = `<div class="chapter-card"><p class="chapter-narrative">No chapters matched "<strong>${escapeHtml(query)}</strong>". Try searching <code class="inline-code">MCP</code>, <code class="inline-code">AWS</code>, <code class="inline-code">Guardrails</code>, <code class="inline-code">A2A</code>, or <code class="inline-code">RAG</code>.</p></div>`;
      return;
    }

    storyEl.innerHTML = filtered
      .map((ch, idx) => {
        const numMatch = ch.chapter.match(/\d+/);
        const badgeNum = numMatch ? numMatch[0] : String(idx + 1).padStart(2, "0");
        const diagramHtml = ch.diagram
          ? `
          <div class="chapter-diagram-wrap">
            <div class="chapter-diagram-stage ${ch.diagramType || ""}">
              <img src="${ch.diagram}" alt="${escapeHtml(ch.title)}" class="story-zoom-img" data-caption="${escapeHtml(ch.diagramCaption)}" />
            </div>
            <div class="chapter-diagram-cap">
              <span>${formatRichText(ch.diagramCaption)}</span>
              <button class="expand-btn story-zoom-btn" type="button">Expand ⤢</button>
            </div>
          </div>`
          : "";

        return `
        <div class="timeline-row">
          <div class="timeline-node tone-${idx % 6}" aria-hidden="true">${badgeNum}</div>
          <article class="chapter-card">
            <div class="chapter-head">
              <div class="chapter-meta">
                <span class="chapter-num">${escapeHtml(ch.chapter)}</span>
                <span class="chapter-mod">${escapeHtml(ch.modules)}</span>
              </div>
              <div class="tag-row" style="margin-bottom:0;">
                ${ch.proofBadges.map((b) => `<span class="tag">${escapeHtml(b)}</span>`).join("")}
              </div>
            </div>

            <h3>${escapeHtml(ch.title)}</h3>
            <p class="chapter-narrative">${formatRichText(ch.narrative)}</p>

            <div class="shift-grid">
              <div class="shift-box before">
                <span class="shift-label">Where I Started</span>
                <p>${formatRichText(ch.beforeThought)}</p>
              </div>
              <div class="shift-box aha">
                <span class="shift-label">The Engineering Breakthrough</span>
                <p>${formatRichText(ch.breakthrough)}</p>
              </div>
              <div class="shift-box after">
                <span class="shift-label">Skill Upgraded &amp; Verified</span>
                <p>${formatRichText(ch.afterSkill)}</p>
              </div>
            </div>

            ${diagramHtml}

            <details class="chapter-labs-details" ${q ? "open" : ""}>
              <summary>Hands-on proof artifacts &amp; labs in ${escapeHtml(ch.chapter)} (${ch.labs.length} items)</summary>
              <ul class="chapter-labs-list">
                ${ch.labs.map((l) => `<li>${formatRichText(l)}</li>`).join("")}
              </ul>
            </details>
          </article>
        </div>`;
      })
      .join("");

    storyEl.querySelectorAll(".chapter-diagram-wrap").forEach((wrap) => {
      const img = wrap.querySelector(".story-zoom-img");
      const btn = wrap.querySelector(".story-zoom-btn");
      const zoom = () => img && openLightbox(img.src, img.dataset.caption || img.alt);
      img?.addEventListener("click", zoom);
      btn?.addEventListener("click", zoom);
    });
  }

  storySearch?.addEventListener("input", (e) => renderStoryChapters(e.target.value));
  renderStoryChapters("");

  // -----------------------------------------------------------------------
  // 5. Completed Capstones Showcase
  // -----------------------------------------------------------------------
  const capstonesGrid = document.getElementById("capstones-grid");

  if (capstonesGrid && data.capstones) {
    capstonesGrid.innerHTML = data.capstones
      .map((c) => {
        const hasGallery = Array.isArray(c.gallery) && c.gallery.length > 0;
        const firstCap = hasGallery ? c.gallery[0].caption : c.subtitle;
        const isDarkInitial = c.image.endsWith(".png");

        const comparisonHtml = c.comparisonRows
          ? `
            <div class="benchmark-table-wrap">
              <table class="benchmark-table">
                <thead>
                  <tr><th>Verified KPI</th><th>Scope 1 (n8n)</th><th>Scope 2 (CrewAI)</th></tr>
                </thead>
                <tbody>
                  ${c.comparisonRows
                    .map(
                      (r) =>
                        `<tr><td><strong>${escapeHtml(r.metric)}</strong></td><td>${escapeHtml(r.scope1)}</td><td class="hi">${escapeHtml(r.scope2)}</td></tr>`
                    )
                    .join("")}
                </tbody>
              </table>
            </div>`
          : "";

        const phasesHtml = c.phases
          ? `<ul class="phase-list">${c.phases.map((ph) => `<li>${ph}</li>`).join("")}</ul>`
          : "";

        return `
        <article class="capstone-card" data-capstone-id="${c.id}">
          <div class="capstone-grid">
            <div class="capstone-media">
              <div class="capstone-stage ${isDarkInitial ? "dark-capture" : ""}">
                <img src="${c.image}" alt="${escapeHtml(c.title)}" class="capstone-main-img" data-caption="${escapeHtml(firstCap)}" />
              </div>
              <div class="capstone-cap-row">
                <p class="capstone-caption">${escapeHtml(firstCap)}</p>
                <button class="expand-btn" type="button">Expand ⤢</button>
              </div>
              ${
                hasGallery
                  ? `<div class="gallery-tabs">
                      ${c.gallery
                        .map(
                          (g, i) =>
                            `<button type="button" class="gallery-tab ${i === 0 ? "active" : ""}" data-src="${g.src}" data-caption="${escapeHtml(g.caption)}">${escapeHtml(g.label)}</button>`
                        )
                        .join("")}
                    </div>`
                  : `<div class="mini-metrics" style="margin-bottom:0;">
                      ${c.impactMetrics
                        .map((m) => `<div class="mini-metric"><span>${escapeHtml(m.k)}</span><strong>${escapeHtml(m.v)}</strong></div>`)
                        .join("")}
                    </div>`
              }
            </div>

            <div class="capstone-body">
              <span class="capstone-badge ${c.badgeTone || "emerald"}">✓ ${escapeHtml(c.badge)}</span>
              <span class="project-course">${escapeHtml(c.course)}</span>
              <h3>${escapeHtml(c.title)}</h3>
              <p class="project-sub">${escapeHtml(c.subtitle)}</p>
              ${comparisonHtml}
              ${phasesHtml}
              <div class="tag-row" style="margin-bottom:0;">
                ${c.tags.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("")}
              </div>
              <div class="project-footer">
                <button class="btn btn-primary btn-sm open-case-btn" type="button" data-project-id="${c.id}">
                  Inspect Capstone Architecture &amp; Code →
                </button>
                <span class="verified-stamp">Verified ✓</span>
              </div>
            </div>
          </div>
        </article>`;
      })
      .join("");

    capstonesGrid.querySelectorAll(".capstone-card").forEach((card) => {
      const stage = card.querySelector(".capstone-stage");
      const mainImg = card.querySelector(".capstone-main-img");
      const capEl = card.querySelector(".capstone-caption");
      const expandBtn = card.querySelector(".expand-btn");

      const triggerZoom = () => openLightbox(mainImg.src, mainImg.dataset.caption || capEl?.textContent);
      mainImg?.addEventListener("click", triggerZoom);
      expandBtn?.addEventListener("click", triggerZoom);

      card.querySelectorAll(".gallery-tab").forEach((tab) => {
        tab.addEventListener("click", () => {
          card.querySelectorAll(".gallery-tab").forEach((t) => t.classList.remove("active"));
          tab.classList.add("active");
          mainImg.src = tab.dataset.src;
          mainImg.dataset.caption = tab.dataset.caption;
          stage?.classList.toggle("dark-capture", tab.dataset.src.endsWith(".png"));
          if (capEl) capEl.textContent = tab.dataset.caption;
        });
      });

      card.querySelector(".open-case-btn")?.addEventListener("click", (e) => {
        openModal(e.currentTarget.dataset.projectId);
      });
    });
  }

  // -----------------------------------------------------------------------
  // 6. Interactive Ink-on-Blueprint Architecture Explorer (7 Diagrams)
  // -----------------------------------------------------------------------
  const archTabsEl = document.getElementById("arch-tabs");
  const svgStage = document.getElementById("arch-svg-stage");

  function getBlueprintPalette() {
    return {
      edge: "#2563eb",
      arrowEnd: "#2563eb",
      arrowStart: "#14171f",
      tones: {
        cyan: { fill: "#e6f0fa", stroke: "#14171f", text: "#14171f", sub: "#1d4ed8" },
        emerald: { fill: "#e4f2eb", stroke: "#14171f", text: "#14171f", sub: "#15803d" },
        amber: { fill: "#f5efe4", stroke: "#14171f", text: "#14171f", sub: "#b45309" },
        slate: { fill: "#edf0f5", stroke: "#14171f", text: "#14171f", sub: "#475569" },
      },
    };
  }

  function selectBlueprint(bpId) {
    const bp = data.architectureBlueprints.find((b) => b.id === bpId) || data.architectureBlueprints[0];
    if (!bp || !svgStage) return;

    archTabsEl?.querySelectorAll(".arch-tab").forEach((t) => {
      t.classList.toggle("active", t.dataset.bpId === bp.id);
    });

    setText("arch-title", bp.title);
    setText("arch-subtitle", bp.subtitle);
    setRich("arch-summary", bp.summary);

    const pal = getBlueprintPalette();

    const edgesMarkup = bp.edges
      .map((e) => {
        const [x1, y1] = e.from;
        const [x2, y2] = e.to;
        const markerStart = e.bi ? 'marker-start="url(#arrow-start)"' : "";
        return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${pal.edge}" stroke-width="2.1" stroke-dasharray="6 4" marker-end="url(#arrow-end)" ${markerStart} />`;
      })
      .join("");

    const nodesMarkup = bp.nodes
      .map((n, idx) => {
        const tone = pal.tones[n.tone] || pal.tones.slate;
        const cx = n.x + n.w / 2;
        const cy = n.y + n.h / 2;
        const lblSize = n.label.length > 16 ? 13.6 : 14.8;
        const subSize = n.sub.length > 22 ? 10.6 : 11.6;
        return `
        <g class="svg-node ${idx === 0 ? "selected" : ""}" data-node-id="${n.id}" tabindex="0" role="button" aria-label="${escapeHtml(n.label)}">
          <rect x="${n.x + 4}" y="${n.y + 4}" width="${n.w}" height="${n.h}" rx="12" fill="#14171f" />
          <rect class="node-box" x="${n.x}" y="${n.y}" width="${n.w}" height="${n.h}" rx="12" fill="${tone.fill}" stroke="${tone.stroke}" stroke-width="1.8" />
          <text x="${cx}" y="${cy - 5}" text-anchor="middle" fill="${tone.text}" font-family="DM Sans, system-ui, sans-serif" font-size="${lblSize}" font-weight="700">${escapeHtml(n.label)}</text>
          <text x="${cx}" y="${cy + 15}" text-anchor="middle" fill="${tone.sub}" font-family="JetBrains Mono, monospace" font-size="${subSize}" font-weight="600">${escapeHtml(n.sub)}</text>
        </g>`;
      })
      .join("");

    svgStage.innerHTML = `
      <svg class="arch-svg" viewBox="0 0 1080 335" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="arrow-end" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="${pal.arrowEnd}" />
          </marker>
          <marker id="arrow-start" viewBox="0 0 10 10" refX="2" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
            <path d="M 10 1 L 0 5 L 10 9 z" fill="${pal.arrowStart}" />
          </marker>
        </defs>
        ${edgesMarkup}
        ${nodesMarkup}
      </svg>`;

    const updateInspector = (nodeId) => {
      const node = bp.nodes.find((n) => n.id === nodeId) || bp.nodes[0];
      svgStage.querySelectorAll(".svg-node").forEach((el) => {
        el.classList.toggle("selected", el.dataset.nodeId === node.id);
      });
      setText("inspector-badge", bp.label);
      setText("inspector-title", node.label);
      setText("inspector-sub", node.sub);
      setRich("inspector-detail", node.detail);
    };

    svgStage.querySelectorAll(".svg-node").forEach((el) => {
      el.addEventListener("click", () => updateInspector(el.dataset.nodeId));
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          updateInspector(el.dataset.nodeId);
        }
      });
    });

    updateInspector(bp.nodes[0].id);
  }

  if (archTabsEl && data.architectureBlueprints) {
    archTabsEl.innerHTML = data.architectureBlueprints
      .map(
        (b, i) =>
          `<button class="arch-tab ${i === 0 ? "active" : ""}" data-bp-id="${b.id}" type="button">${escapeHtml(b.label)}</button>`
      )
      .join("");

    archTabsEl.querySelectorAll(".arch-tab").forEach((btn) => {
      btn.addEventListener("click", () => selectBlueprint(btn.dataset.bpId));
    });
    selectBlueprint(data.architectureBlueprints[0].id);
  }

  // -----------------------------------------------------------------------
  // 7. 8 Engineering Deep Dives (Sketchbook Spec Cards) + Case Study Modal
  // -----------------------------------------------------------------------
  const projectsGrid = document.getElementById("projects-grid");
  const filterBtns = document.querySelectorAll("#project-filters .filter-pill");

  function renderProjects(filter = "all") {
    if (!projectsGrid || !data.flagshipProjects) return;
    const list =
      filter === "all"
        ? data.flagshipProjects
        : data.flagshipProjects.filter((p) => p.categorySlug === filter);

    projectsGrid.innerHTML = list
      .map((p) => {
        const icon = categoryIcon[p.categorySlug] || iconSvg.layers;
        return `
        <article class="project-card" data-id="${p.id}">
          <div class="project-banner cat-${p.categorySlug}">
            <div class="project-banner-left">
              <span class="spec-icon" aria-hidden="true">${icon}</span>
              <span class="project-course">${escapeHtml(p.course)}</span>
            </div>
            <span class="thumb-badge">${escapeHtml(p.category)}</span>
          </div>
          <div class="project-body">
            <h3>${escapeHtml(p.title)}</h3>
            <p class="project-sub">${escapeHtml(p.subtitle)}</p>
            <div class="mini-metrics">
              ${p.impactMetrics
                .slice(0, 4)
                .map((m) => `<div class="mini-metric"><span>${escapeHtml(m.k)}</span><strong>${escapeHtml(m.v)}</strong></div>`)
                .join("")}
            </div>
            <div class="tag-row">
              ${p.tags.slice(0, 5).map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("")}
            </div>
            <div class="project-footer">
              <button class="btn btn-outline btn-sm open-case-btn" type="button" data-project-id="${p.id}">
                Inspect Case Study &amp; Code
              </button>
              <span style="font-size:0.88rem;color:var(--ink-muted);font-family:var(--font-mono);font-weight:700;">Deep Dive →</span>
            </div>
          </div>
        </article>`;
      })
      .join("");

    projectsGrid.querySelectorAll(".open-case-btn").forEach((btn) => {
      btn.addEventListener("click", () => openModal(btn.dataset.projectId));
    });
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderProjects(btn.dataset.filter);
    });
  });

  renderProjects("all");

  // Case Study Modal Logic
  const modal = document.getElementById("project-modal");
  const copyBtn = document.getElementById("copy-code-btn");
  let activeCode = "";

  function openModal(id) {
    const allItems = [...(data.capstones || []), ...(data.flagshipProjects || [])];
    const project = allItems.find((p) => p.id === id);
    if (!project || !modal) return;

    setText("modal-course", `${project.course} · ${project.category}`);
    setText("modal-title", project.title);
    setRich("modal-subtitle", project.subtitle);
    setRich("modal-problem", project.problem);
    setRich("modal-solution", project.solution);
    setRich("modal-product", project.productTakeaway);
    setText("modal-code-title", project.codeTitle);

    activeCode = project.codeSnippet || "";
    const codeEl = document.getElementById("modal-code");
    if (codeEl) codeEl.textContent = activeCode;

    const mMetrics = document.getElementById("modal-metrics");
    if (mMetrics) {
      mMetrics.innerHTML = project.impactMetrics
        .map((m) => `<div class="mini-metric"><span>${escapeHtml(m.k)}</span><strong>${escapeHtml(m.v)}</strong></div>`)
        .join("");
    }

    const mFlow = document.getElementById("modal-flow");
    if (mFlow) {
      mFlow.innerHTML = project.architectureSteps.map((s) => `<li>${formatRichText(s)}</li>`).join("");
    }

    const mTags = document.getElementById("modal-tags");
    if (mTags) {
      mTags.innerHTML = project.tags.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("");
    }

    const vidBtn = document.getElementById("modal-video-btn");
    const vidUrl = project.videoKey && profile.videoDemos ? profile.videoDemos[project.videoKey] : "";
    if (vidBtn) {
      if (vidUrl) {
        vidBtn.href = vidUrl;
        vidBtn.classList.remove("hidden");
      } else {
        vidBtn.classList.add("hidden");
      }
    }

    if (copyBtn) copyBtn.textContent = "Copy Code";
    modal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    modal?.classList.add("hidden");
    document.body.style.overflow = "";
  }

  document.getElementById("modal-close")?.addEventListener("click", closeModal);
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeModal();
      closeLightbox();
    }
  });

  copyBtn?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(activeCode);
      copyBtn.textContent = "Copied ✓";
      setTimeout(() => (copyBtn.textContent = "Copy Code"), 1800);
    } catch {
      copyBtn.textContent = "Select & Copy";
    }
  });

  // -----------------------------------------------------------------------
  // 8. Skills Upgraded Matrix & Milestones Roadmap
  // -----------------------------------------------------------------------
  const stackEl = document.getElementById("stack-grid");
  if (stackEl && data.skillsMatrix) {
    stackEl.innerHTML = data.skillsMatrix
      .map(
        (g) => `
        <article class="stack-card ${g.wide ? "stack-card-wide" : ""}">
          <h3><span class="stack-dot ${g.accent}"></span>${escapeHtml(g.group)}</h3>
          <div class="stack-items">
            ${g.items
              .map(
                (i) => `
              <div class="stack-row">
                <strong>${escapeHtml(i.name)}</strong>
                <span>${escapeHtml(i.depth)}</span>
              </div>`
              )
              .join("")}
          </div>
        </article>`
      )
      .join("");
  }

  const roadmapEl = document.getElementById("roadmap-list");
  if (roadmapEl && data.roadmap) {
    roadmapEl.innerHTML = data.roadmap
      .map(
        (r) => `
        <div class="roadmap-item">
          <span class="roadmap-status ${r.status}">${r.status === "completed" ? "✓" : "→"}</span>
          <div>
            <h4>${escapeHtml(r.title)}</h4>
            <p>${formatRichText(r.detail)}</p>
          </div>
        </div>`
      )
      .join("");
  }
})();
