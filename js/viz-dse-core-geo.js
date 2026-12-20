/* HK Math Lab (S1–S6) — HKDSE Core: Shape & Space (5 topics) */
(() => {
  "use strict";
  const { C, fmt, signed, clamp, sliderHTML, segHTML, toggleHTML, drawGrid, drawPoint, drawRightAngle, drawPillTag, drawMaskedTag } =
    window.HKMath.core;
  const V = window.HKMath.visualizers;

  const normA = (a) => ((a % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
  const angVec = (ux, uy, vx, vy) => {
    const m = Math.hypot(ux, uy) * Math.hypot(vx, vy) || 1;
    return (Math.acos(clamp((ux * vx + uy * vy) / m, -1, 1)) * 180) / Math.PI;
  };

  // ---------------------------------------------------------------------------
  // 9. Circle Geometry Theorems (Centre, Same Segment, Cyclic Quad, Tangent-Chord)
  // ---------------------------------------------------------------------------
  V.dse_circle = {
    defaultState: { thm: "centre", angA: 2.35, angB: 0.35, angC: -1.65, angD: -0.75 },
    controls(s, lang) {
      let html = segHTML(lang === "yue" ? "圓定理" : "Theorem", "thm", [
        ["centre", lang === "yue" ? "圓心角 2×" : "Centre 2×"],
        ["same", lang === "yue" ? "同弓形/四邊形" : "Same Seg./Quad"],
        ["tan", lang === "yue" ? "弦切角" : "Tangent-Chord"],
      ], s.thm);
      html += `<button type="button" class="action-btn is-secondary" id="dc-diam" style="width:100%">${lang === "yue" ? "將 AB 拉成直徑 (半圓 90°)" : "Snap AB to Diameter (90°)"}</button>`;
      return html;
    },
    bind(el, s, redraw, rebuild) {
      el.querySelectorAll("[data-seg='thm']").forEach((b) => b.addEventListener("click", () => { s.thm = b.dataset.val; rebuild(); }));
      el.querySelector("#dc-diam").addEventListener("click", () => { s.angA = Math.PI; s.angB = 0; if (Math.sin(s.angC) > -0.1) s.angC = -1.2; redraw(); });
    },
    onDown(pt, w, h, s) {
      const cx = w / 2, cy = h / 2 + 4, r = Math.min(w, h) * 0.36;
      const keys = s.thm === "same" ? ["angA", "angB", "angC", "angD"] : ["angA", "angB", "angC"];
      for (const k of keys) {
        if (Math.hypot(pt.x - (cx + Math.cos(s[k]) * r), pt.y - (cy + Math.sin(s[k]) * r)) < 24) return k;
      }
      return null;
    },
    onMove(target, pt, w, h, s) {
      s[target] = Math.atan2(pt.y - (h / 2 + 4), pt.x - w / 2);
    },
    draw(ctx, w, h, s, lang, opts) {
      const cx = w / 2, cy = h / 2 + 4, r = Math.min(w, h) * 0.36;
      const ptOf = (a) => ({ x: cx + Math.cos(a) * r, y: cy + Math.sin(a) * r });
      const pA = ptOf(s.angA), pB = ptOf(s.angB), pC = ptOf(s.angC), pD = ptOf(s.angD);
      const aACB = angVec(pA.x - pC.x, pA.y - pC.y, pB.x - pC.x, pB.y - pC.y);
      const aADB = angVec(pA.x - pD.x, pA.y - pD.y, pB.x - pD.x, pB.y - pD.y);
      const aAOB = aACB * 2;
      const arcCCW = normA(normA(s.angC) - normA(s.angA)) > normA(normA(s.angB) - normA(s.angA));

      ctx.save();
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fillStyle = "#fff"; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = "#c8c1b2"; ctx.stroke();

      if (s.thm === "centre") {
        ctx.beginPath(); ctx.arc(cx, cy, r, s.angA, s.angB, !arcCCW); ctx.strokeStyle = C.teal; ctx.lineWidth = 4.5; ctx.stroke();
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, 32, s.angA, s.angB, !arcCCW); ctx.closePath(); ctx.fillStyle = C.tealSoft; ctx.fill();
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(pA.x, pA.y); ctx.moveTo(cx, cy); ctx.lineTo(pB.x, pB.y); ctx.strokeStyle = C.teal; ctx.lineWidth = 2; ctx.stroke();
        drawPillTag(ctx, cx, cy - 42, opts.hideAns ? "∠AOB=?" : `∠AOB = ${fmt(aAOB, 1)}°`, C.teal, "#f2faf8");
      } else if (s.thm === "same") {
        ctx.beginPath(); ctx.moveTo(pA.x, pA.y); ctx.lineTo(pD.x, pD.y); ctx.lineTo(pB.x, pB.y);
        ctx.strokeStyle = C.teal; ctx.lineWidth = 2.2; ctx.stroke();
        drawPillTag(ctx, pD.x, pD.y + (Math.sin(s.angD) >= 0 ? 22 : -22), opts.hideAns ? "∠ADB=?" : `∠ADB=${fmt(aADB, 1)}°`, C.teal, "#f2faf8");
      } else {
        // Tangent line at A (perpendicular to OA)
        const tx = -Math.sin(s.angA), ty = Math.cos(s.angA);
        ctx.beginPath(); ctx.moveTo(pA.x - tx * 150, pA.y - ty * 150); ctx.lineTo(pA.x + tx * 150, pA.y + ty * 150);
        ctx.strokeStyle = C.teal; ctx.lineWidth = 2.6; ctx.stroke();
        drawPillTag(ctx, pA.x + tx * 88, pA.y + ty * 88 - 14, opts.hideAns ? "∠BAT=?" : `∠BAT = ${fmt(aACB, 1)}°`, C.teal, "#f2faf8");
      }

      // Chords AC, BC, AB
      ctx.beginPath(); ctx.moveTo(pA.x, pA.y); ctx.lineTo(pC.x, pC.y); ctx.lineTo(pB.x, pB.y); ctx.strokeStyle = C.coral; ctx.lineWidth = 2.4; ctx.stroke();
      ctx.setLineDash([4, 4]); ctx.strokeStyle = C.muted; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(pA.x, pA.y); ctx.lineTo(pB.x, pB.y); ctx.stroke(); ctx.setLineDash([]);
      ctx.restore();

      drawPoint(ctx, cx, cy, C.ink, 4.5, "O", 6, 12);
      drawPoint(ctx, pA.x, pA.y, C.cobalt, 8, "A", -18, 12, opts.demo);
      drawPoint(ctx, pB.x, pB.y, C.cobalt, 8, "B", 10, 12, opts.demo);
      drawPoint(ctx, pC.x, pC.y, C.coral, 8, opts.hideAns ? "C" : `C(${fmt(aACB, 1)}°)`, 10, -14, opts.demo);
      if (s.thm === "same") drawPoint(ctx, pD.x, pD.y, C.teal, 8, "D", 10, -14, opts.demo);

      const sameSide = Math.abs(aACB - aADB) < 1;
      return {
        eqMain: s.thm === "centre" ? "∠AOB = 2 × ∠ACB" : s.thm === "tan" ? "∠BAT = ∠ACB (alt. segment)" : sameSide ? "∠ACB = ∠ADB" : "∠ACB + ∠ADB = 180°",
        eqSub: s.thm === "centre" ? `${fmt(aAOB, 1)}° = 2 × ${fmt(aACB, 1)}°` : s.thm === "tan" ? `Tangent-chord angle = ${fmt(aACB, 1)}°` : `${fmt(aACB, 1)}° & ${fmt(aADB, 1)}°`,
        readouts: [
          ["∠ACB", `${fmt(aACB, 1)}°`],
          ["∠AOB", `${fmt(aAOB, 1)}°`],
          [s.thm === "same" ? "∠ADB" : "AB", s.thm === "same" ? `${fmt(aADB, 1)}°` : Math.abs(aAOB - 180) < 1.5 ? "Diameter" : "Chord"],
          [lang === "yue" ? "定律" : "Theorem", s.thm === "centre" ? "2× Centre" : s.thm === "tan" ? "Alt. Segment" : sameSide ? "Same Seg." : "Cyclic Quad"],
        ],
        note:
          lang === "yue"
            ? s.thm === "tan"
              ? `弦切角定理：過 A 點嘅切線同弦 AB 夾角，永遠等於交錯弓形內嘅圓周角 ∠ACB (${fmt(aACB, 1)}°)！`
              : s.thm === "same"
              ? sameSide ? "C 同 D 喺同一邊：同弓形內的圓周角相等。" : "C 同 D 喺兩邊：圓內接四邊形對角互補 (= 180°)。"
              : "圓心角永遠係同弧圓周角嘅兩倍（包括直徑半圓 90° 同優角！）。"
            : s.thm === "tan"
            ? `Tangent-Chord Theorem: the angle between tangent at A and chord AB equals ∠ACB (${fmt(aACB, 1)}°).`
            : s.thm === "same"
            ? sameSide ? "C and D are on the same side of AB → angles in same segment are equal!" : "Opposite sides of AB → cyclic quadrilateral opposite angles sum to 180°!"
            : "Angle at centre is always twice the angle at the circumference (including semi-circle 90°).",
      };
    },
  };

  // ---------------------------------------------------------------------------
  // 10. Equations of Circles & Line Intersections (S5)
  // ---------------------------------------------------------------------------
  V.dse_circ_eq = {
    defaultState: { h: 1, k: 0, r: 2.5, c: 1.5 },
    controls(s, lang) {
      return (
        sliderHTML("ce-h", "Centre h", -3, 3, 0.5, s.h) +
        sliderHTML("ce-k", "Centre k", -3, 3, 0.5, s.k) +
        sliderHTML("ce-r", "Radius r", 1, 4, 0.5, s.r) +
        sliderHTML("ce-c", lang === "yue" ? "水平線 y = c" : "Line y = c", -4, 4, 0.5, s.c)
      );
    },
    bind(el, s, redraw) {
      ["h", "k", "r", "c"].forEach((k) => {
        el.querySelector(`#ce-${k}`).addEventListener("input", (e) => {
          s[k] = parseFloat(e.target.value);
          el.querySelector(`#ce-${k}-val`).textContent = fmt(s[k], 1);
          redraw();
        });
      });
    },
    draw(ctx, w, h, s, lang, opts) {
      const sc = Math.min(w / 12, h / 9), ox = w / 2, oy = h / 2;
      drawGrid(ctx, w, h, ox, oy, sc, -ox / sc, (w - ox) / sc, (oy - h) / sc, oy / sc, { demo: opts.demo });
      const dist = Math.abs(s.c - s.k);
      const diff = s.r * s.r - dist * dist;
      const pts = diff > 1e-5 ? [{ x: s.h - Math.sqrt(diff), y: s.c }, { x: s.h + Math.sqrt(diff), y: s.c }] : Math.abs(diff) <= 1e-5 ? [{ x: s.h, y: s.c }] : [];

      ctx.save();
      ctx.beginPath(); ctx.arc(ox + s.h * sc, oy - s.k * sc, s.r * sc, 0, Math.PI * 2);
      ctx.fillStyle = C.cobaltSoft; ctx.fill(); ctx.strokeStyle = C.cobalt; ctx.lineWidth = 2.6; ctx.stroke();
      ctx.strokeStyle = C.coral; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(0, oy - s.c * sc); ctx.lineTo(w, oy - s.c * sc); ctx.stroke();
      ctx.restore();

      drawPoint(ctx, ox + s.h * sc, oy - s.k * sc, C.cobalt, 6, `(${fmt(s.h, 1)},${fmt(s.k, 1)})`, 8, 16, opts.demo);
      if (!opts.hideAns) pts.forEach((p) => drawPoint(ctx, ox + p.x * sc, oy - p.y * sc, C.teal, 6.5, `(${fmt(p.x, 1)},${fmt(p.y, 1)})`, -20, -14, opts.demo));

      const status = pts.length === 2 ? (lang === "yue" ? "2 交點（割線）" : "2 pts (Secant)") : pts.length === 1 ? (lang === "yue" ? "1 交點（切線!）" : "1 pt (Tangent!)") : (lang === "yue" ? "0 交點（相離）" : "0 pts (Disjoint)");
      const D = -2 * s.h, E = -2 * s.k, F = s.h * s.h + s.k * s.k - s.r * s.r;
      return {
        eqMain: `(x${signed(-s.h, 1)})² + (y${signed(-s.k, 1)})² = ${fmt(s.r * s.r, 2)}`,
        eqSub: `x² + y²${signed(D, 1)}x${signed(E, 1)}y${signed(F, 2)} = 0`,
        readouts: [
          [lang === "yue" ? "圓心" : "Centre", `(${fmt(s.h, 1)}, ${fmt(s.k, 1)})`],
          [lang === "yue" ? "距離 d vs r" : "Dist d vs r", `${fmt(dist, 1)} vs ${fmt(s.r, 1)}`],
          [lang === "yue" ? "交點情況" : "Intersection", status],
          ["Δ", diff > 0.01 ? "> 0" : Math.abs(diff) <= 0.01 ? "= 0" : "< 0"],
        ],
        note:
          lang === "yue"
            ? `當圓心到直線距離 d = r (${fmt(s.r, 1)})，直線剛好同圓相切 (Δ = 0)；d < r 會有 2 個交點；d > r 就唔相交。`
            : `Compare distance d = ${fmt(dist, 1)} to radius r = ${fmt(s.r, 1)}: d < r gives 2 points, d = r is a tangent (Δ = 0), d > r gives none.`,
      };
    },
  };

  // ---------------------------------------------------------------------------
  // 11. Locus in 2D (S5)
  // ---------------------------------------------------------------------------
  V.dse_locus = {
    defaultState: { type: "bisector", t: 0.5 },
    controls(s, lang) {
      return (
        segHTML(lang === "yue" ? "軌跡條件" : "Constraint on P", "type", [
          ["circle", lang === "yue" ? "PA = 定長" : "PA = r"],
          ["bisector", lang === "yue" ? "PA = PB" : "PA = PB"],
          ["parallel", lang === "yue" ? "離線定距" : "Dist to line"],
        ], s.type) +
        sliderHTML("lc-t", lang === "yue" ? "移動動點 P" : "Move Point P", 0, 1, 0.02, s.t)
      );
    },
    bind(el, s, redraw, rebuild) {
      el.querySelectorAll("[data-seg='type']").forEach((b) => b.addEventListener("click", () => { s.type = b.dataset.val; rebuild(); }));
      el.querySelector("#lc-t").addEventListener("input", (e) => { s.t = parseFloat(e.target.value); el.querySelector("#lc-t-val").textContent = fmt(s.t, 2); redraw(); });
    },
    draw(ctx, w, h, s, lang, opts) {
      const sc = Math.min(w / 12, h / 9), ox = w / 2, oy = h / 2;
      drawGrid(ctx, w, h, ox, oy, sc, -ox / sc, (w - ox) / sc, (oy - h) / sc, oy / sc, { demo: opts.demo });
      let eqM = "", eqS = "", desc = "";
      ctx.save();
      if (s.type === "circle") {
        const A = { x: 0, y: 0 }, r = 3;
        const ang = s.t * Math.PI * 2;
        const P = { x: Math.cos(ang) * r, y: Math.sin(ang) * r };
        ctx.beginPath(); ctx.arc(ox, oy, r * sc, 0, Math.PI * 2); ctx.strokeStyle = C.cobalt; ctx.lineWidth = 2.6; ctx.stroke();
        ctx.setLineDash([4, 4]); ctx.strokeStyle = C.coral; ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(ox + P.x * sc, oy - P.y * sc); ctx.stroke(); ctx.setLineDash([]);
        drawPoint(ctx, ox, oy, C.teal, 6, "A(0,0)", 8, 14);
        drawPoint(ctx, ox + P.x * sc, oy - P.y * sc, C.coral, 8, "P", 8, -12, opts.demo);
        eqM = "x² + y² = 9"; eqS = "Circle, centre A, radius 3";
        desc = lang === "yue" ? "動點 P 距離定點 A 永遠係 3，軌跡係一個以 A 為圓心、半徑 3 嘅圓。" : "Every point at fixed distance r = 3 from A forms a circle.";
      } else if (s.type === "bisector") {
        const A = { x: -2, y: 0 }, B = { x: 2, y: 0 };
        const P = { x: 0, y: (s.t - 0.5) * 6 };
        ctx.strokeStyle = C.cobalt; ctx.lineWidth = 2.8;
        ctx.beginPath(); ctx.moveTo(ox, 0); ctx.lineTo(ox, h); ctx.stroke();
        ctx.setLineDash([4, 4]); ctx.strokeStyle = C.coral;
        ctx.beginPath(); ctx.moveTo(ox + A.x * sc, oy); ctx.lineTo(ox, oy - P.y * sc); ctx.lineTo(ox + B.x * sc, oy); ctx.stroke(); ctx.setLineDash([]);
        drawPoint(ctx, ox + A.x * sc, oy, C.teal, 6.5, "A(−2,0)", -46, 18);
        drawPoint(ctx, ox + B.x * sc, oy, C.teal, 6.5, "B(2,0)", 8, 18);
        drawPoint(ctx, ox, oy - P.y * sc, C.coral, 8, `P(0,${fmt(P.y, 1)})`, 10, -12, opts.demo);
        const d = Math.hypot(2, P.y);
        eqM = "x = 0 (⊥ bisector of AB)"; eqS = `PA = PB = ${fmt(d, 2)}`;
        desc = lang === "yue" ? "無論 P 上下點郁，PA 都永遠等於 PB — 軌跡係線段 AB 嘅垂直平分線。" : "All points with PA = PB form the perpendicular bisector of segment AB.";
      } else {
        const d = 2;
        const P = { x: (s.t - 0.5) * 8, y: d };
        ctx.strokeStyle = C.teal; ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.moveTo(0, oy); ctx.lineTo(w, oy); ctx.stroke();
        ctx.strokeStyle = C.cobalt; ctx.lineWidth = 2.6;
        ctx.beginPath(); ctx.moveTo(0, oy - d * sc); ctx.lineTo(w, oy - d * sc); ctx.moveTo(0, oy + d * sc); ctx.lineTo(w, oy + d * sc); ctx.stroke();
        drawPoint(ctx, ox + P.x * sc, oy - P.y * sc, C.coral, 8, "P", 8, -12, opts.demo);
        eqM = "y = +2  or  y = −2"; eqS = "Pair of parallel lines (distance 2 from x-axis)";
        desc = lang === "yue" ? "距離一條無限直線固定距離 d 嘅軌跡，記住有「上下兩條」平行線！" : "Equidistant from a line gives a PAIR of parallel lines (both sides!).";
      }
      ctx.restore();
      return {
        eqMain: eqM,
        eqSub: eqS,
        readouts: [
          [lang === "yue" ? "軌跡形狀" : "Locus Shape", s.type === "circle" ? (lang === "yue" ? "圓形" : "Circle") : s.type === "bisector" ? (lang === "yue" ? "垂直平分線" : "⊥ Bisector") : (lang === "yue" ? "一對平行線" : "2 Parallel Lines")],
          ["t", fmt(s.t, 2)],
        ],
        note: desc,
      };
    },
  };

  // ---------------------------------------------------------------------------
  // 12. Unit Circle, CAST & Trig Graph Transforms (S5)
  // ---------------------------------------------------------------------------
  V.dse_trig_wave = {
    defaultState: { theta: 45, A: 1, k: 1, fn: "sin" },
    controls(s, lang) {
      return (
        segHTML(lang === "yue" ? "函數" : "Function", "fn", [["sin", "sin"], ["cos", "cos"], ["tan", "tan"]], s.fn) +
        sliderHTML("tw-th", "θ (°)", 0, 360, 1, s.theta, "°") +
        sliderHTML("tw-A", lang === "yue" ? "振幅 A" : "Amplitude A", 0.5, 1.5, 0.25, s.A) +
        sliderHTML("tw-k", lang === "yue" ? "頻率 k" : "Frequency k", 0.5, 2, 0.5, s.k)
      );
    },
    bind(el, s, redraw, rebuild) {
      el.querySelectorAll("[data-seg='fn']").forEach((b) => b.addEventListener("click", () => { s.fn = b.dataset.val; rebuild(); }));
      [["#tw-th", "theta", 0, "°"], ["#tw-A", "A", 2, ""], ["#tw-k", "k", 1, ""]].forEach(([sel, key, d, u]) => {
        el.querySelector(sel).addEventListener("input", (e) => { s[key] = parseFloat(e.target.value); el.querySelector(`${sel}-val`).textContent = fmt(s[key], d) + u; redraw(); });
      });
    },
    draw(ctx, w, h, s, lang, opts) {
      const r = Math.min(w * 0.16, h * 0.3), cx = w * 0.22, cy = h * 0.5;
      const gx = w * 0.45, gw = w - gx - 24, amp = r * 0.85;
      const rad = (s.theta * Math.PI) / 180;
      const px = cx + Math.cos(rad) * r, py = cy - Math.sin(rad) * r;
      ctx.save();
      ctx.strokeStyle = C.gridStrong; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(cx - r - 16, cy); ctx.lineTo(cx + r + 16, cy); ctx.moveTo(cx, cy - r - 16); ctx.lineTo(cx, cy + r + 16); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.strokeStyle = "#b9b2a4"; ctx.lineWidth = 2; ctx.stroke();
      ctx.fillStyle = "rgba(88,98,116,0.35)"; ctx.font = "700 16px sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.fillText("A", cx + r * 0.45, cy - r * 0.45); ctx.fillText("S", cx - r * 0.45, cy - r * 0.45);
      ctx.fillText("T", cx - r * 0.45, cy + r * 0.45); ctx.fillText("C", cx + r * 0.45, cy + r * 0.45);
      ctx.strokeStyle = C.coral; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.moveTo(px, cy); ctx.lineTo(px, py); ctx.stroke();
      ctx.strokeStyle = C.teal; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(px, cy); ctx.stroke();
      ctx.strokeStyle = C.cobalt; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(px, py); ctx.stroke();

      // Wave axes
      ctx.strokeStyle = C.axis; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(gx, cy); ctx.lineTo(gx + gw, cy); ctx.moveTo(gx, cy - amp * 1.6); ctx.lineTo(gx, cy + amp * 1.6); ctx.stroke();
      const ev = (deg) => { const d = (s.k * deg * Math.PI) / 180; return s.A * (s.fn === "sin" ? Math.sin(d) : s.fn === "cos" ? Math.cos(d) : Math.tan(d) * 0.45); };
      ctx.strokeStyle = s.fn === "cos" ? C.teal : C.coral; ctx.lineWidth = 2.8; ctx.beginPath();
      let st = false;
      for (let d = 0; d <= 360; d += 2) {
        const v = ev(d); if (!Number.isFinite(v) || Math.abs(v) > 1.8) { st = false; continue; }
        const wx = gx + (d / 360) * gw, wy = cy - v * amp;
        if (!st) { ctx.moveTo(wx, wy); st = true; } else ctx.lineTo(wx, wy);
      }
      ctx.stroke();
      drawPoint(ctx, px, py, C.cobalt, 7, "P", 8, -10, opts.demo);
      const curY = cy - ev(s.theta) * amp;
      if (Math.abs(ev(s.theta)) <= 1.8) drawPoint(ctx, gx + (s.theta / 360) * gw, curY, C.coral, 6, "", 0, 0);
      ctx.restore();
      const period = s.fn === "tan" ? 180 / s.k : 360 / s.k;
      const val = s.fn === "sin" ? Math.sin(rad) : s.fn === "cos" ? Math.cos(rad) : Math.tan(rad);
      return {
        eqMain: `y = ${fmt(s.A, 2)} ${s.fn}(${fmt(s.k, 1)}θ)`,
        eqSub: `Period = ${fmt(period, 0)}° · ${s.fn}(${s.theta}°) = ${Math.abs(Math.cos(rad)) < 1e-4 && s.fn === "tan" ? "Undefined" : fmt(val, 3)}`,
        readouts: [
          [lang === "yue" ? "週期 Period" : "Period", `${fmt(period, 0)}°`],
          [lang === "yue" ? "振幅" : "Amplitude", s.fn === "tan" ? "∞" : fmt(s.A, 2)],
          [`sin ${s.theta}°`, fmt(Math.sin(rad), 3)],
          [`cos ${s.theta}°`, fmt(Math.cos(rad), 3)],
        ],
        note:
          lang === "yue"
            ? `CAST 象限口訣決定正負號；乘大頻率 k 會將波浪壓縮，令週期變成 ${s.fn === "tan" ? "180°" : "360°"} ÷ k = ${fmt(period, 0)}°！`
            : `CAST tells you which trig ratios are positive in each quadrant. Period shrinks to ${s.fn === "tan" ? "180°" : "360°"} / k = ${fmt(period, 0)}°.`,
      };
    },
  };

  // ---------------------------------------------------------------------------
  // 13. Sine Rule, Cosine Rule, Area & Ambiguous Case (S5)
  // ---------------------------------------------------------------------------
  V.dse_tri_rule = {
    defaultState: { a: { x: 0.25, y: 0.72 }, b: { x: 0.74, y: 0.72 }, c: { x: 0.44, y: 0.24 }, showSSA: false },
    controls(s, lang) {
      return toggleHTML("tr-ssa", lang === "yue" ? "顯示 SSA 兩解示範" : "Show Ambiguous Case (SSA)", s.showSSA);
    },
    bind(el, s, redraw) {
      el.querySelector("#tr-ssa").addEventListener("change", (e) => { s.showSSA = e.target.checked; redraw(); });
    },
    onDown(pt, w, h, s) {
      if (s.showSSA) return null;
      for (const k of ["a", "b", "c"]) {
        if (Math.hypot(pt.x - s[k].x * w, pt.y - s[k].y * h) < 24) return k;
      }
      return null;
    },
    onMove(target, pt, w, h, s) {
      s[target] = { x: clamp(pt.x / w, 0.1, 0.9), y: clamp(pt.y / h, 0.14, 0.86) };
    },
    draw(ctx, w, h, s, lang, opts) {
      ctx.save();
      if (s.showSSA) {
        // Fixed classic SSA ambiguous case: A=35°, b=5.5, a=3.8
        const sc = Math.min(w / 9.5, h / 6.5);
        const Ax = w * 0.22, Ay = h * 0.76;
        const th = (35 * Math.PI) / 180, bSide = 5.2, aSide = 3.6;
        const Cx = Ax + bSide * Math.cos(th) * sc, Cy = Ay - bSide * Math.sin(th) * sc;
        const hgt = bSide * Math.sin(th);
        const dx = Math.sqrt(aSide * aSide - hgt * hgt);
        const B1x = Ax + (bSide * Math.cos(th) + dx) * sc;
        const B2x = Ax + (bSide * Math.cos(th) - dx) * sc;
        ctx.strokeStyle = C.axis; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(Ax - 10, Ay); ctx.lineTo(w - 40, Ay); ctx.stroke();
        ctx.beginPath(); ctx.arc(Cx, Cy, aSide * sc, 0.15, Math.PI - 0.15); ctx.setLineDash([5, 4]); ctx.strokeStyle = C.coral; ctx.lineWidth = 1.8; ctx.stroke(); ctx.setLineDash([]);
        ctx.beginPath(); ctx.moveTo(Ax, Ay); ctx.lineTo(Cx, Cy); ctx.lineTo(B1x, Ay); ctx.strokeStyle = C.cobalt; ctx.lineWidth = 2.6; ctx.stroke();
        ctx.beginPath(); ctx.moveTo(Cx, Cy); ctx.lineTo(B2x, Ay); ctx.strokeStyle = C.coral; ctx.lineWidth = 2.6; ctx.stroke();
        drawPoint(ctx, Ax, Ay, C.cobalt, 7, "A(35°)", -28, 18);
        drawPoint(ctx, Cx, Cy, C.cobalt, 7, "C", -4, -18);
        drawPoint(ctx, B1x, Ay, C.cobalt, 7, "B₁ (acute)", -24, 18);
        drawPoint(ctx, B2x, Ay, C.coral, 7, "B₂ (obtuse)", -32, 18);
        ctx.restore();
        return {
          eqMain: "SSA Ambiguous Case: 2 Valid Triangles!",
          eqSub: "a = 3.6, b = 5.2, ∠A = 35°  (h < a < b)",
          readouts: [
            ["∠B₁ (acute)", "≈ 56.0°"],
            ["∠B₂ (180°−B₁)", "≈ 124.0°"],
            ["Height h", fmt(hgt, 2)],
            [lang === "yue" ? "解數" : "Solutions", "2 △s"],
          ],
          note:
            lang === "yue"
              ? "因為 h < a < b，圓弧會同底線相交兩次，所以 B 可以係銳角或鈍角（兩角互補）！"
              : "Because h < a < b, the arc cuts the baseline twice — producing an acute B₁ and obtuse B₂ = 180° − B₁!",
        };
      }
      const A = { x: s.a.x * w, y: s.a.y * h }, B = { x: s.b.x * w, y: s.b.y * h }, Cv = { x: s.c.x * w, y: s.c.y * h };
      const sc = 1 / 40;
      const sideA = Math.hypot(B.x - Cv.x, B.y - Cv.y) * sc;
      const sideB = Math.hypot(A.x - Cv.x, A.y - Cv.y) * sc;
      const sideC = Math.hypot(A.x - B.x, A.y - B.y) * sc;
      const angA = angVec(B.x - A.x, B.y - A.y, Cv.x - A.x, Cv.y - A.y);
      const angB = angVec(A.x - B.x, A.y - B.y, Cv.x - B.x, Cv.y - B.y);
      const angC = angVec(A.x - Cv.x, A.y - Cv.y, B.x - Cv.x, B.y - Cv.y);
      const area = 0.5 * sideA * sideB * Math.sin((angC * Math.PI) / 180);
      const ratio = sideA / Math.sin((angA * Math.PI) / 180);

      ctx.beginPath(); ctx.moveTo(A.x, A.y); ctx.lineTo(B.x, B.y); ctx.lineTo(Cv.x, Cv.y); ctx.closePath();
      ctx.fillStyle = C.cobaltSoft; ctx.fill(); ctx.strokeStyle = C.cobalt; ctx.lineWidth = 2.6; ctx.stroke();
      ctx.restore();
      drawPoint(ctx, A.x, A.y, C.cobalt, 8, `A(${fmt(angA, 0)}°)`, -28, 18, opts.demo);
      drawPoint(ctx, B.x, B.y, C.cobalt, 8, `B(${fmt(angB, 0)}°)`, 10, 18, opts.demo);
      drawPoint(ctx, Cv.x, Cv.y, C.coral, 8, `C(${fmt(angC, 0)}°)`, -12, -18, opts.demo);

      return {
        eqMain: `a/sin A = b/sin B = c/sin C ≈ ${fmt(ratio, 2)}`,
        eqSub: `Area = ½ab sin C ≈ ${fmt(area, 2)}`,
        readouts: [
          ["a, b, c", `${fmt(sideA, 1)}, ${fmt(sideB, 1)}, ${fmt(sideC, 1)}`],
          ["a/sin A", fmt(ratio, 2)],
          ["b/sin B", fmt(sideB / Math.sin((angB * Math.PI) / 180), 2)],
          [lang === "yue" ? "面積" : "Area", fmt(area, 2)],
        ],
        note:
          lang === "yue"
            ? "正弦公式嘅三個比例永遠完全相等（其實就係外接圓直徑 2R！）。"
            : "Notice a/sin A, b/sin B, and c/sin C match identically — equal to the circumcircle diameter 2R!",
      };
    },
  };
})();
