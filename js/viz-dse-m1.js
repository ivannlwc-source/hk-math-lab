/* HK Math Lab (S1–S6) — Extended Part M1: Calculus & Statistics (5 topics) */
(() => {
  "use strict";
  const { C, fmt, clamp, sliderHTML, segHTML, drawPoint, drawPillTag, drawMaskedTag, drawPanelFrame, drawSubGrid } = window.HKMath.core;
  const V = window.HKMath.visualizers;

  const fact = (n) => { let r = 1; for (let i = 2; i <= n; i++) r *= i; return r; };
  const nCr = (n, r) => (r < 0 || r > n ? 0 : fact(n) / (fact(r) * fact(n - r)));

  // ---------------------------------------------------------------------------
  // M1-1. Derivatives, Tangent Slope & Turning Points (2 Synchronized Figures)
  // ---------------------------------------------------------------------------
  V.m1_diff = {
    defaultState: { x0: 0.2 },
    controls(s, lang) {
      return (
        sliderHTML("m1d-x", lang === "yue" ? "切點 x₀" : "Tangent point x₀", -2.2, 2.2, 0.1, s.x0) +
        `<div class="btn-row">
          <button type="button" class="action-btn is-secondary" data-x="-1">${lang === "yue" ? "極大 x=−1" : "Max x=−1"}</button>
          <button type="button" class="action-btn is-secondary" data-x="1">${lang === "yue" ? "極小 x=1" : "Min x=1"}</button>
        </div>`
      );
    },
    bind(el, s, redraw, rebuild) {
      el.querySelector("#m1d-x").addEventListener("input", (e) => {
        s.x0 = parseFloat(e.target.value);
        el.querySelector("#m1d-x-val").textContent = fmt(s.x0, 1);
        redraw();
      });
      el.querySelectorAll("[data-x]").forEach((b) => b.addEventListener("click", () => { s.x0 = parseFloat(b.dataset.x); rebuild(); }));
    },
    draw(ctx, w, h, s, lang, opts) {
      // f(x) = x^3 - 3x, f'(x) = 3x^2 - 3, f''(x) = 6x
      const f = (x) => x ** 3 - 3 * x;
      const fp = (x) => 3 * x * x - 3;
      const fpp = (x) => 6 * x;
      const pad = 10, gap = 10;
      const panelH = (h - pad * 2 - gap) / 2;
      const r1 = drawPanelFrame(
        ctx, pad, pad, w - pad * 2, panelH,
        lang === "yue" ? "圖 1：原函數 y = f(x) = x³ − 3x 與切線" : "Fig 1: Original Function y = f(x) = x³ − 3x & Tangent",
        C.cobalt
      );
      const r2 = drawPanelFrame(
        ctx, pad, pad + panelH + gap, w - pad * 2, panelH,
        lang === "yue" ? "圖 2：導函數 y = f′(x) = 3x² − 3（對應斜率）" : "Fig 2: Derivative Graph y = f′(x) = 3x² − 3 (Slope Value)",
        C.teal
      );

      const xMin = -2.8, xMax = 2.8;
      const scX = r1.w / (xMax - xMin);
      const ox = r1.x + (-xMin) * scX;

      const oy1 = r1.y + r1.h / 2, scY1 = r1.h / 7.2;
      const oy2 = r2.y + r2.h * 0.62, scY2 = r2.h / 12.5;

      drawSubGrid(ctx, r1, ox, oy1, scX, scY1, xMin, xMax, -3.5, 3.5);
      drawSubGrid(ctx, r2, ox, oy2, scX, scY2, xMin, xMax, -4, 8);

      const plotIn = (rect, oy, scY, fn, col, lw) => {
        ctx.save();
        ctx.beginPath(); ctx.rect(rect.x, rect.y, rect.w, rect.h); ctx.clip();
        ctx.strokeStyle = col; ctx.lineWidth = lw;
        ctx.beginPath();
        for (let i = 0; i <= 200; i++) {
          const x = xMin + ((xMax - xMin) * i) / 200;
          const px = ox + x * scX, py = oy - fn(x) * scY;
          if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.stroke();
        ctx.restore();
      };

      plotIn(r1, oy1, scY1, f, C.cobalt, opts.demo ? 3.2 : 2.6);
      plotIn(r2, oy2, scY2, fp, C.teal, opts.demo ? 3.2 : 2.6);

      const y0 = f(s.x0), m0 = fp(s.x0), c0 = fpp(s.x0);
      const xPx = ox + s.x0 * scX;

      // Synchronized vertical guide connecting Fig 1 and Fig 2 at x0
      ctx.save();
      ctx.setLineDash([5, 4]); ctx.strokeStyle = C.coral; ctx.globalAlpha = 0.65; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(xPx, r1.y); ctx.lineTo(xPx, r2.y + r2.h); ctx.stroke();
      ctx.restore();

      // Tangent segment inside Fig 1
      ctx.save();
      ctx.beginPath(); ctx.rect(r1.x, r1.y, r1.w, r1.h); ctx.clip();
      ctx.strokeStyle = C.coral; ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(ox + (s.x0 - 0.9) * scX, oy1 - (y0 - 0.9 * m0) * scY1);
      ctx.lineTo(ox + (s.x0 + 0.9) * scX, oy1 - (y0 + 0.9 * m0) * scY1);
      ctx.stroke();
      ctx.restore();

      // Turning point zero-crossings in Fig 2
      drawPoint(ctx, ox - scX, oy2, C.muted, 4.5, "", 0, 0);
      drawPoint(ctx, ox + scX, oy2, C.muted, 4.5, "", 0, 0);

      // Active points in both figures
      drawPoint(ctx, xPx, oy1 - y0 * scY1, C.coral, 7, opts.hideAns ? "P" : `(${fmt(s.x0, 1)}, ${fmt(y0, 2)})`, 10, -10, opts.demo);
      if (opts.hideAns) {
        drawMaskedTag(ctx, xPx + 24, clamp(oy2 - m0 * scY2, r2.y + 18, r2.y + r2.h - 18), "f′=?");
      } else {
        drawPoint(ctx, xPx, clamp(oy2 - m0 * scY2, r2.y + 8, r2.y + r2.h - 8), C.teal, 7, `f′=${fmt(m0, 2)}`, 10, -10, opts.demo);
      }

      const nature = Math.abs(m0) < 0.08
        ? c0 < 0 ? (lang === "yue" ? "局部極大點!" : "Local MAX!") : (lang === "yue" ? "局部極小點!" : "Local MIN!")
        : m0 > 0 ? (lang === "yue" ? "遞增中 ↑" : "Increasing ↑") : (lang === "yue" ? "遞減中 ↓" : "Decreasing ↓");
      return {
        eqMain: `f(x) = x³ − 3x  →  f′(x) = 3x² − 3`,
        eqSub: `f′(${fmt(s.x0, 1)}) = ${fmt(m0, 2)} · f″(${fmt(s.x0, 1)}) = ${fmt(c0, 2)}`,
        readouts: [
          [lang === "yue" ? "切線斜率 f′" : "Slope f′(x₀)", fmt(m0, 2)],
          [lang === "yue" ? "二階導數 f″" : "f″(x₀)", fmt(c0, 2)],
          [lang === "yue" ? "點性質" : "Nature", nature],
          ["f(x₀)", fmt(y0, 2)],
        ],
        note:
          lang === "yue"
            ? `上下對照睇：每當圖 1 去到極大／極小點（切線打平），正下方圖 2 嘅 f′(x) 剛好穿過 0！`
            : `Look straight down the red dashed line: whenever Fig 1 hits a peak or valley (flat tangent), Fig 2 crosses f′(x) = 0!`,
      };
    },
  };

  // ---------------------------------------------------------------------------
  // M1-2. Definite Integral & Trapezoidal Rule
  // ---------------------------------------------------------------------------
  V.m1_integ = {
    defaultState: { n: 4, fn: "quad" },
    controls(s, lang) {
      return (
        segHTML(lang === "yue" ? "函數" : "Curve f(x)", "fn", [["quad", "0.25x² + 1"], ["exp", "e^(0.35x)"]], s.fn) +
        sliderHTML("m1i-n", lang === "yue" ? "梯形數目 n" : "Subintervals n", 2, 20, 1, s.n)
      );
    },
    bind(el, s, redraw, rebuild) {
      el.querySelectorAll("[data-seg='fn']").forEach((b) => b.addEventListener("click", () => { s.fn = b.dataset.val; rebuild(); }));
      el.querySelector("#m1i-n").addEventListener("input", (e) => { s.n = parseInt(e.target.value, 10); el.querySelector("#m1i-n-val").textContent = s.n; redraw(); });
    },
    draw(ctx, w, h, s, lang, opts) {
      const a = 0, b = 4;
      const f = (x) => (s.fn === "quad" ? 0.25 * x * x + 1 : Math.exp(0.35 * x));
      const exact = s.fn === "quad" ? (0.25 * (b ** 3 - a ** 3)) / 3 + (b - a) : (Math.exp(0.35 * b) - Math.exp(0.35 * a)) / 0.35;
      const dx = (b - a) / s.n;
      let trap = 0;
      for (let i = 0; i < s.n; i++) {
        trap += 0.5 * (f(a + i * dx) + f(a + (i + 1) * dx)) * dx;
      }

      const scX = (w - 110) / 4.6, scY = (h - 90) / 5.5;
      const ox = 60, oy = h - 46;
      ctx.save();
      // Trapezoids
      for (let i = 0; i < s.n; i++) {
        const x1 = a + i * dx, x2 = x1 + dx;
        ctx.beginPath();
        ctx.moveTo(ox + x1 * scX, oy);
        ctx.lineTo(ox + x1 * scX, oy - f(x1) * scY);
        ctx.lineTo(ox + x2 * scX, oy - f(x2) * scY);
        ctx.lineTo(ox + x2 * scX, oy);
        ctx.closePath();
        ctx.fillStyle = C.tealSoft; ctx.fill();
        ctx.strokeStyle = C.teal; ctx.lineWidth = 1.4; ctx.stroke();
      }
      // Curve
      ctx.strokeStyle = C.cobalt; ctx.lineWidth = 3; ctx.beginPath();
      for (let i = 0; i <= 160; i++) {
        const x = (4 * i) / 160;
        const px = ox + x * scX, py = oy - f(x) * scY;
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.stroke();
      // Axes
      ctx.strokeStyle = C.axis; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(ox, 20); ctx.lineTo(ox, oy); ctx.lineTo(w - 28, oy); ctx.stroke();
      ctx.fillStyle = C.muted; ctx.font = '500 11px "JetBrains Mono", monospace'; ctx.textAlign = "center";
      for (let x = 0; x <= 4; x++) ctx.fillText(String(x), ox + x * scX, oy + 16);
      drawPillTag(ctx, w / 2, 30, opts.hideAns ? "Area ≈ ?" : `Trap ≈ ${fmt(trap, 4)}  (Exact = ${fmt(exact, 4)})`, C.teal, "#f2faf8");
      ctx.restore();

      const err = trap - exact;
      return {
        eqMain: `∫₀⁴ f(x) dx = ${fmt(exact, 4)}`,
        eqSub: `Trapezoidal (n = ${s.n}): ${fmt(trap, 4)}`,
        readouts: [
          [lang === "yue" ? "精確積分" : "Exact ∫", fmt(exact, 4)],
          [lang === "yue" ? "梯形估算" : "Trapezoid Est.", fmt(trap, 4)],
          [lang === "yue" ? "誤差" : "Error", `+${fmt(Math.abs(err), 4)}`],
          [lang === "yue" ? "高估定低估?" : "Estimate type", err > 0 ? (lang === "yue" ? "高估 (凹向上)" : "Over (concave up)") : "Under"],
        ],
        note:
          lang === "yue"
            ? `因為曲線向上凹，每格梯形嘅斜邊都微微喺曲線上面，所以一定會「高估」。將 n 加到 20 誤差幾乎歸零！`
            : `Both curves are concave UP, so trapezoid tops sit slightly above the curve (over-estimate). Larger n drives error to 0!`,
      };
    },
  };

  // ---------------------------------------------------------------------------
  // M1-3. Binomial Distribution B(n, p)
  // ---------------------------------------------------------------------------
  V.m1_binom = {
    defaultState: { n: 10, p: 0.4, k: 5 },
    controls(s, lang) {
      return (
        sliderHTML("bn-n", "n (trials)", 4, 16, 1, s.n) +
        sliderHTML("bn-p", "p (success prob)", 0.1, 0.9, 0.05, s.p) +
        sliderHTML("bn-k", lang === "yue" ? "高亮 X ≥ k" : "Highlight X ≥ k", 0, 16, 1, s.k)
      );
    },
    bind(el, s, redraw) {
      [["#bn-n", "n", 0], ["#bn-p", "p", 2], ["#bn-k", "k", 0]].forEach(([sel, key, d]) => {
        el.querySelector(sel).addEventListener("input", (e) => {
          s[key] = parseFloat(e.target.value);
          if (s.k > s.n) { s.k = s.n; el.querySelector("#bn-k").value = s.k; el.querySelector("#bn-k-val").textContent = s.k; }
          el.querySelector(`${sel}-val`).textContent = fmt(s[key], d);
          redraw();
        });
      });
    },
    draw(ctx, w, h, s, lang, opts) {
      const k = Math.min(s.k, s.n);
      const probs = [];
      let tail = 0, maxP = 0;
      for (let i = 0; i <= s.n; i++) {
        const pr = nCr(s.n, i) * Math.pow(s.p, i) * Math.pow(1 - s.p, s.n - i);
        probs.push(pr);
        if (i >= k) tail += pr;
        maxP = Math.max(maxP, pr);
      }
      const padL = 44, padR = 24, padT = 44, padB = 38;
      const cw = w - padL - padR, ch = h - padT - padB;
      const slot = cw / (s.n + 1), bw = Math.min(34, slot * 0.72);
      ctx.save();
      ctx.strokeStyle = C.axis; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(padL, padT + ch); ctx.lineTo(w - padR, padT + ch); ctx.stroke();
      probs.forEach((pr, i) => {
        const bh = (pr / (maxP * 1.15)) * ch;
        const x = padL + i * slot + (slot - bw) / 2;
        ctx.fillStyle = i >= k ? C.coral : C.cobalt;
        ctx.fillRect(x, padT + ch - bh, bw, bh);
        ctx.fillStyle = C.muted; ctx.font = '500 10.5px "JetBrains Mono", monospace'; ctx.textAlign = "center";
        ctx.fillText(String(i), x + bw / 2, padT + ch + 14);
      });
      drawPillTag(ctx, w / 2, 24, opts.hideAns ? "P(X ≥ k) = ?" : `P(X ≥ ${k}) = ${fmt(tail, 4)} (${fmt(tail * 100, 1)}%)`, C.coral, "#fff8f6");
      ctx.restore();

      return {
        eqMain: `X ~ B(${s.n}, ${fmt(s.p, 2)})`,
        eqSub: `E(X) = np = ${fmt(s.n * s.p, 2)} · Var(X) = ${fmt(s.n * s.p * (1 - s.p), 2)}`,
        readouts: [
          ["E(X) = np", fmt(s.n * s.p, 2)],
          ["Var(X)", fmt(s.n * s.p * (1 - s.p), 2)],
          ["SD σ", fmt(Math.sqrt(s.n * s.p * (1 - s.p)), 2)],
          [`P(X ≥ ${k})`, fmt(tail, 4)],
        ],
        note:
          lang === "yue"
            ? `紅色棒加埋就係 P(X ≥ ${k}) = ${fmt(tail * 100, 1)}%。試吓較 p = 0.5 睇佢幾對稱！`
            : `The coral bars sum to P(X ≥ ${k}) = ${fmt(tail * 100, 1)}%. Set p = 0.5 to see perfect symmetry.`,
      };
    },
  };

  // ---------------------------------------------------------------------------
  // M1-4. Poisson Distribution Po(λ)
  // ---------------------------------------------------------------------------
  V.m1_poisson = {
    defaultState: { lam: 3.5 },
    controls(s) {
      return sliderHTML("po-l", "λ (average rate)", 0.5, 10, 0.5, s.lam);
    },
    bind(el, s, redraw) {
      el.querySelector("#po-l").addEventListener("input", (e) => {
        s.lam = parseFloat(e.target.value);
        el.querySelector("#po-l-val").textContent = fmt(s.lam, 1);
        redraw();
      });
    },
    draw(ctx, w, h, s, lang, opts) {
      const maxK = Math.max(12, Math.ceil(s.lam * 2.3));
      const probs = [];
      let maxP = 0, modeK = 0;
      for (let k = 0; k <= maxK; k++) {
        const pr = (Math.exp(-s.lam) * Math.pow(s.lam, k)) / fact(k);
        probs.push(pr);
        if (pr > maxP) { maxP = pr; modeK = k; }
      }
      const padL = 40, padR = 24, padT = 44, padB = 38;
      const cw = w - padL - padR, ch = h - padT - padB;
      const slot = cw / (maxK + 1), bw = Math.min(28, slot * 0.72);
      ctx.save();
      ctx.strokeStyle = C.axis; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(padL, padT + ch); ctx.lineTo(w - padR, padT + ch); ctx.stroke();
      probs.forEach((pr, k) => {
        const bh = (pr / (maxP * 1.18)) * ch;
        const x = padL + k * slot + (slot - bw) / 2;
        ctx.fillStyle = k === modeK ? C.teal : C.cobalt;
        ctx.fillRect(x, padT + ch - bh, bw, bh);
        if (maxK <= 16 || k % 2 === 0) {
          ctx.fillStyle = C.muted; ctx.font = '500 10px "JetBrains Mono", monospace'; ctx.textAlign = "center";
          ctx.fillText(String(k), x + bw / 2, padT + ch + 14);
        }
      });
      // Mean dashed line at λ
      const meanX = padL + (s.lam + 0.5) * slot;
      ctx.setLineDash([5, 4]); ctx.strokeStyle = C.coral; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(meanX, padT); ctx.lineTo(meanX, padT + ch); ctx.stroke(); ctx.setLineDash([]);
      drawPillTag(ctx, clamp(meanX, 90, w - 90), 24, opts.hideAns ? "E(X) = ?" : `λ = ${fmt(s.lam, 1)}`, C.coral, "#fff8f6");
      ctx.restore();

      return {
        eqMain: `X ~ Po(${fmt(s.lam, 1)})`,
        eqSub: `P(X = k) = e^(−λ) λᵏ / k!`,
        readouts: [
          ["E(X) = λ", fmt(s.lam, 1)],
          ["Var(X) = λ", fmt(s.lam, 1)],
          ["P(X = 0)", fmt(probs[0], 4)],
          [lang === "yue" ? "眾數 k" : "Most likely k", modeK],
        ],
        note:
          lang === "yue"
            ? `泊松分佈係稀有事件模型（如每小時顧客人數）。λ 愈細越偏右；λ 去到 8 以上就會好似常態鐘形曲線！`
            : `Poisson models rare event counts. Small λ skews sharply right; large λ becomes nearly symmetric bell-shaped.`,
      };
    },
  };

  // ---------------------------------------------------------------------------
  // M1-5. Confidence Intervals for Population Mean μ
  // ---------------------------------------------------------------------------
  V.m1_ci = {
    defaultState: { mean: 100, sd: 15, n: 36, conf: "95" },
    controls(s, lang) {
      return (
        sliderHTML("ci-n", lang === "yue" ? "樣本數 n" : "Sample size n", 9, 144, 9, s.n) +
        sliderHTML("ci-sd", "σ (pop. SD)", 5, 30, 5, s.sd) +
        segHTML(lang === "yue" ? "置信水平" : "Confidence Level", "conf", [["90", "90%"], ["95", "95%"], ["99", "99%"]], s.conf)
      );
    },
    bind(el, s, redraw, rebuild) {
      [["#ci-n", "n"], ["#ci-sd", "sd"]].forEach(([sel, k]) => {
        el.querySelector(sel).addEventListener("input", (e) => { s[k] = parseInt(e.target.value, 10); el.querySelector(`${sel}-val`).textContent = s[k]; redraw(); });
      });
      el.querySelectorAll("[data-seg='conf']").forEach((b) => b.addEventListener("click", () => { s.conf = b.dataset.val; rebuild(); }));
    },
    draw(ctx, w, h, s, lang, opts) {
      const zMap = { "90": 1.645, "95": 1.96, "99": 2.576 };
      const z = zMap[s.conf];
      const se = s.sd / Math.sqrt(s.n);
      const margin = z * se;
      const lo = s.mean - margin, hi = s.mean + margin;

      const xMin = 80, xMax = 120;
      const padL = 40, padR = 40, baseY = h * 0.7;
      const toX = (x) => padL + ((x - xMin) / (xMax - xMin)) * (w - padL - padR);
      const peakH = h * 0.44;
      const pdf = (x) => Math.exp(-0.5 * ((x - s.mean) / se) ** 2);

      ctx.save();
      ctx.beginPath(); ctx.moveTo(toX(Math.max(xMin, lo)), baseY);
      for (let x = Math.max(xMin, lo); x <= Math.min(xMax, hi); x += 0.25) ctx.lineTo(toX(x), baseY - pdf(x) * peakH);
      ctx.lineTo(toX(Math.min(xMax, hi)), baseY); ctx.closePath();
      ctx.fillStyle = C.tealSoft; ctx.fill();

      ctx.beginPath();
      for (let x = xMin; x <= xMax; x += 0.25) {
        const px = toX(x), py = baseY - pdf(x) * peakH;
        if (x === xMin) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.strokeStyle = C.cobalt; ctx.lineWidth = 2.6; ctx.stroke();

      ctx.strokeStyle = C.axis; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(padL, baseY); ctx.lineTo(w - padR, baseY); ctx.stroke();
      // Bracket bar underneath
      const by = baseY + 34;
      ctx.strokeStyle = C.teal; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(toX(Math.max(xMin, lo)), by); ctx.lineTo(toX(Math.min(xMax, hi)), by); ctx.stroke();
      drawPillTag(ctx, w / 2, 34, opts.hideAns ? "CI = ?" : `${s.conf}% CI: (${fmt(lo, 2)}, ${fmt(hi, 2)})`, C.teal, "#f2faf8", 13);
      ctx.fillStyle = C.muted; ctx.font = '500 11px "JetBrains Mono", monospace'; ctx.textAlign = "center";
      for (let x = 80; x <= 120; x += 10) ctx.fillText(String(x), toX(x), baseY + 12);
      ctx.restore();

      return {
        eqMain: `x̄ ± ${z} × (σ / √n) = 100 ± ${fmt(margin, 2)}`,
        eqSub: `(${fmt(lo, 2)}, ${fmt(hi, 2)}) · Width = ${fmt(margin * 2, 2)}`,
        readouts: [
          [lang === "yue" ? "標準誤 SE" : "Std Error (σ/√n)", fmt(se, 2)],
          [lang === "yue" ? "誤差邊界 E" : "Margin ±E", `±${fmt(margin, 2)}`],
          [lang === "yue" ? "區間下／上限" : "Lower / Upper", `${fmt(lo, 1)} .. ${fmt(hi, 1)}`],
          ["z*", z],
        ],
        note:
          lang === "yue"
            ? `試吓將 n 由 36 拉去 144（4 倍）—— 誤差邊界同區間闊度會啱啱好縮窄一半！`
            : `Quadruple n from 36 to 144 and watch the confidence interval width cut exactly in HALF!`,
      };
    },
  };
})();
