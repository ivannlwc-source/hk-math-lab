/* HK Math Lab (S1–S3) — Strand 1: Number & Algebra Visualizers */
(() => {
  "use strict";
  const { C, fmt, signed, sliderHTML, segHTML, drawGrid, drawPoint, drawArrow, drawPillTag, drawMaskedTag, drawPanelFrame, drawSubGrid } =
    window.HKMath.core;
  const V = window.HKMath.visualizers;

  // ---------------------------------------------------------------------------
  // 1. Directed Numbers & Number Line (S1)
  // ---------------------------------------------------------------------------
  V.directed = {
    defaultState: { a: -2, op: "sub", b: -5 },
    controls(s, lang) {
      return (
        sliderHTML("dir-a", lang === "yue" ? "起點 a" : "Start value a", -8, 8, 1, s.a) +
        segHTML(lang === "yue" ? "運算符號" : "Operation", "op", [["add", "+ (Add)"], ["sub", "− (Subtract)"]], s.op) +
        sliderHTML("dir-b", lang === "yue" ? "第二個數 b" : "Second value b", -8, 8, 1, s.b)
      );
    },
    bind(el, s, redraw, rebuild) {
      el.querySelector("#dir-a").addEventListener("input", (e) => {
        s.a = parseInt(e.target.value, 10);
        el.querySelector("#dir-a-val").textContent = s.a;
        redraw();
      });
      el.querySelector("#dir-b").addEventListener("input", (e) => {
        s.b = parseInt(e.target.value, 10);
        el.querySelector("#dir-b-val").textContent = s.b;
        redraw();
      });
      el.querySelectorAll("[data-seg='op']").forEach((btn) =>
        btn.addEventListener("click", () => {
          s.op = btn.dataset.val;
          rebuild();
        })
      );
    },
    draw(ctx, w, h, s, lang, opts) {
      const delta = s.op === "add" ? s.b : -s.b;
      const res = s.a + delta;
      const minX = Math.min(-10, s.a - 1, res - 1);
      const maxX = Math.max(10, s.a + 1, res + 1);
      const pad = 38;
      const lineY = h * 0.56;
      const toX = (v) => pad + ((v - minX) / (maxX - minX)) * (w - pad * 2);

      // Number line
      ctx.save();
      drawArrow(ctx, pad - 14, lineY, w - pad + 14, lineY, C.axis, 2);
      drawArrow(ctx, w - pad + 14, lineY, pad - 14, lineY, C.axis, 2);
      ctx.font = `600 ${opts.demo ? 12 : 11}px "JetBrains Mono", monospace`;
      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      for (let v = Math.ceil(minX); v <= Math.floor(maxX); v++) {
        const px = toX(v);
        const major = v === 0 || v % 5 === 0;
        ctx.strokeStyle = v === 0 ? C.ink : C.axis;
        ctx.lineWidth = v === 0 ? 2.4 : major ? 1.8 : 1.1;
        ctx.beginPath();
        ctx.moveTo(px, lineY - (major ? 10 : 6));
        ctx.lineTo(px, lineY + (major ? 10 : 6));
        ctx.stroke();
        if (w > 460 || v % 2 === 0 || v === 0) {
          ctx.fillStyle = v === 0 ? C.ink : C.muted;
          ctx.fillText(String(v), px, lineY + 14);
        }
      }

      // Jump arc from a to res
      const ax = toX(s.a);
      const rx = toX(res);
      if (delta !== 0) {
        const midX = (ax + rx) / 2;
        const arcH = Math.min(110, Math.max(46, Math.abs(rx - ax) * 0.42));
        ctx.strokeStyle = C.coral;
        ctx.lineWidth = opts.demo ? 3.5 : 2.8;
        ctx.beginPath();
        ctx.moveTo(ax, lineY - 12);
        ctx.quadraticCurveTo(midX, lineY - 12 - arcH * 1.4, rx, lineY - 16);
        ctx.stroke();

        // Arrowhead at result
        const dir = delta > 0 ? 1 : -1;
        ctx.fillStyle = C.coral;
        ctx.beginPath();
        ctx.moveTo(rx, lineY - 14);
        ctx.lineTo(rx - dir * 8, lineY - 26);
        ctx.lineTo(rx + dir * 3, lineY - 24);
        ctx.closePath();
        ctx.fill();

        const jumpText = `${delta > 0 ? "+" : ""}${delta}`;
        drawPillTag(ctx, midX, lineY - arcH * 0.9 - 14, jumpText, C.coral, "#fff8f6");
      }

      drawPoint(ctx, ax, lineY, C.cobalt, 7.5, `a=${s.a}`, -18, 36, opts.demo);
      if (opts.hideAns) {
        drawMaskedTag(ctx, rx, lineY - 24, "?");
      } else {
        drawPoint(ctx, rx, lineY, C.teal, 8.5, `${res}`, -8, -26, opts.demo);
      }

      // Direction caption at top
      const ruleText =
        s.op === "sub" && s.b < 0
          ? lang === "yue"
            ? `− (${s.b})  ⇒  向正方向移動 +${Math.abs(s.b)}`
            : `− (${s.b})  ⇒  move right by +${Math.abs(s.b)}`
          : s.op === "add" && s.b < 0
          ? lang === "yue"
            ? `+ (${s.b})  ⇒  向負方向移動 −${Math.abs(s.b)}`
            : `+ (${s.b})  ⇒  move left by ${s.b}`
          : delta >= 0
          ? lang === "yue"
            ? `向正方向（右）移動 +${delta}`
            : `Move right by +${delta}`
          : lang === "yue"
          ? `向負方向（左）移動 ${delta}`
          : `Move left by ${delta}`;
      drawPillTag(ctx, w / 2, 34, ruleText, C.cobalt, "#f4f8fd");
      ctx.restore();

      const bTxt = s.b < 0 ? `(${s.b})` : `${s.b}`;
      const opSym = s.op === "add" ? "+" : "−";
      return {
        eqMain: `(${s.a}) ${opSym} ${bTxt} = ${res}`,
        eqSub: `${s.a} ${delta >= 0 ? "+" : "−"} ${Math.abs(delta)} = ${res}`,
        readouts: [
          [lang === "yue" ? "起點 |a|" : "Distance |a|", Math.abs(s.a)],
          [lang === "yue" ? "移動方向" : "Direction", delta >= 0 ? (lang === "yue" ? "向右 (+)" : "Right (+)") : (lang === "yue" ? "向左 (−)" : "Left (−)")],
          [lang === "yue" ? "實際變化" : "Net Change", `${delta >= 0 ? "+" : ""}${delta}`],
          [lang === "yue" ? "結果" : "Result", res],
        ],
        note:
          lang === "yue"
            ? s.op === "sub" && s.b < 0
              ? `記住口訣「負負得正」：減去 ${s.b} 等同向右加 ${Math.abs(s.b)}！`
              : `由 ${s.a} 出發，${delta >= 0 ? "向右" : "向左"}行 ${Math.abs(delta)} 格就會到達 ${res}。`
            : s.op === "sub" && s.b < 0
            ? `Subtracting a negative reverses direction: −(${s.b}) becomes +${Math.abs(s.b)}, so jump right!`
            : `Starting at ${s.a}, jump ${Math.abs(delta)} units to the ${delta >= 0 ? "right" : "left"} to land on ${res}.`,
      };
    },
  };

  // ---------------------------------------------------------------------------
  // 2. Percentages: Discount/Profit & Simple vs Compound Interest (S1–S3)
  // ---------------------------------------------------------------------------
  V.percent = {
    defaultState: { mode: "shop", cost: 200, markup: 50, discount: 20, principal: 1000, rate: 8, years: 8 },
    controls(s, lang) {
      let html = segHTML(
        lang === "yue" ? "模式" : "Mode",
        "mode",
        [["shop", lang === "yue" ? "折扣與盈虧" : "Profit & Discount"], ["interest", lang === "yue" ? "單／複利息" : "Interest"]],
        s.mode
      );
      if (s.mode === "shop") {
        html +=
          sliderHTML("pc-cost", lang === "yue" ? "成本 Cost ($)" : "Cost Price ($)", 100, 500, 20, s.cost) +
          sliderHTML("pc-mk", lang === "yue" ? "加價率 Markup" : "Markup %", 0, 100, 5, s.markup, "%") +
          sliderHTML("pc-dc", lang === "yue" ? "折扣減價 Discount" : "Discount %", 0, 60, 5, s.discount, "%");
      } else {
        html +=
          sliderHTML("pc-p", lang === "yue" ? "本金 Principal ($)" : "Principal ($)", 500, 5000, 500, s.principal) +
          sliderHTML("pc-r", lang === "yue" ? "年利率 Rate" : "Annual Rate", 1, 15, 1, s.rate, "%") +
          sliderHTML("pc-y", lang === "yue" ? "年期 Years" : "Years (n)", 1, 15, 1, s.years);
      }
      return html;
    },
    bind(el, s, redraw, rebuild) {
      el.querySelectorAll("[data-seg='mode']").forEach((b) =>
        b.addEventListener("click", () => {
          s.mode = b.dataset.val;
          rebuild();
        })
      );
      const map = [
        ["#pc-cost", "cost", ""],
        ["#pc-mk", "markup", "%"],
        ["#pc-dc", "discount", "%"],
        ["#pc-p", "principal", ""],
        ["#pc-r", "rate", "%"],
        ["#pc-y", "years", ""],
      ];
      map.forEach(([sel, key, u]) => {
        const inp = el.querySelector(sel);
        if (!inp) return;
        inp.addEventListener("input", () => {
          s[key] = parseFloat(inp.value);
          el.querySelector(`${sel}-val`).textContent = `${fmt(s[key], 0)}${u}`;
          redraw();
        });
      });
    },
    draw(ctx, w, h, s, lang, opts) {
      if (s.mode === "shop") {
        const marked = s.cost * (1 + s.markup / 100);
        const sell = marked * (1 - s.discount / 100);
        const profit = sell - s.cost;
        const pct = (profit / s.cost) * 100;
        const maxV = Math.max(s.cost, marked, sell) * 1.15;
        const barH = 44;
        const left = 115;
        const right = w - 70;
        const usable = Math.max(120, right - left);
        const bars = [
          { label: lang === "yue" ? "成本 Cost" : "Cost", val: s.cost, col: C.cobalt },
          { label: lang === "yue" ? "標價 Marked" : "Marked", val: marked, col: C.amber },
          { label: lang === "yue" ? "售價 Selling" : "Selling", val: sell, col: profit >= 0 ? C.teal : C.coral },
        ];
        const topY = h * 0.24;
        const gap = Math.min(84, h * 0.2);

        // Reference line for cost
        const costX = left + (s.cost / maxV) * usable;
        ctx.save();
        ctx.setLineDash([5, 4]);
        ctx.strokeStyle = C.cobalt;
        ctx.globalAlpha = 0.45;
        ctx.beginPath();
        ctx.moveTo(costX, topY - 18);
        ctx.lineTo(costX, topY + gap * 2 + barH + 18);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.globalAlpha = 1;

        bars.forEach((b, i) => {
          const y = topY + i * gap;
          const bw = (b.val / maxV) * usable;
          ctx.fillStyle = "#efece4";
          ctx.beginPath();
          ctx.roundRect(left, y, usable, barH, 8);
          ctx.fill();
          ctx.fillStyle = b.col;
          ctx.beginPath();
          ctx.roundRect(left, y, Math.max(4, bw), barH, 8);
          ctx.fill();

          ctx.fillStyle = C.ink;
          ctx.font = `600 ${opts.demo ? 13.5 : 12.5}px "Plus Jakarta Sans", "Noto Sans TC", sans-serif`;
          ctx.textAlign = "right";
          ctx.textBaseline = "middle";
          ctx.fillText(b.label, left - 12, y + barH / 2);

          if (i === 2 && opts.hideAns) {
            drawMaskedTag(ctx, Math.min(w - 36, left + bw + 26), y + barH / 2, "?");
          } else {
            ctx.fillStyle = C.ink;
            ctx.font = `700 ${opts.demo ? 13.5 : 12.5}px "JetBrains Mono", monospace`;
            ctx.textAlign = "left";
            ctx.fillText(`$${fmt(b.val, 1)}`, Math.min(w - 64, left + bw + 10), y + barH / 2);
          }
        });
        ctx.restore();

        const profitLabel = profit >= 0 ? (lang === "yue" ? "盈利" : "Profit") : (lang === "yue" ? "虧損" : "Loss");
        return {
          eqMain: `Selling = $${fmt(s.cost, 0)} × ${fmt(1 + s.markup / 100, 2)} × ${fmt(1 - s.discount / 100, 2)} = $${fmt(sell, 1)}`,
          eqSub: `${profitLabel}: $${fmt(Math.abs(profit), 1)} (${pct >= 0 ? "+" : ""}${fmt(pct, 1)}%)`,
          readouts: [
            [lang === "yue" ? "標價" : "Marked Price", `$${fmt(marked, 1)}`],
            [lang === "yue" ? "售價" : "Selling Price", `$${fmt(sell, 1)}`],
            [profitLabel, `$${fmt(Math.abs(profit), 1)}`],
            [lang === "yue" ? "盈虧百分率" : "Profit / Loss %", `${pct >= 0 ? "+" : ""}${fmt(pct, 1)}%`],
          ],
          note:
            lang === "yue"
              ? `記住：折扣係基於「標價」計，唔係直接用 ${s.markup}% − ${s.discount}%！最後實際${profitLabel} ${fmt(Math.abs(pct), 1)}%。`
              : `Common HKDSE trap: discounts apply to the Marked Price, NOT Cost! So +${s.markup}% then −${s.discount}% is NOT ${s.markup - s.discount}%, it's ${pct >= 0 ? "+" : ""}${fmt(pct, 1)}%.`,
        };
      } else {
        // Simple vs Compound Interest Growth Chart
        const P = s.principal, r = s.rate / 100, n = s.years;
        const padL = 62, padR = 28, padT = 32, padB = 46;
        const cw = w - padL - padR;
        const ch = h - padT - padB;
        const maxComp = P * (1 + r) ** n;
        const maxY = maxComp * 1.12;
        const toX = (yr) => padL + (yr / n) * cw;
        const toY = (val) => padT + ch - (val / maxY) * ch;

        ctx.save();
        ctx.strokeStyle = C.grid;
        ctx.lineWidth = 1;
        for (let i = 0; i <= 4; i++) {
          const yv = (maxY * i) / 4;
          const py = toY(yv);
          ctx.beginPath();
          ctx.moveTo(padL, py);
          ctx.lineTo(padL + cw, py);
          ctx.stroke();
          ctx.fillStyle = C.muted;
          ctx.font = '500 11px "JetBrains Mono", monospace';
          ctx.textAlign = "right";
          ctx.textBaseline = "middle";
          ctx.fillText(`$${Math.round(yv)}`, padL - 7, py);
        }
        // Axes
        ctx.strokeStyle = C.axis;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(padL, padT);
        ctx.lineTo(padL, padT + ch);
        ctx.lineTo(padL + cw, padT + ch);
        ctx.stroke();

        // Simple line
        ctx.strokeStyle = C.teal;
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        for (let yr = 0; yr <= n; yr++) {
          const x = toX(yr), y = toY(P * (1 + r * yr));
          if (yr === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();

        // Compound curve
        ctx.strokeStyle = C.cobalt;
        ctx.lineWidth = 3;
        ctx.beginPath();
        for (let yr = 0; yr <= n; yr += 0.2) {
          const x = toX(yr), y = toY(P * (1 + r) ** yr);
          if (yr === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();

        const simpEnd = P * (1 + r * n);
        ctx.fillStyle = C.muted;
        ctx.textAlign = "center";
        ctx.textBaseline = "top";
        for (let yr = 0; yr <= n; yr++) {
          if (n > 10 && yr % 2 !== 0 && yr !== n) continue;
          ctx.fillText(`${yr}`, toX(yr), padT + ch + 8);
        }
        ctx.fillText(lang === "yue" ? "年期 (年)" : "Years (n)", padL + cw / 2, h - 18);

        if (!opts.hideAns) {
          drawPoint(ctx, toX(n), toY(maxComp), C.cobalt, 6, `$${Math.round(maxComp)}`, -62, -16, opts.demo);
          drawPoint(ctx, toX(n), toY(simpEnd), C.teal, 6, `$${Math.round(simpEnd)}`, -62, 16, opts.demo);
        } else {
          drawMaskedTag(ctx, toX(n) - 24, toY(maxComp) - 16, "?");
        }
        ctx.restore();

        const diff = maxComp - simpEnd;
        return {
          eqMain: `Compound: A = ${P}(1 + ${s.rate}%)^${n} = $${fmt(maxComp, 1)}`,
          eqSub: `Simple: A = ${P}(1 + ${s.rate}% × ${n}) = $${fmt(simpEnd, 1)}`,
          readouts: [
            [lang === "yue" ? "單利息總額" : "Simple Total", `$${fmt(simpEnd, 1)}`],
            [lang === "yue" ? "複利息總額" : "Compound Total", `$${fmt(maxComp, 1)}`],
            [lang === "yue" ? "複利息多賺" : "Extra Gain", `$${fmt(diff, 1)}`],
            [lang === "yue" ? "利率 / 年期" : "Rate / Years", `${s.rate}% / ${n} yr`],
          ],
          note:
            lang === "yue"
              ? `單利息每年賺嘅錢一樣（直線上升）；複利息會「利疊利」（曲線愈嚟愈斜），${n} 年後多賺咗 $${fmt(diff, 1)}！`
              : `Simple interest grows linearly. Compound interest earns interest on past interest, curving upward and earning $${fmt(diff, 1)} more after ${n} years.`,
        };
      }
    },
  };

  // ---------------------------------------------------------------------------
  // 3. Ratios & Proportion (S1–S2)
  // ---------------------------------------------------------------------------
  V.ratio = {
    defaultState: { mode: "share", a: 3, b: 2, total: 100, k: 12 },
    controls(s, lang) {
      let html = segHTML(
        lang === "yue" ? "模式" : "Mode",
        "mode",
        [["share", lang === "yue" ? "比例分配 a : b" : "Ratio Share"], ["prop", lang === "yue" ? "正／反比例" : "Direct vs Inverse"]],
        s.mode
      );
      if (s.mode === "share") {
        html +=
          sliderHTML("rt-a", "Part a", 1, 8, 1, s.a) +
          sliderHTML("rt-b", "Part b", 1, 8, 1, s.b) +
          sliderHTML("rt-tot", lang === "yue" ? "總數 Total" : "Total Quantity", 20, 300, 10, s.total);
      } else {
        html += sliderHTML("rt-k", lang === "yue" ? "常數 k" : "Constant k", 2, 24, 2, s.k);
      }
      return html;
    },
    bind(el, s, redraw, rebuild) {
      el.querySelectorAll("[data-seg='mode']").forEach((b) =>
        b.addEventListener("click", () => {
          s.mode = b.dataset.val;
          rebuild();
        })
      );
      [["#rt-a", "a"], ["#rt-b", "b"], ["#rt-tot", "total"], ["#rt-k", "k"]].forEach(([sel, key]) => {
        const inp = el.querySelector(sel);
        if (!inp) return;
        inp.addEventListener("input", () => {
          s[key] = parseFloat(inp.value);
          el.querySelector(`${sel}-val`).textContent = fmt(s[key], 0);
          redraw();
        });
      });
    },
    draw(ctx, w, h, s, lang, opts) {
      if (s.mode === "share") {
        const parts = s.a + s.b;
        const valA = (s.total * s.a) / parts;
        const valB = (s.total * s.b) / parts;
        const pad = 42;
        const bw = w - pad * 2;
        const by = h * 0.4;
        const bh = 64;
        const wa = (s.a / parts) * bw;

        ctx.save();
        ctx.fillStyle = C.cobalt;
        ctx.beginPath();
        ctx.roundRect(pad, by, wa - 2, bh, [10, 0, 0, 10]);
        ctx.fill();
        ctx.fillStyle = C.coral;
        ctx.beginPath();
        ctx.roundRect(pad + wa + 2, by, bw - wa - 2, bh, [0, 10, 10, 0]);
        ctx.fill();

        // Unit dividers
        ctx.strokeStyle = "rgba(255,255,255,0.45)";
        ctx.lineWidth = 1.5;
        for (let i = 1; i < parts; i++) {
          if (i === s.a) continue;
          const x = pad + (i / parts) * bw;
          ctx.beginPath();
          ctx.moveTo(x, by);
          ctx.lineTo(x, by + bh);
          ctx.stroke();
        }

        ctx.fillStyle = "#fff";
        ctx.font = `700 ${opts.demo ? 15 : 14}px "JetBrains Mono", monospace`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(opts.hideAns ? `a = ${s.a}u` : `${fmt(valA, 1)}`, pad + wa / 2, by + bh / 2);
        ctx.fillText(opts.hideAns ? `b = ${s.b}u` : `${fmt(valB, 1)}`, pad + wa + (bw - wa) / 2, by + bh / 2);

        drawPillTag(ctx, w / 2, by - 28, `${s.a} : ${s.b}  (${parts} ${lang === "yue" ? "份" : "parts"})`, C.ink, "#f6f4ef");
        drawPillTag(
          ctx,
          w / 2,
          by + bh + 34,
          opts.hideAns ? "1 unit = ?" : `1 ${lang === "yue" ? "份" : "part"} = ${fmt(s.total / parts, 2)}`,
          C.teal,
          "#f2faf8"
        );
        ctx.restore();

        return {
          eqMain: `A : B = ${s.a} : ${s.b}  (Total = ${s.total})`,
          eqSub: `A = ${s.total} × ${s.a}/${parts} = ${fmt(valA, 1)} · B = ${fmt(valB, 1)}`,
          readouts: [
            [lang === "yue" ? "總份數" : "Total Parts", parts],
            [lang === "yue" ? "每份數值" : "Value / Part", fmt(s.total / parts, 2)],
            ["A", fmt(valA, 1)],
            ["B", fmt(valB, 1)],
          ],
          note:
            lang === "yue"
              ? `先將總數除以總份數 (${s.a}+${s.b}=${parts}) 搵出「1 份幾多」，再分別乘返 ${s.a} 同 ${s.b}。`
              : `Always find 1 part first: ${s.total} ÷ ${parts} = ${fmt(s.total / parts, 2)}, then multiply by ${s.a} and ${s.b}.`,
        };
      } else {
        // Two separate side-by-side figures: Direct Proportion vs Inverse Proportion
        const pad = 10, gap = 10, pw = (w - pad * 2 - gap) / 2, ph = h - pad * 2;
        const r1 = drawPanelFrame(ctx, pad, pad, pw, ph, lang === "yue" ? `圖 1：正比例 y = ${fmt(s.k / 6, 1)}x` : `Fig 1: Direct y = ${fmt(s.k / 6, 1)}x`, C.cobalt);
        const r2 = drawPanelFrame(ctx, pad + pw + gap, pad, pw, ph, lang === "yue" ? `圖 2：反比例 y = ${s.k} / x` : `Fig 2: Inverse y = ${s.k} / x`, C.coral);

        const maxX = 7, maxY = 10;
        const plotPanel = (rect, fn, col) => {
          const ox = rect.x + 28, oy = rect.y + rect.h - 24;
          const scX = (rect.w - 38) / maxX, scY = (rect.h - 36) / maxY;
          drawSubGrid(ctx, rect, ox, oy, scX, scY, 0, maxX, 0, maxY);
          ctx.save();
          ctx.beginPath(); ctx.rect(rect.x, rect.y, rect.w, rect.h); ctx.clip();
          ctx.strokeStyle = col; ctx.lineWidth = opts.demo ? 3.2 : 2.6;
          ctx.beginPath(); let st = false;
          for (let x = 0.2; x <= maxX; x += 0.08) {
            const y = fn(x);
            if (!Number.isFinite(y) || y > maxY + 2) { st = false; continue; }
            const px = ox + x * scX, py = oy - y * scY;
            if (!st) { ctx.moveTo(px, py); st = true; } else ctx.lineTo(px, py);
          }
          ctx.stroke(); ctx.restore();
          const yAt2 = fn(2);
          if (yAt2 <= maxY) {
            drawPoint(ctx, ox + 2 * scX, oy - yAt2 * scY, col, 6, opts.hideAns ? "(2, ?)" : `(2, ${fmt(yAt2, 1)})`, 8, -10, opts.demo);
          }
        };

        plotPanel(r1, (x) => (s.k / 6) * x, C.cobalt);
        plotPanel(r2, (x) => s.k / x, C.coral);

        return {
          eqMain: `Inverse: x·y = ${s.k}  (y = ${s.k}/x)`,
          eqSub: `Direct: y / x = ${fmt(s.k / 6, 2)}`,
          readouts: [
            ["k", s.k],
            ["x=2 → y (inv)", fmt(s.k / 2, 1)],
            ["x=4 → y (inv)", fmt(s.k / 4, 1)],
            ["x=6 → y (inv)", fmt(s.k / 6, 1)],
          ],
          note:
            lang === "yue"
              ? `左右對照：圖 1 正比例係過原點嘅直線（y/x 不變）；圖 2 反比例係曲線（x×y = ${s.k} 不變），x 愈大 y 愈細。`
              : `Side-by-side comparison: Fig 1 (Direct) is a straight line through (0, 0); Fig 2 (Inverse) curves down with constant x·y = ${s.k}.`,
        };
      }
    },
  };

  // ---------------------------------------------------------------------------
  // 4. Laws of Indices (S2–S3)
  // ---------------------------------------------------------------------------
  V.indices = {
    defaultState: { rule: "mul", a: 2, m: 3, n: 2 },
    controls(s, lang) {
      return (
        segHTML(
          lang === "yue" ? "指數定律" : "Index Law",
          "rule",
          [
            ["mul", "aᵐ × aⁿ"],
            ["div", "aᵐ ÷ aⁿ"],
            ["pow", "(aᵐ)ⁿ"],
            ["zero", "a⁰ / a⁻ⁿ"],
          ],
          s.rule
        ) +
        sliderHTML("idx-a", lang === "yue" ? "底數 a" : "Base a", 2, 5, 1, s.a) +
        (s.rule === "zero"
          ? sliderHTML("idx-n", lang === "yue" ? "負指數 n" : "Exponent −n", 0, 4, 1, s.n)
          : sliderHTML("idx-m", "m", 1, 5, 1, s.m) + sliderHTML("idx-n", "n", 1, 4, 1, s.n))
      );
    },
    bind(el, s, redraw, rebuild) {
      el.querySelectorAll("[data-seg='rule']").forEach((b) =>
        b.addEventListener("click", () => {
          s.rule = b.dataset.val;
          rebuild();
        })
      );
      [["#idx-a", "a"], ["#idx-m", "m"], ["#idx-n", "n"]].forEach(([sel, key]) => {
        const inp = el.querySelector(sel);
        if (!inp) return;
        inp.addEventListener("input", () => {
          s[key] = parseInt(inp.value, 10);
          el.querySelector(`${sel}-val`).textContent = s[key];
          redraw();
        });
      });
    },
    draw(ctx, w, h, s, lang, opts) {
      const a = s.a, m = s.m, n = s.n;
      let resExp = 0, eqMain = "", eqSub = "", valStr = "";

      ctx.save();
      const drawTileRow = (cx, y, count, color, prefix = "") => {
        const sz = Math.min(34, Math.max(22, (w - 90) / Math.max(count + 1, 6)));
        const gap = 8;
        const totalW = count * sz + (count - 1) * gap;
        const startX = cx - totalW / 2;
        if (prefix) {
          ctx.fillStyle = C.muted;
          ctx.font = '600 12px "JetBrains Mono", monospace';
          ctx.textAlign = "right";
          ctx.textBaseline = "middle";
          ctx.fillText(prefix, startX - 10, y);
        }
        for (let i = 0; i < count; i++) {
          const x = startX + i * (sz + gap);
          ctx.fillStyle = color;
          ctx.beginPath();
          ctx.roundRect(x, y - sz / 2, sz, sz, 7);
          ctx.fill();
          ctx.fillStyle = "#fff";
          ctx.font = `700 ${Math.max(11, sz * 0.48)}px "JetBrains Mono", monospace`;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(String(a), x + sz / 2, y + 1);
        }
      };

      if (s.rule === "mul") {
        resExp = m + n;
        eqMain = `${a}^${m} × ${a}^${n} = ${a}^(${m}+${n}) = ${a}^${resExp}`;
        eqSub = `= ${Math.pow(a, resExp).toLocaleString()}`;
        valStr = Math.pow(a, resExp).toLocaleString();
        drawTileRow(w / 2, h * 0.28, m, C.cobalt, `${a}^${m} :`);
        ctx.fillStyle = C.ink;
        ctx.font = '700 18px "JetBrains Mono", monospace';
        ctx.textAlign = "center";
        ctx.fillText("×", w / 2, h * 0.44);
        drawTileRow(w / 2, h * 0.56, n, C.coral, `${a}^${n} :`);
        drawPillTag(ctx, w / 2, h * 0.78, opts.hideAns ? `${a}^?` : `${a}^${resExp} (${resExp} factors)`, C.teal, "#f2faf8", 13);
      } else if (s.rule === "div") {
        resExp = m - n;
        eqMain = `${a}^${m} ÷ ${a}^${n} = ${a}^(${m}−${n}) = ${a}^${resExp}`;
        eqSub = resExp >= 0 ? `= ${Math.pow(a, resExp)}` : `= 1 / ${Math.pow(a, -resExp)}`;
        valStr = resExp >= 0 ? `${Math.pow(a, resExp)}` : `1/${Math.pow(a, -resExp)}`;
        drawTileRow(w / 2, h * 0.3, m, C.cobalt, "num:");
        ctx.strokeStyle = C.coral;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(w * 0.2, h * 0.44);
        ctx.lineTo(w * 0.8, h * 0.44);
        ctx.stroke();
        drawTileRow(w / 2, h * 0.58, n, C.coral, "den:");
        // Cancellation slashes
        const cancelCount = Math.min(m, n);
        ctx.fillStyle = C.muted;
        ctx.font = '600 12px "Plus Jakarta Sans", "Noto Sans TC", sans-serif';
        ctx.textAlign = "center";
        ctx.fillText(
          lang === "yue" ? `上下約去 ${cancelCount} 個 ${a}` : `Cancel ${cancelCount} matching factor(s) of ${a}`,
          w / 2,
          h * 0.72
        );
        drawPillTag(ctx, w / 2, h * 0.84, opts.hideAns ? `${a}^?` : `${a}^${resExp} = ${valStr}`, C.teal, "#f2faf8", 13);
      } else if (s.rule === "pow") {
        resExp = m * n;
        eqMain = `(${a}^${m})^${n} = ${a}^(${m}×${n}) = ${a}^${resExp}`;
        eqSub = resExp <= 10 ? `= ${Math.pow(a, resExp).toLocaleString()}` : `(${resExp} factors of ${a})`;
        valStr = resExp <= 10 ? Math.pow(a, resExp).toLocaleString() : `${a}^${resExp}`;
        const gapY = Math.min(54, (h * 0.56) / Math.max(n, 1));
        const startY = h * 0.42 - ((n - 1) * gapY) / 2;
        for (let row = 0; row < n; row++) {
          drawTileRow(w / 2, startY + row * gapY, m, row % 2 === 0 ? C.cobalt : C.coral, `×${row + 1}`);
        }
        drawPillTag(ctx, w / 2, h * 0.84, opts.hideAns ? `${a}^?` : `${n} × ${m} = ${resExp} → ${a}^${resExp}`, C.teal, "#f2faf8", 13);
      } else {
        resExp = -n;
        eqMain = n === 0 ? `${a}^0 = 1` : `${a}^(−${n}) = 1 / ${a}^${n} = 1/${Math.pow(a, n)}`;
        eqSub = `Pattern: divide by ${a} each step ↓`;
        valStr = n === 0 ? "1" : `1/${Math.pow(a, n)}`;
        const steps = [3, 2, 1, 0, -1, -2, -3, -4].filter((e) => e >= -Math.max(n, 2));
        const colX = w / 2;
        const rowH = Math.min(38, (h - 56) / steps.length);
        steps.forEach((e, i) => {
          const y = 34 + i * rowH;
          const active = e === -n;
          if (active) {
            ctx.fillStyle = C.tealSoft;
            ctx.beginPath();
            ctx.roundRect(colX - 135, y - rowH * 0.42, 270, rowH * 0.84, 8);
            ctx.fill();
          }
          ctx.fillStyle = active ? C.teal : C.ink;
          ctx.font = `${active ? 700 : 500} ${active ? 14 : 13}px "JetBrains Mono", monospace`;
          ctx.textAlign = "right";
          ctx.textBaseline = "middle";
          ctx.fillText(`${a}^${e < 0 ? `(${e})` : e}  =`, colX - 8, y);
          ctx.textAlign = "left";
          const txt = e >= 0 ? String(Math.pow(a, e)) : `1 / ${Math.pow(a, -e)}`;
          ctx.fillText(active && opts.hideAns ? "?" : txt, colX + 8, y);
        });
      }
      ctx.restore();

      return {
        eqMain,
        eqSub,
        readouts: [
          [lang === "yue" ? "底數" : "Base", a],
          [lang === "yue" ? "簡化指數" : "New Exponent", resExp],
          [lang === "yue" ? "數值" : "Value", valStr],
          [lang === "yue" ? "定律" : "Rule", s.rule === "mul" ? "m + n" : s.rule === "div" ? "m − n" : s.rule === "pow" ? "m × n" : "÷ a"],
        ],
        note:
          lang === "yue"
            ? s.rule === "zero"
              ? `每次將指數減 1 就等於除以 ${a}，所以 ${a}¹ = ${a} 再除一次 ${a} 就變成 ${a}⁰ = 1，再除就係 1/${a}！`
              : `拆開數一數有幾多個 ${a} 相乘，就唔會再背錯指數定律！`
            : s.rule === "zero"
            ? `Every time the exponent drops by 1, divide by ${a}. That's why ${a}⁰ = 1 and ${a}⁻ⁿ = 1/${a}ⁿ!`
            : `Expand the powers into copies of ${a} — counting the tiles makes every index law obvious.`,
      };
    },
  };

  // ---------------------------------------------------------------------------
  // 5. Linear Equations (Balance Scale) & Inequalities (Number Line Ray) (S1–S3)
  // ---------------------------------------------------------------------------
  V.equation = {
    defaultState: { mode: "eq", a: 2, b: 3, c: 9, op: "le", sign: -2, rhs: 6 },
    controls(s, lang) {
      let html = segHTML(
        lang === "yue" ? "模式" : "Mode",
        "mode",
        [["eq", lang === "yue" ? "方程天秤" : "Equation Scale"], ["ineq", lang === "yue" ? "不等式數線" : "Inequality"]],
        s.mode
      );
      if (s.mode === "eq") {
        html +=
          sliderHTML("eq-a", "a (coeff. of x)", 1, 5, 1, s.a) +
          sliderHTML("eq-b", "b (constant LHS)", -6, 8, 1, s.b) +
          sliderHTML("eq-c", "c (RHS total)", -6, 15, 1, s.c);
      } else {
        html +=
          sliderHTML("iq-a", lang === "yue" ? "系數 a (試負數!)" : "Coeff. a (try negative!)", -4, 4, 1, s.sign) +
          segHTML(lang === "yue" ? "不等號" : "Sign", "op", [["lt", "<"], ["le", "≤"], ["gt", ">"], ["ge", "≥"]], s.op) +
          sliderHTML("iq-c", "RHS b", -12, 12, 2, s.rhs);
      }
      return html;
    },
    bind(el, s, redraw, rebuild) {
      el.querySelectorAll("[data-seg='mode']").forEach((b) =>
        b.addEventListener("click", () => {
          s.mode = b.dataset.val;
          rebuild();
        })
      );
      el.querySelectorAll("[data-seg='op']").forEach((b) =>
        b.addEventListener("click", () => {
          s.op = b.dataset.val;
          rebuild();
        })
      );
      [["#eq-a", "a"], ["#eq-b", "b"], ["#eq-c", "c"], ["#iq-a", "sign"], ["#iq-c", "rhs"]].forEach(([sel, key]) => {
        const inp = el.querySelector(sel);
        if (!inp) return;
        inp.addEventListener("input", () => {
          s[key] = parseInt(inp.value, 10);
          if (key === "sign" && s.sign === 0) s.sign = 1;
          el.querySelector(`${sel}-val`).textContent = s[key];
          redraw();
        });
      });
    },
    draw(ctx, w, h, s, lang, opts) {
      if (s.mode === "eq") {
        const xVal = (s.c - s.b) / s.a;
        const cx = w / 2;
        const baseY = h * 0.72;
        const beamY = h * 0.56;
        const panW = Math.min(200, w * 0.32);

        ctx.save();
        // Fulcrum triangle
        ctx.fillStyle = C.ink;
        ctx.beginPath();
        ctx.moveTo(cx, beamY);
        ctx.lineTo(cx - 26, baseY);
        ctx.lineTo(cx + 26, baseY);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = C.axis;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(cx - panW * 0.9, beamY);
        ctx.lineTo(cx + panW * 0.9, beamY);
        ctx.stroke();

        // Left pan items (a x-boxes + b weight)
        const lx = cx - panW * 0.75;
        ctx.fillStyle = "#e9f0f9";
        ctx.strokeStyle = C.cobalt;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.roundRect(lx - 72, beamY - 94, 144, 86, 10);
        ctx.fill();
        ctx.stroke();

        const boxW = Math.min(26, 118 / s.a);
        for (let i = 0; i < s.a; i++) {
          const bx = lx - (s.a * (boxW + 4) - 4) / 2 + i * (boxW + 4);
          ctx.fillStyle = C.cobalt;
          ctx.beginPath();
          ctx.roundRect(bx, beamY - 80, boxW, 30, 5);
          ctx.fill();
          ctx.fillStyle = "#fff";
          ctx.font = '700 12px "JetBrains Mono", monospace';
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText("x", bx + boxW / 2, beamY - 65);
        }
        drawPillTag(ctx, lx, beamY - 26, `${s.b >= 0 ? "+" : "−"} ${Math.abs(s.b)}`, s.b >= 0 ? C.amber : C.coral, "#fff");

        // Right pan (c)
        const rx = cx + panW * 0.75;
        ctx.fillStyle = "#ebf6f4";
        ctx.strokeStyle = C.teal;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.roundRect(rx - 72, beamY - 94, 144, 86, 10);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = C.teal;
        ctx.font = '700 26px "JetBrains Mono", monospace';
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(String(s.c), rx, beamY - 51);

        // Solution badge
        drawPillTag(
          ctx,
          cx,
          baseY + 42,
          opts.hideAns ? "x = ?" : `x = (${s.c} ${s.b >= 0 ? "−" : "+"} ${Math.abs(s.b)}) / ${s.a} = ${fmt(xVal, 2)}`,
          C.cobalt,
          "#f4f8fd",
          13
        );
        ctx.restore();

        return {
          eqMain: `${s.a}x${signed(s.b, 0)} = ${s.c}`,
          eqSub: `Step 1: ${s.a}x = ${s.c - s.b}  →  Step 2: x = ${fmt(xVal, 2)}`,
          readouts: [
            ["LHS", `${s.a}x${signed(s.b, 0)}`],
            ["RHS", s.c],
            [lang === "yue" ? "步驟 1" : "Step 1", `${s.a}x = ${s.c - s.b}`],
            [lang === "yue" ? "答案 x" : "Solution x", fmt(xVal, 2)],
          ],
          note:
            lang === "yue"
              ? `天秤兩邊做同樣動作先會保持平衡：先兩邊${s.b >= 0 ? "減" : "加"} ${Math.abs(s.b)}，再兩邊除以 ${s.a}，就搵到 x = ${fmt(xVal, 2)}。`
              : `Whatever you do to the left pan, do to the right: ${s.b >= 0 ? "subtract" : "add"} ${Math.abs(s.b)}, then divide by ${s.a} to isolate x = ${fmt(xVal, 2)}.`,
        };
      } else {
        // Inequality Ray on Number Line
        const a = s.sign || 1;
        const flip = a < 0;
        const flippedOp = { lt: "gt", le: "ge", gt: "lt", ge: "le" }[s.op];
        const finalOp = flip ? flippedOp : s.op;
        const symMap = { lt: "<", le: "≤", gt: ">", ge: "≥" };
        const boundary = s.rhs / a;
        const minX = Math.min(-8, Math.floor(boundary) - 3);
        const maxX = Math.max(8, Math.ceil(boundary) + 3);
        const pad = 40;
        const ly = h * 0.54;
        const toX = (v) => pad + ((v - minX) / (maxX - minX)) * (w - pad * 2);

        ctx.save();
        drawArrow(ctx, pad - 12, ly, w - pad + 12, ly, C.axis, 1.8);
        drawArrow(ctx, w - pad + 12, ly, pad - 12, ly, C.axis, 1.8);
        ctx.font = '500 11px "JetBrains Mono", monospace';
        ctx.textAlign = "center";
        ctx.textBaseline = "top";
        for (let v = Math.ceil(minX); v <= Math.floor(maxX); v++) {
          const px = toX(v);
          ctx.strokeStyle = v === 0 ? C.ink : C.axis;
          ctx.lineWidth = v === 0 ? 2.2 : 1.1;
          ctx.beginPath();
          ctx.moveTo(px, ly - 7);
          ctx.lineTo(px, ly + 7);
          ctx.stroke();
          if (w > 460 || v % 2 === 0 || v === 0) {
            ctx.fillStyle = C.muted;
            ctx.fillText(String(v), px, ly + 12);
          }
        }

        const bx = toX(boundary);
        const isGreater = finalOp === "gt" || finalOp === "ge";
        const isSolid = finalOp === "le" || finalOp === "ge";

        if (!opts.hideAns) {
          const endX = isGreater ? w - pad + 10 : pad - 10;
          ctx.fillStyle = C.tealSoft;
          ctx.fillRect(Math.min(bx, endX), ly - 24, Math.abs(endX - bx), 18);
          drawArrow(ctx, bx, ly - 15, endX, ly - 15, C.teal, 3.5);
          ctx.beginPath();
          ctx.arc(bx, ly - 15, 7, 0, Math.PI * 2);
          ctx.fillStyle = isSolid ? C.teal : "#fff";
          ctx.fill();
          ctx.lineWidth = 2.5;
          ctx.strokeStyle = C.teal;
          ctx.stroke();
          drawPillTag(ctx, bx, ly - 46, fmt(boundary, 2), C.teal, "#f2faf8");
        } else {
          drawMaskedTag(ctx, w / 2, ly - 32, "?");
        }

        if (flip) {
          drawPillTag(
            ctx,
            w / 2,
            40,
            lang === "yue" ? `除以負數 (${a}) ⇒ 不等號反轉！` : `Dividing by negative (${a}) FLIPS the sign!`,
            C.coral,
            "#fff8f6"
          );
        }
        ctx.restore();

        return {
          eqMain: `${a}x ${symMap[s.op]} ${s.rhs}`,
          eqSub: `x ${symMap[finalOp]} ${fmt(boundary, 2)}`,
          readouts: [
            [lang === "yue" ? "邊界點" : "Boundary", fmt(boundary, 2)],
            [lang === "yue" ? "空心／實心圓" : "Circle", isSolid ? (lang === "yue" ? "實心 ● (包含)" : "Solid ● (incl.)") : (lang === "yue" ? "空心 ○ (唔包)" : "Open ○ (excl.)")],
            [lang === "yue" ? "需要轉向？" : "Sign Flipped?", flip ? (lang === "yue" ? "係！" : "Yes!") : (lang === "yue" ? "唔使" : "No")],
            [lang === "yue" ? "最終解" : "Solution", `x ${symMap[finalOp]} ${fmt(boundary, 2)}`],
          ],
          note:
            lang === "yue"
              ? flip
                ? `重要提醒：除以負數 ${a} 嗰陣，不等號要由 ${symMap[s.op]} 反轉做 ${symMap[finalOp]}！`
                : `實心圓代表「包括等於」(${symMap.le}/${symMap.ge})，空心圓代表「唔包括」(${symMap.lt}/${symMap.gt})。`
              : flip
              ? `Because we divide both sides by negative ${a}, ${symMap[s.op]} MUST flip to ${symMap[finalOp]}!`
              : `Solid circle ● includes the boundary (${symMap.le}/${symMap.ge}); open circle ○ excludes it (${symMap.lt}/${symMap.gt}).`,
        };
      }
    },
  };

  // ---------------------------------------------------------------------------
  // 6. Simultaneous Linear Equations (S2)
  // ---------------------------------------------------------------------------
  V.simul = {
    defaultState: { m1: 1, c1: 1, m2: -1, c2: 3 },
    controls(s, lang) {
      return (
        sliderHTML("sm-m1", lang === "yue" ? "線 1 斜率 m₁" : "Line 1 slope m₁", -3, 3, 0.5, s.m1) +
        sliderHTML("sm-c1", lang === "yue" ? "線 1 截距 c₁" : "Line 1 y-int c₁", -4, 4, 1, s.c1) +
        sliderHTML("sm-m2", lang === "yue" ? "線 2 斜率 m₂" : "Line 2 slope m₂", -3, 3, 0.5, s.m2) +
        sliderHTML("sm-c2", lang === "yue" ? "線 2 截距 c₂" : "Line 2 y-int c₂", -4, 4, 1, s.c2)
      );
    },
    bind(el, s, redraw) {
      [["#sm-m1", "m1", 1], ["#sm-c1", "c1", 0], ["#sm-m2", "m2", 1], ["#sm-c2", "c2", 0]].forEach(([sel, key, d]) => {
        const inp = el.querySelector(sel);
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
      const drawL = (m, c, col, dashed) => {
        ctx.save();
        ctx.strokeStyle = col;
        ctx.lineWidth = dashed ? 2.4 : 2.8;
        if (dashed) ctx.setLineDash([7, 5]);
        const x1 = -ox / scale - 1, x2 = (w - ox) / scale + 1;
        ctx.beginPath();
        ctx.moveTo(ox + x1 * scale, oy - (m * x1 + c) * scale);
        ctx.lineTo(ox + x2 * scale, oy - (m * x2 + c) * scale);
        ctx.stroke();
        ctx.restore();
      };
      const sameM = Math.abs(s.m1 - s.m2) < 1e-6;
      const sameC = Math.abs(s.c1 - s.c2) < 1e-6;
      drawL(s.m1, s.c1, C.cobalt, false);
      drawL(s.m2, s.c2, C.coral, sameM && sameC);

      let status = "", solStr = "";
      if (sameM && sameC) {
        status = lang === "yue" ? "無限個解（重合）" : "Infinite solutions";
        solStr = lang === "yue" ? "同一條線" : "Coincident";
      } else if (sameM) {
        status = lang === "yue" ? "無解（平行線）" : "No solution";
        solStr = lang === "yue" ? "平行線" : "Parallel";
      } else {
        const ix = (s.c2 - s.c1) / (s.m1 - s.m2);
        const iy = s.m1 * ix + s.c1;
        status = lang === "yue" ? "1 個唯一解" : "1 unique solution";
        solStr = `(${fmt(ix, 2)}, ${fmt(iy, 2)})`;
        if (opts.hideAns) drawMaskedTag(ctx, ox + ix * scale, oy - iy * scale - 18, "?");
        else drawPoint(ctx, ox + ix * scale, oy - iy * scale, C.teal, 7.5, solStr, 10, -14, opts.demo);
      }

      return {
        eqMain: `L1: y = ${fmt(s.m1, 1)}x${signed(s.c1, 0)}`,
        eqSub: `L2: y = ${fmt(s.m2, 1)}x${signed(s.c2, 0)}`,
        readouts: [
          [lang === "yue" ? "交點解" : "Solution", solStr],
          [lang === "yue" ? "解嘅情況" : "Case", status],
          ["m₁", fmt(s.m1, 1)],
          ["m₂", fmt(s.m2, 1)],
        ],
        note:
          lang === "yue"
            ? sameM && sameC
              ? "兩條方程一模一樣（重合），線上每一點都係解！"
              : sameM
              ? "m₁ = m₂ 但 c₁ ≠ c₂，兩條線平行，永遠唔會相交（無解）。"
              : `兩條線斜率唔同，啱啱喺 ${solStr} 相交 — 將 x、y 代入兩條式都會同時成立。`
            : sameM && sameC
            ? "Both equations describe the exact same line, so every point is a solution."
            : sameM
            ? "Equal slopes with different y-intercepts form parallel lines with zero intersections."
            : `The intersection ${solStr} is the only pair (x, y) that satisfies both equations at once.`,
      };
    },
  };

  // ---------------------------------------------------------------------------
  // 7. Polynomials & Factoring (Algebra Tiles / Area Model) (S2–S3)
  // ---------------------------------------------------------------------------
  V.poly = {
    defaultState: { p: 2, q: 3 },
    controls(s, lang) {
      return (
        sliderHTML("pl-p", "p in (x + p)", -4, 4, 1, s.p) +
        sliderHTML("pl-q", "q in (x + q)", -4, 4, 1, s.q) +
        `<div class="btn-row">
          <button type="button" class="action-btn is-secondary" id="pl-sq">${lang === "yue" ? "完全平方" : "(x+3)²"}</button>
          <button type="button" class="action-btn is-secondary" id="pl-diff">${lang === "yue" ? "平方差" : "x²−9"}</button>
        </div>`
      );
    },
    bind(el, s, redraw, rebuild) {
      ["p", "q"].forEach((k) => {
        const inp = el.querySelector(`#pl-${k}`);
        inp.addEventListener("input", () => {
          s[k] = parseInt(inp.value, 10);
          el.querySelector(`#pl-${k}-val`).textContent = s[k];
          redraw();
        });
      });
      el.querySelector("#pl-sq").addEventListener("click", () => { s.p = 3; s.q = 3; rebuild(); });
      el.querySelector("#pl-diff").addEventListener("click", () => { s.p = 3; s.q = -3; rebuild(); });
    },
    draw(ctx, w, h, s, lang, opts) {
      const p = s.p, q = s.q;
      const bCoef = p + q;
      const cTerm = p * q;
      const xSize = Math.min(w * 0.28, h * 0.34, 145);
      const pw = Math.max(46, Math.abs(p) * 26);
      const qh = Math.max(46, Math.abs(q) * 26);
      const totalW = xSize + (p === 0 ? 0 : pw);
      const totalH = xSize + (q === 0 ? 0 : qh);
      const startX = (w - totalW) / 2;
      const startY = (h - totalH) / 2 + 6;

      const drawCell = (x, y, cw, ch, fill, stroke, txt) => {
        ctx.save();
        ctx.fillStyle = fill;
        ctx.strokeStyle = stroke;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(x, y, cw, ch, 6);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = stroke;
        ctx.font = `700 ${opts.demo ? 15 : 13.5}px "JetBrains Mono", monospace`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(txt, x + cw / 2, y + ch / 2);
        ctx.restore();
      };

      // Top-left: x^2
      drawCell(startX, startY, xSize, xSize, C.cobaltSoft, C.cobalt, "x²");
      // Top-right: px
      if (p !== 0) {
        drawCell(startX + xSize + 4, startY, pw, xSize, p > 0 ? C.tealSoft : C.coralSoft, p > 0 ? C.teal : C.coral, `${p > 0 ? "+" : ""}${p}x`);
      }
      // Bottom-left: qx
      if (q !== 0) {
        drawCell(startX, startY + xSize + 4, xSize, qh, q > 0 ? C.tealSoft : C.coralSoft, q > 0 ? C.teal : C.coral, `${q > 0 ? "+" : ""}${q}x`);
      }
      // Bottom-right: pq
      if (p !== 0 && q !== 0) {
        drawCell(startX + xSize + 4, startY + xSize + 4, pw, qh, cTerm > 0 ? C.amberSoft : C.coralSoft, cTerm > 0 ? C.amber : C.coral, opts.hideAns ? "?" : `${cTerm > 0 ? "+" : ""}${cTerm}`);
      }

      // Outer dimension labels
      ctx.save();
      ctx.fillStyle = C.ink;
      ctx.font = '700 13px "JetBrains Mono", monospace';
      ctx.textAlign = "center";
      ctx.fillText("x", startX + xSize / 2, startY - 12);
      if (p !== 0) ctx.fillText(`${p > 0 ? "+" : "−"}${Math.abs(p)}`, startX + xSize + 4 + pw / 2, startY - 12);
      ctx.textAlign = "right";
      ctx.textBaseline = "middle";
      ctx.fillText("x", startX - 10, startY + xSize / 2);
      if (q !== 0) ctx.fillText(`${q > 0 ? "+" : "−"}${Math.abs(q)}`, startX - 10, startY + xSize + 4 + qh / 2);
      ctx.restore();

      const fac = (v) => (v === 0 ? "x" : `(x ${v > 0 ? "+" : "−"} ${Math.abs(v)})`);
      const expanded = `x²${bCoef === 0 ? "" : bCoef > 0 ? ` + ${bCoef === 1 ? "" : bCoef}x` : ` − ${bCoef === -1 ? "" : Math.abs(bCoef)}x`}${signed(cTerm, 0)}`;
      const special =
        p === q && p !== 0
          ? lang === "yue" ? "完全平方恆等式" : "Perfect square identity"
          : p === -q && p !== 0
          ? lang === "yue" ? "平方差恆等式！" : "Difference of squares!"
          : lang === "yue" ? "一般二次展開" : "Standard expansion";

      return {
        eqMain: `${fac(p)}${fac(q)}`,
        eqSub: `= ${expanded}`,
        readouts: [
          [lang === "yue" ? "中間項 (p+q)" : "x coeff (p+q)", bCoef],
          [lang === "yue" ? "常數項 (p×q)" : "Constant (p·q)", cTerm],
          [lang === "yue" ? "類型" : "Identity", special],
          [lang === "yue" ? "展開式" : "Expanded", expanded],
        ],
        note:
          lang === "yue"
            ? p === -q && p !== 0
              ? `中間兩格 ${p}x 同 ${q}x 啱啱互相抵消，只淨低 x² − ${p * p}！`
              : `四格面積加埋就係答案：想反向做因式分解，只要搵兩個數加埋等於 ${bCoef}、乘埋等於 ${cTerm}。`
            : p === -q && p !== 0
            ? `Notice how +${Math.abs(p)}x and −${Math.abs(p)}x cancel out cleanly, leaving x² − ${p * p}!`
            : `Add all 4 tiles to expand. To factorize back, find two numbers whose sum is ${bCoef} and product is ${cTerm}.`,
      };
    },
  };
})();
