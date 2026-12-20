/* HK Math Lab (S1–S6) — HKDSE Core: Number & Algebra (8 topics) */
(() => {
  "use strict";
  const { C, fmt, signed, clamp, roundHalf, sliderHTML, segHTML, toggleHTML, drawGrid, drawPoint, drawArrow, drawPillTag, drawMaskedTag } =
    window.HKMath.core;
  const V = window.HKMath.visualizers;

  const drawCurve = (ctx, ox, oy, sc, xMin, xMax, fn, color, lw = 2.6, dashed = false) => {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = lw;
    if (dashed) ctx.setLineDash([6, 5]);
    ctx.beginPath();
    let started = false;
    const steps = 260;
    for (let i = 0; i <= steps; i++) {
      const x = xMin + ((xMax - xMin) * i) / steps;
      const y = fn(x);
      if (!Number.isFinite(y) || Math.abs(y) > 40) { started = false; continue; }
      const px = ox + x * sc, py = oy - y * sc;
      if (!started) { ctx.moveTo(px, py); started = true; } else ctx.lineTo(px, py);
    }
    ctx.stroke();
    ctx.restore();
  };

  // ---------------------------------------------------------------------------
  // 1. Quadratic Functions & Discriminant (S4)
  // ---------------------------------------------------------------------------
  V.dse_quad = {
    defaultState: { a: 1, h: 1, k: -2, showSym: true },
    controls(s, lang) {
      return (
        sliderHTML("dq-a", lang === "yue" ? "開口 a" : "Leading coeff a", -3, 3, 0.5, s.a) +
        sliderHTML("dq-h", lang === "yue" ? "左右平移 h" : "Vertex x (h)", -4, 4, 0.5, s.h) +
        sliderHTML("dq-k", lang === "yue" ? "上下平移 k" : "Vertex y (k)", -4, 4, 0.5, s.k) +
        toggleHTML("dq-sym", lang === "yue" ? "顯示對稱軸" : "Show axis of symmetry", s.showSym)
      );
    },
    bind(el, s, redraw) {
      [["a", 1], ["h", 1], ["k", 1]].forEach(([k, d]) => {
        el.querySelector(`#dq-${k}`).addEventListener("input", (e) => {
          s[k] = parseFloat(e.target.value);
          el.querySelector(`#dq-${k}-val`).textContent = fmt(s[k], d);
          redraw();
        });
      });
      el.querySelector("#dq-sym").addEventListener("change", (e) => { s.showSym = e.target.checked; redraw(); });
    },
    draw(ctx, w, h, s, lang, opts) {
      const sc = Math.min(w / 14, h / 10), ox = w / 2, oy = h / 2 + sc * 0.5;
      const xMin = -ox / sc, xMax = (w - ox) / sc;
      drawGrid(ctx, w, h, ox, oy, sc, xMin, xMax, (oy - h) / sc, oy / sc, { demo: opts.demo });
      const b = -2 * s.a * s.h, c = s.a * s.h * s.h + s.k;
      const delta = b * b - 4 * s.a * c;
      let roots = [];
      if (Math.abs(s.a) > 1e-6) {
        if (delta > 1e-5) { const sd = Math.sqrt(delta); roots = [(-b - sd) / (2 * s.a), (-b + sd) / (2 * s.a)]; }
        else if (Math.abs(delta) <= 1e-5) roots = [-b / (2 * s.a)];
      }
      if (s.showSym && Math.abs(s.a) > 1e-6) {
        ctx.save(); ctx.setLineDash([6, 5]); ctx.strokeStyle = C.teal; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(ox + s.h * sc, 0); ctx.lineTo(ox + s.h * sc, h); ctx.stroke(); ctx.restore();
      }
      drawCurve(ctx, ox, oy, sc, xMin, xMax, (x) => s.a * (x - s.h) ** 2 + s.k, C.cobalt, opts.demo ? 3.4 : 2.8);
      if (!opts.hideAns) roots.forEach((r) => drawPoint(ctx, ox + r * sc, oy, C.coral, 6, `(${fmt(r, 2)},0)`, -20, 18, opts.demo));
      if (Math.abs(s.a) > 1e-6) drawPoint(ctx, ox + s.h * sc, oy - s.k * sc, C.teal, 7, `V(${fmt(s.h, 1)},${fmt(s.k, 1)})`, 10, s.a > 0 ? 18 : -16, opts.demo);
      drawPoint(ctx, ox, oy - c * sc, C.amber, 5, `(0,${fmt(c, 1)})`, 8, -4, opts.demo);

      const hPart = s.h === 0 ? "x²" : `(x${s.h > 0 ? " − " : " + "}${fmt(Math.abs(s.h))})²`;
      const rootTxt = Math.abs(s.a) < 1e-6 ? "Linear" : delta > 0.01 ? (lang === "yue" ? "2 實根" : "2 distinct") : Math.abs(delta) <= 0.01 ? (lang === "yue" ? "1 重根" : "1 repeated") : (lang === "yue" ? "無實根" : "No real roots");
      return {
        eqMain: Math.abs(s.a) < 1e-6 ? `y = ${fmt(s.k)}` : `y = ${fmt(s.a)}${hPart}${signed(s.k)}`,
        eqSub: Math.abs(s.a) < 1e-6 ? "a = 0 (horizontal line)" : `y = ${fmt(s.a)}x²${signed(b)}x${signed(c)}`,
        readouts: [
          [lang === "yue" ? "頂點" : "Vertex", `(${fmt(s.h, 1)}, ${fmt(s.k, 1)})`],
          [lang === "yue" ? "判別式 Δ" : "Discriminant Δ", Math.abs(s.a) < 1e-6 ? "—" : fmt(delta, 2)],
          [lang === "yue" ? "y 截距 c" : "y-intercept c", fmt(c, 1)],
          [lang === "yue" ? "實根情況" : "Roots", rootTxt],
        ],
        note:
          lang === "yue"
            ? `當 a ${s.a > 0 ? "> 0 開口向上（有最小值）" : s.a < 0 ? "< 0 開口向下（有最大值）" : "= 0 變咗直線"}；Δ = ${fmt(delta, 2)} 決定同 x 軸相交次數。`
            : `Vertex form immediately reveals V(${fmt(s.h, 1)}, ${fmt(s.k, 1)}), while Δ = b² − 4ac (${fmt(delta, 2)}) determines the number of real roots.`,
      };
    },
  };

  // ---------------------------------------------------------------------------
  // 2. Complex Numbers on Argand Plane (S4)
  // ---------------------------------------------------------------------------
  V.dse_complex = {
    defaultState: { z1: { x: 2, y: 1.5 }, z2: { x: -1, y: 2 }, op: "add" },
    controls(s, lang) {
      return segHTML(
        lang === "yue" ? "運算" : "Operation",
        "op",
        [
          ["add", "z₁ + z₂"],
          ["sub", "z₁ − z₂"],
          ["mul", "z₁ × z₂"],
          ["conj", lang === "yue" ? "共軛 z̄₁" : "Conjugate z̄₁"],
        ],
        s.op
      );
    },
    bind(el, s, redraw, rebuild) {
      el.querySelectorAll("[data-seg='op']").forEach((b) => b.addEventListener("click", () => { s.op = b.dataset.val; rebuild(); }));
    },
    onDown(pt, w, h, s) {
      const sc = Math.min(w / 12, h / 9), ox = w / 2, oy = h / 2;
      if (Math.hypot(pt.x - (ox + s.z1.x * sc), pt.y - (oy - s.z1.y * sc)) < 24) return "z1";
      if (s.op !== "conj" && Math.hypot(pt.x - (ox + s.z2.x * sc), pt.y - (oy - s.z2.y * sc)) < 24) return "z2";
      return null;
    },
    onMove(target, pt, w, h, s) {
      const sc = Math.min(w / 12, h / 9), ox = w / 2, oy = h / 2;
      s[target] = { x: clamp(roundHalf((pt.x - ox) / sc), -5, 5), y: clamp(roundHalf((oy - pt.y) / sc), -4, 4) };
    },
    draw(ctx, w, h, s, lang, opts) {
      const sc = Math.min(w / 12, h / 9), ox = w / 2, oy = h / 2;
      drawGrid(ctx, w, h, ox, oy, sc, -ox / sc, (w - ox) / sc, (oy - h) / sc, oy / sc, { demo: opts.demo });
      ctx.save();
      ctx.fillStyle = C.ink; ctx.font = '700 12px "JetBrains Mono", monospace';
      ctx.fillText("Re", w - 24, oy - 16); ctx.fillText("Im", ox + 8, 22);

      const { z1, z2 } = s;
      let res = { x: 0, y: 0 }, label = "";
      if (s.op === "add") { res = { x: z1.x + z2.x, y: z1.y + z2.y }; label = "z₁+z₂"; }
      else if (s.op === "sub") { res = { x: z1.x - z2.x, y: z1.y - z2.y }; label = "z₁−z₂"; }
      else if (s.op === "mul") { res = { x: z1.x * z2.x - z1.y * z2.y, y: z1.x * z2.y + z1.y * z2.x }; label = "z₁·z₂"; }
      else { res = { x: z1.x, y: -z1.y }; label = "z̄₁"; }

      const px = (z) => ({ x: ox + z.x * sc, y: oy - z.y * sc });
      if (s.op === "add") {
        ctx.setLineDash([5, 4]); ctx.strokeStyle = C.muted; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.moveTo(px(z1).x, px(z1).y); ctx.lineTo(px(res).x, px(res).y); ctx.lineTo(px(z2).x, px(z2).y); ctx.stroke(); ctx.setLineDash([]);
      }
      drawArrow(ctx, ox, oy, px(z1).x, px(z1).y, C.cobalt, 2.4);
      if (s.op !== "conj") drawArrow(ctx, ox, oy, px(z2).x, px(z2).y, C.coral, 2.4);
      if (!opts.hideAns) {
        drawArrow(ctx, ox, oy, px(res).x, px(res).y, C.teal, 2.8);
        drawPoint(ctx, px(res).x, px(res).y, C.teal, 7, `${label}(${fmt(res.x, 1)}${res.y >= 0 ? "+" : "−"}${fmt(Math.abs(res.y), 1)}i)`, 8, -14, opts.demo);
      }
      drawPoint(ctx, px(z1).x, px(z1).y, C.cobalt, 8, "z₁", 8, -14, opts.demo);
      if (s.op !== "conj") drawPoint(ctx, px(z2).x, px(z2).y, C.coral, 8, "z₂", 8, 16, opts.demo);
      ctx.restore();

      const cFmt = (z) => `${fmt(z.x, 1)} ${z.y >= 0 ? "+" : "−"} ${fmt(Math.abs(z.y), 1)}i`;
      const mod1 = Math.hypot(z1.x, z1.y);
      const arg1 = (Math.atan2(z1.y, z1.x) * 180) / Math.PI;
      return {
        eqMain: `z₁ = ${cFmt(z1)}`,
        eqSub: `${label} = ${cFmt(res)}`,
        readouts: [
          ["|z₁|", fmt(mod1, 2)],
          ["arg(z₁)", `${fmt(arg1, 1)}°`],
          ["|Result|", fmt(Math.hypot(res.x, res.y), 2)],
          [s.op === "mul" ? "z₁·z₂" : label, cFmt(res)],
        ],
        note:
          lang === "yue"
            ? s.op === "mul"
              ? "複數相乘會將模長相乘 (|z₁||z₂|)，輻角相加 (arg z₁ + arg z₂)！"
              : s.op === "conj"
              ? "共軛複數 z̄₁ 同 z₁ 沿實軸對稱，而 z₁·z̄₁ = |z₁|² 必定係實數。"
              : "複數加減法就同向量加減完全一樣（平行四邊形法則）！"
            : s.op === "mul"
            ? "Multiplying complex numbers multiplies their lengths (moduli) and ADDS their angles (arguments)!"
            : s.op === "conj"
            ? "The conjugate reflects across the Real axis, and z₁·z̄₁ = a² + b² is always real."
            : "Adding/subtracting complex numbers works just like 2D vector addition.",
      };
    },
  };

  // ---------------------------------------------------------------------------
  // 3. Exponential & Logarithmic Functions (S4–S5)
  // ---------------------------------------------------------------------------
  V.dse_explog = {
    defaultState: { a: 2, view: "both" },
    controls(s, lang) {
      return (
        segHTML(lang === "yue" ? "顯示圖形" : "Show Curves", "view", [
          ["exp", "y = aˣ"],
          ["log", "y = logₐx"],
          ["both", lang === "yue" ? "同時對比" : "Both"],
        ], s.view) +
        sliderHTML("el-a", lang === "yue" ? "底數 a" : "Base a", 0.3, 4, 0.1, s.a) +
        `<div class="btn-row">
          <button type="button" class="action-btn is-secondary" data-a="0.5">a = 0.5</button>
          <button type="button" class="action-btn is-secondary" data-a="2">a = 2</button>
          <button type="button" class="action-btn is-secondary" data-a="2.7">a ≈ e</button>
        </div>`
      );
    },
    bind(el, s, redraw, rebuild) {
      el.querySelectorAll("[data-seg='view']").forEach((b) => b.addEventListener("click", () => { s.view = b.dataset.val; rebuild(); }));
      el.querySelector("#el-a").addEventListener("input", (e) => {
        s.a = parseFloat(e.target.value);
        if (Math.abs(s.a - 1) < 0.05) s.a = 1.1;
        el.querySelector("#el-a-val").textContent = fmt(s.a, 1);
        redraw();
      });
      el.querySelectorAll("[data-a]").forEach((b) => b.addEventListener("click", () => { s.a = parseFloat(b.dataset.a); rebuild(); }));
    },
    draw(ctx, w, h, s, lang, opts) {
      const a = Math.abs(s.a - 1) < 0.05 ? 1.1 : s.a;
      const sc = Math.min(w / 11, h / 8.5), ox = w / 2, oy = h / 2;
      const xMin = -ox / sc, xMax = (w - ox) / sc;
      drawGrid(ctx, w, h, ox, oy, sc, xMin, xMax, (oy - h) / sc, oy / sc, { demo: opts.demo });
      if (s.view === "both") drawCurve(ctx, ox, oy, sc, xMin, xMax, (x) => x, C.teal, 1.8, true);
      if (s.view !== "log") {
        drawCurve(ctx, ox, oy, sc, xMin, xMax, (x) => Math.pow(a, x), C.cobalt, 2.8);
        drawPoint(ctx, ox, oy - sc, C.cobalt, 6, opts.hideAns ? "(0, ?)" : "(0, 1)", -50, -10, opts.demo);
      }
      if (s.view !== "exp") {
        drawCurve(ctx, ox, oy, sc, 0.01, xMax, (x) => Math.log(x) / Math.log(a), C.coral, 2.8);
        drawPoint(ctx, ox + sc, oy, C.coral, 6, opts.hideAns ? "(?, 0)" : "(1, 0)", 6, 16, opts.demo);
      }
      return {
        eqMain: s.view === "exp" ? `y = (${fmt(a, 1)})ˣ` : s.view === "log" ? `y = log_${fmt(a, 1)}(x)` : `y = (${fmt(a, 1)})ˣ  ↔  y = log_${fmt(a, 1)}(x)`,
        eqSub: a > 1 ? "Increasing (growth)" : "Decreasing (decay)",
        readouts: [
          [lang === "yue" ? "底數 a" : "Base a", fmt(a, 1)],
          [lang === "yue" ? "趨勢" : "Behavior", a > 1 ? (lang === "yue" ? "遞增" : "Growth") : (lang === "yue" ? "遞減" : "Decay")],
          [lang === "yue" ? "y=aˣ 漸近線" : "Exp asymptote", "y = 0"],
          [lang === "yue" ? "log 漸近線" : "Log asymptote", "x = 0"],
        ],
        note:
          lang === "yue"
            ? `建議先分開睇 y = aˣ 同 y = logₐx，再撳「同時對比」睇佢哋沿住 y = x 互相對稱！`
            : `Inspect y = aˣ and y = logₐx separately first, then switch to 'Both' to see their reflection across y = x.`,
      };
    },
  };

  // ---------------------------------------------------------------------------
  // 4. Remainder & Factor Theorem (S4)
  // ---------------------------------------------------------------------------
  V.dse_polyrem = {
    defaultState: { k: 1, c: 2 },
    controls(s, lang) {
      return (
        sliderHTML("pr-k", lang === "yue" ? "除數 (x − k) 嘅 k" : "Divisor k in (x − k)", -2.5, 3.5, 0.5, s.k) +
        sliderHTML("pr-c", lang === "yue" ? "常數項 c" : "Constant term c", -2, 6, 1, s.c) +
        `<div class="btn-row">
          <button type="button" class="action-btn is-secondary" data-k="-1">k = −1</button>
          <button type="button" class="action-btn is-secondary" data-k="1">k = 1</button>
          <button type="button" class="action-btn is-secondary" data-k="2">k = 2</button>
        </div>`
      );
    },
    bind(el, s, redraw, rebuild) {
      el.querySelector("#pr-k").addEventListener("input", (e) => { s.k = parseFloat(e.target.value); el.querySelector("#pr-k-val").textContent = fmt(s.k, 1); redraw(); });
      el.querySelector("#pr-c").addEventListener("input", (e) => { s.c = parseInt(e.target.value, 10); el.querySelector("#pr-c-val").textContent = s.c; redraw(); });
      el.querySelectorAll("[data-k]").forEach((b) => b.addEventListener("click", () => { s.k = parseFloat(b.dataset.k); rebuild(); }));
    },
    draw(ctx, w, h, s, lang, opts) {
      const P = (x) => x ** 3 - 2 * x ** 2 - x + s.c;
      const sc = Math.min(w / 9, h / 11), ox = w * 0.45, oy = h * 0.56;
      const xMin = -ox / sc, xMax = (w - ox) / sc;
      drawGrid(ctx, w, h, ox, oy, sc, xMin, xMax, (oy - h) / sc, oy / sc, { demo: opts.demo });
      drawCurve(ctx, ox, oy, sc, xMin, xMax, P, C.cobalt, 2.8);

      const rem = P(s.k);
      const isFactor = Math.abs(rem) < 1e-6;
      ctx.save(); ctx.setLineDash([5, 4]); ctx.strokeStyle = isFactor ? C.teal : C.coral; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(ox + s.k * sc, oy); ctx.lineTo(ox + s.k * sc, oy - rem * sc); ctx.stroke(); ctx.restore();
      if (!opts.hideAns) {
        drawPoint(ctx, ox + s.k * sc, oy - rem * sc, isFactor ? C.teal : C.coral, 8, `(${fmt(s.k, 1)}, ${fmt(rem, 2)})`, 10, -14, opts.demo);
      } else drawMaskedTag(ctx, ox + s.k * sc, oy - rem * sc - 16, "P(k)=?");

      return {
        eqMain: `P(x) = x³ − 2x² − x${signed(s.c, 0)}`,
        eqSub: `Remainder ÷ (x ${s.k >= 0 ? "−" : "+"} ${fmt(Math.abs(s.k), 1)}) = P(${fmt(s.k, 1)}) = ${fmt(rem, 2)}`,
        readouts: [
          ["k", fmt(s.k, 1)],
          [lang === "yue" ? "餘數 P(k)" : "Remainder P(k)", fmt(rem, 2)],
          [lang === "yue" ? "係唔係因式？" : "Is (x−k) factor?", isFactor ? (lang === "yue" ? "係！(P(k)=0)" : "YES! (Factor)") : (lang === "yue" ? "唔係" : "No")],
          [lang === "yue" ? "當 c=2 嘅根" : "Roots if c=2", "−1, 1, 2"],
        ],
        note:
          lang === "yue"
            ? isFactor
              ? `P(${fmt(s.k, 1)}) = 0，根據因式定理，(x ${s.k >= 0 ? "−" : "+"} ${fmt(Math.abs(s.k), 1)}) 必定可以整除 P(x)！`
              : `唔使做長除法，直接將 x = ${fmt(s.k, 1)} 代入 P(x) 就會即刻搵到餘數 ${fmt(rem, 2)}！`
            : isFactor
            ? `P(${fmt(s.k, 1)}) = 0! By the Factor Theorem, (x − ${fmt(s.k, 1)}) divides P(x) evenly.`
            : `Instead of long division, plug x = ${fmt(s.k, 1)} straight into P(x) to get remainder ${fmt(rem, 2)}.`,
      };
    },
  };

  // ---------------------------------------------------------------------------
  // 5. Variations (Direct, Inverse, Partial) (S4)
  // ---------------------------------------------------------------------------
  V.dse_variation = {
    defaultState: { type: "partial", k1: 2, k2: 1.5, xSample: 2 },
    controls(s, lang) {
      return (
        segHTML(lang === "yue" ? "變分類型" : "Variation Type", "type", [
          ["direct", lang === "yue" ? "正變 y=kx" : "Direct"],
          ["inverse", lang === "yue" ? "反變 y=k/x" : "Inverse"],
          ["sq", "y = kx²"],
          ["partial", lang === "yue" ? "部分變分" : "Partial"],
        ], s.type) +
        sliderHTML("vr-k1", "k₁", -2, 5, 0.5, s.k1) +
        (s.type === "partial" ? sliderHTML("vr-k2", "k₂", -2, 4, 0.5, s.k2) : "") +
        sliderHTML("vr-x", "Sample x", 0.5, 5, 0.5, s.xSample)
      );
    },
    bind(el, s, redraw, rebuild) {
      el.querySelectorAll("[data-seg='type']").forEach((b) => b.addEventListener("click", () => { s.type = b.dataset.val; rebuild(); }));
      [["#vr-k1", "k1"], ["#vr-k2", "k2"], ["#vr-x", "xSample"]].forEach(([sel, k]) => {
        const inp = el.querySelector(sel); if (!inp) return;
        inp.addEventListener("input", () => { s[k] = parseFloat(inp.value); el.querySelector(`${sel}-val`).textContent = fmt(s[k], 1); redraw(); });
      });
    },
    draw(ctx, w, h, s, lang, opts) {
      const sc = Math.min(w / 9, h / 11), ox = 60, oy = h - 46;
      drawGrid(ctx, w, h, ox, oy, sc, 0, (w - ox) / sc, -1, oy / sc, { demo: opts.demo });
      const fn = (x) =>
        s.type === "direct" ? s.k1 * x : s.type === "inverse" ? (s.k1 * 2) / x : s.type === "sq" ? s.k1 * 0.4 * x * x : s.k1 + s.k2 * x;
      drawCurve(ctx, ox, oy, sc, s.type === "inverse" ? 0.15 : 0, (w - ox) / sc, fn, C.cobalt, 2.8);
      const yv = fn(s.xSample);
      drawPoint(ctx, ox + s.xSample * sc, oy - yv * sc, C.coral, 7, opts.hideAns ? `(${fmt(s.xSample, 1)}, ?)` : `(${fmt(s.xSample, 1)}, ${fmt(yv, 2)})`, 10, -14, opts.demo);
      const eq = s.type === "direct" ? `y = ${fmt(s.k1, 1)}x` : s.type === "inverse" ? `y = ${fmt(s.k1 * 2, 1)} / x` : s.type === "sq" ? `y = ${fmt(s.k1 * 0.4, 2)}x²` : `y = ${fmt(s.k1, 1)}${signed(s.k2, 1)}x`;
      return {
        eqMain: eq,
        eqSub: `At x = ${fmt(s.xSample, 1)}, y = ${fmt(yv, 2)}`,
        readouts: [
          ["k₁", fmt(s.k1, 1)],
          ["y-intercept", s.type === "inverse" ? "None" : s.type === "partial" ? fmt(s.k1, 1) : "0"],
          ["x", fmt(s.xSample, 1)],
          ["y", fmt(yv, 2)],
        ],
        note:
          lang === "yue"
            ? s.type === "partial"
              ? `部分變分 y = k₁ + k₂x 多咗常數項 k₁，所以佢係直線但唔一定要經過 (0, 0)！`
              : `只要知道一組 (x, y) 就可以代公式搵出變分常數 k。`
            : s.type === "partial"
            ? `Partial variation adds a constant k₁, shifting the line off the origin (0, 0).`
            : `Substitute one known (x, y) pair to solve for the variation constant k.`,
      };
    },
  };

  // ---------------------------------------------------------------------------
  // 6. Arithmetic & Geometric Sequences (AS, GS & S∞) (S5)
  // ---------------------------------------------------------------------------
  V.dse_seq = {
    defaultState: { type: "gs", a: 12, d: 3, r: 0.65, n: 10 },
    controls(s, lang) {
      return (
        segHTML(lang === "yue" ? "數列類型" : "Sequence Type", "type", [["as", "AS (等差)"], ["gs", "GS (等比)"]], s.type) +
        sliderHTML("sq-a", lang === "yue" ? "首項 a" : "First term a", 1, 20, 1, s.a) +
        (s.type === "as"
          ? sliderHTML("sq-d", lang === "yue" ? "公差 d" : "Common diff d", -4, 6, 1, s.d)
          : sliderHTML("sq-r", lang === "yue" ? "公比 r" : "Common ratio r", -0.8, 1.4, 0.05, s.r)) +
        sliderHTML("sq-n", lang === "yue" ? "項數 n" : "Terms n", 4, 15, 1, s.n)
      );
    },
    bind(el, s, redraw, rebuild) {
      el.querySelectorAll("[data-seg='type']").forEach((b) => b.addEventListener("click", () => { s.type = b.dataset.val; rebuild(); }));
      [["#sq-a", "a", 0], ["#sq-d", "d", 0], ["#sq-r", "r", 2], ["#sq-n", "n", 0]].forEach(([sel, k, dec]) => {
        const inp = el.querySelector(sel); if (!inp) return;
        inp.addEventListener("input", () => { s[k] = parseFloat(inp.value); el.querySelector(`${sel}-val`).textContent = fmt(s[k], dec); redraw(); });
      });
    },
    draw(ctx, w, h, s, lang, opts) {
      const terms = [];
      let sum = 0;
      for (let i = 0; i < s.n; i++) {
        const t = s.type === "as" ? s.a + i * s.d : s.a * Math.pow(s.r, i);
        terms.push(t);
        sum += t;
      }
      const maxAbs = Math.max(...terms.map(Math.abs), 1);
      const padL = 48, padR = 26, padT = 36, padB = 40;
      const cw = w - padL - padR, ch = h - padT - padB;
      const zeroY = terms.some((t) => t < 0) ? padT + ch * 0.55 : padT + ch;
      const yScale = (terms.some((t) => t < 0) ? ch * 0.44 : ch * 0.9) / maxAbs;

      ctx.save();
      ctx.strokeStyle = C.axis; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(padL, zeroY); ctx.lineTo(w - padR, zeroY); ctx.stroke();
      const slot = cw / s.n;
      const bw = Math.min(34, slot * 0.68);
      terms.forEach((val, i) => {
        const x = padL + i * slot + (slot - bw) / 2;
        const bh = val * yScale;
        ctx.fillStyle = val >= 0 ? C.cobalt : C.coral;
        ctx.fillRect(x, bh >= 0 ? zeroY - bh : zeroY, bw, Math.abs(bh));
        ctx.fillStyle = C.muted; ctx.font = '500 10.5px "JetBrains Mono", monospace'; ctx.textAlign = "center";
        ctx.fillText(`T${i + 1}`, x + bw / 2, h - 18);
      });
      const conv = s.type === "gs" && Math.abs(s.r) < 1;
      const sInf = conv ? s.a / (1 - s.r) : NaN;
      if (conv && !opts.hideAns) {
        drawPillTag(ctx, w / 2, 24, `|r| < 1 ⇒ S∞ = ${fmt(sInf, 2)}  (S_${s.n} = ${fmt(sum, 2)})`, C.teal, "#f2faf8");
      }
      ctx.restore();

      const lastT = terms[terms.length - 1];
      return {
        eqMain: s.type === "as" ? `Tₙ = ${s.a} + (n−1)(${s.d})` : `Tₙ = ${s.a} × (${fmt(s.r, 2)})ⁿ⁻¹`,
        eqSub: `S_${s.n} = ${fmt(sum, 2)}${conv ? ` · S∞ = ${fmt(sInf, 2)}` : ""}`,
        readouts: [
          [`T_${s.n}`, fmt(lastT, 2)],
          [`S_${s.n}`, fmt(sum, 2)],
          ["S∞", conv ? fmt(sInf, 2) : (lang === "yue" ? "不收斂" : "Diverges")],
          [s.type === "as" ? "d" : "r", s.type === "as" ? s.d : fmt(s.r, 2)],
        ],
        note:
          lang === "yue"
            ? conv
              ? `因為 |r| = ${fmt(Math.abs(s.r), 2)} < 1，每一項愈嚟愈細，無限項總和會收斂到 S∞ = a/(1−r) = ${fmt(sInf, 2)}！`
              : s.type === "as"
              ? `等差數列每項固定增減 d = ${s.d}，所以棒形圖高度呈直線排列。`
              : `因為 |r| ≥ 1，數列唔會收斂去一個有限總和（冇 S∞）。`
            : conv
            ? `Because |r| < 1, terms shrink toward 0 and the infinite sum converges to S∞ = a/(1−r) = ${fmt(sInf, 2)}!`
            : `AS grows linearly by constant difference d; GS multiplies by ratio r and only has S∞ when |r| < 1.`,
      };
    },
  };

  // ---------------------------------------------------------------------------
  // 7. Function Transformations y = A·f(x − h) + k (S5)
  // ---------------------------------------------------------------------------
  V.dse_ftrans = {
    defaultState: { base: "quad", A: 1, h: 1, k: 1 },
    controls(s, lang) {
      return (
        segHTML(lang === "yue" ? "基本函數" : "Parent f(x)", "base", [["quad", "x²"], ["abs", "|x|"], ["sin", "sin x"]], s.base) +
        sliderHTML("ft-A", lang === "yue" ? "垂直伸縮／反射 A" : "Vertical scale A", -2, 2.5, 0.5, s.A) +
        sliderHTML("ft-h", lang === "yue" ? "左右平移 h" : "Shift right h", -3, 3, 0.5, s.h) +
        sliderHTML("ft-k", lang === "yue" ? "上下平移 k" : "Shift up k", -3, 3, 0.5, s.k)
      );
    },
    bind(el, s, redraw, rebuild) {
      el.querySelectorAll("[data-seg='base']").forEach((b) => b.addEventListener("click", () => { s.base = b.dataset.val; rebuild(); }));
      [["A", 1], ["h", 1], ["k", 1]].forEach(([k, d]) => {
        el.querySelector(`#ft-${k}`).addEventListener("input", (e) => { s[k] = parseFloat(e.target.value); el.querySelector(`#ft-${k}-val`).textContent = fmt(s[k], d); redraw(); });
      });
    },
    draw(ctx, w, h, s, lang, opts) {
      const f = (x) => (s.base === "quad" ? x * x : s.base === "abs" ? Math.abs(x) : Math.sin(x) * 2);
      const sc = Math.min(w / 12, h / 9), ox = w / 2, oy = h / 2 + sc * 0.4;
      const xMin = -ox / sc, xMax = (w - ox) / sc;
      drawGrid(ctx, w, h, ox, oy, sc, xMin, xMax, (oy - h) / sc, oy / sc, { demo: opts.demo });
      drawCurve(ctx, ox, oy, sc, xMin, xMax, f, "#9aa3b2", 2, true);
      drawCurve(ctx, ox, oy, sc, xMin, xMax, (x) => s.A * f(x - s.h) + s.k, C.cobalt, 3);
      drawPoint(ctx, ox + s.h * sc, oy - s.k * sc, C.coral, 6.5, opts.hideAns ? "(?, ?)" : `(${fmt(s.h, 1)}, ${fmt(s.k, 1)})`, 8, -14, opts.demo);
      return {
        eqMain: `y = ${fmt(s.A, 1)}·f(x${s.h >= 0 ? " − " : " + "}${fmt(Math.abs(s.h), 1)})${signed(s.k, 1)}`,
        eqSub: `f(x) = ${s.base === "quad" ? "x²" : s.base === "abs" ? "|x|" : "2 sin x"}`,
        readouts: [
          ["A (vertical)", fmt(s.A, 1)],
          ["h (right/left)", `${s.h >= 0 ? "+" : ""}${fmt(s.h, 1)}`],
          ["k (up/down)", `${s.k >= 0 ? "+" : ""}${fmt(s.k, 1)}`],
          [lang === "yue" ? "上下倒轉?" : "Reflected?", s.A < 0 ? (lang === "yue" ? "係 (沿 x 軸)" : "Yes (x-axis)") : (lang === "yue" ? "否" : "No")],
        ],
        note:
          lang === "yue"
            ? `記口訣：「括號入面反方向（x−h 向右），括號出面正方向（+k 向上）」，A < 0 會沿 x 軸上下倒轉。`
            : `Rule of thumb: inside brackets flips (x − h shifts RIGHT); outside stays normal (+k shifts UP); A < 0 reflects vertically.`,
      };
    },
  };

  // ---------------------------------------------------------------------------
  // 8. Linear Programming (Feasible Region + Sweeping Objective Line) (S5–S6)
  // ---------------------------------------------------------------------------
  V.dse_linprog = {
    defaultState: { P: 12, obj: "2,1" },
    controls(s, lang) {
      return (
        segHTML(lang === "yue" ? "目標函數 P" : "Objective P", "obj", [["2,1", "2x + y"], ["1,1", "x + y"], ["1,3", "x + 3y"]], s.obj) +
        sliderHTML("lp-p", lang === "yue" ? "掃描目標值 P" : "Sweep P value", 0, 22, 0.5, s.P)
      );
    },
    bind(el, s, redraw, rebuild) {
      el.querySelectorAll("[data-seg='obj']").forEach((b) => b.addEventListener("click", () => { s.obj = b.dataset.val; rebuild(); }));
      el.querySelector("#lp-p").addEventListener("input", (e) => { s.P = parseFloat(e.target.value); el.querySelector("#lp-p-val").textContent = fmt(s.P, 1); redraw(); });
    },
    draw(ctx, w, h, s, lang, opts) {
      // Feasible region: x>=0, y>=0, x+y<=7, x<=5, y<=5
      // Vertices: (0,0), (5,0), (5,2), (2,5), (0,5)
      const verts = [{ x: 0, y: 0 }, { x: 5, y: 0 }, { x: 5, y: 2 }, { x: 2, y: 5 }, { x: 0, y: 5 }];
      const [cx, cy] = s.obj.split(",").map(Number);
      let bestV = verts[0], bestP = -Infinity;
      verts.forEach((v) => { const pv = cx * v.x + cy * v.y; if (pv > bestP) { bestP = pv; bestV = v; } });

      const sc = Math.min(w / 9.5, h / 8.5), ox = 64, oy = h - 48;
      drawGrid(ctx, w, h, ox, oy, sc, -0.5, 8, -0.5, 7, { demo: opts.demo });
      ctx.save();
      ctx.beginPath();
      verts.forEach((v, i) => { const px = ox + v.x * sc, py = oy - v.y * sc; if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py); });
      ctx.closePath();
      ctx.fillStyle = C.cobaltSoft; ctx.fill();
      ctx.strokeStyle = C.cobalt; ctx.lineWidth = 2.4; ctx.stroke();

      // Objective line cx*x + cy*y = P
      const yAt0 = s.P / cy;
      const xAt0 = s.P / cx;
      ctx.setLineDash([7, 5]); ctx.strokeStyle = C.coral; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.moveTo(ox, oy - yAt0 * sc); ctx.lineTo(ox + xAt0 * sc, oy); ctx.stroke(); ctx.setLineDash([]);

      verts.forEach((v) => drawPoint(ctx, ox + v.x * sc, oy - v.y * sc, v === bestV && !opts.hideAns ? C.teal : C.cobalt, v === bestV ? 7.5 : 5, `(${v.x},${v.y})`, 6, -12, opts.demo));
      if (!opts.hideAns) drawPillTag(ctx, w - 120, 32, `Max P = ${bestP} @ (${bestV.x},${bestV.y})`, C.teal, "#f2faf8");
      ctx.restore();

      return {
        eqMain: `Maximize P = ${cx}x + ${cy}y`,
        eqSub: `Constraints: x+y≤7, x≤5, y≤5, x,y≥0`,
        readouts: [
          [lang === "yue" ? "當前直線 P" : "Sweep P", fmt(s.P, 1)],
          [lang === "yue" ? "最大 P 值" : "Max P", bestP],
          [lang === "yue" ? "最佳頂點" : "Best Vertex", `(${bestV.x}, ${bestV.y})`],
          [lang === "yue" ? "頂點數" : "Vertices", verts.length],
        ],
        note:
          lang === "yue"
            ? `向右上方平移目標線 P = ${cx}x + ${cy}y，最後離開藍色可行區域嘅頂點 (${bestV.x}, ${bestV.y}) 就係最大值 (${bestP})！`
            : `Slide P upward until the red line just leaves the blue feasible region — the last corner (${bestV.x}, ${bestV.y}) maximizes P = ${bestP}!`,
      };
    },
  };
})();
