// The window of Magazine Rack and of the programs like it: browses what the Internet Archive
// has scanned, by category, by year and by name, and opens it.  What it asks the Archive is in
// magazines-core.js, and the window for reading in rack-reader.js.
//
//   rack(app, { title, about, help,      the program's name, and what it says of itself
//     stock,                             what is on the shelves: see magazines-core.js
//     item, series,                      ["issue", "issues"], ["magazine", "magazines"]
//     titles,                            true for the switch between items and whole series
//     languages, first, hint,            [[name, query]], the first category, the search's hint
//     direction })                       true for a Right to Left button where they are read
import { Button, Field, Label, List, Scroller, Separator, h, onEnter, row, spring } from "../ui.js";
import { alert, confirm } from "../dialogs.js";
import { Combo } from "../menus.js";
import { helpWindow } from "./common.js";
import { Covers } from "./covers.js";
import * as core from "./magazines-core.js";
import { openReader } from "./rack-reader.js";

const nameOf = (x) => (x.partTitle ? core.partName(x.title, x.partTitle) : x.title);
const OWN = [{ id: "favourites", name: "★ Favourites" }, { id: "recent", name: "Recently Read" }];
const capital = (s) => s[0].toUpperCase() + s.slice(1);
const NOW = new Date().getFullYear(), DECADES = [["Any Time", null, null], ["Before 1900", null, 1899]];
for (let y = 1900; y <= NOW; y += 10) DECADES.push([`${y}s`, y, Math.min(y + 9, NOW)]);

export async function rack(app, spec) {
  const { title, stock, help, item: nouns, series, titles = false, languages = core.LANGUAGES, hint = "Title or subject" } = spec, Items = capital(nouns[1]), Series = capital(series[1]);
  app.aboutText = spec.about;
  const want = { category: app.get("category", spec.first || stock.categories[0].id), words: "", decade: 0, year: null, titles: false, magazine: null, magazineTitle: "", language: "", sort: "" };
  let turn = 0, stop = null, page = 1, more = false, loading = false, found = 0, looking = 0, chosen = null, info = null, stopLook = null, back = null;
  const list = (k) => app.get(k, []), whole = () => core.titlesIn(want, stock), own = () => OWN.some((o) => o.id === want.category);

  // ---- the parts of the window
  const kinds = [...stock.categories, ...OWN], all = stock.categories[0];
  const shelf = List(kinds.map((k) => ({ ...k, text: "\u2003".repeat(k.level || 0) + k.name })), { onselect: (k) => category(k.id), render: (k) => (kinds[kinds.findIndex((x) => x.id === k.id) + 1]?.level > (k.level || 0) ? h("b", k.text) : k.text) });
  const shelfCombo = Combo(kinds.map((k) => "\u2003".repeat(k.level || 0) + k.name), 0, (i) => category(kinds[i].id));
  const words = Field("", { className: "field grow1", type: "search", placeholder: hint, ariaLabel: `Search the ${nouns[1]}`, onkeydown: onEnter(() => go({ words: words.value })) });
  const decade = Combo(DECADES.map((d) => d[0]), 0, (i) => {
    go({ decade: i, year: null });
  });
  const year = Combo(["Any year"], 0, (i, s) => go({ year: i ? +s : null }));
  const what = Combo([Items, titles === true ? "Titles" : titles || Series], 0, (i) => go({ titles: !!i, magazine: null }));
  const order = Combo(["Best Order", ...core.SORTS.map((s) => s[0])], 0, (i) => go({ sort: i ? core.SORTS[i - 1][1] : "" }));
  const tongue = Combo(languages.map((l) => l[0]), 0, (i) => go({ language: languages[i][1] }));
  const inside = Label("", { className: "label mag-inside" }), backBtn = Button("◀ Back", () => back && go({ ...back, words: words.value = back.words }));
  const insideBar = h("div.row.mag-bar", { hidden: true }, backBtn, inside);
  const cover = (it) => {
    const im = h("img", { alt: "", loading: "lazy", decoding: "async", referrerPolicy: "no-referrer", src: core.coverOf(it.id), draggable: false });
    im.onerror = () => im.replaceWith(h("div.mag-blank", it.title));
    im.onload = () => core.isTemple(im) && im.onerror();
    return [im, nameOf(it), it.date];
  };
  const covers = Covers({ name: capital(titles ? series[1] : nouns[1]), cover, onpick: (it) => pick(it), onopen: (it) => open(it), onend: () => more && !loading && load(true) });
  const nothing = h("div.mag-nothing", { hidden: true });
  const status = h("div.status"), say = (t) => (status.textContent = t);
  const picture = h("div.mag-picture"), name = Label("", { className: "label title-font" }), facts = Label("", { className: "label small" }), text = h("p");
  const card = Scroller(h("div.pg-card", picture, name, facts, text));
  const readBtn = Button("Read", () => chosen && open(chosen), { disabled: true, isDefault: true, minWidth: 80 });
  const runBtn = Button(`All Its ${Items}`, () => info && toMagazine(seriesOf(info)), { disabled: true });
  const starBtn = Button("☆ Favourite", () => star(), { disabled: true, tip: "Keep it in Favourites" });
  const webBtn = Button("Web Page", () => chosen && window.open(core.pageOf(chosen.id), "_blank", "noopener"), { disabled: true });
  const it = (label, command, accel, rest) => ({ label, command, accel, ...rest });
  const win = app.window({ title, width: 860, height: 560, minWidth: 260, minHeight: 260, menus: [
    ["File", () => [it("Read", () => open(chosen), "Cmd+O", { disabled: !chosen }), it("Show Its Web Page", () => webBtn.invoke(), null, { disabled: !chosen }), "-", it(starred(chosen) ? "Remove from Favourites" : "Add to Favourites", star, "Cmd+D", { disabled: !chosen || chosen.magazine }), it("Forget What Was Read…", forget, null, { disabled: !list("recent").length }), "-", it("Close", () => win.close(), "Cmd+W")]],
    ["Browse", () => [it("Search", () => (words.focus(), words.select()), "Cmd+F"), it("Surprise Me", surprise, "Cmd+J", { disabled: own() }), "-", ...shelves()]],
    ...(stock.adult ? [["Options", () => [{ label: "Show Those for Adults Too", check: app.get("adult", false), command: () => (app.set({ adult: !app.get("adult", false) }), load(false)) }]]] : []),
    ["Help", () => [it(`How to Use ${title}`, () => helpWindow(app, `${title} Help`, help, win))]],
  ] },
    h("div.mag-bar.row.wrap", shelfCombo, words, Button("Search", () => go({ words: words.value })), ...(titles ? [what] : [])),
    h("div.mag-bar.row.wrap.mag-second", decade, year, order, tongue, spring(), Button("Surprise Me", () => surprise())),
    Separator(), insideBar,
    h("div.mag-main", shelf, h("div.mag-room", covers, nothing), h("div.mag-side", card, row(readBtn, starBtn), row(runBtn, webBtn))), status);
  // The categories as a menu: those that stand under another are in a menu of its own.
  function shelves() {
    const choice = (k) => ({ label: k.name, check: k.id === want.category, command: () => category(k.id) }), out = [];
    for (const k of kinds) {
      if (k.id === OWN[0].id) out.push("-");
      if (!k.level) out.push(choice(k));
      else if (out.at(-1).menu) out.at(-1).menu.push(choice(k));
      else out.push({ label: out.at(-1).label, menu: [out.pop(), "-", choice(k)] });
    }
    return out;
  }
  const seriesOf = (d) => core.magazinesOf(d.collections, stock).find((c) => c !== want.magazine);
  shelfCombo.classList.add("mag-narrow");
  win.focusEl = words;

  // ---- what is asked for
  function years() {
    const [, a, b] = DECADES[want.decade];
    year.items = ["Any year", ...(a ? Array.from({ length: b - a + 1 }, (_, i) => String(a + i)) : [])];
    year.index = want.year ? want.year - a + 1 : 0;
    year.disabled = !a;
  }
  function category(id) {
    app.set({ category: id });
    go({ category: id, magazine: null, words: words.value });
  }
  function toMagazine(id, title = "") {
    if (!id) return;
    back = { ...want };
    words.value = "";
    go({ magazine: id, magazineTitle: title, titles: false, words: "", decade: 0, year: null, language: "", sort: "", ...((own() || whole()) && { category: all.id }) });
    if (!title) core.details(id, undefined, stock).then((d) => {
      if (want.magazine !== id || win.closed) return;
      want.magazineTitle = d.title;
      heading();
    }, () => {});
  }
  function heading() {
    insideBar.hidden = !want.magazine;
    inside.textContent = want.magazineTitle || want.magazine || "";
  }
  function asked() {
    const [, a, b] = DECADES[want.decade];
    return { ...want, adult: app.get("adult", false), from: want.year || a, to: want.year || b };
  }
  function go(changes = {}) {
    Object.assign(want, changes);
    const i = kinds.findIndex((k) => k.id === want.category);
    shelf.index = i;
    shelfCombo.index = i;
    what.index = want.titles ? 1 : 0;
    decade.index = want.decade;
    order.index = core.SORTS.findIndex((o) => o[1] === want.sort) + 1;
    tongue.index = languages.findIndex((l) => l[1] === want.language);
    years();
    const mine = own();
    for (const c of [decade, order, tongue, what]) c.disabled = mine;
    year.disabled = mine || !DECADES[want.decade][1];
    for (const c of [decade, year, tongue]) c.disabled ||= whole();
    what.disabled ||= !!kinds[i]?.titles;
    heading();
    return load(false);
  }

  // ---- asking
  async function load(further) {
    const now = ++turn;
    stop?.abort();
    stop = new AbortController();
    if (!further) {
      covers.show([]);
      pick(null);
      page = 1;
      more = false;
    }
    nothing.hidden = true;
    if (own()) return showOwn();
    loading = true;
    say(further ? "Fetching more…" : "Searching…");
    try {
      const got = await core.search(asked(), further ? page + 1 : 1, stop.signal, stock);
      if (now !== turn || win.closed) return;
      page = further ? page + 1 : 1;
      const known = new Set(further ? covers.items.map((x) => x.id) : []);
      covers.show([...(further ? covers.items : []), ...got.items.filter((x) => !known.has(x.id))], further);
      [more, found] = [got.more, got.found];
      if (!covers.items.length) blank("Nothing was found.", want.decade ? `Try Any Time: many ${nouns[1]} have no date.` : want.language ? "Try Any language." : want.category !== all.id && !want.magazine ? `Try ${all.name}.` : "");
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
    if (now === turn && more && covers.grid.scrollHeight <= covers.grid.clientHeight * 1.5) load(true);
  }
  function count() {
    const n = covers.items.length, noun = whole() ? series : nouns;
    say(!n ? "" : `${found.toLocaleString()} ${noun[found === 1 ? 0 : 1]}${more ? `, ${n} shown so far` : ""}`);
  }
  function blank(line, hint, button) {
    nothing.replaceChildren(Label(line, { className: "label title-font" }), ...(hint ? [Label(hint)] : []), ...(button ? [button] : []));
    nothing.hidden = false;
  }
  function showOwn() {
    loading = false;
    const plain = (s) => s.toLowerCase().normalize("NFKD").replace(/\p{M}/gu, ""), w = plain(core.plain(want.words)).replace(/"/g, "").split(" ").filter(Boolean), all = list(want.category).filter((x) => w.every((s) => plain(`${x.title} ${x.partTitle || ""}`).includes(s)));
    covers.show(all);
    found = all.length;
    if (!all.length) blank(w.length ? "Nothing was found." : want.category === "recent" ? "Nothing has been read yet." : "No favourites yet.", w.length ? "" : want.category === "recent" ? `${Items} you open are kept here.` : `Choose ${/^[aeiou]/.test(nouns[0]) ? "an" : "a"} ${nouns[0]} and press ☆ Favourite.`);
    count();
  }
  async function surprise() {
    if (own()) return;
    const now = turn;
    say("Reaching into the shelves…");
    try {
      const w = { ...asked(), titles: false, sort: "", ...(kinds.find((k) => k.id === want.category).titles && !want.magazine && { category: all.id }) }, first = await core.search(w, 1, undefined, stock);
      const last = Math.min(Math.ceil(first.found / core.PAGE), Math.floor(10000 / core.PAGE)), n = 1 + Math.floor(Math.random() * last), got = n === 1 ? first : await core.search(w, n, undefined, stock);
      if (win.closed || now !== turn) return;
      const lucky = got.items[Math.floor(Math.random() * got.items.length)];
      count();
      if (lucky) open(lucky);
      else say("There is nothing to choose from.");
    } catch (e) {
      say(e.message);
    }
  }

  // ---- the one that is chosen
  const starred = (x) => !!x && list("favourites").some((f) => f.id === x.id && f.part === x.part);
  const slim = (x) => ({ id: x.id, title: x.title, date: x.date, ...(x.part && { part: x.part, partTitle: x.partTitle }) });
  function buttons() {
    readBtn.disabled = !chosen;
    readBtn.text = chosen?.magazine ? `Its ${Items}` : "Read";
    starBtn.disabled = !chosen || chosen.magazine;
    starBtn.text = starred(chosen) ? "★ Favourite" : "☆ Favourite";
    runBtn.disabled = !info || chosen?.magazine || !seriesOf(info);
    webBtn.disabled = !chosen;
  }
  async function pick(x) {
    const now = ++looking;
    stopLook?.abort();
    [chosen, info] = [x, null];
    name.textContent = x ? nameOf(x) : "";
    facts.textContent = x ? "Looking it up…" : "";
    text.textContent = "";
    picture.replaceChildren();
    card.content.scrollTop = 0;
    buttons();
    if (!x) return;
    const im = h("img", { alt: "", referrerPolicy: "no-referrer", src: core.coverOf(x.id) });
    im.onload = () => now === looking && !core.isTemple(im) && picture.replaceChildren(im);
    stopLook = new AbortController();
    try {
      const d = await core.details(x.id, stopLook.signal, stock);
      if (now !== looking || win.closed) return;
      info = d;
      facts.textContent = [d.date, d.publisher, d.language, d.parts.length > 1 && !x.magazine ? `${d.parts.length} ${nouns[1]} in one` : d.count && `${d.count} pages`].filter(Boolean).join("  •  ");
      text.textContent = wordsOf(d.description);
    } catch (e) {
      if (now === looking && !win.closed) facts.textContent = e.message;
    }
    if (now === looking) buttons();
  }
  // Descriptions are bits of web page: only the words are wanted.
  const wordsOf = (html) => {
    const doc = new DOMParser().parseFromString(html.replace(/<br\s*\/?>|<\/(p|div|li)>/gi, "\n"), "text/html");
    doc.querySelectorAll("script, style").forEach((e) => e.remove());
    return doc.body.textContent.replace(/[ \t]+/g, " ").replace(/\n\s*\n\s*/g, "\n\n").trim().slice(0, 4000);
  };
  function star() {
    if (!chosen || chosen.magazine) return;
    const had = list("favourites");
    app.set({ favourites: starred(chosen) ? had.filter((f) => f.id !== chosen.id || f.part !== chosen.part) : core.remember(had, slim(chosen), 500) });
    say(starred(chosen) ? "It is in Favourites." : "It is no longer in Favourites.");
    buttons();
    if (want.category === "favourites") load(false);
  }
  async function forget() {
    if (await confirm("Forget what was read, and where you were in it?  Favourites stay.", { yes: "Forget" })) {
      app.set({ recent: [] });
      if (want.category === "recent") load(false);
    }
  }
  function open(x) {
    if (!x) return;
    if (x.magazine) return toMagazine(x.id, x.title);
    openReader(app, spec, slim(x), (now) => {
      app.set({ recent: core.remember(list("recent"), now, 100) });
      if (want.category === "recent" && !win.closed && !loading && !covers.items.some((c) => c.id === now.id && c.part === now.part)) showOwn();
    }, (id, part) => list("recent").find((r) => r.id === id && (part === undefined || r.part === part))).catch((e) => alert(e.message, { icon: "stop" }));
  }

  win.onkey = (e, typing) => {
    if (typing || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key.startsWith("Arrow")) covers.grid.focus();
  };
  win.ondestroy = () => {
    turn++;
    looking++;
    stop?.abort();
    stopLook?.abort();
  };
  if (!kinds.some((k) => k.id === want.category)) want.category = all.id;
  go();
  covers.grid.focus();
}
