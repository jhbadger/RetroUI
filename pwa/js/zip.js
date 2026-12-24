// zlib and ZIP: a small inflate that answers at once, and the browser's own
// compressor where waiting is fine.

const LEN = [3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258];
const LEXT = [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0];
const DIST = [1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577];
const DEXT = [0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13];

function tree(lengths) {
  const count = new Uint16Array(16), offs = new Uint16Array(16), symbol = new Uint16Array(lengths.length);
  for (const n of lengths) count[n]++;
  count[0] = 0;
  for (let i = 1; i < 16; i++) offs[i] = offs[i - 1] + count[i - 1];
  lengths.forEach((n, s) => n && (symbol[offs[n]++] = s));
  return { count, symbol };
}

export function inflateRaw(src) {
  let out = new Uint8Array(Math.max(1024, src.length * 4)), n = 0, at = 0, bit = 0, have = 0;
  const bits = (k) => {
    while (have < k) {
      if (at >= src.length) throw new Error("The data is cut short.");
      bit |= src[at++] << have;
      have += 8;
    }
    const v = bit & ((1 << k) - 1);
    bit >>>= k;
    have -= k;
    return v;
  };
  const decode = (t) => {
    let code = 0, first = 0, index = 0;
    for (let len = 1; len < 16; len++) {
      code |= bits(1);
      const c = t.count[len];
      if (code - c < first) return t.symbol[index + code - first];
      index += c;
      first = (first + c) << 1;
      code <<= 1;
    }
    throw new Error("The data is damaged.");
  };
  const room = (k) => {
    if (n + k <= out.length) return;
    const big = new Uint8Array(Math.max(out.length * 2, n + k));
    big.set(out);
    out = big;
  };
  let last = 0;
  while (!last) {
    last = bits(1);
    const type = bits(2);
    if (type === 0) {
      bit = have = 0;
      const len = src[at] | (src[at + 1] << 8);
      at += 4;
      room(len);
      out.set(src.subarray(at, at + len), n);
      n += len;
      at += len;
      continue;
    }
    if (type === 3) throw new Error("The data is damaged.");
    let lt, dt;
    if (type === 1) {
      lt = tree(Array.from({ length: 288 }, (_, i) => (i < 144 ? 8 : i < 256 ? 9 : i < 280 ? 7 : 8)));
      dt = tree(Array(30).fill(5));
    } else {
      const nl = bits(5) + 257, nd = bits(5) + 1, nc = bits(4) + 4, cl = Array(19).fill(0), all = [];
      [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15].slice(0, nc).forEach((o) => (cl[o] = bits(3)));
      const ct = tree(cl);
      while (all.length < nl + nd) {
        const s = decode(ct);
        if (s < 16) all.push(s);
        else {
          const v = s === 16 ? all.at(-1) : 0;
          for (let k = s === 16 ? 3 + bits(2) : s === 17 ? 3 + bits(3) : 11 + bits(7); k; k--) all.push(v);
        }
      }
      lt = tree(all.slice(0, nl));
      dt = tree(all.slice(nl, nl + nd));
    }
    for (;;) {
      const s = decode(lt);
      if (s === 256) break;
      if (s < 256) {
        room(1);
        out[n++] = s;
        continue;
      }
      const len = LEN[s - 257] + bits(LEXT[s - 257]), ds = decode(dt), back = DIST[ds] + bits(DEXT[ds]);
      room(len);
      for (let k = 0; k < len; k++, n++) out[n] = out[n - back];
    }
  }
  return out.subarray(0, n);
}
export const inflate = (z) => inflateRaw(z.subarray(2));

// zlib data that is wrapped but not squeezed, for when there is no time to wait.
export function wrapped(data) {
  const parts = [[0x78, 0x01]];
  for (let i = 0; i === 0 || i < data.length; i += 65535) {
    const c = data.subarray(i, i + 65535), k = c.length;
    parts.push([i + 65535 >= data.length ? 1 : 0, k & 255, k >> 8, ~k & 255, (~k >> 8) & 255], c);
  }
  let a = 1, b = 0;
  for (const v of data) {
    a = (a + v) % 65521;
    b = (b + a) % 65521;
  }
  parts.push([b >> 8, b & 255, a >> 8, a & 255]);
  return joined(parts);
}

export function joined(parts) {
  const list = parts.map((p) => (typeof p === "string" ? new TextEncoder().encode(p) : p));
  const out = new Uint8Array(list.reduce((n, p) => n + p.length, 0));
  let at = 0;
  for (const p of list) {
    out.set(p, at);
    at += p.length;
  }
  return out;
}

export async function deflate(data, format = "deflate") {
  if (!window.CompressionStream) return format === "deflate" ? wrapped(data) : wrapped(data).subarray(2, -4);
  return new Uint8Array(await new Response(new Blob([data]).stream().pipeThrough(new CompressionStream(format))).arrayBuffer());
}

export const toBase64 = (bytes) => {
  let s = "";
  for (let i = 0; i < bytes.length; i += 8192) s += String.fromCharCode(...bytes.subarray(i, i + 8192));
  return btoa(s);
};
export const fromBase64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));

// The files in a ZIP archive: a Map of name to a function giving its bytes.
export function unzip(data) {
  const v = new DataView(data.buffer, data.byteOffset, data.byteLength), files = new Map();
  let end = data.length - 22;
  while (end >= 0 && v.getUint32(end, true) !== 0x06054b50) end--;
  if (end < 0) throw new Error("It is not a ZIP archive.");
  let at = v.getUint32(end + 16, true);
  for (let i = v.getUint16(end + 10, true); i > 0; i--) {
    if (v.getUint32(at, true) !== 0x02014b50) break;
    const how = v.getUint16(at + 10, true), size = v.getUint32(at + 20, true), nl = v.getUint16(at + 28, true);
    const start = v.getUint32(at + 42, true), name = new TextDecoder().decode(data.subarray(at + 46, at + 46 + nl));
    files.set(name, () => {
      const from = start + 30 + v.getUint16(start + 26, true) + v.getUint16(start + 28, true), body = data.subarray(from, from + size);
      return how === 8 ? inflateRaw(body) : body;
    });
    at += 46 + nl + v.getUint16(at + 30, true) + v.getUint16(at + 32, true);
  }
  return files;
}
