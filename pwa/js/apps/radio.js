// Radio Theatre: finds the radio dramas and comedies the Internet Archive keeps, by kind,
// country and year, and plays them.  The shelf of series is radio-shelf.js, what is asked of
// the Archive radio-core.js, and what plays them radio-player.js.
import { Button, Field, Label, List, Scroller, Separator, h, onEnter, row, spring } from "../ui.js";
import { confirm } from "../dialogs.js";
import { Combo, popup } from "../menus.js";
import { helpWindow } from "./common.js";
import { Covers } from "./covers.js";
import * as core from "./radio-core.js";
import { Player } from "./radio-player.js";
import { SHELF } from "./radio-shelf.js";

const HELP = `Radio Theatre plays the radio dramas and comedies kept at the Internet Archive (archive.org), most of them from the 1930s to the 1950s.  It needs a network.

FINDING SOMETHING

Series shows a shelf of ${SHELF.length} programmes, sorted by kind.  Narrow it by decade, year or country, or type a name, a person or a character: “Orson Welles”, “Watson”.  The years are those of the recordings that were kept, which may be fewer than the programme ran.

Whole Archive searches everything the Archive has under old radio and radio drama: over a hundred thousand recordings, some a single broadcast and some a whole series.  That is the place for a title such as “Sorry, Wrong Number”, or for plays in other languages.  Most of it carries no kind or year, so if you find too little there, choose All Programmes and Any Time.

LISTENING

Double-click a series (or choose it and press Episodes) to see its broadcasts, oldest first, with the day each was on the air where that is known.  Find one by a word, or by year.  Double-click a broadcast to play it.  The rest of the list follows by itself, unless you turn that off in the Play menu.

   Space         play or pause
   ← →           back 15 seconds, on 30 seconds
   Backspace     back to the shelf

It remembers where you were in each broadcast: ◐ is one you began, ✓ one you heard to the end.  Carry On, at the bottom of the kinds, has the last ones you played.  Press ☆ Favourite to keep a series.

The Play menu also has the speed, and a timer that stops it when you have fallen asleep.

You can go on browsing, or use other programs, while something plays.  It stops when you close this window.

The recordings stay at the Internet Archive; old discs hiss, and some have parts missing.  The names and dates are as the people who put them there wrote them.`;

const OWN = [{ id: "favourites", name: "★ Favourites" }, { id: "recent", name: "Carry On" }];
const NOW = new Date().getFullYear(), DECADES = [["Any Time", null, null]];
for (let y = 1930; y <= NOW; y += 10) DECADES.push([`${y}s`, y, Math.min(y + 9, NOW)]);
const onAir = (s) => (!s.from ? "" : s.from === s.to ? String(s.from) : `${s.from}–${s.to}`);
const n = (count, word) => `${count.toLocaleString()} ${word}${count === 1 ? "" : "s"}`;

export default async function radio(app) {
  app.aboutText = "Radio dramas and comedies from the Internet Archive, to find by kind, series and year, and to hear.\n\nThe recordings are the Archive's (archive.org), kept by collectors such as the Old Time Radio Researchers Group.";
  const want = { category: app.get("category", "all"), words: "", decade: 0, year: null, country: "", order: "known", sort: "", whole: false };
  let turn = 0, stop = null, page = 1, more = false, loading = false, found = 0, looking = 0, chosen = null, stopLook = null;
  let series = null, info = null, shown = []; // the series that is open, what the Archive says of it, and the broadcasts in view
  const seen = new Map(); // what has been looked up already
  const list = (k) => app.get(k, []), own = () => OWN.some((o) => o.id === want.category);
  const player = Player(app, { onchange: () => marks(), say: (t) => say(t) });

  // ---- the parts of the window
  const kinds = [...core.CATEGORIES, ...OWN];
  const shelf = List(kinds.map((k) => ({ ...k, text: k.name })), { onselect: (k) => category(k.id) });
  const shelfCombo = Combo(kinds.map((k) => k.name), 0, (i) => category(kinds[i].id));
  const words = Field("", { className: "field grow1", type: "search", placeholder: "Series, person or title", ariaLabel: "Search the programmes", onkeydown: onEnter(() => go({ words: words.value })) });
  const where = Combo(["Series", "Whole Archive"], 0, (i) => go({ whole: !!i, words: words.value }));
  const decade = Combo(DECADES.map((d) => d[0]), 0, (i) => go({ decade: i, year: null }));
  const year = Combo(["Any year"], 0, (i, s) => go({ year: i ? +s : null }));
  const land = Combo(core.COUNTRIES.map((c) => c[0]), 0, (i) => go({ country: core.COUNTRIES[i][1] }));
  const order = Combo(core.SORTS.map((s) => s[0]), 0, (i) => go(want.whole ? { sort: core.SEARCH_SORTS[i][1] } : { order: core.SORTS[i][1] }));
  const covers = Covers({ name: "Programmes", cover, onpick: (x) => pick(x), onopen: (x) => open(x), onend: () => more && !loading && load(true) });
  const inside = Label("", { className: "label mag-inside" }), backBtn = Button("◀ Back", () => leave());
  const only = Field("", { className: "field radio-only", type: "search", placeholder: "Find an episode", ariaLabel: "Find an episode", oninput: () => listing() });
  const when = Combo(["Any Year"], 0, () => listing());
  const insideBar = h("div.row.wrap.mag-bar", { hidden: true }, backBtn, inside, only, when), second = h("div.mag-bar.row.wrap.mag-second", decade, year, land, order, spring(), Button("Surprise Me", () => surprise()));
  const tale = List([], { render: line, onopen: (e, i) => play(i), oncontext: (ev, e, i) => i >= 0 && popup(choices(i), ev) });
  tale.hidden = true;
  const nothing = h("div.mag-nothing", { hidden: true });
  const status = h("div.status"), say = (t) => (status.textContent = t);
  const picture = h("div.mag-picture"), name = Label("", { className: "label title-font" }), facts = Label("", { className: "label small" }), text = h("p");
  const card = Scroller(h("div.pg-card", picture, name, facts, text));
  const openBtn = Button("Episodes", () => (series || recent() ? play(tale.index < 0 ? 0 : tale.index) : open(chosen)), { disabled: true, isDefault: true, minWidth: 80 });
  const starBtn = Button("☆ Favourite", () => star(), { disabled: true, tip: "Keep it in Favourites" });
  const webBtn = Button("Web Page", () => subject() && window.open(core.pageOf(subject().id), "_blank", "noopener"), { disabled: true });
  const it = (label, command, accel, rest) => ({ label, command, accel, ...rest });
  const win = app.window({ title: "Radio Theatre", width: 880, height: 600, minWidth: 260, minHeight: 300, menus: [
    ["File", () => [it("Episodes", () => open(chosen), "Cmd+O", { disabled: !chosen || !!series }), it("Show Its Web Page", () => webBtn.invoke(), null, { disabled: !subject() }), "-", it(starred(subject()) ? "Remove from Favourites" : "Add to Favourites", star, "Cmd+D", { disabled: !subject() }), it("Forget What Was Heard…", forget, null, { disabled: !list("recent").length }), "-", it("Close", () => win.close(), "Cmd+W")]],
    ["Browse", () => [it("Search", () => (series ? only : words).focus(), "Cmd+F"), it("Back to the Shelf", leave, null, { disabled: !series }), it("Go to What Is Playing", playing, "Cmd+G", { disabled: !player.now }), it("Surprise Me", surprise, "Cmd+J", { disabled: !series && own() }), "-", ...kinds.flatMap((k) => [k.id === OWN[0].id && "-", { label: k.name, check: k.id === want.category, command: () => category(k.id) }])]],
    ["Play", () => player.menu()],
    ["Help", () => [it("How to Use Radio Theatre", () => helpWindow(app, "Radio Theatre Help", HELP, win))]],
  ] },
    h("div.mag-bar.row.wrap", shelfCombo, words, Button("Search", () => go({ words: words.value })), where), second, Separator(), insideBar,
    h("div.mag-main", shelf, h("div.mag-room", covers, tale, nothing), h("div.mag-side.radio-side", card, row(openBtn, starBtn), row(webBtn))),
    Separator(), player.el, status);
  shelfCombo.classList.add("mag-narrow");
  win.focusEl = words;

  // ---- covers
  // The Archive draws the sound of what has no cover, which tells nobody anything: those get
  // one made here.  Pictures are fetched as they come into view.
  function plate(x) {
    const kind = x.kinds?.[0] || "none";
    return h(`div.radio-plate.radio-${kind}`, h("b", x.name || x.title), h("i", x.kinds ? onAir(x) : x.by || ""));
  }
  const near = new IntersectionObserver((all) => all.forEach((e) => e.isIntersecting && (near.unobserve(e.target), e.target.fetch())), { root: covers.grid, rootMargin: "300px" });
  function cover(x) {
    const box = h("div.radio-cover", plate(x));
    box.fetch = () => real(x.id, (im) => box.replaceChildren(im));
    near.observe(box);
    return [box, x.name || x.title, x.kinds ? onAir(x) : x.by];
  }
  function real(id, put) {
    const im = h("img", { alt: "", decoding: "async", referrerPolicy: "no-referrer", draggable: false });
    im.onload = () => im.naturalWidth < im.naturalHeight * 2.5 && put(im);
    im.src = core.coverOf(id);
  }

  // ---- what is asked for
  function years() {
    const [, a, b] = DECADES[want.decade];
    year.items = ["Any year", ...(a ? Array.from({ length: b - a + 1 }, (_, i) => String(a + i)) : [])];
    year.index = want.year ? want.year - a + 1 : 0;
  }
  function category(id) {
    app.set({ category: id });
    go({ category: id });
  }
  const asked = () => ({ ...want, from: want.year || DECADES[want.decade][1], to: want.year || DECADES[want.decade][2] });
  function go(changes = {}) {
    Object.assign(want, changes);
    shut();
    const i = kinds.findIndex((k) => k.id === want.category), mine = own(), sorts = want.whole ? core.SEARCH_SORTS : core.SORTS;
    shelf.index = i;
    shelfCombo.index = i;
    where.index = want.whole ? 1 : 0;
    decade.index = want.decade;
    land.index = core.COUNTRIES.findIndex((c) => c[1] === want.country);
    order.items = sorts.map((s) => s[0]);
    order.index = sorts.findIndex((s) => s[1] === (want.whole ? want.sort : want.order));
    years();
    for (const c of [decade, order, where]) c.disabled = mine;
    year.disabled = mine || !DECADES[want.decade][1];
    land.disabled = mine || want.whole;
    return load(false);
  }
  const recent = () => !series && want.category === "recent";
  // Which list is in view: covers, or broadcasts.
  function view() {
    insideBar.hidden = !series;
    second.hidden = !!series;
    tale.hidden = !series && !recent();
    covers.hidden = !tale.hidden;
    openBtn.text = series || recent() ? "▶ Play" : "Episodes";
    buttons();
  }

  // ---- asking
  async function load(further) {
    const now = ++turn;
    stop?.abort();
    stop = new AbortController();
    if (!further) {
      covers.show([]);
      page = 1;
      more = false;
      view();
      pick(null);
    }
    nothing.hidden = true;
    loading = false;
    const w = want.words.trim().toLowerCase();
    if (recent()) {
      shown = list("recent").filter((e) => !w || `${e.title} ${e.series}`.toLowerCase().includes(w));
      tale.setItems(shown);
      if (!shown.length) blank(w ? "Nothing was found." : "Nothing has been played yet.", w ? "" : "What you listen to is kept here, and goes on where you left it.");
      return say(shown.length ? n(shown.length, "broadcast") : "");
    }
    if (own() || !want.whole) {
      const all = own() ? list("favourites").map((f) => SHELF.find((s) => s.id === f.id) || f).filter((x) => !w || (x.name || x.title).toLowerCase().includes(w)) : core.onShelf(SHELF, asked());
      covers.show(all);
      found = all.length;
      if (!all.length && own()) blank(w ? "Nothing was found." : "No favourites yet.", w ? "" : "Choose a series and press ☆ Favourite.");
      else if (!all.length) blank("There is no such series on the shelf.", "The Internet Archive has much more than these.", Button("Search the Whole Archive", () => go({ whole: true })));
      return count();
    }
    loading = true;
    say(further ? "Fetching more…" : "Searching…");
    try {
      const got = await core.search(asked(), further ? page + 1 : 1, stop.signal, SHELF);
      if (now !== turn || win.closed) return;
      page = further ? page + 1 : 1;
      const known = new Set(further ? covers.items.map((x) => x.id) : []);
      covers.show([...(further ? covers.items : []), ...got.items.filter((x) => !known.has(x.id))], further);
      [more, found] = [got.more, got.found];
      if (!covers.items.length) blank("Nothing was found.", want.decade ? "Try Any Time: most recordings have no year." : want.category !== "all" ? "Try All Programmes: most recordings have no kind." : "");
      count();
    } catch (e) {
      if (now !== turn || win.closed) return;
      say(e.message);
      more = false;
      if (!further) blank(e.message, "", Button("Try Again", () => load(false)));
      else setTimeout(() => now === turn && (more = true), 5000);
    } finally {
      if (now === turn) loading = false;
    }
    // a tall window shows more than came
    if (now === turn && more && !series && covers.grid.scrollHeight <= covers.grid.clientHeight * 1.5) load(true);
  }
  function count() {
    const many = covers.items.length;
    if (!many) return say("");
    if (want.whole && !own()) say(`${n(found, "recording")}${more ? `, ${many} shown so far` : ""}`);
    else say(`${many.toLocaleString()} series`);
  }
  function blank(line, hint, button) {
    nothing.replaceChildren(Label(line, { className: "label title-font" }), ...(hint ? [Label(hint)] : []), ...(button ? [button] : []));
    nothing.hidden = false;
  }

  // ---- the one that is chosen, on the shelf or open
  const subject = () => series || (recent() ? tale.item && { id: tale.item.id, title: tale.item.series } : chosen);
  const starred = (x) => !!x && list("favourites").some((f) => f.id === x.id);
  function buttons() {
    const x = subject();
    openBtn.disabled = series || recent() ? !shown.length : !chosen;
    starBtn.disabled = webBtn.disabled = !x;
    starBtn.text = starred(x) ? "★ Favourite" : "☆ Favourite";
  }
  function lookUp(x, signal) {
    if (!seen.has(x.id)) {
      const p = core.details(x.id, signal, x.name);
      seen.set(x.id, p);
      p.catch(() => seen.delete(x.id));
      if (seen.size > 30) seen.delete(seen.keys().next().value);
    }
    return seen.get(x.id);
  }
  const about = (x, d) => [x.kinds && x.kinds.map((k) => core.CATEGORIES.find((c) => c.id === k).name).join(", "), x.kinds && onAir(x), x.kinds && core.COUNTRIES.find((c) => c[1] === x.country)[0], d ? n(d.episodes.length, "broadcast") : x.count && n(x.count, "broadcast")].filter(Boolean).join("  •  ");
  async function pick(x) {
    const now = ++looking;
    stopLook?.abort();
    chosen = x;
    name.textContent = x ? x.name || x.title : "";
    facts.textContent = x ? about(x) || "Looking it up…" : "";
    text.textContent = "";
    picture.replaceChildren(...(x ? [plate(x)] : []));
    card.content.scrollTop = 0;
    buttons();
    if (!x) return;
    real(x.id, (im) => now === looking && picture.replaceChildren(im));
    // (somebody going along the shelf with the arrow keys does not want them all)
    await new Promise((r) => setTimeout(r, seen.has(x.id) ? 0 : 250));
    if (now !== looking) return;
    stopLook = new AbortController();
    try {
      const d = await lookUp(x, stopLook.signal);
      if (now !== looking || win.closed) return;
      facts.textContent = about(x, d);
      text.textContent = wordsOf(d.description);
    } catch (e) {
      if (now === looking && !win.closed) facts.textContent = e.message;
    }
  }
  // Descriptions are bits of web page: only the words are wanted.
  const wordsOf = (html) => {
    const doc = new DOMParser().parseFromString(html.replace(/<br\s*\/?>|<\/(p|div|li)>/gi, "\n"), "text/html");
    doc.querySelectorAll("script, style").forEach((e) => e.remove());
    return doc.body.textContent.replace(/[ \t]+/g, " ").replace(/\n\s*\n\s*/g, "\n\n").trim().slice(0, 4000);
  };
  function star() {
    const x = subject();
    if (!x) return;
    const had = list("favourites"), on = starred(x);
    app.set({ favourites: on ? had.filter((f) => f.id !== x.id) : core.remember(had, { id: x.id, title: x.name || x.title, ...(x.by && { by: x.by }) }, 500) });
    say(on ? "It is no longer in Favourites." : "It is in Favourites.");
    buttons();
    if (want.category === "favourites" && !series) load(false);
  }
  async function forget() {
    if (await confirm("Forget what was heard, and where you were in it?  Favourites stay.", { yes: "Forget" })) {
      app.set({ recent: [], places: {} });
      player.forget();
      if (recent()) load(false);
      else marks();
    }
  }

  // ---- a series, open
  async function open(x, find = null) {
    if (!x) return;
    const now = ++turn, span = asked();
    stop?.abort();
    loading = false;
    if (chosen !== x) pick(x);
    series = x;
    info = null;
    shown = [];
    inside.textContent = x.name || x.title;
    only.value = "";
    when.items = ["Any Year"];
    when.index = 0;
    tale.setItems([]);
    nothing.hidden = true;
    view();
    say("Fetching the episodes…");
    let d;
    try {
      d = await lookUp(x);
    } catch (e) {
      if (now !== turn || win.closed) return;
      say(e.message);
      return blank(e.message, "", Button("Try Again", () => open(x, find)));
    }
    if (now !== turn || win.closed) return;
    info = d;
    const spans = core.spans(d.episodes);
    when.items = spans.map((s) => s[0]);
    // the year or decade that was asked for on the shelf
    const asking = !find && x.kinds && !want.whole && span.from ? spans.findIndex((s) => s[1] === span.from && s[2] === span.to) : 0;
    when.index = Math.max(0, asking);
    listing();
    if (find) {
      const i = shown.findIndex((e) => e.file === find);
      if (i >= 0) tale.select(i);
    } else if (d.episodes.length === 1) play(0);
    tale.list.focus({ preventScroll: true });
  }
  function listing() {
    if (!info) return;
    const [, from, to] = core.spans(info.episodes)[Math.max(0, when.index)];
    shown = core.pick(info.episodes, { words: only.value, from, to });
    tale.setItems(shown);
    nothing.hidden = true;
    if (!shown.length) blank(info.episodes.length ? "Nothing was found." : "There is nothing here that a browser can play.", info.episodes.length ? "" : "Its web page may have more.");
    say(shown.length === info.episodes.length ? n(shown.length, "broadcast") : `${shown.length} of ${n(info.episodes.length, "broadcast")}`);
    buttons();
  }
  function shut() {
    series = info = null;
    turn++;
  }
  // Back to the shelf as it was, without asking again.
  function leave() {
    if (!series) return;
    const was = chosen;
    shut();
    if (recent() || !covers.items.length) return load(false);
    nothing.hidden = true;
    view();
    count();
    const i = covers.items.indexOf(was);
    if (i >= 0) covers.select(i);
    else pick(null);
    covers.grid.focus({ preventScroll: true });
  }

  // ---- broadcasts
  const mark = (e) => (player.now && core.keyOf(player.now) === core.keyOf(e) ? "▶" : { done: "✓", begun: "◐" }[player.state(e)] || "");
  function line(e) {
    const m = h("span.radio-mark", mark(e));
    return h("span.radio-row", m, h("span.radio-when", core.dateText(e.date)), h("span.radio-what", !series && e.series ? `${e.title}  —  ${e.series}` : e.title), h("span.radio-long", e.secs ? core.clock(e.secs) : ""));
  }
  function marks() {
    if (win.closed) return;
    [...tale.list.children].forEach((r, i) => {
      const m = r.querySelector(".radio-mark"), t = shown[i] && mark(shown[i]);
      if (m && m.textContent !== t) m.textContent = t;
    });
  }
  function play(i) {
    const e = shown[i];
    if (!e) return;
    const title = series ? series.name || series.title : "";
    player.play(shown.map((x) => ({ ...x, series: x.series || title })), i);
  }
  const choices = (i) => [{ label: "Play", command: () => play(i) }, { label: "Play from the Beginning", disabled: !player.state(shown[i]), command: () => (player.setState(shown[i], 0), play(i)) }, "-",
    player.state(shown[i]) === "done" ? { label: "Mark as Not Heard", command: () => player.setState(shown[i], 0) } : { label: "Mark as Heard", command: () => player.setState(shown[i], -1) },
    ...(series ? [] : ["-", { label: "All Its Episodes", command: () => open(known(shown[i]), shown[i].file) }])];
  const known = (e) => SHELF.find((s) => s.id === e.id) || { id: e.id, title: e.series };
  function playing() {
    if (player.now) open(known(player.now), player.now.file);
  }
  async function surprise() {
    const any = (all) => all[Math.floor(Math.random() * all.length)];
    if (series) {
      if (!shown.length) return;
      const i = Math.floor(Math.random() * shown.length);
      tale.select(i);
      return play(i);
    }
    if (own() || !covers.items.length) return;
    const x = any(covers.items);
    await open(x);
    if (series === x && shown.length > 1) surprise();
  }

  win.onkey = (e, typing) => {
    if (typing || e.metaKey || e.ctrlKey || e.altKey) return;
    const inCovers = document.activeElement === covers.grid;
    if (e.key === " " && player.now) player.toggle();
    else if (e.key === " " && (series || recent()) && shown.length) play(Math.max(0, tale.index));
    else if (!inCovers && player.now && (e.key === "ArrowLeft" || e.key === "ArrowRight")) player.skip(e.key === "ArrowLeft" ? -15 : 30);
    else if (e.key === "Backspace" && series) leave();
    else return e.key.startsWith("Arrow") && !inCovers && !tale.contains(document.activeElement) && !series && covers.grid.focus();
    e.preventDefault();
  };
  win.ondestroy = () => {
    turn++;
    looking++;
    stop?.abort();
    stopLook?.abort();
    near.disconnect();
    player.close();
  };
  if (!kinds.some((k) => k.id === want.category)) want.category = "all";
  go();
  covers.grid.focus();
}
