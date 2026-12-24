// Viewer: looks at pictures and PDF documents.  After demo_viewer.py.
// Pictures are drawn here; a PDF is shown by the browser's own PDF viewer,
// and presented as slides by present.js.
import * as fs from "../fs.js";
import { getTheme } from "../theme.js";
import { Button, Scroller, Separator, clamp, h, row, soon, spring, Stage } from "../ui.js";
import { alert, askString, openFile } from "../dialogs.js";
import { printPages } from "../accessories.js";
import { loadImage, toCanvas } from "./common.js";
import { present } from "./present.js";

const EXTS = [".png", ".gif", ".jpg", ".jpeg", ".webp", ".bmp", ".svg", ".avif", ".pdf"];
const ZOOMS = [0.05, 0.1, 0.17, 0.25, 0.33, 0.5, 0.67, 0.75, 1, 1.25, 1.5, 2, 3, 4, 6, 8, 16];

export default async function viewer(app, file) {
  app.aboutText = "Looks at pictures and PDF documents.\n\nThe arrow keys go through the other pictures in the folder.  Present shows a PDF page by page on the whole screen.";
  await open(app, file);
}
async function open(app, file) {
  let im = null, path = null, zoom = null, rot = 0, files = [], url = null, slide = 1, layout = null;
  const size = () => (rot % 180 ? [im.height, im.width] : [im.width, im.height]);
  const room = () => [area.clientWidth, area.clientHeight];
  const scale = () => zoom ?? Math.min(1, room()[0] / size()[0], room()[1] / size()[1]);
  const view = Stage((c, w, ht) => {
    if (!im) return;
    const k = scale(), g = c.ctx;
    g.save();
    g.imageSmoothingEnabled = k < 3;
    g.imageSmoothingQuality = "high";
    g.translate(w / 2, ht / 2);
    g.rotate((rot * Math.PI) / 180);
    g.drawImage(im, (-im.width * k) / 2, (-im.height * k) / 2, im.width * k, im.height * k);
    g.restore();
  }, { width: 10, height: 10, down(x, y, e) {
    grab = [e.clientX + area.scrollLeft, e.clientY + area.scrollTop];
  }, move(x, y, e) {
    area.scrollLeft = grab[0] - e.clientX;
    area.scrollTop = grab[1] - e.clientY;
  }, dbl: () => set(zoom === null ? 1 : null) });
  let grab = [0, 0];
  view.style.cursor = "grab";
  const area = h("div.viewer-area", view), pdf = h("iframe.viewer-pdf", { title: "PDF document", hidden: true }), scroller = Scroller(area, { x: true }), status = h("div.status");
  scroller.style.flex = "1";
  function show() {
    if (im) {
      const k = scale(), [w, ht] = size();
      view.size(Math.max(1, Math.floor(w * k)), Math.max(1, Math.floor(ht * k)));
    }
    const i = files.indexOf(path);
    status.textContent = !path ? "No file open" : [files.length > 1 && `${i + 1} of ${files.length}`, fs.base(path), im && `${im.width} × ${im.height}`, im && `${Math.round(scale() * 100)}%${zoom === null ? " (fit)" : ""}`, rot && `rotated ${rot}°`].filter(Boolean).join("  •  ");
    scroller.sync();
  }
  // Change the size, keeping the middle in the middle.
  function set(z) {
    if (!im) return;
    const [w, ht] = room(), fx = (area.scrollLeft + w / 2) / Math.max(w, area.scrollWidth), fy = (area.scrollTop + ht / 2) / Math.max(ht, area.scrollHeight);
    zoom = z && clamp(z, ZOOMS[0], Math.min(16, Math.sqrt(48e6 / (im.width * im.height))));
    show();
    area.scrollLeft = fx * area.scrollWidth - w / 2;
    area.scrollTop = fy * area.scrollHeight - ht / 2;
  }
  const step = (n) => im && set(n > 0 ? ZOOMS.find((z) => z > scale() * 1.001) || 16 : ZOOMS.findLast((z) => z < scale() / 1.001) || ZOOMS[0]);
  const turn = (n) => {
    rot = (rot + n + 360) % 360;
    show();
  };
  async function load(p) {
    try {
      const isPdf = fs.ext(p) === ".pdf", got = isPdf ? null : toCanvas(await loadImage(p));
      if (url) URL.revokeObjectURL(url);
      url = isPdf ? URL.createObjectURL(new Blob([await fs.bytes(p)], { type: "application/pdf" })) : null;
      [im, path, zoom, rot] = [got, p, null, 0];
      [slide, layout] = [1, null];
      presentBtn.hidden = !isPdf;
      presentBtn.update();
      const outside = isPdf && navigator.pdfViewerEnabled === false; // Android: no viewer inside pages
      pdf.hidden = !isPdf || outside;
      scroller.hidden = isPdf && !outside;
      if (outside) {
        view.size(1, 1);
        window.open(url, "_blank");
      } else if (isPdf) pdf.src = url;
      const folder = fs.dirname(p);
      files = fs.list(folder).map((f) => f.path ?? fs.join(folder, f.name)).filter((f) => EXTS.includes(fs.ext(f))).sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" }));
      win.title = fs.base(p);
      show();
      soon(view);
    } catch (e) {
      alert(`“${fs.base(p)}” could not be opened.\n\n${e.message}`, { icon: "stop" });
    }
  }
  async function slides(from = slide) {
    try {
      const p = path, got = await present(fs.bytes(p), from, fs.base(p), layout);
      if (p === path) ({ page: slide, layout } = got);
    } catch (e) {
      alert(`“${fs.base(path)}” could not be presented.\n\n${e.message}`, { icon: "stop" });
    }
  }
  const slidesFrom = async () => {
    const n = parseInt(await askString("Start at page:", { title: "Present", initial: String(slide) }));
    if (n > 0) slides(n);
  };
  const presentBtn = Button("Present", () => slides(), { tip: "Show the pages as slides" });
  presentBtn.hidden = true;
  const go = (n) => files.length > 1 && load(files[(files.indexOf(path) + n + files.length) % files.length]);
  const b = (text, fn, tip) => Button(text, fn, { minWidth: 32, tip });
  const it = (label, command, accel, more) => ({ label, command, accel, ...more });
  const win = app.window({ title: "Viewer", width: 640, height: 480, menus: [
    ["File", () => [it("New Window", () => open(app), "Cmd+N"), it("Open…", choose, "Cmd+O"), "-", it("Next", () => go(1), null, { disabled: files.length < 2 }), it("Previous", () => go(-1), null, { disabled: files.length < 2 }), "-",
      it("Get Info", async () => {
        const n = (await fs.bytes(path)).length;
        alert(`${fs.base(path)}\n\nFolder: ${fs.dirname(path)}\nSize: ${fs.sizeText(n)}${im ? `\nPixels: ${im.width} × ${im.height}` : ""}`);
      }, "Cmd+I", { disabled: !path }), it("Download", async () => fs.download(fs.base(path), await fs.blob(path)), null, { disabled: !path }),
      it("Print…", () => (im ? printPages([im], { margin: "0.5in" }) : pdf.contentWindow.print()), "Cmd+P", { disabled: !path }), "-", it("Close", () => win.close(), "Cmd+W")]],
    ["View", () => [it("Zoom In", () => step(1), "Cmd+="), it("Zoom Out", () => step(-1), "Cmd+-"), it("Actual Size", () => set(1), "Cmd+1"), it("Fit Window", () => set(null), "Cmd+0"), "-",
      it("Rotate Right", () => turn(90), "Cmd+R"), it("Rotate Left", () => turn(-90), "Cmd+L")].map((m) => (m === "-" ? m : { ...m, disabled: !im })).concat("-", it("Present", () => slides(), "Cmd+Shift+P", { disabled: !url }), it("Present from Page…", slidesFrom, null, { disabled: !url }))],
  ] }, row(b("◀", () => go(-1), "Previous"), b("▶", () => go(1), "Next"), b("−", () => step(-1), "Smaller"), b("+", () => step(1), "Larger"), b("1:1", () => set(1), "Actual size"), b("Fit", () => set(null), "Fit the window"), b("↻", () => turn(90), "Rotate"), presentBtn, spring()), Separator(), scroller, pdf, status);
  win.body.firstChild.classList.add("toolbar");
  async function choose() {
    const p = await openFile({ exts: EXTS, dir: path ? fs.dirname(path) : "/Pictures" });
    if (p) load(p);
  }
  win.onresize = show;
  win.onkey = (e) => {
    if (e.metaKey || e.ctrlKey) return;
    const fn = { ArrowRight: () => go(1), ArrowLeft: () => go(-1), " ": () => go(1), "+": () => step(1), "=": () => step(1), "-": () => step(-1), 0: () => set(null), 1: () => set(1) }[e.key];
    if (!fn) return;
    e.preventDefault();
    fn();
  };
  app.onEnd(() => url && URL.revokeObjectURL(url));
  app.onTheme(show);
  show();
  if (file) await load(file);
  else choose();
}
