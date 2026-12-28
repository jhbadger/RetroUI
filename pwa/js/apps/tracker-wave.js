// Tracker's window for one sound: its wave, how loud it is, and the part that goes round.
import * as d from "../draw.js";
import { isMono } from "../appearance.js";
import { getTheme } from "../theme.js";
import { Button, Check, Field, Label, Slider, Stage, Var, clamp, h, soon } from "../ui.js";
import { popup } from "../menus.js";
import { alert } from "../dialogs.js";
import { MOST_BYTES } from "./tracker-engine.js";

// boxes from one place up to, but not including, another
export const fill = (c, x, y, x1, y1, color) => x1 > x && c.create_rectangle(x, y, x1, y1, { fill: color });
const even = (n) => n & ~1;
// Each takes a sample and the part chosen, [from, to), and gives what is different afterwards.
export const CHANGES = {
  crop: (s, a, b) => refit(s, s.data.slice(a, b), -a),
  cut: (s, a, b) => refit(s, Int8Array.from([...s.data.subarray(0, a), ...s.data.subarray(b)]), s.loop >= b ? a - b : 0),
  reverse: (s, a, b) => part(s, a, b, (x) => x.reverse()),
  fadeIn: (s, a, b) => part(s, a, b, (x) => x.map((v, i) => (v * i) / x.length)),
  fadeOut: (s, a, b) => part(s, a, b, (x) => x.map((v, i) => v * (1 - i / x.length))),
  loudest: (s, a, b) => part(s, a, b, (x) => {
    const top = x.reduce((m, v) => Math.max(m, Math.abs(v)), 1);
    return x.map((v) => Math.round((v * 126) / top));
  }),
  higher: (s) => ({ data: s.data.filter((_, i) => i % 2 === 0).slice(0, even(s.data.length >> 1)), loop: even(s.loop >> 1), loopLen: even(s.loopLen >> 1) }),
  lower: (s) => {
    const n = Math.min(MOST_BYTES, s.data.length * 2), data = Int8Array.from({ length: n }, (_, i) => (i % 2 ? (s.data[i >> 1] + (s.data[(i >> 1) + 1] ?? 0)) / 2 : s.data[i >> 1]));
    return { data, loop: s.loop * 2, loopLen: Math.min(s.loopLen * 2, n - s.loop * 2) };
  },
};
function part(s, a, b, fn) {
  const data = s.data.slice();
  data.set(fn(data.slice(a, b)), a);
  return { data };
}
function refit(s, data, shift) { // the loop goes along with the sound, as far as there is still room for it
  const n = even(data.length), loop = clamp(s.loop + shift, 0, n), loopLen = s.loopLen ? even(Math.min(s.loopLen, n - loop)) : 0;
  return { data: data.slice(0, n), loop: loopLen > 2 ? loop : 0, loopLen: loopLen > 2 ? loopLen : 0 };
}

/** get() is the sample now, change(what) alters it, play() sounds it, menu() lists other sounds */
export function soundWindow(app, owner, { get, change, number, play, menu }) {
  let sel = null, shown = null;
  const name = Field("", { size: 18, maxLength: 22 }), round = new Var(false), facts = h("div.status");
  const span = () => (sel && sel[1] - sel[0] > 1 ? sel : [0, get().data.length]);
  const wave = Stage((c, w, ht) => {
    const { data, loop, loopLen } = get(), col = getTheme().colors, mono = isMono(getTheme()), mid = ht / 2, x = (i) => (i / data.length) * w;
    fill(c, 0, 0, w, ht, mono ? "#ffffff" : "#0c1218");
    if (!data.length) return d.text(c, w / 2, mid, "Empty: choose a sound", getTheme().font("ui"), mono ? "#000000" : "#9ab0c0", "center");
    if (loopLen) fill(c, x(loop), 0, x(loop + loopLen), ht, mono ? "#d8d8d8" : "#1c3348");
    if (sel) fill(c, x(sel[0]), 0, Math.max(x(sel[0]) + 1, x(sel[1])), ht, mono ? "#a0a0a0" : col.select === "#000000" ? "#5a5a78" : "#6a4a86");
    const g = c.ctx;
    g.fillStyle = mono ? "#000000" : "#7ee0a0";
    for (let i = 0; i < w; i++) {
      const a = Math.floor((i / w) * data.length), b = Math.max(a + 1, Math.floor(((i + 1) / w) * data.length));
      let lo = 127, hi = -128;
      for (let k = a; k < b; k++) {
        if (data[k] < lo) lo = data[k];
        if (data[k] > hi) hi = data[k];
      }
      g.fillRect(i, mid - (hi / 128) * mid, 1, Math.max(1, ((hi - lo) / 128) * mid));
    }
    if (loopLen) for (const at of [loop, loop + loopLen]) fill(c, Math.min(w - 1, Math.floor(x(at))), 0, Math.min(w, Math.floor(x(at)) + 1), ht, mono ? "#000000" : "#ffb040");
    return null;
  }, { down: (x) => choose(x, x), move: (x) => choose(start, x), up: () => sel && sel[0] === sel[1] && ((sel = null), refresh()) });
  let start = 0;
  const place = (x) => even(clamp(Math.round((x / wave.clientWidth) * get().data.length), 0, get().data.length));
  function choose(a, x) {
    start = a;
    sel = [place(a), place(x)].sort((p, q) => p - q);
    refresh();
  }
  const volume = Slider({ min: 0, max: 64, onchange: (v) => change({ volume: v }, "volume") }), fine = Slider({ min: -8, max: 7, page: 1, onchange: (v) => change({ fine: v }, "fine") });
  const act = (label, key, whole = false) => ({ label, disabled: !get().data.length || (key === "cut" && !sel), command() {
    const got = CHANGES[key](get(), ...(whole ? [0, get().data.length] : span()));
    if (["crop", "cut", "higher", "lower"].includes(key)) sel = null;
    change(got);
  } });
  const under = (b) => {
    const r = b.getBoundingClientRect();
    return [r.left, r.bottom];
  };
  const source = Button("Sound ▾", () => popup(menu(), ...under(source)));
  const alter = Button("Change ▾", () => popup([act("Keep Only What Is Chosen", "crop"), act("Cut Out What Is Chosen", "cut"), "-", act("As Loud As It Can Be", "loudest"), act("Fade In", "fadeIn"), act("Fade Out", "fadeOut"), act("Backwards", "reverse"), "-",
    act("An Octave Higher", "higher", true), act("An Octave Lower", "lower", true)], ...under(alter)));
  const loop = Check("Goes round", round, (on) => {
    const s = get(), [a, b] = span();
    if (on && b - a < 4) {
      round.value = false;
      return alert("Choose a longer part of the wave first.");
    }
    return change(on ? { loop: even(a), loopLen: even(b - a) } : { loop: 0, loopLen: 0 }, "", s);
  });
  const again = Button("Loop the Chosen Part", () => sel && sel[1] - sel[0] >= 4 && change({ loop: sel[0], loopLen: sel[1] - sel[0] }));
  name.oninput = () => change({ name: name.value }, "name");
  function refresh() {
    const s = get();
    if (shown !== s.data) {
      if (shown && sel && sel[1] > s.data.length) sel = null;
      shown = s.data;
    }
    if (document.activeElement !== name) name.value = s.name;
    volume.value = s.volume;
    fine.value = s.fine;
    round.value = s.loopLen > 0;
    again.disabled = !(sel && sel[1] - sel[0] >= 4);
    facts.textContent = `${s.data.length} bytes    volume ${s.volume}    fine tuning ${s.fine}${s.loopLen ? `    goes round from ${s.loop} to ${s.loop + s.loopLen}` : ""}${sel ? `    chosen: ${sel[0]} to ${sel[1]}` : ""}`;
    win.title = `Sound ${String(number()).padStart(2, "0")}`;
    soon(wave);
  }
  const win = app.window({ title: "Sound", width: 460, height: 330, minWidth: 280, minHeight: 250, owner },
    h("div.row.wrap.toolbar", source, Label("Name:"), name, Button("Play", () => play(sel))),
    wave, h("div.row.wrap.toolbar", loop, again, alter),
    h("div.form.pad.tracker-sliders", Label("Volume:"), volume, Label("Fine tuning:"), fine), facts);
  win.refresh = () => !win.closed && refresh();
  win.forget = () => (sel = null); // another sound is shown
  refresh();
  return win;
}
