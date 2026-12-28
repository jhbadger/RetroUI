// Magazine Rack: browses the magazines the Internet Archive has scanned, by category, by
// year and by name, and opens them.  What it asks the Archive is in magazines-core.js, and
// the window for reading in magazines-reader.js.
import { Button, Field, Label, List, Scroller, Separator, clamp, h, onEnter, row, spring } from "../ui.js";
import { alert, confirm } from "../dialogs.js";
import { Combo } from "../menus.js";
import { helpWindow } from "./common.js";
import * as core from "./magazines-core.js";
import { openReader } from "./magazines-reader.js";

const HELP = `The rack holds the magazines that the Internet Archive (archive.org) has scanned: hundreds of thousands of issues.  It needs a network.

FINDING ONE

Choose a category on the left, or type a title or a subject and press Return.  Words in "quotation marks" are looked for together.  A search keeps to the category that is chosen: All Magazines looks everywhere.

The two buttons for time narrow it to a decade, and then to a year.  They go by the date the Archive has for an issue; one without a date is left out as soon as you choose a time.

Issues / Titles: Titles shows the magazines themselves instead of single issues.  Open one to see its issues, oldest first.

All Its Issues, under the picture of an issue, does the same from there.

The categories are the Archive's own shelves.  Much of it has never been sorted, and is only in All Magazines.

Magazines marked as being for adults are left out, unless you ask for them in the Options menu.  That goes by the words people wrote about them, so now and then one gets through.

READING

Double-click a cover (or choose it and press Read) to open it.  Click the right or left side of the page to turn it, or swipe.  Double-click the middle to come closer, and drag to move about; two fingers work too.

   → Space  Page Down     next page
   ← Backspace  Page Up   the page before
   Home  End              first and last page
   + −  0                 closer, farther, whole page
   T                      one page or two
   P                      all pages, small
   F                      the whole screen

An issue opens at the page where you left it.  Recently Read, at the bottom of the categories, keeps the last ones, and Add to Favourites those you like.

Some items at the Archive are a whole run of a magazine in one: choose the issue from the list that comes up.

The magazines stay at the Internet Archive, and belong to whoever published them.  Nothing you read is kept on this disk except where you were.`;

const OWN = [{ id: "favourites", name: "★ Favourites" }, { id: "recent", name: "Recently Read" }];
const NOW = new Date().getFullYear(), DECADES = [["Any Time", null, null], ["Before 1900", null, 1899]];
for (let y = 1900; y <= NOW; y += 10) DECADES.push([`${y}s`, y, Math.min(y + 9, NOW)]);

// Covers in rows.  onpick(item), onopen(item), onend() when the last ones come into view.
function Covers({ onpick, onopen, onend }) {
  const grid = h("div.mag-grid", { role: "listbox", tabIndex: 0, ariaLabel: "Magazines" }), el = Scroller(grid, { unit: 60 });
  let items = [], index = -1;
  const cover = (it) => {
    const im = h("img", { alt: "", loading: "lazy", decoding: "async", referrerPolicy: "no-referrer", src: core.coverOf(it.id), draggable: false });
    im.onerror = () => im.replaceWith(h("div.mag-blank", it.title));
    return h("div.mag-item", { role: "option", title: it.title }, h("div.mag-cover", im), h("div.mag-name", it.partTitle || it.title), h("div.mag-date", it.date || "\u00a0"));
  };
  const mark = () => [...grid.children].forEach((c, i) => {
    c.classList.toggle("on", i === index);
    c.setAttribute("aria-selected", i === index);
  });
  el.select = (i) => {
    index = i;
    mark();
    grid.children[i]?.scrollIntoView({ block: "nearest" });
    onpick(items[i] || null);
  };
  el.show = (list, more = false) => {
    if (more) grid.append(...list.slice(items.length).map(cover));
    else {
      grid.replaceChildren(...list.map(cover));
      grid.scrollTop = 0;
      index = -1;
    }
    items = list;
  };
  const at = (e) => [...grid.children].indexOf(e.target.closest(".mag-item"));
  grid.addEventListener("click", (e) => at(e) >= 0 && at(e) !== index && el.select(at(e)));
  grid.addEventListener("dblclick", (e) => at(e) >= 0 && onopen(items[at(e)]));
  grid.addEventListener("scroll", () => grid.scrollTop + grid.clientHeight * 2 > grid.scrollHeight && onend(), { passive: true });
  grid.addEventListener("keydown", (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey || !items.length) return;
    const across = Math.max(1, [...grid.children].findIndex((c) => c.offsetTop > grid.children[0].offsetTop));
    const wide = across > 0 && grid.children.length > across ? across : items.length;
    const n = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -wide, ArrowDown: wide, Home: -1e9, End: 1e9 }[e.key];
    if (n) el.select(clamp(index + n, 0, items.length - 1));
    else if (e.key === "Enter" && index >= 0) onopen(items[index]);
    else return;
    e.preventDefault();
    e.stopPropagation();
  });
  Object.defineProperties(el, { items: { get: () => items }, item: { get: () => items[index] || null } });
  el.grid = grid;
  return el;
}

export default async function magazines(app) {
  app.aboutText = "Magazines from the Internet Archive, to browse by category, by year and by name, and to read.\n\nThe scans are the Archive's (archive.org), made by its volunteers.";
  const want = { category: app.get("category", "all"), words: "", decade: 0, year: null, titles: false, magazine: null, magazineTitle: "", language: "", sort: "" };
  let turn = 0, stop = null, page = 1, more = false, loading = false, found = 0, looking = 0, chosen = null, info = null, stopLook = null, back = null;
  const list = (k) => app.get(k, []), own = () => OWN.some((o) => o.id === want.category);

  // ---- the parts of the window
  const kinds = [...core.CATEGORIES, ...OWN];
  const shelf = List(kinds.map((k) => ({ ...k, text: k.name })), { onselect: (k) => category(k.id) });
  const shelfCombo = Combo(kinds.map((k) => k.name), 0, (i) => category(kinds[i].id));
  const words = Field("", { className: "field grow1", type: "search", placeholder: "Title or subject", ariaLabel: "Search the magazines", onkeydown: onEnter(() => go({ words: words.value })) });
  const decade = Combo(DECADES.map((d) => d[0]), 0, (i) => {
    go({ decade: i, year: null });
  });
  const year = Combo(["Any year"], 0, (i, s) => go({ year: i ? +s : null }));
  const what = Combo(["Issues", "Titles"], 0, (i) => go({ titles: !!i, magazine: null }));
  const order = Combo(["Best Order", ...core.SORTS.map((s) => s[0])], 0, (i) => go({ sort: i ? core.SORTS[i - 1][1] : "" }));
  const tongue = Combo(core.LANGUAGES.map((l) => l[0]), 0, (i) => go({ language: core.LANGUAGES[i][1] }));
  const inside = Label("", { className: "label mag-inside" }), backBtn = Button("◀ Back", () => back && go({ ...back, words: words.value = back.words }));
  const insideBar = h("div.row.mag-bar", { hidden: true }, backBtn, inside);
  const covers = Covers({ onpick: (it) => pick(it), onopen: (it) => open(it), onend: () => more && !loading && load(true) });
  const nothing = h("div.mag-nothing", { hidden: true });
  const status = h("div.status"), say = (t) => (status.textContent = t);
  const picture = h("div.mag-picture"), name = Label("", { className: "label title-font" }), facts = Label("", { className: "label small" }), text = h("p");
  const card = Scroller(h("div.pg-card", picture, name, facts, text));
  const readBtn = Button("Read", () => chosen && open(chosen), { disabled: true, isDefault: true, minWidth: 80 });
  const runBtn = Button("All Its Issues", () => info && toMagazine(core.magazinesOf(info.collections)[0]), { disabled: true });
  const starBtn = Button("☆ Favourite", () => star(), { disabled: true, tip: "Keep it in Favourites" });
  const webBtn = Button("Web Page", () => chosen && window.open(core.pageOf(chosen.id), "_blank", "noopener"), { disabled: true });
  const it = (label, command, accel, rest) => ({ label, command, accel, ...rest });
  const win = app.window({ title: "Magazine Rack", width: 860, height: 560, minWidth: 260, minHeight: 260, menus: [
    ["File", () => [it("Read", () => open(chosen), "Cmd+O", { disabled: !chosen }), it("Show Its Web Page", () => webBtn.invoke(), null, { disabled: !chosen }), "-", it(starred(chosen) ? "Remove from Favourites" : "Add to Favourites", star, "Cmd+D", { disabled: !chosen || chosen.magazine }), it("Forget What Was Read…", forget, null, { disabled: !list("recent").length }), "-", it("Close", () => win.close(), "Cmd+W")]],
    ["Browse", () => [it("Search", () => (words.focus(), words.select()), "Cmd+F"), it("Surprise Me", surprise, "Cmd+J", { disabled: own() }), "-", ...kinds.flatMap((k) => [k.id === OWN[0].id && "-", { label: k.name, check: k.id === want.category, command: () => category(k.id) }])]],
    ["Options", () => [{ label: "Show Those for Adults Too", check: app.get("adult", false), command: () => (app.set({ adult: !app.get("adult", false) }), load(false)) }]],
    ["Help", () => [it("How to Use the Rack", () => helpWindow(app, "Magazine Rack Help", HELP, win))]],
  ] },
    h("div.mag-bar.row.wrap", shelfCombo, words, Button("Search", () => go({ words: words.value })), what),
    h("div.mag-bar.row.wrap.mag-second", decade, year, order, tongue, spring(), Button("Surprise Me", () => surprise())),
    Separator(), insideBar,
    h("div.mag-main", shelf, h("div.mag-room", covers, nothing), h("div.mag-side", card, row(readBtn, starBtn), row(runBtn, webBtn))), status);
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
    go({ category: id, magazine: null });
  }
  function toMagazine(id, title = "") {
    if (!id) return;
    back = { ...want };
    words.value = "";
    go({ magazine: id, magazineTitle: title, titles: false, words: "", decade: 0, year: null, language: "", sort: "", ...(own() && { category: "all" }) });
    if (!title) core.details(id).then((d) => {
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
    tongue.index = core.LANGUAGES.findIndex((l) => l[1] === want.language);
    years();
    const mine = own();
    for (const c of [decade, order, tongue, what]) c.disabled = mine;
    year.disabled = mine || !DECADES[want.decade][1];
    for (const c of [decade, year, tongue]) c.disabled ||= want.titles;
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
      const got = await core.search(asked(), further ? page + 1 : 1, stop.signal);
      if (now !== turn || win.closed) return;
      page = further ? page + 1 : 1;
      const known = new Set(further ? covers.items.map((x) => x.id) : []);
      covers.show([...(further ? covers.items : []), ...got.items.filter((x) => !known.has(x.id))], further);
      [more, found] = [got.more, got.found];
      if (!covers.items.length) blank("Nothing was found.", want.decade ? "Try Any time: many issues have no date." : want.category !== "all" && !want.magazine ? "Try All Magazines." : "");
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
    const n = covers.items.length, noun = want.titles ? ["magazine", "magazines"] : ["issue", "issues"];
    say(!n ? "" : `${found.toLocaleString()} ${noun[found === 1 ? 0 : 1]}${more ? `, ${n} shown so far` : ""}`);
  }
  function blank(line, hint, button) {
    nothing.replaceChildren(Label(line, { className: "label title-font" }), ...(hint ? [Label(hint)] : []), ...(button ? [button] : []));
    nothing.hidden = false;
  }
  function showOwn() {
    loading = false;
    const w = want.words.trim().toLowerCase(), all = list(want.category).filter((x) => !w || `${x.title} ${x.partTitle || ""}`.toLowerCase().includes(w));
    covers.show(all);
    found = all.length;
    if (!all.length) blank(w ? "Nothing was found." : want.category === "recent" ? "Nothing has been read yet." : "No favourites yet.", w ? "" : want.category === "recent" ? "Magazines you open are kept here." : "Choose an issue and press ☆ Favourite.");
    count();
  }
  async function surprise() {
    if (own()) return;
    const now = turn;
    say("Reaching into the rack…");
    try {
      const w = { ...asked(), titles: false, sort: "" }, first = await core.search(w, 1);
      const last = Math.min(Math.ceil(first.found / core.PAGE), Math.floor(10000 / core.PAGE)), n = 1 + Math.floor(Math.random() * last), got = n === 1 ? first : await core.search(w, n);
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
    readBtn.text = chosen?.magazine ? "Its Issues" : "Read";
    starBtn.disabled = !chosen || chosen.magazine;
    starBtn.text = starred(chosen) ? "★ Favourite" : "☆ Favourite";
    runBtn.disabled = !info || chosen?.magazine || !core.magazinesOf(info.collections).some((c) => c !== want.magazine);
    webBtn.disabled = !chosen;
  }
  async function pick(x) {
    const now = ++looking;
    stopLook?.abort();
    [chosen, info] = [x, null];
    name.textContent = x ? x.partTitle || x.title : "";
    facts.textContent = x ? "Looking it up…" : "";
    text.textContent = "";
    picture.replaceChildren();
    card.content.scrollTop = 0;
    buttons();
    if (!x) return;
    const im = h("img", { alt: "", referrerPolicy: "no-referrer", src: core.coverOf(x.id) });
    im.onload = () => now === looking && picture.replaceChildren(im);
    stopLook = new AbortController();
    try {
      const d = await core.details(x.id, stopLook.signal);
      if (now !== looking || win.closed) return;
      info = d;
      facts.textContent = [d.date, d.publisher, d.language, d.parts.length > 1 && !x.magazine ? `${d.parts.length} issues in one` : d.count && `${d.count} pages`].filter(Boolean).join("  •  ");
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
    openReader(app, slim(x), (now) => {
      app.set({ recent: core.remember(list("recent"), now, 100) });
      if (want.category === "recent" && !win.closed && !loading && !covers.items.some((c) => c.id === now.id && c.part === now.part)) showOwn();
    }, (id, part) => list("recent").find((r) => r.id === id && r.part === part)?.page || 0).catch((e) => alert(e.message, { icon: "stop" }));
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
  if (!kinds.some((k) => k.id === want.category)) want.category = "all";
  go();
  covers.grid.focus();
}
