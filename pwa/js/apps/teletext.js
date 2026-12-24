// Teletext: 40 by 24 characters, eight colours.  After demo_teletext.py.
// A web page cannot open the plain connection teletext servers use, so there is
// a small service built in, and a bridge (serve.py, or any WebSocket relay) for
// the real ones.
import * as fs from "../fs.js";
import { ICONS } from "../icons.js";
import { apps, launch } from "../app.js";
import { themes, getTheme } from "../theme.js";
import { Stage, h, soon } from "../ui.js";
import { askString } from "../dialogs.js";

const W = 40, H = 24, PAL = ["#000000", "#ff0000", "#00ff00", "#ffff00", "#0000ff", "#ff00ff", "#00ffff", "#ffffff"];
const G0 = { 0x23: "£", 0x5b: "←", 0x5c: "½", 0x5d: "→", 0x5e: "↑", 0x5f: "#", 0x60: "─", 0x7b: "¼", 0x7c: "‖", 0x7d: "¾", 0x7e: "÷" };
const sextant = (c) => (c % 32) + (Math.floor(c / 64) % 2 ? 32 : 0);
const stretch = (s, bottom) => {
  const r = [s & 3, (s >> 2) & 3, (s >> 4) & 3];
  return bottom ? r[1] + r[2] * 4 + r[2] * 16 : r[0] + r[0] * 4 + r[1] * 16;
};

// The page memory, and what the bytes of the service do to it.
export class Page {
  constructor() {
    this.clear();
    this.esc = false;
    this.skip = 0;
  }
  clear() {
    this.scr = Array.from({ length: H }, () => Array(W).fill(32));
    this.x = this.y = 0;
  }
  put(code) {
    this.scr[this.y][this.x++] = code;
    this.wrap();
  }
  wrap() {
    if (this.x >= W) [this.x, this.y] = [0, (this.y + 1) % H];
    if (this.x < 0) [this.x, this.y] = [W - 1, (this.y + H - 1) % H];
  }
  recv(b) {
    if (this.skip) this.skip--;
    else if (b === 255) this.skip = 2; // telnet: a command and what it is about
    else if (this.esc) {
      this.esc = false;
      this.put(b % 32);
    } else if (b >= 128) this.put(b - 128);
    else if (b >= 32) this.put(b);
    else if (b === 27) this.esc = true;
    else if (b === 8 || b === 9) {
      this.x += b === 8 ? -1 : 1;
      this.wrap();
    } else if (b === 10) this.y = (this.y + 1) % H;
    else if (b === 11) this.y = (this.y + H - 1) % H;
    else if (b === 12) this.clear();
    else if (b === 13) this.x = 0;
    else if (b === 30) this.x = this.y = 0;
  }
  get number() {
    const m = /^P(\d{3})/.exec(String.fromCharCode(...this.scr[0].slice(2, 6)));
    return m ? +m[1] : -1;
  }
}
// One row, by the rules of Level 1: control codes take a cell each and last to
// the end of the row.  part 1 is the lower half of double-height characters.
function renderRow(scr, y, src, part, bgs, fgs, reveal, lit) {
  let fg = 7, bg = 0, held = 32, blinks = false, gfx = false, flash = false, conceal = false, dbl = false, hold = false, any = false, sep = false;
  for (let x = 0; x < W; x++) {
    const c = scr[src][x];
    if (c === 0x09) flash = false;
    else if (c === 0x0c) {
      if (dbl) held = 32;
      dbl = false;
    } else if (c === 0x18) conceal = true;
    else if (c === 0x19) sep = false;
    else if (c === 0x1a) sep = true;
    else if (c === 0x1c) bg = 0;
    else if (c === 0x1d) bg = fg;
    else if (c === 0x1e) hold = true;
    blinks ||= flash;
    const hide = (flash && !lit) || (conceal && !reveal), mosaic = (code) => fgs.push(["mosaic", x, y, dbl ? stretch(sextant(code), part === 1) : sextant(code), fg, sep]);
    bgs.push([x, y, bg]);
    if (part === 1 && !dbl);
    else if (c < 32) {
      if (hold && gfx && held !== 32 && !hide) mosaic(held);
    } else if (gfx && Math.floor(c / 32) % 2) {
      held = c;
      if (!hide) mosaic(c);
    } else if (!hide && !part) fgs.push(["text", x, y, c, fg, dbl && y < H - 1]);
    if ((c >= 1 && c <= 7) || (c >= 0x11 && c <= 0x17)) {
      const g = c > 16;
      [fg, conceal] = [c % 16, false];
      if (gfx !== g) held = 32;
      gfx = g;
    } else if (c === 0x08) flash = true;
    else if (c === 0x0d) {
      if (!dbl) held = 32;
      dbl = any = true;
    } else if (c === 0x1f) hold = false;
  }
  return [any, blinks];
}
export function layoutPage(scr, reveal = false, lit = true) {
  const bgs = [], fgs = [];
  let blinks = false;
  for (let r = 0; r < H; r++) {
    const [dbl, f] = renderRow(scr, r, r, 0, bgs, fgs, reveal, lit);
    blinks ||= f;
    if (dbl && r < H - 1) blinks = renderRow(scr, r + 1, r++, 1, bgs, fgs, reveal, lit)[1] || blinks;
  }
  return [bgs, fgs, blinks];
}

// ---- the service built in.  {r}{g}{y}{b}{m}{c}{w} are colours, {R}... the same
// for mosaics, {D} double height, {F} flash, {H} hidden, {N} new background.
const CODES = { r: 1, g: 2, y: 3, b: 4, m: 5, c: 6, w: 7, R: 17, G: 18, Y: 19, B: 20, M: 21, C: 22, W: 23, D: 13, F: 8, S: 9, H: 24, N: 29, K: 28, s: 26 };
const row = (s) => {
  const out = [];
  for (const m of s.matchAll(/\{(\w)\}|([^])/g)) {
    const back = Object.entries(G0).find(([, ch]) => ch === m[2]);
    const ch = m[1] ? CODES[m[1]] : back ? +back[0] : m[2].charCodeAt(0);
    out.push(ch > 126 ? 63 : ch);
  }
  return [...out, ...Array(W).fill(32)].slice(0, W);
};
// A picture of on and off dots, two across and three down to a cell.
function mosaic(rows, on) {
  const out = [];
  for (let y = 0; y < rows.length; y += 3) {
    let s = "";
    for (let x = 0; x < rows[0].length; x += 2) {
      let v = 0;
      for (let k = 0; k < 6; k++) if (on((rows[y + (k >> 1)] || "")[x + (k & 1)])) v |= 1 << k;
      s += String.fromCharCode(32 + (v & 31) + (v & 32 ? 64 : 0));
    }
    out.push(s);
  }
  return out;
}
const QUIZ = [["What was the BBC's teletext service", "called?", "CEEFAX"], ["How many characters are there on a", "page of teletext?", "960"], ["Which chip drew teletext on the", "BBC Micro's screen?", "The SAA5050"]];
const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], two = (n) => String(n).padStart(2, "0");
const header = (n, t) => row(`  P${n}{y}RETROFAX{w}${n} ${DAYS[t.getDay()]} ${two(t.getDate())} ${MONTHS[t.getMonth()]}{y}${two(t.getHours())}:${two(t.getMinutes())}/${two(t.getSeconds())}`);
const LISTED = () => apps.filter((a) => !a.hidden);
export function localPage(n) {
  const t = new Date(), list = LISTED(), title = (s, c = "b") => ["", `{${c}}{N}{y}{D}${s}`, "", ""], foot = "{r}Index 100 {g}Next + {y}Back - {c}Test 700";
  let rows;
  const wrap = (s, w = 37) => s.split(/\s+/).reduce((o, x) => ((o.at(-1) + " " + x).trim().length <= w ? o.push((o.pop() + " " + x).trim()) : o.push(x), o), [""]);
  if (n === 100) rows = [...title(" R E T R O F A X"), "{w}The teletext service inside your", "{w}desktop. It needs no aerial.", "", "{c}About RetroFax{y}...............{w}101", "{c}What is on the disk{y}..........{w}200", "{c}Programs{y}.....................{w}300", "{c}The themes{y}...................{w}400", "{c}Quiz, with hidden answers{y}....{w}600", "{c}Test page{y}....................{w}700", "", "{G}ppppppppppppppppppppppppppppppppppppp", "{w}Type three figures for a page,", "{w}or use the buttons below.", "", "{m}File > Connect to CEEFAX{w}tries a real", "{w}service, if there is a way through."];
  else if (n === 101) rows = [...title("About RetroFax"), ...wrap("Teletext was sent in the spare lines at the top of a television picture from 1974. Each page is 40 characters wide and 24 lines tall, in eight colours, with block pictures built from six dots to a character.").map((s) => "{w}" + s), "", ...wrap("Pages went round and round, so you typed a number and waited for yours to come by. These do not keep you waiting.").map((s) => "{c}" + s), "", ...wrap("A web page cannot call a teletext service itself. The small server that comes with this desktop, serve.py, can do it for you.").map((s) => "{g}" + s)];
  else if (n === 200) {
    const folders = fs.list("/").filter((e) => e.dir), room = Math.floor(14 / Math.max(1, folders.length));
    rows = [...title("On the disk", "g"), ...folders.flatMap((f) => {
      const inside = fs.list(f.path);
      return [`{y}${fs.base(f.path).slice(0, 24).padEnd(26)}{w}${inside.length} items`, ...inside.slice(0, room - 1).map((e) => `{c}  ${fs.base(e.path).replace(/[^ -~]/g, "?").slice(0, 34)}`)];
    })];
  } else if (n === 300) rows = [...title("Programs", "r"), ...Array.from({ length: Math.ceil(list.length / 2) }, (_, i) => [i, i + Math.ceil(list.length / 2)].map((j) => (list[j] ? `{y}${301 + j}{w}${list[j].name.slice(0, 14).padEnd(14)}` : "")).join(""))];
  else if (n > 300 && list[n - 301]) {
    const a = list[n - 301], art = ICONS[a.icon], pic = art && mosaic(art.rows, (c) => c && c !== "." && c !== " ");
    rows = [...title(a.name, "m"), ...(pic || []).map((s) => `           {C}${s}`), "", ...wrap(a.about || "").map((s) => "{w}" + s), "", `{g}Group:{w}${a.group}`, "", "{y}Press # to start it."];
  } else if (n === 400) rows = [...title("The themes"), ...Array.from({ length: Math.ceil(themes.length / 2) }, (_, i) => [i, i + Math.ceil(themes.length / 2)].map((j) => (themes[j] ? `{${themes[j].name === getTheme().name ? "g" : "c"}}${themes[j].title.slice(0, 18).padEnd(18)}` : "")).join("")), "", "{w}The one in use is in{g}green."];
  else if (n === 600) rows = [...title("Quiz", "m"), ...QUIZ.flatMap(([a, b, c], i) => [`{y}${i + 1}{w}${a}`, `   {w}${b}`.slice(1), `  {g}{H}${c}`, ""]), "{c}Press{w}Reveal{c}for the answers."];
  else if (n === 700) {
    const all = (g) => Array.from({ length: 3 }, (_, r) => `{${g}}` + String.fromCharCode(...Array.from({ length: 32 }, (_, i) => 32 + r * 32 + i)));
    rows = [...title("Engineering test", "r"), ...all("w"), ...all("Y"), ...all("C").map((s) => "{s}" + s), "", ["r", "g", "y", "b", "m", "c", "w"].map((c) => `{${c}}{N}   `).join(""), "", "{w}{F}Flashing{S}{y}steady{c}{N}{b}new ground{K}", "{g}{D}Double height", "", "{w}Hidden:{H}you found it"];
  } else rows = ["", "", "", "", "{y}{D}  Page not found", "", "", `{w}  There is no page ${n}.`, "", "{c}  Try the index, page{w}100."];
  const scr = [header(n, t), ...rows.map(row)];
  while (scr.length < H - 1) scr.push(row(""));
  return [...scr.slice(0, H - 1), row(foot)];
}
const nextLocal = (n, d) => {
  const all = [100, 101, 200, 300, ...LISTED().map((_, i) => 301 + i), 400, 600, 700], i = all.findIndex((p) => p >= n);
  return all[(all[i] === n || d < 0 ? i + d + all.length : i + all.length) % all.length] ?? 100;
};

export default async function teletext(app) {
  app.aboutText = "Teletext pages: mosaics, flashing, hidden text and double height.\n\nRetroFax is built in. CEEFAX, kept alive by the Matrix Network, can be reached when this page comes from its own small server, serve.py.";
  let page = new Page(), local = true, n = 100, typed = "", reveal = false, lit = true, blinks = false, socket = null, status = "", pressed = null, buttons = [];
  const same = new URL("teletext", location.href);
  same.protocol = same.protocol.replace("http", "ws");
  const say = (s) => {
    status = s;
    soon(stage);
  };
  function show(k) {
    n = k;
    typed = "";
    page.scr = localPage(k);
    soon(stage);
  }
  function builtIn() {
    hangUp();
    local = true;
    page = new Page();
    say("RETROFAX  built in");
    show(100);
  }
  function hangUp() {
    const s = socket;
    socket = null;
    s?.close();
  }
  function connect(url = String(same)) {
    hangUp();
    local = false;
    page = new Page();
    app.lastUrl = url;
    say("Connecting...");
    let s, up = false;
    try {
      s = socket = new WebSocket(url);
    } catch {
      return say("That is not an address like ws://host:port");
    }
    s.binaryType = "arraybuffer";
    s.onopen = () => {
      up = true;
      s.send(new Uint8Array([255, 253, 3])); // telnet: do not wait for a go-ahead
      say("CEEFAX  " + s.url.replace(/^wss?:\/\//, "").slice(0, 26));
    };
    s.onmessage = (e) => {
      for (const b of typeof e.data === "string" ? new TextEncoder().encode(e.data) : new Uint8Array(e.data)) page.recv(b);
      soon(stage);
    };
    s.onclose = () => {
      if (socket !== s) return;
      socket = null;
      if (up) say("Disconnected - R reconnect, B built in");
      else {
        page.scr = [row(""), ...["", "{y}{D}No way through", "", "", "{w}Teletext services do not speak to", "{w}web pages. Start the desktop with", "", "{c}    python3 serve.py", "", "{w}and it will pass the pages on, or", "{w}give the address of another relay in", "{w}File > Connect to{g}a Relay..."].map(row)];
        while (page.scr.length < H) page.scr.push(row(""));
        say("Not connected - R retry, B built in");
      }
    };
  }
  const send = (bytes) => socket?.readyState === 1 && socket.send(new Uint8Array(bytes)), digits = (k) => [...String(k)].map((c) => c.charCodeAt(0));
  function goto(k) {
    if (local) show(k);
    else send(digits(k > 899 ? 100 : k < 100 ? 899 : k));
  }
  const step = (d) => (local ? show(nextLocal(n, d)) : page.number >= 0 && goto(page.number + d)), hidden = () => {
    reveal = !reveal;
    soon(stage);
  };
  const online = () => local || !!socket;
  const ACTIONS = { "< Prev": () => step(-1), "Next >": () => step(1), Index: () => goto(100), Reveal: hidden, Reconnect: () => connect(app.lastUrl), "Built in": builtIn };
  const stage = Stage((c, w, ht) => {
    const g = c.ctx, ch = Math.max(8, Math.min(Math.floor(ht / (H + 2)), Math.floor(w / W / 0.55))), cw = Math.min(Math.floor(w / W), Math.round(ch * 0.66)), ox = Math.floor((w - W * cw) / 2), oy = Math.max(0, Math.floor((ht - (H + 2) * ch) / 2));
    const rect = (x0, y0, x1, y1, color) => {
      g.fillStyle = color;
      g.fillRect(x0, y0, x1 - x0, y1 - y0);
    };
    const text = (s, x, y, color, align = "center", tall = 1) => {
      g.save();
      g.translate(x, y);
      g.scale(1, tall);
      g.fillStyle = color;
      g.textAlign = align;
      g.textBaseline = "middle";
      g.fillText(s, 0, ch * 0.04);
      g.restore();
    };
    rect(0, 0, w, ht, PAL[0]);
    const family = "Menlo, Consolas, 'DejaVu Sans Mono', 'Courier New', monospace";
    g.font = `bold 100px ${family}`;
    const size = Math.min(ch * 0.92, (100 * (cw + 0.5)) / g.measureText("M").width);
    g.font = `bold ${size}px ${family}`;
    if (local) page.scr[0] = header(n, new Date());
    if (local && typed) for (let i = 0; i < 3; i++) page.scr[0][3 + i] = (typed[i] || ".").charCodeAt(0);
    const [bgs, fgs, b] = layoutPage(page.scr, reveal, lit);
    blinks = b;
    for (const [x, y, k] of bgs) if (k) rect(ox + x * cw, oy + y * ch, ox + (x + 1) * cw, oy + (y + 1) * ch, PAL[k]);
    for (const [kind, x, y, v, fg, more] of fgs) {
      const x0 = ox + x * cw, y0 = oy + y * ch;
      if (kind === "mosaic") {
        const xs = [x0, x0 + Math.floor(cw / 2), x0 + cw], ys = [y0, y0 + Math.round(ch * 0.3), y0 + Math.round(ch * 0.7), y0 + ch], gap = more ? Math.max(1, Math.round(cw / 6)) : 0;
        for (let k = 0; k < 6; k++) if (v & (1 << k)) rect(xs[k & 1] + gap, ys[k >> 1], xs[(k & 1) + 1], ys[(k >> 1) + 1] - gap, PAL[fg]);
      } else if (v === 0x7f) rect(x0, y0, x0 + cw, y0 + ch * (more ? 2 : 1), PAL[fg]);
      else if (v !== 32) text(G0[v] || String.fromCharCode(v), x0 + cw / 2, y0 + (more ? ch : ch / 2), PAL[fg], "center", more ? 2 : 1);
    }
    const y = oy + H * ch;
    rect(ox, y, ox + W * cw, y + ch, PAL[online() ? 4 : 1]);
    text(status, ox + cw, y + ch / 2, PAL[7], "left");
    if (reveal) text("REVEAL", ox + (W - 1) * cw, y + ch / 2, PAL[3], "right");
    const names = online() ? ["< Prev", "Next >", "Index", "Reveal"] : ["Reconnect", "Built in"], bw = (W * cw) / names.length;
    buttons = names.map((name, i) => {
      const x = ox + i * bw, on = pressed === name || (name === "Reveal" && reveal);
      rect(x + 2, y + ch + 2, x + bw - 2, y + 2 * ch - 1, PAL[6]);
      if (!on) rect(x + 3, y + ch + 3, x + bw - 3, y + 2 * ch - 2, PAL[0]);
      text(name, x + bw / 2, y + ch * 1.5, PAL[on ? 0 : 6]);
      return [name, x, y + ch, x + bw, y + 2 * ch];
    });
  }, { tab: true, down(x, y) {
    pressed = at(x, y);
    soon(stage);
    return !!pressed;
  }, move(x, y) {
    if (pressed && at(x, y) !== pressed) pressed = null;
    soon(stage);
  }, up() {
    const name = pressed;
    pressed = null;
    soon(stage);
    ACTIONS[name]?.();
  } });
  const at = (x, y) => buttons.find(([, x0, y0, x1, y1]) => x >= x0 && x < x1 && y >= y0 && y < y1)?.[0] || null;
  const ask = async () => {
    const t = await askString("Page number (100 to 899):", { title: "Go to Page" });
    if (/^\s*[1-8]\d\d\s*$/.test(t || "")) goto(+t);
  }, it = (label, command, accel) => ({ label, command, accel });
  const win = app.window({ title: "Teletext", width: 600, height: 546, menus: [
    ["File", [it("RetroFax, Built In", builtIn), it("Connect to CEEFAX", () => connect()), it("Connect to a Relay…", async () => {
      const t = await askString("Address of a WebSocket relay for a teletext service:", { title: "Connect", initial: app.get("relay", "ws://localhost:8000/teletext") });
      if (!t) return;
      app.set({ relay: t.trim() });
      connect(t.trim());
    }), it("Disconnect", () => {
      hangUp();
      local ? 0 : say("Disconnected - R reconnect, B built in");
    }), "-", it("Close", () => win.close(), "Cmd+W")]],
    ["Page", [it("Go to Page…", ask, "Cmd+G"), it("Index (100)", () => goto(100)), it("Next Page   (Up)", () => step(1)), it("Previous Page   (Down)", () => step(-1)), "-", { label: "Reveal Hidden Text", check: () => reveal, command: hidden }]],
  ] }, h("div.fill.col", stage));
  win.onkey = (e) => {
    if (e.metaKey || e.ctrlKey) return;
    const k = e.key, take = () => e.preventDefault();
    if (["ArrowUp", "PageUp", "+"].includes(k)) take(), step(1);
    else if (["ArrowDown", "PageDown", "-"].includes(k)) take(), step(-1);
    else if (!online()) ({ r: ACTIONS.Reconnect, b: builtIn })[k.toLowerCase()]?.();
    else if (local) {
      if (/^\d$/.test(k)) {
        typed += k;
        if (/^[09]/.test(typed)) typed = "";
        if (typed.length === 3) show(+typed);
        else soon(stage);
      } else if (k === "Backspace") (typed = typed.slice(0, -1)), soon(stage);
      else if (k === "r") hidden();
      else if (k === "#" || k === "Enter") LISTED()[n - 301] && n > 300 && launch(LISTED()[n - 301].id);
    } else if (k === "Enter" || k === "#") send([0x5f]);
    else if (k === "Backspace") send([8]);
    else if (k.length === 1 && k >= " " && k <= "~") send([k.charCodeAt(0)]);
  };
  app.every(600, () => {
    lit = !lit;
    if (blinks || local) soon(stage);
  });
  app.onEnd(hangUp);
  builtIn();
}
