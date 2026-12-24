// Solitaire: Klondike, drawing one card or three.
import * as d from "../draw.js";
import { isMono } from "../appearance.js";
import { make_font } from "../tkcanvas.js";
import { getTheme } from "../theme.js";
import { Stage, Var, h, soon } from "../ui.js";
import { alert } from "../dialogs.js";

let CW = 64, CH = 90, GAP = 8, MARGIN = 10;
const DOWN = 5, UP = 20, FAN = 16;
const SUITS = "♠♥♦♣", RANKS = ["", "A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];
const BACK = ["#...#...", ".#.#.#.#", "..#...#.", ".#.#.#.#"];
const red = (c) => c.s === 1 || c.s === 2;

export class Klondike {
  constructor(three = false) {
    this.three = three;
    this.deal();
  }
  deal() {
    const deck = [];
    for (let s = 0; s < 4; s++) for (let r = 1; r < 14; r++) deck.push({ r, s, up: false });
    for (let i = 51; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [deck[i], deck[j]] = [deck[j], deck[i]];
    }
    this.tab = [...Array(7)].map((_, i) => {
      const col = deck.splice(-i - 1);
      col.at(-1).up = true;
      return col;
    });
    this.stock = deck;
    this.waste = [];
    this.found = [[], [], [], []];
    this.score = this.moves = 0;
    this.history = [];
  }
  save() {
    const { tab, stock, waste, found, score, moves } = this;
    this.history.push(JSON.stringify({ tab, stock, waste, found, score, moves }));
    if (this.history.length > 300) this.history.shift();
  }
  undo() {
    if (this.history.length) Object.assign(this, JSON.parse(this.history.pop()));
  }
  turn() {
    if (!this.stock.length && !this.waste.length) return;
    this.save();
    if (this.stock.length) for (let n = this.three ? 3 : 1; n && this.stock.length; n--) this.waste.push({ ...this.stock.pop(), up: true });
    else {
      this.stock = this.waste.reverse().map((c) => ({ ...c, up: false }));
      this.waste = [];
      this.score = Math.max(0, this.score - (this.three ? 20 : 100));
    }
    this.moves++;
  }
  // The cards that move when card j of a pile is dragged.
  pick([kind, i, j]) {
    if (kind === "waste") return this.waste.slice(-1);
    if (kind === "found") return this.found[i].slice(-1);
    return this.tab[i][j]?.up ? this.tab[i].slice(j) : [];
  }
  accepts(card, [kind, i], count = 1) {
    const top = this[kind][i].at(-1);
    if (kind === "found") return count === 1 && (top ? top.s === card.s && top.r === card.r - 1 : card.r === 1);
    return top ? top.up && top.r === card.r + 1 && red(top) !== red(card) : card.r === 13;
  }
  can(src, dst) {
    const cards = this.pick(src);
    return cards.length > 0 && !(src[0] === dst[0] && src[1] === dst[1]) && this.accepts(cards[0], dst, cards.length);
  }
  move(src, dst) {
    if (!this.can(src, dst)) return false;
    this.save();
    const cards = this.pick(src), [kind, i, j] = src, home = dst[0] === "found";
    if (kind === "waste") {
      this.waste.pop();
      this.score += home ? 10 : 5;
    } else if (kind === "found") {
      this.found[i].pop();
      this.score = Math.max(0, this.score - 15);
    } else {
      this.tab[i].splice(j);
      if (home) this.score += 10;
      const top = this.tab[i].at(-1);
      if (top && !top.up) {
        top.up = true;
        this.score += 5;
      }
    }
    this[dst[0]][dst[1]].push(...cards);
    this.moves++;
    return true;
  }
  home(src) {
    const [card, more] = this.pick(src);
    if (!card || more) return null;
    const i = [0, 1, 2, 3].find((n) => this.accepts(card, ["found", n]));
    return i === undefined ? null : ["found", i];
  }
  get won() {
    return this.found.every((f) => f.length === 13);
  }
  get easy() {
    return !this.stock.length && !this.waste.length && this.tab.flat().every((c) => c.up);
  }
}

export default function solitaire(app) {
  const draw3 = new Var(app.get("three", false));
  const game = new Klondike(draw3.value);
  let hold = null, finishing = false, told = false, lastTap = 0;

  // Seven piles have to fit: on a phone the cards are smaller.
  let TOP = MARGIN, TAB = MARGIN + CH + 16;
  const measure = () => {
    const w = table.clientWidth, narrow = w && w < 516;
    [GAP, MARGIN] = narrow ? [4, 5] : [8, 10];
    CW = narrow ? Math.max(34, Math.floor((w - 2 * MARGIN - 6 * GAP) / 7)) : 64;
    CH = Math.round(CW * 1.4);
    TOP = MARGIN;
    TAB = MARGIN + CH + 16;
  };
  const x0 = () => Math.max(MARGIN, Math.floor((table.clientWidth - 7 * CW - 6 * GAP) / 2));
  const colX = (i) => x0() + i * (CW + GAP);
  const fan = (col) => {
    const room = Math.max(CH, table.clientHeight - TAB - MARGIN) - CH, downs = col.slice(0, -1).filter((c) => !c.up).length;
    const ups = Math.max(0, col.length - 1 - downs);
    const up = ups && downs * DOWN + ups * UP > room ? Math.max(8, Math.floor((room - downs * DOWN) / ups)) : UP;
    let y = 0;
    return col.map((c) => {
      const at = y;
      y += c.up ? up : DOWN;
      return at;
    });
  };
  const wasteXs = () => Array.from({ length: Math.min(game.three ? 3 : 1, game.waste.length) }, (_, k) => colX(1) + k * FAN);
  const inCard = (x, y, cx, cy) => x >= cx && x < cx + CW && y >= cy && y < cy + CH;
  function hit(x, y) {
    if (inCard(x, y, colX(0), TOP)) return ["stock", 0, 0];
    const xs = wasteXs();
    if (xs.length && inCard(x, y, xs.at(-1), TOP)) return ["waste", 0, 0];
    for (let i = 0; i < 4; i++) if (inCard(x, y, colX(3 + i), TOP)) return ["found", i, 0];
    for (let i = 0; i < 7; i++) {
      const ys = fan(game.tab[i]);
      for (let j = ys.length - 1; j >= 0; j--) if (inCard(x, y, colX(i), TAB + ys[j])) return ["tab", i, j];
    }
    return null;
  }

  function paint(c, w, ht) {
    measure();
    const t = getTheme(), col = t.colors, mono = isMono(t);
    const fam = t.font("ui").families, small = make_font(fam, CW < 60 ? 11 : 13, "bold"), big = make_font(fam, CW < 60 ? 20 : 30);
    const backBg = mono ? col.light : col.field, backFg = col.accent === backBg ? col.border : col.accent, slotInk = mono ? col.light : col.shade;
    const shape = (x, y, fill) => c.create_polygon(x + 3, y, x + CW - 3, y, x + CW, y + 3, x + CW, y + CH - 3, x + CW - 3, y + CH, x + 3, y + CH, x, y + CH - 3, x, y + 3, { fill, outline: "#000000" });
    const card = (x, y, k) => {
      if (!k.up) {
        shape(x, y, backBg);
        c.tile(x + 4, y + 4, CW - 7, CH - 7, BACK, backFg, backBg);
        return;
      }
      shape(x, y, "#ffffff");
      const ink = red(k) ? (mono ? "#000000" : "#c01818") : "#000000", suit = (mono ? "♠♡♢♣" : SUITS)[k.s] + "\ufe0e", label = RANKS[k.r] + suit;
      d.text(c, x + 5, y + 4, label, small, ink, "nw");
      d.text(c, x + CW - 5, y + CH - 3, label, small, ink, "se");
      d.text(c, x + CW / 2, y + CH / 2 + 4, k.r > 10 ? RANKS[k.r] : suit, big, ink, "center");
    };
    const slot = (x, y, s) => {
      d.frame(c, x, y, x + CW, y + CH, slotInk);
      d.text(c, x + CW / 2, y + CH / 2, s, big, slotInk, "center");
    };
    t.paint_desktop(c, w, ht);
    const src = hold?.moving ? hold.src : ["none"];
    if (game.stock.length) card(colX(0), TOP, { up: false });
    else slot(colX(0), TOP, game.waste.length ? "↻" : "");
    const xs = wasteXs(), shown = xs.length ? game.waste.slice(-xs.length) : [];
    if (src[0] === "waste") {
      shown.pop();
      if (xs.length === 1 && game.waste.length > 1) shown.push(game.waste.at(-2));
    }
    shown.forEach((k, i) => card(xs[i], TOP, k));
    game.found.forEach((f, i) => {
      const k = src[0] === "found" && src[1] === i ? f.at(-2) : f.at(-1);
      k ? card(colX(3 + i), TOP, k) : slot(colX(3 + i), TOP, "A");
    });
    game.tab.forEach((column, i) => {
      const ys = fan(column), stop = src[0] === "tab" && src[1] === i ? src[2] : column.length;
      if (!stop) slot(colX(i), TAB, column.length ? "" : "K");
      for (let j = 0; j < stop; j++) card(colX(i), TAB + ys[j], column[j]);
    });
    if (hold?.moving) hold.cards.forEach((k, i) => card(hold.x, hold.y + i * UP, k));
  }

  const autoHome = (src) => {
    if (!src || src[0] === "stock" || (src[0] === "tab" && src[2] !== game.tab[src[1]].length - 1)) return;
    const dst = game.home(src);
    if (dst && game.move(src, dst)) changed();
  };
  const table = Stage(paint, {
    down(x, y, e) {
      if (finishing) return false;
      const src = hit(x, y);
      hold = null;
      if (!src) return false;
      if (src[0] === "stock") {
        game.turn();
        changed();
        return false;
      }
      if (e.pointerType === "touch" && e.timeStamp - lastTap < 350) {
        autoHome(src);
        return false;
      }
      lastTap = e.timeStamp;
      const cards = game.pick(src);
      if (!cards.length) return false;
      const ox = src[0] === "waste" ? wasteXs().at(-1) : colX(src[0] === "found" ? 3 + src[1] : src[1]);
      const oy = src[0] === "tab" ? TAB + fan(game.tab[src[1]])[src[2]] : TOP;
      hold = { src, cards, dx: x - ox, dy: y - oy, x0: x, y0: y, moving: false };
    },
    move(x, y) {
      if (!hold || (!hold.moving && Math.abs(x - hold.x0) + Math.abs(y - hold.y0) < 4)) return;
      Object.assign(hold, { moving: true, x: x - hold.dx, y: y - hold.dy });
      soon(table);
    },
    up() {
      const g = hold;
      hold = null;
      if (!g?.moving) return;
      let best = null, most = 0;
      const targets = [0, 1, 2, 3].map((i) => ["found", i, colX(3 + i), TOP, TOP + CH])
        .concat(game.tab.map((c, i) => ["tab", i, colX(i), TAB, TAB + (fan(c).at(-1) || 0) + CH]));
      for (const [kind, i, l, t, b] of targets) {
        const w = Math.min(g.x + CW, l + CW) - Math.max(g.x, l), ht = Math.min(g.y + CH, b) - Math.max(g.y, t);
        if (w > 0 && ht > 0 && w * ht > most && game.can(g.src, [kind, i])) [best, most] = [[kind, i], w * ht];
      }
      if (best) game.move(g.src, best);
      changed();
    },
    dbl: (x, y) => !finishing && autoHome(hit(x, y)),
  });

  const status = h("div.status");
  function changed() {
    soon(table);
    status.textContent = `Score: ${game.score}    Moves: ${game.moves}    Stock: ${game.stock.length}`;
    if (game.won) {
      finishing = false;
      if (!told) setTimeout(async () => {
        if ((await alert(`You won in ${game.moves} moves with a score of ${game.score}!\n\nDeal again?`, { buttons: ["Not Now", "Deal"] })) === "Deal") fresh();
      }, 200);
      told = true;
    } else if (game.easy) {
      finishing = true;
      setTimeout(() => {
        for (let i = 0; i < 7; i++) {
          const src = ["tab", i, game.tab[i].length - 1], dst = game.tab[i].length && game.home(src);
          if (dst && !app.ended) {
            game.move(src, dst);
            return changed();
          }
        }
      }, 70);
    }
  }
  function fresh() {
    game.three = draw3.value;
    app.set({ three: draw3.value });
    game.deal();
    told = finishing = false;
    changed();
  }
  app.aboutText = "Klondike.  Drag cards between piles, click the stock to deal, and double-click a card to send it home.";
  app.window({ title: "Solitaire", width: 520, height: 500, menus: [
    ["Game", () => [{ label: "New Game", accel: "Cmd+N", command: fresh },
      { label: "Undo", accel: "Cmd+Z", disabled: !game.history.length || finishing, command: () => (game.undo(), changed()) }, "-",
      { label: "Draw One", radio: draw3, value: false, command: fresh }, { label: "Draw Three", radio: draw3, value: true, command: fresh }]],
  ] }, table, status);
  changed();
}
