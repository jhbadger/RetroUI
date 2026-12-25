// Reader: reads EPUB books.  After demo_reader.py; the browser sets the equations.
import * as fs from "../fs.js";
import { Button, Field, Label, List, Scroller, Separator, Var, h, row, spring } from "../ui.js";
import { alert, askFont, confirm, openFile } from "../dialogs.js";
import { beep } from "../sound.js";
import { copyText, helpWindow } from "./common.js";
import { Book } from "./epub.js";
import { gutenberg } from "./gutenberg.js";

const LOOKS = {
  Light: { bg: "#fbfbf9", fg: "#1c1c1c", dim: "#7a7a7a", link: "#0a58ca", code: "#eeeeea", rule: "#c8c8c0", hit: "#ffe58a", cur: "#ffad33" },
  Sepia: { bg: "#f3ead3", fg: "#43382a", dim: "#8a7b66", link: "#8b3a0f", code: "#e9dfc4", rule: "#cdbf9d", hit: "#f3d77a", cur: "#e8a33c" },
  Dark: { bg: "#1d1f23", fg: "#d6d6d6", dim: "#8a8f98", link: "#7db4ff", code: "#2a2d33", rule: "#3c4048", hit: "#6b5b1a", cur: "#a6741a" },
};
const SERIF = "'Iowan Old Style', Charter, Georgia, Palatino, 'Palatino Linotype', 'Times New Roman', serif", FONTS = { Serif: SERIF, Sans: "'Helvetica Neue', Helvetica, Arial, 'Segoe UI', sans-serif", Typewriter: "Menlo, Consolas, 'Courier New', monospace" };
const MEASURES = { Narrow: 56, Medium: 70, Wide: 88 };
const KEYS = `Space, Page Down     page down, and on to the next chapter
Shift-Space, Page Up  page up
Up, Down, J, K        scroll a line
Home, End             top and bottom of the chapter
Right, N              next chapter
Left, P               previous chapter
T                     show or hide the contents
/                     find in the whole book

Click a link to follow it; Back returns.`;

export default async function reader(app, file) {
  app.aboutText = "Reads EPUB books.  It remembers your place in each of them.\n\nGet Books… finds free ones at Project Gutenberg.";
  let book = null, path = null, at = 0, past = [], hits = null;
  const prefs = { look: "Light", font: "Serif", size: 16, measure: "Medium", contents: true, recent: [], places: {}, ...app.get("prefs", {}) };
  const save = () => app.set({ prefs });
  const look = new Var(prefs.look), family = new Var(prefs.font), measure = new Var(prefs.measure), contents = new Var(prefs.contents);

  const page = h("article.book", { tabIndex: -1 }), scroller = Scroller(h("div.book-room", page)), view = scroller.content;
  const toc = List([], { onselect: (_, i) => syncing || !book?.toc[i] || go(book.chapters.indexOf(book.toc[i].path), { frag: book.toc[i].frag, push: true }) });
  toc.classList.add("book-contents");
  let syncing = false;
  const title = Label("", { style: "overflow: hidden; text-overflow: ellipsis; white-space: nowrap; min-width: 0" });
  const wanted = Field("", { placeholder: "Find in the book", ariaLabel: "Find", oninput: () => (hits = null), onkeydown(e) {
    if (e.key === "Enter") find(!e.shiftKey);
    else if (e.key === "Escape") showFind(false);
    else return;
    e.preventDefault();
    e.stopPropagation();
  } }), found = Label("", { className: "label small" }), finder = row(wanted, Button("Previous", () => find(false)), Button("Next", () => find(true)), found, spring(), Button("Done", () => showFind(false)));
  finder.hidden = true;
  finder.classList.add("pad");

  function dress() {
    const c = LOOKS[prefs.look];
    for (const [k, v] of Object.entries(c)) scroller.style.setProperty("--book-" + k, v);
    Object.assign(page.style, { fontFamily: FONTS[prefs.font] || `'${prefs.font}', ${SERIF}`, fontSize: prefs.size + "px", maxWidth: MEASURES[prefs.measure] * 0.52 + "em" });
    toc.hidden = !prefs.contents || !book;
  }
  // Change how the page looks, and keep the same words at the top.
  function set(key, value) {
    const keep = place();
    prefs[key] = value;
    save();
    dress();
    view.scrollTop = keep * view.scrollHeight;
  }
  const place = () => view.scrollTop / Math.max(1, view.scrollHeight);
  const zoom = (d) => set("size", d ? Math.max(9, Math.min(40, prefs.size + d)) : 16);

  // ---- getting about
  function go(i, { frag = "", pos = 0, end = false, push = false } = {}) {
    if (!book || i < 0 || i >= book.chapters.length) return;
    if (push) past.push([at, place()]);
    if (i !== at || !page.firstChild || page.dataset.of !== String(i)) {
      page.replaceChildren(...book.chapter(i).childNodes);
      page.dataset.of = i;
    }
    at = i;
    const jump = () => {
      const el = frag && page.querySelector("#" + CSS.escape("bk-" + frag));
      if (el) view.scrollTop += el.getBoundingClientRect().top - view.getBoundingClientRect().top - 12;
      else view.scrollTop = end ? view.scrollHeight : pos * view.scrollHeight;
      sync();
    };
    jump();
    const ims = [...page.querySelectorAll("img")]; // settle again once the pictures have their sizes
    if (ims.some((m) => !m.complete)) Promise.all(ims.map((m) => m.decode().catch(() => 0))).then(() => at === i && jump());
  }
  function sync() {
    title.textContent = book ? `${book.title}  (${at + 1} of ${book.chapters.length})` : "";
    const here = book.toc.findLastIndex((e) => e.path === book.chapters[at] && (!e.frag || (page.querySelector("#" + CSS.escape("bk-" + e.frag))?.getBoundingClientRect().top ?? 1e9) < view.getBoundingClientRect().top + 40));
    const n = here >= 0 ? here : book.toc.findLastIndex((e) => book.chapters.indexOf(e.path) <= at);
    syncing = true;
    if (toc.index !== n) toc.select(n, false);
    syncing = false;
  }
  const step = (d) => go(at + d);
  const back = () => (past.length ? go(past.at(-1)[0], { pos: past.pop()[1] }) : beep());
  function pageBy(d) {
    if (d > 0 && view.scrollTop + view.clientHeight >= view.scrollHeight - 4) return step(1);
    if (d < 0 && view.scrollTop <= 1) return at > 0 && go(at - 1, { end: true });
    view.scrollTop += d * (view.clientHeight - 40);
  }
  const keep = () => {
    if (path) prefs.places[path] = [at, place()];
    save();
  };
  let timer = 0;
  view.addEventListener("scroll", () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      if (book) sync();
      keep();
    }, 400);
  }, { passive: true });
  app.onEnd(() => {
    clearTimeout(timer);
    if (book) keep();
    book?.close();
  });
  const follow = async (a) => {
    if (a.dataset.web) {
      if (await confirm(`Open this web page?\n\n${a.dataset.web}`, { yes: "Open", icon: "note" })) window.open(a.dataset.web, "_blank", "noopener");
      return;
    }
    const i = a.dataset.path ? book.chapters.indexOf(a.dataset.path) : at;
    i < 0 ? beep() : go(i, { frag: a.dataset.frag, push: true });
  };
  page.addEventListener("click", (e) => {
    const a = e.target.closest("a[data-web], a[data-path]");
    if (a) follow(a);
  });

  // ---- finding
  const norm = (s) => s.toLowerCase();
  function showFind(on) {
    finder.hidden = !on;
    if (on) {
      wanted.focus();
      wanted.select();
    } else {
      CSS.highlights?.clear();
      page.focus({ preventScroll: true });
    }
  }
  // Ranges in the chapter on show that say `what`.
  function ranges(what) {
    const all = [], walk = document.createTreeWalker(page, NodeFilter.SHOW_TEXT);
    let whole = "";
    for (let n = walk.nextNode(); n; n = walk.nextNode()) {
      all.push([whole.length, n]);
      whole += n.data;
    }
    const low = norm(whole), out = [], node = (i) => all.findLast(([a]) => a <= i);
    for (let i = low.indexOf(what); i >= 0; i = low.indexOf(what, i + what.length)) {
      const r = document.createRange(), [a, n] = node(i), [b, m] = node(i + what.length - 1);
      r.setStart(n, Math.min(n.length, i - a));
      r.setEnd(m, Math.min(m.length, i + what.length - b));
      out.push(r);
    }
    return out;
  }
  function find(forward) {
    const what = norm(wanted.value);
    if (finder.hidden) return showFind(true);
    if (!what || !book) return;
    const same = hits?.what === what && hits.ch === at;
    let list = same ? hits.list : ranges(what), i;
    if (same) i = hits.i + (forward ? 1 : -1);
    else {
      const top = view.getBoundingClientRect().top;
      i = list.findIndex((r) => r.getBoundingClientRect().top >= top);
      if (i < 0) i = list.length;
      if (!forward) i--;
    }
    if (i < 0 || i >= list.length) {
      const n = book.chapters.length, d = forward ? 1 : -1;
      let c = 0;
      for (let k = 1; k <= n; k++) if (norm(book.plain((c = (at + d * k + n * 2) % n))).includes(what)) break; else c = -1;
      if (c < 0) {
        found.textContent = "Not found";
        return beep();
      }
      go(c, { end: !forward });
      list = ranges(what);
      i = forward ? 0 : list.length - 1;
    }
    hits = { what, ch: at, list, i };
    const r = list[i];
    if (!r) return;
    found.textContent = `${i + 1} of ${list.length} in this chapter`;
    if (CSS.highlights) {
      CSS.highlights.set("book-hit", new Highlight(...list));
      const cur = new Highlight(r);
      cur.priority = 1;
      CSS.highlights.set("book-current", cur);
    }
    view.scrollTop += r.getBoundingClientRect().top - view.getBoundingClientRect().top - view.clientHeight / 3;
  }

  // ---- books
  async function load(p) {
    try {
      const next = new Book(await fs.bytes(p));
      if (book) keep();
      book?.close();
      [book, path, past, hits] = [next, p, [], null];
      page.removeAttribute("data-of");
      prefs.recent = [p, ...prefs.recent.filter((q) => q !== p)].slice(0, 10);
      toc.hidden = !prefs.contents;
      toc.setItems(book.toc.map((e) => "\u2003".repeat(Math.min(4, e.depth)) + e.title));
      win.title = book.title;
      const [i, pos] = prefs.places[p] || [0, 0];
      go(Math.min(i, book.chapters.length - 1), { pos });
      save();
    } catch (e) {
      alert(`“${fs.base(p)}” could not be opened.\n\n${e.message}`, { icon: "stop" });
    }
  }
  async function choose() {
    const p = await openFile({ exts: [".epub"], title: "Open a Book" });
    if (p) load(p);
  }
  let shop = null;
  const getBooks = () => (shop && !shop.closed ? shop.activate() : (shop = gutenberg(app, win, async (p) => {
    await load(p);
    win.activate();
  })));
  const it = (label, command, accel, more) => ({ label, command, accel, ...more });
  const win = app.window({ title: "Reader", width: 760, height: 520, menus: [
    ["File", () => [it("Open…", choose, "Cmd+O"), it("Get Books from Project Gutenberg…", getBooks, "Cmd+Shift+O"), { label: "Open Recent", menu: prefs.recent.filter((p) => fs.exists(p)).map((p) => it(fs.stem(p), () => load(p))) }, "-", it("Close", () => win.close(), "Cmd+W")].filter((m) => m === "-" || !m.menu || m.menu.length)],
    ["Edit", [it("Copy", () => copyText(String(getSelection())), "Cmd+C"), it("Select All", () => getSelection().selectAllChildren(page), "Cmd+A")]],
    ["View", [{ label: "Contents", check: contents, accel: "Cmd+B", command: () => set("contents", contents.value) }, "-", it("Larger Text", () => zoom(1), "Cmd+="), it("Smaller Text", () => zoom(-1), "Cmd+-"), it("Default Text Size", () => zoom(0), "Cmd+0"), "-",
      { label: "Page", menu: Object.keys(LOOKS).map((k) => ({ label: k, radio: look, value: k, command: () => set("look", k) })) },
      { label: "Font", menu: [...Object.keys(FONTS).map((k) => ({ label: k, radio: family, value: k, command: () => set("font", k) })), "-", it("Other…", async () => {
        const got = await askFont({ family: FONTS[prefs.font] ? "Georgia" : prefs.font, size: prefs.size });
        if (!got) return;
        family.value = got.family;
        prefs.size = got.size;
        set("font", got.family);
      })] },
      { label: "Line Length", menu: Object.entries(MEASURES).map(([k, n]) => ({ label: `${k} (${n} characters)`, radio: measure, value: k, command: () => set("measure", k) })) }]],
    ["Go", [it("Next Chapter", () => step(1)), it("Previous Chapter", () => step(-1)), it("Back", back, "Cmd+["), "-", it("Find…", () => showFind(true), "Cmd+F"), it("Find Next", () => find(true), "Cmd+G"), it("Find Previous", () => find(false), "Cmd+Shift+G"), "-", it("Keyboard Shortcuts", () => helpWindow(app, "Keyboard Shortcuts", KEYS, win))]],
  ] }, row(Button("Open…", choose), Button("Get Books…", getBooks, { tip: "Free books from Project Gutenberg" }), Button("Contents", toggle), Button("◀", () => step(-1), { minWidth: 30, tip: "Previous chapter" }), Button("▶", () => step(1), { minWidth: 30, tip: "Next chapter" }), title, spring(), Button("A−", () => zoom(-1), { minWidth: 30 }), Button("A+", () => zoom(1), { minWidth: 30 }), Button("Find", () => showFind(finder.hidden))),
  finder, Separator(), h("div.book-main", toc, scroller));
  win.body.firstChild.classList.add("toolbar");
  title.style.flex = "0 1 auto";
  function toggle() {
    contents.value = !contents.value;
    set("contents", contents.value);
  }
  win.onkey = (e, typing) => {
    if (typing || e.metaKey || e.ctrlKey || e.altKey) return;
    const fn = { " ": () => pageBy(e.shiftKey ? -1 : 1), PageDown: () => pageBy(1), PageUp: () => pageBy(-1), ArrowDown: () => (view.scrollTop += 40), ArrowUp: () => (view.scrollTop -= 40), j: () => (view.scrollTop += 40), k: () => (view.scrollTop -= 40),
      Home: () => (view.scrollTop = 0), End: () => (view.scrollTop = view.scrollHeight), g: () => (view.scrollTop = 0), G: () => (view.scrollTop = view.scrollHeight), ArrowRight: () => step(1), n: () => step(1), ArrowLeft: () => step(-1), p: () => step(-1), t: toggle, "/": () => showFind(true),
      Enter: () => document.activeElement?.matches(".book a") && document.activeElement.click() }[e.key];
    if (!fn) return;
    e.preventDefault();
    fn();
  };
  win.focusEl = page;
  dress();
  const last = file || prefs.recent.find((p) => fs.exists(p));
  if (last) await load(last);
  else page.append(h("h2", "No book is open"), h("p", "Choose Open… to pick an EPUB book, from this disk or from your computer.  Choose Get Books… to find free ones at Project Gutenberg."));
}
