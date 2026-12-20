/* HK Math Lab (S1–S6) — HKDSE Core: Data Handling (2 topics) */
(() => {
  "use strict";
  const { C, fmt, clamp, sliderHTML, segHTML, drawPillTag } = window.HKMath.core;
  const V = window.HKMath.visualizers;

  const fact = (n) => { let r = 1; for (let i = 2; i <= n; i++) r *= i; return r; };
  const nCr = (n, r) => (r < 0 || r > n ? 0 : Math.round(fact(n) / (fact(r) * fact(n - r))));
  const nPr = (n, r) => (r < 0 || r > n ? 0 : Math.round(fact(n) / fact(n - r)));

  // ---------------------------------------------------------------------------
  // 14. Permutations (nPr), Combinations (nCr) & Pascal's Triangle (S6)
  // ---------------------------------------------------------------------------
  V.dse_comb = {
    defaultState: { n: 5, r: 2 },
    controls(s, lang) {
      return (
        sliderHTML("cb-n", lang === "yue" ? "總數 n" : "Total items n", 2, 7, 1, s.n) +
        sliderHTML("cb-r", lang === "yue" ? "選出 r 個" : "Choose r", 0, 7, 1, s.r)
      );
    },
    bind(el, s, redraw) {
      ["n", "r"].forEach((k) => {
        el.querySelector(`#cb-${k}`).addEventListener("input", (e) => {
          s[k] = parseInt(e.target.value, 10);
          if (s.r > s.n) { s.r = s.n; el.querySelector("#cb-r").value = s.r; el.querySelector("#cb-r-val").textContent = s.r; }
          el.querySelector(`#cb-${k}-val`).textContent = s[k];
          redraw();
        });
      });
    },
    draw(ctx, w, h, s, lang, opts) {
      const r = Math.min(s.r, s.n);
      const comb = nCr(s.n, r), perm = nPr(s.n, r);
      const rows = Math.max(s.n + 1, 6);
      const cellY = Math.min(44, (h - 54) / rows);
      const topY = 36;

      ctx.save();
      for (let row = 0; row <= s.n; row++) {
        const gapX = Math.min(54, (w - 40) / Math.max(row + 1, 6));
        const startX = w / 2 - (row * gapX) / 2;
        for (let k = 0; k <= row; k++) {
          const x = startX + k * gapX;
          const y = topY + row * cellY;
          const active = row === s.n && k === r;
          const activeRow = row === s.n;
          ctx.beginPath();
          ctx.arc(x, y, active ? 18 : 15, 0, Math.PI * 2);
          ctx.fillStyle = active ? C.coral : activeRow ? C.cobaltSoft : "#f2efe9";
          ctx.fill();
          ctx.strokeStyle = active ? C.coral : activeRow ? C.cobalt : "#dfdacf";
          ctx.lineWidth = active ? 2.2 : 1.2;
          ctx.stroke();
          ctx.fillStyle = active ? "#fff" : activeRow ? C.cobalt : C.ink;
          ctx.font = `700 ${active ? 13 : 11.5}px "JetBrains Mono", monospace`;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(active && opts.hideAns ? "?" : String(nCr(row, k)), x, y + 0.5);
        }
      }
      ctx.restore();

      return {
        eqMain: `C(${s.n}, ${r}) = ${comb}   ·   P(${s.n}, ${r}) = ${perm}`,
        eqSub: `P(${s.n}, ${r}) = C(${s.n}, ${r}) × ${r}! = ${comb} × ${fact(r)} = ${perm}`,
        readouts: [
          [`C(${s.n}, ${r})`, comb],
          [`P(${s.n}, ${r})`, perm],
          [`${r}!`, fact(r)],
          [lang === "yue" ? "次序重要?" : "Order matters?", "P: Yes · C: No"],
        ],
        note:
          lang === "yue"
            ? `紅圈係帕斯卡三角形第 ${s.n} 行第 ${r} 個數（即 C(${s.n}, ${r}) = ${comb}）。如果需要排次序就乘多 ${r}! = ${fact(r)}。`
            : `The coral entry is C(${s.n}, ${r}) = ${comb} in Pascal's Triangle. Multiply by ${r}! = ${fact(r)} when order matters.`,
      };
    },
  };

  // ---------------------------------------------------------------------------
  // 15. Normal Distribution & 68-95-99.7% Empirical Rule (S6)
  // ---------------------------------------------------------------------------
  const erf = (x) => {
    const sign = x >= 0 ? 1 : -1;
    x = Math.abs(x);
    const t = 1 / (1 + 0.3275911 * x);
    const y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x);
    return sign * y;
  };
  const cdf = (z) => 0.5 * (1 + erf(z / Math.SQRT2));

  V.dse_normal = {
    defaultState: { mu: 60, sigma: 10, band: "1", x: 75 },
    controls(s, lang) {
      return (
        sliderHTML("nm-mu", lang === "yue" ? "平均數 μ" : "Mean μ", 40, 80, 5, s.mu) +
        sliderHTML("nm-sd", lang === "yue" ? "標準差 σ" : "Std Dev σ", 5, 20, 1, s.sigma) +
        segHTML(lang === "yue" ? "經驗法則 / 自訂" : "Shaded Area", "band", [
          ["1", "±1σ"],
          ["2", "±2σ"],
          ["3", "±3σ"],
          ["x", "X ≤ x"],
        ], s.band) +
        (s.band === "x" ? sliderHTML("nm-x", "Score x", 20, 100, 1, s.x) : "")
      );
    },
    bind(el, s, redraw, rebuild) {
      el.querySelector("#nm-mu").addEventListener("input", (e) => { s.mu = parseInt(e.target.value, 10); el.querySelector("#nm-mu-val").textContent = s.mu; redraw(); });
      el.querySelector("#nm-sd").addEventListener("input", (e) => { s.sigma = parseInt(e.target.value, 10); el.querySelector("#nm-sd-val").textContent = s.sigma; redraw(); });
      el.querySelectorAll("[data-seg='band']").forEach((b) => b.addEventListener("click", () => { s.band = b.dataset.val; rebuild(); }));
      const xInp = el.querySelector("#nm-x");
      if (xInp) xInp.addEventListener("input", (e) => { s.x = parseInt(e.target.value, 10); el.querySelector("#nm-x-val").textContent = s.x; redraw(); });
    },
    draw(ctx, w, h, s, lang, opts) {
      const padL = 36, padR = 36, baseY = h * 0.78, peakH = h * 0.56;
      const zMin = -3.8, zMax = 3.8;
      const toX = (z) => padL + ((z - zMin) / (zMax - zMin)) * (w - padL - padR);
      const pdf = (z) => Math.exp(-0.5 * z * z);

      let loZ = -1, hiZ = 1, prob = 0.6827;
      if (s.band === "1") { loZ = -1; hiZ = 1; prob = cdf(1) - cdf(-1); }
      else if (s.band === "2") { loZ = -2; hiZ = 2; prob = cdf(2) - cdf(-2); }
      else if (s.band === "3") { loZ = -3; hiZ = 3; prob = cdf(3) - cdf(-3); }
      else { const z = (s.x - s.mu) / s.sigma; loZ = zMin; hiZ = clamp(z, zMin, zMax); prob = cdf(z); }

      ctx.save();
      // Shaded area
      ctx.beginPath();
      ctx.moveTo(toX(loZ), baseY);
      for (let z = loZ; z <= hiZ; z += 0.05) ctx.lineTo(toX(z), baseY - pdf(z) * peakH);
      ctx.lineTo(toX(hiZ), baseY); ctx.closePath();
      ctx.fillStyle = C.tealSoft; ctx.fill();

      // Bell curve
      ctx.beginPath();
      for (let z = zMin; z <= zMax; z += 0.04) {
        const px = toX(z), py = baseY - pdf(z) * peakH;
        if (z === zMin) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.strokeStyle = C.cobalt; ctx.lineWidth = 2.8; ctx.stroke();

      // Axis & sigma ticks
      ctx.strokeStyle = C.axis; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(padL, baseY); ctx.lineTo(w - padR, baseY); ctx.stroke();
      ctx.font = '500 11px "JetBrains Mono", monospace'; ctx.textAlign = "center"; ctx.textBaseline = "top";
      for (let k = -3; k <= 3; k++) {
        const px = toX(k);
        ctx.strokeStyle = C.gridStrong; ctx.beginPath(); ctx.moveTo(px, baseY - 6); ctx.lineTo(px, baseY + 6); ctx.stroke();
        ctx.fillStyle = k === 0 ? C.ink : C.muted;
        ctx.fillText(String(s.mu + k * s.sigma), px, baseY + 9);
      }
      drawPillTag(ctx, w / 2, 34, opts.hideAns ? "Area = ?" : `${fmt(prob * 100, 1)}%`, C.teal, "#f2faf8", 14);
      ctx.restore();

      const zScore = s.band === "x" ? (s.x - s.mu) / s.sigma : Number(s.band);
      return {
        eqMain: s.band === "x" ? `z = (${s.x} − ${s.mu}) / ${s.sigma} = ${fmt(zScore, 2)}` : `P(μ − ${s.band}σ ≤ X ≤ μ + ${s.band}σ) ≈ ${fmt(prob * 100, 1)}%`,
        eqSub: `X ~ N(${s.mu}, ${s.sigma}²)`,
        readouts: [
          [lang === "yue" ? "陰影概率" : "Shaded Area", `${fmt(prob * 100, 2)}%`],
          ["z-score", fmt(zScore, 2)],
          ["μ − σ .. μ + σ", `${s.mu - s.sigma} .. ${s.mu + s.sigma}`],
          [lang === "yue" ? "經驗法則" : "Rule", "68 / 95 / 99.7%"],
        ],
        note:
          lang === "yue"
            ? `標準分 z 表示數據離平均數有幾多個標準差 σ。記熟經典比例：±1σ ≈ 68%，±2σ ≈ 95%，±3σ ≈ 99.7%！`
            : `The z-score counts how many standard deviations σ a value sits from μ. Classic rule: 68% / 95% / 99.7%.`,
      };
    },
  };
})();
