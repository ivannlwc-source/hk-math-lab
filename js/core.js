/* HK Math Lab — Shared Canvas & Formatting Helpers (window.HKMath.core) */
window.HKMath = window.HKMath || {};
window.HKMath.visualizers = window.HKMath.visualizers || {};

window.HKMath.core = (() => {
  "use strict";

  const C = {
    bg: "#fcfbf9",
    grid: "#ebe6dc",
    gridStrong: "#d5cec0",
    axis: "#586274",
    ink: "#17202e",
    muted: "#646e80",
    cobalt: "#1d5fa7",
    cobaltSoft: "rgba(29, 95, 167, 0.13)",
    coral: "#c44a32",
    coralSoft: "rgba(196, 74, 50, 0.13)",
    teal: "#187a6e",
    tealSoft: "rgba(24, 122, 110, 0.13)",
    amber: "#b07312",
    amberSoft: "rgba(176, 115, 18, 0.14)",
  };

  function fmt(n, decimals = 2) {
    if (!Number.isFinite(n)) return "—";
    const v = Math.abs(n) < 1e-8 ? 0 : n;
    return Number(v.toFixed(decimals)).toString();
  }

  function signed(n, decimals = 2) {
    const v = Math.abs(n) < 1e-8 ? 0 : Number(n.toFixed(decimals));
    if (v === 0) return "";
    return v > 0 ? ` + ${v}` : ` − ${Math.abs(v)}`;
  }

  function clamp(v, lo, hi) {
    return Math.max(lo, Math.min(hi, v));
  }

  function roundHalf(v) {
    return Math.round(v * 2) / 2;
  }

  function sliderHTML(id, label, min, max, step, val, unit = "") {
    const dec = step < 0.1 ? 2 : step < 1 ? 1 : 0;
    return `
      <div class="control-group">
        <div class="control-row">
          <label class="control-label" for="${id}">${label}</label>
          <span class="control-val" id="${id}-val">${fmt(val, dec)}${unit}</span>
        </div>
        <input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${val}" />
      </div>
    `;
  }

  function segHTML(label, groupKey, options, active) {
    return `
      <div class="control-group">
        <span class="control-label">${label}</span>
        <div class="seg-group">
          ${options
            .map(
              ([val, txt]) =>
                `<button type="button" class="seg-btn ${active === val ? "is-active" : ""}" data-seg="${groupKey}" data-val="${val}">${txt}</button>`
            )
            .join("")}
        </div>
      </div>
    `;
  }

  function toggleHTML(id, label, checked) {
    return `
      <label class="toggle-line" for="${id}">
        <span>${label}</span>
        <input type="checkbox" id="${id}" ${checked ? "checked" : ""} />
      </label>
    `;
  }

  function drawGrid(ctx, w, h, ox, oy, scale, xMin, xMax, yMin, yMax, opts = {}) {
    const hideLabels = !!opts.hideLabels;
    const step = opts.step || 1;
    ctx.save();
    ctx.strokeStyle = C.grid;
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = Math.ceil(xMin / step) * step; x <= Math.floor(xMax / step) * step; x += step) {
      const px = ox + x * scale;
      ctx.moveTo(px, 0);
      ctx.lineTo(px, h);
    }
    for (let y = Math.ceil(yMin / step) * step; y <= Math.floor(yMax / step) * step; y += step) {
      const py = oy - y * scale;
      ctx.moveTo(0, py);
      ctx.lineTo(w, py);
    }
    ctx.stroke();

    ctx.strokeStyle = C.axis;
    ctx.lineWidth = opts.demo ? 2 : 1.5;
    ctx.beginPath();
    ctx.moveTo(0, oy);
    ctx.lineTo(w, oy);
    ctx.moveTo(ox, 0);
    ctx.lineTo(ox, h);
    ctx.stroke();

    if (!hideLabels) {
      ctx.fillStyle = C.muted;
      ctx.font = `500 ${opts.demo ? 12 : 11}px "JetBrains Mono", monospace`;
      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      for (let x = Math.ceil(xMin / step) * step; x <= Math.floor(xMax / step) * step; x += step) {
        if (Math.abs(x) < 1e-6) continue;
        if (scale * step < 26 && Math.round(x / step) % 2 !== 0) continue;
        const px = ox + x * scale;
        if (px > 18 && px < w - 18) ctx.fillText(fmt(x, 0), px, clamp(oy + 5, 4, h - 18));
      }
      ctx.textAlign = "right";
      ctx.textBaseline = "middle";
      for (let y = Math.ceil(yMin / step) * step; y <= Math.floor(yMax / step) * step; y += step) {
        if (Math.abs(y) < 1e-6) continue;
        if (scale * step < 24 && Math.round(y / step) % 2 !== 0) continue;
        const py = oy - y * scale;
        if (py > 14 && py < h - 14) ctx.fillText(fmt(y, 0), clamp(ox - 6, 26, w - 6), py);
      }
      ctx.fillStyle = C.ink;
      ctx.font = `700 ${opts.demo ? 13 : 12}px "JetBrains Mono", monospace`;
      ctx.textAlign = "left";
      ctx.textBaseline = "top";
      ctx.fillText("x", w - 14, clamp(oy + 6, 6, h - 20));
      ctx.fillText("y", clamp(ox + 7, 6, w - 20), 6);
    }
    ctx.restore();
  }

  function drawPoint(ctx, x, y, color, radius = 6.5, label = "", dx = 10, dy = -12, demo = false) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(x, y, demo ? radius + 1.5 : radius, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
    ctx.lineWidth = 2.2;
    ctx.strokeStyle = "#ffffff";
    ctx.stroke();
    if (label) {
      ctx.font = `600 ${demo ? 13.5 : 12}px "JetBrains Mono", "Noto Sans TC", monospace`;
      const tw = ctx.measureText(label).width;
      const lx = x + dx;
      const ly = y + dy;
      ctx.fillStyle = "rgba(255,255,255,0.9)";
      ctx.fillRect(lx - 4, ly - 10, tw + 8, 20);
      ctx.fillStyle = color;
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText(label, lx, ly);
    }
    ctx.restore();
  }

  function drawRightAngle(ctx, px, py, u1x, u1y, u2x, u2y, sz = 12, color = C.ink) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(px + u1x * sz, py + u1y * sz);
    ctx.lineTo(px + (u1x + u2x) * sz, py + (u1y + u2y) * sz);
    ctx.lineTo(px + u2x * sz, py + u2y * sz);
    ctx.stroke();
    ctx.restore();
  }

  function drawArrow(ctx, x1, y1, x2, y2, color, lw = 2.2) {
    const ang = Math.atan2(y2 - y1, x2 - x1);
    const hl = 8;
    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = lw;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - hl * Math.cos(ang - 0.45), y2 - hl * Math.sin(ang - 0.45));
    ctx.lineTo(x2 - hl * Math.cos(ang + 0.45), y2 - hl * Math.sin(ang + 0.45));
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawPillTag(ctx, x, y, text, color, bg = "rgba(255,255,255,0.94)", fontSize = 12) {
    ctx.save();
    ctx.font = `600 ${fontSize}px "JetBrains Mono", "Noto Sans TC", monospace`;
    const padX = 7;
    const w = ctx.measureText(text).width + padX * 2;
    const h = fontSize + 10;
    ctx.fillStyle = bg;
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.roundRect(x - w / 2, y - h / 2, w, h, 6);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = color;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, x, y + 0.5);
    ctx.restore();
  }

  function drawMaskedTag(ctx, x, y, label = "?") {
    drawPillTag(ctx, x, y, label, C.muted, "#efece4", 12);
  }

  return {
    C,
    fmt,
    signed,
    clamp,
    roundHalf,
    sliderHTML,
    segHTML,
    toggleHTML,
    drawGrid,
    drawPoint,
    drawRightAngle,
    drawArrow,
    drawPillTag,
    drawMaskedTag,
  };
})();
