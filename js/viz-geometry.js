/* HK Math Lab (S1–S3) — Strand 2: Measures, Shape & Space Visualizers */
(() => {
  "use strict";
  const { C, fmt, signed, clamp, roundHalf, sliderHTML, segHTML, toggleHTML, drawGrid, drawPoint, drawRightAngle, drawArrow, drawPillTag, drawMaskedTag, drawPanelFrame } =
    window.HKMath.core;
  const V = window.HKMath.visualizers;

  const deg2rad = (d) => (d * Math.PI) / 180;
  const rad2deg = (r) => (r * 180) / Math.PI;

  // ---------------------------------------------------------------------------
  // 8. Angles & Parallel Lines (Transversal F / Z / C) (S1–S2)
  // ---------------------------------------------------------------------------
  V.angles = {
    defaultState: { ang: 58, pair: "corr" },
    controls(s, lang) {
      return (
        sliderHTML("ang-deg", lang === "yue" ? "截線角度 α" : "Transversal angle α", 25, 155, 1, s.ang, "°") +
        segHTML(
          lang === "yue" ? "角關係" : "Angle Pair",
          "pair",
          [
            ["corr", lang === "yue" ? "同位角 (F)" : "Corr. (F)"],
            ["alt", lang === "yue" ? "內錯角 (Z)" : "Alt. (Z)"],
            ["int", lang === "yue" ? "同旁內角 (C)" : "Interior (C)"],
          ],
          s.pair
        )
      );
    },
    bind(el, s, redraw, rebuild) {
      el.querySelector("#ang-deg").addEventListener("input", (e) => {
        s.ang = parseInt(e.target.value, 10);
        el.querySelector("#ang-deg-val").textContent = `${s.ang}°`;
        redraw();
      });
      el.querySelectorAll("[data-seg='pair']").forEach((b) =>
        b.addEventListener("click", () => {
          s.pair = b.dataset.val;
          rebuild();
        })
      );
    },
    draw(ctx, w, h, s, lang, opts) {
      const y1 = h * 0.34, y2 = h * 0.68;
      const cx = w * 0.5, cy = (y1 + y2) / 2;
      const rad = deg2rad(s.ang);
      const dx = Math.cos(rad), dy = -Math.sin(rad); // screen y down

      const ix1 = cx + ((y1 - cy) / dy) * dx;
      const ix2 = cx + ((y2 - cy) / dy) * dx;
      const left = 56, right = w - 56;

      ctx.save();
      // Parallel lines AB & CD
      ctx.strokeStyle = C.cobalt;
      ctx.lineWidth = opts.demo ? 3.2 : 2.6;
      ctx.beginPath();
      ctx.moveTo(left, y1); ctx.lineTo(right, y1);
      ctx.moveTo(left, y2); ctx.lineTo(right, y2);
      ctx.stroke();

      // Parallel chevrons
      const drawChev = (x, y) => {
        ctx.beginPath();
        ctx.moveTo(x - 6, y - 6); ctx.lineTo(x + 2, y); ctx.lineTo(x - 6, y + 6);
        ctx.stroke();
      };
      drawChev(left + 44, y1);
      drawChev(left + 44, y2);

      // Transversal line
      const len = Math.max(w, h) * 0.55;
      ctx.strokeStyle = C.ink;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(cx - dx * len, cy - dy * len);
      ctx.lineTo(cx + dx * len, cy + dy * len);
      ctx.stroke();

      const drawSector = (x, y, aStart, aEnd, color, label) => {
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.arc(x, y, 36, aStart, aEnd, false);
        ctx.closePath();
        ctx.fillStyle = color === C.coral ? C.coralSoft : C.tealSoft;
        ctx.fill();
        ctx.beginPath();
        ctx.arc(x, y, 36, aStart, aEnd, false);
        ctx.strokeStyle = color;
        ctx.lineWidth = 2.2;
        ctx.stroke();
        const mid = (aStart + aEnd) / 2;
        ctx.font = '700 12px "JetBrains Mono", monospace';
        ctx.fillStyle = color;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(label, x + Math.cos(mid) * 52, y + Math.sin(mid) * 52);
      };

      const supp = 180 - s.ang;
      let pairVal = s.ang, relation = "";
      if (s.pair === "corr") {
        // Corresponding (F): above-right at both intersections
        drawSector(ix1, y1, -rad, 0, C.coral, `${s.ang}°`);
        drawSector(ix2, y2, -rad, 0, C.teal, opts.hideAns ? "?" : `${s.ang}°`);
        pairVal = s.ang;
        relation = lang === "yue" ? "同位角相等 (corr. ∠s, AB ∥ CD)" : "Corresponding angles are EQUAL";
      } else if (s.pair === "alt") {
        // Alternate interior (Z): below-left at top line, above-right at bottom line
        ctx.strokeStyle = C.teal;
        ctx.lineWidth = 4;
        ctx.globalAlpha = 0.22;
        ctx.beginPath();
        ctx.moveTo(left + 20, y1); ctx.lineTo(ix1, y1); ctx.lineTo(ix2, y2); ctx.lineTo(right - 20, y2);
        ctx.stroke();
        ctx.globalAlpha = 1;
        drawSector(ix1, y1, Math.PI - rad, Math.PI, C.coral, `${s.ang}°`);
        drawSector(ix2, y2, -rad, 0, C.teal, opts.hideAns ? "?" : `${s.ang}°`);
        pairVal = s.ang;
        relation = lang === "yue" ? "內錯角相等 (alt. ∠s, AB ∥ CD)" : "Alternate interior angles are EQUAL";
      } else {
        // Interior same side (C): below-right at top line, above-right at bottom line
        ctx.strokeStyle = C.teal;
        ctx.lineWidth = 4;
        ctx.globalAlpha = 0.22;
        ctx.beginPath();
        ctx.moveTo(right - 20, y1); ctx.lineTo(ix1, y1); ctx.lineTo(ix2, y2); ctx.lineTo(right - 20, y2);
        ctx.stroke();
        ctx.globalAlpha = 1;
        drawSector(ix1, y1, 0, Math.PI - rad, C.teal, opts.hideAns ? "?" : `${supp}°`);
        drawSector(ix2, y2, -rad, 0, C.coral, `${s.ang}°`);
        pairVal = supp;
        relation = lang === "yue" ? "同旁內角互補 (int. ∠s, AB ∥ CD)" : "Interior angles sum to 180°";
      }

      drawPillTag(ctx, w / 2, 32, relation, C.ink, "#f6f4ef");
      ctx.restore();

      return {
        eqMain: s.pair === "int" ? `${s.ang}° + ${pairVal}° = 180°` : `α = β = ${pairVal}°`,
        eqSub: s.pair === "corr" ? "corr. ∠s, AB ∥ CD" : s.pair === "alt" ? "alt. ∠s, AB ∥ CD" : "int. ∠s, AB ∥ CD",
        readouts: [
          ["α", `${s.ang}°`],
          ["β", `${pairVal}°`],
          [lang === "yue" ? "角度關係" : "Relation", s.pair === "int" ? "α + β = 180°" : "α = β"],
          [lang === "yue" ? "形狀提示" : "Shape Clue", s.pair === "corr" ? "F" : s.pair === "alt" ? "Z" : "C"],
        ],
        note:
          lang === "yue"
            ? s.pair === "int"
              ? `同旁內角（C 型）唔係相等，而係加埋等於 180°！依家 ${s.ang}° + ${supp}° = 180°。`
              : `只要 AB ∥ CD，${s.pair === "corr" ? "同位角（F 型）" : "內錯角（Z 型）"}永遠相等！`
            : s.pair === "int"
            ? `C-shape interior angles are supplementary: ${s.ang}° + ${supp}° = 180°.`
            : `Whenever AB ∥ CD, ${s.pair === "corr" ? "F-shape corresponding" : "Z-shape alternate"} angles are always equal.`,
      };
    },
  };

  // ---------------------------------------------------------------------------
  // 9. Triangles: Angle Sum, Exterior Angle & Similarity (S1–S2)
  // ---------------------------------------------------------------------------
  V.triangles = {
    defaultState: {
      a: { x: 0.34, y: 0.24 },
      b: { x: 0.22, y: 0.72 },
      c: { x: 0.62, y: 0.72 },
      showExt: true,
      showSim: false,
      k: 0.6,
    },
    controls(s, lang) {
      return (
        toggleHTML("tri-ext", lang === "yue" ? "顯示外角 (Exterior ∠)" : "Show Exterior Angle", s.showExt) +
        toggleHTML("tri-sim", lang === "yue" ? "顯示相似三角形 (×k)" : "Show Similar △ (×k)", s.showSim) +
        (s.showSim ? sliderHTML("tri-k", lang === "yue" ? "放大／縮小比例 k" : "Scale Factor k", 0.4, 1.3, 0.1, s.k) : "")
      );
    },
    bind(el, s, redraw, rebuild) {
      el.querySelector("#tri-ext").addEventListener("change", (e) => { s.showExt = e.target.checked; redraw(); });
      el.querySelector("#tri-sim").addEventListener("change", (e) => { s.showSim = e.target.checked; rebuild(); });
      const kInp = el.querySelector("#tri-k");
      if (kInp) {
        kInp.addEventListener("input", () => {
          s.k = parseFloat(kInp.value);
          el.querySelector("#tri-k-val").textContent = fmt(s.k, 1);
          redraw();
        });
      }
    },
    onDown(pt, w, h, s) {
      const box = s.showSim ? { x: 12, y: 38, w: (w - 30) / 2 - 4, h: h - 50 } : { x: 0, y: 0, w, h };
      for (const key of ["a", "b", "c"]) {
        if (Math.hypot(pt.x - (box.x + s[key].x * box.w), pt.y - (box.y + s[key].y * box.h)) < 24) return key;
      }
      return null;
    },
    onMove(target, pt, w, h, s) {
      const box = s.showSim ? { x: 12, y: 38, w: (w - 30) / 2 - 4, h: h - 50 } : { x: 0, y: 0, w, h };
      s[target] = { x: clamp((pt.x - box.x) / box.w, 0.1, 0.88), y: clamp((pt.y - box.y) / box.h, 0.14, 0.86) };
    },
    draw(ctx, w, h, s, lang, opts) {
      let r1 = { x: 0, y: 0, w, h }, r2 = null;
      if (s.showSim) {
        const pad = 10, gap = 10, pw = (w - pad * 2 - gap) / 2, ph = h - pad * 2;
        r1 = drawPanelFrame(ctx, pad, pad, pw, ph, lang === "yue" ? "圖 1：原三角形 △ABC（可拖動頂點）" : "Fig 1: Original △ABC (Drag corners)", C.cobalt);
        r2 = drawPanelFrame(ctx, pad + pw + gap, pad, pw, ph, lang === "yue" ? `圖 2：相似三角形 (邊長 ×${fmt(s.k, 1)})` : `Fig 2: Similar △A′B′C′ (Sides ×${fmt(s.k, 1)})`, C.teal);
      }

      const A = { x: r1.x + s.a.x * r1.w, y: r1.y + s.a.y * r1.h };
      const B = { x: r1.x + s.b.x * r1.w, y: r1.y + s.b.y * r1.h };
      const Cv = { x: r1.x + s.c.x * r1.w, y: r1.y + s.c.y * r1.h };

      const ang = (p, u, v) => {
        const ax = u.x - p.x, ay = u.y - p.y, bx = v.x - p.x, by = v.y - p.y;
        const m = Math.hypot(ax, ay) * Math.hypot(bx, by) || 1;
        return rad2deg(Math.acos(clamp((ax * bx + ay * by) / m, -1, 1)));
      };
      const aA = ang(A, B, Cv), aB = ang(B, A, Cv), aC = ang(Cv, A, B);
      const extC = aA + aB;

      ctx.save();
      ctx.beginPath(); ctx.rect(r1.x, r1.y, r1.w, r1.h); ctx.clip();
      ctx.beginPath();
      ctx.moveTo(A.x, A.y); ctx.lineTo(B.x, B.y); ctx.lineTo(Cv.x, Cv.y); ctx.closePath();
      ctx.fillStyle = C.cobaltSoft; ctx.fill();
      ctx.strokeStyle = C.cobalt; ctx.lineWidth = opts.demo ? 3 : 2.4; ctx.stroke();

      if (s.showExt) {
        const len = Math.hypot(Cv.x - B.x, Cv.y - B.y) || 1;
        const ux = (Cv.x - B.x) / len, uy = (Cv.y - B.y) / len;
        const ex = Cv.x + ux * 68, ey = Cv.y + uy * 68;
        ctx.beginPath(); ctx.setLineDash([5, 4]);
        ctx.moveTo(Cv.x, Cv.y); ctx.lineTo(ex, ey);
        ctx.strokeStyle = C.coral; ctx.lineWidth = 2.2; ctx.stroke(); ctx.setLineDash([]);
        drawPillTag(ctx, Cv.x + ux * 34, Cv.y + uy * 34 - 20, opts.hideAns ? "ext=?" : `${fmt(extC, 1)}°`, C.coral, "#fff8f6");
      }
      ctx.restore();

      if (s.showSim && r2) {
        ctx.save();
        ctx.beginPath(); ctx.rect(r2.x, r2.y, r2.w, r2.h); ctx.clip();
        const sx = r2.x + r2.w / 2, sy = r2.y + r2.h * 0.5;
        const cx = (A.x + B.x + Cv.x) / 3, cy = (A.y + B.y + Cv.y) / 3;
        const map = (p) => ({ x: sx + (p.x - cx) * s.k, y: sy + (p.y - cy) * s.k });
        const sA = map(A), sB = map(B), sC = map(Cv);
        ctx.beginPath();
        ctx.moveTo(sA.x, sA.y); ctx.lineTo(sB.x, sB.y); ctx.lineTo(sC.x, sC.y); ctx.closePath();
        ctx.fillStyle = C.tealSoft; ctx.fill();
        ctx.strokeStyle = C.teal; ctx.lineWidth = 2.4; ctx.stroke();
        drawPillTag(ctx, sx, r2.y + r2.h - 22, opts.hideAns ? "Area ×?" : `Area ×${fmt(s.k * s.k, 2)} (∠s equal!)`, C.teal, "#f2faf8");
        ctx.restore();
      }

      drawPoint(ctx, A.x, A.y, C.cobalt, 8, `A(${fmt(aA, 0)}°)`, -24, -16, opts.demo);
      drawPoint(ctx, B.x, B.y, C.cobalt, 8, `B(${fmt(aB, 0)}°)`, -24, 16, opts.demo);
      drawPoint(ctx, Cv.x, Cv.y, C.coral, 8, opts.hideAns ? "C(?)" : `C(${fmt(aC, 0)}°)`, 8, 16, opts.demo);

      return {
        eqMain: `∠A + ∠B + ∠C = ${fmt(aA + aB + aC, 0)}°`,
        eqSub: `ext. ∠C = ∠A + ∠B = ${fmt(aA, 1)}° + ${fmt(aB, 1)}° = ${fmt(extC, 1)}°`,
        readouts: [
          ["∠A", `${fmt(aA, 1)}°`],
          ["∠B", `${fmt(aB, 1)}°`],
          ["∠C", `${fmt(aC, 1)}°`],
          [lang === "yue" ? "外角 ∠ACD" : "Exterior ∠", `${fmt(extC, 1)}°`],
        ],
        note:
          lang === "yue"
            ? s.showSim
              ? `相似三角形邊長比係 k = ${fmt(s.k, 1)}，所有對應角完全相等，而面積比係 k² = ${fmt(s.k * s.k, 2)}！`
              : `無論點拖動 A、B、C，內角和永遠等於 180°，而外角一定等於對面兩隻內角相加。`
            : s.showSim
            ? `Similar triangles keep the exact same angles, while side lengths scale by k = ${fmt(s.k, 1)} and area scales by k² = ${fmt(s.k * s.k, 2)}.`
            : `No matter how you drag A, B, or C, interior angles sum to 180° and the exterior angle equals the sum of the opposite two.`,
      };
    },
  };

  // ---------------------------------------------------------------------------
  // 10. Pythagoras' Theorem (Visual Squares Proof) (S2)
  // ---------------------------------------------------------------------------
  V.pythagoras = {
    defaultState: { a: 3, b: 4 },
    controls(s, lang) {
      return (
        sliderHTML("py-a", lang === "yue" ? "直角邊 a" : "Leg a", 2, 7, 1, s.a) +
        sliderHTML("py-b", lang === "yue" ? "直角邊 b" : "Leg b", 2, 7, 1, s.b) +
        `<div class="btn-row">
          <button type="button" class="action-btn is-secondary" data-triple="3,4">3-4-5</button>
          <button type="button" class="action-btn is-secondary" data-triple="5,12">5-12-13</button>
          <button type="button" class="action-btn is-secondary" data-triple="6,8">6-8-10</button>
        </div>`
      );
    },
    bind(el, s, redraw, rebuild) {
      ["a", "b"].forEach((k) => {
        const inp = el.querySelector(`#py-${k}`);
        inp.addEventListener("input", () => {
          s[k] = parseInt(inp.value, 10);
          el.querySelector(`#py-${k}-val`).textContent = s[k];
          redraw();
        });
      });
      el.querySelectorAll("[data-triple]").forEach((btn) =>
        btn.addEventListener("click", () => {
          const [ta, tb] = btn.dataset.triple.split(",").map(Number);
          s.a = ta; s.b = tb;
          rebuild();
        })
      );
    },
    draw(ctx, w, h, s, lang, opts) {
      const a = s.a, b = s.b;
      const c2 = a * a + b * b;
      const c = Math.sqrt(c2);
      const scale = Math.min(w / (b + a + 4), h / (a + b + 4), 28);
      // Right-angle corner R at lower-left-ish center
      const ox = w * 0.44 - (b * scale) * 0.12;
      const oy = h * 0.62;
      const R = { x: ox, y: oy };
      const P = { x: ox, y: oy - a * scale }; // top
      const Q = { x: ox + b * scale, y: oy }; // right

      ctx.save();
      // Square on leg a (left)
      ctx.fillStyle = C.cobaltSoft; ctx.strokeStyle = C.cobalt; ctx.lineWidth = 2;
      ctx.fillRect(R.x - a * scale, P.y, a * scale, a * scale);
      ctx.strokeRect(R.x - a * scale, P.y, a * scale, a * scale);
      ctx.fillStyle = C.cobalt; ctx.font = `700 ${opts.demo ? 15 : 13}px "JetBrains Mono", monospace`;
      ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.fillText(`a²=${a * a}`, R.x - (a * scale) / 2, P.y + (a * scale) / 2);

      // Square on leg b (bottom)
      ctx.fillStyle = C.tealSoft; ctx.strokeStyle = C.teal;
      ctx.fillRect(R.x, R.y, b * scale, b * scale);
      ctx.strokeRect(R.x, R.y, b * scale, b * scale);
      ctx.fillStyle = C.teal;
      ctx.fillText(`b²=${b * b}`, R.x + (b * scale) / 2, R.y + (b * scale) / 2);

      // Square on hypotenuse c (outward normal from P -> Q)
      const vx = Q.x - P.x, vy = Q.y - P.y;
      const nx = vy, ny = -vx; // outward upward-right normal
      const S1 = { x: P.x + nx, y: P.y + ny };
      const S2 = { x: Q.x + nx, y: Q.y + ny };
      ctx.beginPath();
      ctx.moveTo(P.x, P.y); ctx.lineTo(Q.x, Q.y); ctx.lineTo(S2.x, S2.y); ctx.lineTo(S1.x, S1.y); ctx.closePath();
      ctx.fillStyle = C.coralSoft; ctx.fill();
      ctx.strokeStyle = C.coral; ctx.stroke();

      const hcx = (P.x + Q.x + S1.x + S2.x) / 4;
      const hcy = (P.y + Q.y + S1.y + S2.y) / 4;
      ctx.fillStyle = C.coral;
      ctx.fillText(opts.hideAns ? "c²=?" : `c²=${c2}`, hcx, hcy);

      // Triangle itself
      ctx.beginPath();
      ctx.moveTo(R.x, R.y); ctx.lineTo(P.x, P.y); ctx.lineTo(Q.x, Q.y); ctx.closePath();
      ctx.fillStyle = "#fff"; ctx.fill();
      ctx.strokeStyle = C.ink; ctx.lineWidth = 2.4; ctx.stroke();
      drawRightAngle(ctx, R.x, R.y, 0, -1, 1, 0, 14, C.ink);

      // Side labels
      ctx.fillStyle = C.ink; ctx.font = '700 12px "JetBrains Mono", monospace';
      ctx.fillText(`a=${a}`, R.x + 18, (R.y + P.y) / 2);
      ctx.fillText(`b=${b}`, (R.x + Q.x) / 2, R.y - 12);
      ctx.restore();

      const exact = Number.isInteger(c);
      return {
        eqMain: `c² = ${a}² + ${b}² = ${a * a} + ${b * b} = ${c2}`,
        eqSub: exact ? `c = √${c2} = ${c} (Pythagorean triple!)` : `c = √${c2} ≈ ${fmt(c, 2)}`,
        readouts: [
          ["a²", a * a],
          ["b²", b * b],
          ["c²", c2],
          [lang === "yue" ? "斜邊 c" : "Hypotenuse c", exact ? c : `√${c2} ≈ ${fmt(c, 2)}`],
        ],
        note:
          lang === "yue"
            ? exact
              ? `太好啦！(${a}, ${b}, ${c}) 係常用嘅畢氏數組，考試見到即刻秒答！`
              : `兩邊正方形面積相加：${a * a} + ${b * b} = ${c2}，開方根就搵到斜邊 c ≈ ${fmt(c, 2)}。`
            : exact
            ? `Nice! (${a}, ${b}, ${c}) is a classic Pythagorean triple — worth memorizing for HKDSE!`
            : `The two smaller squares add up exactly to the tilted square: ${a * a} + ${b * b} = ${c2}.`,
      };
    },
  };

  // ---------------------------------------------------------------------------
  // 11. Transformations on Coordinate Plane (S1–S2)
  // ---------------------------------------------------------------------------
  V.transform = {
    defaultState: { type: "rot", tx: 3, ty: 2, axis: "x", rot: 90, k: 2 },
    controls(s, lang) {
      let html = segHTML(
        lang === "yue" ? "變換類型" : "Transformation",
        "type",
        [
          ["trans", lang === "yue" ? "平移" : "Translate"],
          ["ref", lang === "yue" ? "反射" : "Reflect"],
          ["rot", lang === "yue" ? "旋轉" : "Rotate"],
          ["scale", lang === "yue" ? "放大" : "Enlarge"],
        ],
        s.type
      );
      if (s.type === "trans") {
        html += sliderHTML("tr-tx", "Δx", -5, 5, 1, s.tx) + sliderHTML("tr-ty", "Δy", -4, 4, 1, s.ty);
      } else if (s.type === "ref") {
        html += segHTML(lang === "yue" ? "對稱軸" : "Mirror line", "axis", [["x", "x-axis"], ["y", "y-axis"], ["yx", "y = x"]], s.axis);
      } else if (s.type === "rot") {
        html += segHTML(lang === "yue" ? "逆時針角度" : "Anticlockwise about O", "rot", [["90", "90°"], ["180", "180°"], ["270", "270°"]], String(s.rot));
      } else {
        html += sliderHTML("tr-k", lang === "yue" ? "比例 k" : "Scale k", 0.5, 2.5, 0.5, s.k);
      }
      return html;
    },
    bind(el, s, redraw, rebuild) {
      el.querySelectorAll("[data-seg='type']").forEach((b) => b.addEventListener("click", () => { s.type = b.dataset.val; rebuild(); }));
      el.querySelectorAll("[data-seg='axis']").forEach((b) => b.addEventListener("click", () => { s.axis = b.dataset.val; rebuild(); }));
      el.querySelectorAll("[data-seg='rot']").forEach((b) => b.addEventListener("click", () => { s.rot = parseInt(b.dataset.val, 10); rebuild(); }));
      [["#tr-tx", "tx", 0], ["#tr-ty", "ty", 0], ["#tr-k", "k", 1]].forEach(([sel, key, d]) => {
        const inp = el.querySelector(sel);
        if (!inp) return;
        inp.addEventListener("input", () => {
          s[key] = parseFloat(inp.value);
          el.querySelector(`${sel}-val`).textContent = fmt(s[key], d);
          redraw();
        });
      });
    },
    draw(ctx, w, h, s, lang, opts) {
      const scale = Math.min(w / 14, h / 10);
      const ox = w / 2, oy = h / 2;
      drawGrid(ctx, w, h, ox, oy, scale, -ox / scale, (w - ox) / scale, (oy - h) / scale, oy / scale, { demo: opts.demo });
      const orig = [{ x: 1, y: 1 }, { x: 3, y: 1 }, { x: 1, y: 3 }];
      let rule = "";
      const fn = (p) => {
        if (s.type === "trans") { rule = `(x, y) → (x${signed(s.tx, 0)}, y${signed(s.ty, 0)})`; return { x: p.x + s.tx, y: p.y + s.ty }; }
        if (s.type === "ref") {
          if (s.axis === "x") { rule = "(x, y) → (x, −y)"; return { x: p.x, y: -p.y }; }
          if (s.axis === "y") { rule = "(x, y) → (−x, y)"; return { x: -p.x, y: p.y }; }
          rule = "(x, y) → (y, x)"; return { x: p.y, y: p.x };
        }
        if (s.type === "rot") {
          if (s.rot === 90) { rule = "(x, y) → (−y, x)"; return { x: -p.y, y: p.x }; }
          if (s.rot === 180) { rule = "(x, y) → (−x, −y)"; return { x: -p.x, y: -p.y }; }
          rule = "(x, y) → (y, −x)"; return { x: p.y, y: -p.x };
        }
        rule = `(x, y) → (${fmt(s.k, 1)}x, ${fmt(s.k, 1)}y)`;
        return { x: p.x * s.k, y: p.y * s.k };
      };
      const img = orig.map(fn);

      // Mirror line y = x
      if (s.type === "ref" && s.axis === "yx") {
        ctx.save(); ctx.setLineDash([6, 5]); ctx.strokeStyle = C.teal; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(ox - 6 * scale, oy + 6 * scale); ctx.lineTo(ox + 6 * scale, oy - 6 * scale); ctx.stroke();
        ctx.restore();
      }

      const drawPoly = (pts, fill, stroke, lblPrefix) => {
        ctx.save();
        ctx.beginPath();
        pts.forEach((p, i) => {
          const px = ox + p.x * scale, py = oy - p.y * scale;
          if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        });
        ctx.closePath(); ctx.fillStyle = fill; ctx.fill();
        ctx.strokeStyle = stroke; ctx.lineWidth = 2.4; ctx.stroke();
        ctx.restore();
        const names = ["A", "B", "C"];
        pts.forEach((p, i) => {
          if (lblPrefix && i > 0 && opts.hideAns) return;
          drawPoint(ctx, ox + p.x * scale, oy - p.y * scale, stroke, 5.5, `${names[i]}${lblPrefix}`, 6, i === 2 ? -12 : 12, opts.demo);
        });
      };
      drawPoly(orig, C.cobaltSoft, C.cobalt, "");
      if (!opts.hideAns) drawPoly(img, C.coralSoft, C.coral, "′");
      else drawMaskedTag(ctx, ox + img[1].x * scale, oy - img[1].y * scale, "?");

      const a0 = orig[1], a1 = img[1];
      return {
        eqMain: rule,
        eqSub: `B(${a0.x}, ${a0.y}) → B′(${fmt(a1.x, 1)}, ${fmt(a1.y, 1)})`,
        readouts: [
          ["A → A′", `(${orig[0].x},${orig[0].y}) → (${fmt(img[0].x, 1)},${fmt(img[0].y, 1)})`],
          ["B → B′", `(${a0.x},${a0.y}) → (${fmt(a1.x, 1)},${fmt(a1.y, 1)})`],
          ["C → C′", `(${orig[2].x},${orig[2].y}) → (${fmt(img[2].x, 1)},${fmt(img[2].y, 1)})`],
          [lang === "yue" ? "全等定相似？" : "Congruent?", s.type === "scale" && s.k !== 1 ? (lang === "yue" ? "相似" : "Similar") : (lang === "yue" ? "全等" : "Congruent")],
        ],
        note:
          lang === "yue"
            ? `平移、反射、旋轉會保持圖形大小不變（全等）；只有放大／縮小先會令面積變 k² 倍（相似）。`
            : `Translation, reflection, and rotation produce congruent shapes; enlargement scales side lengths by k and area by k².`,
      };
    },
  };

  // ---------------------------------------------------------------------------
  // 12. 3D Solids: Volume & Surface Area (S1–S3)
  // ---------------------------------------------------------------------------
  V.solid3d = {
    defaultState: { shape: "cone", r: 3, h: 6, yaw: 0.6 },
    controls(s, lang) {
      return (
        segHTML(
          lang === "yue" ? "立體形狀" : "3D Solid",
          "shape",
          [
            ["cyl", lang === "yue" ? "圓柱" : "Cylinder"],
            ["cone", lang === "yue" ? "圓錐" : "Cone"],
            ["pyr", lang === "yue" ? "方錐" : "Pyramid"],
            ["sphere", lang === "yue" ? "球體" : "Sphere"],
          ],
          s.shape
        ) +
        sliderHTML("s3-r", s.shape === "pyr" ? (lang === "yue" ? "底邊半寬" : "Half-base s/2") : (lang === "yue" ? "半徑 r" : "Radius r"), 1, 6, 0.5, s.r) +
        (s.shape !== "sphere" ? sliderHTML("s3-h", lang === "yue" ? "高度 h" : "Height h", 2, 10, 0.5, s.h) : "")
      );
    },
    bind(el, s, redraw, rebuild) {
      el.querySelectorAll("[data-seg='shape']").forEach((b) => b.addEventListener("click", () => { s.shape = b.dataset.val; rebuild(); }));
      [["#s3-r", "r"], ["#s3-h", "h"]].forEach(([sel, key]) => {
        const inp = el.querySelector(sel);
        if (!inp) return;
        inp.addEventListener("input", () => {
          s[key] = parseFloat(inp.value);
          el.querySelector(`${sel}-val`).textContent = fmt(s[key], 1);
          redraw();
        });
      });
    },
    onDown(pt) { return { startX: pt.x }; },
    onMove(target, pt, w, h, s) {
      s.yaw += (pt.x - target.startX) * 0.012;
      target.startX = pt.x;
    },
    draw(ctx, w, h, s, lang, opts) {
      const cx = w / 2, cy = h * 0.56;
      const sc = Math.min(w, h) * 0.046;
      const rx = s.r * sc * 1.15;
      const ry = rx * 0.34;
      const hh = s.h * sc * 1.05;
      const topY = cy - hh * 0.55;
      const botY = cy + hh * 0.45;

      let vol = 0, area = 0, eqM = "", eqS = "";
      ctx.save();
      if (s.shape === "cyl") {
        vol = Math.PI * s.r * s.r * s.h;
        area = 2 * Math.PI * s.r * (s.r + s.h);
        eqM = "V = πr²h"; eqS = "TSA = 2πr² + 2πrh";
        // Body
        ctx.fillStyle = C.cobaltSoft;
        ctx.fillRect(cx - rx, topY, rx * 2, botY - topY);
        ctx.strokeStyle = C.cobalt; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.moveTo(cx - rx, topY); ctx.lineTo(cx - rx, botY); ctx.moveTo(cx + rx, topY); ctx.lineTo(cx + rx, botY); ctx.stroke();
        // Bottom ellipse
        ctx.beginPath(); ctx.ellipse(cx, botY, rx, ry, 0, 0, Math.PI * 2); ctx.fillStyle = C.cobaltSoft; ctx.fill(); ctx.stroke();
        // Top ellipse
        ctx.beginPath(); ctx.ellipse(cx, topY, rx, ry, 0, 0, Math.PI * 2); ctx.fillStyle = "rgba(255,255,255,0.65)"; ctx.fill(); ctx.stroke();
      } else if (s.shape === "cone") {
        vol = (Math.PI * s.r * s.r * s.h) / 3;
        const slant = Math.hypot(s.r, s.h);
        area = Math.PI * s.r * (s.r + slant);
        eqM = "V = (1/3)πr²h"; eqS = `TSA = πr² + πrl  (l ≈ ${fmt(slant, 2)})`;
        ctx.beginPath(); ctx.ellipse(cx, botY, rx, ry, 0, 0, Math.PI * 2);
        ctx.fillStyle = C.cobaltSoft; ctx.fill(); ctx.strokeStyle = C.cobalt; ctx.lineWidth = 2.2; ctx.stroke();
        ctx.beginPath(); ctx.moveTo(cx - rx, botY); ctx.lineTo(cx, topY); ctx.lineTo(cx + rx, botY); ctx.closePath();
        ctx.fillStyle = C.cobaltSoft; ctx.fill(); ctx.stroke();
      } else if (s.shape === "pyr") {
        const base = s.r * 2;
        vol = (base * base * s.h) / 3;
        const slant = Math.hypot(s.r, s.h);
        area = base * base + 2 * base * slant;
        eqM = "V = (1/3) × Base Area × h"; eqS = `Base = ${fmt(base, 1)} × ${fmt(base, 1)}`;
        const proj = (x, y, z) => {
          const ca = Math.cos(s.yaw), sa = Math.sin(s.yaw);
          const xr = x * ca - z * sa;
          const zr = x * sa + z * ca;
          return { x: cx + xr * sc * 1.1, y: botY - y * sc * 1.05 + zr * sc * 0.36 };
        };
        const p1 = proj(-s.r, 0, -s.r), p2 = proj(s.r, 0, -s.r), p3 = proj(s.r, 0, s.r), p4 = proj(-s.r, 0, s.r);
        const apex = proj(0, s.h, 0);
        ctx.fillStyle = C.cobaltSoft; ctx.strokeStyle = C.cobalt; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.moveTo(p1.x, p1.y); ctx.lineTo(p2.x, p2.y); ctx.lineTo(p3.x, p3.y); ctx.lineTo(p4.x, p4.y); ctx.closePath(); ctx.fill(); ctx.stroke();
        [p1, p2, p3, p4].forEach((p) => { ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(apex.x, apex.y); ctx.stroke(); });
        // Height line
        const baseC = proj(0, 0, 0);
        ctx.setLineDash([5, 4]); ctx.strokeStyle = C.coral; ctx.beginPath(); ctx.moveTo(baseC.x, baseC.y); ctx.lineTo(apex.x, apex.y); ctx.stroke(); ctx.setLineDash([]);
      } else {
        vol = (4 / 3) * Math.PI * s.r ** 3;
        area = 4 * Math.PI * s.r * s.r;
        eqM = "V = (4/3)πr³"; eqS = "SA = 4πr²";
        const sr = Math.min(w, h) * 0.1 + s.r * sc * 0.7;
        ctx.beginPath(); ctx.arc(cx, h / 2, sr, 0, Math.PI * 2);
        ctx.fillStyle = C.cobaltSoft; ctx.fill(); ctx.strokeStyle = C.cobalt; ctx.lineWidth = 2.4; ctx.stroke();
        ctx.beginPath(); ctx.ellipse(cx, h / 2, sr, sr * 0.3, 0, 0, Math.PI * 2);
        ctx.setLineDash([4, 4]); ctx.strokeStyle = C.teal; ctx.lineWidth = 1.8; ctx.stroke(); ctx.setLineDash([]);
        ctx.beginPath(); ctx.moveTo(cx, h / 2); ctx.lineTo(cx + sr, h / 2); ctx.strokeStyle = C.coral; ctx.lineWidth = 2.2; ctx.stroke();
        drawPillTag(ctx, cx + sr * 0.5, h / 2 - 16, `r = ${fmt(s.r, 1)}`, C.coral, "#fff8f6");
      }

      if (s.shape === "cyl" || s.shape === "cone") {
        ctx.setLineDash([5, 4]); ctx.strokeStyle = C.coral; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(cx, topY); ctx.lineTo(cx, botY); ctx.stroke();
        ctx.strokeStyle = C.teal; ctx.beginPath(); ctx.moveTo(cx, botY); ctx.lineTo(cx + rx, botY); ctx.stroke();
        ctx.setLineDash([]);
        drawPillTag(ctx, cx - 28, (topY + botY) / 2, `h=${fmt(s.h, 1)}`, C.coral, "#fff8f6");
        drawPillTag(ctx, cx + rx / 2, botY + 20, `r=${fmt(s.r, 1)}`, C.teal, "#f2faf8");
      }
      ctx.restore();

      return {
        eqMain: eqM,
        eqSub: opts.hideAns ? "V = ? · SA = ?" : eqS,
        readouts: [
          [lang === "yue" ? "體積 V" : "Volume V", opts.hideAns ? "?" : fmt(vol, 1)],
          [lang === "yue" ? "總表面積" : "Surface Area", opts.hideAns ? "?" : fmt(area, 1)],
          ["r / s÷2", fmt(s.r, 1)],
          [lang === "yue" ? "高 h" : "Height h", s.shape === "sphere" ? "—" : fmt(s.h, 1)],
        ],
        note:
          lang === "yue"
            ? s.shape === "cone" || s.shape === "pyr"
              ? `錐體體積永遠係同底同高柱體嘅 1/3！呢個係初中考試必考重點。`
              : s.shape === "sphere"
              ? `球體表面積 = 4πr²（剛好等於 4 個大圓面積）；體積 = (4/3)πr³。`
              : `圓柱體積 = 底面積 × 高 = πr²h。試吓切去圓錐，睇住體積變咗剛好 1/3！`
            : s.shape === "cone" || s.shape === "pyr"
            ? `Every pyramid or cone has exactly 1/3 the volume of the matching prism or cylinder!`
            : s.shape === "sphere"
            ? `A sphere's surface area (4πr²) equals 4 flat circles of radius r.`
            : `Cylinder volume = Base Area × Height (πr²h). Switch to Cone to compare the 1/3 ratio.`,
      };
    },
  };

  // ---------------------------------------------------------------------------
  // 13. Coordinate Geometry: Distance, Midpoint, Slope (S2–S3)
  // ---------------------------------------------------------------------------
  V.coord = {
    defaultState: { p: { x: -2, y: -1 }, q: { x: 4, y: 2 }, compare: "none" },
    controls(s, lang) {
      return segHTML(
        lang === "yue" ? "參考直線" : "Reference Line",
        "compare",
        [
          ["none", lang === "yue" ? "無" : "None"],
          ["parallel", lang === "yue" ? "平行" : "Parallel"],
          ["perp", lang === "yue" ? "垂直" : "Perp."],
        ],
        s.compare
      );
    },
    bind(el, s, redraw, rebuild) {
      el.querySelectorAll("[data-seg='compare']").forEach((b) => b.addEventListener("click", () => { s.compare = b.dataset.val; rebuild(); }));
    },
    onDown(pt, w, h, s) {
      const sc = Math.min(w / 14, h / 10), ox = w / 2, oy = h / 2;
      if (Math.hypot(pt.x - (ox + s.p.x * sc), pt.y - (oy - s.p.y * sc)) < 24) return "p";
      if (Math.hypot(pt.x - (ox + s.q.x * sc), pt.y - (oy - s.q.y * sc)) < 24) return "q";
      return null;
    },
    onMove(target, pt, w, h, s) {
      const sc = Math.min(w / 14, h / 10), ox = w / 2, oy = h / 2;
      s[target] = {
        x: clamp(roundHalf((pt.x - ox) / sc), -6, 6),
        y: clamp(roundHalf((oy - pt.y) / sc), -4.5, 4.5),
      };
    },
    draw(ctx, w, h, s, lang, opts) {
      const sc = Math.min(w / 14, h / 10), ox = w / 2, oy = h / 2;
      drawGrid(ctx, w, h, ox, oy, sc, -ox / sc, (w - ox) / sc, (oy - h) / sc, oy / sc, { demo: opts.demo });
      const dx = s.q.x - s.p.x, dy = s.q.y - s.p.y;
      const dist = Math.hypot(dx, dy);
      const mid = { x: (s.p.x + s.q.x) / 2, y: (s.p.y + s.q.y) / 2 };
      const m = Math.abs(dx) < 1e-6 ? Infinity : dy / dx;
      const c = Number.isFinite(m) ? s.p.y - m * s.p.x : NaN;

      const drawInf = (pt, sl, col, dashed) => {
        ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = dashed ? 2 : 2.6;
        if (dashed) ctx.setLineDash([6, 5]);
        ctx.beginPath();
        if (!Number.isFinite(sl)) { ctx.moveTo(ox + pt.x * sc, 0); ctx.lineTo(ox + pt.x * sc, h); }
        else {
          const x1 = -ox / sc - 1, x2 = (w - ox) / sc + 1;
          ctx.moveTo(ox + x1 * sc, oy - (pt.y + sl * (x1 - pt.x)) * sc);
          ctx.lineTo(ox + x2 * sc, oy - (pt.y + sl * (x2 - pt.x)) * sc);
        }
        ctx.stroke(); ctx.restore();
      };
      if (s.compare === "parallel") drawInf({ x: s.p.x, y: s.p.y + 2 }, m, C.teal, true);
      if (s.compare === "perp") drawInf(mid, !Number.isFinite(m) ? 0 : Math.abs(m) < 1e-6 ? Infinity : -1 / m, C.teal, true);
      drawInf(s.p, m, C.cobalt, false);

      const p1 = { x: ox + s.p.x * sc, y: oy - s.p.y * sc };
      const p2 = { x: ox + s.q.x * sc, y: oy - s.q.y * sc };
      if (Math.abs(dx) > 0.01 && Math.abs(dy) > 0.01) {
        ctx.save(); ctx.setLineDash([5, 4]); ctx.strokeStyle = C.coral; ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.moveTo(p1.x, p1.y); ctx.lineTo(p2.x, p1.y); ctx.lineTo(p2.x, p2.y); ctx.stroke(); ctx.restore();
      }
      if (!opts.hideAns) drawPoint(ctx, ox + mid.x * sc, oy - mid.y * sc, C.teal, 5.5, `M(${fmt(mid.x, 1)},${fmt(mid.y, 1)})`, 8, -14, opts.demo);
      drawPoint(ctx, p1.x, p1.y, C.cobalt, 8, `P(${fmt(s.p.x, 1)},${fmt(s.p.y, 1)})`, -32, 18, opts.demo);
      drawPoint(ctx, p2.x, p2.y, C.cobalt, 8, `Q(${fmt(s.q.x, 1)},${fmt(s.q.y, 1)})`, 10, -14, opts.demo);

      return {
        eqMain: Number.isFinite(m) ? `y = ${fmt(m)}x${signed(c)}` : `x = ${fmt(s.p.x)}`,
        eqSub: `PQ = √(${fmt(dx)}² + ${fmt(dy)}²) = ${fmt(dist, 2)}`,
        readouts: [
          [lang === "yue" ? "距離 PQ" : "Distance PQ", fmt(dist, 2)],
          [lang === "yue" ? "中點 M" : "Midpoint M", `(${fmt(mid.x, 1)}, ${fmt(mid.y, 1)})`],
          [lang === "yue" ? "斜率 m" : "Slope m", Number.isFinite(m) ? fmt(m, 2) : (lang === "yue" ? "未定義" : "Undefined")],
          [lang === "yue" ? "參考斜率" : "Ref. Slope", s.compare === "none" ? "—" : s.compare === "parallel" ? (Number.isFinite(m) ? fmt(m) : "—") : !Number.isFinite(m) ? "0" : Math.abs(m) < 1e-6 ? "∞" : fmt(-1 / m)],
        ],
        note:
          lang === "yue"
            ? s.compare === "perp"
              ? "兩條垂直線斜率相乘 m₁ × m₂ = −1！"
              : "一次過記熟坐標幾何三寶：距離用畢氏定理、中點係平均數、斜率係 Δy ÷ Δx。"
            : s.compare === "perp"
            ? "Perpendicular lines always satisfy m₁ × m₂ = −1."
            : "The S2–S3 coordinate geometry trio: Distance uses Pythagoras, Midpoint averages coordinates, Slope = Δy / Δx.",
      };
    },
  };

  // ---------------------------------------------------------------------------
  // 14. Right-Angled Trigonometric Ratios SOH-CAH-TOA (S2–S3)
  // ---------------------------------------------------------------------------
  V.trig = {
    defaultState: { theta: 35, base: 6, showElev: false },
    controls(s, lang) {
      return (
        sliderHTML("tg-th", lang === "yue" ? "角度 θ" : "Angle θ", 15, 75, 1, s.theta, "°") +
        sliderHTML("tg-b", lang === "yue" ? "鄰邊長度 A" : "Adjacent A", 3, 10, 1, s.base) +
        `<div class="btn-row">
          <button type="button" class="action-btn is-secondary" data-deg="30">30°</button>
          <button type="button" class="action-btn is-secondary" data-deg="45">45°</button>
          <button type="button" class="action-btn is-secondary" data-deg="60">60°</button>
        </div>` +
        toggleHTML("tg-elev", lang === "yue" ? "顯示仰角／俯角" : "Show Elevation / Depression", s.showElev)
      );
    },
    bind(el, s, redraw, rebuild) {
      el.querySelector("#tg-th").addEventListener("input", (e) => {
        s.theta = parseInt(e.target.value, 10);
        el.querySelector("#tg-th-val").textContent = `${s.theta}°`;
        redraw();
      });
      el.querySelector("#tg-b").addEventListener("input", (e) => {
        s.base = parseInt(e.target.value, 10);
        el.querySelector("#tg-b-val").textContent = s.base;
        redraw();
      });
      el.querySelectorAll("[data-deg]").forEach((b) => b.addEventListener("click", () => { s.theta = parseInt(b.dataset.deg, 10); rebuild(); }));
      el.querySelector("#tg-elev").addEventListener("change", (e) => { s.showElev = e.target.checked; redraw(); });
    },
    draw(ctx, w, h, s, lang, opts) {
      const rad = deg2rad(s.theta);
      const adj = s.base;
      const opp = adj * Math.tan(rad);
      const hyp = adj / Math.cos(rad);
      const maxPxW = w * 0.62, maxPxH = h * 0.64;
      const sc = Math.min(maxPxW / adj, maxPxH / Math.max(opp, 3));
      const bx = (w - adj * sc) / 2;
      const by = h * 0.78;
      const P = { x: bx, y: by }; // theta vertex
      const Q = { x: bx + adj * sc, y: by }; // right angle
      const T = { x: bx + adj * sc, y: by - opp * sc }; // top

      ctx.save();
      ctx.beginPath(); ctx.moveTo(P.x, P.y); ctx.lineTo(Q.x, Q.y); ctx.lineTo(T.x, T.y); ctx.closePath();
      ctx.fillStyle = C.cobaltSoft; ctx.fill();

      // Colored edges
      ctx.lineWidth = opts.demo ? 4.2 : 3.2;
      ctx.strokeStyle = C.teal; ctx.beginPath(); ctx.moveTo(P.x, P.y); ctx.lineTo(Q.x, Q.y); ctx.stroke();
      ctx.strokeStyle = C.coral; ctx.beginPath(); ctx.moveTo(Q.x, Q.y); ctx.lineTo(T.x, T.y); ctx.stroke();
      ctx.strokeStyle = C.cobalt; ctx.beginPath(); ctx.moveTo(P.x, P.y); ctx.lineTo(T.x, T.y); ctx.stroke();

      drawRightAngle(ctx, Q.x, Q.y, -1, 0, 0, -1, 14, C.ink);

      // Angle arc at P
      ctx.beginPath(); ctx.moveTo(P.x, P.y); ctx.arc(P.x, P.y, 34, -rad, 0, false); ctx.closePath();
      ctx.fillStyle = C.amberSoft; ctx.fill();
      ctx.beginPath(); ctx.arc(P.x, P.y, 34, -rad, 0, false); ctx.strokeStyle = C.amber; ctx.lineWidth = 2; ctx.stroke();
      ctx.fillStyle = C.amber; ctx.font = '700 12px "JetBrains Mono", monospace';
      ctx.fillText(`θ=${s.theta}°`, P.x + 42, P.y - 12);

      // Optional depression horizontal line at T
      if (s.showElev) {
        ctx.setLineDash([5, 4]); ctx.strokeStyle = C.amber; ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.moveTo(T.x - 110, T.y); ctx.lineTo(T.x, T.y); ctx.stroke(); ctx.setLineDash([]);
        drawPillTag(ctx, T.x - 58, T.y - 18, lang === "yue" ? `俯角 = ${s.theta}°` : `Depression = ${s.theta}°`, C.amber, "#fffaf0");
      }

      drawPillTag(ctx, (P.x + Q.x) / 2, P.y + 24, `A = ${adj}`, C.teal, "#f2faf8");
      drawPillTag(ctx, Q.x + 42, (Q.y + T.y) / 2, opts.hideAns ? "O = ?" : `O = ${fmt(opp, 2)}`, C.coral, "#fff8f6");
      drawPillTag(ctx, (P.x + T.x) / 2 - 36, (P.y + T.y) / 2 - 14, opts.hideAns ? "H = ?" : `H = ${fmt(hyp, 2)}`, C.cobalt, "#f4f8fd");
      ctx.restore();

      const sinV = Math.sin(rad), cosV = Math.cos(rad), tanV = Math.tan(rad);
      return {
        eqMain: `sin ${s.theta}° ≈ ${fmt(sinV, 3)} · cos ≈ ${fmt(cosV, 3)}`,
        eqSub: `tan ${s.theta}° = O/A ≈ ${fmt(tanV, 3)}`,
        readouts: [
          ["sin θ (O/H)", fmt(sinV, 3)],
          ["cos θ (A/H)", fmt(cosV, 3)],
          ["tan θ (O/A)", fmt(tanV, 3)],
          [lang === "yue" ? "對邊 / 斜邊" : "O / H", `${fmt(opp, 2)} / ${fmt(hyp, 2)}`],
        ],
        note:
          lang === "yue"
            ? s.showElev
              ? `根據平行線內錯角（Z 型），從頂點望落去嘅「俯角」永遠等於從下面望上去嘅「仰角」(${s.theta}°)！`
              : `無論放大定縮小三角形，只要角度 θ 係 ${s.theta}°，sin / cos / tan 嘅比例都係完全不變！`
            : s.showElev
            ? `By alternate angles on parallel horizontals, angle of depression ALWAYS equals angle of elevation (${s.theta}°)!`
            : `Resize Adjacent A and watch O and H scale — the ratios sin θ, cos θ, tan θ stay identical for θ = ${s.theta}°!`,
      };
    },
  };
})();
