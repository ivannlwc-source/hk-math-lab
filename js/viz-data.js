/* HK Math Lab (S1–S3) — Strand 3: Data Handling Visualizers */
(() => {
  "use strict";
  const { C, fmt, segHTML, sliderHTML, drawPillTag, drawMaskedTag } = window.HKMath.core;
  const V = window.HKMath.visualizers;

  const medianOf = (arr) => {
    const s = [...arr].sort((a, b) => a - b);
    const n = s.length;
    if (n === 0) return 0;
    return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2;
  };

  // ---------------------------------------------------------------------------
  // 15. Central Tendency & Statistical Charts (S1–S3)
  // ---------------------------------------------------------------------------
  const DATA_PRESETS = {
    sym: [12, 14, 15, 15, 16, 16, 16, 17, 18, 20],
    outlier: [11, 12, 13, 13, 14, 15, 15, 16, 17, 42],
    bimodal: [10, 11, 11, 12, 15, 18, 22, 23, 23, 24],
  };

  V.stats = {
    defaultState: { preset: "outlier", chart: "dot", data: [...DATA_PRESETS.outlier] },
    controls(s, lang) {
      return (
        segHTML(
          lang === "yue" ? "數據集" : "Dataset Preset",
          "preset",
          [
            ["sym", lang === "yue" ? "對稱分佈" : "Symmetric"],
            ["outlier", lang === "yue" ? "有極端值" : "Outlier"],
            ["bimodal", lang === "yue" ? "雙眾數" : "Bimodal"],
          ],
          s.preset
        ) +
        segHTML(
          lang === "yue" ? "圖表類型" : "Chart View",
          "chart",
          [
            ["dot", lang === "yue" ? "點圖" : "Dot Plot"],
            ["box", lang === "yue" ? "箱形圖" : "Box Plot"],
            ["stem", lang === "yue" ? "幹葉圖" : "Stem-Leaf"],
          ],
          s.chart
        ) +
        `<div class="btn-row">
          <button type="button" class="action-btn is-secondary" id="st-add-high">${lang === "yue" ? "+ 加入 45" : "+ Add Outlier (45)"}</button>
          <button type="button" class="action-btn is-secondary" id="st-pop">${lang === "yue" ? "移除最後一項" : "Remove Last"}</button>
        </div>`
      );
    },
    bind(el, s, redraw, rebuild) {
      el.querySelectorAll("[data-seg='preset']").forEach((b) =>
        b.addEventListener("click", () => {
          s.preset = b.dataset.val;
          s.data = [...DATA_PRESETS[s.preset]];
          rebuild();
        })
      );
      el.querySelectorAll("[data-seg='chart']").forEach((b) =>
        b.addEventListener("click", () => {
          s.chart = b.dataset.val;
          rebuild();
        })
      );
      el.querySelector("#st-add-high").addEventListener("click", () => {
        if (s.data.length < 18) s.data.push(45);
        redraw();
      });
      el.querySelector("#st-pop").addEventListener("click", () => {
        if (s.data.length > 4) s.data.pop();
        redraw();
      });
    },
    draw(ctx, w, h, s, lang, opts) {
      const sorted = [...s.data].sort((a, b) => a - b);
      const n = sorted.length;
      const mean = sorted.reduce((acc, v) => acc + v, 0) / n;
      const med = medianOf(sorted);
      const minV = sorted[0], maxV = sorted[n - 1];
      const lower = sorted.slice(0, Math.floor(n / 2));
      const upper = sorted.slice(Math.ceil(n / 2));
      const q1 = medianOf(lower);
      const q3 = medianOf(upper);
      const iqr = q3 - q1;

      // Mode(s)
      const freq = {};
      let maxF = 0;
      sorted.forEach((v) => { freq[v] = (freq[v] || 0) + 1; maxF = Math.max(maxF, freq[v]); });
      const modes = maxF > 1 ? Object.keys(freq).filter((k) => freq[k] === maxF).join(", ") : (lang === "yue" ? "無" : "None");

      const padL = 44, padR = 44;
      const axisMin = Math.floor(Math.min(8, minV - 2) / 5) * 5;
      const axisMax = Math.ceil(Math.max(26, maxV + 2) / 5) * 5;
      const toX = (v) => padL + ((v - axisMin) / (axisMax - axisMin)) * (w - padL - padR);

      ctx.save();
      if (s.chart === "stem") {
        // Stem-and-Leaf diagram
        const stems = {};
        sorted.forEach((v) => {
          const st = Math.floor(v / 10);
          const lf = v % 10;
          if (!stems[st]) stems[st] = [];
          stems[st].push(lf);
        });
        const keys = [];
        const minSt = Math.floor(minV / 10), maxSt = Math.floor(maxV / 10);
        for (let k = minSt; k <= maxSt; k++) keys.push(k);

        const colX = w * 0.36;
        const rowH = Math.min(46, (h - 110) / Math.max(keys.length, 1));
        const topY = 82;

        ctx.fillStyle = C.ink;
        ctx.font = '700 13px "Plus Jakarta Sans", "Noto Sans TC", sans-serif';
        ctx.textAlign = "right";
        ctx.fillText(lang === "yue" ? "幹 (十位)" : "Stem (10s)", colX - 18, topY - 30);
        ctx.textAlign = "left";
        ctx.fillText(lang === "yue" ? "葉 (個位)" : "Leaf (1s)", colX + 18, topY - 30);

        ctx.strokeStyle = C.cobalt;
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(colX, topY - 40);
        ctx.lineTo(colX, topY + keys.length * rowH - 8);
        ctx.stroke();

        ctx.font = '600 18px "JetBrains Mono", monospace';
        keys.forEach((st, i) => {
          const y = topY + i * rowH + 6;
          ctx.fillStyle = C.cobalt;
          ctx.textAlign = "right";
          ctx.fillText(String(st), colX - 18, y);
          ctx.fillStyle = C.ink;
          ctx.textAlign = "left";
          const leaves = (stems[st] || []).join("   ");
          ctx.fillText(leaves || "—", colX + 18, y);
        });
        drawPillTag(ctx, w / 2, h - 28, lang === "yue" ? "圖例：1 | 5 表示 15" : "Key: 1 | 5 means 15", C.muted, "#f6f4ef");
      } else {
        // Horizontal axis for Dot Plot & Box Plot
        const ay = s.chart === "dot" ? h * 0.72 : h * 0.68;
        ctx.strokeStyle = C.axis;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(padL - 8, ay);
        ctx.lineTo(w - padR + 8, ay);
        ctx.stroke();

        ctx.fillStyle = C.muted;
        ctx.font = '500 11px "JetBrains Mono", monospace';
        ctx.textAlign = "center";
        ctx.textBaseline = "top";
        for (let v = axisMin; v <= axisMax; v += 5) {
          const px = toX(v);
          ctx.beginPath(); ctx.moveTo(px, ay - 5); ctx.lineTo(px, ay + 5); ctx.stroke();
          ctx.fillText(String(v), px, ay + 9);
        }

        if (s.chart === "dot") {
          const seen = {};
          sorted.forEach((v) => {
            seen[v] = (seen[v] || 0) + 1;
            const px = toX(v);
            const py = ay - 16 - (seen[v] - 1) * 20;
            ctx.beginPath();
            ctx.arc(px, py, 7.5, 0, Math.PI * 2);
            ctx.fillStyle = v > 30 ? C.coral : C.cobalt;
            ctx.fill();
            ctx.strokeStyle = "#fff";
            ctx.lineWidth = 1.6;
            ctx.stroke();
          });
        } else {
          // Box-and-Whisker plot
          const by = h * 0.42;
          const bh = 54;
          ctx.strokeStyle = C.cobalt;
          ctx.lineWidth = 2.6;
          ctx.beginPath();
          ctx.moveTo(toX(minV), by); ctx.lineTo(toX(q1), by);
          ctx.moveTo(toX(q3), by); ctx.lineTo(toX(maxV), by);
          ctx.moveTo(toX(minV), by - 16); ctx.lineTo(toX(minV), by + 16);
          ctx.moveTo(toX(maxV), by - 16); ctx.lineTo(toX(maxV), by + 16);
          ctx.stroke();
          ctx.fillStyle = C.cobaltSoft;
          ctx.fillRect(toX(q1), by - bh / 2, toX(q3) - toX(q1), bh);
          ctx.strokeRect(toX(q1), by - bh / 2, toX(q3) - toX(q1), bh);
          drawPillTag(ctx, (toX(q1) + toX(q3)) / 2, by - bh / 2 - 22, opts.hideAns ? "IQR = ?" : `IQR = ${fmt(iqr, 1)}`, C.cobalt, "#f4f8fd");
          drawPillTag(ctx, toX(q1), by + bh / 2 + 20, `Q1=${fmt(q1, 1)}`, C.muted, "#fff");
          drawPillTag(ctx, toX(q3), by + bh / 2 + 20, `Q3=${fmt(q3, 1)}`, C.muted, "#fff");
        }

        // Mean & Median markers
        if (!opts.hideAns) {
          ctx.setLineDash([5, 4]);
          ctx.strokeStyle = C.coral; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(toX(mean), 52); ctx.lineTo(toX(mean), ay); ctx.stroke();
          ctx.strokeStyle = C.teal;
          ctx.beginPath(); ctx.moveTo(toX(med), 82); ctx.lineTo(toX(med), ay); ctx.stroke();
          ctx.setLineDash([]);
          drawPillTag(ctx, toX(mean), 34, `${lang === "yue" ? "平均" : "Mean"} ${fmt(mean, 1)}`, C.coral, "#fff8f6");
          drawPillTag(ctx, toX(med), 66, `${lang === "yue" ? "中位" : "Med"} ${fmt(med, 1)}`, C.teal, "#f2faf8");
        } else {
          drawMaskedTag(ctx, w / 2, 42, "Mean / Median = ?");
        }
      }
      ctx.restore();

      return {
        eqMain: `Mean = ${fmt(mean, 2)} · Median = ${fmt(med, 1)}`,
        eqSub: `Mode: ${modes} · n = ${n}`,
        readouts: [
          [lang === "yue" ? "平均數 Mean" : "Mean", fmt(mean, 2)],
          [lang === "yue" ? "中位數 Median" : "Median", fmt(med, 1)],
          [lang === "yue" ? "眾數 Mode" : "Mode", modes],
          [lang === "yue" ? "分佈域 / IQR" : "Range / IQR", `${maxV - minV} / ${fmt(iqr, 1)}`],
        ],
        note:
          lang === "yue"
            ? Math.abs(mean - med) > 2
              ? `留意極端值點樣將平均數 (${fmt(mean, 1)}) 拉離中位數 (${fmt(med, 1)})！呢種情況用中位數會較公平。`
              : `當數據左右較對稱，平均數 (${fmt(mean, 1)}) 同中位數 (${fmt(med, 1)}) 會好接近。`
            : Math.abs(mean - med) > 2
            ? `Notice the outlier pulling the Mean (${fmt(mean, 1)}) far from the Median (${fmt(med, 1)})! Median is more robust here.`
            : `In symmetric data, the Mean (${fmt(mean, 1)}) and Median (${fmt(med, 1)}) sit very close together.`,
      };
    },
  };

  // ---------------------------------------------------------------------------
  // 16. Probability & Tree Diagram Simulator (S3)
  // ---------------------------------------------------------------------------
  V.prob = {
    defaultState: { mode: "bag", red: 3, blue: 2, trials: 0, counts: { R: 0, B: 0 }, coins: { HH: 0, HT: 0, TH: 0, TT: 0 } },
    controls(s, lang) {
      let html = segHTML(
        lang === "yue" ? "實驗模式" : "Experiment",
        "mode",
        [
          ["bag", lang === "yue" ? "抽彩球" : "Ball Bag"],
          ["tree", lang === "yue" ? "雙硬幣樹形圖" : "2-Coin Tree"],
        ],
        s.mode
      );
      if (s.mode === "bag") {
        html +=
          sliderHTML("pr-r", lang === "yue" ? "紅球數目" : "Red balls", 1, 8, 1, s.red) +
          sliderHTML("pr-b", lang === "yue" ? "藍球數目" : "Blue balls", 1, 8, 1, s.blue);
      }
      html += `
        <div class="btn-row">
          <button type="button" class="action-btn" id="pr-1">${lang === "yue" ? "試 1 次" : "+1 Trial"}</button>
          <button type="button" class="action-btn" id="pr-50">${lang === "yue" ? "試 50 次" : "+50 Trials"}</button>
        </div>
        <button type="button" class="action-btn is-secondary" id="pr-clr" style="width:100%">${lang === "yue" ? "清空實驗記錄" : "Clear Trials"}</button>
      `;
      return html;
    },
    bind(el, s, redraw, rebuild) {
      const runTrials = (count) => {
        for (let i = 0; i < count; i++) {
          if (s.mode === "bag") {
            const pR = s.red / (s.red + s.blue);
            if (Math.random() < pR) s.counts.R++;
            else s.counts.B++;
          } else {
            const c1 = Math.random() < 0.5 ? "H" : "T";
            const c2 = Math.random() < 0.5 ? "H" : "T";
            s.coins[c1 + c2]++;
          }
          s.trials++;
        }
        redraw();
      };
      el.querySelectorAll("[data-seg='mode']").forEach((b) =>
        b.addEventListener("click", () => {
          s.mode = b.dataset.val;
          s.trials = 0;
          s.counts = { R: 0, B: 0 };
          s.coins = { HH: 0, HT: 0, TH: 0, TT: 0 };
          rebuild();
        })
      );
      [["#pr-r", "red"], ["#pr-b", "blue"]].forEach(([sel, key]) => {
        const inp = el.querySelector(sel);
        if (!inp) return;
        inp.addEventListener("input", () => {
          s[key] = parseInt(inp.value, 10);
          el.querySelector(`${sel}-val`).textContent = s[key];
          s.trials = 0; s.counts = { R: 0, B: 0 };
          redraw();
        });
      });
      el.querySelector("#pr-1").addEventListener("click", () => runTrials(1));
      el.querySelector("#pr-50").addEventListener("click", () => runTrials(50));
      el.querySelector("#pr-clr").addEventListener("click", () => {
        s.trials = 0;
        s.counts = { R: 0, B: 0 };
        s.coins = { HH: 0, HT: 0, TH: 0, TT: 0 };
        redraw();
      });
    },
    draw(ctx, w, h, s, lang, opts) {
      ctx.save();
      if (s.mode === "bag") {
        const tot = s.red + s.blue;
        const pR = s.red / tot, pB = s.blue / tot;
        const expR = s.trials ? s.counts.R / s.trials : 0;
        const expB = s.trials ? s.counts.B / s.trials : 0;

        // Left: visual ball bag
        const bx = w * 0.25, by = h * 0.5;
        ctx.fillStyle = "#f2efe9";
        ctx.strokeStyle = C.borderStrong || "#c8c1b2";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(bx - 84, by - 96, 168, 192, 22);
        ctx.fill();
        ctx.stroke();

        const balls = [...Array(s.red).fill(C.coral), ...Array(s.blue).fill(C.cobalt)];
        const cols = 4;
        balls.forEach((col, i) => {
          const colI = i % cols, rowI = Math.floor(i / cols);
          const x = bx - 52 + colI * 34;
          const y = by + 64 - rowI * 34;
          ctx.beginPath(); ctx.arc(x, y, 13, 0, Math.PI * 2);
          ctx.fillStyle = col; ctx.fill();
          ctx.strokeStyle = "#fff"; ctx.lineWidth = 1.6; ctx.stroke();
        });
        drawPillTag(ctx, bx, by - 116, lang === "yue" ? `共 ${tot} 個球` : `${tot} balls total`, C.ink, "#fff");

        // Right: bar chart comparing experimental vs theoretical
        const gx = w * 0.5, gw = w * 0.42;
        const gy = h * 0.78, gh = h * 0.52;
        ctx.strokeStyle = C.axis; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(gx, gy - gh); ctx.lineTo(gx, gy); ctx.lineTo(gx + gw, gy); ctx.stroke();

        const cats = [
          { lbl: lang === "yue" ? "紅球 (Red)" : "Red", theo: pR, exp: expR, col: C.coral },
          { lbl: lang === "yue" ? "藍球 (Blue)" : "Blue", theo: pB, exp: expB, col: C.cobalt },
        ];
        const slot = gw / 2;
        cats.forEach((ct, i) => {
          const cx = gx + slot * i + slot / 2;
          const bw = Math.min(48, slot * 0.34);
          // Experimental bar
          const eh = ct.exp * gh;
          ctx.fillStyle = ct.col;
          ctx.fillRect(cx - bw - 2, gy - eh, bw, eh);
          // Theoretical outline bar
          const th = ct.theo * gh;
          ctx.fillStyle = "rgba(23,32,46,0.08)";
          ctx.strokeStyle = C.ink;
          ctx.setLineDash([4, 3]);
          ctx.fillRect(cx + 2, gy - th, bw, th);
          ctx.strokeRect(cx + 2, gy - th, bw, th);
          ctx.setLineDash([]);

          ctx.fillStyle = C.ink;
          ctx.font = '600 12px "Plus Jakarta Sans", "Noto Sans TC", sans-serif';
          ctx.textAlign = "center";
          ctx.fillText(ct.lbl, cx, gy + 18);
          if (!opts.hideAns) {
            ctx.font = '600 11px "JetBrains Mono", monospace';
            ctx.fillStyle = ct.col;
            ctx.fillText(`${fmt(ct.exp * 100, 0)}%`, cx - bw / 2 - 2, gy - eh - 10);
            ctx.fillStyle = C.ink;
            ctx.fillText(`${fmt(ct.theo * 100, 0)}%`, cx + bw / 2 + 2, gy - th - 10);
          }
        });
        drawPillTag(ctx, gx + gw / 2, 34, lang === "yue" ? `實心=實驗 (${s.trials}次) · 虛線=理論` : `Solid=Exp. (${s.trials}) · Dashed=Theory`, C.muted, "#fff");
        ctx.restore();

        return {
          eqMain: `P(Red) = ${s.red}/${tot} ≈ ${fmt(pR, 3)}`,
          eqSub: s.trials ? `Exp: ${s.counts.R}/${s.trials} ≈ ${fmt(expR, 3)}` : "Click +1 or +50 to run trials!",
          readouts: [
            [lang === "yue" ? "理論 P(紅)" : "Theory P(R)", `${s.red}/${tot}`],
            [lang === "yue" ? "實驗 P(紅)" : "Exp. P(R)", s.trials ? `${fmt(expR * 100, 1)}%` : "—"],
            [lang === "yue" ? "理論 P(藍)" : "Theory P(B)", `${s.blue}/${tot}`],
            [lang === "yue" ? "總試驗次數" : "Total Trials", s.trials],
          ],
          note:
            lang === "yue"
              ? `試吓猛撳「試 50 次」！試驗次數愈多，實驗概率就會越嚟越貼近理論值 ${fmt(pR * 100, 1)}%（大數定律）。`
              : `Tap '+50 Trials' a few times — as trials grow, experimental probability converges toward ${fmt(pR * 100, 1)}%.`,
        };
      } else {
        // Two-Coin Tree Diagram
        const start = { x: 64, y: h * 0.5 };
        const lvl1 = [{ lbl: "H (1/2)", x: w * 0.34, y: h * 0.28 }, { lbl: "T (1/2)", x: w * 0.34, y: h * 0.72 }];
        const lvl2 = [
          { key: "HH", lbl: "HH", y: h * 0.16, col: C.cobalt },
          { key: "HT", lbl: "HT", y: h * 0.39, col: C.teal },
          { key: "TH", lbl: "TH", y: h * 0.61, col: C.teal },
          { key: "TT", lbl: "TT", y: h * 0.84, col: C.coral },
        ];
        const x2 = w * 0.66;

        ctx.strokeStyle = C.cobalt; ctx.lineWidth = 2;
        lvl1.forEach((n1, i) => {
          ctx.beginPath(); ctx.moveTo(start.x, start.y); ctx.lineTo(n1.x, n1.y); ctx.stroke();
          drawPillTag(ctx, n1.x, n1.y, n1.lbl, C.cobalt, "#f4f8fd");
          [lvl2[i * 2], lvl2[i * 2 + 1]].forEach((n2) => {
            ctx.beginPath(); ctx.moveTo(n1.x + 30, n1.y); ctx.lineTo(x2 - 26, n2.y); ctx.stroke();
            const cnt = s.coins[n2.key];
            const pct = s.trials ? `${cnt} (${fmt((cnt / s.trials) * 100, 0)}%)` : "1/4 = 25%";
            drawPillTag(ctx, x2, n2.y, n2.lbl, n2.col, "#fff");
            ctx.fillStyle = C.muted;
            ctx.font = '600 12px "JetBrains Mono", monospace';
            ctx.textAlign = "left";
            ctx.textBaseline = "middle";
            ctx.fillText(opts.hideAns ? "?" : pct, x2 + 34, n2.y);
          });
        });
        drawPillTag(ctx, start.x, start.y, lang === "yue" ? "開始" : "Start", C.ink, "#fff");
        ctx.restore();

        const oneHead = s.coins.HT + s.coins.TH;
        return {
          eqMain: `P(1 Head) = P(HT) + P(TH) = 1/4 + 1/4 = 1/2`,
          eqSub: s.trials ? `Exp: ${oneHead}/${s.trials} ≈ ${fmt((oneHead / s.trials) * 100, 1)}%` : "Click +1 or +50 to toss two coins!",
          readouts: [
            ["HH", `${s.coins.HH}`],
            ["HT + TH", `${oneHead}`],
            ["TT", `${s.coins.TT}`],
            [lang === "yue" ? "總次數" : "Trials", s.trials],
          ],
          note:
            lang === "yue"
              ? `順住樹枝相乘（1/2 × 1/2 = 1/4），唔同情況就相加（HT + TH = 1/2）。`
              : `Multiply along branches (1/2 × 1/2 = 1/4), and add across separate outcomes (HT + TH = 1/2).`,
        };
      }
    },
  };
})();
