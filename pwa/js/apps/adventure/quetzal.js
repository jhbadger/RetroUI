// Saved games in Quetzal, the form that Frotz and most other interpreters use: a save made
// here can be gone on with there, and the other way round.
const DYNAMIC = (m) => m.static;

export function packSave(m, pc) {
  const chunks = [], head = [...m.original.subarray(2, 4), ...m.original.subarray(0x12, 0x18), ...m.original.subarray(0x1c, 0x1e), pc >> 16, (pc >> 8) & 255, pc & 255];
  const mem = [];
  let same = 0;
  for (let i = 0; i < DYNAMIC(m); i++) { // only what has changed, with the lengths of what has not
    const d = m.mem[i] ^ m.original[i];
    if (!d) same++;
    else {
      for (; same; same -= Math.min(same, 256)) mem.push(0, Math.min(same, 256) - 1);
      mem.push(d);
    }
  }
  const st = [], word = (v) => st.push((v >> 8) & 255, v & 255);
  for (const f of m.frames) {
    st.push((f.ret >> 16) & 255, (f.ret >> 8) & 255, f.ret & 255, f.loc.length | (f.store < 0 && f !== m.frames[0] ? 16 : 0), Math.max(0, f.store), (1 << Math.min(f.argc, 7)) - 1);
    word(f.st.length);
    f.loc.forEach(word);
    f.st.forEach(word);
  }
  for (const [id, data] of [["IFhd", head], ["CMem", mem], ["Stks", st]]) {
    chunks.push(...id);
    chunks.push(...long(data.length));
    for (const b of data) chunks.push(b);
    if (data.length & 1) chunks.push(0);
  }
  return Uint8Array.from([..."FORM", ...long(chunks.length + 4), ..."IFZS"].concat(chunks), (v) => (typeof v === "string" ? v.charCodeAt(0) : v));
}
const long = (n) => [(n >>> 24) & 255, (n >> 16) & 255, (n >> 8) & 255, n & 255];

/** {mem, frames, pc}, or an error that says why not */
export function unpackSave(m, b) {
  const id = (a) => String.fromCharCode(...b.subarray(a, a + 4)), len = (a) => ((b[a] << 24) | (b[a + 1] << 16) | (b[a + 2] << 8) | b[a + 3]) >>> 0;
  if (id(0) !== "FORM" || id(8) !== "IFZS") throw new Error("This is not a saved game.");
  const parts = {}, size = DYNAMIC(m), bad = () => new Error("The saved game is damaged.");
  for (let a = 12; a + 8 <= b.length; a += 8 + len(a + 4) + (len(a + 4) & 1)) {
    if (a + 8 + len(a + 4) > b.length) throw bad();
    parts[id(a)] ??= b.subarray(a + 8, a + 8 + len(a + 4));
  }
  const { IFhd: h, CMem: c, UMem: u, Stks: s } = parts;
  if (!h || h.length < 13 || !s || !(c || u)) throw bad();
  const own = [...m.original.subarray(2, 4), ...m.original.subarray(0x12, 0x18), ...m.original.subarray(0x1c, 0x1e)];
  if (own.some((v, i) => v !== h[i])) throw new Error("This game was saved in another story, or another release of this one.");
  const mem = m.original.slice(0, size);
  if (u && u.length === size) mem.set(u);
  else if (c) {
    for (let i = 0, at = 0; i < c.length; i++) {
      if (c[i]) {
        if (at >= size) throw bad();
        mem[at++] ^= c[i];
      } else at += (c[++i] ?? 0) + 1;
    }
  } else throw bad();
  const frames = [], word = (a) => (s[a] << 8) | s[a + 1];
  for (let a = 0; a + 8 <= s.length;) {
    const n = s[a + 3] & 15, deep = word(a + 6), f = { ret: (s[a] << 16) | (s[a + 1] << 8) | s[a + 2], store: s[a + 3] & 16 ? -1 : s[a + 4], loc: [], st: [], argc: 31 - Math.clz32(s[a + 5] + 1) };
    a += 8;
    if (a + (n + deep) * 2 > s.length) throw bad();
    for (let i = 0; i < n; i++, a += 2) f.loc.push(word(a));
    for (let i = 0; i < deep; i++, a += 2) f.st.push(word(a));
    frames.push(f);
  }
  if (!frames.length) throw bad();
  frames[0].store = -1;
  return { mem, frames, pc: (h[10] << 16) | (h[11] << 8) | h[12] };
}
