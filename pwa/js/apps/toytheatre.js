// Toy Theatre: plays in paper, a penny plain and twopence coloured, to colour, to perform and to write.
//
// The rest is in toytheatre/: play.js (the book of words, and the stage at each moment), figures.js and
// scenery.js (the drawings), ink.js (how they are printed), house.js (the theatre), sheets.js, sounds.js.
import * as fs from "../fs.js";
import { printPages } from "../accessories.js";
import { isText, popup } from "../menus.js";
import { Button, Check, Field, Label, Scroller, Stage, TextArea, Var, clamp, col, h, row, soon, spring, tooltip } from "../ui.js";
import { alert, askString, confirm, dialog, openFile, saveFile } from "../dialogs.js";
import { dpr } from "../tkcanvas.js";
import { Choice, helpWindow } from "./common.js";
import { KINDS, POSES, POSE_NAMES, THINGS, figure, readLook, writeLook } from "./toytheatre/figures.js";
import { FOILS, PAINTS, PAPER, mix, print } from "./toytheatre/ink.js";
import { SCORES } from "./toytheatre/scores.js";
import { EFFECTS, LIGHTS, SOUNDS, TUNES, WEATHER, apply, empty, insertAfter, paintName, perform, read, say, stageAt, where, withPaint, withTitle } from "./toytheatre/play.js";
import { HOUSE, Prints, burning, drawHouse } from "./toytheatre/house.js";
import { SCENES } from "./toytheatre/scenery.js";
import { BLANK, PLAYS, SHOPMAN } from "./toytheatre/plays.js";
import { drawBill, drawSheet, partOf, partsOf, sheetSize, sheetsOf } from "./toytheatre/sheets.js";
import { Orchestra, canSpeak, noise, speak } from "./toytheatre/sounds.js";

// the tunes for a menu, with those of the opera together in one of their own
const tunes = (item) => [...Object.entries(TUNES).filter(([k]) => !SCORES[k]).map(([k, v]) => item(k, v)), ...["La Bohème", "The King in Yellow", "The Mikado", "Aida", "The Magic Flute"].map((from) => ({ label: "From " + from, menu: Object.entries(TUNES).filter(([k]) => SCORES[k] && (SCORES[k][7]?.from || "La Bohème") === from).map(([k, v]) => item(k, v)) }))];
const FOLDER = "/Documents/Toy Theatre";
const HELP = `“If you love art, folly, or the bright eyes of children, speed to Pollock’s.”
                                    R. L. Stevenson, 1884

A toy theatre is a play in paper: characters and scenery printed on sheets, a penny plain and twopence coloured, with a book of words.  You coloured them, cut them out, and pushed them on from the sides on wires.

THE SHOP
Take a play plain, and colour it yourself, or coloured, and perform it at once.  It goes into Toy Theatre, in Documents, and is saved as you go.

COLOUR
Choose a sheet, choose a paint, and tap whatever is to have it.  A character's colours are the same in every pose.  Crimson lake and Prussian blue make a purple in the saucer; water makes a tint.  Tinsel is for costumes, and glitters on the stage.  Lift Colour takes the paint of whatever you tap.  Change… puts the character in other clothes, and New Character… makes another.
Sheets can be printed, for real scissors.

STAGE
Play performs it all.  The arrows give one cue at a time, so that you can do the voices yourself.
Drag an actor along its wire.  Tap one for its poses, exits and falls.  Bring On and Effects do the rest: red fire, thunder, the trap, the curtain.
With Write It Down ticked, everything you do goes into the book, after the cue just given.  That is how to make a play without writing a word, or to add to one.
Move the mouse about to look round the edges of the scenery.

    Space         play, stop
    →  ←          the next cue, the one before
    R  L  T       red fire, lightning, thunder
    Home          from the beginning
    F             the whole screen (Escape to leave)

BOOK
The play is plain text.  These are all the kinds of line there are:

    Title: The Miller and His Men
    About: A melo-drama
    Character: Grindoff (a miller) | hat plume black, beard full black, coat jacket green
    Dress: Grindoff, disguise | hat hood grey, coat robe grey
    Scene: forest, The forest by night
    GRINDOFF: Words to be spoken.
    GRINDOFF (aside): Words for the audience only.
    GRINDOFF (off stage): Words from behind the scenes.
    [Things to be done; more, at the same time]
    # A note, which is not performed

Scenery: ${Object.keys(SCENES).join(", ")}.

Between brackets, for one character, several with “and”, or all:
    [Grindoff enters left to 40 defying]     left, right, above or by the trap
    [Grindoff goes to centre]     far left, left, centre, right, far right, or 0 to 100
    [Grindoff exits right]  [Grindoff sinks]  [The Fairy flies up]
    [Grindoff ${POSE_NAMES.map((p) => POSES[p].title).join("]  [… ")}]
    [Grindoff turns]  [Grindoff faces left]  [Grindoff falls]  [Grindoff rises]
    [Grindoff comes forward]  [Grindoff goes back]  [Table at 60]
    [Grindoff in disguise]  [Grindoff and Lothair fight]
And for the theatre:
    [Light: ${Object.keys(LIGHTS).join(" / ")}]
    [Music: ${Object.keys(TUNES).join(" / ")}]  [Music stops]
    [${Object.values(EFFECTS).join("]  [")}]
    [${Object.values(SOUNDS).join("]  [")}]
    [Rain]  [Snow]  [Petals]  [Rain stops]  [Wait 2]  [Curtain]  [Curtain rises]

What to wear, separated by commas, each with a colour or two if you like:
${Object.entries(KINDS).map(([k, v]) => `    ${k}: ${v.filter((x) => x !== "none").join(", ")}`).join("\n")}
    also skin, plume, trim, boots, ear2 (the far ear), streak, tip (of the tail), with a colour; small, tall, giant, stout, soft (a softer face), scowling
    or a thing in place of a person: ${Object.keys(THINGS).map((t) => "thing " + t).join(", ")}
Colours: ${Object.keys(PAINTS).join(", ")}; the tinsels ${Object.keys(FOILS).join(", ")}; plain; or #aa3344.`;

export default async function toytheatre(app, file) {
  app.aboutText = "A theatre of paper, a penny plain and twopence coloured, after the toy theatres of the 1800s and Robert Louis Stevenson's essay about them.";
  let play = null, path = null, view = "shop", sheets = [], sheet = 0, undo = [], redo = [];
  const prints = new Prints(), orchestra = new Orchestra(), calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const music = new Var(app.get("music", true)), noises = new Var(app.get("noises", true)), aloud = new Var(app.get("aloud", false)), wires = new Var(app.get("wires", true)), speed = new Var(app.get("speed", 1)), writing = new Var(false);
  let house = app.get("house", "Theatre Royal");
  const keep = (k, v) => () => app.set({ [k]: v.value });

  // -------------------------------------------------------------------------
  // The play, as a file
  // -------------------------------------------------------------------------
  let late = 0;
  const save = async () => {
    clearTimeout(late);
    late = 0;
    if (path && play) await fs.write(path, play.text);
  };
  // Everything that changes a play changes its text.
  function setText(text, { from = null, undoable = true } = {}) {
    if (undoable && play && text !== play.text) {
      undo.push(play.text);
      if (undo.length > 200) undo.shift();
      redo = [];
    }
    play = read(text);
    prints.clear();
    if (from !== "book" && book.text.value !== text) book.text.value = text;
    sheets = sheetsOf(play);
    sheet = clamp(sheet, 0, sheets.length - 1);
    clearTimeout(late);
    late = setTimeout(save, 700);
    tell();
  }
  function back(one, other) {
    if (!one.length) return;
    other.push(play.text);
    const at = cue;
    setText(one.pop(), { undoable: false });
    seek(Math.min(at, play.cues.length), true);
  }
  async function openPlay(p, where = "stage") {
    await save();
    let text;
    try {
      text = await fs.text(p);
    } catch (e) {
      return void alert(`“${fs.stem(p)}” could not be opened.\n\n${e.message}`, { icon: "stop" });
    }
    halt();
    path = p;
    undo = [];
    redo = [];
    sheet = 0;
    play = null;
    writing.value = false;
    setText(text);
    clearTimeout(late);
    late = 0;
    app.set({ last: p });
    seek(0, true);
    go(where);
  }
  async function keepNew(text, title, where) {
    if (!fs.exists(FOLDER)) await fs.mkdir(FOLDER);
    const p = fs.unused(fs.join(FOLDER, title.replace(/[/\\:]/g, "-").slice(0, 60) + ".play"));
    await fs.write(p, text);
    return openPlay(p, where);
  }
  const buy = (p, coloured) => keepNew(withPaint(p.text, {}, coloured), read(p.text).title, coloured ? "stage" : "colour");
  async function newPlay() {
    const name = await askString("What is the play to be called?", { initial: "The Mysterious Stranger", title: "New Play" });
    if (name?.trim()) await keepNew(withTitle(BLANK, name.trim()), name.trim(), "book");
  }

  // -------------------------------------------------------------------------
  // The shop, "dark and smelling of Bibles"
  // -------------------------------------------------------------------------
  const shelf = h("div.tt-shop"), shop = Scroller(shelf), asked = new Set();
  const bill = (p, more, coloured, act) => {
    const c = h("canvas.tt-bill", { width: 600, height: 660, onclick: act });
    c.setAttribute("aria-label", p.title);
    requestAnimationFrame(() => {
      const g = c.getContext("2d");
      g.scale(2, 2);
      drawBill(g, p, more, coloured);
    });
    return c;
  };
  async function showShop() {
    const mine = fs.exists(FOLDER) ? fs.list(FOLDER).filter((m) => fs.ext(m.path) === ".play") : [];
    const kids = [h("div.tt-heading", "In the window")];
    kids.push(h("div.tt-row", PLAYS.map((p) => {
      const r = (p.read ||= read(p.text));
      return h("div.tt-card", bill(r, p, true, () => {
        asked.add(p.id);
        status(asked.size > 2 ? `${SHOPMAN}  (Mr. Smith, to R. L. Stevenson)` : `${r.title}: ${r.scenes.length} scenes, ${[...r.cast.values()].filter((q) => !q.looks[""].thing).length} characters.`);
      }), h("div.row", Button("1d Plain", () => buy(p, false), { tip: "To colour yourself" }), Button("2d Coloured", () => buy(p, true), { tip: "Ready to perform" })));
    })));
    const own = [];
    for (const m of mine.sort((a, b) => (b.time || b.mtime || 0) - (a.time || a.mtime || 0))) {
      const r = read(await fs.text(m.path)), known = PLAYS.find((p) => p.read?.title === r.title);
      own.push(h("div.tt-card", bill(r, known && r.cast.has(known.group[0][0]) ? known : {}, true, () => openPlay(m.path)), h("div.label.tt-name", fs.stem(m.path)), h("div.row", Button("Perform", () => openPlay(m.path)), Button("Colour", () => openPlay(m.path, "colour")))));
    }
    kids.push(h("div.tt-heading", "Your plays"), h("div.tt-row", own, h("div.tt-card.tt-new", Label("A stage, a cast and a scene to start from, and a book to write in."), Button("New Play…", newPlay))));
    if (!app.ended) shelf.replaceChildren(...kids);
  }

  // -------------------------------------------------------------------------
  // Colouring
  // -------------------------------------------------------------------------
  let brush = "crimson", drops = [], sheetAt = [0, 0, 1], tall = false, printed = null, lifting = false;
  const table = Stage((c, w, ht) => {
    const s = sheets[sheet];
    if (!s) return;
    tall = w / ht < 0.95 && !!s.look && !s.look.thing;
    const { w: sw, h: sh } = sheetSize(s, tall), k = Math.min((w - 12) / sw, (ht - 12) / sh), x = (w - sw * k) / 2, y = (ht - sh * k) / 2, key = [prints.version, sheet, tall, k, dpr()].join();
    sheetAt = [x, y, k];
    const g = c.ctx;
    g.fillStyle = "#5a4030";
    g.fillRect(0, 0, w, ht);
    if (printed?.key !== key) {
      const e = document.createElement("canvas");
      e.width = Math.ceil(sw * k * dpr());
      e.height = Math.ceil(sh * k * dpr());
      drawSheet(e.getContext("2d"), play, s, { k: k * dpr(), plate: sheet + 1, tall });
      printed = { key, e };
    }
    g.fillStyle = "#0005";
    g.fillRect(x + 3, y + 4, sw * k, sh * k);
    g.drawImage(printed.e, x, y, sw * k, sh * k);
  }, {
    down(px, py) {
      const part = under(px, py);
      if (part) dab(part);
      return false;
    },
    hover(px, py) {
      const part = px < 0 ? null : under(px, py);
      table.style.cursor = part ? "crosshair" : "";
      if (view === "colour") status(part ? `${sheets[sheet].title}: the ${part}` : "");
    },
  });
  const under = (px, py) => partOf(sheets[sheet], (px - sheetAt[0]) / sheetAt[2], (py - sheetAt[1]) / sheetAt[2], tall);
  const paintWith = (change) => {
    const paint = structuredClone(play.paint), at = cue;
    const coloured = change(paint) ?? play.coloured;
    setText(withPaint(play.text, paint, coloured));
    seek(at, true);
    soon(table);
  };
  function dab(part) {
    const s = sheets[sheet], now = play.paint[s.id]?.[part], was = now !== undefined ? now : play.coloured ? partsOf(s)[part] : null;
    if (lifting) {
      lifting = false;
      choose(was || "plain");
      return;
    }
    const want = brush === "plain" ? null : brush;
    if (was === want) return;
    paintWith((paint) => void ((paint[s.id] ||= {})[part] = want));
    if (s.who && noises.value) noise("brush", 0.4);
  }
  const every = (s, f) => Object.fromEntries(Object.entries(partsOf(s)).map(([k, c]) => [k, f(c) || null]));
  const doSheet = (f) => paintWith((paint) => void (paint[sheets[sheet].id] = every(sheets[sheet], f)));
  const doAll = (yes) => paintWith((paint) => {
    for (const k of Object.keys(paint)) delete paint[k];
    return yes;
  });

  const pot = (value, title, style) => {
    const b = h("button.tt-pot", { title, style, onclick: () => choose(value) });
    b.setAttribute("aria-label", title);
    b.value = value;
    return b;
  };
  const pots = [...Object.entries(PAINTS).map(([k, [name, c]]) => pot(k, name, { background: c })), ...Object.entries(FOILS).map(([k, [name, mid, hi, lo]]) => pot("foil:" + k, name, { background: `repeating-radial-gradient(circle at 30% 30%, ${hi} 0 2px, ${mid} 3px 5px, ${lo} 6px 7px)` })), pot("plain", "Clean Water (washes the paint off)", { background: `linear-gradient(135deg, ${PAPER} 46%, #888 47% 53%, ${PAPER} 54%)` })];
  const saucer = h("button.tt-saucer", { title: "The saucer: paint with what is in it", onclick: () => drops.length && choose(mix(drops)) }), named = h("div.label.tt-brush");
  function choose(v) {
    brush = v;
    lifting = false;
    for (const p of pots) p.classList.toggle("on", p.value === v);
    saucer.classList.toggle("on", v.startsWith("#"));
    if (v.startsWith("#")) saucer.style.background = v;
    named.textContent = v === "plain" ? "Clean Water" : PAINTS[v]?.[0] || FOILS[v.slice(5)]?.[0] || "From the Saucer";
  }
  function drop(c) {
    drops = [...drops, c].slice(-12);
    choose(mix(drops));
    named.textContent = `In the saucer: ${Object.entries(drops.reduce((n, d) => ({ ...n, [d]: (n[d] || 0) + 1 }), {})).map(([k, n]) => `${n > 1 ? n + " " : ""}${k === "water" ? "water" : (PAINTS[k]?.[0] || "colour").toLowerCase()}`).join(", ")}`;
  }
  const which = h("div.tt-which"), change = Button("Change…", () => sheets[sheet]?.who && dress(sheets[sheet]));
  const mixing = h("div.row.tt-mixing", saucer, Button("Add a Drop", () => (brush.startsWith("foil") || brush === "plain" ? status("Tinsel won't mix.  Choose a paint first.") : drop(brush.startsWith("#") ? lastPaint : brush)), { tip: "Put a drop of the chosen paint into the saucer" }), Button("Water", () => drop("water")), Button("Rinse", () => {
    drops = [];
    saucer.style.background = "";
    choose("crimson");
  }));
  let lastPaint = "crimson";
  for (const p of pots) if (PAINTS[p.value]) p.addEventListener("click", () => (lastPaint = p.value));
  const colouring = h("div.tt-colour", h("div.row.tt-bar", which, change, Button("New Character…", () => dress(null)), spring()), table,
    h("div.tt-box", h("div.tt-pots", pots), h("div.tt-side", mixing, named, h("div.row", Button("Lift Colour", () => {
      lifting = true;
      named.textContent = "Tap the colour to lift";
    }), Button("Colour This Sheet", () => doSheet((c) => c), { tip: "As the shop does it, for twopence" })))));

  // ---- the clothes: a new character, or another look for one
  async function dress(s, more = false) {
    const old = s && play.cast.get(s.who), look = s ? structuredClone(s.look) : readLook("hat plume crimson, hair long umber, coat doublet blue, legs boots straw, prop sword"), chosen = look.colors;
    const name = Field(s ? s.who : "", { size: 16 }), about = Field(old?.about || "", { size: 22 }), label = Field(more ? "2d dress" : s?.dress || "", { size: 12 });
    let pose = 0, kind = look.thing ? "thing" : "person";
    const model = Stage((c, w, ht) => {
      const g = c.ctx, f = figure(kind === "thing" ? look : { ...look, thing: undefined }, POSE_NAMES[pose]), k = kind === "thing" ? Math.min(ht / 240, w / 330) : Math.min(ht / 250, w / 250) / Math.max(1, look.size);
      g.fillStyle = PAPER;
      g.fillRect(0, 0, w, ht);
      g.translate(w / 2 - 12, ht - 14);
      g.scale(k, k);
      print(g, f.items, (_, shop) => shop);
    }, { width: 210, height: 230, down: () => {
      pose = (pose + 1) % POSE_NAMES.length;
      soon(model);
      return false;
    } });
    const colors = (part) => Choice([["", "usual"], ...Object.keys(PAINTS).map((k) => [k, k]), ...Object.keys(FOILS).map((k) => ["foil:" + k, k + " tinsel"]), ["plain", "plain"]], chosen[part] === undefined ? "" : chosen[part] || "plain", (v) => {
      if (v === "") delete chosen[part];
      else chosen[part] = v === "plain" ? "" : v;
      soon(model);
    });
    const form = h("div.tt-form"), build = () => {
      const rows = [];
      if (kind === "thing") rows.push(Label("Thing"), Choice(Object.keys(THINGS).map((t) => [t, t]), look.thing, (v) => {
        look.thing = v;
        soon(model);
      }), colors("main"));
      else {
        for (const [part, kinds] of Object.entries(KINDS)) rows.push(Label(part[0].toUpperCase() + part.slice(1)), Choice(kinds.map((k) => [k, k]), look[part], (v) => {
          look[part] = v;
          soon(model);
        }), colors(part));
        for (const part of ["plume", "trim", "boots", "skin", "ear2", "streak", "tip"]) rows.push(Label({ ear2: "Far ear", tip: "Tail tip" }[part] || part[0].toUpperCase() + part.slice(1)), h("span"), colors(part));
        const flag = (text, get, set) => Check(text, get, (v) => {
          set(v);
          soon(model);
        });
        rows.push(Label("Size"), Choice([[0.78, "small"], [1, "usual"], [1.08, "tall"], [1.45, "giant"]], look.size, (v) => {
          look.size = v;
          soon(model);
        }), h("div.row", flag("Stout", look.stout > 1, (v) => (look.stout = v ? 1.28 : 1)), flag("Scowling", look.scowl, (v) => (look.scowl = v)), flag("Soft", !!look.soft, (v) => (look.soft = v))));
      }
      form.replaceChildren(...rows);
    };
    build();
    const type = Choice([["person", "A person"], ["thing", "A thing"]], kind, (v) => {
      kind = v;
      if (v === "thing") look.thing ||= "table";
      build();
      soon(model);
    });
    const any = (list) => list[Math.floor(Math.random() * list.length)];
    const lucky = Button("Surprise Me", () => {
      for (const [part, kinds] of Object.entries(KINDS)) look[part] = any(kinds);
      look.ears = look.tail = Math.random() < 0.2 ? "cat" : "none";
      if (look.ears === "none") look.lock = "none";
      if (["skirt", "gown"].includes(look.legs)) Object.assign(look, { beard: "none", coat: "bodice" });
      for (const part of ["hat", "plume", "hair", "coat", "sash", "legs", "cape", "trim"]) chosen[part] = any(part === "hair" ? ["umber", "black", "gamboge", "grey", "vermilion"] : Object.keys(PAINTS));
      look.scowl = Math.random() < 0.4;
      kind = "person";
      build();
      soon(model);
    });
    const got = await dialog(h("div.tt-dress", col(model, Label("Tap for another pose", { className: "label tt-small" }), lucky), col(
      row(Label(more || (s && s.dress) ? "Who" : "Name"), name), more || s?.dress ? row(Label("Dress"), label) : row(Label("Who is"), about), s ? null : type, Scroller(form))),
    { title: more ? "Another Dress" : s ? "Change the Clothes" : "New Character", buttons: ["Cancel", "OK"], kind: "document", focus: s ? model : name, check: (b) => {
      if (b !== "OK") return true;
      const n = name.value.trim(), taken = [...play.cast.keys()].find((k) => k.toLowerCase() === n.toLowerCase());
      if (!n || /[:|[\];(),]| and /i.test(n)) return alert("A character needs a name, without commas, colons, brackets or “and”.").then(() => false);
      if (taken && taken !== s?.who) return alert(`There is a ${taken} already.`).then(() => false);
      if ((more || s?.dress) && !label.value.trim()) return alert("What is this dress called?  “2d dress” will do.").then(() => false);
      return true;
    } });
    if (got !== "OK" || app.ended) return;
    if (kind === "person") delete look.thing;
    const who = s && (more || s.dress) ? s.who : name.value.trim(), wear = writeLook(look), tag = label.value.trim().toLowerCase(), lines = play.text.split("\n");
    const fresh = more || s?.dress ? `Dress: ${who}, ${tag} | ${wear}` : `Character: ${who}${about.value.trim() ? ` (${about.value.trim().replace(/[()|]/g, "")})` : ""} | ${wear}`;
    const isLine = (l, dressed) => (dressed ? new RegExp(`^\\s*dress\\s*:\\s*${escape(s.who)}\\s*,\\s*${escape(s.dress)}\\s*\\|`, "i") : new RegExp(`^\\s*character\\s*:\\s*${escape(s.who)}\\s*(\\(|\\|)`, "i")).test(l);
    const at = s && !more ? lines.findIndex((l) => isLine(l, s.dress)) : -1;
    if (at >= 0) lines[at] = fresh;
    else {
      const last = lines.findLastIndex((l) => /^\s*(character|dress)\s*:/i.test(l)), first = lines.findIndex((l) => /^\s*scene\s*:/i.test(l));
      lines.splice(last >= 0 ? last + 1 : Math.max(0, first), 0, fresh);
    }
    let text = lines.join("\n");
    if (s && !more && !s.dress && who !== s.who) text = renamed(text, s.who, who);
    setText(text);
    seek(cue, true);
    const i = sheets.findIndex((q) => q.id === paintName(who, more || s?.dress ? tag : ""));
    if (i >= 0) sheet = i;
    showView();
    if (!s) status(`${who} is in the cast.  Bring On, on the Stage, brings them on.`);
  }
  const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const renamed = (text, a, b) => text.split("\n").map((l) => {
    const all = new RegExp(`(?<![\\p{L}\\d])${escape(a)}(?![\\p{L}\\d])`, "giu");
    if (/^\s*\[/.test(l) || /^\s*(dress|colour)\s*:/i.test(l)) return l.replace(all, b);
    return new RegExp(`^\\s*${escape(a)}\\s*(\\(|:)`, "i").test(l) ? l.replace(all, (m, i) => (i < 4 ? (m === m.toUpperCase() ? b.toUpperCase() : b) : m)) : l;
  }).join("\n");

  // -------------------------------------------------------------------------
  // The stage
  // -------------------------------------------------------------------------
  let st = empty(), cue = 0, playing = false, clock = 0, due = 0, fx = [], timed = [], speaking = null, spokeAt = 0, voice = null, lean = 0, leanTo = 0, spots = [], held = null, at = { x: 0, y: 0, k: 1, dpr: 1 }, waiting = null, live = false;
  const stage = Stage((c, w, ht) => {
    if (!play) return;
    const g = c.ctx, narrow = w / ht < 1.24, inner = narrow ? [78, 34, 1084, 776] : [0, 0, HOUSE.w, HOUSE.h], k = Math.min(w / inner[2], ht / inner[3]);
    at = { x: (w - inner[2] * k) / 2 - inner[0] * k, y: (ht - inner[3] * k) / 2 - inner[1] * k, k, dpr: dpr() };
    g.fillStyle = "#1c1412";
    g.fillRect(0, 0, w, ht);
    spots = drawHouse(g, prints, play, st, at, { now: clock, lean, speaking, spokeAt, fx, wires: wires.value, calm, name: house, marks: held?.who ? { [held.who]: true } : null });
  }, {
    down(px, py, e) {
      const who = playing ? null : hit(px, py);
      held = { who, px, py, moved: false, x0: who ? st.actors[who].x : 0, e };
      if (who) soon(stage);
    },
    move(px, py) {
      if (!held) return;
      if (Math.hypot(px - held.px, py - held.py) > 5) held.moved = true;
      if (!held.moved || !held.who || !st.actors[held.who]) return;
      const a = st.actors[held.who], x = clamp(held.x0 + (px - held.px) / at.k / 10, -14, 114);
      if (Math.abs(x - a.x) > 0.8) a.face = x < a.x ? -1 : 1;
      Object.assign(a, { x, mo: null, fixed: false });
      soon(stage);
    },
    up(px, py, e) {
      const was = held;
      held = null;
      soon(stage);
      if (!was || e.type === "pointercancel") return;
      if (!was.moved) return was.who ? actorMenu(was.who, e) : view === "stage" && toggle();
      const a = was.who && st.actors[was.who];
      if (!a) return;
      if (a.x < 3 || a.x > 97) act({ do: "exit", who: was.who, side: a.x < 50 ? "left" : "right" });
      else note({ do: "go", who: was.who, to: a.x });
    },
    hover(px, py) {
      leanTo = px < 0 || calm ? 0 : clamp((px / stage.clientWidth) * 2 - 1, -1, 1);
      stage.style.cursor = !playing && hit(px, py) ? "ew-resize" : "";
    },
    menu(px, py, e) {
      const who = hit(px, py);
      who ? actorMenu(who, e) : popup(effectsMenu(), e);
    },
  });
  const hit = (px, py) => {
    const x = (px - at.x) / at.k, y = (py - at.y) / at.k;
    return [...spots].reverse().find((s) => {
      const wide = (s.look.thing ? 78 : 44) * s.s, high = (s.look.thing ? 120 : 200) * s.s;
      return s.down ? Math.abs(x - s.x) < 170 && y > s.y - 70 && y < s.y + 12 : Math.abs(x - s.x) < wide && y > s.y - high && y < s.y + 12;
    })?.who || null;
  };

  const speaker = h("b"), words = h("span"), caption = h("div.tt-words", { ariaLive: "polite" }, speaker, words);
  const playButton = Button("Play", () => toggle(), { isDefault: true, minWidth: 62 }), scenePick = h("div.tt-scenes");
  const writeCheck = Check("Write It Down", writing, () => status(writing.value ? "What you do on the stage now goes into the book." : ""));
  const controls = h("div.tt-controls", h("div.row", Button("◀", () => goBack(), { tip: "The cue before" }), playButton, Button("▶", () => next(), { tip: "The next cue" })), scenePick, h("div.row.tt-edit", Button("Bring On", (e) => popup(bringMenu(), ...under2(e))), Button("Effects", (e) => popup(effectsMenu(), ...under2(e))), writeCheck), canSpeak() ? Check("Read Aloud", aloud, () => {
    keep("aloud", aloud)();
    if (!aloud.value) hush();
  }) : null);
  const under2 = (e) => {
    const r = (e?.target?.closest?.(".button") || controls).getBoundingClientRect();
    return [r.left, r.top];
  };
  const theatre = h("div.tt-theatre", stage, caption, controls);

  // While a play runs, the words keep the height of the longest so far, so that the stage isn't resized at every line.
  let highest = 0, across = 0;
  function steady() {
    if (!playing || across !== caption.clientWidth) caption.style.minHeight = "";
    if (!playing) return void (across = highest = 0);
    if (across !== caption.clientWidth) (across = caption.clientWidth), (highest = 0);
    if (caption.offsetHeight > highest) caption.style.minHeight = `${(highest = caption.offsetHeight)}px`;
  }
  function showCue() {
    const c = play?.cues[cue - 1];
    caption.classList.toggle("deed", c?.kind !== "speech");
    speaker.textContent = c?.kind === "speech" ? c.who + (c.how ? ` (${c.how})` : "") : "";
    words.textContent = !play ? "" : !c ? `${play.title}.  ${play.about}` : c.kind === "speech" ? c.text : c.kind === "scene" ? `Scene ${c.scene + 1}.  ${play.scenes[c.scene].title}.` : c.acts.map(say).join("; ") + ".";
    playButton.text = playing ? "Stop" : "Play";
    steady();
  }
  function sceneList() {
    const pairs = play.scenes.map((s, i) => [i, `${i + 1}. ${s.title.length > 26 ? s.title.slice(0, 25) + "…" : s.title}`]);
    sceneCombo = Choice(pairs.length ? pairs : [[0, "No scenes"]], Math.max(0, st.number ?? 0), (i) => {
      if (!play.scenes[i]) return;
      const on = playing;
      halt();
      seek(play.scenes[i].cue, true);
      next();
      if (on) start();
    });
    scenePick.replaceChildren(sceneCombo);
  }
  let sceneCombo = null, listed = "";

  // ---- giving the cues
  const loud = () => (noises.value ? 0.7 : 0);
  function hush() {
    voice?.stop();
    voice = null;
  }
  function sounds(acts) {
    for (const a of acts) {
      if (a.do === "sound") noise(a.name, loud());
      if (a.do === "effect") {
        fx.push({ name: a.name, at: clock });
        if (a.name === "explosion") noise("explosion", loud());
      }
      if (a.do === "fight") for (let i = 0; i < 9; i++) timed.push([clock + 0.3 + i * 0.47, () => noise("clash", loud() * 0.8)]);
    }
  }
  const band = () => (music.value ? orchestra.play(st.music) : orchestra.stop());
  // Perform the next cue, as from `from` on the clock.
  function next(from = clock) {
    if (!play || cue >= play.cues.length) {
      if (playing) halt(4);
      return false;
    }
    hush();
    const c = play.cues[cue++];
    live = true;
    waiting = null;
    speaking = null;
    if (c.kind === "scene") fx = [...fx.filter((f) => f.name === "explosion")];
    due = from + perform(play, st, c, from) + (c.kind === "speech" ? 0.35 : 0.1);
    if (c.kind === "scene" && cue === 1 && noises.value) noise("bell", 0.4);
    if (c.kind === "acts") sounds(c.acts);
    band();
    // A direction that is over in a moment neither takes the line away nor brings the band up: it would only flicker.
    const passing = playing && c.kind === "acts" && due - from < 1.6;
    if (!passing) orchestra.quiet(c.kind !== "speech" ? 1 : aloud.value ? 0.4 : /\bsing/i.test(c.how) ? 1 : 0.65);
    if (c.kind === "speech") {
      speaking = c.who;
      spokeAt = clock;
      if (aloud.value) {
        const look = play.cast.get(c.who).looks[""], v = speak(c.text, { lady: ["skirt", "gown"].includes(look.legs), scowl: look.scowl, small: look.size < 0.9, n: [...play.cast.keys()].indexOf(c.who) });
        voice = v;
        if (v) { // go on when it has been said, or when it is clear that nobody is going to say it
          const token = (waiting = {}), limit = clock + 5 + (due - from) * 2.4;
          token.limit = limit;
          v.ended.then(() => {
            if (waiting !== token) return;
            waiting = null;
            due = Math.max(clock + 0.3, due); // (a quick voice doesn't hurry the play)
          });
        }
      }
    }
    if (!passing) showCue();
    if (sceneCombo && st.number !== undefined) sceneCombo.pick(st.number);
    wake();
    return true;
  }
  function start() {
    if (!play?.cues.length) return;
    if (cue >= play.cues.length) seek(0, true);
    playing = true;
    held = null;
    if (cue === 0) due = clock;
    else if (cue && !live) due = clock + 0.4;
    band();
    showCue();
    wake();
  }
  function halt(fade) {
    playing = false;
    waiting = null;
    hush();
    timed = [];
    orchestra.stop(fade);
    speaking = null;
    if (play) showCue();
  }
  const toggle = () => (playing ? halt() : start());
  function seek(n, quiet = false) {
    if (!play) return;
    hush();
    cue = clamp(n, 0, play.cues.length);
    st = stageAt(play, cue);
    fx = [];
    timed = [];
    speaking = null;
    waiting = null;
    live = false;
    due = clock;
    showCue();
    if (st.number !== undefined) sceneCombo?.pick(st.number);
    if (!quiet) band();
    soon(stage);
  }
  function goBack() {
    halt();
    seek(cue - 1, true);
  }

  // ---- doing it yourself
  // `note` writes in the book what has been done; `act` does it as well.
  function note(...acts) {
    if (!writing.value) return;
    const c = play.cues[cue - 1];
    if (!c || !play.scenes.length) return void status("Begin a scene first: press ▶.");
    const now = st;
    setText(insertAfter(play.text, c.end || c.line, `[${acts.map(say).join("; ")}]`));
    cue++; // it has been given already
    st = now;
    showCue();
    status(`Written down: ${acts.map(say).join("; ")}`);
  }
  function act(...acts) {
    if (!st.scene) return void status("The curtain is down.  Press ▶ to begin the scene.");
    for (const a of acts) apply(play, st, a, clock);
    sounds(acts);
    live = true;
    if (acts.some((a) => a.do === "music")) band();
    note(...acts);
    wake();
    soon(stage);
  }
  async function speech(who) {
    const said = await askString(`What does ${who} say?`, { title: who });
    if (!said?.trim() || app.ended) return;
    const c = play.cues[cue - 1], now = st;
    if (!c) return;
    setText(insertAfter(play.text, c.end || c.line, `${who.toUpperCase()}: ${said.trim().replace(/\s+/g, " ")}`));
    st = now;
    next();
  }
  function actorMenu(who, e) {
    const a = st.actors[who], c = play.cast.get(who);
    if (!a || !c) return;
    const thing = !!c.looks[""].thing, pose = new Var(a.pose), others = Object.keys(st.actors).filter((k) => k !== who && !st.actors[k].gone && !play.cast.get(k).looks[""].thing);
    const small = (label, x) => ({ label, command: () => act({ do: "exit", who, side: x }) });
    popup([{ label: who, disabled: true }, "-", ...(thing ? [] : [...POSE_NAMES.map((p) => ({ label: POSES[p].title[0].toUpperCase() + POSES[p].title.slice(1), radio: pose, value: p, command: () => act({ do: "pose", who, pose: p }) })), "-", { label: "Says…", command: () => speech(who) }]),
      { label: "Turns", command: () => act({ do: "face", who, to: 0 }) }, a.row ? { label: "Comes Forward", command: () => act({ do: "row", who, row: 0 }) } : { label: "Goes Back", command: () => act({ do: "row", who, row: 2 }) },
      a.fallen ? { label: "Rises", command: () => act({ do: "fall", who, down: false }) } : { label: "Falls", command: () => act({ do: "fall", who, down: true }) },
      ...(!thing && others.length ? [{ label: "Fights", menu: others.map((k) => ({ label: k, command: () => act({ do: "fight", who: [who, k] }) })) }] : []),
      ...(Object.keys(c.looks).length > 1 ? [{ label: "Dress", menu: Object.keys(c.looks).map((d) => ({ label: d || "1st dress", check: a.dress === d, command: () => act({ do: "dress", who, label: d }) })) }] : []),
      "-", { label: "Goes Off", menu: [small("Left", "left"), small("Right", "right"), small("Down the Trap", "trap"), small("Up Above", "above")] }], e);
  }
  const bringMenu = () => {
    const off = [...play.cast.keys()].filter((k) => !st.actors[k] || st.actors[k].gone);
    const way = (who, label, side, to) => ({ label, command: () => act({ do: "enter", who, side, to }) });
    return [...off.map((who) => ({ label: who, menu: [way(who, "From the Left", "left", 30), way(who, "From the Right", "right", 70), way(who, "Up through the Trap", "trap", 50), way(who, "Down from Above", "above", 50)] })), ...(off.length ? ["-"] : []), { label: "New Character…", command: () => dress(null) }];
  };
  const effectsMenu = () => {
    const light = new Var(st.light), tune = new Var(st.music || "");
    return [...Object.entries(EFFECTS).map(([k, label]) => ({ label, command: () => act({ do: "effect", name: k }) })), "-",
      { label: "Sounds", menu: Object.entries(SOUNDS).map(([k, label]) => ({ label, command: () => act({ do: "sound", name: k }) })) },
      { label: "Music", menu: [...tunes((k, label) => ({ label, radio: tune, value: k, command: () => act({ do: "music", name: k }) })), "-", { label: "Silence", radio: tune, value: "", command: () => act({ do: "music", name: null }) }] },
      { label: "Light", menu: Object.entries(LIGHTS).map(([k, label]) => ({ label, radio: light, value: k, command: () => act({ do: "light", name: k }) })) },
      { label: "Weather", menu: [...Object.entries(WEATHER), [null, "Fine"]].map(([k, label]) => ({ label, check: st.weather === k, command: () => act({ do: "weather", name: k }) })) }, "-",
      { label: st.curtain ? "Curtain Up" : "Curtain Down", command: () => act({ do: "curtain", down: !st.curtain }) }];
  };

  // ---- the clock
  // It keeps real time, however long a device takes over each picture, and stops while the page is put away.
  let frame = 0, last = 0, drawnAt = 0, away = false;
  const putAway = () => (away = true);
  document.addEventListener("visibilitychange", putAway);
  const busy = () => playing || fx.length || timed.length || speaking || Math.abs(leanTo - lean) > 0.01 || (st.sceneAt !== null && st.sceneAt !== undefined && clock - st.sceneAt < 1.6) || (st.curtainAt !== null && st.curtainAt !== undefined && clock - st.curtainAt < 2) || st.weather || Object.values(st.actors).some((a) => where(a, clock).moving || (a.fellAt && clock - a.fellAt < 1));
  function tick(ms) {
    frame = 0;
    if (app.ended || view !== "stage") return;
    const gap = Math.max(0, (ms - last) / 1000 || 0), dt = away || gap > 5 ? 0 : gap, shown = !win.hidden && !document.hidden;
    last = ms;
    away = false;
    clock += dt * (playing || live ? speed.value : 1);
    lean += (leanTo - lean) * Math.min(1, Math.min(dt, 0.1) * 6);
    fx = fx.filter((f) => burning(f, clock));
    for (const t of timed.filter((q) => q[0] <= clock)) t[1]();
    timed = timed.filter((q) => q[0] > clock);
    if (waiting && clock > waiting.limit) waiting = null;
    if (speaking && clock > due && !waiting) {
      speaking = null;
      if (!playing) orchestra.quiet(1); // (or the next cue sees to it)
    }
    // A cue that is given late begins when it was due, so that the lateness doesn't add up over a play; and
    // directions that are over already are passed in one go, but a speech is always seen.
    for (let n = 0; playing && clock >= due && !waiting && n < 8; n++) {
      next(Math.max(due, clock - 1));
      if (play.cues[cue - 1]?.kind !== "acts") break;
    }
    const active = busy();
    if (shown && (active || (!calm && ms - drawnAt > 110))) { // (the footlights flicker when nothing else does)
      drawnAt = ms;
      stage.repaint();
    }
    last = ms;
    cancelAnimationFrame(frame); // (a cue given just now has asked for one already, and one is enough)
    frame = active || !calm ? requestAnimationFrame(tick) : 0;
  }
  function wake() {
    if (frame || view !== "stage") return;
    last = performance.now();
    frame = requestAnimationFrame(tick);
  }

  // -------------------------------------------------------------------------
  // The book of words
  // -------------------------------------------------------------------------
  const book = TextArea("", { wrap: true }), faults = h("div.label.tt-faults");
  let typing = 0;
  book.text.classList.add("tt-text");
  book.text.oninput = () => {
    clearTimeout(typing);
    typing = setTimeout(readBook, 350);
  };
  function readBook() {
    clearTimeout(typing);
    typing = 0;
    if (!play || book.text.value === play.text) return;
    halt();
    setText(book.text.value, { from: "book" });
    seek(Math.min(cue, play.cues.length), true);
  }
  const lineNow = () => book.text.value.slice(0, book.text.selectionStart).split("\n").length;
  function putIn(text) {
    const t = book.text, v = t.value, end = v.indexOf("\n", t.selectionStart), a = end < 0 ? v.length : end, blank = !v.slice(v.lastIndexOf("\n", a - 1) + 1, a).trim();
    t.focus();
    t.setSelectionRange(a, a);
    const more = (blank ? "" : "\n") + text;
    if (!document.execCommand?.("insertText", false, more)) t.setRangeText(more, a, a, "end");
    readBook();
  }
  const cap = (s) => s[0].toUpperCase() + s.slice(1);
  const insertMenu = () => {
    const cast = [...play.cast.keys()], people = cast.filter((k) => !play.cast.get(k).looks[""].thing), line = (label, text) => ({ label, command: () => putIn(text) });
    return [{ label: "Speech", menu: people.map((k) => line(k, k.toUpperCase() + ": ")) }, { label: "Scene", menu: Object.entries(SCENES).map(([k, v]) => line(v[0], `\nScene: ${k}, ${v[0]}`)) },
      { label: "Enters", menu: cast.map((k) => ({ label: k, menu: [line("Left", `[${k} enters left to 35]`), line("Right", `[${k} enters right to 65]`), line("By the Trap", `[${k} enters by the trap to centre]`), line("From Above", `[${k} enters above to centre]`)] })) },
      { label: "Exits", menu: cast.map((k) => ({ label: k, menu: [line("Left", `[${k} exits left]`), line("Right", `[${k} exits right]`), line("Down the Trap", `[${k} sinks]`), line("Up Above", `[${k} flies up]`)] })) },
      { label: "Pose", menu: people.map((k) => ({ label: k, menu: [...POSE_NAMES.map((p) => line(cap(POSES[p].title), `[${k} ${POSES[p].title}]`)), "-", line("Falls", `[${k} falls]`), line("Turns", `[${k} turns]`)] })) }, "-",
      { label: "Effect", menu: Object.values(EFFECTS).map((v) => line(v, `[${v}]`)) }, { label: "Sound", menu: Object.values(SOUNDS).map((v) => line(v, `[${v}]`)) }, { label: "Music", menu: [...tunes((k, v) => line(v, `[Music: ${k}]`)), line("Stops", "[Music stops]")] },
      { label: "Light", menu: Object.entries(LIGHTS).map(([k, v]) => line(v, `[Light: ${k}]`)) }, line("Rain", "[Rain]"), line("Snow", "[Snow]"), line("Curtain", "[Curtain]")];
  };
  faults.onclick = () => {
    const p = play?.problems[0];
    if (!p) return;
    const lines = book.text.value.split("\n"), a = lines.slice(0, p.line - 1).join("\n").length + (p.line > 1 ? 1 : 0);
    book.text.focus();
    book.text.setSelectionRange(a, a + lines[p.line - 1].length);
    book.text.scrollTop = Math.max(0, (p.line / lines.length) * book.text.scrollHeight - book.text.clientHeight / 2);
  };
  const writingRoom = h("div.tt-book", h("div.row.tt-bar", Button("Insert", (e) => {
    const r = e?.target?.closest?.(".button")?.getBoundingClientRect() || writingRoom.getBoundingClientRect();
    popup(insertMenu(), r.left, r.bottom);
  }), Button("New Character…", () => dress(null)), Button("Perform from Here", () => {
    readBook();
    const line = lineNow(), i = play.cues.findLastIndex((c) => c.line <= line);
    go("stage");
    seek(Math.max(0, i), true);
    start();
  }), spring(), Button("Help", () => help())), book, faults);

  // -------------------------------------------------------------------------
  // The window
  // -------------------------------------------------------------------------
  const line = h("div.status"), status = (s) => (line.textContent = s || (view === "shop" ? "Take a play plain, or coloured." : play ? play.title : ""));
  const tabs = [["shop", "Shop"], ["colour", "Colour"], ["stage", "Stage"], ["book", "Book"]].map(([k, label]) => Object.assign(Button(label, () => go(k), { minWidth: 58 }), { view: k }));
  const room = h("div.tt-room", shop, colouring, theatre, writingRoom), tabbar = h("div.row.tt-tabs", tabs);
  const help = () => helpWindow(app, "About Toy Theatre", HELP, win);

  function go(v) {
    if (v !== "shop" && !play) return void status("Choose a play first.");
    if (view === "book" && v !== "book" && typing) readBook();
    if (view === "stage" && v !== "stage") halt();
    view = v;
    showView();
    status("");
  }
  function showView() {
    for (const [k, el] of Object.entries({ shop, colour: colouring, stage: theatre, book: writingRoom })) el.hidden = k !== view;
    for (const t of tabs) {
      t.selected = t.view === view;
      t.disabled = t.view !== "shop" && !play;
      t.setAttribute("aria-pressed", t.view === view);
    }
    if (view === "shop") showShop();
    if (!play) return;
    if (view === "colour") {
      const pick = Choice(sheets.map((s, i) => [i, `${i + 1}. ${s.title}`]), sheet, (i) => {
        sheet = i;
        change.disabled = !sheets[i].who;
        soon(table);
      });
      which.replaceChildren(pick);
      change.disabled = !sheets[sheet]?.who;
      soon(table);
    }
    if (view === "stage") {
      showCue();
      wake();
      soon(stage);
    }
  }
  // Show what the text of the play now says.
  function tell() {
    win.title = play ? `Toy Theatre: ${play.title}` : "Toy Theatre";
    const n = play.problems.length;
    faults.textContent = n ? `Line ${play.problems[0].line}: ${play.problems[0].message}${n > 1 ? `  (and ${n - 1} more)` : ""}` : `${play.scenes.length} scene${play.scenes.length === 1 ? "" : "s"}, ${play.cues.length} cues.  Nothing amiss.`;
    faults.classList.toggle("bad", n > 0);
    const key = JSON.stringify(play.scenes);
    if (key !== listed) {
      listed = key;
      sceneList();
    }
    if (view === "colour") showView();
    else if (view === "stage") soon(stage);
  }

  async function wholeScreen() {
    if (!play) return;
    if (document.fullscreenElement) return void document.exitFullscreen();
    go("stage");
    try {
      await theatre.requestFullscreen({ navigationUI: "hide" });
      theatre.focus();
    } catch {
      win.zoom(); // (an iPhone has no full screen for pages)
    }
  }
  async function printSheets(list) {
    const pages = list.map((s) => {
      const { w, h: ht } = sheetSize(s), c = document.createElement("canvas"), i = sheets.indexOf(s);
      c.width = w * 2;
      c.height = ht * 2;
      drawSheet(c.getContext("2d"), play, s, { k: 2, plate: i + 1 });
      return h("div.tt-print", h("img", { src: c.toDataURL("image/png") }));
    });
    await printPages(pages, { wide: true, margin: "0.4in" });
  }
  async function throwAway() {
    if (!path || !(await confirm(`Put “${play.title}” in the Trash?`, { yes: "Throw Away" }))) return;
    halt();
    clearTimeout(late);
    late = 0;
    const p = path;
    path = play = null;
    app.set({ last: null });
    win.title = "Toy Theatre";
    await fs.trash(p);
    go("shop");
  }
  const toggleItem = (label, v, key, after) => ({ label, check: v, command: () => {
    keep(key, v)();
    after?.();
  } });
  const none = () => !play, typed = () => view === "book" && document.activeElement === book.text;
  const win = app.window({ title: "Toy Theatre", width: 860, height: 720, minWidth: 300, minHeight: 340, menus: [
    ["Play", () => [{ label: "New Play…", accel: "Cmd+N", command: newPlay }, { label: "Open…", accel: "Cmd+O", command: async () => {
      const p = await openFile({ exts: [".play"], dir: fs.exists(FOLDER) ? FOLDER : "/Documents" });
      if (p) openPlay(p);
    } }, { label: "The Shop", command: () => go("shop") }, "-",
    { label: "Rename…", disabled: none(), command: async () => {
      const t = await askString("What is the play to be called?", { initial: play.title });
      if (t?.trim()) setText(withTitle(play.text, t.trim()));
    } }, { label: "Save a Copy…", disabled: none(), command: async () => {
      const p = await saveFile({ initial: play.title + ".play", dir: fs.exists(FOLDER) ? FOLDER : "/Documents" });
      if (p) await fs.write(p, play.text);
    } }, { label: "Throw Away…", disabled: none(), command: throwAway }, "-",
    { label: "Print This Sheet…", disabled: none(), command: () => {
      go("colour");
      printSheets([sheets[sheet]]);
    } }, { label: "Print All the Sheets…", disabled: none(), command: () => printSheets(sheets) }, "-",
    { label: "Name of the Theatre…", command: async () => {
      const n = await askString("What is painted over the stage?", { initial: house });
      if (n === null) return;
      app.set({ house: (house = n.trim()) });
      soon(stage);
    } }]],
    ["Edit", () => [{ label: "Undo", accel: "Cmd+Z", native: true, disabled: !typed() && !undo.length, command: () => (typed() ? document.execCommand("undo") : back(undo, redo)) },
      { label: "Redo", accel: "Shift+Cmd+Z", native: true, disabled: !typed() && !redo.length, command: () => (typed() ? document.execCommand("redo") : back(redo, undo)) }]],
    ["Colour", () => {
      const s = sheets[sheet], person = play && s?.who;
      return [{ label: "New Character…", disabled: none(), command: () => dress(null) }, { label: person ? `Change ${s.title}…` : "Change…", disabled: !person, command: () => dress(s) }, { label: person ? `Another Dress for ${s.who}…` : "Another Dress…", disabled: !person || !!s.look.thing, command: () => dress(s, true) }, "-",
        { label: "Colour This Sheet", disabled: none(), command: () => doSheet((c) => c) }, { label: "Wash This Sheet", disabled: none(), command: () => doSheet(() => null) }, "-",
        { label: "Twopence Coloured (All Sheets)", disabled: none(), command: () => doAll(true) }, { label: "A Penny Plain (All Sheets)", disabled: none(), command: () => doAll(false) }];
    }],
    ["Perform", () => [{ label: playing ? "Stop" : "Play", disabled: none(), command: () => {
      go("stage");
      toggle();
    } }, { label: "Next Cue", disabled: none(), command: () => next() }, { label: "The Cue Before", disabled: none(), command: goBack }, { label: "From the Beginning", disabled: none(), command: again }, { label: "Whole Screen", disabled: none(), command: wholeScreen }, "-",
    toggleItem("Music", music, "music", () => (music.value ? (playing || live) && band() : orchestra.stop())), toggleItem("Noises Off", noises, "noises"), ...(canSpeak() ? [toggleItem("Read Aloud", aloud, "aloud", () => aloud.value || hush())] : []), toggleItem("Show the Wires", wires, "wires", () => soon(stage)), "-",
    ...[[0.7, "Slow"], [1, "Usual Speed"], [1.5, "Fast"]].map(([v, label]) => ({ label, radio: speed, value: v, command: keep("speed", speed) }))]],
    ["Help", () => [{ label: "How to Use the Theatre…", command: help }]],
  ] }, h("div.tt", tabbar, room, line));
  function again() {
    go("stage");
    halt();
    seek(0, true);
    start();
  }
  function key(e, typingNow) {
    if (typingNow || isText(e.target) || e.metaKey || e.ctrlKey || e.altKey || view !== "stage") return;
    const k = e.key.length === 1 ? e.key.toLowerCase() : e.key, pressed = e.target.matches?.("[role=button], [role=checkbox], [role=combobox]");
    if (k === " " && !pressed) toggle();
    else if (k === "ArrowRight") {
      if (playing) halt();
      next();
    } else if (k === "ArrowLeft") goBack();
    else if (k === "Home") seek(0, true);
    else if (k === "r") act({ do: "effect", name: "red fire" });
    else if (k === "l") act({ do: "effect", name: "lightning" });
    else if (k === "t") act({ do: "sound", name: "thunder" });
    else if (k === "f") wholeScreen();
    else return;
    e.preventDefault();
  }
  win.onkey = key;
  win.onclose = async () => {
    if (typing) readBook();
    await save();
    return true;
  };
  app.onEnd(() => {
    document.removeEventListener("visibilitychange", putAway);
    if (late) save();
    halt();
    cancelAnimationFrame(frame);
  });
  tooltip(saucer, "The saucer");
  choose("crimson");
  const from = file || app.get("last");
  if (from && fs.exists(from)) await openPlay(from);
  else showView();
  status("");
}
