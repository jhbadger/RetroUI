// Project Gutenberg for the Reader: look for a book, download it, read it.
// Searching goes straight to its catalogue.  The books themselves do not let
// other pages fetch them, so serve.py passes those on (/gutenberg/).
import * as fs from "../fs.js";
import { Button, Field, Label, List, Scroller, Separator, h, onEnter, row, spring } from "../ui.js";
import { alert } from "../dialogs.js";
import { Combo } from "../menus.js";

const SITE = "https://www.gutenberg.org/ebooks/", SHELF = "/Documents/Books", PAGE = 25;
const KINDS = ["epub3.images", "epub.images", "epub.noimages"]; // best first
const LANGUAGES = [["Any language", ""], ["English", "en"], ["French", "fr"], ["German", "de"], ["Spanish", "es"], ["Italian", "it"], ["Portuguese", "pt"], ["Dutch", "nl"], ["Finnish", "fi"], ["Latin", "la"], ["Greek", "el"], ["Chinese", "zh"]];

async function feed(address) {
  let r;
  try {
    r = await fetch(SITE + address, { signal: AbortSignal.timeout(30000) });
  } catch (e) {
    throw new Error(!navigator.onLine ? "There is no network." : e.name === "TimeoutError" ? "Project Gutenberg took too long to answer." : "Project Gutenberg could not be reached.");
  }
  if (!r.ok) throw new Error(`Project Gutenberg answered with an error (${r.status}).`);
  const doc = new DOMParser().parseFromString(await r.text(), "text/xml");
  if (doc.querySelector("parsererror")) throw new Error("Project Gutenberg's answer could not be understood.");
  return [...doc.getElementsByTagName("entry")];
}
const said = (el, tag) => (el.getElementsByTagName(tag)[0]?.textContent || "").replace(/\s+/g, " ").trim();

// The books on one page of what was found; no words gives the most popular.
export async function search(words, language = "", start = 1) {
  const query = [language && "l." + language, words.trim()].filter(Boolean).join(" ");
  const found = await feed("search.opds/?" + new URLSearchParams({ ...(query && { query }), ...(!words.trim() && { sort_order: "downloads" }), ...(start > 1 && { start_index: start }) }));
  const books = [];
  for (const e of found) {
    const id = /\/ebooks\/(\d+)\.opds$/.exec(said(e, "id"))?.[1], by = said(e, "content");
    if (id) books.push({ id, title: said(e, "title"), author: /^\d+ downloads$/.test(by) ? "" : by });
  }
  return { books, next: books.length >= PAGE ? start + PAGE : null };
}

// What the catalogue says of one book, and which of its files to take.
export async function details(id) {
  const out = { id, files: {}, summary: "", language: "", authors: [], downloads: "" };
  for (const e of await feed(id + ".opds")) {
    for (const p of e.getElementsByTagName("p")) {
      const [, k, v] = /^\s*([A-Z][\w ]*?):\s*(.*?)\s*$/.exec(p.textContent.replace(/\s+/g, " ")) || [];
      if (k === "Summary") out.summary = v.replace(/\s*\(This is an automatically generated summary\.\)$/, "");
      else if (k === "Author" && !out.authors.includes(v)) out.authors.push(v);
      else if (k === "Language" || k === "Downloads") out[k.toLowerCase()] = v;
    }
    for (const l of e.getElementsByTagName("link")) {
      const kind = new RegExp(`/${id}\\.(${KINDS.join("|").replaceAll(".", "\\.")})$`).exec(l.getAttribute("href"))?.[1];
      if (kind) out.files[kind] = +l.getAttribute("length") || 0;
      if (l.getAttribute("rel") === "http://opds-spec.org/image" && /^https:\/\/www\.gutenberg\.org\//.test(l.getAttribute("href"))) out.cover = l.getAttribute("href");
    }
  }
  out.kind = KINDS.find((k) => k in out.files) || null;
  return out;
}

class NoWay extends Error {}
export async function fetchBook(id, kind, progress = () => {}, signal) {
  let r;
  try {
    r = await fetch(`gutenberg/${id}.${kind}`, { signal });
  } catch (e) {
    if (e.name === "AbortError") throw e;
    throw new NoWay();
  }
  if (r.status === 502) throw new Error(navigator.onLine ? "Project Gutenberg did not send the book.  Try again in a little while." : "There is no network.");
  if (!r.ok || !/epub/.test(r.headers.get("Content-Type") || "")) throw new NoWay();
  const parts = [], reader = r.body.getReader(), size = +r.headers.get("Content-Length") || 0;
  let got = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    parts.push(value);
    progress((got += value.length), size);
  }
  const data = new Uint8Array(await new Blob(parts).arrayBuffer());
  if ((size && got !== size) || data[0] !== 0x50 || data[1] !== 0x4b) throw new Error("The book did not arrive whole.  Try again.");
  return data;
}

const fileName = (b) => [b.title, b.author].filter(Boolean).join(" - ").replace(/[/\\:*?"<>|\u0000-\u001f]+/g, " ").replace(/\s+/g, " ").replace(/^[. ]+/, "").slice(0, 90).trim() || "Book " + b.id;

// owner: the Reader's window; read(path) opens a book in it.
export function gutenberg(app, owner, read) {
  let turn = 0, looking = 0, next = null, asked = ["", ""], book = null, info = null, busy = null;
  const had = () => app.get("gutenberg", {}), mine = (id) => (fs.exists(had()[id]) ? had()[id] : null);
  const words = Field("", { className: "field grow1", placeholder: "Title, author or subject", ariaLabel: "Search Project Gutenberg", onkeydown: onEnter(() => find()) });
  const tongue = Combo(LANGUAGES.map((l) => l[0]), 0, () => find()), status = h("div.status");
  const say = (t) => (status.textContent = t);
  const list = List([], { onselect: (b) => pick(b), onopen: (b) => get(b), render: (b) => h("span.pg-row", h("span", (mine(b.id) ? "✓ " : "") + b.title), h("span", b.author)) });
  const cover = h("div.pg-cover"), name = Label("", { className: "label title-font" }), by = Label("", { className: "label" }), facts = Label("", { className: "label small" }), about = h("p");
  const card = Scroller(h("div.pg-card", cover, name, by, facts, about));
  const getBtn = Button("Download", () => (busy ? busy.abort() : book && get(book)), { disabled: true, minWidth: 110 }), webBtn = Button("Web Page", () => book && window.open(SITE + book.id, "_blank", "noopener"), { disabled: true }), moreBtn = Button("More", () => find(true), { disabled: true });
  const win = app.window({ title: "Project Gutenberg", width: 700, height: 460, owner },
    h("div.row.toolbar.pg-top", words, tongue, Button("Search", () => find(), { isDefault: true })), Separator(), h("div.pg-main", list, card), row(getBtn, webBtn, spring(), moreBtn), status);
  win.body.children[3].classList.add("pad");

  const buttons = () => {
    getBtn.text = busy ? "Stop" : book && mine(book.id) ? "Read" : "Download";
    getBtn.disabled = !busy && (!book || (info?.id === book.id && !info.kind && !mine(book.id)));
    webBtn.disabled = !book;
    moreBtn.disabled = !next;
  };
  async function find(more = false) {
    if (!more) asked = [words.value, LANGUAGES[tongue.index][1]];
    const now = ++turn, [text, language] = asked;
    say("Searching…");
    try {
      const got = await search(text, language, more ? next : 1);
      if (now !== turn || win.closed) return;
      const known = new Set(more ? list.items.map((b) => b.id) : []), all = [...(more ? list.items : []), ...got.books.filter((b) => !known.has(b.id))];
      next = got.next;
      list.setItems(all, more);
      if (!more) pick(null);
      say(!all.length ? "Nothing was found." : `${text.trim() ? "" : "Most downloaded: "}${all.length} ${all.length === 1 ? "book" : "books"}${next ? ", and there are more" : ""}`);
    } catch (e) {
      if (now === turn) say(e.message);
    }
    buttons();
  }
  async function pick(b) {
    const now = ++looking;
    [book, info] = [b, null];
    name.textContent = b?.title || "";
    by.textContent = b?.author || "";
    facts.textContent = about.textContent = "";
    cover.replaceChildren();
    buttons();
    if (!b) return;
    facts.textContent = "Looking it up…";
    try {
      const d = await details(b.id);
      if (now !== looking || win.closed) return;
      info = d;
      facts.textContent = [d.language, d.kind ? d.files[d.kind] && fs.sizeText(d.files[d.kind]) : "There is no EPUB of this one, so it can't be read here", d.downloads && `${(+d.downloads).toLocaleString()} downloads`].filter(Boolean).join("  •  ");
      about.textContent = d.summary;
      if (d.cover) {
        const im = h("img", { alt: "", referrerPolicy: "no-referrer", src: d.cover });
        im.onload = () => now === looking && cover.replaceChildren(im);
      }
    } catch (e) {
      if (now === looking) facts.textContent = e.message;
    }
    buttons();
  }
  async function get(b) {
    const have = mine(b.id);
    if (have) return read(have);
    if (busy) return;
    busy = new AbortController();
    buttons();
    let kind = null;
    try {
      say(`Downloading “${b.title}”…`);
      kind = (info?.id === b.id ? info : await details(b.id)).kind;
      if (!kind) throw new Error("There is no EPUB of this one, so it can't be read here.");
      const data = await fetchBook(b.id, kind, (n, size) => say(`Downloading “${b.title}”: ${size ? Math.floor((n * 100) / size) + "%" : fs.sizeText(n)}`), busy.signal);
      if (win.closed) return;
      if (!fs.exists(SHELF)) await fs.mkdir(SHELF);
      const path = fs.unused(fs.join(SHELF, fileName(b) + ".epub"));
      await fs.write(path, data);
      app.set({ gutenberg: { ...had(), [b.id]: path } });
      say(`“${b.title}” is in Documents, in the Books folder.`);
      list.setItems(list.items, true);
      await read(path);
    } catch (e) {
      if (win.closed) return;
      if (e.name === "AbortError") say("Stopped.");
      else if (e instanceof NoWay) {
        say("The book could not be fetched from here.");
        const a = await alert("Project Gutenberg does not let web pages fetch its books, so the desktop needs its own server for that: start it with  python3 serve.py  (or start it again, if it has been running since before this was added).\n\nOr get the book in a browser tab, then drop the file on the desktop.", { buttons: ["Cancel", "Get It in a Tab"] });
        if (a === "Get It in a Tab") window.open(`${SITE}${b.id}.${kind}`, "_blank", "noopener");
      } else {
        say(e.message);
        alert(`“${b.title}” could not be downloaded.\n\n${e.message}`, { icon: "stop" });
      }
    } finally {
      busy = null;
      if (!win.closed) buttons();
    }
  }
  app.onEnd(() => busy?.abort());
  win.ondestroy = () => busy?.abort();
  win.focusEl = words;
  words.focus();
  buttons();
  find();
  return win;
}
