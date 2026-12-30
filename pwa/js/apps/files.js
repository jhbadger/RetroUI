// Files: a window on a folder of the desktop's disk.
import * as fs from "../fs.js";
import { Scroller, h } from "../ui.js";
import { popup } from "../menus.js";
import { iconBehaviour, iconElement, programIcon, emptyTrash, runProgram, specialMenu, trashName } from "../shell.js";
import { iconImage, launch, openPath, programFor } from "../app.js";
import { alert, askString } from "../dialogs.js";
import { getTheme } from "../theme.js";

export default function files(app, dir) {
  dir = dir && fs.stat(dir)?.dir ? dir : "/Documents";
  const grid = h("div.icon-grid"), status = h("div.status");
  let icons = [];
  const picked = () => icons.filter((i) => i.el.classList.contains("on")).map((i) => i.path);
  const inTrash = () => dir === "/Trash" || dir.startsWith("/Trash/");
  const one = () => picked()[0];

  const actions = {
    open: () => picked().forEach(openItem),
    async newFolder() {
      const n = await askString("Name of the new folder:", { initial: "New Folder" });
      if (n) await fs.mkdir(fs.unused(fs.join(dir, n.replaceAll("/", "-"))));
    },
    async rename() {
      const p = one(), n = await askString("New name:", { initial: fs.base(p) });
      if (n && n !== fs.base(p)) await fs.rename(p, fs.unused(fs.join(dir, n.replaceAll("/", "-"))));
    },
    async info() {
      const m = fs.stat(one());
      alert(`${fs.base(m.path)}\n\nKind: ${m.dir ? "Folder" : (await programFor(m.path))?.name || "File"}\nSize: ${m.dir ? fs.list(m.path).length + " items" : fs.sizeText(m.size)}\nChanged: ${new Date(m.time).toLocaleString()}\nWhere: Disk${fs.dirname(m.path)}`);
    },
    async trash() {
      for (const p of picked()) await fs.trash(p);
    },
    async restore() {
      for (const p of picked()) await fs.restore(p);
    },
    async bringIn() {
      await fs.bringIn(await fs.pickFromDevice({ multiple: true }), dir);
    },
    async takeOut() {
      for (const p of picked()) if (!fs.stat(p).dir) fs.download(fs.base(p), await fs.blob(p));
    },
    async duplicate() {
      for (const p of picked()) if (!fs.stat(p).dir) await fs.write(fs.unused(p), await fs.bytes(p));
    },
  };
  const none = () => !picked().length;
  const fileMenu = () => [
    { label: "New Folder…", command: actions.newFolder, disabled: inTrash() },
    { label: "Open", command: actions.open, disabled: none, accel: "Cmd+O" },
    { label: "Rename…", command: actions.rename, disabled: none },
    { label: "Duplicate", command: actions.duplicate, disabled: none },
    { label: "Get Info", command: actions.info, disabled: none, accel: "Cmd+I" }, "-",
    { label: "Bring In from This Device…", command: actions.bringIn, disabled: inTrash() },
    { label: "Save a Copy to This Device", command: actions.takeOut, disabled: none }, "-",
    inTrash() ? { label: "Put Back", command: actions.restore, disabled: none } : { label: `Move to ${trashName()}`, command: actions.trash, disabled: none },
    inTrash() && { label: `Empty ${trashName()}…`, command: emptyTrash, disabled: !fs.trashed().length },
  ];

  const go = (to) => {
    dir = to;
    grid.dataset.dir = dir;
    win.title = dir === "/" ? "Disk" : dir === "/Trash" ? trashName() : fs.base(dir);
    refresh();
  };
  const openItem = (p) => {
    if (fs.stat(p).dir) go(p);
    else if (inTrash()) alert(`Put “${fs.base(p)}” back before opening it.`);
    else if (fs.ext(p) === ".rbp") runProgram(p);
    else openPath(p);
  };

  let turn = 0;
  async function refresh() {
    if (!fs.exists(dir)) return go("/");
    const mine = ++turn, keep = new Set(picked()), next = [];
    for (const m of fs.list(dir)) {
      const isProgram = fs.ext(m.path) === ".rbp", a = m.dir ? null : await programFor(m.path);
      const image = m.dir ? null : isProgram ? (await programIcon(m.path)).image : a ? iconImage(a.icon) : null;
      next.push({ path: m.path, el: iconElement({ kind: m.dir ? "folder" : "document", image, label: fs.base(m.path) }) });
    }
    if (mine !== turn) return;
    icons = next;
    for (const it of icons) {
      if (fs.stat(it.path)?.dir) it.el.dataset.dir = it.path;
      iconBehaviour(it.el, {
        open: () => openItem(it.path),
        pick: (el, e) => {
          if (e.shiftKey || e.metaKey || e.ctrlKey) el.pick(!el.classList.contains("on"));
          else if (!el.classList.contains("on")) icons.forEach((x) => x.el.pick(x === it));
        },
        menu: (e) => popup([{ label: "Open", command: actions.open }, fs.ext(it.path) === ".rbp" && { label: "Edit in Builder", command: () => launch("builder", it.path) }, "-", ...fileMenu().slice(2)], e),
        drop: async (target) => {
          const to = target?.closest?.("[data-dir], [data-trash]");
          if (!to || (to.dataset.dir === dir && !to.dataset.trash)) return;
          for (const p of picked()) {
            if (to.dataset.trash) await fs.trash(p);
            else if (to.dataset.dir !== p && !to.dataset.dir.startsWith(p + "/")) await fs.rename(p, fs.unused(fs.join(to.dataset.dir, fs.base(p))));
          }
        },
      });
      if (keep.has(it.path)) it.el.pick(true);
    }
    grid.replaceChildren(...icons.map((i) => i.el));
    status.textContent = icons.length ? `${icons.length} item${icons.length > 1 ? "s" : ""}` : "Nothing here yet";
  }
  grid.addEventListener("pointerdown", (e) => e.target === grid && icons.forEach((i) => i.el.pick(false)));
  grid.addEventListener("contextmenu", (e) => e.target === grid && popup(fileMenu(), e));

  const win = app.window({ title: "Files", width: 470, height: 300, menus: [
    ["File", fileMenu],
    ["Go", () => [{ label: "Enclosing Folder", command: () => go(fs.dirname(dir)), disabled: dir === "/", accel: "Cmd+Up" }, "-",
      ...["/", "/bin", "/Documents", "/Gameboy", "/Pictures", "/Programs", "/Stacks"].map((p) => ({ label: p === "/" ? "Disk" : fs.base(p), command: () => go(p) })),
      { label: trashName(), command: () => go("/Trash") }]],
    ["Special", specialMenu],
  ] }, Scroller(grid), status);
  win.body.firstChild.classList.add("fill");
  win.onkey = (e) => {
    if (e.key === "Backspace" || e.key === "Delete") actions.trash();
    else if (e.key === "Enter") actions.open();
  };
  app.onEnd(fs.onFiles(refresh));
  app.onTheme(() => (refresh(), getTheme()));
  go(dir);
}
