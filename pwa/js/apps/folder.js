// A folder on the desktop: the programs of one category.
import { Scroller, h } from "../ui.js";
import { popup } from "../menus.js";
import { groupApps, iconBehaviour, iconElement, specialMenu } from "../shell.js";
import { iconImage, launch } from "../app.js";

export default function folder(app, group) {
  const icons = groupApps(group).map((a) => ({ id: a.id, el: iconElement({ image: iconImage(a.icon), label: a.name }) }));
  const pick = (el) => icons.forEach((i) => i.el.pick(i.el === el));
  const picked = () => icons.find((i) => i.el.classList.contains("on"));
  const open = () => picked() && launch(picked().id);
  for (const { id, el } of icons) {
    iconBehaviour(el, { open: () => launch(id), pick, menu: (e) => popup([{ label: "Open", command: () => launch(id) }], e) });
  }
  const grid = h("div.icon-grid", ...icons.map((i) => i.el));
  grid.addEventListener("pointerdown", (e) => e.target === grid && pick(null));

  const win = app.window({ title: group, width: 380, height: 220, menus: [
    ["File", () => [{ label: "Open", command: open, disabled: !picked(), accel: "Cmd+O" }, { label: "Close", command: () => win.close(), accel: "Cmd+W" }]],
    ["Special", specialMenu],
  ] }, Scroller(grid), h("div.status", `${icons.length} programs`));
  win.body.firstChild.classList.add("fill");
  win.onkey = (e) => e.key === "Enter" && open();
  app.onTheme(() => icons.forEach((i) => i.el.draw()));
}
