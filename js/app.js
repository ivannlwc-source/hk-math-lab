/* HK Math Lab (S1–S3) — Main App Controller */
(() => {
  "use strict";

  const { TOPICS, STRANDS, UI, visualizers, core } = window.HKMath;

  let lang = "en";
  let activeId = TOPICS[0].id;
  let trackFilter = "all";
  let searchQuery = "";
  let demoMode = false;
  let hideAns = false;
  let dragTarget = null;
  const states = {};
  const quizPicked = {};

  TOPICS.forEach((t) => {
    const v = visualizers[t.id];
    if (v) states[t.id] = structuredClone(v.defaultState);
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

  let width = 800;
  let height = 500;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  function getTopic() {
    return TOPICS.find((t) => t.id === activeId) || TOPICS[0];
  }

  function resizeCanvas() {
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

  function renderQuiz() {
    const t = getTopic();
    const u = UI[lang];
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
        renderQuiz();
      })
    );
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
    renderSidebar();
    renderHeaderMeta();
    rebuildControls();
    renderQuiz();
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
  document.querySelectorAll(".lang-btn").forEach((b) =>
    b.addEventListener("click", () => {
      lang = b.dataset.lang;
      renderUIStatic();
      renderSidebar();
      renderHeaderMeta();
      rebuildControls();
      renderQuiz();
      draw();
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
    rebuildControls();
    renderQuiz();
    draw();
  });

  document.getElementById("btn-prev").addEventListener("click", () => {
    const idx = TOPICS.findIndex((t) => t.id === activeId);
    selectTopic(TOPICS[(idx - 1 + TOPICS.length) % TOPICS.length].id);
  });

  document.getElementById("btn-next").addEventListener("click", () => {
    const idx = TOPICS.findIndex((t) => t.id === activeId);
    selectTopic(TOPICS[(idx + 1) % TOPICS.length].id);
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
  renderQuiz();
  resizeCanvas();
})();
