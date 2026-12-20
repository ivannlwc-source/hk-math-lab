/* HK Math Lab (S1–S6) — Extended Part M2: Algebra & Calculus (5 topics) */
(() => {
  "use strict";
  const { C, fmt, signed, clamp, roundHalf, sliderHTML, segHTML, drawGrid, drawPoint, drawArrow, drawPillTag, drawMaskedTag, drawPanelFrame, drawSubGrid } =
    window.HKMath.core;
  const V = window.HKMath.visualizers;

  // ---------------------------------------------------------------------------
  // M2-1. Limits & Differentiation from First Principles
  // ---------------------------------------------------------------------------
  V.m2_limit = {
    defaultState: { mode: "secant", h: 1.2, x: 0.8 },
    controls(s, lang) {
      return (
        segHTML(lang === "yue" ? "模式" : "Mode", "mode", [["secant", lang === "yue" ? "第一原理割線" : "1st Principles"], ["sinc", "sin(x) / x"]], s.mode) +
        (s.mode === "secant"
          ? sliderHTML("m2l-h", "h → 0", 0.05, 2.0, 0.05, s.h)
          : sliderHTML("m2l-x", "x → 0 (rad)", 0.05, 3.0, 0.05, s.x))
      );
    },
    bind(el, s, redraw, rebuild) {
      el.querySelectorAll("[data-seg='mode']").forEach((b) => b.addEventListener("click", () => { s.mode = b.dataset.val; rebuild(); }));
      const hInp = el.querySelector("#m2l-h");
      if (hInp) hInp.addEventListener("input", () => { s.h = parseFloat(hInp.value); el.querySelector("#m2l-h-val").textContent = fmt(s.h, 2); redraw(); });
      const xInp = el.querySelector("#m2l-x");
      if (xInp) xInp.addEventListener("input", () => { s.x = parseFloat(xInp.value); el.querySelector("#m2l-x-val").textContent = fmt(s.x, 2); redraw(); });
    },
    draw(ctx, w, h, s, lang, opts) {
      if (s.mode === "secant") {
        const f = (x) => 0.4 * x * x;
        const x0 = 1.2;
        const y0 = f(x0), y1 = f(x0 + s.h);
        const secM = (y1 - y0) / s.h;
        const exactM = 0.8 * x0;
        const sc = Math.min(w / 6, h / 6), ox = w * 0.25, oy = h * 0.8;
        drawGrid(ctx, w, h, ox, oy, sc, -1, 5, -0.5, 5, { demo: opts.demo });
        ctx.save();
        ctx.strokeStyle = C.cobalt; ctx.lineWidth = 2.8; ctx.beginPath();
        for (let x = -0.8; x <= 4.2; x += 0.05) {
          const px = ox + x * sc, py = oy - f(x) * sc;
          if (x === -0.8) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.stroke();
        // Exact tangent
        ctx.setLineDash([6, 4]); ctx.strokeStyle = C.teal; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(ox + (x0 - 1.5) * sc, oy - (y0 - 1.5 * exactM) * sc); ctx.lineTo(ox + (x0 + 2.5) * sc, oy - (y0 + 2.5 * exactM) * sc); ctx.stroke(); ctx.setLineDash([]);
        // Secant line
        ctx.strokeStyle = C.coral; ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.moveTo(ox + (x0 - 1) * sc, oy - (y0 - secM) * sc); ctx.lineTo(ox + (x0 + s.h + 1) * sc, oy - (y1 + secM) * sc); ctx.stroke();
        ctx.restore();
        drawPoint(ctx, ox + x0 * sc, oy - y0 * sc, C.cobalt, 7, "P", -16, 16, opts.demo);
        drawPoint(ctx, ox + (x0 + s.h) * sc, oy - y1 * sc, C.coral, 7, "Q(x₀+h)", 8, -14, opts.demo);
        if (opts.hideAns) drawMaskedTag(ctx, w / 2, 30, "slope = ?");
        else drawPillTag(ctx, w / 2, 30, `Secant = ${fmt(secM, 3)}  →  Tangent = ${fmt(exactM, 3)}`, C.teal, "#f2faf8");
        return {
          eqMain: `[f(x₀ + h) − f(x₀)] / h = ${fmt(secM, 3)}`,
          eqSub: `Exact limit f′(1.2) = ${fmt(exactM, 3)}`,
          readouts: [
            ["h", fmt(s.h, 2)],
            [lang === "yue" ? "割線斜率" : "Secant slope", fmt(secM, 3)],
            [lang === "yue" ? "精確切線斜率" : "Exact f′(x₀)", fmt(exactM, 3)],
            [lang === "yue" ? "差距" : "Gap", fmt(Math.abs(secM - exactM), 3)],
          ],
          note:
            lang === "yue"
              ? `將 h 拉到 0.05，紅點 Q 貼近 P，割線斜率 ${fmt(secM, 3)} 幾乎等於精確導數 ${fmt(exactM, 3)}！`
              : `Shrink h toward 0 and watch point Q slide into P — the secant slope converges cleanly to ${fmt(exactM, 3)}!`,
        };
      } else {
        const sc = Math.min(w / 10, h / 2.2), ox = w / 2, oy = h * 0.72;
        drawGrid(ctx, w, h, ox, oy, sc * 0.85, -4, 4, -0.5, 1.4, { demo: opts.demo });
        const sinc = (x) => (Math.abs(x) < 1e-4 ? 1 : Math.sin(x) / x);
        ctx.save(); ctx.strokeStyle = C.cobalt; ctx.lineWidth = 2.8; ctx.beginPath();
        for (let x = -4; x <= 4; x += 0.06) {
          const px = ox + x * sc * 0.85, py = oy - sinc(x) * sc * 0.85;
          if (x === -4) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.stroke(); ctx.restore();
        const val = sinc(s.x);
        drawPoint(ctx, ox + s.x * sc * 0.85, oy - val * sc * 0.85, C.coral, 7, opts.hideAns ? "P" : `(${fmt(s.x, 2)}, ${fmt(val, 4)})`, 10, -14, opts.demo);
        drawPoint(ctx, ox, oy - sc * 0.85, C.teal, 6, opts.hideAns ? "limit = ?" : "limit = 1", 10, -12, opts.demo);
        return {
          eqMain: `lim (x → 0) sin(x) / x = 1`,
          eqSub: `At x = ${fmt(s.x, 2)} rad: sin(x)/x = ${fmt(val, 5)}`,
          readouts: [
            ["x (rad)", fmt(s.x, 2)],
            ["sin(x) / x", fmt(val, 5)],
            ["Limit", "1"],
            ["Error", fmt(1 - val, 5)],
          ],
          note:
            lang === "yue"
              ? `記住 x 必須用「弧度 (radian)」計算，lim(x→0) sin(x)/x 先會等於 1！`
              : `Essential M2 limit (in radians!): as x → 0, sin(x)/x approaches 1 smoothly from below.`,
        };
      }
    },
  };

  // ---------------------------------------------------------------------------
  // M2-2. Chain & Product Rule (2 Synchronized Stacked Figures: f(x) & f'(x))
  // ---------------------------------------------------------------------------
  V.m2_chain = {
    defaultState: { fn: "sin", k: 2, x0: 0.7 },
    controls(s, lang) {
      return (
        segHTML(lang === "yue" ? "函數" : "Function f(x)", "fn", [["sin", "sin(kx)"], ["exp", "e^(0.5kx)"], ["prod", "x·e^(−0.5x)"]], s.fn) +
        (s.fn !== "prod" ? sliderHTML("m2c-k", "k", 0.5, 3, 0.5, s.k) : "") +
        sliderHTML("m2c-x", "x₀", -1.5, 2.5, 0.1, s.x0)
      );
    },
    bind(el, s, redraw, rebuild) {
      el.querySelectorAll("[data-seg='fn']").forEach((b) => b.addEventListener("click", () => { s.fn = b.dataset.val; rebuild(); }));
      const kInp = el.querySelector("#m2c-k");
      if (kInp) kInp.addEventListener("input", () => { s.k = parseFloat(kInp.value); el.querySelector("#m2c-k-val").textContent = fmt(s.k, 1); redraw(); });
      el.querySelector("#m2c-x").addEventListener("input", (e) => { s.x0 = parseFloat(e.target.value); el.querySelector("#m2c-x-val").textContent = fmt(s.x0, 1); redraw(); });
    },
    draw(ctx, w, h, s, lang, opts) {
      const f = (x) => s.fn === "sin" ? Math.sin(s.k * x) : s.fn === "exp" ? Math.exp(0.5 * s.k * x) : x * Math.exp(-0.5 * x);
      const fp = (x) => s.fn === "sin" ? s.k * Math.cos(s.k * x) : s.fn === "exp" ? 0.5 * s.k * Math.exp(0.5 * s.k * x) : (1 - 0.5 * x) * Math.exp(-0.5 * x);
      const fTitle = s.fn === "sin" ? `sin(${fmt(s.k, 1)}x)` : s.fn === "exp" ? `e^(${fmt(0.5 * s.k, 2)}x)` : "x·e^(−0.5x)";

      const pad = 10, gap = 10, panelH = (h - pad * 2 - gap) / 2;
      const r1 = drawPanelFrame(ctx, pad, pad, w - pad * 2, panelH, lang === "yue" ? `圖 1：原函數 y = ${fTitle} 與切線` : `Fig 1: Original y = ${fTitle} & Tangent`, C.cobalt);
      const r2 = drawPanelFrame(ctx, pad, pad + panelH + gap, w - pad * 2, panelH, lang === "yue" ? "圖 2：導函數 y = f′(x)" : "Fig 2: Derivative y = f′(x)", C.teal);

      const xMin = -2.2, xMax = 3.2;
      const scX = r1.w / (xMax - xMin);
      const ox = r1.x + (-xMin) * scX;

      const ySpan1 = s.fn === "exp" ? 6 : 3.2;
      const ySpan2 = s.fn === "sin" ? Math.max(3.5, s.k * 2.5) : s.fn === "exp" ? 6 : 3;
      const oy1 = s.fn === "exp" ? r1.y + r1.h * 0.82 : r1.y + r1.h * 0.52;
      const oy2 = s.fn === "exp" ? r2.y + r2.h * 0.82 : r2.y + r2.h * 0.52;
      const scY1 = r1.h / ySpan1, scY2 = r2.h / ySpan2;

      drawSubGrid(ctx, r1, ox, oy1, scX, scY1, xMin, xMax, -3, 5);
      drawSubGrid(ctx, r2, ox, oy2, scX, scY2, xMin, xMax, -4, 5);

      const plotIn = (rect, oy, scY, fn, col) => {
        ctx.save(); ctx.beginPath(); ctx.rect(rect.x, rect.y, rect.w, rect.h); ctx.clip();
        ctx.strokeStyle = col; ctx.lineWidth = opts.demo ? 3.2 : 2.6;
        ctx.beginPath(); let st = false;
        for (let i = 0; i <= 200; i++) {
          const x = xMin + ((xMax - xMin) * i) / 200;
          const y = fn(x); if (Math.abs(y) > 25) { st = false; continue; }
          if (!st) { ctx.moveTo(ox + x * scX, oy - y * scY); st = true; } else ctx.lineTo(ox + x * scX, oy - y * scY);
        }
        ctx.stroke(); ctx.restore();
      };
      plotIn(r1, oy1, scY1, f, C.cobalt);
      plotIn(r2, oy2, scY2, fp, C.teal);

      const y0 = f(s.x0), m0 = fp(s.x0);
      const xPx = ox + s.x0 * scX;

      // Sync vertical dashed connector
      ctx.save(); ctx.setLineDash([5, 4]); ctx.strokeStyle = C.coral; ctx.globalAlpha = 0.65; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(xPx, r1.y); ctx.lineTo(xPx, r2.y + r2.h); ctx.stroke(); ctx.restore();

      // Tangent segment inside Fig 1
      ctx.save(); ctx.beginPath(); ctx.rect(r1.x, r1.y, r1.w, r1.h); ctx.clip();
      ctx.strokeStyle = C.coral; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(ox + (s.x0 - 0.75) * scX, oy1 - (y0 - 0.75 * m0) * scY1); ctx.lineTo(ox + (s.x0 + 0.75) * scX, oy1 - (y0 + 0.75 * m0) * scY1); ctx.stroke(); ctx.restore();

      drawPoint(ctx, xPx, clamp(oy1 - y0 * scY1, r1.y + 8, r1.y + r1.h - 8), C.coral, 7, opts.hideAns ? "P" : `f=${fmt(y0, 2)}`, 10, -10, opts.demo);
      if (opts.hideAns) drawMaskedTag(ctx, xPx + 22, clamp(oy2 - m0 * scY2, r2.y + 18, r2.y + r2.h - 18), "f′=?");
      else drawPoint(ctx, xPx, clamp(oy2 - m0 * scY2, r2.y + 8, r2.y + r2.h - 8), C.teal, 7, `f′=${fmt(m0, 2)}`, 10, -10, opts.demo);

      const eqM = s.fn === "sin" ? `d/dx [sin(${fmt(s.k, 1)}x)] = ${fmt(s.k, 1)} cos(${fmt(s.k, 1)}x)` : s.fn === "exp" ? `d/dx [e^(${fmt(0.5 * s.k, 2)}x)] = ${fmt(0.5 * s.k, 2)} e^(${fmt(0.5 * s.k, 2)}x)` : `d/dx [x·e^(−0.5x)] = (1 − 0.5x)e^(−0.5x)`;
      return {
        eqMain: eqM,
        eqSub: `At x₀ = ${fmt(s.x0, 1)}: f = ${fmt(y0, 2)}, f′ = ${fmt(m0, 2)}`,
        readouts: [
          ["f(x₀)", fmt(y0, 2)],
          ["f′(x₀)", fmt(m0, 2)],
          [lang === "yue" ? "法則" : "Rule", s.fn === "prod" ? "Product Rule" : "Chain Rule"],
        ],
        note:
          lang === "yue"
            ? `上下兩個圖垂直對齊：圖 1 紅線切線斜率幾多，下面圖 2 綠點嘅高度 f′(x₀) 就係幾多！`
            : `Both figures align at x₀: the slope of the coral tangent in Fig 1 equals the exact height of the teal point in Fig 2!`,
      };
    },
  };

  // ---------------------------------------------------------------------------
  // M2-3. Volume of Revolution (Disk Method)
  // ---------------------------------------------------------------------------
  V.m2_vol_rev = {
    defaultState: { shape: "sqrt", b: 4 },
    controls(s, lang) {
      return (
        segHTML(lang === "yue" ? "旋轉曲線" : "Profile y = f(x)", "shape", [["sqrt", "√x"], ["line", "0.5x"], ["parab", "0.18x²"]], s.shape) +
        sliderHTML("vr-b", lang === "yue" ? "上限 b" : "Upper bound b", 1, 4.5, 0.5, s.b)
      );
    },
    bind(el, s, redraw, rebuild) {
      el.querySelectorAll("[data-seg='shape']").forEach((b) => b.addEventListener("click", () => { s.shape = b.dataset.val; rebuild(); }));
      el.querySelector("#vr-b").addEventListener("input", (e) => { s.b = parseFloat(e.target.value); el.querySelector("#vr-b-val").textContent = fmt(s.b, 1); redraw(); });
    },
    draw(ctx, w, h, s, lang, opts) {
      const f = (x) => s.shape === "sqrt" ? Math.sqrt(x) : s.shape === "line" ? 0.5 * x : 0.18 * x * x;
      const volOverPi = s.shape === "sqrt" ? (s.b * s.b) / 2 : s.shape === "line" ? (0.25 * s.b ** 3) / 3 : (0.0324 * s.b ** 5) / 5;
      const vol = Math.PI * volOverPi;

      const ox = 72, oy = h * 0.52;
      const scX = (w - 140) / 5, scY = (h * 0.34) / Math.max(f(4.5), 2.5);
      ctx.save();
      // Axis of revolution (x-axis)
      ctx.setLineDash([6, 4]); ctx.strokeStyle = C.axis; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(ox - 20, oy); ctx.lineTo(w - 30, oy); ctx.stroke(); ctx.setLineDash([]);

      // Draw pseudo-3D circular disks
      const slices = 18;
      for (let i = 0; i < slices; i++) {
        const x = (s.b * i) / slices;
        const r = f(x) * scY;
        const px = ox + x * scX;
        ctx.beginPath(); ctx.ellipse(px, oy, r * 0.28, r, 0, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(29,95,167,0.1)"; ctx.fill();
        ctx.strokeStyle = "rgba(29,95,167,0.45)"; ctx.lineWidth = 1.1; ctx.stroke();
      }
      // End cap disk
      const rEnd = f(s.b) * scY, pxEnd = ox + s.b * scX;
      ctx.beginPath(); ctx.ellipse(pxEnd, oy, rEnd * 0.28, rEnd, 0, 0, Math.PI * 2);
      ctx.fillStyle = C.cobaltSoft; ctx.fill(); ctx.strokeStyle = C.cobalt; ctx.lineWidth = 2.4; ctx.stroke();

      // Top profile curve
      ctx.strokeStyle = C.coral; ctx.lineWidth = 3; ctx.beginPath();
      for (let x = 0; x <= s.b; x += 0.05) {
        const px = ox + x * scX, py = oy - f(x) * scY;
        if (x === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.stroke();
      drawPillTag(ctx, w / 2, 30, opts.hideAns ? "V = ?" : `V = ${fmt(volOverPi, 2)}π ≈ ${fmt(vol, 2)}`, C.cobalt, "#f4f8fd");
      ctx.restore();

      return {
        eqMain: `V = π ∫₀^${fmt(s.b, 1)} [f(x)]² dx = ${fmt(volOverPi, 2)}π`,
        eqSub: `≈ ${fmt(vol, 2)} cubic units`,
        readouts: [
          ["Exact / π", `${fmt(volOverPi, 3)}π`],
          ["Volume V", fmt(vol, 2)],
          ["Radius f(b)", fmt(f(s.b), 2)],
          ["Range", `[0, ${fmt(s.b, 1)}]`],
        ],
        note:
          lang === "yue"
            ? `每一片薄圓盤嘅半徑都係 y = f(x)，面積 πy²，將無數片沿 x 軸積埋就係立體體積！`
            : `Each vertical slice forms a circular disk of radius y = f(x) and area πy². Summing them gives π∫[f(x)]² dx.`,
      };
    },
  };

  // ---------------------------------------------------------------------------
  // M2-4. 2×2 Matrices, Determinants & Linear Transformations
  // ---------------------------------------------------------------------------
  V.m2_matrix = {
    defaultState: { a: 1, b: 1, c: 0, d: 1 },
    controls(s, lang) {
      return (
        sliderHTML("mx-a", "a (top-left)", -2, 2.5, 0.5, s.a) +
        sliderHTML("mx-b", "b (top-right)", -2, 2, 0.5, s.b) +
        sliderHTML("mx-c", "c (bottom-left)", -2, 2, 0.5, s.c) +
        sliderHTML("mx-d", "d (bottom-right)", -2, 2.5, 0.5, s.d) +
        `<div class="btn-row">
          <button type="button" class="action-btn is-secondary" data-m="1,1,0,1">${lang === "yue" ? "錯切 Shear" : "Shear"}</button>
          <button type="button" class="action-btn is-secondary" data-m="0,-1,1,0">${lang === "yue" ? "轉 90°" : "Rot 90°"}</button>
          <button type="button" class="action-btn is-secondary" data-m="1,2,0.5,1">det=0</button>
        </div>`
      );
    },
    bind(el, s, redraw, rebuild) {
      ["a", "b", "c", "d"].forEach((k) => {
        el.querySelector(`#mx-${k}`).addEventListener("input", (e) => { s[k] = parseFloat(e.target.value); el.querySelector(`#mx-${k}-val`).textContent = fmt(s[k], 1); redraw(); });
      });
      el.querySelectorAll("[data-m]").forEach((btn) =>
        btn.addEventListener("click", () => {
          const [a, b, c, d] = btn.dataset.m.split(",").map(Number);
          s.a = a; s.b = b; s.c = c; s.d = d;
          rebuild();
        })
      );
    },
    draw(ctx, w, h, s, lang, opts) {
      const det = s.a * s.d - s.b * s.c;
      const sc = Math.min(w / 9, h / 7.5), ox = w / 2, oy = h / 2;
      drawGrid(ctx, w, h, ox, oy, sc, -ox / sc, (w - ox) / sc, (oy - h) / sc, oy / sc, { demo: opts.demo });
      const T = (x, y) => ({ x: ox + (s.a * x + s.b * y) * sc, y: oy - (s.c * x + s.d * y) * sc });

      // Ghost original unit square
      ctx.save(); ctx.setLineDash([4, 4]); ctx.strokeStyle = C.muted; ctx.lineWidth = 1.4;
      ctx.strokeRect(ox, oy - sc, sc, sc); ctx.setLineDash([]);

      // Transformed parallelogram
      const p0 = T(0, 0), p1 = T(1, 0), p2 = T(1, 1), p3 = T(0, 1);
      ctx.beginPath(); ctx.moveTo(p0.x, p0.y); ctx.lineTo(p1.x, p1.y); ctx.lineTo(p2.x, p2.y); ctx.lineTo(p3.x, p3.y); ctx.closePath();
      ctx.fillStyle = Math.abs(det) < 1e-6 ? C.coralSoft : C.tealSoft; ctx.fill();
      ctx.strokeStyle = Math.abs(det) < 1e-6 ? C.coral : C.teal; ctx.lineWidth = 2.2; ctx.stroke();

      drawArrow(ctx, ox, oy, p1.x, p1.y, C.cobalt, 3);
      drawArrow(ctx, ox, oy, p3.x, p3.y, C.coral, 3);
      drawPillTag(ctx, w / 2, 30, opts.hideAns ? "det(A) = ?" : `det(A) = ${fmt(det, 2)}  (${Math.abs(det) < 1e-6 ? "Singular!" : `Area ×${fmt(Math.abs(det), 2)}`})`, Math.abs(det) < 1e-6 ? C.coral : C.teal, "#fff");
      ctx.restore();

      return {
        eqMain: `A = [${fmt(s.a, 1)}, ${fmt(s.b, 1)} ; ${fmt(s.c, 1)}, ${fmt(s.d, 1)}]`,
        eqSub: `det(A) = ad − bc = ${fmt(s.a * s.d, 2)} − ${fmt(s.b * s.c, 2)} = ${fmt(det, 2)}`,
        readouts: [
          ["det(A)", fmt(det, 2)],
          [lang === "yue" ? "有逆矩陣?" : "Invertible?", Math.abs(det) < 1e-6 ? (lang === "yue" ? "無 (Singular)" : "No (Singular)") : (lang === "yue" ? "有！" : "Yes!")],
          ["T(1, 0)", `(${fmt(s.a, 1)}, ${fmt(s.c, 1)})`],
          ["T(0, 1)", `(${fmt(s.b, 1)}, ${fmt(s.d, 1)})`],
        ],
        note:
          lang === "yue"
            ? Math.abs(det) < 1e-6
              ? "det(A) = 0！成個單位正方形壓扁咗成一條線，面積變零，所以矩陣 A 冇逆矩陣。"
              : `矩陣第一行係 î 嘅去向，第二行係 ĵ 嘅去向；行列式 det(A) = ${fmt(det, 2)} 就係變換後嘅面積縮放倍數！`
            : Math.abs(det) < 1e-6
            ? "det(A) = 0 collapses the unit square to a flat line, so the matrix is singular and has NO inverse!"
            : `Columns show where basis vectors î and ĵ land. |det(A)| = ${fmt(Math.abs(det), 2)} is the exact area scaling factor!`,
      };
    },
  };

  // ---------------------------------------------------------------------------
  // M2-5. Vectors: Dot Product, Projection & |u × v|
  // ---------------------------------------------------------------------------
  V.m2_vector = {
    defaultState: { u: { x: 3, y: 1.5 }, v: { x: 1, y: 3 } },
    controls(s, lang) {
      return `<div class="btn-row">
        <button type="button" class="action-btn is-secondary" id="mv-perp">${lang === "yue" ? "設為垂直 (u·v=0)" : "Make ⊥ (u·v=0)"}</button>
        <button type="button" class="action-btn is-secondary" id="mv-par">${lang === "yue" ? "設為平行 (u×v=0)" : "Make ∥ (u×v=0)"}</button>
      </div>`;
    },
    bind(el, s, redraw) {
      el.querySelector("#mv-perp").addEventListener("click", () => { s.u = { x: 3, y: 1.5 }; s.v = { x: -1.5, y: 3 }; redraw(); });
      el.querySelector("#mv-par").addEventListener("click", () => { s.u = { x: 3, y: 1.5 }; s.v = { x: 2, y: 1 }; redraw(); });
    },
    onDown(pt, w, h, s) {
      const sc = Math.min(w / 10, h / 8), ox = w / 2, oy = h / 2 + sc * 0.6;
      if (Math.hypot(pt.x - (ox + s.u.x * sc), pt.y - (oy - s.u.y * sc)) < 24) return "u";
      if (Math.hypot(pt.x - (ox + s.v.x * sc), pt.y - (oy - s.v.y * sc)) < 24) return "v";
      return null;
    },
    onMove(target, pt, w, h, s) {
      const sc = Math.min(w / 10, h / 8), ox = w / 2, oy = h / 2 + sc * 0.6;
      s[target] = { x: clamp(roundHalf((pt.x - ox) / sc), -4.5, 4.5), y: clamp(roundHalf((oy - pt.y) / sc), -3.5, 4) };
    },
    draw(ctx, w, h, s, lang, opts) {
      const { u, v } = s;
      const sc = Math.min(w / 10, h / 8), ox = w / 2, oy = h / 2 + sc * 0.6;
      drawGrid(ctx, w, h, ox, oy, sc, -ox / sc, (w - ox) / sc, (oy - h) / sc, oy / sc, { demo: opts.demo });
      const dot = u.x * v.x + u.y * v.y;
      const cross = u.x * v.y - u.y * v.x;
      const mu = Math.hypot(u.x, u.y), mv = Math.hypot(v.x, v.y);
      const ang = mu * mv > 0 ? (Math.acos(clamp(dot / (mu * mv), -1, 1)) * 180) / Math.PI : 0;

      // Parallelogram area |u × v|
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(ox, oy);
      ctx.lineTo(ox + u.x * sc, oy - u.y * sc);
      ctx.lineTo(ox + (u.x + v.x) * sc, oy - (u.y + v.y) * sc);
      ctx.lineTo(ox + v.x * sc, oy - v.y * sc);
      ctx.closePath();
      ctx.fillStyle = C.tealSoft; ctx.fill();

      // Projection of v onto u
      if (mu > 1e-4) {
        const k = dot / (mu * mu);
        const proj = { x: u.x * k, y: u.y * k };
        ctx.setLineDash([4, 4]); ctx.strokeStyle = C.teal; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(ox + v.x * sc, oy - v.y * sc); ctx.lineTo(ox + proj.x * sc, oy - proj.y * sc); ctx.stroke(); ctx.setLineDash([]);
        drawPoint(ctx, ox + proj.x * sc, oy - proj.y * sc, C.teal, 5, "proj", 6, 14);
      }

      drawArrow(ctx, ox, oy, ox + u.x * sc, oy - u.y * sc, C.cobalt, 3);
      drawArrow(ctx, ox, oy, ox + v.x * sc, oy - v.y * sc, C.coral, 3);
      drawPoint(ctx, ox + u.x * sc, oy - u.y * sc, C.cobalt, 7, `u(${fmt(u.x, 1)},${fmt(u.y, 1)})`, 8, -14, opts.demo);
      drawPoint(ctx, ox + v.x * sc, oy - v.y * sc, C.coral, 7, `v(${fmt(v.x, 1)},${fmt(v.y, 1)})`, 8, -14, opts.demo);
      if (opts.hideAns) drawMaskedTag(ctx, w / 2, 28, "u·v = ? · Area = ?");
      else drawPillTag(ctx, w / 2, 28, `u·v = ${fmt(dot, 2)} · θ = ${fmt(ang, 1)}° · Area = ${fmt(Math.abs(cross), 2)}`, C.teal, "#f2faf8");
      ctx.restore();

      return {
        eqMain: `u · v = ${fmt(dot, 2)}   ·   |u × v| = ${fmt(Math.abs(cross), 2)}`,
        eqSub: `θ = ${fmt(ang, 1)}°  ·  cross z = ${cross >= 0 ? "+k (out)" : "−k (in)"}`,
        readouts: [
          ["u · v", fmt(dot, 2)],
          ["|u × v| (Area)", fmt(Math.abs(cross), 2)],
          ["Angle θ", `${fmt(ang, 1)}°`],
          ["|u|, |v|", `${fmt(mu, 2)}, ${fmt(mv, 2)}`],
        ],
        note:
          lang === "yue"
            ? `u · v = 0 代表兩個向量互相垂直；平行四邊形嘅面積剛好等於叉積大小 |u × v| = ${fmt(Math.abs(cross), 2)}！`
            : `u · v = 0 means perpendicular; the shaded parallelogram area equals |u × v| = ${fmt(Math.abs(cross), 2)}!`,
      };
    },
  };
})();
