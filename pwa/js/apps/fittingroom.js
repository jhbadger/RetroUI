// The Fitting Room: a paper doll in the round.  After ~/fitting-room, whose
// wardrobe, rules and occasions these are; here she is a solid figure, drawn
// with three.js.
//
//   doll-kit.js       her shape and joints, and what cloth is and how it is cut
//   doll-figure.js    her face, hair, hands and poses
//   doll-wardrobe.js  everything she can wear
//   doll-patterns.js  patterns you have drawn, and how they go on cloth
//   doll-designer.js  the window to draw them in
//   doll-rules.js     Style, sets and occasions
//   doll-scene.js     the lights, the mirrors and the places
import * as fs from "../fs.js";
import { Button, Label, List, Slider, Radio, Var, clamp, h, row, spring } from "../ui.js";
import { ColorWell, alert, askString, confirm } from "../dialogs.js";
import { popup } from "../menus.js";
import { activeWindow } from "../windows.js";
import { Choice, helpWindow, toBlob } from "./common.js";
import { BUILDS, EYES, FACES, HAIRS, MOODS, POSES, SKINS, STYLES } from "./doll-figure.js";
import { CLOTHES, DRESSES, HEADINGS, OUTFITS, PATTERNS, UNDER, canPrint, colours, isPrint, printColour } from "./doll-wardrobe.js";
import { designs, newId, oneInk, sample, soundDesign } from "./doll-patterns.js";
import { openDesigner } from "./doll-designer.js";
import { SIZES, hex } from "./doll-kit.js";
import { OCCASIONS, dressed, mark, price, score } from "./doll-rules.js";
import { PLACES, Stage } from "./doll-scene.js";

const HOME = PLACES[0], DYES = ["#fbfaf8", "#c8c8d0", "#6a6a78", "#24222c", "#8a5a34", "#e0c8a0", "#f8d850", "#f09030", "#d82a3a", "#8a1838", "#f8a8c8", "#e85a98", "#c8a8f0", "#6a48a8", "#8ac8f0", "#3a78d0", "#24346a", "#a8e0c8", "#3a9a5a", "#7c8450"];
const FRESH = { build: "Statuesque", sizes: {}, skin: "Fair", eyes: EYES.Brown, hairdo: "Waves", hair: HAIRS.Chestnut, streak: "", face: "Sweet", mood: Object.keys(MOODS)[0], pose: "Relaxed", place: HOME, wear: OUTFITS[0].wear, dyed: {}, prints: {} };
const copy = (x) => JSON.parse(JSON.stringify(x)), pick = (a) => a[Math.floor(Math.random() * a.length)], stars = (n, of = 5) => "★".repeat(n) + "☆".repeat(Math.max(0, of - n));

// A look from the settings may be damaged, or from another version.
function sound(got) {
  const out = { ...copy(FRESH), ...(got || {}) }, one = (k, list) => list.includes(out[k]) || (out[k] = FRESH[k]), hue = (c) => /^#[0-9a-f]{6}$/i.test(c || "");
  one("build", Object.keys(BUILDS));
  one("skin", Object.keys(SKINS));
  one("hairdo", STYLES);
  one("face", Object.keys(FACES));
  one("mood", Object.keys(MOODS));
  one("pose", POSES);
  one("place", PLACES);
  for (const k of ["eyes", "hair"]) if (!hue(out[k])) out[k] = FRESH[k];
  if (!hue(out.streak)) out.streak = "";
  const only = (o, ok) => Object.fromEntries(Object.entries(o || {}).filter(([k, v]) => ok(k, v)));
  out.sizes = only(out.sizes, (k, v) => SIZES[k] && v >= SIZES[k][0] && v <= SIZES[k][1]);
  out.wear = only(out.wear, (s, p) => Object.hasOwn(CLOTHES, p) && CLOTHES[p].slot === s);
  out.dyed = only(out.dyed, (p, c) => Object.hasOwn(CLOTHES, p) && Array.isArray(c) && c.length === 2 && c.every(hue));
  out.prints = only(out.prints, (p, v) => Object.hasOwn(CLOTHES, p) && isPrint(v) && (hue(v[1]) || (v[1] === "" && designs.has(v[0]))));
  return out;
}

const HELP = `Pick a heading on the right, and press things to put them on; press again to take them off.  A dress replaces a top and a skirt.  A swimsuit goes on instead of everything but shoes and accessories, though shorts or a skirt can go over it.  Under Underwear her clothes come off while you choose, and she is never without a plain bra and briefs.

Drag her to turn her round.  The wheel, or two fingers, brings you nearer; then drag up and down as well.  Press something she is wearing to find it in the list.  Press twice to step back again.

THE DYE POT
Main or Trim, and a colour, for the piece picked in the list, if she has it on.  A pattern goes on the main colour, and Print is its own colour.  As It Was has it all back.

YOUR OWN PATTERNS
New Pattern, in the dye pot or under My patterns, opens a window to draw one in, dot by dot, and she wears it as you draw.  A dot you leave clear shows the cloth, so the piece can still be dyed.  What you draw off one edge comes in at the other, so that it joins up.  The pencil takes away dots of its own colour.  The arrow keys slide the whole drawing along.  Picture makes a pattern of a drawing by Paint or Easel, or any other picture: drag over the part you want.  A pattern can repeat, or go just once: on the front of a top or a skirt, the back of a jacket, or one leg of her trousers.  If it is all one colour, Print in the dye pot changes the colour for that piece alone.  Changing a pattern changes everything that has it on.

STYLE
A piece is worth up to three stars (one is worth four).  Every two pieces that share a look are worth a point, each one that doesn't go with them costs a point, and some are better together.  The number beside a piece is what putting it on would do.  Press the Style line to see how it adds up.

OCCASIONS
Somebody wants her somewhere.  What they say stays on the screen while you dress her.  How Do I Look? gets you an answer, and up to five stars: one for each of the four things they asked for, and one for her Style.  It is all in what they say.

KEYS
Left, Right     the headings
Up, Down     try on the next thing
, and .     turn her a little
Space     see her other side
+ and -     nearer, further off
T     a twirl
A     her next pose
E     her next expression
R     a surprise
Return     ask how she looks, for an occasion
Cmd or Ctrl with Z, S, P     undo, save this look, save a picture`;

export default async function fittingroom(app) {
  app.aboutText = "A paper doll in the round, with a wardrobe to go through and places to go.\n\nHer clothes, and the rules of Style, are The Fitting Room's.  Drawn with three.js.";
  for (const d of app.get("designs") || []) {
    const ok = soundDesign(d);
    if (ok && !designs.has(ok.id)) designs.set(ok.id, ok);
  }
  const look = sound(app.get("look")), past = [], calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let section = 0, chosen = null, going = null, answered = null, away = false, stage = null, drawing = 0, saving = 0;
  const SECTIONS = [...HEADINGS.map(([key, name]) => ({ key, name, clothes: Object.values(CLOTHES).filter((c) => c.heading === key) })), { key: "outfits", name: "Whole outfits" }, { key: "looks", name: "My saved looks" }, { key: "patterns", name: "My patterns" }, { key: "hairdo", name: "Her hair" }, { key: "face_", name: "Her face" }, { key: "figure", name: "Her figure" }, { key: "occasions", name: "Occasions" }];

  // ---------------------------------------------------------------- the window
  const host = h("div.fr-view", { tabIndex: 0, role: "img" }), bubble = h("div.fr-ask", { hidden: true, ariaLive: "polite" }), panel = h("div.fr-panel.col"), body = h("div.fr-body.col"), status = h("button.plain.status.fr-status", { title: "How it adds up", onclick: () => explain() });
  const sections = Choice(SECTIONS.map((s, i) => [i, s.name]), 0, (i) => show(i)), pose = Choice(POSES.map((p) => [p, p]), look.pose, (p) => setPose(p)), place = Choice(PLACES.map((p) => [p, p]), look.place, (p) => setPlace(p));
  panel.append(row(Button("◀", () => show(section - 1), { tip: "The heading before", width: 34 }), h("div.fr-wide", sections), Button("▶", () => show(section + 1), { tip: "The next heading", width: 34 })), body, status);
  const bar = h("div.row.fr-bar", Button("↺", () => turn(-0.5), { tip: "Turn her", width: 34 }), Button("↻", () => turn(0.5), { tip: "Turn her", width: 34 }), Button("Twirl", () => twirl()), pose, place, spring(), Button("−", () => nearer(1 / 1.4), { tip: "Further off", width: 34 }), Button("+", () => nearer(1.4), { tip: "Nearer", width: 34 }));
  const win = app.window({ title: "Fitting Room", width: 940, height: 680, minWidth: 300, minHeight: 360, menus: [
    ["File", () => [{ label: "Save This Look…", command: keep, accel: "Cmd+S" }, { label: "Save a Picture", command: snap, accel: "Cmd+P" }, "-", { label: "How It Works", command: () => helpWindow(app, "The Fitting Room", HELP, win) }, "-", { label: "Close", command: () => win.close(), accel: "Cmd+W" }]],
    ["Edit", () => [{ label: "Undo", command: undo, accel: "Cmd+Z", disabled: !past.length }, "-", { label: "Surprise Me", command: surprise }, { label: "New Pattern…", command: () => newPattern() }, { label: "Dyes as They Were", command: () => change((l) => Object.assign(l, { dyed: {}, prints: {} })) }, { label: "Take Everything Off", command: () => change((l) => (l.wear = {})) }]],
    ["Doll", () => [{ label: "Pose", menu: POSES.map((p) => ({ label: p, radio: p === look.pose, command: () => setPose(p) })) }, { label: "Expression", menu: Object.keys(MOODS).map((m) => ({ label: m, radio: m === look.mood, command: () => change((l) => (l.mood = m)) })) },
      { label: "Place", menu: PLACES.map((p) => ({ label: p, radio: p === look.place, command: () => setPlace(p) })) }, "-", { label: "Twirl", command: twirl }, { label: "Her Other Side", command: around }]],
    ["Outfits", () => [...OUTFITS.map((o) => ({ label: o.name, command: () => putAll(o.wear, o.wig) }))]],
    ["Occasions", () => [...OCCASIONS.map((o) => ({ label: `${o.name}   ${best(o) ? stars(best(o)) : ""}`, radio: o === going, command: () => invite(o) })), "-", { label: "How Do I Look?", command: ask, disabled: !going }, { label: "Stay In", command: () => invite(null), disabled: !going }]],
  ] }, h("div.fill.fr", h("div.fr-stage", bubble, host, bar), panel));

  try {
    stage = new Stage(host, { calm });
  } catch (e) {
    console.error(e);
    app.onEnd(() => clearTimeout(saving));
    await alert("The Fitting Room draws her in 3D, and this browser can't just now.  (It needs WebGL, which may be switched off in its settings.)", { icon: "stop" });
    return app.end();
  }
  stage.asleep = () => activeWindow() !== win;
  stage.renderer.domElement.addEventListener("webglcontextlost", (e) => e.preventDefault());
  const fit = new ResizeObserver(() => stage.resize(host.clientWidth, host.clientHeight));
  app.onEnd(() => {
    fit.disconnect();
    cancelAnimationFrame(drawing);
    clearTimeout(saving);
    app.set({ look });
    stage.dispose();
  });

  // ----------------------------------------------------------------- changing
  const best = (o) => (app.get("stars") || {})[o.name] || 0;
  // She changes in the fitting room, and goes out when she has enough on.
  const choosing = () => SECTIONS[section].key === "under"; // her clothes come off while you look at her underwear
  const where = () => (choosing() ? HOME : going && !away ? HOME : dressed(look.wear) ? (going ? going.place : look.place) : HOME);
  const seen = () => (choosing() ? Object.fromEntries(Object.entries(look.wear).filter(([s]) => !["top", "bottom", "outer", "swim", "legs", "warmers", "shoes", "bag"].includes(s))) : look.wear);
  const beneath = (wear) => (wear.swim ? {} : Object.fromEntries(UNDER.filter((s) => look.wear[s]).map((s) => [s, look.wear[s]])));
  function change(fn, { undoable = true, redo = true } = {}) {
    if (undoable) {
      past.push(JSON.stringify(look));
      if (past.length > 100) past.shift();
    }
    fn(look);
    if (going && undoable && (away || answered)) [away, answered] = [false, null];
    clearTimeout(saving);
    saving = setTimeout(() => app.set({ look }), 600);
    if (redo) refresh();
    draw();
  }
  function draw() {
    cancelAnimationFrame(drawing);
    drawing = requestAnimationFrame(() => (drawing = requestAnimationFrame(() => {
      stage.go(where());
      if (going) place.pick(where());
      stage.dress({ ...look, wear: seen(), place: where() });
      host.setAttribute("aria-label", `The doll, wearing: ${Object.values(seen()).map((p) => CLOTHES[p].name).join("; ") || "a plain white bra and briefs"}`);
    })));
  }
  function undo() {
    if (!past.length) return;
    const was = JSON.parse(past.pop());
    change((l) => Object.assign(l, sound(was)), { undoable: false }); // (a pattern may have been thrown away since)
    pose.pick(look.pose);
    place.pick(look.place);
  }
  function wearing(key, wear = look.wear) { // what she'd have on, with this put on or taken off
    const w = { ...wear }, { slot } = CLOTHES[key];
    if (slot === "bra" && w.cami) { // it would go on where nobody could see it
      delete w.cami;
      delete w.bra;
    }
    if (w[slot] === key) {
      delete w[slot];
      return w;
    }
    if (slot === "bottom" && DRESSES.has(w.top)) delete w.top;
    if (slot === "top") {
      delete w.swim;
      if (DRESSES.has(key)) delete w.bottom;
    }
    if (slot === "swim") for (const s of ["top", "bottom", "outer", "legs", "warmers", ...UNDER]) delete w[s];
    if (UNDER.includes(slot)) delete w.swim;
    w[slot] = key;
    return w;
  }
  const wearIt = (key) => {
    chosen = key;
    change((l) => (l.wear = wearing(key)));
  };
  const putAll = (wear, wig = {}) => change((l) => {
    chosen = null;
    Object.assign(l, wig);
    l.wear = { ...beneath(wear), ...wear };
    for (const p of Object.values(wear)) {
      delete l.dyed[p];
      delete l.prints[p];
    }
  });
  function surprise() {
    const all = Object.values(CLOTHES).filter((c) => c.heading !== "night" && c.quality > 0), tag = pick(["cute", "cool", "elegant", "sporty", "casual", "bold", "cosplay", "cute"]);
    const one = (heading, ok = () => true) => {
      const list = all.filter((c) => c.heading === heading && ok(c)), right = list.filter((c) => c.tags.includes(tag));
      return pick(right.length ? right : list);
    };
    let wear = {};
    const on = (c) => c && (wear = wearing(c.key, wear));
    if (Math.random() < 0.4) on(one("dress"));
    else {
      on(one("top"));
      on(one("bottom"));
    }
    on(one("shoes"));
    for (const [what, odds] of [["outer", 0.28], ["legs", 0.35], ["hair", 0.6], ["extras", 0.5], ["jewels", 0.7], ["makeup", 0.4]]) if (Math.random() < odds) on(one(what));
    chosen = null;
    change((l) => {
      l.wear = { ...beneath(wear), ...wear };
      l.mood = Object.keys(MOODS)[Math.floor(Math.random() * 2)];
      if (Math.random() < 0.3) l.hairdo = pick(STYLES);
    });
    twirl();
  }
  function setPose(p) {
    pose.pick(p);
    change((l) => (l.pose = p));
    if (p === "Twirl") twirl();
  }
  function setPlace(p) {
    place.pick(p);
    if (going) invite(null);
    change((l) => (l.place = p));
    if (p !== HOME && !dressed(look.wear)) say("She'll go when she has something on.");
  }
  const turn = (by) => stage.turn((stage.turnTo ?? stage.yaw) + by), around = () => turn(Math.PI), twirl = () => stage.doTwirl(), nearer = (by) => stage.look(stage.zoomTo * by);

  // -------------------------------------------------------------- saved things
  async function keep() {
    const name = (await askString("What shall this look be called?", { title: "Save This Look", initial: `Look ${(app.get("looks") || []).length + 1}` }))?.trim();
    if (!name) return;
    const looks = (app.get("looks") || []).filter((l) => l.name !== name);
    app.set({ looks: [...looks, { name, look: copy(look) }] });
    if (SECTIONS[section].key === "looks") refresh();
    say(`Saved.  “${name}” is under My saved looks.`);
  }
  async function snap() {
    const w = clamp(stage.w * 2, 900, 2000), path = fs.unused("/Pictures/Fitting Room.png");
    await fs.write(path, await toBlob(stage.picture(Math.round(w), Math.round((w * stage.h) / stage.w))));
    say(`Saved in Pictures, as ${fs.base(path)}.`);
  }

  // -------------------------------------------------------------- your patterns
  const designers = new Map(); // the designer's windows, by the pattern
  let marked = null, target = null;
  const keepDesigns = () => app.set({ designs: [...designs.values()] });
  const wornCloth = () => Object.values(look.wear).filter(canPrint);
  // What a pattern would be put on: what is picked in the list, or her top.
  const onto = () => [target, chosen, look.wear.top, look.wear.swim, look.wear.bottom, ...wornCloth()].find((p) => p && look.wear[CLOTHES[p].slot] === p && canPrint(p)) || null;
  const wears = (id) => Object.keys(look.prints).find((p) => look.prints[p][0] === id && look.wear[CLOTHES[p].slot] === p);
  const putOn = (id, p) => p && change((l) => (l.prints[p] = [id, ""]));
  function newPattern(p = onto(), from = null) {
    const names = [...designs.values()].map((d) => d.name);
    let n = 1;
    while (names.includes(`Pattern ${n}`)) n++;
    const d = from ? { ...copy(from), id: newId(), name: `${from.name} copy`.slice(0, 60) } : { id: newId(), name: `Pattern ${n}`, w: 16, h: 16, inks: [], dots: ".".repeat(256), how: "rows", size: 10 };
    designs.set(d.id, d);
    marked = d.id;
    const was = p && look.prints[p];
    if (p) putOn(d.id, p);
    else refresh();
    draw1(d, () => was && look.wear[CLOTHES[p].slot] === p && !look.prints[p] && (look.prints[p] = was));
  }
  function draw1(d, unused = () => {}) {
    if (designers.has(d.id)) return designers.get(d.id).activate();
    designers.set(d.id, openDesigner(app, win, d, { dyes: DYES, ground: () => {
      const p = wears(d.id);
      return p ? hex(colours(look, p)[0]) : 0xffffff;
    }, changed: () => {
      if (!designs.has(d.id)) return;
      keepDesigns();
      if (app.ended) return;
      refresh();
      if (wears(d.id)) draw();
    }, done: () => {
      designers.delete(d.id);
      if (designs.has(d.id) && !d.inks.length) drop(d.id, unused); // nothing was drawn
    } }));
  }
  function drop(id, then = () => {}) {
    designs.delete(id);
    designers.get(id)?.destroy();
    for (const p of Object.keys(look.prints)) if (look.prints[p][0] === id) delete look.prints[p];
    then();
    app.set({ look, designs: [...designs.values()] });
    if (app.ended) return;
    refresh();
    draw();
  }
  async function binDesign(d) {
    const using = (app.get("looks") || []).filter((l) => Object.values(l.look?.prints || {}).some((v) => v?.[0] === d.id)).length;
    if (await confirm(`Throw “${d.name}” away?  Whatever has it on goes back to how it came.${using ? `  It is in ${using === 1 ? "a look" : `${using} looks`} you saved.` : ""}`, { yes: "Throw Away" })) drop(d.id);
  }

  let hush = 0;
  function say(text) { // for a moment, where her Style is
    status.textContent = text;
    clearTimeout(hush);
    hush = setTimeout(tell, 3200);
  }
  app.onEnd(() => clearTimeout(hush));
  function tell() {
    const s = score(look.wear), $ = price(look.wear);
    status.textContent = Object.keys(look.wear).length ? `Style ${s.total}${s.theme ? ` (${s.theme})` : ""}   $${$.toLocaleString("en-US")}` : "Nothing on yet";
  }
  const explain = () => {
    const s = score(look.wear);
    alert(s.lines.length ? `Style ${s.total}${s.theme ? `, and the look is ${s.theme}` : ""}\n\n${s.lines.map(([what, n]) => `${n > 0 ? "+" : "−"}${Math.abs(n)}   ${what}`).join("\n")}${s.odd.length ? `\n\nNot ${s.theme}:\n${s.odd.map((p) => CLOTHES[p].name).join("\n")}` : ""}` : "Put something on her, and this will say how it adds up.");
  };

  // ---------------------------------------------------------------- occasions
  function invite(o) {
    [going, answered, away] = [o, null, false];
    if (o) place.pick(HOME);
    else place.pick(look.place);
    ring();
    if (SECTIONS[section].key === "occasions") refresh();
    draw();
  }
  function ask() {
    if (!going) return;
    if (!dressed(look.wear)) return say("She'd better put something on first.");
    answered = mark(going, look);
    away = true;
    if (answered.stars > best(going)) app.set({ stars: { ...(app.get("stars") || {}), [going.name]: answered.stars } });
    ring();
    if (SECTIONS[section].key === "occasions") refresh();
    draw();
    if (answered.stars === 5) twirl();
  }
  function ring() {
    bubble.hidden = !going;
    bubble.parentNode.classList.toggle("going", !!going);
    if (!going) return;
    const o = going, a = answered, wishes = [...o.wishes.map((w) => w[0]), `Style ${o.style} or more`];
    bubble.replaceChildren(...[h("div.fr-who", h("b", o.name), ` · ${o.who}`, a && h("span.fr-stars", { ariaLabel: `${a.stars} stars out of 5` }, stars(a.stars))), h("div", a ? a.said : o.ask), a && h("div.fr-wishes", wishes.map((w, i) => h(a.met[i] ? "span.met" : "span", `${a.met[i] ? "★" : "☆"} ${w}`))),
      h("div.row", a ? Button("Change Something", () => {
        [away, answered] = [false, null];
        ring();
        draw();
      }) : Button("How Do I Look?", ask, { isDefault: true }), Button(a ? "Done" : "Not Now", () => invite(null)))].filter(Boolean));
  }

  // --------------------------------------------------------- the right-hand side
  let list = null, pot = null;
  function show(i) {
    const was = choosing();
    section = (i + SECTIONS.length) % SECTIONS.length;
    sections.pick(section);
    list = pot = target = null;
    refresh();
    if (was !== choosing()) draw();
  }
  const chip = (c, label, on, act) => h("button.fr-chip" + (on ? ".on" : ""), { title: label, ariaLabel: label, ariaPressed: on, style: { background: c }, onclick: act });
  const chips = (pairs, value, set) => h("div.fr-chips", pairs.map(([label, c]) => chip(c, label, c === value, () => set(c))));
  const change1 = (k) => (v) => change((l) => (l[k] = v));
  const labelled = (text, ...kids) => [h("div.label.fr-label", text), ...kids];
  const PANES = {
    outfits: () => simple(OUTFITS, (o) => [o.name, `Style ${score(o.wear).total}`], (o) => putAll(o.wear, o.wig), (o) => Object.keys(look.wear).filter((s) => !UNDER.includes(s)).length === Object.keys(o.wear).length && Object.entries(o.wear).every(([s, p]) => look.wear[s] === p)),
    looks: () => {
      const looks = app.get("looks") || [];
      if (!looks.length) return [h("div.fr-note", "There are none yet.  Save This Look, in the File menu, keeps what she has on, her hair and face, and where she is."), h("div.row", Button("Save This Look…", keep))];
      const wear1 = (l) => {
        change((now) => Object.assign(now, sound(copy(l.look))));
        pose.pick(look.pose);
        place.pick(look.place);
      }, bin = async (l) => {
        if (await confirm(`Throw “${l.name}” away?`, { yes: "Throw Away" })) {
          app.set({ looks: (app.get("looks") || []).filter((x) => x.name !== l.name) });
          refresh();
        }
      };
      return [...simple(looks, (l) => [l.name, `Style ${score(sound(l.look).wear).total}`], wear1, () => false, (e, l) => popup([{ label: "Wear", command: () => wear1(l) }, { label: "Throw Away…", command: () => bin(l) }], e)), h("div.row", Button("Save This Look…", keep), Button("Throw Away…", () => {
        const l = looks[list.index];
        if (l) bin(l);
        else say("Pick one in the list first.");
      }))];
    },
    patterns: () => {
      const all = [...designs.values()], p = onto(), at = () => designs.get(marked), pieces = wornCloth();
      if (!at()) marked = p && designs.has(look.prints[p]?.[0]) ? look.prints[p][0] : null;
      const need = (fn) => () => (at() ? fn(at()) : say("Pick one in the list first."));
      const items = all.length ? simple(all, (d) => [d.name, wears(d.id) ? "on" : "", null, dab(d)], (d) => {
        marked = d.id;
        if (p) putOn(d.id, p);
        else say("Put something on her, and it can have a pattern.");
      }, (d) => !!p && look.prints[p]?.[0] === d.id, (e, d) => popup([{ label: "Change…", command: () => draw1(d) }, { label: "Make a Copy…", command: () => newPattern(p, d) }, { label: "Throw Away…", command: () => binDesign(d) }], e)) : [h("div.fr-note", "There are none yet.  New Pattern opens a window to draw one in, or to make one from a picture by Paint or Easel.")];
      if (all.length) list.index = all.indexOf(at());
      return [p && Label("Put it on"), p && row(h("div.fr-wide", Choice(pieces.map((q) => [q, CLOTHES[q].name]), p, (q) => {
        target = q;
        marked = null;
        refresh();
      }))), ...items, h("div.row", Button("New Pattern…", () => newPattern()), all.length > 0 && Button("Change…", need(draw1)), p && Button("Take It Off", () => change((l) => delete l.prints[p]), { disabled: !look.prints[p] })),
        all.length > 0 && h("div.row", Button("Make a Copy…", need((d) => newPattern(p, d))), Button("Throw Away…", need(binDesign)))].filter(Boolean);
    },
    occasions: () => simple(OCCASIONS, (o) => [o.name, best(o) ? stars(best(o)) : "", `${o.who}, ${o.place.toLowerCase()}`], (o) => invite(o), (o) => o === going),
    hairdo: () => [...labelled("Style", row(Choice(STYLES.map((s) => [s, s]), look.hairdo, change1("hairdo")))), ...labelled("Colour", chips(Object.entries(HAIRS), look.hair, change1("hair")), row(ColorWell(look.hair, change1("hair")), Label("Any colour you like"))),
      ...labelled("A streak in her fringe", chips([...DYES.slice(6, 19)].map((c) => [c, c]), look.streak, change1("streak")), row(ColorWell(look.streak, change1("streak"), true), Button("None", () => change1("streak")(""))))],
    face_: () => [...labelled("Face", row(Choice(Object.keys(FACES).map((f) => [f, f]), look.face, change1("face")))), ...labelled("Expression", row(Choice(Object.keys(MOODS).map((m) => [m, m]), look.mood, change1("mood")))), ...labelled("Eyes", chips(Object.entries(EYES), look.eyes, change1("eyes")), row(ColorWell(look.eyes, change1("eyes")), Label("Any colour you like"))),
      ...labelled("Skin", h("div.fr-chips", Object.entries(SKINS).map(([n, c]) => chip(c, n, n === look.skin, () => change1("skin")(n))))), row(Button("Look Closer", () => stage.look(3.4, 0)), Button("Step Back", () => stage.look(1, 0)))],
    figure: () => {
      const size = (k) => look.sizes[k] ?? BUILDS[look.build][k], slide = (k, name, { step = 0.5, say = (v) => `${v}″` } = {}) => {
        const [min, max] = SIZES[k], at = h("span.fr-inch", say(size(k)));
        let wait = 0, first = true;
        return h("div.fr-size", Label(name), Slider({ min, max, step, page: 1, value: size(k), onchange: (v) => {
          at.textContent = say(v);
          clearTimeout(wait);
          wait = setTimeout(() => {
            if (!app.ended) change((l) => (l.sizes = { ...l.sizes, [k]: v }), { undoable: first, redo: false });
            first = false;
          }, 90);
        } }), at);
      };
      return [...labelled("Build", row(Choice(Object.keys(BUILDS).map((b) => [b, b]), look.build, (b) => change((l) => Object.assign(l, { build: b, sizes: {} }))))), slide("bust", "Bust"), slide("waist", "Waist"), slide("hips", "Hips"), slide("rear", "Rear", { step: 0.25, say: (v) => `${v > 0 ? "+" : v < 0 ? "−" : ""}${Math.abs(v)}″` }), h("div.fr-note", "Her clothes are cut to fit, whatever her size.")];
    },
  };
  function dab(d) { // what a pattern looks like, in the list
    const c = sample(d, 24, 24, { wide: Math.max(8, d.size * 1.4), ground: under(d) });
    c.className = "fr-dab";
    return c;
  }
  const under = (d) => (d.inks.length && d.inks.every((c) => [1, 3, 5].reduce((s, i) => s + parseInt(c.slice(i, i + 2), 16), 0) > 600) ? 0x8a8a98 : 0xffffff); // white shows on grey
  function simple(items, text, act, on, menu) {
    list = List(items, { onselect: act, oncontext: menu, render: (it) => {
      const [name, right, small, first] = text(it);
      return h("div.fr-row" + (on(it) ? ".worn" : ""), first, h("span.fr-name", name, small && h("small", small)), right && h("span.fr-worth", right));
    } });
    list.classList.add("fill");
    list.index = items.findIndex(on);
    return [list];
  }
  function pieces(clothes) {
    const now = score(look.wear).total;
    const render = (c) => {
      const worn = look.wear[c.slot] === c.key, [c1, c2] = colours(look, c.key), n = score(wearing(c.key)).total - now;
      return h("div.fr-row" + (worn ? ".worn" : ""), { title: `${c.name}\n${c.tags.join(", ")}\n$${c.price}` }, h("i.fr-dab", { style: { background: `linear-gradient(135deg, ${c1} 58%, ${c2} 58%)` } }), h("span.fr-name", c.name), h("span.fr-worth", `${"★".repeat(c.quality)} ${worn ? "on" : (n > 0 ? "+" : n < 0 ? "−" : "±") + Math.abs(n)}`));
    };
    if (!list) {
      list = List([], { onselect: (c) => wearIt(c.key), render });
      list.classList.add("fill");
      pot = h("div.fr-pot");
      body.replaceChildren(list, pot);
    }
    const again = list.items.length > 0;
    if (again) { // only what it says has changed: keep the rows, and the place in the list
      [...list.list.children].forEach((r, i) => r.replaceChildren(render(clothes[i])));
    } else list.setItems(clothes);
    if (!chosen || CLOTHES[chosen].heading !== SECTIONS[section].key || look.wear[CLOTHES[chosen].slot] !== chosen) chosen = clothes.find((c) => look.wear[c.slot] === c.key)?.key || (clothes.some((c) => c.key === chosen) ? chosen : null);
    const at = clothes.findIndex((c) => c.key === chosen);
    if (list.index !== at) list.index = at;
    dyePot();
  }
  const which = new Var("main");
  which.watch(() => pot && dyePot());
  function dyePot() {
    const p = chosen && look.wear[CLOTHES[chosen].slot] === chosen ? chosen : null;
    if (!p) return void pot.replaceChildren(h("div.fr-note", "Put something on, and you can dye it."));
    const print = look.prints[p], mine = print && designs.get(print[0]), tinted = print && (!mine || oneInk(mine)), mode = which.value === "print" && !tinted ? "main" : which.value, [c1, c2] = colours(look, p), value = mode === "main" ? c1 : mode === "trim" ? c2 : print[1] || mine.inks[0];
    const dye = (c) => change((l) => {
      if (mode === "print") l.prints[p] = [l.prints[p][0], c];
      else l.dyed[p] = mode === "main" ? [c, c2] : [c1, c];
    });
    const own = "As it came";
    pot.replaceChildren(row(Radio("Main", which, "main"), Radio("Trim", which, "trim"), tinted && Radio("Print", which, "print")), h("div.fr-chips", DYES.map((c) => chip(c, `Dye it ${c}`, c === value, () => dye(c))), h("span.fr-more", ColorWell(value, dye))),
      row(canPrint(p) && Choice([...[own, ...Object.keys(PATTERNS)].map((n) => [n, n]), ...[...designs.values()].map((d) => [d.id, d.name]), ["", "New Pattern…"]], print ? print[0] : own, (n) => {
        if (n === "") return newPattern(p);
        change((l) => {
          if (n === own) delete l.prints[p];
          else l.prints[p] = [n, designs.has(n) ? "" : printColour(l, p)];
        });
      }), mine && Button("Change…", () => draw1(mine)), spring(), Button("As It Was", () => change((l) => {
        delete l.dyed[p];
        delete l.prints[p];
      }), { disabled: !look.dyed[p] && !print })));
  }
  function refresh() {
    const s = SECTIONS[section];
    if (s.clothes) pieces(s.clothes);
    else body.replaceChildren(...PANES[s.key]());
    tell();
    if (going) ring();
    for (const w of designers.values()) w.repaint(); // (the cloth may have been dyed)
  }

  // ------------------------------------------------------------- hands on her
  const fingers = new Map();
  let far = 0, last = 0, moved = 0, tapped = 0;
  const apart = () => {
    const [a, b] = [...fingers.values()];
    return Math.hypot(a.x - b.x, a.y - b.y);
  };
  host.addEventListener("pointerdown", (e) => {
    if (e.button) return;
    host.focus({ preventScroll: true });
    host.setPointerCapture(e.pointerId);
    fingers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (fingers.size === 1) [moved, last] = [0, performance.now()];
    if (fingers.size === 2) far = apart();
  });
  host.addEventListener("pointermove", (e) => {
    const f = fingers.get(e.pointerId);
    if (!f) return;
    const dx = e.clientX - f.x, dy = e.clientY - f.y;
    [f.x, f.y] = [e.clientX, e.clientY];
    if (fingers.size === 2) {
      const now = apart();
      if (far > 0) stage.look((stage.zoomTo * now) / far);
      far = now;
      moved = 99;
      return;
    }
    moved += Math.abs(dx) + Math.abs(dy);
    if (moved < 5) return;
    const t = performance.now();
    stage.push((dx / stage.w) * 5.4, (t - last) / 1000);
    last = t;
    if (stage.zoomTo > 1.02) stage.look(stage.zoomTo, stage.up + (dy / stage.h) * (232 / stage.zoomTo));
    else stage.look(1, 0, stage.tilt + (dy / stage.h) * 0.8);
  });
  const lift = (e) => {
    if (!fingers.delete(e.pointerId) || fingers.size) return;
    if (performance.now() - last > 90) stage.spin = 0;
    stage.release();
    if (e.type !== "pointerup" || moved >= 5) return;
    const now = performance.now();
    if (now - tapped < 350) return void stage.look(1, 0, 0);
    tapped = now;
    const r = host.getBoundingClientRect(), p = stage.pick(((e.clientX - r.left) * stage.w) / r.width, ((e.clientY - r.top) * stage.h) / r.height);
    if (!p) return;
    if (p === "hair" || p === "skin") return void show(SECTIONS.findIndex((s) => s.key === (p === "hair" ? "hairdo" : "face_")));
    if (!CLOTHES[p]) return;
    chosen = p;
    show(SECTIONS.findIndex((s) => s.key === CLOTHES[p].heading));
  };
  host.addEventListener("pointerup", lift);
  host.addEventListener("pointercancel", lift);
  host.addEventListener("wheel", (e) => {
    e.preventDefault();
    stage.look(stage.zoomTo * Math.exp(-clamp(e.deltaY, -60, 60) * 0.006));
  }, { passive: false });
  host.oncontextmenu = (e) => {
    e.preventDefault();
    popup([{ label: "Twirl", command: twirl }, { label: "Her Other Side", command: around }, "-", { label: "Surprise Me", command: surprise }, { label: "Save This Look…", command: keep }, { label: "Save a Picture", command: snap }], e);
  };
  const after = (all, now) => all[(all.indexOf(now) + 1) % all.length], step = (by) => {
    if (list) list.select(clamp(list.index + by, 0, list.items.length - 1));
  };
  win.onkey = (e, typing) => {
    if (typing || e.metaKey || e.ctrlKey || e.altKey || e.defaultPrevented) return;
    const on = document.activeElement, control = on?.matches?.(".button, .toggle, .slider, button") && panel.parentNode.contains(on);
    if (control && [" ", "Enter"].includes(e.key)) return;
    if (on?.matches?.(".slider") && e.key.startsWith("Arrow")) return;
    const fn = { ArrowLeft: () => show(section - 1), ArrowRight: () => show(section + 1), ArrowUp: () => step(-1), ArrowDown: () => step(1), ",": () => turn(-0.35), ".": () => turn(0.35), " ": around, "+": () => nearer(1.4), "=": () => nearer(1.4), "-": () => nearer(1 / 1.4), t: twirl,
      a: () => setPose(after(POSES, look.pose)), e: () => change((l) => (l.mood = after(Object.keys(MOODS), l.mood))), r: surprise, Enter: ask }[e.key.length === 1 ? e.key.toLowerCase() : e.key];
    if (!fn) return;
    e.preventDefault();
    fn();
  };
  show(0);
  fit.observe(host);
  stage.resize(host.clientWidth, host.clientHeight);
  draw();
  app.doll = stage; // (for the tests)
}
