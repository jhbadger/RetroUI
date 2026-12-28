import { Scroller, clamp, h } from "../ui.js";

// Covers in rows, for Magazine Rack and Radio Theatre.  cover(item) gives [picture, name, a line
// under it];  onpick(item), onopen(item), onend() when the last ones come into view.
export function Covers({ name, cover, onpick, onopen, onend }) {
  const grid = h("div.mag-grid", { role: "listbox", tabIndex: 0, ariaLabel: name }), el = Scroller(grid, { unit: 60 });
  let items = [], index = -1;
  const item = (it) => {
    const [picture, name, line] = cover(it);
    return h("div.mag-item", { role: "option", title: it.title }, h("div.mag-cover", picture), h("div.mag-name", name), h("div.mag-date", line || "\u00a0"));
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
    if (more) grid.append(...list.slice(items.length).map(item));
    else {
      grid.replaceChildren(...list.map(item));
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
