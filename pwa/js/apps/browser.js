// Browser: web pages in a frame, and pages from the desktop's own disk.
// Many sites refuse to be shown inside another page, and a program in a page
// cannot see past that, so there is a button to open them in a tab instead.
import * as fs from "../fs.js";
import { Button, Field, h, onEnter } from "../ui.js";
import { openFile } from "../dialogs.js";
import { helpWindow } from "./common.js";

const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const HOME = "about:home", PLACES = [["Wikipedia", "https://en.wikipedia.org/wiki/Special:Random", "a page at random"], ["Project Gutenberg", "https://www.gutenberg.org/", "seventy thousand free books"], ["Wiby", "https://wiby.me/", "a search engine for small, old-fashioned pages"], ["NPR, text only", "https://text.npr.org/", "the news without the pictures"], ["OpenStreetMap", "https://www.openstreetmap.org/export/embed.html?bbox=-0.18,51.48,-0.06,51.53", "a map to wander about in"], ["Internet Archive", "https://archive.org/", "old books, films, sounds and web pages"], ["Example", "https://example.com/", "the plainest page there is"]];
// Pages of ours tell the desktop which link was followed; they are in a sandbox
// of their own and can reach nothing else.
const HOOK = `<script>addEventListener("click",e=>{const a=e.target.closest&&e.target.closest("a[href]");if(!a||e.defaultPrevented)return;const u=a.getAttribute("href");if(u[0]==="#")return;e.preventDefault();parent.postMessage({retrouiGo:u},"*")})</script>`;
export function address(text) {
  const t = text.trim();
  if (t === HOME || /^(https?:\/\/|\/)/i.test(t)) return t;
  if (/^[\w-]+(\.[\w-]+)+(:\d+)?([/?#]\S*)?$|^localhost(:\d+)?(\/\S*)?$/i.test(t)) return (/^localhost/i.test(t) ? "http://" : "https://") + t;
  return "https://en.wikipedia.org/w/index.php?search=" + encodeURIComponent(t);
}
// A page from the disk, with the pictures and styles beside it put inside.
async function fromDisk(path) {
  if (![".html", ".htm"].includes(fs.ext(path))) return `<pre>${esc(await fs.text(path))}</pre>`;
  const doc = new DOMParser().parseFromString(await fs.text(path), "text/html"), near = (u) => u && !/^([a-z]+:|\/\/)/i.test(u) && resolve(path, u);
  for (const el of doc.querySelectorAll("img[src], script[src], link[rel=stylesheet][href], audio[src], source[src]")) {
    const key = el.tagName === "LINK" ? "href" : "src", p = near(el.getAttribute(key));
    if (!p || !fs.exists(p)) continue;
    if (el.tagName === "LINK") el.replaceWith(Object.assign(doc.createElement("style"), { textContent: await fs.text(p) }));
    else if (el.tagName === "SCRIPT") {
      el.removeAttribute("src");
      el.textContent = (await fs.text(p)).replace(/<\/script/gi, "<\\/script");
    } else el.setAttribute(key, await dataUrl(await fs.blob(p)));
  }
  return "<!DOCTYPE html>" + doc.documentElement.outerHTML;
}
const dataUrl = (blob) => new Promise((done) => {
  const r = new FileReader();
  r.onload = () => done(r.result);
  r.readAsDataURL(blob);
});
function resolve(from, to) {
  const parts = to.startsWith("/") ? [] : fs.dirname(from).split("/").filter(Boolean);
  let clean = to.split(/[?#]/)[0];
  try {
    clean = decodeURIComponent(clean);
  } catch {}
  for (const p of clean.split("/")) if (p === "..") parts.pop();
  else if (p && p !== ".") parts.push(p);
  return "/" + parts.join("/");
}

export default async function browser(app, file) {
  app.aboutText = "Shows web pages that allow themselves to be shown inside others, and pages on the disk.\n\nWords that are not an address are looked up in Wikipedia.";
  let list = [], at = -1, zoom = app.get("zoom", 1), marks = app.get("bookmarks", []), turn = 0;
  const bar = Field("", { className: "field grow1", ariaLabel: "Address", inputMode: "url", onkeydown: onEnter(() => go(address(bar.value))), onfocus: () => {
    const was = bar.value;
    setTimeout(() => bar.value === was && bar.select()); // unless typing has begun
  } });
  const room = h("div.browser-room"), status = h("div.status");
  const home = () => `<!DOCTYPE html><meta charset="utf-8"><title>Home</title><style>body{font:15px/1.5 Georgia,serif;max-width:560px;margin:30px auto;padding:0 20px;color:#222;background:#fff}h1{font-size:26px;border-bottom:3px double #888}h2{font-size:17px;margin:22px 0 4px}li{margin:3px 0}small{color:#666}</style>
<h1>Welcome to the Web</h1><p>Type an address above, or some words to look up in Wikipedia. Many sites do not let themselves be shown inside another page: for those, press <b>In a Tab</b>.</p>
<h2>Places that work here</h2><ul>${PLACES.map(([n, u, s]) => `<li><a href="${esc(u)}">${n}</a> <small>${s}</small>`).join("")}</ul>
${marks.length ? `<h2>Bookmarks</h2><ul>${marks.map(([n, u]) => `<li><a href="${esc(u)}">${esc(n)}</a>`).join("")}</ul>` : ""}
${pages().length ? `<h2>On the disk</h2><ul>${pages().map((p) => `<li><a href="${esc(encodeURI(p))}">${esc(fs.base(p))}</a>`).join("")}</ul>` : ""}${HOOK}`;
  const pages = () => fs.list("/Documents").filter((e) => [".html", ".htm"].includes(fs.ext(e.path))).map((e) => e.path);
  let frame = null;
  function scale() {
    if (frame) Object.assign(frame.style, { width: 100 / zoom + "%", height: 100 / zoom + "%", transform: `scale(${zoom})` });
  }
  async function show() {
    const url = list[at], mine = ++turn, own = url === HOME || url.startsWith("/");
    bar.value = url === HOME ? "" : url;
    back.disabled = at <= 0;
    fwd.disabled = at >= list.length - 1;
    status.textContent = own ? "" : navigator.onLine ? "Loading…" : "There is no network.";
    win.title = url === HOME ? "Browser" : own ? fs.base(url) : url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
    let html = null;
    if (own) try {
      html = url === HOME ? home() : (await fromDisk(url)) + HOOK;
    } catch {
      html = `<p style="font:16px Georgia">There is no page called <b>${esc(url)}</b> on the disk.</p>`;
    }
    if (mine !== turn) return;
    // A page that is not ours keeps its own origin (it needs its cookies), which
    // is never this one: addresses of the desktop itself are refused.
    const same = !own && new URL(url).origin === location.origin;
    if (same) html = `<p style="font:16px Georgia">The desktop cannot be opened inside itself.</p>`;
    frame = h("iframe", { referrerPolicy: "no-referrer", title: "Web page" });
    frame.setAttribute("sandbox", html === null ? "allow-scripts allow-forms allow-popups allow-same-origin" : "allow-scripts allow-forms allow-popups");
    frame.onload = () => mine === turn && !own && (status.textContent = "If the page is empty, the site does not let itself be shown here: use In a Tab.");
    if (html !== null) frame.srcdoc = html;
    else frame.src = url;
    room.replaceChildren(frame);
    scale();
  }
  function go(url) {
    if (!/^(https?:|\/)/i.test(url) && url !== HOME) return;
    list = [...list.slice(0, at + 1), url];
    at++;
    show();
  }
  const move = (n) => {
    if (!list[at + n]) return;
    at += n;
    show();
  }, heard = (e) => {
    const u = e.data?.retrouiGo;
    if (!frame || e.source !== frame.contentWindow || typeof u !== "string") return;
    const here = list[at];
    if (/^https?:/i.test(u)) go(u);
    else if (!/^[a-z]+:/i.test(u)) go(resolve(here === HOME ? "/x" : here, u));
  };
  addEventListener("message", heard);
  app.onEnd(() => removeEventListener("message", heard));
  const tab = () => /^https?:/i.test(list[at]) && window.open(list[at], "_blank", "noopener"), it = (label, command, accel) => ({ label, command, accel }), size = (z) => {
    zoom = z;
    app.set({ zoom });
    scale();
  };
  const back = Button("◀", () => move(-1), { minWidth: 30, tip: "Back" }), fwd = Button("▶", () => move(1), { minWidth: 30, tip: "Forward" });
  const mark = () => {
    if (list[at] === HOME || marks.some((m) => m[1] === list[at])) return;
    marks = [...marks, [win.title, list[at]]];
    app.set({ bookmarks: marks });
    status.textContent = "Bookmark added.";
  };
  const win = app.window({ title: "Browser", width: 860, height: 600, menus: [
    ["File", [it("New Window", () => import("../app.js").then((m) => m.launch("browser")), "Cmd+N"), it("Open Location…", () => bar.focus(), "Cmd+L"), it("Open File…", async () => {
      const p = await openFile({ exts: [".html", ".htm", ".txt", ".md", ".svg"] });
      if (p) go(p);
    }, "Cmd+O"), it("Open in a Browser Tab", tab), "-", it("Close", () => win.close(), "Cmd+W")]],
    ["View", [it("Reload", () => show(), "Cmd+R"), "-", it("Larger Text", () => size(Math.min(3, zoom * 1.15)), "Cmd+="), it("Smaller Text", () => size(Math.max(0.4, zoom / 1.15)), "Cmd+-"), it("Actual Size", () => size(1), "Cmd+0"), "-", it("View Source", async () => {
      if (list[at].startsWith("/") && fs.exists(list[at])) helpWindow(app, "Source of " + fs.base(list[at]), await fs.text(list[at]), win);
      else status.textContent = "Only pages on the disk show their source here.";
    }, "Cmd+U")]],
    ["Go", [it("Back", () => move(-1), "Cmd+["), it("Forward", () => move(1), "Cmd+]"), it("Home", () => go(HOME)), "-", { label: "History", menu: () => [...new Set(list)].slice(-15).reverse().map((u) => it(u === HOME ? "Home" : u.slice(0, 60), () => go(u))) }]],
    ["Bookmarks", () => [it("Add Bookmark", mark, "Cmd+D"), marks.length && { label: "Remove", menu: marks.map((m, i) => it(m[0].slice(0, 50), () => app.set({ bookmarks: (marks = marks.filter((_, j) => j !== i)) }))) }, marks.length && "-", ...marks.map(([n, u]) => it(n.slice(0, 50), () => go(u)))]],
  ] }, h("div.row.browser-bar", back, fwd, Button("Reload", () => show()), Button("Home", () => go(HOME)), bar, Button("Go", () => go(address(bar.value)), { minWidth: 34, isDefault: true }), Button("In a Tab", tab, { tip: "Open this page in a tab of the real browser" })), room, status);
  go(file || HOME);
}
