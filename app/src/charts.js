// Charts drawn with plain CSS and inline SVG: horizontal bars, a
// conic-gradient donut, and an SVG line chart with labelled points. No
// library, no images, no canvas.

const BAR_COLORS = ["#0f4c5c", "#146b7a", "#1a8a94", "#2aa198", "#4fb3a4", "#7cc4b2", "#a5d3c0", "#c9e2cf", "#8fb8a8", "#6a9a8a", "#4c7d6e", "#35604f"];

export function barChart(rows, suffix = "") {
  const max = Math.max(1, ...rows.map((r) => Math.abs(r.value)));
  const show = (v) => (typeof v === "number" ? v.toLocaleString("en-US") : v);
  return `<div class="bars">${rows
    .map(
      (r, i) => `<div class="bar-row">
        <span class="bar-label">${r.label}</span>
        <span class="bar-track"><span class="bar-fill" style="width:${Math.max(2, Math.round((Math.abs(r.value) / max) * 100))}%;background:${BAR_COLORS[i % BAR_COLORS.length]}"></span></span>
        <span class="bar-value">${show(r.value)}${suffix}${r.note ? ` <span class="bar-note">${r.note}</span>` : ""}</span>
      </div>`,
    )
    .join("")}</div>`;
}

export function donut(parts) {
  const total = parts.reduce((s, p) => s + p.value, 0) || 1;
  let acc = 0;
  const stops = parts.map((p) => {
    const from = (acc / total) * 360;
    acc += p.value;
    const to = (acc / total) * 360;
    return `${p.color} ${from}deg ${to}deg`;
  });
  const legend = parts
    .map((p) => `<li><span class="dot" style="background:${p.color}"></span>${p.label}: <strong>${p.value}%</strong></li>`)
    .join("");
  return `<div class="donut-wrap">
    <div class="donut" style="background:conic-gradient(${stops.join(",")})"><span class="donut-center">GDP by sector<small>share, 2024</small></span></div>
    <ul class="legend">${legend}</ul>
  </div>`;
}

// A small SVG line chart: points joined, each labelled with its value.
// width/height are the viewBox; the chart scales to its container.
export function lineChart(series, opts = {}) {
  const { unit = "", decimals = 1, color = "#0f4c5c" } = opts;
  const W = 560;
  const H = 220;
  const padL = 44;
  const padR = 14;
  const padT = 24;
  const padB = 30;
  const values = series.map((p) => p.value);
  let min = Math.min(...values);
  let max = Math.max(...values);
  if (min === max) { min -= 1; max += 1; }
  const span = max - min;
  min -= span * 0.15;
  max += span * 0.15;
  const x = (i) => padL + (i * (W - padL - padR)) / (series.length - 1);
  const y = (v) => padT + ((max - v) / (max - min)) * (H - padT - padB);
  const pts = series.map((p, i) => `${x(i).toFixed(1)},${y(p.value).toFixed(1)}`).join(" ");
  const labels = series
    .map(
      (p, i) => `<text x="${x(i)}" y="${(y(p.value) - 8).toFixed(1)}" class="chart-value" text-anchor="middle">${p.value.toFixed(decimals)}${unit}</text>
      <text x="${x(i)}" y="${H - 8}" class="chart-year" text-anchor="middle">${p.year}</text>
      <circle cx="${x(i)}" cy="${y(p.value).toFixed(1)}" r="4" fill="${color}" />`,
    )
    .join("");
  const grid = [0, 1, 2, 3]
    .map((g) => {
      const gy = padT + (g * (H - padT - padB)) / 3;
      const gv = max - (g * (max - min)) / 3;
      return `<line x1="${padL}" y1="${gy}" x2="${W - padR}" y2="${gy}" class="grid" />
      <text x="${padL - 6}" y="${gy + 4}" class="chart-axis" text-anchor="end">${gv.toFixed(decimals)}${unit}</text>`;
    })
    .join("");
  return `<svg class="line-chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Line chart, ${series[0].year} to ${series[series.length - 1].year}">
    ${grid}
    <polyline points="${pts}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" />
    ${labels}
  </svg>`;
}
