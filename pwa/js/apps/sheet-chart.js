// Charts of a Sheet's cells, in black and white patterns.
//
// A chart is {name, range: [c1, r1, c2, r2], type, by, title, x, y, legend, grid, stacked}.
//   by       "cols" or "rows": which way the series run; null goes by the shape of the range
//   title    null takes the name of the only series
//   legend   null shows one when there is something to tell apart
import { cssFamily } from "../bits.js";
import { CellError, written } from "./sheet-core.js";

export const TYPES = ["Area", "Bar", "Column", "Line", "Pie", "Scatter"];
export const newChart = (name, range, type = "Column") => ({ name, range, type, by: null, title: null, x: "", y: "", legend: null, grid: false, stacked: false });

// What the cells say: {cats: [text], xs: [number] or null, series: [{name, values}], format}
export function chartData(sh, formatOf, { range: [a, b, x, y], by, type }) {
  const cols = by ? by === "cols" : y - b >= x - a, at = (i, j) => (cols ? [a + j, b + i] : [a + i, b + j]);
  const n = cols ? y - b + 1 : x - a + 1, m = cols ? x - a + 1 : y - b + 1; // n points of m series
  const value = (i, j) => sh.result(...at(i, j)), words = (i, j) => written(value(i, j), formatOf(...at(i, j)));
  const isText = (v) => typeof v === "string", blankCorner = n > 1 && m > 1 && value(0, 0) === null;
  const some = (k, f) => Array.from({ length: k }, (_, i) => i).some(f);
  // numbers that are plainly years, in order, are headings and not something to draw
  const years = (k, f) => k > 1 && !some(k, (i) => !Number.isInteger(f(i)) || f(i) < 1800 || f(i) > 2200 || (i && f(i) <= f(i - 1)));
  const heads = n > 1 && (blankCorner || some(m, (j) => (j || m === 1) && isText(value(0, j))) || years(m - 1, (j) => value(0, j + 1))) ? 1 : 0;
  const names = m > 1 && (blankCorner || some(n, (i) => i >= heads && isText(value(i, 0))) || (type !== "Scatter" && years(n - heads, (i) => value(i + heads, 0)))) ? 1 : 0;
  const lead = names || (type === "Scatter" && m > 1 ? 1 : 0), points = Array.from({ length: n - heads }, (_, i) => i + heads);
  const number = (v) => (typeof v === "number" && Number.isFinite(v) ? v : null);
  const series = Array.from({ length: m - lead }, (_, j) => ({ name: heads ? words(0, j + lead) : "", values: points.map((i) => number(value(i, j + lead))) }));
  const xs = lead && !names ? points.map((i) => number(value(i, 0))) : null;
  return { cats: points.map((i, k) => (names ? words(i, 0) : String(k + 1))), xs, series, format: points.length ? formatOf(...at(points[0], lead)) : undefined, heads, wrong: points.some((i) => value(i, lead) instanceof CellError) };
}

// ---- patterns, one for each series
const ART = [
  ["########", "########", "########", "########", "########", "########", "########", "########"],
  ["#...#...", "..#...#.", "#...#...", "..#...#.", "#...#...", "..#...#.", "#...#...", "..#...#."],
  ["...#...#", "..#...#.", ".#...#..", "#...#...", "...#...#", "..#...#.", ".#...#..", "#...#..."],
  ["........", "........", "........", "........", "........", "........", "........", "........"],
  ["########", "........", "........", "........", "########", "........", "........", "........"],
  ["#.#.#.#.", ".#.#.#.#", "#.#.#.#.", ".#.#.#.#", "#.#.#.#.", ".#.#.#.#", "#.#.#.#.", ".#.#.#.#"],
  ["#...#...", "#...#...", "#...#...", "#...#...", "#...#...", "#...#...", "#...#...", "#...#..."],
  ["########", "#...#...", "#...#...", "#...#...", "########", "#...#...", "#...#...", "#...#..."],
];
const tiles = ART.map((rows) => {
  const c = document.createElement("canvas"), g = c.getContext("2d");
  c.width = c.height = 8;
  g.fillStyle = "#fff";
  g.fillRect(0, 0, 8, 8);
  g.fillStyle = "#000";
  rows.forEach((r, y) => [...r].forEach((ch, x) => ch === "#" && g.fillRect(x, y, 1, 1)));
  return c;
});
const DASHES = [[], [6, 3], [2, 2], [8, 3, 2, 3]];

// Round numbers that take in everything from lo to hi.
export function scale(lo, hi, zero = true, count = 5) {
  if (!(lo <= hi)) [lo, hi] = [0, 1];
  if (zero || (hi - lo) * 6 > Math.max(Math.abs(lo), Math.abs(hi))) [lo, hi] = [Math.min(lo, 0), Math.max(hi, 0)];
  if (lo === hi) [lo, hi] = lo === 0 ? [0, 1] : [lo - Math.abs(lo) / 10, hi + Math.abs(hi) / 10];
  const rough = (hi - lo) / count, p = 10 ** Math.floor(Math.log10(rough)), step = [1, 2, 5, 10].find((k) => k * p >= rough * 0.999) * p;
  const first = Math.floor(lo / step + 1e-9), last = Math.ceil(hi / step - 1e-9);
  return { lo: first * step, hi: last * step, ticks: Array.from({ length: last - first + 1 }, (_, i) => +((first + i) * step).toPrecision(12)) };
}

// Draw a chart w by h with the 2D context g.
export function drawChart(g, w, h, chart, data) {
  const { type } = chart, { cats, series } = data, pie = type === "Pie", GAP = 10, font = (px, bold) => (g.font = `${bold ? "bold " : ""}${px}px ${cssFamily("Geneva")}`);
  const say = (s, x, y, align = "center", base = "middle") => {
    g.fillStyle = "#000";
    g.textAlign = align;
    g.textBaseline = base;
    g.fillText(s, x, y);
  };
  const line = (...ps) => {
    g.beginPath();
    ps.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
    g.stroke();
  };
  const fit = (s, room) => {
    if (g.measureText(s).width <= room) return s;
    while (s && g.measureText(s + "…").width > room) s = s.slice(0, -1);
    return s && s + "…";
  };
  const px = (v) => Math.round(v) + 0.5;
  const pattern = (i) => g.createPattern(tiles[i % tiles.length], "repeat");
  const box = (x1, y1, x2, y2, i) => {
    const [l, t, r, b] = [Math.min(x1, x2), Math.min(y1, y2), Math.max(x1, x2), Math.max(y1, y2)].map(px);
    g.fillStyle = pattern(i);
    g.fillRect(l, t, r - l, b - t);
    g.strokeRect(l, t, r - l, b - t);
  };
  const mark = (x, y, i) => {
    g.beginPath();
    const r = 3.5;
    if (i % 4 === 0) g.rect(x - 3, y - 3, 6, 6);
    else if (i % 4 === 1) g.arc(x, y, r, 0, 7);
    else (i % 4 === 2 ? [[0, -r - 1], [r + 1, 0], [0, r + 1], [-r - 1, 0]] : [[0, -r], [r, r], [-r, r]]).forEach(([a, b], k) => (k ? g.lineTo(x + a, y + b) : g.moveTo(x + a, y + b)));
    g.closePath();
    g.fillStyle = i % 8 < 4 && i % 2 === 0 ? "#000" : "#fff";
    g.fill();
    g.stroke();
  };
  g.save();
  g.fillStyle = "#fff";
  g.fillRect(0, 0, w, h);
  g.strokeStyle = "#000";
  g.lineWidth = 1;
  g.imageSmoothingEnabled = false;
  let top = GAP, right = w - GAP, left = GAP, bottom = h - GAP;
  const title = chart.title ?? (series.length === 1 || pie ? series[0]?.name || "" : "");
  if (title) {
    font(14, true);
    say(fit(title, w - 2 * GAP), w / 2, top, "center", "top");
    top += 26;
  }
  font(10);
  const all = series.flatMap((s) => s.values).filter((v) => v !== null);
  if (!all.length) {
    say("There are no numbers in these cells.", w / 2, h / 2);
    return g.restore();
  }
  // the legend
  const names = pie ? cats : series.map((s, i) => s.name || `Series ${i + 1}`);
  if (chart.legend ?? (pie || series.length > 1)) {
    const most = Math.max(1, Math.floor((bottom - top - 12) / 16)), shown = names.slice(0, most), wide = Math.min(w * 0.35, Math.max(...shown.map((s) => g.measureText(s).width)) + 38), x = px(right - wide), y = px(Math.max(top, (top + bottom) / 2 - shown.length * 8 - 6));
    g.strokeRect(x, y, wide, shown.length * 16 + 8);
    shown.forEach((s, i) => {
      const m = y + 12 + i * 16;
      if (type === "Line" || type === "Scatter") {
        g.setLineDash(DASHES[i % 4]);
        if (type === "Line") line([x + 5, px(m - 1)], [x + 25, px(m - 1)]);
        g.setLineDash([]);
        mark(x + 15, m, i);
      } else box(x + 7, m - 5, x + 23, m + 5, i);
      say(fit(s, wide - 34), x + 30, m, "left");
    });
    right -= wide + GAP;
  }
  if (pie) {
    // the first series only; a slice cannot be less than nothing
    const vs = series[0].values.map((v) => Math.max(0, v || 0)), total = vs.reduce((a, b) => a + b, 0), cx = (left + right) / 2, cy = (top + bottom) / 2, r = Math.max(5, Math.min(right - left, bottom - top) / 2 - 16);
    if (!total) say("There is nothing to share out.", cx, cy);
    let a = -Math.PI / 2;
    vs.forEach((v, i) => {
      if (!v) return;
      const to = a + (v / total) * 2 * Math.PI, mid = (a + to) / 2;
      g.beginPath();
      if (v < total) g.moveTo(cx, cy);
      g.arc(cx, cy, r, a, to);
      g.closePath();
      g.fillStyle = pattern(i);
      g.fill();
      g.stroke();
      if (v / total >= 0.03) say(Math.round((v / total) * 100) + "%", cx + Math.cos(mid) * (r + 13), cy + Math.sin(mid) * (r + 9));
      a = to;
    });
    return g.restore();
  }
  // the axes
  const n = cats.length, across = type === "Bar", solid = across || type === "Column", scatter = type === "Scatter", stacked = type === "Area" || (solid && chart.stacked);
  const sums = [];
  if (stacked) for (let i = 0; i < n; i++) for (const sign of [1, -1]) sums.push(series.reduce((t, s) => t + (type === "Area" ? (sign > 0 ? s.values[i] || 0 : 0) : Math.max(0, sign * (s.values[i] || 0)) * sign), 0));
  if (type === "Area") for (let i = 0; i < n; i++) series.reduce((t, s) => (sums.push(t + (s.values[i] || 0)), t + (s.values[i] || 0)), 0);
  const seen = stacked ? sums : all, V = scale(Math.min(...seen), Math.max(...seen), solid || stacked), label = (v) => written(v, /[$%]/.test(data.format) ? data.format : undefined);
  const xs = scatter && (data.xs || cats.map((_, i) => i + 1)), known = scatter && xs.filter((v) => v !== null), X = scatter && scale(Math.min(...known), Math.max(...known), false);
  const tickW = Math.max(...V.ticks.map((v) => g.measureText(label(v)).width)), catW = scatter ? Math.max(...X.ticks.map((v) => g.measureText(written(v)).width)) : Math.max(...cats.map((s) => g.measureText(s).width));
  if (chart.x) {
    say(fit(chart.x, right - left), (left + right) / 2, bottom, "center", "bottom");
    bottom -= 16;
  }
  if (chart.y) {
    g.save();
    g.translate(left + 6, (top + bottom) / 2);
    g.rotate(-Math.PI / 2);
    say(fit(chart.y, bottom - top), 0, 0);
    g.restore();
    left += 16;
  }
  bottom -= 16;
  left += Math.min((right - left) / 3, across ? catW : tickW) + 7;
  right -= across || scatter ? (across ? tickW : catW) / 2 : 0;
  top += 5;
  if (right - left < 20 || bottom - top < 20) return g.restore();
  const along = across ? right - left : bottom - top, pos = (v) => (across ? left + ((v - V.lo) / (V.hi - V.lo)) * along : bottom - ((v - V.lo) / (V.hi - V.lo)) * along);
  const slot = (across ? bottom - top : right - left) / n, edge = type === "Area" && n > 1, mid = (i) => (edge ? left + (i * (right - left)) / (n - 1) : across ? bottom - (i + 0.5) * slot : left + (i + 0.5) * slot);
  const xpos = (v) => left + ((v - X.lo) / (X.hi - X.lo)) * (right - left);
  if (chart.grid) {
    g.setLineDash([1, 2]);
    for (const v of V.ticks) across ? line([px(pos(v)), top], [px(pos(v)), bottom]) : line([left, px(pos(v))], [right, px(pos(v))]);
    g.setLineDash([]);
  }
  const dots = (s) => s.values.map((v, i) => (v === null || (scatter && xs[i] === null) ? null : [scatter ? xpos(xs[i]) : mid(i), pos(v)]));
  if (solid) {
    const thick = Math.max(1, (slot * 0.7) / (stacked ? 1 : series.length)), all0 = (slot * 0.7) / 2;
    for (let i = 0; i < n; i++) {
      let up = 0, down = 0;
      series.forEach((s, j) => {
        const v = s.values[i];
        if (!v) return;
        const from = stacked ? (v > 0 ? up : down) : 0, to = from + v, a = across ? mid(i) + all0 - (stacked ? 0 : j * thick) : mid(i) - all0 + (stacked ? 0 : j * thick), b = across ? a - thick : a + thick;
        if (v > 0) up = to;
        else down = to;
        across ? box(pos(from), a, pos(to), b, j) : box(a, pos(from), b, pos(to), j);
      });
    }
  } else if (type === "Area") {
    let under = cats.map(() => 0);
    series.forEach((s, j) => {
      const over = under.map((t, i) => t + (s.values[i] || 0)), at = (list) => (n > 1 ? list.map((v, i) => [mid(i), pos(v)]) : [[left, pos(list[0])], [right, pos(list[0])]]);
      g.beginPath();
      [...at(over), ...at(under).reverse()].forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
      g.closePath();
      g.fillStyle = pattern(j);
      g.fill();
      g.stroke();
      under = over;
    });
  } else series.forEach((s, j) => {
    const ps = dots(s);
    if (!scatter) {
      g.setLineDash(DASHES[j % 4]);
      for (let i = 1; i < ps.length; i++) if (ps[i - 1] && ps[i]) line(ps[i - 1], ps[i]); // a blank cell leaves a gap
      g.setLineDash([]);
    }
    for (const p of ps) if (p) mark(...p, j);
  });
  // the axes go on top, through nothing if it is in sight
  const zero = pos(Math.min(V.hi, Math.max(V.lo, 0)));
  if (across) {
    line([left, px(bottom)], [right, px(bottom)]);
    line([px(zero), top], [px(zero), bottom]);
  } else {
    line([px(left), top], [px(left), bottom]);
    line([left, px(zero)], [right, px(zero)]);
  }
  for (const v of V.ticks) {
    if (across) {
      line([px(pos(v)), bottom], [px(pos(v)), bottom + 4]);
      say(label(v), pos(v), bottom + 6, "center", "top");
    } else {
      line([left - 4, px(pos(v))], [left, px(pos(v))]);
      say(label(v), left - 6, pos(v), "right");
    }
  }
  if (scatter) for (const v of X.ticks) {
    line([px(xpos(v)), bottom], [px(xpos(v)), bottom + 4]);
    say(written(v), xpos(v), bottom + 6, "center", "top");
  } else {
    const room = across ? 13 : n > 12 ? catW + 6 : Math.min(catW + 6, Math.max(40, slot)), every = Math.max(1, Math.ceil(room / slot - 0.001));
    for (let i = 0; i < n; i += every) across ? say(fit(cats[i], left - GAP - 4), left - 6, mid(i), "right") : say(fit(cats[i], every * slot - 2), mid(i), bottom + 6, "center", "top");
  }
  g.restore();
}
export function chartCanvas(chart, data, w = 480, h = 320, k = 1) {
  const c = document.createElement("canvas"), g = c.getContext("2d");
  c.width = w * k;
  c.height = h * k;
  g.scale(k, k);
  drawChart(g, w, h, chart, data);
  return c;
}
