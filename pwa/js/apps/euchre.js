// Euchre: you and a partner against two others, all three played by the computer.
import * as d from "../draw.js";
import { isMono } from "../appearance.js";
import { make_font } from "../tkcanvas.js";
import { getTheme } from "../theme.js";
import { Button, Check, Stage, Var, clamp, h, soon } from "../ui.js";
import { alert, confirm } from "../dialogs.js";
import { Euchre, NAMES, RANKS, SUITS, choose, name, rank, sorted, suit, suitOf } from "./euchre-rules.js";

const SEATS = ["You", "West", "Partner", "East"];
const BACK = ["#...#...", ".#.#.#.#", "..#...#.", ".#.#.#.#"];
const TEXT = "\ufe0e"; // suits as letters, not as coloured pictures
const SPEEDS = { slow: 1500, normal: 850, fast: 350 };
const RULES = `Euchre is played with 24 cards, nine to ace, and five to each player.  You and your partner, across the table, play against West and East.

One card is turned up.  In turn, each may order it up, which makes its suit trumps and gives the card to the dealer, or pass.  If all pass, each may name another suit.

The highest trump is its jack.  Next is the other jack of the same colour, which counts as a trump.  Then ace, king, queen, ten, nine.

Follow the suit that was led if you can.  Otherwise play anything.  The highest trump takes the trick, or else the highest card of the suit led.

The side that made trumps needs three tricks for 1 point; all five are worth 2.  With fewer than three it is euchred, and the others get 2.  Go alone, without your partner, and all five are worth 4.`;

export default function euchre(app) {
  const stick = new Var(app.get("stick", false)), target = new Var(app.get("target", 10));
  const skill = new Var(app.get("skill", "good")), speed = new Var(app.get("speed", "normal")), alone = new Var(false);
  let game = Euchre.from(app.get("game")) || new Euchre({ stick: stick.value, target: target.value });
  let note = "", hint = null, timer = 0, over = -1, spots = [], shownFor = "";

  const mine = () => game.turn === 0 && ["bid1", "bid2", "discard", "play"].includes(game.phase);
  const held = () => sorted(game.hands[0], game.trump);

  // ---- the table
  function paint(c, w, ht) {
    const t = getTheme(), col = t.colors, mono = isMono(t), fam = t.font("ui").families;
    const CW = Math.floor(clamp(Math.min((w - 20) / 5.3, (ht - 60) / 4.3 / 1.4), 34, 84)), CH = Math.round(CW * 1.4), sw = Math.round(CW * 0.62), sh = Math.round(CH * 0.62);
    const corner = make_font(fam, clamp(Math.round(CW * 0.25), 11, 19), "bold"), big = make_font(fam, Math.round(CW * 0.5)), label = make_font(fam, w < 420 ? 11 : 13, "bold");
    const backBg = mono ? col.light : col.field, backFg = col.accent === backBg ? col.border : col.accent;
    const shape = (x, y, cw, ch, fill, outline = "#000000", width = 1) => c.create_polygon(x + 3, y, x + cw - 3, y, x + cw, y + 3, x + cw, y + ch - 3, x + cw - 3, y + ch, x + 3, y + ch, x, y + ch - 3, x, y + 3, { fill, outline, width });
    const ink = (s) => ((s === 1 || s === 2) && !mono ? "#c01818" : "#000000"), pip = (s) => (mono ? "♠♡♢♣" : SUITS)[s] + TEXT;
    const face = (x, y, k, { dim = false, ring = false } = {}) => {
      x = Math.round(x);
      y = Math.round(y);
      shape(x, y, CW, CH, dim && !mono ? "#d4d4d4" : "#ffffff");
      const s = suit(k), r = RANKS[rank(k)];
      d.text(c, x + 5, y + 3, r + pip(s), corner, ink(s), "nw");
      d.text(c, x + CW - 5, y + CH - 3, r + pip(s), corner, ink(s), "se");
      d.text(c, x + CW / 2, y + CH / 2, rank(k) > 1 && rank(k) < 5 ? r : pip(s), big, ink(s), "center");
      if (ring) shape(x - 3, y - 3, CW + 6, CH + 6, null, mono ? "#000000" : "#e8a000", 3);
    };
    const back = (x, y, cw, ch) => {
      shape(Math.round(x), Math.round(y), cw, ch, backBg);
      d.tile(c, Math.round(x) + 3, Math.round(y) + 3, cw - 5, ch - 5, BACK, backFg, backBg);
    };
    // words on a plate, so that they can be read on any desktop
    const plate = (x, y, s, on = false) => {
      const lines = s.split("\n"), pw = Math.max(...lines.map((l) => label.measure(l))) + 12, lh = label.metrics("linespace"), ph = lh * lines.length + 6;
      x = Math.round(clamp(x - pw / 2, 2, Math.max(2, w - pw - 3)));
      y = Math.round(clamp(y - ph / 2, 2, Math.max(2, ht - ph - 3)));
      d.fill(c, x, y, x + pw, y + ph, on ? "#000000" : "#ffffff");
      d.frame(c, x, y, x + pw, y + ph, "#000000");
      c.create_text(x + 6, y + 3, { text: s, font: label, fill: on ? "#ffffff" : "#000000", anchor: "nw", justify: "center" });
    };
    const seatName = (s) => SEATS[s] + (s === game.dealer ? " (dealer)" : "") + (s === game.out ? "\nsits out" : "");
    t.paint_desktop(c, w, ht);

    const top = 26, handY = ht - CH - 8, midX = w / 2, midY = (top + sh + handY) / 2 - 8;
    // the others' hands, from the back
    const n2 = game.hands[2].length, step = Math.round(sw * 0.45);
    if (game.out !== 2) for (let i = 0; i < n2; i++) back(midX - (sw + (n2 - 1) * step) / 2 + i * step, top, sw, sh);
    for (const s of [1, 3]) if (game.out !== s) {
      const n = game.hands[s].length, gap = Math.round(sw * 0.38);
      for (let i = 0; i < n; i++) back(s === 1 ? 6 : w - sh - 7, midY - (sw + (n - 1) * gap) / 2 + i * gap, sh, sw);
    }
    const sideY = midY - sw * 1.26 - 16;
    const active = (s) => game.turn === s && ["bid1", "bid2", "discard", "play"].includes(game.phase);
    plate(midX, 13, seatName(2).replace("\n", ", "), active(2));
    for (const s of [1, 3]) {
      const lines = seatName(s).replace(" (", "\n(");
      plate(s === 1 ? 0 : w, sideY - ((lines.split("\n").length - 1) * label.metrics("linespace")) / 2, lines, active(s));
    }

    // the middle: the card turned up, or the trick
    const place = [[0, 0.42], [-0.82, 0], [0, -0.42], [0.82, 0]].map(([x, y]) => [midX + x * CW - CW / 2, midY + y * CH - CH / 2]);
    if (game.phase === "bid1") {
      back(midX - CW / 2 + 5, midY - CH / 2 + 5, CW, CH);
      face(midX - CW / 2, midY - CH / 2, game.up);
    } else if (game.phase === "bid2") back(midX - CW / 2, midY - CH / 2, CW, CH);
    else if (game.phase === "discard" && game.turn !== 0) face(midX - CW / 2, midY - CH / 2, game.up);
    const ended = ["hand", "over"].includes(game.phase);
    if (!ended) for (const { seat, card } of game.trick) face(...place[seat], card, { ring: game.phase === "trick" && seat === game.winner });
    if (ended) plate(midX, midY, wrapped(summary(), label, w - 40));

    // your hand
    spots = [];
    const cards = held(), legal = mine() && game.phase === "play" ? game.legal() : null;
    const pitch = Math.min(CW + 6, (w - 16 - CW) / Math.max(1, cards.length - 1)), x0 = (w - CW - pitch * (cards.length - 1)) / 2;
    if (game.out !== 0) cards.forEach((k, i) => {
      const x = x0 + i * pitch, can = !legal || legal.includes(k), up = mine() && game.phase !== "bid1" && game.phase !== "bid2" && over === k && can ? 7 : 0;
      spots.push([k, x, handY, i < cards.length - 1 ? pitch : CW, CH]);
      face(x, handY - up, k, { dim: !can, ring: hint?.card === k });
    });
    else if (!ended) plate(midX, handY + CH / 2, "Your partner is playing alone");

    // what was said in the bidding
    const says = [[midX, handY - 16], [sh + CW * 0.7, midY], [midX, top + sh + 14], [w - sh - CW * 0.7, midY]];
    if (["bid1", "bid2", "discard"].includes(game.phase) || (game.phase === "play" && !game.played.length))
      game.said.forEach((s, i) => s && plate(...says[i], s));
  }
  const wrapped = (s, font, width) => s.split("\n").map((para) => {
    const lines = [""];
    for (const word of para.split(" ")) {
      const next = lines.at(-1) ? lines.at(-1) + " " + word : word;
      if (lines.at(-1) && font.measure(next) > width) lines.push(word);
      else lines[lines.length - 1] = next;
    }
    return lines.join("\n");
  }).join("\n");

  const us = (side) => (side === 0 ? "You and your partner" : "West and East");
  function summary() {
    const r = game.result;
    if (r.side === null) return "Everybody passed.\nThe cards are thrown in.";
    const points = r.points === 1 ? "1 point" : `${r.points} points`, who = us(r.side);
    const what = r.kind === "euchre" ? `Euchred!  ${who} get ${points}.` : r.kind === "march" ? `All five tricks${game.alone ? ", alone" : ""}!  ${who} get ${points}.` : `${who} made it, for ${points}.`;
    return game.phase === "over" ? `${what}\n${who} win the game, ${Math.max(...game.scores)} to ${Math.min(...game.scores)}.` : what;
  }

  const hit = (x, y) => spots.find(([, l, t, w, ht]) => x >= l && x < l + w && y >= t - 7 && y < t + ht)?.[0] ?? -1;
  const table = Stage(paint, {
    down(x, y) {
      if (game.phase === "trick") act({ type: "next" });
      else {
        const k = hit(x, y);
        if (k >= 0) card(k);
      }
      return false;
    },
    hover(x, y, e) {
      const k = e.pointerType === "touch" ? -1 : hit(x, y);
      if (k !== over) {
        over = k;
        soon(table);
      }
    },
  });
  function card(k) {
    if (!mine()) return;
    if (game.phase === "discard") act({ type: "discard", card: k });
    else if (game.phase === "play") {
      if (game.can({ type: "play", card: k })) act({ type: "play", card: k });
      else {
        note = `You have to follow ${NAMES[suitOf(game.trick[0].card, game.trump)]}.`;
        changed();
      }
    }
  }

  // ---- the controls under the table
  const prompt = h("div.euchre-prompt", { ariaLive: "polite" }), bar = h("div.row.euchre-bar"), status = h("div.status");
  const call = (s) => act({ type: "call", suit: s, alone: alone.value });
  function buttons() {
    if (game.phase === "hand") return [Button("Deal", () => act({ type: "next" }), { isDefault: true })];
    if (game.phase === "over") return [Button("New Game", fresh, { isDefault: true })];
    if (!mine()) return [];
    const ask = Button("Hint", advise), pass = Button("Pass", () => act({ type: "pass" }));
    if (game.phase === "bid1") return [pass, Button(game.dealer === 0 ? "Pick It Up" : "Order It Up", () => call(suit(game.up))), Check("Alone", alone), ask];
    if (game.phase === "bid2") return [...(game.stuck ? [] : [pass]), ...[0, 1, 2, 3].filter((s) => s !== suit(game.up)).map((s) => Button(NAMES[s], () => call(s))), Check("Alone", alone), ask];
    return [ask];
  }
  function question() {
    if (note) return note;
    if (game.phase === "hand" || game.phase === "over") return "";
    if (game.phase === "trick") return `${game.winner === 0 ? "You take" : SEATS[game.winner] + " takes"} the trick.`;
    if (!mine()) return `${SEATS[game.turn]} ${game.turn === 0 ? "are" : "is"} ${game.phase === "discard" ? "discarding" : "thinking"}…`;
    if (game.phase === "bid1") return `${name(game.up)}${TEXT} is turned up, for ${game.dealer === 0 ? "you" : game.dealer === 2 ? "your partner" : SEATS[game.dealer]}.  ${NAMES[suit(game.up)]} as trumps?`;
    if (game.phase === "bid2") return game.stuck ? "You dealt, so you have to name a suit." : `Name a suit, but not ${NAMES[suit(game.up)]}, or pass.`;
    if (game.phase === "discard") return "Choose a card to throw away.";
    return game.trick.length ? "Your turn: play a card." : "Your lead: play a card.";
  }
  function advise() {
    const a = choose(game, "good", { tries: 250, ms: 250 });
    hint = a;
    note = a.type === "pass" ? "I would pass." : a.type === "call" ? `I would ${game.phase === "bid2" ? "name " + NAMES[a.suit] : game.dealer === 0 ? "pick it up" : "order it up"}${a.alone ? ", alone" : ""}.`
      : `I would ${a.type === "discard" ? "throw away" : "play"} the ${name(a.card)}${TEXT}.`;
    changed();
  }

  // ---- a turn
  function act(a) {
    if (app.ended || !game.can(a)) return;
    clearTimeout(timer);
    game.do(a);
    note = "";
    hint = null;
    if (a.type !== "pass") alone.value = false;
    app.set({ game: JSON.parse(JSON.stringify(game)) });
    changed();
    go();
  }
  // If it is the computer's turn, or a trick has been seen, carry on in a moment.
  function go() {
    clearTimeout(timer);
    if (app.ended || mine() || game.phase === "hand" || game.phase === "over") return;
    const pause = SPEEDS[speed.value] || SPEEDS.normal;
    if (game.phase === "trick") timer = setTimeout(() => act({ type: "next" }), pause * 1.8);
    else timer = setTimeout(() => act(choose(game, skill.value)), pause);
  }
  function changed() {
    soon(table);
    prompt.textContent = question();
    const key = [game.phase, game.turn, game.dealer, game.up, game.played.length].join();
    if (key !== shownFor) bar.replaceChildren(...buttons()); // (not under a finger)
    shownFor = key;
    const trumps = game.trump === null ? "" : `    Trumps: ${SUITS[game.trump]}${TEXT} (${SEATS[game.maker]}${game.alone ? ", alone" : ""})    Tricks: ${game.tricks.join("–")}`;
    status.textContent = `Us: ${game.scores[0]}  Them: ${game.scores[1]}${trumps}`;
  }
  function fresh() {
    game = new Euchre({ stick: stick.value, target: target.value });
    note = "";
    hint = null;
    shownFor = "";
    alone.value = false;
    app.set({ game: JSON.parse(JSON.stringify(game)) });
    changed();
    go();
  }
  async function askFresh() {
    if (game.phase !== "over" && (game.played.length || game.scores.some(Boolean)) && !(await confirm("Give up this game and start another?", { yes: "New Game" }))) return;
    if (!app.ended) fresh();
  }
  const keep = (key, v) => () => app.set({ [key]: v.value });

  app.aboutText = "Euchre for four: you and your partner against West and East.  How to Play, in the Game menu, has the rules.";
  app.onEnd(() => clearTimeout(timer));
  const win = app.window({ title: "Euchre", width: 580, height: 560, minWidth: 300, minHeight: 230, menus: [
    ["Game", () => [{ label: "New Game", accel: "Cmd+N", command: askFresh }, { label: "Hint", accel: "Cmd+H", disabled: !mine(), command: advise }, "-",
      { label: "How to Play…", command: () => alert(RULES, { icon: null, title: "How to Play" }) }]],
    ["Options", () => [{ label: "Easy Players", radio: skill, value: "easy", command: keep("skill", skill) }, { label: "Good Players", radio: skill, value: "good", command: keep("skill", skill) }, "-",
      { label: "Slow", radio: speed, value: "slow", command: keep("speed", speed) }, { label: "Normal Speed", radio: speed, value: "normal", command: keep("speed", speed) }, { label: "Fast", radio: speed, value: "fast", command: keep("speed", speed) }, "-",
      // (this counts for the game being played, too)
      { label: "Dealer Must Call", check: stick, command: () => {
        game.stick = stick.value;
        app.set({ stick: stick.value });
        shownFor = "";
        changed();
      } },
      { label: "Game to 5, Next Time", radio: target, value: 5, command: keep("target", target) }, { label: "Game to 10, Next Time", radio: target, value: 10, command: keep("target", target) }]],
  ] }, table, prompt, bar, status);
  win.onkey = (e, typing) => {
    if (typing || e.metaKey || e.ctrlKey || e.altKey) return;
    const n = Number(e.key), k = e.key.toLowerCase();
    if (n >= 1 && n <= 6) card(held()[n - 1] ?? -1);
    else if (k === "p") mine() && act({ type: "pass" });
    else if (k === "o") mine() && game.phase === "bid1" && call(suit(game.up));
    else if (k === "h") mine() && advise();
    else if ((k === "enter" || k === " ") && !e.target.matches?.("[role]")) game.phase === "over" ? fresh() : ["trick", "hand"].includes(game.phase) && act({ type: "next" });
    else return;
    e.preventDefault();
  };
  changed();
  go();
}
