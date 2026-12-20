/* HK Math Lab (S1–S6) — Main App Controller
   Supports: 41 S1–S6/Core/M1/M2 topics, EN/粵 bilingual toggle,
   Teacher Class Demo + Hide Values + Shareable URL Hash + Keyboard Shortcuts,
   Lower-ability 3-Step Guided Hints, Self-Study Quiz, and Higher-ability Extension Challenge. */
(() => {
  "use strict";

  const { TOPICS, STRANDS, UI, PEDAGOGY, visualizers, core, revision } = window.HKMath;

  // Read optional initial #view=revision&rev=indices&lang=yue OR #topic=m1_diff&lang=en
  const readHash = () => {
    const raw = (window.location.hash || "").replace(/^#/, "");
    const params = new URLSearchParams(raw);
    const hView = params.get("view") === "revision" ? "revision" : "viz";
    const hRev = params.get("rev");
    const hTopic = params.get("topic");
    const hLang = params.get("lang");
    return {
      view: hView,
      rev: hRev || "indices",
      topic: TOPICS.some((t) => t.id === hTopic) ? hTopic : TOPICS[0].id,
      lang: hLang === "yue" || hLang === "en" ? hLang : "en",
    };
  };

  const initial = readHash();
  let activeView = initial.view;
  let lang = initial.lang;
  let activeId = initial.topic;
  let trackFilter = "all";
  let searchQuery = "";
  let demoMode = false;
  let hideAns = false;
  let activeLearnTab = "hints";
  let dragTarget = null;
  if (revision && initial.rev) revision.setActiveId(initial.rev);

  const states = {};
  const quizPicked = {};
  const hintsShown = {};
  const challengeOpen = {};

  TOPICS.forEach((t) => {
    const v = visualizers[t.id];
    if (v) states[t.id] = structuredClone(v.defaultState);
    hintsShown[t.id] = 1; // show Step 1 hint immediately for lower-ability guidance
    challengeOpen[t.id] = false;
  });

  // DOM refs
  const canvas = document.getElementById("math-canvas");
  const wrap = document.getElementById("canvas-wrap");
  const ctx = canvas.getContext("2d");
  const sidebar = document.getElementById("sidebar");
  const backdrop = document.getElementById("sidebar-backdrop");
  const topicListEl = document.getElementById("topic-list");
  const controlsEl = document.getElementById("controls-body");
  const readoutsEl = document.getElementById("readout-grid");
  const vizWorkspaceEl = document.getElementById("viz-workspace");
  const revViewEl = document.getElementById("revision-view");

  let width = 800;
  let height = 500;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  function syncHash() {
    const next =
      activeView === "revision"
        ? `#view=revision&rev=${encodeURIComponent(revision ? revision.getActiveId() : "indices")}&lang=${lang}`
        : `#topic=${encodeURIComponent(activeId)}&lang=${lang}`;
    if (window.location.hash !== next) {
      history.replaceState(null, "", next);
    }
  }

  function renderRevision() {
    if (!revision || !revViewEl) return;
    revision.render(revViewEl, lang, {
      onChangeTopic: () => syncHash(),
      onOpenVisualizer: (vizId) => {
        activeView = "viz";
        selectTopic(vizId);
        renderViewMode();
      },
      onCopyLink: (btn, normalTxt, copiedTxt) => {
        syncHash();
        const url = window.location.href;
        const done = () => {
          btn.textContent = copiedTxt;
          setTimeout(() => { btn.textContent = normalTxt; }, 1600);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(url).then(done).catch(() => window.prompt("Copy link:", url));
        } else {
          window.prompt("Copy link:", url);
        }
      },
    });
  }

  function renderViewMode() {
    const isRev = activeView === "revision";
    document.body.classList.toggle("revision-mode", isRev);
    vizWorkspaceEl.hidden = isRev;
    revViewEl.hidden = !isRev;
    document.querySelectorAll(".mode-tab").forEach((b) =>
      b.classList.toggle("is-active", b.dataset.view === activeView)
    );
    syncHash();
    if (isRev) {
      renderRevision();
    } else {
      setTimeout(resizeCanvas, 20);
    }
  }

  function getTopic() {
    return TOPICS.find((t) => t.id === activeId) || TOPICS[0];
  }

  function resizeCanvas() {
    if (activeView === "revision") return;
    const rect = wrap.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = rect.width;
    height = rect.height;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    draw();
  }

  function renderUIStatic() {
    const u = UI[lang];
    document.documentElement.lang = lang === "yue" ? "zh-Hant-HK" : "en";
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (u[k]) el.textContent = u[k];
    });
    document.getElementById("topic-search").placeholder = u.searchPlaceholder;
    document.getElementById("lbl-hide-ans").textContent = hideAns ? u.showValues : u.hideValues;
    document.getElementById("lbl-demo").textContent = demoMode ? u.exitDemo : u.classDemo;
    document.getElementById("btn-hide-ans").classList.toggle("is-active", hideAns);
    document.getElementById("btn-hide-ans").setAttribute("aria-pressed", String(hideAns));
    document.getElementById("btn-demo").classList.toggle("is-active", demoMode);
    document.getElementById("btn-demo").setAttribute("aria-pressed", String(demoMode));
    document.body.classList.toggle("demo-mode", demoMode);

    document.querySelectorAll(".lang-btn").forEach((b) =>
      b.classList.toggle("is-active", b.dataset.lang === lang)
    );
    document.querySelectorAll(".filter-chip").forEach((b) => {
      b.classList.toggle("is-active", b.dataset.track === trackFilter);
      if (b.dataset.track === "all") b.textContent = u.allGrades;
    });
  }

  function renderSidebar() {
    const q = searchQuery.trim().toLowerCase();
    const filtered = TOPICS.filter((t) => {
      const tk = t.track || "jr";
      const matchTrack = trackFilter === "all" || tk === trackFilter;
      const hay = `${t.title.en} ${t.title.yue} ${t.short.en} ${t.short.yue} ${t.grade} ${tk}`.toLowerCase();
      return matchTrack && (!q || hay.includes(q));
    });

    const strandKeys = ["number", "geometry", "data", "core_alg", "core_geo", "core_data", "m1", "m2"];
    const html = strandKeys
      .map((sk) => {
        const items = filtered.filter((t) => t.strand === sk);
        if (!items.length) return "";
        return `
          <div class="strand-group">
            <div class="strand-heading">${STRANDS[sk][lang]}</div>
            ${items
              .map(
                (t) => `
                <button type="button" class="topic-item ${t.id === activeId ? "is-active" : ""}" data-id="${t.id}">
                  <span class="topic-item-title">${t.short[lang]}</span>
                  <span class="topic-item-grade">${t.grade}</span>
                </button>
              `
              )
              .join("")}
          </div>
        `;
      })
      .join("");

    topicListEl.innerHTML =
      html || `<p style="font-size:0.8rem;color:var(--ink-muted);padding:0.5rem;">${lang === "yue" ? "搵唔到相關課題" : "No matching topics"}</p>`;

    topicListEl.querySelectorAll(".topic-item").forEach((btn) =>
      btn.addEventListener("click", () => {
        selectTopic(btn.dataset.id);
        sidebar.classList.remove("is-open");
        backdrop.classList.remove("is-open");
      })
    );
  }

  function renderHeaderMeta() {
    const t = getTopic();
    document.getElementById("active-grade").textContent = t.grade;
    document.getElementById("active-strand").textContent = STRANDS[t.strand][lang];
    document.getElementById("topic-title").textContent = t.title[lang];
    document.getElementById("topic-subtitle").textContent = t.subtitle[lang];
    document.getElementById("canvas-hint").textContent = t.hint[lang];
    document.getElementById("canvas-legend").innerHTML = t.legend
      .map(
        ([col, lbl]) =>
          `<span class="legend-item"><span class="legend-dot" style="background:${col}"></span>${lbl[lang]}</span>`
      )
      .join("");
  }

  function rebuildControls() {
    const v = visualizers[activeId];
    if (!v) return;
    controlsEl.innerHTML = v.controls(states[activeId], lang);
    v.bind(controlsEl, states[activeId], draw, () => {
      rebuildControls();
      draw();
    });
  }

  function renderLearningCard() {
    const t = getTopic();
    const u = UI[lang];
    const ped = (PEDAGOGY && PEDAGOGY[activeId]) || null;

    // Tabs visibility
    document.querySelectorAll(".learn-tab").forEach((b) =>
      b.classList.toggle("is-active", b.dataset.ltab === activeLearnTab)
    );
    document.getElementById("pane-hints").hidden = activeLearnTab !== "hints";
    document.getElementById("pane-quiz").hidden = activeLearnTab !== "quiz";
    document.getElementById("pane-challenge").hidden = activeLearnTab !== "challenge";

    // 1. Progressive Guided Hints (Lower-ability scaffolding)
    const hintListEl = document.getElementById("hint-list");
    const nextBtn = document.getElementById("btn-next-hint");
    const hints = ped ? ped.hints[lang] : [];
    const shown = Math.min(hintsShown[activeId] || 1, hints.length);
    hintListEl.innerHTML = hints
      .slice(0, shown)
      .map(
        (txt, i) =>
          `<li class="hint-step"><span class="hint-num">${i + 1}/${hints.length}</span><span>${txt}</span></li>`
      )
      .join("");
    if (shown >= hints.length) {
      nextBtn.textContent = u.allHints;
      nextBtn.disabled = true;
      nextBtn.style.opacity = "0.55";
    } else {
      nextBtn.textContent = `${u.nextHint} (${shown + 1}/${hints.length})`;
      nextBtn.disabled = false;
      nextBtn.style.opacity = "1";
    }

    // 2. Self-Study Quick Check
    const q = t.quiz[lang];
    const picked = quizPicked[activeId];
    const qBadge = document.getElementById("quiz-status");
    const qFb = document.getElementById("quiz-feedback");
    document.getElementById("quiz-question").textContent = q.q;

    const optsEl = document.getElementById("quiz-options");
    optsEl.innerHTML = q.opts
      .map((opt, idx) => {
        let cls = "quiz-opt";
        if (picked !== undefined) {
          if (idx === q.ans) cls += " is-correct";
          else if (idx === picked && picked !== q.ans) cls += " is-wrong";
        }
        return `<button type="button" class="${cls}" data-idx="${idx}">${opt}</button>`;
      })
      .join("");

    if (picked !== undefined) {
      const ok = picked === q.ans;
      qBadge.textContent = ok ? u.quizRight : u.quizWrong;
      qBadge.style.color = ok ? "var(--ok)" : "var(--err)";
      qFb.textContent = q.exp;
      qFb.hidden = false;
    } else {
      qBadge.textContent = "";
      qFb.hidden = true;
    }

    optsEl.querySelectorAll(".quiz-opt").forEach((btn) =>
      btn.addEventListener("click", () => {
        quizPicked[activeId] = parseInt(btn.dataset.idx, 10);
        renderLearningCard();
      })
    );

    // 3. Extension Challenge (Higher-ability stretch)
    const ch = ped ? ped.challenge[lang] : null;
    const chQ = document.getElementById("challenge-question");
    const chAns = document.getElementById("challenge-ans");
    const chBtn = document.getElementById("btn-reveal-challenge");
    if (ch) {
      chQ.textContent = ch.q;
      chAns.textContent = ch.ans;
      const open = !!challengeOpen[activeId];
      chAns.hidden = !open;
      chBtn.textContent = open ? u.hideSol : u.revealSol;
    }
  }

  function draw() {
    const v = visualizers[activeId];
    if (!v) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = core.C.bg;
    ctx.fillRect(0, 0, width, height);

    const out = v.draw(ctx, width, height, states[activeId], lang, {
      hideAns,
      demo: demoMode,
    });

    const eqMain = document.getElementById("eq-main");
    const eqSub = document.getElementById("eq-sub");
    eqMain.textContent = out.eqMain || "";
    eqSub.textContent = out.eqSub || "";
    eqMain.classList.toggle("is-masked", hideAns);
    eqSub.classList.toggle("is-masked", hideAns);

    readoutsEl.innerHTML = (out.readouts || [])
      .map(
        ([k, val]) =>
          `<div class="readout-item"><span class="readout-k">${k}</span><span class="readout-v ${hideAns ? "is-masked" : ""}">${val}</span></div>`
      )
      .join("");

    const noteEl = document.getElementById("note-text");
    noteEl.textContent = out.note || "";
    noteEl.classList.toggle("is-masked", hideAns);
  }

  function selectTopic(id) {
    activeId = id;
    syncHash();
    renderSidebar();
    renderHeaderMeta();
    rebuildControls();
    renderLearningCard();
    draw();
  }

  // Pointer dragging forwarded to active visualizer
  const getPt = (e) => {
    const r = canvas.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };
  canvas.addEventListener("pointerdown", (e) => {
    const v = visualizers[activeId];
    if (!v || !v.onDown) return;
    const target = v.onDown(getPt(e), width, height, states[activeId]);
    if (target) {
      dragTarget = target;
      canvas.setPointerCapture(e.pointerId);
    }
  });
  canvas.addEventListener("pointermove", (e) => {
    if (!dragTarget) return;
    const v = visualizers[activeId];
    if (!v || !v.onMove) return;
    v.onMove(dragTarget, getPt(e), width, height, states[activeId]);
    draw();
  });
  const endDrag = () => { dragTarget = null; };
  canvas.addEventListener("pointerup", endDrag);
  canvas.addEventListener("pointercancel", endDrag);

  // Header & Nav Controls
  document.querySelectorAll(".mode-tab").forEach((b) =>
    b.addEventListener("click", () => {
      activeView = b.dataset.view;
      renderViewMode();
    })
  );

  document.querySelectorAll(".lang-btn").forEach((b) =>
    b.addEventListener("click", () => {
      lang = b.dataset.lang;
      syncHash();
      renderUIStatic();
      renderSidebar();
      renderHeaderMeta();
      rebuildControls();
      renderLearningCard();
      if (activeView === "revision") renderRevision();
      else draw();
    })
  );

  document.querySelectorAll(".filter-chip").forEach((b) =>
    b.addEventListener("click", () => {
      trackFilter = b.dataset.track;
      renderUIStatic();
      renderSidebar();
    })
  );

  document.getElementById("topic-search").addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderSidebar();
  });

  document.getElementById("btn-hide-ans").addEventListener("click", () => {
    hideAns = !hideAns;
    renderUIStatic();
    draw();
  });

  document.getElementById("btn-demo").addEventListener("click", () => {
    demoMode = !demoMode;
    renderUIStatic();
    setTimeout(resizeCanvas, 20);
  });

  document.getElementById("btn-reset").addEventListener("click", () => {
    states[activeId] = structuredClone(visualizers[activeId].defaultState);
    delete quizPicked[activeId];
    hintsShown[activeId] = 1;
    challengeOpen[activeId] = false;
    rebuildControls();
    renderLearningCard();
    draw();
  });

  document.getElementById("btn-share").addEventListener("click", () => {
    syncHash();
    const url = window.location.href;
    const btn = document.getElementById("btn-share");
    const done = () => {
      btn.textContent = UI[lang].copied;
      setTimeout(() => { btn.textContent = UI[lang].copyLink; }, 1600);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(done).catch(() => { window.prompt("Copy link:", url); });
    } else {
      window.prompt("Copy link:", url);
    }
  });

  const goStep = (delta) => {
    const idx = TOPICS.findIndex((t) => t.id === activeId);
    selectTopic(TOPICS[(idx + delta + TOPICS.length) % TOPICS.length].id);
  };
  document.getElementById("btn-prev").addEventListener("click", () => goStep(-1));
  document.getElementById("btn-next").addEventListener("click", () => goStep(1));

  // Differentiated Learning Card Events
  document.querySelectorAll(".learn-tab").forEach((b) =>
    b.addEventListener("click", () => {
      activeLearnTab = b.dataset.ltab;
      renderLearningCard();
    })
  );
  document.getElementById("btn-next-hint").addEventListener("click", () => {
    hintsShown[activeId] = (hintsShown[activeId] || 1) + 1;
    renderLearningCard();
  });
  document.getElementById("btn-reveal-challenge").addEventListener("click", () => {
    challengeOpen[activeId] = !challengeOpen[activeId];
    renderLearningCard();
  });

  // Teacher Classroom Keyboard Shortcuts (H=Hide, D=Demo, R=Reset, Left/Right=Topics)
  window.addEventListener("keydown", (e) => {
    if (activeView === "revision") return;
    const tag = (e.target && e.target.tagName) || "";
    if (tag === "INPUT" || tag === "TEXTAREA" || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === "h" || e.key === "H") { document.getElementById("btn-hide-ans").click(); }
    else if (e.key === "d" || e.key === "D") { document.getElementById("btn-demo").click(); }
    else if (e.key === "r" || e.key === "R") { document.getElementById("btn-reset").click(); }
    else if (e.key === "ArrowLeft") { goStep(-1); }
    else if (e.key === "ArrowRight") { goStep(1); }
  });

  // Mobile sidebar drawer
  document.getElementById("btn-menu").addEventListener("click", () => {
    sidebar.classList.toggle("is-open");
    backdrop.classList.toggle("is-open");
  });
  backdrop.addEventListener("click", () => {
    sidebar.classList.remove("is-open");
    backdrop.classList.remove("is-open");
  });

  window.addEventListener("resize", resizeCanvas);

  // Boot
  renderUIStatic();
  renderSidebar();
  renderHeaderMeta();
  rebuildControls();
  renderLearningCard();
  renderViewMode();
})();
