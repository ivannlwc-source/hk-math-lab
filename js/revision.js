/* HK Math Lab — Half-Yearly Exam Revision Hub Controller (window.HKMath.revision)
   Renders 3 Junior Exam Topics (Laws of Indices, Change of Subject, Factorization)
   with signature Red & Green box highlights, progressive worked examples, and mini-drills. */

window.HKMath = window.HKMath || {};

window.HKMath.revision = (() => {
  "use strict";

  let activeRevId = "indices";
  const stepCounts = {}; // key: `${revId}_${exIdx}` -> steps shown
  const drillAnswers = {}; // key: `${revId}_${qIdx}` -> picked option index

  const COPY = {
    en: {
      eyebrow: "Junior Secondary · Pre-Exam Sprint",
      heading: "Half-Yearly Exam Revision Hub",
      lead: "Focused cheat sheets, Red vs Green exam traps, step-by-step worked examples, and mini-drills.",
      openViz: "Open Visualizer →",
      copyLink: "Copy Revision Link",
      copied: "Copied!",
      secRules: "1. Core Rules & Strategy Cheat Sheet",
      secRulesSub: "Everything you need at a glance (green = keep / positive, red = target / watch sign)",
      secTraps: "2. Exam Traps — Red Box (Don't) vs Green Box (Do)",
      secTrapsSub: "The 4 most common mistakes students lose marks on",
      wrongTag: "✗ Common Trap",
      rightTag: "✓ Correct Method",
      secExamples: "3. Graded Worked Examples (Step by Step)",
      secExamplesSub: "Try each line yourself before clicking Reveal Next Step",
      nextStep: "Reveal Next Step",
      allShown: "Reset Steps",
      showAll: "Show All",
      secDrill: "4. Exam Mini-Drill (Instant Check)",
      resetDrill: "Reset Drill",
      score: "Score",
    },
    yue: {
      eyebrow: "初中數學 · 考前精讀",
      heading: "期中試考前溫習專區",
      lead: "濃縮必背公式、紅綠框常見陷阱對比、分級例題逐步拆解同考前快測。",
      openViz: "打開互動圖表 →",
      copyLink: "複製溫習連結",
      copied: "已複製！",
      secRules: "1. 必背公式與解題步驟（一覽表）",
      secRulesSub: "綠框＝保留／正數／答案，紅框＝目標主項／負號／小心位",
      secTraps: "2. 考試陷阱對比 — 紅框（常見錯）vs 綠框（正確做）",
      secTrapsSub: "同學最易失分嘅 4 大地雷",
      wrongTag: "✗ 常見錯誤",
      rightTag: "✓ 正確寫法",
      secExamples: "3. 分級例題逐步拆解（基礎 → 必考 → 進階）",
      secExamplesSub: "先自己試寫下一步，再撳掣對答案！",
      nextStep: "睇下一步",
      allShown: "收起步驟",
      showAll: "全部顯示",
      secDrill: "4. 考前快測（即時核對）",
      resetDrill: "重做快測",
      score: "得分",
    },
  };

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  // Convert [[g:...]] and [[r:...]] tokens into Green and Red highlight boxes
  function formatBoxes(str) {
    return esc(str)
      .replace(/\[\[g:([^\]]+)\]\]/g, '<span class="tok-g">$1</span>')
      .replace(/\[\[r:([^\]]+)\]\]/g, '<span class="tok-r">$1</span>');
  }

  function getActiveId() {
    return activeRevId;
  }

  function setActiveId(id) {
    const list = window.HKMath.REVISION || [];
    if (list.some((r) => r.id === id)) activeRevId = id;
  }

  function render(container, lang, callbacks) {
    const list = window.HKMath.REVISION || [];
    const item = list.find((r) => r.id === activeRevId) || list[0];
    if (!item || !container) return;
    const c = COPY[lang] || COPY.en;

    // Tally mini-drill score for current topic
    let correctCount = 0;
    let answeredCount = 0;
    item.drill.forEach((q, qi) => {
      const picked = drillAnswers[`${item.id}_${qi}`];
      if (picked !== undefined) {
        answeredCount++;
        if (picked === q.ans) correctCount++;
      }
    });

    container.innerHTML = `
      <div class="rev-banner">
        <div class="rev-banner-copy">
          <span class="tag-grade">${c.eyebrow}</span>
          <h1>${c.heading}</h1>
          <p>${c.lead}</p>
        </div>
        <div class="rev-banner-actions">
          <button type="button" class="ghost-btn" id="rev-copy-link">${c.copyLink}</button>
          <button type="button" class="action-btn" id="rev-open-viz">${c.openViz}</button>
        </div>
      </div>

      <div class="rev-topic-tabs" role="tablist" aria-label="Revision topics">
        ${list
          .map(
            (r, idx) => `
            <button type="button" role="tab" class="rev-topic-btn ${r.id === item.id ? "is-active" : ""}" data-rev="${r.id}">
              <span class="rev-topic-num">0${idx + 1} · ${r.badge[lang]}</span>
              <span class="rev-topic-name">${r.title[lang]}</span>
            </button>
          `
          )
          .join("")}
      </div>

      <!-- 1. Cheat Sheet Rules -->
      <article class="rev-card">
        <div class="rev-card-head">
          <div>
            <h2>${c.secRules} — ${item.title[lang]}</h2>
            <span class="rev-card-sub">${c.secRulesSub}</span>
          </div>
        </div>
        <div class="rev-rules-grid">
          ${item.rules
            .map(
              (r) => `
              <div class="rev-rule-item">
                <span class="rev-rule-name">${esc(r.name[lang])}</span>
                <div class="rev-rule-formula">${formatBoxes(r.formula)}</div>
                <span class="rev-rule-note">${esc(r.note[lang])}</span>
              </div>
            `
            )
            .join("")}
        </div>
      </article>

      <!-- 2. Red Box vs Green Box Common Exam Traps -->
      <article class="rev-card">
        <div class="rev-card-head">
          <div>
            <h2>${c.secTraps}</h2>
            <span class="rev-card-sub">${c.secTrapsSub}</span>
          </div>
        </div>
        <div class="rev-traps-grid">
          ${item.traps
            .map(
              (tr) => `
              <div class="rev-trap-card">
                <div class="rev-pair">
                  <div class="rev-box-red">
                    <span class="rev-box-tag">${c.wrongTag}</span>
                    <div class="rev-box-math">${esc(tr.wrong)}</div>
                  </div>
                  <div class="rev-box-green">
                    <span class="rev-box-tag">${c.rightTag}</span>
                    <div class="rev-box-math">${esc(tr.right)}</div>
                  </div>
                </div>
                <p class="rev-trap-why">${esc(tr.why[lang])}</p>
              </div>
            `
            )
            .join("")}
        </div>
      </article>

      <!-- 3. Step-by-Step Worked Examples -->
      <article class="rev-card">
        <div class="rev-card-head">
          <div>
            <h2>${c.secExamples}</h2>
            <span class="rev-card-sub">${c.secExamplesSub}</span>
          </div>
          <button type="button" class="ghost-btn" id="rev-show-all-steps">${c.showAll}</button>
        </div>
        <div class="rev-examples-list">
          ${item.examples
            .map((ex, ei) => {
              const key = `${item.id}_${ei}`;
              const shown = stepCounts[key] === undefined ? 1 : stepCounts[key];
              const total = ex.steps.length;
              return `
                <div class="rev-ex-card">
                  <span class="rev-ex-lvl">${esc(ex.level[lang])}</span>
                  <p class="rev-ex-prompt">${esc(ex.prompt[lang])}</p>
                  <div class="rev-ex-expr">${esc(ex.expr)}</div>
                  <div class="rev-steps">
                    ${ex.steps
                      .slice(0, shown)
                      .map(
                        (st, si) => `
                        <div class="rev-step-box">
                          <div class="rev-step-math">${formatBoxes(st.math)}</div>
                          <div class="rev-step-exp">${si + 1}. ${esc(st.explain[lang])}</div>
                        </div>
                      `
                      )
                      .join("")}
                  </div>
                  <button type="button" class="action-btn is-secondary" data-ex-step="${ei}">
                    ${shown < total ? `${c.nextStep} (${shown + 1}/${total})` : c.allShown}
                  </button>
                </div>
              `;
            })
            .join("")}
        </div>
      </article>

      <!-- 4. Exam Mini-Drill -->
      <article class="rev-card">
        <div class="rev-card-head">
          <h2>${c.secDrill}</h2>
          <div style="display:flex;align-items:center;gap:0.5rem;">
            <span class="rev-score-pill">${c.score}: ${correctCount} / ${item.drill.length}</span>
            <button type="button" class="ghost-btn" id="rev-reset-drill">${c.resetDrill}</button>
          </div>
        </div>
        <div class="rev-drill-grid">
          ${item.drill
            .map((dq, qi) => {
              const picked = drillAnswers[`${item.id}_${qi}`];
              const isRight = picked !== undefined && picked === dq.ans;
              return `
                <div class="rev-drill-item">
                  <p class="rev-drill-q">Q${qi + 1}. ${esc(dq.q[lang])}</p>
                  <div class="rev-drill-opts">
                    ${dq.opts
                      .map((opt, oi) => {
                        let cls = "rev-drill-opt";
                        if (picked !== undefined) {
                          if (oi === dq.ans) cls += " is-correct";
                          else if (oi === picked && picked !== dq.ans) cls += " is-wrong";
                        }
                        return `<button type="button" class="${cls}" data-dq="${qi}" data-opt="${oi}">${esc(opt)}</button>`;
                      })
                      .join("")}
                  </div>
                  ${
                    picked !== undefined
                      ? `<p class="rev-drill-fb ${isRight ? "is-green" : "is-red"}">${isRight ? "✓ " : "✗ "}${esc(dq.exp[lang])}</p>`
                      : ""
                  }
                </div>
              `;
            })
            .join("")}
        </div>
      </article>
    `;

    // Bind events
    container.querySelectorAll("[data-rev]").forEach((btn) =>
      btn.addEventListener("click", () => {
        activeRevId = btn.dataset.rev;
        if (callbacks && callbacks.onChangeTopic) callbacks.onChangeTopic(activeRevId);
        render(container, lang, callbacks);
      })
    );

    container.querySelectorAll("[data-ex-step]").forEach((btn) =>
      btn.addEventListener("click", () => {
        const ei = parseInt(btn.dataset.exStep, 10);
        const key = `${item.id}_${ei}`;
        const cur = stepCounts[key] === undefined ? 1 : stepCounts[key];
        const total = item.examples[ei].steps.length;
        stepCounts[key] = cur < total ? cur + 1 : 0;
        render(container, lang, callbacks);
      })
    );

    container.querySelector("#rev-show-all-steps").addEventListener("click", () => {
      item.examples.forEach((ex, ei) => {
        stepCounts[`${item.id}_${ei}`] = ex.steps.length;
      });
      render(container, lang, callbacks);
    });

    container.querySelectorAll("[data-dq]").forEach((btn) =>
      btn.addEventListener("click", () => {
        const qi = parseInt(btn.dataset.dq, 10);
        const oi = parseInt(btn.dataset.opt, 10);
        drillAnswers[`${item.id}_${qi}`] = oi;
        render(container, lang, callbacks);
      })
    );

    container.querySelector("#rev-reset-drill").addEventListener("click", () => {
      item.drill.forEach((_, qi) => delete drillAnswers[`${item.id}_${qi}`]);
      render(container, lang, callbacks);
    });

    container.querySelector("#rev-open-viz").addEventListener("click", () => {
      if (callbacks && callbacks.onOpenVisualizer) callbacks.onOpenVisualizer(item.vizId);
    });

    container.querySelector("#rev-copy-link").addEventListener("click", () => {
      if (callbacks && callbacks.onCopyLink) {
        callbacks.onCopyLink(container.querySelector("#rev-copy-link"), c.copyLink, c.copied);
      }
    });
  }

  return { render, getActiveId, setActiveId, formatBoxes };
})();
