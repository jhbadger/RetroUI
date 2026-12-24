// EPUB books: their chapters, contents and pictures, made safe to show.
import { unzip } from "../zip.js";

const text = (bytes) => new TextDecoder().decode(bytes);
const xml = (s) => new DOMParser().parseFromString(s, "application/xml");
const all = (el, name) => [...el.getElementsByTagNameNS("*", name)];
const words = (el) => (el?.textContent || "").replace(/\s+/g, " ").trim();
export function resolve(base, href) {
  const path = decodeURIComponent(href.split("#")[0].split("?")[0]), out = [];
  for (const p of (path.startsWith("/") ? path : base + "/" + path).split("/")) p === ".." ? out.pop() : p && p !== "." && out.push(p);
  return out.join("/");
}
const dir = (p) => p.split("/").slice(0, -1).join("/");
const fragment = (href) => {
  const f = href.split("#")[1] || "";
  try {
    return decodeURIComponent(f);
  } catch {
    return f;
  }
};

export class Book {
  constructor(bytes) {
    this.files = unzip(bytes);
    const opfPath = all(xml(this.text("META-INF/container.xml")), "rootfile")[0]?.getAttribute("full-path");
    if (!opfPath) throw new Error("It is not an EPUB book.");
    if (this.files.has("META-INF/encryption.xml") && !/font|obfuscation/i.test(this.text("META-INF/encryption.xml"))) throw new Error("It is locked with copy protection.");
    const opf = xml(this.text(opfPath)), base = dir(opfPath), items = new Map();
    for (const i of all(opf, "item")) items.set(i.getAttribute("id"), { path: resolve(base, i.getAttribute("href") || ""), type: i.getAttribute("media-type") || "", props: (i.getAttribute("properties") || "").split(/\s+/) });
    this.title = words(all(opf, "title")[0]) || "Untitled";
    this.author = all(opf, "creator").map(words).join(", ");
    this.types = new Map([...items.values()].map((i) => [i.path, i.type]));
    const spine = all(opf, "spine")[0];
    this.chapters = all(opf, "itemref").map((r) => items.get(r.getAttribute("idref"))?.path).filter((p) => p && this.files.has(p));
    if (!this.chapters.length) throw new Error("It has no chapters.");
    this.toc = this.#contents(items, spine?.getAttribute("toc")).filter((e) => this.chapters.includes(e.path));
    if (!this.toc.length) this.toc = this.chapters.map((path, i) => ({ depth: 0, title: `Section ${i + 1}`, path, frag: "" }));
    this.docs = new Map();
    this.urls = new Map();
  }
  bytes(path) {
    return this.files.get(path)?.();
  }
  text(path) {
    const b = this.bytes(path);
    return b ? text(b) : "";
  }
  #contents(items, ncxId) {
    const out = [], nav = [...items.values()].find((i) => i.props.includes("nav")), ncx = items.get(ncxId) || [...items.values()].find((i) => i.type === "application/x-dtbncx+xml");
    if (nav) {
      const page = new DOMParser().parseFromString(this.text(nav.path), "text/html"), base = dir(nav.path);
      const list = [...page.querySelectorAll("nav")].find((n) => /toc/.test(n.getAttribute("epub:type") || "")) || page.querySelector("nav");
      const walk = (ol, depth) => {
        for (const li of ol?.children || []) {
          const a = li.querySelector(":scope > a, :scope > span"), href = a?.getAttribute("href");
          if (a) out.push({ depth, title: words(a), path: href ? resolve(base, href) || nav.path : null, frag: fragment(href || "") });
          walk(li.querySelector(":scope > ol"), depth + 1);
        }
      };
      walk(list?.querySelector("ol"), 0);
      out.forEach((e, i) => e.path || Object.assign(e, { path: out.slice(i).find((n) => n.path)?.path })); // a heading goes to what it heads
    }
    if (!out.length && ncx) {
      const base = dir(ncx.path), walk = (el, depth) => {
        for (const p of el.children) if (p.localName === "navPoint") {
          const src = [...p.children].find((c) => c.localName === "content")?.getAttribute("src") || "";
          out.push({ depth, title: words([...p.children].find((c) => c.localName === "navLabel")), path: resolve(base, src), frag: fragment(src) });
          walk(p, depth + 1);
        }
      };
      all(xml(this.text(ncx.path)), "navMap").forEach((m) => walk(m, 0));
    }
    return out;
  }
  // The address of a picture inside the book.
  url(path) {
    if (!this.urls.has(path)) {
      const b = this.bytes(path);
      this.urls.set(path, b ? URL.createObjectURL(new Blob([b], { type: this.types.get(path) || (/\.svg$/i.test(path) ? "image/svg+xml" : "") })) : null);
    }
    return this.urls.get(path);
  }
  close() {
    for (const u of this.urls.values()) if (u) URL.revokeObjectURL(u);
  }
  // Chapter i, rebuilt from nothing but plain elements: no scripts, styles or outside pictures.
  chapter(i) {
    if (!this.docs.has(i)) {
      const path = this.chapters[i], src = this.text(path);
      let page = /xhtml|xml/.test(this.types.get(path) || "") ? xml(src.replace(/&([a-z]+\d*);/gi, (m, n) => (/^(amp|lt|gt|quot|apos)$/.test(n) ? m : entity(m)))) : null;
      if (!page || page.querySelector("parsererror")) page = new DOMParser().parseFromString(src, "text/html");
      const out = document.createElement("div");
      copyInto(page.querySelector("body") || page.documentElement, out, this, dir(path));
      this.docs.set(i, out);
    }
    return this.docs.get(i).cloneNode(true);
  }
  plain(i) {
    this.words ||= new Map();
    if (!this.words.has(i)) this.words.set(i, this.chapter(i).textContent);
    return this.words.get(i);
  }
}
const entities = document.createElement("textarea");
const entity = (m) => {
  entities.innerHTML = m; // a single named entity: a textarea holds only text
  return entities.value.replace(/[&<]/g, (c) => (c === "&" ? "&amp;" : "&lt;"));
};
const TAGS = new Set(("p div section article aside header footer main nav h1 h2 h3 h4 h5 h6 span a b strong i em cite var dfn u s del ins small big sub sup code tt kbd samp pre blockquote q " +
  "ul ol li dl dt dd table caption colgroup col thead tbody tfoot tr th td br hr img figure figcaption abbr address time mark ruby rt rp wbr center details summary").split(" "));
const MATH = new Set(("math mrow mi mn mo ms mtext mspace mfrac msqrt mroot mstyle merror mpadded mphantom msub msup msubsup munder mover munderover mmultiscripts mprescripts none mtable mtr mtd semantics").split(" "));
const GONE = new Set("script style head title template iframe object embed form input button select textarea link meta base annotation annotation-xml noscript audio video".split(" "));
const KEEP = ["id", "colspan", "rowspan", "start", "value", "type", "dir", "lang", "title", "reversed"];
const MKEEP = ["display", "mathvariant", "stretchy", "fence", "separator", "accent", "accentunder", "linethickness", "columnalign", "width", "height", "lspace", "rspace", "displaystyle", "scriptlevel", "form", "largeop", "movablelimits", "minsize", "maxsize", "columnspan", "rowspan"];
function copyInto(from, to, book, base, math = false) {
  for (const n of from.childNodes) {
    if (n.nodeType === 3 || n.nodeType === 4) {
      to.append(document.createTextNode(n.data));
      continue;
    }
    if (n.nodeType !== 1) continue;
    const tag = n.localName.toLowerCase();
    if (GONE.has(tag)) continue;
    if (tag === "svg" || tag === "image" || tag === "img") { // covers are often a picture inside an SVG
      for (const im of tag === "svg" ? all(n, "image") : [n]) {
        const href = im.getAttribute("src") || im.getAttribute("href") || im.getAttribute("xlink:href") || im.getAttributeNS("http://www.w3.org/1999/xlink", "href");
        const own = href && !/^[a-z][a-z\d+.-]*:/i.test(href) && book.url(resolve(base, href)), el = document.createElement("img");
        el.alt = im.getAttribute("alt") || "";
        if (own) el.src = own;
        if (n.id) el.id = "bk-" + n.id;
        const w = parseInt(im.getAttribute("width"));
        if (tag === "img" && w && !/%/.test(im.getAttribute("width"))) el.width = w;
        to.append(own ? el : document.createTextNode(el.alt ? `[${el.alt}]` : ""));
      }
      continue;
    }
    const m = tag === "math" || (math && MATH.has(tag)), known = m || (!math && TAGS.has(tag));
    const el = known ? (m ? document.createElementNS("http://www.w3.org/1998/Math/MathML", tag) : document.createElement(tag)) : math ? document.createDocumentFragment() : document.createElement("span");
    if (el.nodeType === 1) for (const k of m ? MKEEP : KEEP) if (n.hasAttribute(k)) el.setAttribute(k, k === "id" ? "bk-" + n.getAttribute(k) : n.getAttribute(k));
    const name = !m && tag === "a" && !n.id && n.getAttribute("name");
    if (name) el.id = "bk-" + name;
    if (tag === "a") {
      const href = n.getAttribute("href");
      if (href && /^(https?|mailto):/i.test(href)) el.dataset.web = href;
      else if (href && !/^[a-z][a-z\d+.-]*:/i.test(href)) Object.assign(el.dataset, { path: href.startsWith("#") ? "" : resolve(base, href), frag: fragment(href) });
      if (href) Object.assign(el, { tabIndex: 0, role: "link" });
    }
    copyInto(n, el, book, base, m);
    to.append(el);
  }
}
