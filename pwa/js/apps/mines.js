// Mines: clear the field without stepping on a mine.
import * as d from "../draw.js";
import * as config from "../config.js";
import { isMono } from "../appearance.js";
import { make_font } from "../tkcanvas.js";
import { getTheme } from "../theme.js";
import { Button, Var, h, soon, spring, Stage } from "../ui.js";
import { alert, askForm, askString } from "../dialogs.js";

const CELL = 20, ORIGIN = 4;
const LEVELS = { beginner: ["Beginner", 9, 9, 10], intermediate: ["Intermediate", 16, 16, 40], expert: ["Expert", 30, 16, 99] };
const NUMBERS = [null, "#1a3fd0", "#1a7a1a", "#c81e1e", "#1a1a80", "#7a2a10", "#107a7a", "#202020", "#606060"];

// The rules, with no drawing.  Squares are numbered y * w + x.
export class Minefield {
  constructor(w = 9, ht = 9, mines = 10, random = Math.random) {
    this.w = w;
    this.h = ht;
    this.nMines = Math.max(1, Math.min(mines, w * ht - 1));
    this.random = random;
    this.mines = new Set();
    this.open = new Set();
    this.marks = new Map(); // square -> "flag" or "?"
    this.state = "ready"; // ready, playing, won, lost
    this.exploded = -1;
  }
  around(p) {
    const x = p % this.w, y = Math.floor(p / this.w), out = [];
    for (let j = Math.max(0, y - 1); j <= Math.min(this.h - 1, y + 1); j++)
      for (let i = Math.max(0, x - 1); i <= Math.min(this.w - 1, x + 1); i++) if (i !== x || j !== y) out.push(j * this.w + i);
    return out;
  }
  count(p) {
    return this.around(p).filter((q) => this.mines.has(q)).length;
  }
  // The first square opened is safe, and its neighbours too if there is room.
  lay(safe) {
    const all = [...Array(this.w * this.h).keys()], clear = new Set([safe, ...this.around(safe)]);
    let spots = all.filter((p) => !clear.has(p));
    if (spots.length < this.nMines) spots = all.filter((p) => p !== safe);
    for (let i = 0; i < this.nMines; i++) this.mines.add(spots.splice(Math.floor(this.random() * spots.length), 1)[0]);
  }
  get over() {
    return this.state === "won" || this.state === "lost";
  }
  get left() {
    return this.nMines - [...this.marks.values()].filter((m) => m === "flag").length;
  }
  reveal(p) {
    if (this.over || this.open.has(p) || this.marks.get(p) === "flag") return;
    if (this.state === "ready") {
      this.lay(p);
      this.state = "playing";
    }
    if (this.mines.has(p)) {
      this.state = "lost";
      this.exploded = p;
      this.open.add(p);
      return;
    }
    const todo = [p];
    while (todo.length) {
      const q = todo.pop();
      if (this.open.has(q) || this.marks.get(q) === "flag") continue;
      this.open.add(q);
      this.marks.delete(q);
      if (!this.count(q)) todo.push(...this.around(q));
    }
    if (this.open.size === this.w * this.h - this.mines.size) {
      this.state = "won";
      for (const m of this.mines) this.marks.set(m, "flag");
    }
  }
  // On an open number with all its mines marked, open the other neighbours.
  chord(p) {
    if (this.over || !this.open.has(p)) return;
    const near = this.around(p), n = this.count(p);
    if (!n || near.filter((q) => this.marks.get(q) === "flag").length !== n) return;
    for (const q of near) if (this.state !== "lost") this.reveal(q);
  }
  mark(p, question = true) {
    if (this.over || this.open.has(p)) return;
    const cur = this.marks.get(p);
    if (!cur) this.marks.set(p, "flag");
    else if (cur === "flag" && question) this.marks.set(p, "?");
    else this.marks.delete(p);
  }
}

export default function mines(app) {
  const level = new Var(app.get("level", "beginner"));
  let custom = app.get("custom", [20, 12, 40]);
  const marks = new Var(app.get("marks", true));
  marks.watch((v) => app.set({ marks: v }));
  let game, pressed = new Set(), seconds = 0, flagMode = false;

  const spec = () => (level.value === "custom" ? ["Custom", ...custom] : LEVELS[level.value]);

  function draw(c) {
    const t = getTheme(), col = t.colors, mono = isMono(t);
    let open = mono ? col.field : col.window;
    if (!mono && open === col.face) open = col.field !== col.face ? col.field : "#dcdcdc";
    const light = !mono && col.light === col.face ? "#ffffff" : col.light, ink = col.fg;
    const fam = t.font("ui").families, big = make_font(fam, 14, "bold");
    const w = game.w * CELL, ht = game.h * CELL;
    d.fill(c, 0, 0, c.w, c.h, col.window);
    d.bevel(c, 1, 1, w + 6, ht + 6, col.shade, light);
    d.frame(c, 3, 3, w + 4, ht + 4, col.border);
    for (let p = 0; p < game.w * game.h; p++) {
      const x = ORIGIN + (p % game.w) * CELL, y = ORIGIN + Math.floor(p / game.w) * CELL, x2 = x + CELL - 1, y2 = y + CELL - 1;
      const mark = game.marks.get(p), bomb = game.mines.has(p);
      const shown = game.open.has(p) || (game.state === "lost" && bomb && mark !== "flag");
      if (shown || (pressed.has(p) && mark !== "flag")) {
        d.fill(c, x, y, x2, y2, p === game.exploded ? (mono ? ink : "#e03030") : open);
        d.hline(c, x, x2, y2, col.shade);
        d.vline(c, x2, y, y2, col.shade);
        if (!shown) continue;
        if (bomb) mine(c, x, y, p === game.exploded && mono ? open : ink, mono ? light : "#ffffff");
        else if (game.count(p)) d.text(c, x + 10, y + 10, game.count(p), big, mono ? ink : NUMBERS[game.count(p)], "center");
        continue;
      }
      if (mono) {
        d.tile(c, x, y, CELL, CELL, ["#...", "....", "..#.", "...."], col.border, light);
        d.frame(c, x, y, x2, y2, col.border);
      } else {
        d.fill(c, x, y, x2, y2, col.face);
        d.bevel(c, x, y, x2, y2, light, col.border);
        d.bevel(c, x + 1, y + 1, x2 - 1, y2 - 1, light, col.shade);
      }
      if (mark === "flag") {
        d.vline(c, x + 10, y + 4, y + 14, ink);
        d.fill(c, x + 6, y + 14, x + 14, y + 15, ink);
        const red = mono ? ink : "#d01010";
        c.create_polygon(x + 10, y + 3, x + 10, y + 10, x + 4, y + 6.5, { fill: red, outline: red });
        if (game.state === "lost" && !bomb) {
          c.create_line(x + 3, y + 3, x2 - 2, y2 - 2, { fill: ink, width: 2 });
          c.create_line(x2 - 2, y + 3, x + 3, y2 - 2, { fill: ink, width: 2 });
        }
      } else if (mark) d.text(c, x + 10, y + 10, "?", big, ink, "center");
    }
  }
  function mine(c, x, y, ink, glint) {
    const cx = x + 10, cy = y + 10;
    d.disc(c, cx - 5, cy - 5, cx + 5, cy + 5, ink);
    d.hline(c, cx - 7, cx + 7, cy, ink);
    d.vline(c, cx, cy - 7, cy + 7, ink);
    for (const [i, j] of [[-5, -5], [5, -5], [-5, 5], [5, 5]]) d.fill(c, cx + i, cy + j, cx + i, cy + j, ink);
    d.fill(c, cx - 3, cy - 3, cx - 2, cy - 2, glint);
  }

  const cell = (x, y) => {
    const i = Math.floor((x - ORIGIN) / CELL), j = Math.floor((y - ORIGIN) / CELL);
    return i >= 0 && j >= 0 && i < game.w && j < game.h ? j * game.w + i : -1;
  };
  const press = (p) => {
    pressed = new Set(p < 0 || game.over ? [] : game.open.has(p) ? game.around(p).filter((q) => !game.open.has(q)) : [p]);
    soon(board);
  };
  let hold = 0;
  const board = Stage(draw, {
    width: 10, height: 10,
    down(x, y, e) {
      const p = cell(x, y);
      if (e.shiftKey || flagMode) {
        if (game.open.has(p)) game.chord(p);
        else if (p >= 0) game.mark(p, marks.value);
        after();
        return false;
      }
      clearTimeout(hold);
      if (e.pointerType === "touch") hold = setTimeout(() => { // a long touch marks
        pressed = new Set();
        hold = -1;
        game.mark(p, marks.value);
        after();
      }, 450);
      press(p);
    },
    move: (x, y) => hold !== -1 && press(cell(x, y)),
    up(x, y) {
      const marked = hold === -1, p = cell(x, y);
      clearTimeout(hold);
      hold = 0;
      pressed = new Set();
      if (!marked && p >= 0) game.open.has(p) ? game.chord(p) : game.reveal(p);
      after();
    },
    menu(x, y, e) {
      if (e.pointerType === "touch") return;
      const p = cell(x, y);
      if (p >= 0) game.mark(p, marks.value);
      after();
    },
  });

  const left = h("div.label"), face = h("div.label"), time = h("div.label");
  let told = false;
  function after() {
    soon(board);
    left.textContent = `Mines: ${game.left}`;
    time.textContent = `Time: ${seconds}`;
    face.textContent = { ready: "", playing: "", won: "Cleared!", lost: "Boom!" }[game.state];
    if (game.state === "won" && !told) {
      told = true;
      const best = config.get("mines_best", {}), mine_ = best[level.value];
      if (level.value !== "custom" && (!mine_ || seconds < mine_.time)) setTimeout(async () => {
        const name = await askString(`${seconds} seconds is the best ${spec()[0]} time so far!\nYour name:`, { initial: config.get("mines_name", "Anonymous") });
        if (name === null) return;
        config.set({ mines_name: name, mines_best: { ...best, [level.value]: { time: seconds, name } } });
        showBest();
      }, 300);
    }
  }
  function start() {
    const [, w, ht, n] = spec();
    app.set({ level: level.value, custom });
    game = new Minefield(w, ht, n);
    seconds = 0;
    told = false;
    board.size(w * CELL + 8, ht * CELL + 8);
    after();
  }
  function showBest() {
    const best = config.get("mines_best", {});
    alert("Best Times\n\n" + Object.entries(LEVELS).map(([k, v]) => `${v[0]}:  ${best[k] ? `${best[k].time} seconds, ${best[k].name}` : "nobody yet"}`).join("\n"));
  }
  const flags = Button("Flag", () => {
    flagMode = flags.selected = !flagMode;
  }, { tip: "Clicks mark squares instead of uncovering them" });

  start();
  app.window({ title: "Mines", menus: [
    ["Game", () => [{ label: "New Game", accel: "Cmd+N", command: start }, "-",
      ...Object.entries(LEVELS).map(([k, [n, w, ht, m]]) => ({ label: `${n}  (${w}×${ht}, ${m})`, radio: level, value: k, command: start })),
      { label: "Custom…", radio: level, value: "custom", command: async () => {
        const f = await askForm("Custom Field", [["Width:", "w", custom[0], "number"], ["Height:", "h", custom[1], "number"], ["Mines:", "n", custom[2], "number"]]);
        if (f) custom = [Math.min(40, Math.max(5, f.w)), Math.min(24, Math.max(5, f.h)), Math.max(1, f.n)].map(Math.round);
        start();
      } }, "-", { label: "Marks (?)", check: marks }, { label: "Best Times…", command: showBest }]],
  ] }, h("div.row.toolbar", left, spring(), face, Button("New", start), flags, spring(), time), h("div.pad", { style: { paddingTop: 0 } }, board));
  app.every(1000, () => {
    if (game.state === "playing" && seconds < 999) {
      seconds++;
      time.textContent = `Time: ${seconds}`;
    }
  });
}
