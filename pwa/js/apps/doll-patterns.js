// Patterns somebody has drawn, for the Fitting Room's clothes: what one is, and
// how it goes on cloth.  They are drawn in doll-designer.js.
//
// A pattern is {id, name, w, h, inks, dots, how, size}.  inks are its colours
// and dots has a letter for each dot, row by row: CLEAR_DOT where the cloth shows
// through, or the letter of an ink.  how is one of WAYS; size is how wide it is
// on her, in the units she is measured in (she is about 188 of them tall).
export const LARGEST = 96, WAYS = { rows: "In rows", brick: "Like bricks", mirror: "Mirrored", once: "Just once" }, SIZE = [3, 40];
const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", CLEAR_DOT = ".";
export const MOST_INKS = 48;
const { floor, min, max, round, hypot, sin, cos, atan2, abs } = Math;
const mod = (a, n) => ((a % n) + n) % n, hue = (c) => /^#[0-9a-f]{6}$/i.test(c || "");

// All there are, by id, for every window of the Fitting Room.
export const designs = new Map();
export const newId = () => {
  let id;
  do id = "my:" + Math.random().toString(36).slice(2, 9);
  while (designs.has(id));
  return id;
};

// What is in the settings may be damaged.
export function soundDesign(d) {
  const whole = (n) => Number.isInteger(n) && n > 0 && n <= LARGEST;
  if (!d || typeof d.id !== "string" || !d.id.startsWith("my:") || !whole(d.w) || !whole(d.h) || typeof d.dots !== "string" || d.dots.length !== d.w * d.h) return null;
  if (!Array.isArray(d.inks) || d.inks.length > MOST_INKS || !d.inks.every(hue)) return null;
  for (const c of d.dots) if (c !== CLEAR_DOT && !(LETTERS.indexOf(c) >= 0 && LETTERS.indexOf(c) < d.inks.length)) return null;
  return { id: d.id, name: String(d.name || "Pattern").slice(0, 60), w: d.w, h: d.h, inks: [...d.inks], dots: d.dots, how: Object.hasOwn(WAYS, d.how) ? d.how : "rows", size: min(SIZE[1], max(SIZE[0], +d.size || 12)) };
}

// Dots as numbers: 0xrrggbb, or -1 for clear.
export const unpack = (d) => {
  const inks = d.inks.map((c) => parseInt(c.slice(1), 16));
  return Int32Array.from(d.dots, (c) => (c === CLEAR_DOT ? -1 : inks[LETTERS.indexOf(c)]));
};
export function pack(px) {
  const count = new Map();
  for (const c of px) if (c >= 0) count.set(c, (count.get(c) || 0) + 1);
  const near = count.size > MOST_INKS ? fewer(count, MOST_INKS) : new Map([...count.keys()].map((c) => [c, c]));
  const inks = [...new Set(near.values())], letter = new Map(inks.map((c, i) => [c, LETTERS[i]]));
  let dots = "";
  for (const c of px) dots += c < 0 ? CLEAR_DOT : letter.get(near.get(c));
  return { inks: inks.map((c) => "#" + c.toString(16).padStart(6, "0")), dots };
}
// The nearest of n colours to each: the box of colours with the widest spread is
// cut in two at its middle, until there are enough boxes.
function fewer(count, n) {
  const part = (c, i) => (c >> (16 - 8 * i)) & 255, all = [...count.keys()], boxes = [all];
  const spread = (box) => {
    let best = [0, 0];
    for (let i = 0; i < 3; i++) {
      let lo = 255, hi = 0;
      for (const c of box) {
        lo = min(lo, part(c, i));
        hi = max(hi, part(c, i));
      }
      if (hi - lo > best[0]) best = [hi - lo, i];
    }
    return best;
  };
  while (boxes.length < n) {
    const wide = boxes.map(spread), at = wide.reduce((b, s, i) => (s[0] > wide[b][0] ? i : b), 0), box = boxes[at], [, by] = wide[at];
    if (!wide[at][0]) break;
    box.sort((a, b) => part(a, by) - part(b, by));
    const half = box.reduce((s, c) => s + count.get(c), 0) / 2;
    let sum = 0, cut = 0;
    while (cut < box.length - 1 && (cut === 0 || sum < half)) sum += count.get(box[cut++]);
    boxes.splice(at, 1, box.slice(0, cut), box.slice(cut));
  }
  const out = new Map();
  for (const box of boxes) {
    const sum = [0, 0, 0];
    let all = 0;
    for (const c of box) {
      const k = count.get(c);
      all += k;
      for (let i = 0; i < 3; i++) sum[i] += part(c, i) * k;
    }
    const mean = sum.reduce((v, s) => (v << 8) | round(s / all), 0);
    for (const c of box) out.set(c, mean);
  }
  return out;
}

// A pattern of one colour can be printed in another; the rest are as drawn.
export const oneInk = (d) => d.inks.length === 1;
// The colours of a print that you'd notice, for what people ask for.
export function mainInks(d, ink) {
  if (oneInk(d)) return [ink || d.inks[0]];
  return d.inks.filter((_, i) => d.dots.split(LETTERS[i]).length - 1 >= d.dots.length * 0.08);
}

// The pattern as cloth, as the PATTERNS in doll-wardrobe.js are: a function of
// where it is that gives a colour.  ground is the cloth's own colour, ink ("#rrggbb") is
// for a pattern of one colour, and spot is where on a piece it goes when it goes
// there just once: {x, y, back, side}, or null if there is no good place for it.
export function cloth(d, ground, ink = null, spot = null) {
  let { w, h } = d;
  const size = d.how === "once" && spot ? min(d.size, spot.most) : d.size, tall = (size * h) / w;
  let px = Array.from(unpack(ink === null || !oneInk(d) ? d : { ...d, inks: [ink] }), (c) => (c < 0 ? ground : c));
  while (w / size > 9 && w % 2 === 0 && h % 2 === 0) { // finer than the cloth: a dot for every four
    const less = [];
    for (let y = 0; y < h; y += 2) for (let x = 0; x < w; x += 2) {
      const four = [px[y * w + x], px[y * w + x + 1], px[(y + 1) * w + x], px[(y + 1) * w + x + 1]];
      less.push([16, 8, 0].reduce((v, s) => v | (round(four.reduce((t, c) => t + ((c >> s) & 255), 0) / 4) << s), 0));
    }
    [px, w, h] = [less, w / 2, h / 2];
  }
  const at = (u, v) => px[min(h - 1, floor(v * h)) * w + min(w - 1, floor(u * w))];
  if (d.how === "once" && spot) return (x, y, z, s, t, side) => {
    if (side !== spot.side || z > 0 === !!spot.back) return ground;
    const u = ((x - spot.x) * (spot.back ? -1 : 1)) / size + 0.5, v = (y - spot.y) / tall + 0.5;
    return u >= 0 && u < 1 && v >= 0 && v < 1 ? at(u, v) : ground;
  };
  const how = d.how, f = (x, y, z, s) => {
    const j = floor(y / tall), a = s / size + 0.5 + (how === "brick" && mod(j, 2) ? 0.5 : 0), i = floor(a), u = a - i;
    return at(how === "mirror" && mod(i, 2) ? 1 - u - 1e-9 : u, y / tall - j);
  };
  f.size = how === "mirror" ? size * 2 : size;
  return f;
}

// A little picture of it on some cloth, `wide` units across.
export function sample(d, w, h, { ground = 0xffffff, ink = null, wide = 30, onto = document.createElement("canvas") } = {}) {
  Object.assign(onto, { width: w, height: h });
  const g = onto.getContext("2d"), im = g.createImageData(w, h), px = new Uint32Array(im.data.buffer), k = wide / w;
  const f = cloth(d, ground, ink, { x: 0, y: (h / 2) * k, most: 99 });
  for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i++) {
    const u = (x + 0.5 - w / 2) * k, c = f(u, (y + 0.5) * k, 1, u);
    px[i] = 0xff000000 | ((c & 255) << 16) | (c & 0xff00) | (c >> 16);
  }
  g.putImageData(im, 0, 0);
  return onto;
}

// --------------------------------------------------------------------------
// Pictures made into patterns
// --------------------------------------------------------------------------
// px: a picture's {width, height, data}.  Which of its dots are background?
// leave is "none", "edge" (only what can be reached from the edge) or "all".
export function background({ width: w, height: h, data }, leave) {
  const out = new Uint8Array(w * h), count = new Map(), key = (i) => (data[i * 4] << 16) | (data[i * 4 + 1] << 8) | data[i * 4 + 2], clear = (i) => data[i * 4 + 3] < 128;
  for (let i = 0; i < out.length; i++) if (clear(i)) out[i] = 1;
  if (leave === "none") return out;
  const edge = [];
  for (let x = 0; x < w; x++) edge.push(x, (h - 1) * w + x);
  for (let y = 0; y < h; y++) edge.push(y * w, y * w + w - 1);
  for (const i of edge) if (!clear(i)) count.set(key(i), (count.get(key(i)) || 0) + 1);
  if (!count.size) return out;
  const ground = [...count].reduce((a, b) => (b[1] > a[1] ? b : a))[0], like = (i) => {
    const c = key(i);
    return clear(i) || max(abs((c >> 16) - (ground >> 16)), abs(((c >> 8) & 255) - ((ground >> 8) & 255)), abs((c & 255) - (ground & 255))) < 24;
  };
  if (leave === "all") {
    for (let i = 0; i < out.length; i++) if (like(i)) out[i] = 1;
    return out;
  }
  const seen = new Uint8Array(w * h), todo = edge.filter(like);
  for (const i of todo) seen[i] = 1;
  while (todo.length) {
    const i = todo.pop(), x = i % w;
    out[i] = 1;
    for (const j of [x > 0 ? i - 1 : -1, x < w - 1 ? i + 1 : -1, i - w, i + w]) if (j >= 0 && j < out.length && !seen[j] && like(j)) {
      seen[j] = 1;
      todo.push(j);
    }
  }
  return out;
}
// What is drawn in it, all together: [x, y, width, height].
export function drawnPart(w, h, bare) {
  let [x0, y0, x1, y1] = [w, h, -1, -1];
  for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i++) if (!bare[i]) [x0, y0, x1, y1] = [min(x0, x), min(y0, y), max(x1, x), max(y1, y)];
  return x1 < 0 ? [0, 0, w, h] : [x0, y0, x1 - x0 + 1, y1 - y0 + 1];
}
// Part of it, in dots: its longer side has `most` of them, or as many as there are.
export function toDots({ width, data }, bare, [x, y, w, h], most) {
  const k = min(1, most / max(w, h)), W = max(1, round(w * k)), H = max(1, round(h * k)), px = new Int32Array(W * H), flat = fewColours(data, bare);
  for (let j = 0; j < H; j++) {
    const y0 = y + floor((j * h) / H), y1 = max(y0 + 1, y + floor(((j + 1) * h) / H));
    for (let i = 0; i < W; i++) {
      const x0 = x + floor((i * w) / W), x1 = max(x0 + 1, x + floor(((i + 1) * w) / W)), sum = [0, 0, 0];
      let n = 0;
      for (let b = y0; b < y1; b++) for (let a = x0; a < x1; a++) if (!bare[b * width + a]) {
        n++;
        for (let c = 0; c < 3; c++) sum[c] += data[(b * width + a) * 4 + c];
      }
      if (n < (x1 - x0) * (y1 - y0) * 0.3) px[j * W + i] = -1; // (not a half, so that thin lines aren't lost)
      else {
        const mean = sum.map((s) => s / n), far = (c) => (mean[0] - (c >> 16)) ** 2 + (mean[1] - ((c >> 8) & 255)) ** 2 + (mean[2] - (c & 255)) ** 2;
        px[j * W + i] = flat ? flat.reduce((a, c) => (far(c) < far(a) ? c : a)) : mean.reduce((v, s) => (v << 8) | round(s), 0);
      }
    }
  }
  return { w: W, h: H, px };
}
// The colours of something drawn in a few of them; null for a photograph or a painting.
function fewColours(data, bare) {
  const count = new Map();
  let all = 0;
  for (let i = 0; i < bare.length; i++) if (!bare[i]) {
    const c = (data[i * 4] << 16) | (data[i * 4 + 1] << 8) | data[i * 4 + 2];
    count.set(c, (count.get(c) || 0) + 1);
    all++;
  }
  const main = [...count].filter(([, n]) => n > all * 0.004);
  return main.length && main.length <= 24 && main.reduce((s, [, n]) => s + n, 0) > all * 0.9 ? main.map(([c]) => c) : null;
}

// --------------------------------------------------------------------------
// Something to begin with
// --------------------------------------------------------------------------
const dotted = (n, f) => ({ w: n, h: n, px: Int32Array.from({ length: n * n }, (_, i) => f((i % n) + 0.5 - n / 2, floor(i / n) + 0.5 - n / 2, i % n, floor(i / n))) });
export const STARTERS = {
  Hearts: { how: "brick", size: 9, ...dotted(16, (x, y) => {
    const u = x / 6, v = -y / 6 + 0.12;
    return (u * u + v * v - 0.7) ** 3 - 1.3 * u * u * v * v * v < 0 ? 0xe0304a : -1;
  }) },
  Daisies: { how: "brick", size: 12, ...dotted(24, (x, y) => (hypot(x, y) < 2.6 ? 0xf0b020 : hypot(x, y) < 6.4 + 3 * cos(6 * atan2(y, x)) ? 0xffffff : -1)) },
  Strawberries: { how: "brick", size: 10, ...dotted(24, (x, y, i, j) => {
    if (y < -4 && y > -8 && abs(x) < 6.5 && (abs(x) < 2 || mod(i, 4) < 2 + (y < -6 ? 0 : 1))) return 0x3a9a4a;
    if (y <= -5 || y > 10 || abs(x) > 8 * sin(min(1, (11 - y) / 13) * 1.57)) return -1;
    return mod(j, 4) === 1 && mod(i + (mod(j, 8) === 1 ? 2 : 0), 4) === 2 ? 0xf8e080 : 0xe02a40;
  }) },
  Zigzag: { how: "rows", size: 6, ...dotted(16, (x, y, i, j) => (mod(j - abs(i - 8), 8) < 3 ? 0x3a78d0 : -1)) },
  Checks: { how: "rows", size: 6, ...dotted(8, (x, y, i, j) => (i < 4 === j < 4 ? 0x24222c : -1)) },
};
