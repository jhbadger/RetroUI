// The few Python built-ins the ported themes and engines lean on.

export function* range(a, b, step = 1) {
  if (b === undefined) [a, b] = [0, a];
  if (step > 0) for (let i = a; i < b; i += step) yield i;
  else for (let i = a; i > b; i += step) yield i;
}

export function* enumerate(it, start = 0) {
  let i = start;
  for (const v of it) yield [i++, v];
}

export function zip(...its) {
  const arrs = its.map((i) => [...i]);
  const n = Math.min(...arrs.map((a) => a.length));
  return Array.from({ length: n }, (_, i) => arrs.map((a) => a[i]));
}

// Python rounds halves to the even neighbour.
export function round(x) {
  const f = Math.floor(x), d = x - f;
  if (d < 0.5) return f;
  if (d > 0.5) return f + 1;
  return f % 2 === 0 ? f : f + 1;
}

export const mod = (a, b) => ((a % b) + b) % b;

export const reversed = (s) => (typeof s === "string" ? [...s].reverse().join("") : [...s].reverse());

export function has(box, x) {
  if (typeof box === "string" || Array.isArray(box)) return box.includes(x);
  return box instanceof Map || box instanceof Set ? box.has(x) : x in box;
}

// "%d %s %02x %.2f %5s" formatting.
export function fmt(s, args) {
  let i = 0;
  return s.replace(/%(-?)(0?)(\d*)(?:\.(\d+))?([dsxXfgr%])/g, (m, left, zero, width, prec, t) => {
    if (t === "%") return "%";
    const v = args[i++];
    let out;
    if (t === "d") out = String(Math.trunc(v));
    else if (t === "x") out = Math.trunc(v).toString(16);
    else if (t === "X") out = Math.trunc(v).toString(16).toUpperCase();
    else if (t === "f") out = Number(v).toFixed(prec === undefined ? 6 : +prec);
    else if (t === "g") out = String(+Number(v).toPrecision(prec === undefined ? 6 : +prec || 1));
    else out = String(v);
    width = +width || 0;
    return left ? out.padEnd(width) : out.padStart(width, zero ? "0" : " ");
  });
}
