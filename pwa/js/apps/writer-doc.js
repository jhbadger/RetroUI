// What a Writer document is, and its HTML files (the same ones demo_writer.py reads and writes).
//
// A document is a list of blocks:
//   {k: "p", runs: [[text, style], ...]}       a paragraph
//   {k: "ruler", data}                          formats the paragraphs below it; inches
//   {k: "break"}                                a new page starts here (demo_writer.py leaves these out)
//   {k: "picture", data: {bits, mask, x, w, h}} on a line of its own; points
import { FONTS } from "../bits.js";
import { itemPicture } from "../accessories.js";

export const PLAIN = { b: false, i: false, u: false, outline: false, shadow: false, rise: 0, font: "New York", size: 14 };
export const RULER = { left: 0, indent: 0, right: 6, tabs: [], spacing: 1, align: "left" };
const GENERATOR = "RetroUI Writer", BOLD = new Set(["B", "STRONG", "H1", "H2", "H3", "H4", "H5", "H6"]), ITALIC = new Set(["I", "EM", "CITE"]);
const BLOCKS = new Set(["P", "DIV", "H1", "H2", "H3", "H4", "H5", "H6", "LI", "TR", "BLOCKQUOTE", "PRE", "UL", "OL", "TABLE", "SECTION", "ARTICLE"]);

export const same = (a, b) => a === b || JSON.stringify(a) === JSON.stringify(b);
export const points = (st) => (st.rise ? Math.max(6, Math.round(st.size * 0.7)) : st.size);
export const family = (font) => [font, ...(FONTS[font] || [])].map((f) => `'${f.replaceAll("'", "")}'`).join(", ") + ", serif";
export const style = (st, more = {}) => {
  const s = { ...st, ...more };
  return { b: !!s.b, i: !!s.i, u: !!s.u, outline: !!s.outline, shadow: !!s.shadow, rise: s.rise || 0, font: s.font, size: s.size };
};
export function addRun(runs, text, st) {
  if (!text) return runs;
  const last = runs.at(-1);
  if (last && same(last[1], st)) last[0] += text;
  else runs.push([text, st]);
  return runs;
}
export const length = (b) => (b.k === "p" ? b.runs.reduce((n, r) => n + r[0].length, 0) : 1);
export const textOf = (b) => (b.k === "p" ? b.runs.map((r) => r[0]).join("") : "\ufffc");
export const plainText = (blocks) => blocks.filter((b) => b.k === "p").map(textOf).join("\n");
// The runs of a paragraph between two places.
export function slice(b, from, to = Infinity) {
  const out = [];
  let at = 0;
  for (const [t, st] of b.runs) {
    addRun(out, t.slice(Math.max(0, from - at), Math.max(0, to - at)), st);
    at += t.length;
  }
  return out;
}
export const fromText = (text, st = PLAIN) => text.replace(/\r\n?/g, "\n").split("\n").map((t) => ({ k: "p", runs: addRun([], t, st) }));

// The style of a character, as CSS.
export function css(st) {
  const out = { "font-family": family(st.font), "font-size": points(st) + "px" };
  if (st.b) out["font-weight"] = "bold";
  if (st.i) out["font-style"] = "italic";
  if (st.u) out["text-decoration"] = "underline";
  return Object.assign(out, extras(st));
}
const extras = (st) => ({
  ...(st.outline && { color: "white", "-webkit-text-stroke": "1px black" }),
  ...(st.shadow && { "text-shadow": "2px 2px 0 black" }),
  ...(st.rise && { "vertical-align": st.rise > 0 ? "super" : "sub" }),
});
const line = (o) => Object.entries(o).map(([k, v]) => `${k}: ${v}`).join("; ");
const esc = (s) => s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
const attr = (s) => esc(s).replaceAll('"', "&quot;").replaceAll("'", "&#x27;");

export function toHtml(blocks, title) {
  const out = [`<!DOCTYPE html>\n<html><head><meta charset="utf-8"><meta name="generator" content="${GENERATOR}"><title>${esc(title)}</title></head><body style="font-family: serif; white-space: pre-wrap">`];
  let ruled = false;
  blocks.forEach((b, i) => {
    if (b.k === "ruler") {
      const r = b.data;
      out.push(`${ruled ? "</div>" : ""}<div data-ruler='${attr(JSON.stringify(r))}' style='margin-left: ${r.left}in; text-indent: ${r.indent - r.left}in; width: ${Math.max(0.5, r.right - r.left)}in; text-align: ${r.align === "full" ? "justify" : r.align}; line-height: ${+(1.2 * r.spacing).toFixed(3)}'>`);
      ruled = true;
      return;
    }
    if (b.k === "break") {
      out.push(`<div data-break="page" style="break-after: page"></div>`);
      return;
    }
    const end = i < blocks.length - 1;
    if (b.k === "picture") {
      const p = b.data, [bits, mask] = itemPicture(p);
      out.push(`<img data-picture='${attr(JSON.stringify(p))}' width='${p.w}' height='${p.h}' style='margin-left: ${p.x}px; image-rendering: pixelated' src='${bits.canvas({ mask }).toDataURL()}'>${end ? "<br>\n" : ""}`);
      return;
    }
    const runs = b.runs.length ? b.runs.map((r) => [...r]) : [["", PLAIN]];
    if (end) runs.at(-1)[0] += "\n";
    for (const [text, st] of runs) {
      let s = esc(text).replaceAll("\n", "<br>\n");
      if (!same({ ...st, b: 0, i: 0, u: 0 }, { ...PLAIN, b: 0, i: 0, u: 0 }))
        s = `<span data-w="${attr([+st.outline, +st.shadow, st.rise, st.size, st.font].join(","))}" style="${attr(line({ "font-family": family(st.font), "font-size": points(st) + "px", ...extras(st) }))}">${s}</span>`;
      for (const [k, tag] of [["u", "u"], ["i", "i"], ["b", "b"]]) if (st[k]) s = `<${tag}>${s}</${tag}>`;
      out.push(s);
    }
  });
  return out.join("") + (ruled ? "</div>" : "") + "</body></html>\n";
}

// Our own HTML, or anyone's simple HTML.  Parsed, never put on the page.
export function fromHtml(source) {
  const page = new DOMParser().parseFromString(source, "text/html"), ours = page.querySelector("meta[name=generator]")?.content === GENERATOR;
  const blocks = [];
  let cur = null, swallow = false;
  const flush = (force) => {
    if (cur || force) blocks.push({ k: "p", runs: cur || [] });
    cur = null;
  };
  const say = (text, st) => {
    if (!ours) {
      text = text.replace(/\s+/g, " ");
      if (!cur || /\s$/.test(cur.at(-1)?.[0] || " ")) text = text.trimStart();
    } else text = text.replaceAll("\n", "");
    if (!text) return;
    swallow = false;
    addRun((cur ||= []), text, st);
  };
  const walk = (node, st) => {
    for (const n of node.childNodes) {
      if (n.nodeType === 3) {
        say(n.data, st);
        continue;
      }
      if (n.nodeType !== 1 || ["SCRIPT", "STYLE", "TITLE", "HEAD", "TEMPLATE"].includes(n.tagName)) continue;
      const tag = n.tagName, more = {};
      if (BOLD.has(tag)) more.b = true;
      if (ITALIC.has(tag)) more.i = true;
      if (tag === "U") more.u = true;
      const w = tag === "SPAN" && n.dataset.w?.match(/^([01]),([01]),(-?\d+),(\d+),(.*)$/s);
      if (w) Object.assign(more, { outline: w[1] === "1", shadow: w[2] === "1", rise: Math.sign(w[3]), size: Math.max(4, Math.min(200, +w[4])), font: w[5] });
      if (tag === "BR") {
        if (!swallow) flush(true);
        swallow = false;
        continue;
      }
      try {
        if (ours && n.dataset.ruler) {
          const r = { ...RULER, ...JSON.parse(n.dataset.ruler) }, num = (v) => (Number.isFinite(+v) ? +v : 0);
          flush();
          blocks.push({ k: "ruler", data: { left: num(r.left), indent: num(r.indent), right: num(r.right), tabs: r.tabs.map(([x, kind]) => [num(x), String(kind)]), spacing: num(r.spacing) || 1, align: ["left", "center", "right", "full"].includes(r.align) ? r.align : "left" } });
          swallow = false;
        }
        if (ours && n.dataset.break) {
          flush();
          blocks.push({ k: "break" });
          swallow = false;
          continue;
        }
        if (ours && tag === "IMG" && n.dataset.picture) {
          const p = JSON.parse(n.dataset.picture);
          itemPicture(p);
          flush();
          blocks.push({ k: "picture", data: { bits: p.bits, mask: p.mask, x: Math.max(0, +p.x || 0), w: Math.max(1, +p.w), h: Math.max(1, +p.h) } });
          swallow = true; // the return after a picture is the picture's
          continue;
        }
      } catch { /* damaged: carry on with the words */ }
      const isBlock = !ours && BLOCKS.has(tag);
      if (isBlock) flush();
      if (tag === "LI" && !ours) cur = [["• ", style(st)]];
      walk(n, style(st, more));
      if (isBlock) flush();
    }
  };
  walk(page.body, PLAIN);
  if (cur || !blocks.length || blocks.at(-1).k !== "p" || (ours && /<br>\s*(<\/(b|i|u|span|div)>)*<\/body>/.test(source))) flush(true);
  return blocks;
}
