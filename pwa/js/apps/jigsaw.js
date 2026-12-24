// Jigsaw: a picture cut into pieces with knobs and slots.  After demo_jigsaw.py.
import * as fs from "../fs.js";
import { Stage, Var, clamp, h, soon } from "../ui.js";
import { alert, askString, confirm, openFile } from "../dialogs.js";
import { popup } from "../menus.js";
import { loadImage, toCanvas } from "./common.js";
import { pdfPage } from "../pdf.js";

const PUZZLE = 0, PIECES = 1, MOST = 400, BORDER = 60, EDGE = 40, TOP = 40, MAGIC = 20260704, EXTS = [".png", ".gif", ".jpg", ".jpeg", ".webp", ".bmp", ".svg", ".pdf", ".jigsaw"];
const shuffled = (n) => {
  const a = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
const either = (a, b) => a + Math.random() * (b - a);

export class Puzzle {
  constructor(iw, ih, w, ht, n, state = null) {
    Object.assign(this, { iw, ih, w, h: ht, want: n, hint: false });
    if (state) return void this.restore(state);
    let best = Infinity;
    for (let c = 1; c <= 30; c++) {
      const r = Math.max(1, Math.round((c * ih) / iw)), d = Math.abs(c * r - n);
      if (d < best) [best, this.cols, this.rows] = [d, c, r];
    }
    while (this.cols * this.rows > MOST) this.cols >= this.rows ? this.cols-- : this.rows--;
    this.n = this.cols * this.rows;
    this.layout();
    // each edge matches the one next to it; the border is flat
    const e = (this.edges = Array.from({ length: this.n }, () => [0, 0, 0, 0])), side = () => (Math.random() < 0.5 ? 1 : -1);
    for (let p = 0; p < this.n; p++) {
      const col = p % this.cols;
      if (col) e[p][3] = -e[p - 1][1];
      if (p >= this.cols) e[p][0] = -e[p - this.cols][2];
      if (col < this.cols - 1) e[p][1] = side();
      if (p + this.cols < this.n) e[p][2] = side();
    }
    this.scatter();
  }
  layout() {
    const mw = Math.max(this.w - 2 * BORDER, this.cols * 8), mh = Math.max(this.h - 2 * BORDER, this.rows * 8), k = Math.min(mw / this.iw, mh / this.ih);
    this.pw = Math.max(1, Math.floor((this.iw * k) / this.cols));
    this.ph = Math.max(1, Math.floor((this.ih * k) / this.rows));
    this.x0 = Math.floor((this.w - this.pw * this.cols) / 2);
    this.y0 = Math.floor((this.h - this.ph * this.rows) / 2);
    this.R = Math.min(this.pw, this.ph) * 0.18;
    this.pad = Math.floor(Math.min(this.pw, this.ph) * 0.306) + 2;
  }
  target(p) {
    return [this.x0 + (p % this.cols) * this.pw, this.y0 + Math.floor(p / this.cols) * this.ph];
  }
  // The outline of a piece, its core rectangle at 0, 0.
  outline(p) {
    const path = new Path2D(), { pw, ph, R } = this, half = R * Math.sqrt(0.75), corners = [[0, 0, 1, 0, pw], [pw, 0, 0, 1, ph], [pw, ph, -1, 0, pw], [0, ph, 0, -1, ph]];
    corners.forEach(([x, y, dx, dy, len], i) => {
      path.lineTo(x, y);
      const e = this.edges[p][i];
      if (!e) return;
      const mx = x + (dx * len) / 2, my = y + (dy * len) / 2, cx = mx + dy * e * R * 0.5, cy = my - dx * e * R * 0.5;
      path.arc(cx, cy, R, Math.atan2(my - dy * half - cy, mx - dx * half - cx), Math.atan2(my + dy * half - cy, mx + dx * half - cx), e < 0);
    });
    path.closePath();
    return path;
  }
  // Every loose piece goes to the pieces page, on a loose grid.
  scatter() {
    const { n, pw, ph, pad } = this, cw = pw + 2 * pad, ch = ph + 2 * pad, ax = EDGE + 8, aw = Math.max(cw, this.w - 2 * ax), ah = Math.max(ch, this.h - TOP - 8);
    this.order = shuffled(n);
    this.placed = Array(n).fill(false);
    this.page = Array(n).fill(PIECES);
    let cols = clamp(Math.ceil(Math.sqrt((n * aw) / ah)), 1, Math.max(1, Math.floor(aw / cw)));
    if (Math.ceil(n / cols) > Math.max(1, Math.floor(ah / ch))) cols = Math.max(1, Math.ceil(Math.sqrt((n * aw) / ah))); // no room: overlap evenly
    const rows = Math.ceil(n / cols), sx = aw / cols, sy = ah / rows, jx = Math.max(sx - cw, sx * 0.15) * 0.4, jy = Math.max(sy - ch, sy * 0.15) * 0.4, cells = shuffled(cols * rows);
    this.at = Array.from({ length: n }, (_, p) => [
      clamp(ax + ((cells[p] % cols) + 0.5) * sx + either(-jx, jx), ax + cw / 2, ax + aw - cw / 2) - pw / 2,
      clamp(TOP + (Math.floor(cells[p] / cols) + 0.5) * sy + either(-jy, jy), TOP + ch / 2, TOP + ah - ch / 2) - ph / 2]);
    this.view = PIECES;
  }
  resize(w, ht, ow = this.w, oh = this.h) {
    [this.w, this.h] = [w, ht];
    this.layout();
    this.at = this.at.map(([x, y], p) => (this.placed[p] ? this.target(p) : [(x * w) / ow, (y * ht) / oh]));
  }
  get solved() {
    return this.placed.filter(Boolean).length;
  }
  get won() {
    return this.solved === this.n;
  }
  visible(p) {
    return this.placed[p] ? this.view === PUZZLE : this.page[p] === this.view;
  }
  drop(p) {
    const [tx, ty] = this.target(p), [x, y] = this.at[p];
    if (this.view !== PUZZLE || Math.abs(x - tx) >= this.pw / 3 || Math.abs(y - ty) >= this.ph / 3) return false;
    this.at[p] = [tx, ty];
    return (this.placed[p] = true);
  }
  // The saved form is the Python Jigsaw's.
  state(filename, page = null) {
    const side = (i) => this.edges.map((e) => e[i]);
    return { magic: MAGIC, filename, pdf_page: page ? page - 1 : -1, n_target: this.want, n_cols: this.cols, n_rows: this.rows, piece_w: Math.max(1, Math.floor(this.iw / this.cols)), piece_h: Math.max(1, Math.floor(this.ih / this.rows)), scr_w: this.w, scr_h: this.h, piece_x: this.at.map((a) => Math.trunc(a[0])), piece_y: this.at.map((a) => Math.trunc(a[1])), placed: this.placed, draw_ord: this.order, page: this.page, view: this.view, edge_top: side(0), edge_right: side(1), edge_bot: side(2), edge_left: side(3), show_ghost: this.hint };
  }
  restore(s) {
    Object.assign(this, { cols: s.n_cols, rows: s.n_rows, n: s.n_cols * s.n_rows, want: s.n_target });
    const lists = [s.edge_top, s.edge_right, s.edge_bot, s.edge_left, s.placed, s.piece_x, s.piece_y, s.draw_ord];
    if (!(this.n > 0) || lists.some((l) => l?.length !== this.n)) throw new Error("The saved puzzle is damaged.");
    this.edges = s.edge_top.map((_, p) => lists.slice(0, 4).map((l) => l[p]));
    this.placed = s.placed.map(Boolean);
    this.order = [...s.draw_ord];
    this.at = s.piece_x.map((x, p) => [x, s.piece_y[p]]);
    this.page = [...(s.page || Array(this.n).fill(PUZZLE))];
    this.view = s.view ?? PUZZLE;
    this.hint = !!s.show_ghost;
    this.resize(this.w, this.h, s.scr_w || this.w, s.scr_h || this.h);
  }
}

// Something to begin with: hills, a lake and an evening sun.
function sample() {
  const c = document.createElement("canvas"), W = (c.width = 960), H = (c.height = 640), g = c.getContext("2d"), sky = g.createLinearGradient(0, 0, 0, 400);
  [[0, "#23305f"], [0.45, "#a8527c"], [0.8, "#f59b5b"], [1, "#ffe0a0"]].forEach((s) => sky.addColorStop(...s));
  g.fillStyle = sky;
  g.fillRect(0, 0, W, H);
  g.fillStyle = "#fff3c4";
  g.beginPath();
  g.arc(640, 300, 46, 0, 7);
  g.fill();
  for (const [y, amp, f, color] of [[330, 60, 0.008, "#6d4a7c"], [365, 45, 0.013, "#4a3a6b"], [395, 28, 0.021, "#2f2c55"]]) {
    g.fillStyle = color;
    g.beginPath();
    g.moveTo(0, 420);
    for (let x = 0; x <= W; x += 4) g.lineTo(x, y - amp * Math.sin(x * f + y) - amp * 0.4 * Math.sin(x * f * 2.7));
    g.lineTo(W, 420);
    g.fill();
  }
  g.save();
  g.translate(0, 830);
  g.scale(1, -1);
  g.drawImage(c, 0, 205, W, 210, 0, 205, W, 210);
  g.restore();
  g.fillStyle = "rgba(20,30,80,.35)";
  g.fillRect(0, 415, W, 225);
  for (let i = 0; i < 90; i++) {
    g.fillStyle = `rgba(255,225,170,${0.1 + (i % 5) * 0.06})`;
    g.fillRect(640 + Math.sin(i * 7.3) * (20 + i * 1.6) - 25, 420 + i * 2.4, 30 + (i % 7) * 7, 1.5);
  }
  for (let i = 0; i < 16; i++) {
    const x = 20 + i * 23 + (i % 3) * 9, t = 130 + ((i * 53) % 90);
    g.fillStyle = i % 2 ? "#14211f" : "#1c2f2a";
    for (let k = 0; k < 5; k++) {
      g.beginPath();
      g.moveTo(x, H - t + (k * t) / 6);
      g.lineTo(x - 9 - k * 7, H - t + ((k + 2) * t) / 6);
      g.lineTo(x + 9 + k * 7, H - t + ((k + 2) * t) / 6);
      g.fill();
    }
  }
  return c;
}

export default async function jigsaw(app, file) {
  app.aboutText = "A picture becomes a jigsaw puzzle.\n\nThe pieces start on a page of their own. Drag one to the left or right edge and hold it there to carry it to the other page. Let go near its place and it snaps in.\n\nFrom a PDF, a page picked at random becomes the puzzle.";
  let pz = null, pic = null, path = null, page = null, art = [], ghost = null, drag = null, zone = null, flip = 0, saved = 0, button = null, dirty = false;
  const hint = new Var(false), dpr = () => window.devicePixelRatio || 1;
  const stage = Stage((c, w, ht) => {
    const g = c.ctx, say = (s, x, y, size, color = "#fff", align = "center", weight = "") => {
      g.font = `${weight} ${size}px Helvetica, Arial, sans-serif`;
      g.fillStyle = color;
      g.textAlign = align;
      g.textBaseline = "middle";
      g.fillText(s, x, y, w - 20);
    };
    g.fillStyle = "#828282";
    g.fillRect(0, 0, w, ht);
    if (!pz) return say("Choose File > Open to pick a picture", w / 2, ht / 2, 20, "#e6e6e6");
    if (pz.w !== w || pz.h !== ht) {
      if (w < 50 || ht < 50) return;
      pz.resize(w, ht);
      art = [];
      ghost = null;
      drag = null;
    }
    const W = pz.pw * pz.cols, H = pz.ph * pz.rows;
    if (pz.view === PUZZLE) {
      if (pz.hint) {
        g.globalAlpha = 0.18;
        g.drawImage((ghost ??= toCanvas(pic, W * dpr(), H * dpr())), pz.x0, pz.y0, W, H);
        g.globalAlpha = 1;
      }
      g.strokeStyle = "#9b9b9b";
      g.lineWidth = 1;
      g.beginPath();
      for (let i = 0; i <= pz.cols; i++) g.rect(pz.x0 + i * pz.pw, pz.y0, 0, H);
      for (let i = 0; i <= pz.rows; i++) g.rect(pz.x0, pz.y0 + i * pz.ph, W, 0);
      g.stroke();
      g.strokeStyle = "#c8c8c8";
      g.strokeRect(pz.x0 - 2, pz.y0 - 2, W + 4, H + 4);
    } else if (!pz.order.some((p) => pz.visible(p))) say("No pieces left here. Press Tab to go to the puzzle", w / 2, ht / 2, 20, "#e6e6e6");
    for (let p = 0; p < pz.n; p++) if (pz.placed[p] && pz.visible(p)) piece(g, p);
    for (const p of pz.order) if (!pz.placed[p] && pz.visible(p) && p !== drag?.p) piece(g, p, 2);
    if (drag) {
      const label = pz.view === PUZZLE ? "to pieces" : "to puzzle";
      for (const [z, x, turn] of [["left", 0, -1], ["right", w - EDGE, 1]]) {
        g.fillStyle = z === zone ? "#b4b4b4" : "#959595";
        g.fillRect(x, 0, EDGE, ht);
        g.save();
        g.translate(x + EDGE / 2, ht / 2);
        g.rotate((turn * Math.PI) / 2);
        say(label, 0, 0, 14, "#fff", "center", "bold");
        g.restore();
      }
      piece(g, drag.p, 5);
    }
    const narrow = w < 560;
    say(`${narrow ? "" : "Pieces: "}${pz.solved} / ${pz.n}`, 10, 20, narrow ? 14 : 18, "#fff", "left", "bold");
    if (w > 640) say("Tab = page   R = reshuffle   H = hint", w - 10, 20, 13, "#e6e6e6", "right");
    const label = pz.view === PUZZLE ? `Show pieces (${pz.order.filter((p) => !pz.placed[p] && pz.page[p] === PIECES).length})` : "Show puzzle";
    g.font = "bold 14px Helvetica, Arial, sans-serif";
    const bw = g.measureText(label).width + 24;
    button = [w / 2 - bw / 2, 6, bw, 26];
    g.fillStyle = "#5a5a5a";
    g.fillRect(...button);
    g.strokeStyle = "#c8c8c8";
    g.strokeRect(...button);
    say(label, w / 2, 19, 14, "#fff", "center", "bold");
    if (saved) say("Saved!", w / 2, ht - 26, 18, "#00e430", "center", "bold");
    if (pz.won) {
      g.fillStyle = "rgba(0,0,0,.72)";
      g.fillRect(w / 2 - Math.min(250, w / 2), ht / 2 - 60, Math.min(500, w), 110);
      say("Puzzle Complete!", w / 2, ht / 2 - 18, w < 500 ? 30 : 44, "#fdf900", "center", "bold");
      say("Press R to reshuffle", w / 2, ht / 2 + 28, 18);
    }
  }, { tab: true, down(x, y) {
    if (!pz) return false;
    const [bx, by, bw, bh] = button;
    if (x >= bx && x <= bx + bw && y >= by && y <= by + bh) {
      turn();
      return false;
    }
    const g = document.createElement("canvas").getContext("2d"), p = pz.order.findLast((q) => !pz.placed[q] && pz.visible(q) && g.isPointInPath(pz.outline(q), x - pz.at[q][0], y - pz.at[q][1]));
    if (p === undefined) return false;
    pz.order.push(...pz.order.splice(pz.order.indexOf(p), 1));
    drag = { p, dx: x - pz.at[p][0], dy: y - pz.at[p][1] };
    zone = where(x);
    soon(stage);
  }, move(x, y) {
    if (!drag) return;
    pz.at[drag.p] = [x - drag.dx, y - drag.dy];
    // Resting at an edge carries the piece to the other page; it has to leave
    // the edge before it can go back.
    if (where(x) !== zone) {
      clearTimeout(flip);
      zone = where(x);
      if (zone) flip = setTimeout(() => {
        if (!drag) return;
        pz.view = 1 - pz.view;
        pz.page[drag.p] = pz.view;
        soon(stage);
      }, 350);
    }
    soon(stage);
  }, up() {
    if (!drag) return;
    clearTimeout(flip);
    const { p } = drag;
    drag = zone = null;
    pz.drop(p);
    dirty = true;
    soon(stage);
  } });
  const where = (x) => (x < EDGE ? "left" : x >= pz.w - EDGE ? "right" : null);
  function piece(g, p, lift = 0) {
    const a = (art[p] ??= cut(p)), [x, y] = pz.at[p], { pad } = pz, size = [pz.pw + 2 * pad, pz.ph + 2 * pad];
    if (lift) g.drawImage(a.shadow, Math.trunc(x) - pad + lift, Math.trunc(y) - pad + lift, ...size);
    g.drawImage(a.face, Math.trunc(x) - pad, Math.trunc(y) - pad, ...size);
  }
  function cut(p) {
    const k = dpr(), { pad, pw, ph } = pz, path = pz.outline(p), make = (draw) => {
      const c = document.createElement("canvas");
      c.width = Math.ceil((pw + 2 * pad) * k);
      c.height = Math.ceil((ph + 2 * pad) * k);
      const g = c.getContext("2d");
      g.scale(c.width / (pw + 2 * pad), c.height / (ph + 2 * pad));
      g.translate(pad, pad);
      draw(g);
      return c;
    };
    return { face: make((g) => {
      g.clip(path);
      g.drawImage(pic, -(p % pz.cols) * pw, -Math.floor(p / pz.cols) * ph, pw * pz.cols, ph * pz.rows);
      g.strokeStyle = "rgba(0,0,0,.45)";
      g.lineWidth = 2;
      g.stroke(path);
    }), shadow: make((g) => {
      g.fillStyle = "rgba(0,0,0,.32)";
      g.fill(path);
    }) };
  }
  const turn = () => {
    if (!pz || drag) return;
    pz.view = 1 - pz.view;
    soon(stage);
  }, reshuffle = async () => {
    if (!pz || drag || (pz.solved && !pz.won && !(await confirm("Take the puzzle apart and start again?", { yes: "Reshuffle", no: "Cancel" })))) return;
    pz.scatter();
    dirty = false;
    soon(stage);
  }, ghosts = (on = !hint.value) => {
    hint.value = !!pz && on;
    if (pz) pz.hint = hint.value;
    soon(stage);
  };
  async function ask(n) {
    const t = await askString("About how many pieces?  (1 to 400)", { title: "New Puzzle", initial: String(n) });
    return t === null || t === undefined ? null : clamp(parseInt(t) || n, 1, MOST);
  }
  const okToLeave = async () => !dirty || !pz || pz.won || !pz.solved || confirm("Give up this puzzle?  What you have done since you last saved it will be lost.", { yes: "Give Up", no: "Cancel" });
  const isPdf = (p) => !!p && fs.ext(p) === ".pdf";
  // sheet: which page of a PDF it is, from 1
  async function start(src, from, n, state = null, sheet = null) {
    if (!src && isPdf(from)) ({ canvas: src, page: sheet } = await pdfPage(await fs.bytes(from), { n: sheet }));
    const im = src || toCanvas(await loadImage(from)), k = Math.min(1, 2400 / Math.max(im.width, im.height)), [w, ht] = [Math.max(stage.clientWidth, 200), Math.max(stage.clientHeight, 200)];
    const cv = k < 1 ? toCanvas(im, im.width * k, im.height * k) : im, next = new Puzzle(cv.width, cv.height, w, ht, n, state);
    pz = next;
    page = sheet;
    [pic, path, art, ghost, drag, dirty] = [cv, from, [], null, null, false];
    hint.value = pz.hint;
    win.title = from ? fs.base(from) + (page ? `, page ${page}` : "") : "Jigsaw";
    soon(stage);
  }
  async function open(p) {
    try {
      if (fs.ext(p) === ".jigsaw") {
        const s = JSON.parse(await fs.text(p));
        if (s.magic !== MAGIC) throw new Error("It is not a saved puzzle.");
        if (s.filename && !fs.exists(s.filename)) throw new Error(`Its picture, ${s.filename}, is no longer on the disk.`);
        return await start(s.filename ? null : sample(), s.filename || null, s.n_target, s, s.pdf_page >= 0 ? s.pdf_page + 1 : null);
      }
      const n = await ask(20);
      if (n) await start(null, p, n);
    } catch (e) {
      alert(`“${fs.base(p)}” could not be opened.\n\n${e.message}`, { icon: "stop" });
    }
  }
  async function choose() {
    const p = (await okToLeave()) && (await openFile({ exts: EXTS, dir: path ? fs.dirname(path) : "/Pictures", title: "Open a Picture, a PDF or a Puzzle" }));
    if (p) await open(p);
  }
  async function again() {
    if (!pz) return choose();
    const n = (await okToLeave()) && (await ask(pz.want));
    if (n) await start(pic, path, n, null, page);
  }
  async function another() {
    if (!(await okToLeave())) return;
    try {
      const got = await pdfPage(await fs.bytes(path), { not: page });
      await start(got.canvas, path, pz.want, null, got.page);
    } catch (e) {
      alert(`“${fs.base(path)}” could not be opened.\n\n${e.message}`, { icon: "stop" });
    }
  }
  async function save() {
    if (!pz || drag) return;
    await fs.write(path ? fs.join(fs.dirname(path), fs.stem(path) + ".jigsaw") : "/Pictures/Evening.jigsaw", JSON.stringify(pz.state(path || "", page)));
    dirty = false;
    clearTimeout(saved);
    saved = setTimeout(() => {
      saved = 0;
      soon(stage);
    }, 1500);
    soon(stage);
  }
  const win = app.window({ title: "Jigsaw", width: 900, height: 640, menus: [
    ["File", [{ label: "Open…", command: choose, accel: "Cmd+O" }, { label: "Use the Built-in Picture", command: async () => {
      const n = (await okToLeave()) && (await ask(20));
      if (n) await start(sample(), null, n);
    } }, { label: "Save", command: save, accel: "Cmd+S" }, "-", { label: "Close", command: () => win.close(), accel: "Cmd+W" }]],
    ["Puzzle", () => [{ label: "New Puzzle from This Picture…", command: again }, isPdf(path) && { label: "Another Page of This PDF", command: another }, { label: "Reshuffle", command: reshuffle }, { label: "Switch Page", command: turn }, "-", { label: "Show Hint", check: () => hint.value, command: () => ghosts() }]],
  ] }, h("div.fill.col", stage));
  stage.oncontextmenu = (e) => {
    e.preventDefault();
    popup([{ label: "Switch Page", command: turn }, { label: "Show Hint", check: () => hint.value, command: () => ghosts() }, { label: "Reshuffle", command: reshuffle }], e);
  };
  win.onkey = (e) => {
    const fn = !e.metaKey && !e.ctrlKey && { Tab: turn, r: reshuffle, h: () => ghosts() }[e.key.length === 1 ? e.key.toLowerCase() : e.key];
    if (!fn) return;
    e.preventDefault();
    fn();
  };
  win.onclose = okToLeave;
  app.onEnd(() => [saved, flip].forEach(clearTimeout));
  await new Promise((r) => requestAnimationFrame(r));
  if (file) await open(file);
  if (!pz) await start(sample(), null, 20);
}
