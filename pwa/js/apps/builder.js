// Builder: draw a window, write the JavaScript behind it, run it.
import { Button, Check, Field, Label, List, Stage, TextArea, clamp, col, drag, h, row, soon, spring } from "../ui.js";
import { Combo, MenuBar, isText, popup } from "../menus.js";
import { area } from "../windows.js";
import { alert, askColor, confirm, openFile, saveFile, saveFirst } from "../dialogs.js";
import { getTheme } from "../theme.js";
import { IMAGES_EXT, loadImage, pasteText, toCanvas } from "./common.js";
import * as d from "../draw.js";
import * as fs from "../fs.js";
import { iconImage } from "../app.js";
import { CodeEdit, replaceAll } from "../codeedit.js";
import { checkSyntax, functionsIn, show } from "../script.js";
import * as M from "./builder-model.js";
import { boxFor, makeWidget, menusOf, runProgram, styleWidget, validColor } from "./builder-run.js";

const { KINDS, uid, refOf } = M;
const GRID = 8, snap = (v) => Math.round(v / GRID) * GRID;
const LABELS = { name: "(Name)", slot: "Array Index", text: "Text", title: "Title", x: "Left", y: "Top", w: "Width", h: "Height", font: "Font", anchor: "Alignment", default: "Default",
  checked: "Checked", group: "Group", items: "Items", value: "Value", maximum: "Maximum", minimum: "Minimum", interval: "Interval (ms)", enabled: "Enabled", wrap: "Word Wrap",
  resizable: "Resizable", icon: "Icon", back: "Back Color", fore: "Fore Color", fontsize: "Font Size", bold: "Bold", italic: "Italic", tip: "ToolTip", pointer: "Pointer",
  tab: "Tab Index", password: "Password", maxlength: "Max Length", locked: "Locked", index: "Selected", vertical: "Vertical", picture: "Picture", stretch: "Stretch", center: "Centered", menu: "Menu" };
const CHOICES = { font: ["ui", "title", "small", "text"], anchor: ["w", "center", "e"], pointer: ["default", "hand", "cross", "text", "wait", "help"] };
const LOOK = "back, .fore, .fontsize, .bold, .italic, .tip, .pointer", MOST = "enabled, .visible, .left, .top, .focus()";
const CODE_PROPS = { Label: "text, .value, .visible, .left, .top, ." + LOOK, Button: "text, .enabled, .visible, .focus(), .tip", TextBox: `text, .value, .locked, .password, .maxlength, .${MOST}, .${LOOK}`,
  TextArea: `text, .value, .${MOST}, .${LOOK}`, CheckBox: "checked, .text, ." + MOST, RadioButton: "checked, .text, ." + MOST, ListBox: `items, .index, .text, .${MOST}, .${LOOK}`,
  ComboBox: "items, .index, .text, .enabled, .visible, .tip", Slider: "value, .minimum, .maximum, .enabled, .visible, .tip", Image: "picture, .stretch, .visible, .left, .top, .back, .tip",
  Canvas: "line(), .rect(), .oval(), .circle(), .polygon(), .write(), .pset(), .clear(), .back, .visible", GroupBox: "text, .visible, .back", ProgressBar: "value, .maximum, .visible", Timer: "enabled, .interval" };

const HELP = `BUILDER

Draw a program's window the way you would in the classic visual BASIC environments, then write the code behind it in JavaScript.

THE WINDOWS
Toolbox: pick a control, then drag out its shape on the form.  Double-click one to drop it in the middle.
The form: drag controls to move them, drag the black handles to size them.  Arrow keys nudge (with Shift, a whole grid step), Delete removes.  Drag a box round controls, or Shift-click, to pick several.  Controls let go over a GroupBox go inside it.
Properties: edits the picked control, or the form.
Code: one page for each form.  Double-click a control to write what it does.
Output: what print() writes.
Debug: variables of the stopped program, and an Immediate line that runs whatever you type.

CODE
Each event is a function named after the control:

  function Button1_click() {
    Text1.value += 1                 // .value reads numbers as numbers
    Label1.text = "Clicked!"
    if (Check1.checked) msgbox("Hello, " + Text1.text)
  }

  function Text1_keyPress(key) {     // key events get the key,
    if (key === "q") return false    // mouse events the button and position
  }                                  // false cancels the key

Everything on the form is there under its name.  Form is the first window; other forms go by their own names: Form2.show(), Form2.show({modal: true}), Form2.hide().

  msgbox("Delete it?", {buttons: "yesno", icon: "warning"})    gives "Yes" or "No"
      buttons: ok, okcancel, yesno, yesnocancel, retrycancel, or a list of your own
  inputbox("Your name?", {default: "Ann"})      gives the text, or null
  wait(0.5)                                     pauses for half a second
  readFile("/Documents/x.txt"), writeFile(path, text), chooseFile([".txt"]), chooseSaveFile("x.txt")
  chooseColor("#ff0000"), beep(), play("c4q d e f")

These wait for the answer by themselves: there is no need for await.

Canvas: line(x1, y1, x2, y2, color, width), rect(x1, y1, x2, y2, color, fill), oval(...), circle(x, y, r, color, fill), polygon([x, y, ...], color, fill), write(x, y, text, color, size), pset(x, y, color), clear().

Lists: List1.items is an ordinary array.  List1.items.push("more") shows at once.

CONTROL ARRAYS
Edit > Add to Control Array gives a control a twin of the same name: Size[0], Size[1].  They share function Size_click(index).

DEBUGGING
F9, or a click on a line number, sets a breakpoint.  The program stops there: Continue (F5), Step Into (F8), Step Over (Shift+F8), Step Out.  Breakpoints work in named functions.

FILES
Programs are saved as .rbp files in Programs.  File > Add to Desktop puts one on the desktop with its own icon.  File > Open also reads programs made with the Python Builder: the window comes over as it is, and the code is turned into JavaScript as far as that can be done by rule, so read it through before you rely on it.`;

// A 16 x 16 picture of a tool.
function toolPicture(c, kind, x, y, ink, paper, accent) {
  const F = (a, b, p, q, col) => d.fill(c, x + a, y + b, x + p, y + q, col), B = (a, b, p, q) => d.frame(c, x + a, y + b, x + p, y + q, ink);
  const H = (a, b, yy, col = ink) => d.hline(c, x + a, x + b, y + yy, col), V = (a, b, q, col = ink) => d.vline(c, x + a, y + b, y + q, col);
  const P = (pts, fill, outline = ink) => c.create_polygon(...pts.map((v, i) => v + (i % 2 ? y : x)), { fill, outline });
  const L = (pts, fill, width = 1) => c.create_line(...pts.map((v, i) => v + (i % 2 ? y : x)), { fill, width });
  const box = (a, b, p, q) => (F(a, b, p, q, paper), B(a, b, p, q));
  switch (kind) {
    case "Pointer": return P([4, 1, 4, 14, 7, 11, 10, 16, 12, 15, 9, 10, 13, 10], paper);
    case "Label": return d.text(c, x + 8, y + 8, "A", getTheme().font("title"), ink, "center");
    case "Button": return d.round_box(c, x, y + 3, x + 15, y + 12, 3, paper, ink), H(4, 11, 7);
    case "TextBox": return box(0, 3, 15, 12), H(3, 8, 8), V(11, 5, 10);
    case "TextArea": return box(0, 0, 15, 15), [3, 6, 9, 12].forEach((i) => H(2, i === 12 ? 9 : 11, i)), V(13, 1, 14);
    case "CheckBox": return box(0, 4, 7, 11), L([2, 7, 4, 9, 7, 3], ink, 2), H(10, 15, 8);
    case "RadioButton": return d.disc(c, x, y + 4, x + 7, y + 11, paper, ink), F(3, 7, 4, 8, ink), H(10, 15, 8);
    case "ListBox": return box(0, 0, 15, 15), F(1, 5, 11, 8, accent), [3, 10, 13].forEach((i) => H(2, 9, i)), V(12, 1, 14);
    case "ComboBox": return box(0, 3, 15, 12), H(2, 7, 7), V(10, 3, 12), P([11, 6, 14, 6, 12.5, 9], ink);
    case "Slider": return H(0, 15, 8), box(8, 4, 11, 12);
    case "Image": return box(0, 1, 15, 14), P([2, 12, 6, 6, 9, 10, 11, 8, 14, 12], accent), d.disc(c, x + 10, y + 3, x + 13, y + 6, paper, ink);
    case "Canvas": return box(0, 1, 15, 14), L([2, 11, 6, 5, 9, 9, 13, 4], accent, 2);
    case "GroupBox": return B(0, 3, 15, 15), F(2, 1, 9, 5, getTheme().colors.window), H(3, 8, 3);
    case "ProgressBar": return F(0, 4, 15, 11, paper), F(1, 5, 9, 10, accent), B(0, 4, 15, 11);
    default: return d.disc(c, x + 1, y + 1, x + 14, y + 14, paper, ink), V(7, 3, 8), H(7, 11, 8);
  }
}

export default async function builder(app, file, extra) {
  let project = M.exampleProject(), path = null, dirty = false, tool = "Pointer", picked = [], past = [], future = [], breaks = [], run = null, starting = false, clip = [], live = null;
  const primary = () => picked.at(-1) || null;
  const status = h("div.status", { style: "min-height: 1.3em" }), it = (label, command, accel, more) => ({ label, command, accel, ...more });
  const say = (s) => (status.textContent = s);

  // ------------------------------------------------------------ undo
  const remember = (codes = false) => {
    code.flush();
    past.push({ ...project.state(), codes });
    if (past.length > 100) past.shift();
    future = [];
  };
  const touch = () => {
    dirty = true;
    titles();
  };
  const travel = (from, to) => {
    if (!from.length) return;
    code.flush();
    const st = from.pop(), names = picked.map(uid);
    to.push({ ...project.state(), codes: st.codes });
    project.setState(st, st.codes);
    dirty = true;
    showForm();
    select(names.map((n) => project.findUid(n)).filter(Boolean));
  };
  const inText = () => (isText(document.activeElement) ? document.activeElement : null);
  const undo = () => (inText() ? document.execCommand("undo") : travel(past, future));
  const redo = () => (inText() ? document.execCommand("redo") : travel(future, past));

  // ------------------------------------------------------------ the main window
  const running = () => !!run || starting;
  const paused = () => !!live?.rt.paused;
  const runButton = Button("▶ Run", () => (paused() ? go("run") : start())), endButton = Button("■ End", () => end(), { disabled: true });
  const LAYOUTS = [["Align Left", "left"], ["Align Right", "right"], ["Align Top", "top"], ["Align Bottom", "bottom"], ["Align Horizontal Centres", "midX"], ["Align Vertical Centres", "midY"], null,
    ["Make Same Width", "width"], ["Make Same Height", "height"], ["Make Same Size", "size"], null, ["Centre Horizontally in Form", "formX"], ["Centre Vertically in Form", "formY"], null,
    ["Space Evenly Across", "spaceX"], ["Space Evenly Down", "spaceY"]];
  const a = area(), roomy = a.w >= 760;
  const main = app.window({
    title: "Builder", width: Math.min(600, a.w - 12), height: 62, x: 4, y: 0, resizable: false, zoomable: false,
    menus: [
      ["File", () => [it("New Project", fresh, "Cmd+N"), it("Open…", open, "Cmd+O"), it("Open Tour Example", async () => (await safe()) && load(M.tourProject())), "-",
        it("Save", save, "Cmd+S"), it("Save As…", saveAs, "Cmd+Shift+S"), "-",
        it("Add to Desktop", () => onDesktop(true)), it("Remove from Desktop", () => onDesktop(false), null, { disabled: !project.desktop }), "-", it("Quit", () => main.close(), "Cmd+Q")]],
      ["Edit", () => {
        const none = !picked.length, n = { native: true };
        return [it("Undo", undo, "Cmd+Z", n), it("Redo", redo, "Cmd+Shift+Z", n), "-", it("Cut", cut, "Cmd+X", n), it("Copy", copy, "Cmd+C", n), it("Paste", paste, "Cmd+V", n),
          it("Delete", remove, null, { disabled: none }), it("Duplicate", () => clone(picked), "Cmd+D", { disabled: none }), it("Select All", selectAll, "Cmd+A", n),
          it("Add to Control Array", addToArray, null, { disabled: none }), "-", it("Bring to Front", () => restack(true), null, { disabled: none }), it("Send to Back", () => restack(false), null, { disabled: none }), "-",
          it("Find…", find, "Cmd+Shift+F"), it("Find Next", () => findNext(), "Cmd+G")];
      }],
      ["Layout", LAYOUTS.map((x) => (x ? it(x[0], () => arrange(x[1])) : "-"))],
      ["View", [it("Code", () => showCode(), "Cmd+E"), it("Form", () => designer.win.activate(), "Cmd+Shift+E"), it("Toolbox", () => toolbox.activate()), it("Properties", () => props.win.activate(), "Cmd+I"),
        it("Output", () => output.win.activate()), it("Debug", () => debug.win.activate())]],
      ["Project", () => [it("Menu Editor…", menuEditor, "Cmd+Shift+M"), "-", it("Add Form", addForm), it("Remove Form", removeForm, null, { disabled: project.forms.length < 2 }),
        it("Set as Startup Form", startup, null, { disabled: !project.current }), "-",
        ...project.forms.map((f, i) => ({ label: f.form.name + (i ? "" : "  (startup)"), check: i === project.current, command: () => switchForm(i) }))]],
      ["Run", () => [it("Start", () => start(), "Cmd+R", { disabled: running() }), it("End", end, "Cmd+.", { disabled: !running() }), "-",
        it("Continue", () => go("run"), "F5", { disabled: !paused() }), it("Step Into", () => (running() ? go("into") : start(true)), "F8", { disabled: running() && !paused() }),
        it("Step Over", () => go("over"), "Shift+F8", { disabled: !paused() }), it("Step Out", () => go("out"), "Cmd+Shift+F8", { disabled: !paused() }), it("Break", breakIn, null, { disabled: !running() || paused() }), "-",
        it("Toggle Breakpoint", () => code.edit.toggleBreak(), "F9"), it("Clear All Breakpoints", () => {
          breaks = [];
          code.edit.breaks = [];
          newBreaks();
        })]],
      ["Help", [it("Builder Help", async () => (await import("./common.js")).helpWindow(app, "Builder Help", HELP, main))]],
    ],
    onclose: async () => {
      if (!(await safe())) return false;
      end();
      return true;
    },
  }, row(Button("New", () => fresh()), Button("Open…", () => open()), Button("Save", () => save()), h("span", { style: "width: 6px" }), runButton, endButton, h("span", { style: "width: 6px" }), Button("Code", () => showCode()), Button("Form", () => designer.win.activate())), status);
  main.body.firstChild.classList.add("builder-bar");
  main.ondestroy = () => app.end();
  app.aboutText = "Draw a window, write the code behind it, run it.\n\nPick a control in the Toolbox and drag it out on the form.  Double-click a control to write what it does, for example Label1.text = Text1.text.";

  // Every window of Builder answers to the main window's shortcuts.
  const child = (opts, ...kids) => {
    const w = app.window({ resizable: true, ...opts, owner: main, onclose: () => {
      w.hide();
      return false;
    } }, ...kids);
    w.onkey = (e, typing) => {
      if (((e.metaKey || e.ctrlKey || e.altKey || /^F\d/.test(e.key)) || !typing) && main.menubar.key(e)) return;
      w.keys?.(e, typing);
    };
    return w;
  };
  const top = 128, right = Math.max(roomy ? 480 : 40, a.w - 282);

  // ------------------------------------------------------------ the toolbox
  const TOOLS = ["Pointer", ...Object.keys(KINDS)], TH = 22;
  const toolStage = Stage((c, w) => {
    const t = getTheme().colors;
    d.fill(c, 0, 0, w - 1, TOOLS.length * TH, t.window);
    TOOLS.forEach((k, i) => {
      const y = i * TH, on = k === tool;
      if (on) d.fill(c, 0, y, w - 1, y + TH - 1, t.select);
      toolPicture(c, k, 5, y + 3, on ? t.select_fg || t.fg : t.fg, t.field, t.accent || t.select);
      d.text(c, 27, y + TH / 2, k, getTheme().font("small"), on ? t.select_fg || t.window : t.fg, "w");
    });
  }, { width: 104, height: TOOLS.length * TH, down: (x, y) => setTool(TOOLS[clamp(Math.floor(y / TH), 0, TOOLS.length - 1)]), dbl: (x, y) => dropControl(TOOLS[clamp(Math.floor(y / TH), 0, TOOLS.length - 1)]) });
  const toolHeight = Math.min(TOOLS.length * TH, a.h - top - 40);
  const toolbox = child({ title: "Tools", width: 104, height: toolHeight, x: 4, y: top, resizable: false }, h("div", { style: "overflow-y: auto; height: 100%; scrollbar-width: none" }, toolStage));
  const setTool = (t) => {
    tool = t;
    soon(toolStage);
    designer.surface.style.cursor = t === "Pointer" ? "" : "crosshair";
  };
  const dropControl = (kind) => {
    if (kind === "Pointer") return;
    const sel = primary(), f = project.form, [w, ht] = KINDS[kind].size;
    if (sel?.kind === "GroupBox" && kind !== "Timer") newControl(kind, GRID, GRID, 0, 0, sel.name);
    else newControl(kind, snap(Math.max(0, (f.w - w) / 2)), snap(Math.max(0, (f.h - ht) / 2)));
    designer.win.activate();
  };

  // ------------------------------------------------------------ the form designer
  const designer = (() => {
    const surface = h("div.b-design"), marks = h("div.b-marks"), widgets = new Map(), bar = h("div");
    const page = h("div.b-form.b-still");
    surface.append(page, marks);
    let quiet = true;
    const win = child({ title: "Form", width: 320, height: 232, x: roomy ? 122 : 60, y: top }, bar, surface);
    const barHeight = () => bar.offsetHeight;
    const size = () => {
      quiet = true;
      win.resize(project.form.w, project.form.h + barHeight());
      quiet = false;
    };
    win.onresize = () => {
      if (quiet || win.hidden) return;
      const f = project.form, w = win.cw, ht = win.ch - barHeight();
      if (w === f.w && ht === f.h) return;
      if (!win.sizing) {
        remember();
        win.sizing = true;
        addEventListener("pointerup", () => {
          win.sizing = false;
          if (!primary()) props.show();
        }, { once: true });
      }
      [f.w, f.h] = [w, ht];
      touch();
    };
    const bodyOf = (name) => widgets.get(name)?.el.body || page;
    const build = () => {
      page.replaceChildren();
      widgets.clear();
      page.style.backgroundColor = project.form.back;
      const depth = (c) => (c.parent ? 1 + depth(project.find(c.parent)) : 0);
      const boxes = project.controls.filter((c) => c.kind === "GroupBox").sort((p, q) => depth(p) - depth(q));
      for (const c of [...boxes, ...project.controls.filter((o) => o.kind !== "GroupBox")]) {
        const el = makeWidget({ ...c }, { design: true }), box = boxFor(c, el);
        styleWidget(el, { ...c, pointer: "" });
        widgets.set(uid(c), { box, el, c });
        bodyOf(c.parent).append(box);
      }
      soon(toolStage);
      mark();
    };
    const place = (c) => {
      const { box, el } = widgets.get(uid(c));
      Object.assign(box.style, { left: c.x + "px", top: c.y + "px", width: c.w + "px", height: c.h + "px" });
      styleWidget(el, { ...c, pointer: "" });
    };
    // Where a control is on the surface.
    const rect = (c) => {
      const r = widgets.get(uid(c)).box.getBoundingClientRect(), s = surface.getBoundingClientRect();
      return { x: r.left - s.left, y: r.top - s.top, w: r.width, h: r.height };
    };
    const mark = () => {
      const p = primary();
      marks.replaceChildren(...picked.flatMap((c) => {
        const r = rect(c), out = [h("i.b-frame" + (c === p ? "" : ".also"), { style: { left: r.x - 1 + "px", top: r.y - 1 + "px", width: r.w + 2 + "px", height: r.h + 2 + "px" } })];
        if (c === p && picked.length === 1 && c.kind !== "Timer") {
          for (const [i, j, cur] of [[0, 0, "nwse"], [1, 0, "ns"], [2, 0, "nesw"], [0, 1, "ew"], [2, 1, "ew"], [0, 2, "nesw"], [1, 2, "ns"], [2, 2, "nwse"]]) {
            out.push(h("b.b-handle", { data: { i, j }, style: { left: r.x + (r.w * i) / 2 - 4 + "px", top: r.y + (r.h * j) / 2 - 4 + "px", cursor: cur + "-resize" } }));
          }
        }
        return out;
      }));
      marks.querySelectorAll(".b-handle").forEach((b, n) => ([b.i, b.j] = [[0, 0], [1, 0], [2, 0], [0, 1], [2, 1], [0, 2], [1, 2], [2, 2]][n]));
    };
    const hit = (x, y, skip = [], boxes = false) => {
      const all = [...widgets.values()].map((w) => w.c).filter((c) => !skip.includes(c) && (!boxes || c.kind === "GroupBox"));
      return all.findLast((c) => {
        const r = rect(c);
        return x >= r.x && x < r.x + r.w && y >= r.y && y < r.y + r.h;
      }) || null;
    };
    const at = (e) => {
      const s = surface.getBoundingClientRect();
      return [e.clientX - s.left, e.clientY - s.top];
    };
    const inside = (name) => {
      if (!name) return [0, 0];
      const r = bodyOf(name).getBoundingClientRect(), s = surface.getBoundingClientRect();
      return [r.left - s.left, r.top - s.top];
    };
    const band = h("i.b-band", { hidden: true });
    surface.append(band);
    const showBand = (x1, y1, x2, y2) => {
      band.hidden = false;
      Object.assign(band.style, { left: Math.min(x1, x2) + "px", top: Math.min(y1, y2) + "px", width: Math.abs(x2 - x1) + "px", height: Math.abs(y2 - y1) + "px" });
    };
    surface.addEventListener("pointerdown", (e) => {
      if (e.button || (e.ctrlKey && !e.metaKey && e.button === 0 && navigator.platform.startsWith("Mac"))) return;
      e.preventDefault();
      props.commit();
      document.activeElement?.blur?.();
      win.el.focus({ preventScroll: true });
      const [x0, y0] = at(e), exact = (ev) => ev.altKey;
      if (e.target.classList.contains("b-handle")) return resizeWith(e, e.target);
      if (tool !== "Pointer") {
        const g = (v, ev) => (exact(ev) ? v : snap(v)), X = g(x0, e), Y = g(y0, e);
        let x = X, y = Y;
        return drag(e, (ev) => {
          const [px, py] = at(ev);
          [x, y] = [g(px, ev), g(py, ev)];
          showBand(X, Y, x, y);
        }, () => {
          band.hidden = true;
          const kind = tool, box = kind !== "Timer" && hit(x0, y0, [], true), [ox, oy] = inside(box?.name), big = Math.abs(x - X) >= GRID && Math.abs(y - Y) >= GRID;
          newControl(kind, snap(Math.min(X, x) - ox), snap(Math.min(Y, y) - oy), big ? Math.abs(x - X) : 0, big ? Math.abs(y - Y) : 0, box?.name || "");
        });
      }
      const c = hit(x0, y0);
      if (e.shiftKey && c) return select(picked.includes(c) ? picked.filter((o) => o !== c) : [...picked, c]);
      if (!c) {
        if (!e.shiftKey) select([]);
        return drag(e, (ev) => showBand(x0, y0, ...at(ev)), (ev) => {
          if (band.hidden) return;
          band.hidden = true;
          const [x, y] = at(ev), [l, r, t, b] = [Math.min(x0, x), Math.max(x0, x), Math.min(y0, y), Math.max(y0, y)];
          select(project.controls.filter((o) => {
            const q = rect(o);
            return !(q.x > r || q.x + q.w < l || q.y > b || q.y + q.h < t) && !(o.kind === "GroupBox" && q.x < l && q.y < t);
          }));
        });
      }
      if (picked.includes(c)) picked = [...picked.filter((o) => o !== c), c];
      select(picked.includes(c) ? picked : [c]);
      const moving = picked.filter((o) => !picked.some((p) => p !== o && project.descendants(p).includes(o))), from = moving.map((o) => [o.x, o.y]);
      let moved = false;
      drag(e, (ev) => {
        const [x, y] = at(ev);
        if (!moved) {
          if (Math.hypot(x - x0, y - y0) < 3) return;
          remember();
          moved = true;
        }
        const k = moving.indexOf(c) >= 0 ? moving.indexOf(c) : 0, g = (v) => (exact(ev) ? Math.round(v) : snap(v));
        const dx = g(from[k][0] + x - x0) - from[k][0], dy = g(from[k][1] + y - y0) - from[k][1];
        moving.forEach((o, i) => {
          o.x = from[i][0] + dx;
          o.y = from[i][1] + dy;
          place(o);
        });
        mark();
        props.geometry();
      }, (ev) => {
        if (!moved) return;
        const [x, y] = at(ev), skip = moving.flatMap((o) => [o, ...project.descendants(o)]), box = hit(x, y, skip, true)?.name || "";
        const f = project.form;
        for (const o of moving) {
          const [ax, ay] = inside(o.parent), [bx, by] = inside(o.kind === "Timer" ? "" : box);
          if (o.kind !== "Timer" && o.parent !== box) {
            o.x = snap(o.x + ax - bx);
            o.y = snap(o.y + ay - by);
            o.parent = box;
          }
          const w = o.parent ? project.find(o.parent) : f;
          o.x = clamp(o.x, 0, Math.max(0, w.w - GRID));
          o.y = clamp(o.y, 0, Math.max(0, w.h - GRID));
        }
        build();
        touch();
        select(picked);
      });
    });
    const resizeWith = (e, b) => {
      const c = primary(), s = { x: c.x, y: c.y, w: c.w, h: c.h }, { i, j } = b;
      let moved = false;
      drag(e, (ev) => {
        if (!moved) remember();
        moved = true;
        const g = (v) => (ev.altKey ? Math.round(v) : snap(v)), dx = ev.clientX - e.clientX, dy = ev.clientY - e.clientY;
        if (i === 0) {
          c.x = Math.min(g(s.x + dx), s.x + s.w - GRID);
          c.w = s.x + s.w - c.x;
        } else if (i === 2) c.w = Math.max(GRID, g(s.x + s.w + dx) - s.x);
        if (j === 0) {
          c.y = Math.min(g(s.y + dy), s.y + s.h - GRID);
          c.h = s.y + s.h - c.y;
        } else if (j === 2) c.h = Math.max(GRID, g(s.y + s.h + dy) - s.y);
        place(c);
        mark();
        props.geometry();
      }, () => {
        if (!moved) return;
        touch();
        select(picked);
      });
    };
    surface.addEventListener("dblclick", (e) => {
      const c = hit(...at(e));
      c ? showCode(c.name, KINDS[c.kind].events[0]) : showCode(project.formObject(), "load");
    });
    surface.addEventListener("contextmenu", (e) => {
      e.preventDefault();
      e.stopPropagation();
      const c = hit(...at(e));
      if (!picked.includes(c)) select(c ? [c] : []);
      popup(c ? [it("View Code", () => showCode(c.name, KINDS[c.kind].events[0])), "-", it("Cut", cut), it("Copy", copy), it("Duplicate", () => clone(picked)), it("Add to Control Array", addToArray, null, { disabled: M.NO_ARRAY.includes(c.kind) }),
        it("Delete", remove), "-", it("Bring to Front", () => restack(true)), it("Send to Back", () => restack(false))]
        : [it("View Code", () => showCode(project.formObject(), "load")), it("Paste", paste, null, { disabled: !clip.length }), "-", it("Menu Editor…", menuEditor)], e);
    });
    win.keys = (e) => {
      const n = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
      if (n && picked.length) {
        e.preventDefault();
        remember();
        const s = e.shiftKey ? GRID : 1;
        for (const c of picked) {
          c.x = Math.max(0, c.x + n[0] * s);
          c.y = Math.max(0, c.y + n[1] * s);
          place(c);
        }
        mark();
        props.geometry();
        touch();
      } else if (e.key === "Delete" || e.key === "Backspace") {
        e.preventDefault();
        remove();
      } else if (e.key === "Escape") tool === "Pointer" ? select([]) : setTool("Pointer");
      else if (e.key === "Enter" && primary()) showCode(primary().name, KINDS[primary().kind].events[0]);
    };
    const menu = () => {
      const items = project.form.menu;
      bar.replaceChildren(...(items.length ? [new MenuBar(menusOf(items, (m) => showCode(m.name, "click"))).el] : []));
      if (!items.length) return size();
      bar.firstChild.update();
      size();
    };
    app.onTheme(() => requestAnimationFrame(() => {
      build();
      size();
    }));
    return { win, surface, build, place, mark, size, menu, get quiet() {
      return quiet;
    } };
  })();

  // ------------------------------------------------------------ properties
  const props = (() => {
    const picker = Combo(["Form1"], 0, (i) => select(i ? [objects()[i]] : [])), rows = h("div.b-props"), hint = h("div.small.b-hint");
    const win = child({ title: "Properties", width: 268, height: Math.min(roomy ? 400 : 300, a.h - top - 40), x: right, y: roomy ? 4 : top + 40 }, h("div.pad", { style: "flex: none; padding-bottom: 4px" }, picker), h("div.b-scroll", rows, hint));
    const objects = () => [null, ...project.controls];
    let target = null, fields = {};
    const now = (key) => (target || project.form)[key];
    const set = (key, value) => setProperty(target, key, value).then((ok) => ok || (fields[key] && (fields[key].value = now(key))));
    const editor = (key, value) => {
      if (key === "menu") return row(Button("Edit…", menuEditor), Label(`${value.length} item${value.length === 1 ? "" : "s"}`, { className: "label small" }));
      if (key === "picture" || key === "icon") return row(key === "icon" && h("img", { src: value || iconImage("builder").toDataURL?.() || "", width: 32, height: 32, alt: "" }), Button("Choose…", () => choosePicture(key)), Button(key === "icon" ? "Default" : "Clear", () => set(key, "").then(() => shown()), { disabled: !value }));
      if (CHOICES[key]) return Combo(CHOICES[key], Math.max(0, CHOICES[key].indexOf(value)), (i, v) => set(key, v === "default" ? "" : v));
      if (typeof value === "boolean") return Check("", value, (v) => set(key, v));
      const f = (fields[key] = Field(String(value), { ariaLabel: LABELS[key], style: { width: "100%" } }));
      f.key = key;
      f.addEventListener("change", () => commitOne(f));
      f.addEventListener("keydown", (e) => {
        if (e.key === "Enter") commitOne(f);
        if (e.key === "Escape") f.value = now(key);
      });
      if (key === "back" || key === "fore") return row(f, Button("…", async () => {
        const c = await askColor(f.value.startsWith("#") ? f.value : "#000000");
        if (c) {
          f.value = c;
          commitOne(f);
        }
      }));
      return f;
    };
    const commitOne = (f) => {
      const was = now(f.key);
      if (f.value === String(was)) return;
      if (typeof was === "number") {
        const n = Number(f.value.trim());
        if (f.value.trim() === "" || !Number.isFinite(n)) return (f.value = was);
        set(f.key, Math.round(n));
      } else set(f.key, f.value);
    };
    const shown = () => {
      target = primary();
      const list = objects(), t = target;
      picker.items = list.map((c) => (c ? `${uid(c)}  (${c.kind})` : `${project.form.name}  (Form)`));
      picker.index = Math.max(0, list.indexOf(t));
      fields = {};
      let keys, text;
      if (!t) {
        const o = project.formObject();
        keys = ["name", "title", "w", "h", "resizable", "center", "back", ...(project.current ? [] : ["icon"]), "menu"];
        text = `Double-click the form to write ${o}_load.\nIn code: ${o}.title, .width, .height, .show(), .hide(), .close(); msgbox(), inputbox()\n${project.current ? `Open it from code with ${o}.show().` : "This is the startup form (Form in code)."}`;
      } else {
        const spec = KINDS[t.kind];
        keys = ["name", ...(t.slot >= 0 ? ["slot"] : []), ...Object.keys(spec.props), "x", "y", ...(t.kind === "Timer" ? [] : ["w", "h"])];
        text = (spec.events.length ? `Main events: ${spec.events.join(", ")} (double-click the control).  More are in the Code window's Event menu.` : "Its events are in the Code window's Event menu.") + `\nIn code: ${refOf(t)}.${CODE_PROPS[t.kind]}`;
        if (t.kind === "ListBox" || t.kind === "ComboBox") text += "\nItems are separated by commas.";
        if (t.kind === "GroupBox") text += "\nDrag controls into it to put them inside.";
        if (t.slot >= 0) text += `\nIn a control array: its procedures take the index first, for example function ${t.name}_click(index).`;
        if (picked.length > 1) text += `\n${picked.length} controls selected (this is the main one).`;
      }
      rows.replaceChildren(...keys.flatMap((k) => [Label(LABELS[k] || k), editor(k, now(k))]));
      hint.textContent = text;
    };
    return { win, show: shown, commit: () => Object.values(fields).forEach((f) => f.isConnected && commitOne(f)), geometry: () => ["x", "y", "w", "h"].forEach((k) => fields[k] && (fields[k].value = now(k))) };
  })();

  // ------------------------------------------------------------ the code
  const code = (() => {
    const objs = Combo(["Form"], 0, () => fill()), evs = Combo(["load"], 0, (i) => goTo(objs.text, events[i]));
    let events = [];
    const edit = CodeEdit("", { onchange: () => {
      project.code = edit.value;
      if (!dirty) touch();
    }, onbreak: () => {
      breaks[project.current] = edit.breaks;
      newBreaks();
    }, onmove: () => {
      const f = functionsIn(edit.value).findLast((x) => x.line <= edit.line && (x.end ?? 1e9) >= edit.line);
      where.textContent = `Line ${edit.line}${f ? `, in ${f.name}` : ""}`;
    } });
    const where = h("div.status");
    const win = child({ title: "Code", width: Math.min(480, a.w - 20), height: Math.min(300, a.h - 60), x: roomy ? 122 : 10, y: roomy ? Math.max(top + 60, a.h - 345) : 60 }, h("div.row.pad", { style: "flex: none; padding-bottom: 5px" }, Label("Object:"), objs, Label("Event:"), evs), edit, where);
    win.focusEl = edit.text;
    const names = () => [project.formObject(), ...new Set(project.controls.filter((c) => c.kind).map((c) => c.name)), ...project.form.menu.filter((m, i) => M.clickable(project.form.menu, i)).map((m) => m.name)];
    const fill = () => {
      const has = new Set(functionsIn(edit.value).map((f) => f.name));
      events = project.eventsOf(objs.text);
      evs.items = events.map((e) => (has.has(`${objs.text}_${e}`) ? "• " : "") + e);
      evs.index = 0;
    };
    const menus = (o = objs.text) => {
      objs.items = names();
      objs.text = o;
      if (objs.index < 0) objs.index = 0;
      fill();
    };
    const goTo = (o, ev) => {
      const name = `${o}_${ev}`;
      let f = functionsIn(edit.value).find((x) => x.name === name);
      if (!f) {
        const v = edit.value.replace(/\n+$/, "");
        edit.goto(edit.lines);
        edit.text.setSelectionRange(v.length, edit.value.length);
        edit.type((v ? "\n\n" : "") + M.stub(o, ev, project.isArray(o)));
        f = functionsIn(edit.value).find((x) => x.name === name);
      }
      menus(o);
      evs.index = events.indexOf(ev);
      const line = edit.value.split("\n")[f.line] || "";
      edit.goto(f.line + 1, line.length);
    };
    return { win, edit, menus, goTo, flush: () => (project.code = edit.value), load() {
      edit.value = project.code;
      edit.breaks = breaks[project.current] || [];
      menus();
    } };
  })();
  const showCode = (o, ev) => {
    code.win.activate();
    if (o && ev) code.goTo(o, ev);
    else code.menus(o);
    code.edit.text.focus({ preventScroll: true });
  };
  const newBreaks = () => {
    if (live && !live.over) live.setBreaks(project.forms.map((_f, i) => breaks[i]));
  };

  // ------------------------------------------------------------ finding text
  let sought = { what: "", by: "" };
  const findNext = () => {
    if (!sought.what) return find();
    code.win.activate();
    if (!code.edit.find(sought.what, sought)) say(`“${sought.what}” was not found in ${project.formObject()}.`);
  };
  const find = () => {
    const what = Field(sought.what, { size: 26 }), by = Field(sought.by, { size: 26 }), exact = Check("Match capitals", !!sought.exact), all = Check("In every form", false);
    const get = () => (sought = { what: what.value, by: by.value, exact: exact.checked });
    const w = app.window({ title: "Find", owner: main, pad: 12 }, col(h("div.form", Label("Find:"), what, Label("Replace with:"), by, h("span"), row(exact, all)), row(spring(), Button("Replace All", () => {
      get();
      if (!sought.what) return;
      remember(true);
      let n = 0;
      project.forms.forEach((f, i) => {
        if (i !== project.current && !all.checked) return;
        const [s, k] = replaceAll(f.code, sought.what, sought.by, sought.exact);
        f.code = s;
        n += k;
      });
      code.load();
      touch();
      say(`${n} replaced.`);
    }), Button("Replace", () => {
      get();
      code.edit.replace(sought.what, sought.by, sought);
    }), Button("Find Next", () => {
      get();
      findNext();
      w.activate();
    }, { isDefault: true }))));
    w.onkey = (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        get();
        findNext();
      } else if (e.key === "Escape") w.close();
    };
    what.focus();
    what.select();
  };

  // ------------------------------------------------------------ output and debug windows
  const output = (() => {
    const box = TextArea("", { readOnly: true }), win = child({ title: "Output", width: 268, height: 130, x: right, y: Math.max(top, a.h - 175) }, box);
    let text = "", due = 0;
    return { win, clear: () => (box.text.value = text = ""), write(s) {
      text = (text + s + "\n").slice(-60000);
      due ||= requestAnimationFrame(() => {
        due = 0;
        box.text.value = text;
        box.content.scrollTop = 1e9;
      });
    } };
  })();
  const debug = (() => {
    const where = h("div.small", { style: "white-space: pre-wrap" }), vars = List([]), said = TextArea("", { readOnly: true }), line = Field("", { ariaLabel: "Immediate", placeholder: "An expression or a statement" });
    const win = child({ title: "Debug", width: Math.min(380, a.w - 20), height: Math.min(380, a.h - 80), x: Math.max(4, right - 120), y: 60 }, h("div.col.fill.pad", { style: "gap: 5px" }, where, Label("Variables"), vars, Label("Immediate"), said, line));
    vars.style.flex = "3";
    said.style.flex = "2";
    let old = [], pos = 0;
    const echo = (s) => {
      said.text.value += s + "\n";
      said.content.scrollTop = 1e9;
    };
    line.addEventListener("keydown", async (e) => {
      if (e.key === "ArrowUp" || e.key === "ArrowDown") {
        pos = clamp(pos + (e.key === "ArrowUp" ? -1 : 1), 0, old.length);
        line.value = old[pos] || "";
        e.preventDefault();
      }
      if (e.key !== "Enter" || !line.value.trim()) return;
      e.preventDefault();
      const s = line.value.trim();
      pos = old.push(s);
      line.value = "";
      echo("> " + s);
      try {
        if (!live || live.over) throw new Error("The program isn't running.");
        const v = await live.evaluate(s);
        if (v !== undefined) echo(show(v, 1));
      } catch (err) {
        echo(`${err.name}: ${err.message}`);
      }
    });
    const idle = (s) => {
      where.textContent = s;
      vars.setItems([]);
    };
    idle("The program isn't running.");
    return { win, idle, stopped(i) {
      where.textContent = `Stopped in ${i.name}, line ${i.line}.   Call stack: ${i.stack.map(([n, l]) => `${n} (${l})`).join(" < ") || i.name}`;
      vars.setItems([...i.locals.map(([k, v]) => `${k} = ${show(v, 1)}`), ...i.globals.map(([k, v]) => `global ${k} = ${show(v, 1)}`)]);
    } };
  })();
  if (!roomy) output.win.hide();
  debug.win.hide();

  // ------------------------------------------------------------ changes to the form
  const select = (list) => {
    if (list.length !== picked.length || list.some((c, i) => c !== picked[i])) props.commit();
    picked = list;
    designer.mark();
    props.show();
    const c = primary();
    say(!c ? `${project.form.name}: ${project.form.w} × ${project.form.h}` : picked.length > 1 ? `${picked.length} controls` : `${refOf(c)}: ${c.kind} at ${c.x}, ${c.y}, ${c.w} × ${c.h}`);
  };
  const newControl = (kind, x, y, w, ht, parent = "") => {
    remember();
    const c = project.add(kind, x, y, w, ht, parent), f = parent ? project.find(parent) : project.form;
    c.x = clamp(c.x, 0, Math.max(0, f.w - GRID));
    c.y = clamp(c.y, 0, Math.max(0, f.h - GRID));
    designer.build();
    setTool("Pointer");
    touch();
    select([c]);
    code.menus();
  };
  const changed = (list = picked) => {
    designer.build();
    touch();
    select(list);
    code.menus();
  };
  const remove = () => {
    if (!picked.length) return;
    remember();
    picked.forEach((c) => project.controls.includes(c) && project.remove(c));
    changed([]);
  };
  const clone = (sources) => {
    if (!sources.length) return;
    remember();
    const names = new Map(), made = [];
    // what is inside a group box comes with it
    const all = [...new Set(sources.flatMap((c) => [c, ...(project.controls.includes(c) ? project.descendants(c) : [])]))];
    for (const src of all.sort((p, q) => (q.kind === "GroupBox") - (p.kind === "GroupBox"))) {
      const c = { ...src, slot: -1, name: project.uniqueName(KINDS[src.kind].prefix) };
      names.set(src.name, c.name);
      if (c.text === src.name) c.text = c.name;
      if (names.has(src.parent)) c.parent = names.get(src.parent);
      else {
        c.x += GRID;
        c.y += GRID;
        if (project.find(src.parent)?.kind !== "GroupBox") c.parent = "";
      }
      if ("tab" in c) c.tab = project.nextTab();
      if (c.kind === "RadioButton") c.checked = false;
      project.controls.push(c);
      made.push(c);
    }
    changed(made.filter((c) => !made.some((b) => b.name === c.parent)));
  };
  const copy = () => {
    const t = inText();
    if (t) return document.execCommand("copy");
    if (picked.length) clip = structuredClone([...new Set(picked.flatMap((c) => [c, ...project.descendants(c)]))]);
  };
  const cut = () => {
    if (inText()) return document.execCommand("cut");
    copy();
    remove();
  };
  const paste = async () => {
    if (inText()) return document.execCommand("insertText", false, (await pasteText()) || "");
    clone(clip);
  };
  const selectAll = () => (inText() ? inText().select?.() : select([...project.controls]));
  const addToArray = () => {
    const c = primary();
    if (!c) return;
    if (M.NO_ARRAY.includes(c.kind)) return say(`A ${c.kind} can't be in a control array.`);
    remember();
    changed([project.addMember(c)]);
    say(`${c.name} is in a control array: its procedures take the index first.`);
  };
  const restack = (front) => {
    const c = primary();
    if (!c) return;
    remember();
    const rest = project.controls.filter((o) => o !== c);
    project.here.controls = front ? [...rest, c] : [c, ...rest];
    changed();
  };
  const arrange = (how) => {
    const p = primary(), list = picked.filter((c) => c.parent === p.parent);
    if (!list.length || (list.length < 2 && !how.startsWith("form"))) return say("Select two or more controls (drag a box round them, or Shift-click).");
    remember();
    const box = project.find(p.parent) || project.form;
    M.layout(list, how, p, [box.w, box.h]);
    changed();
  };
  // Change a property from the Properties window; false if refused.
  const setProperty = async (target, key, value) => {
    const no = async (why) => {
      await alert(why, { icon: "caution" });
      return false;
    };
    if (key === "name") {
      value = value.trim();
      const why = project.checkName(value, target);
      if (why) return no(why);
      remember(true);
      target ? project.rename(target, value) : project.renameForm(value);
      code.edit.value = project.code;
      code.edit.breaks = breaks[project.current] || [];
    } else {
      if (key === "slot" && (value < 0 || project.controls.some((c) => c !== target && c.name === target.name && c.slot === value))) return no(value < 0 ? "Indexes start at 0." : `Another control in the array already has index ${value}.`);
      if ((key === "back" || key === "fore") && value && !validColor(value)) return no(`“${value}” isn't a colour.  Use a name such as red, or #rrggbb.`);
      if (typeof value === "number" && !(target?.kind === "Slider" && ["value", "minimum", "maximum"].includes(key)) && !["index", "slot"].includes(key)) value = Math.max(["w", "h", "maximum", "interval"].includes(key) ? 1 : 0, value);
      remember();
      (target || project.form)[key] = value;
      if (key === "checked" && value && target.kind === "RadioButton") project.controls.forEach((c) => c !== target && c.kind === target.kind && c.group === target.group && (c.checked = false));
    }
    if (!target && (key === "w" || key === "h")) designer.size();
    designer.build();
    code.menus();
    touch();
    if (key === "name" || key === "slot" || (typeof value === "number")) select(picked);
    return true;
  };
  const choosePicture = async (key) => {
    const p = await openFile({ title: key === "icon" ? "Choose Icon" : "Choose Picture", exts: IMAGES_EXT });
    if (!p) return;
    try {
      const im = await loadImage(p), w = im.naturalWidth || 64, ht = im.naturalHeight || 64, k = key === "icon" ? Math.min(64 / w, 64 / ht) : Math.min(1, 900 / Math.max(w, ht));
      await setProperty(key === "icon" ? null : primary(), key, toCanvas(im, w * k, ht * k).toDataURL("image/png"));
      props.show();
    } catch (e) {
      alert(`“${fs.base(p)}” could not be used.\n\n${e.message}`, { icon: "stop" });
    }
  };

  // ------------------------------------------------------------ forms and menus
  const titles = () => {
    main.title = `Builder - ${dirty ? "• " : ""}${path ? fs.base(path) : project.forms[0].form.name}`;
    designer.win.title = project.form.title || project.form.name;
    code.win.title = `Code - ${project.form.name}`;
  };
  const showForm = () => {
    picked = [];
    designer.menu();
    designer.build();
    code.load();
    titles();
    props.show();
    designer.menu();
  };
  const switchForm = (i) => {
    code.flush();
    props.commit();
    project.current = i;
    showForm();
    designer.win.activate();
  };
  const addForm = () => {
    remember(true);
    project.current = project.addForm();
    showForm();
    touch();
    designer.win.activate();
  };
  const removeForm = async () => {
    if (!(await confirm(`Remove ${project.form.name} and everything on it?\n\nYou can undo this with Edit > Undo.`, { yes: "Remove" }))) return;
    remember(true);
    breaks.splice(project.current, 1);
    project.removeForm(project.current);
    showForm();
    touch();
  };
  const startup = () => {
    remember(true);
    const old = project.forms[0].form.name, i = project.current, all = Array.from({ length: project.forms.length }, (_x, k) => breaks[k] || new Set());
    all.unshift(...all.splice(i, 1));
    breaks = all;
    project.setStartup(i);
    showForm();
    touch();
    say(`${project.form.name} starts the program now (it is Form in code; ${old} took its place).`);
  };

  const menuEditor = () => {
    props.commit();
    const items = project.form.menu.map((m) => ({ ...m, old: m.name }));
    const others = new Set([...project.allNames().keys()].filter((n) => !project.form.menu.some((m) => m.name === n)));
    let cur = items.length ? 0 : -1;
    const rowText = (m) => "\u00a0".repeat(6 * m.level) + (m.checkable ? (m.checked ? "✓ " : "\u00a0\u00a0") : "") + (m.caption === "-" ? "— — — — —" : m.caption || "(no caption)");
    const list = List([], { onselect: (_x, i) => {
      cur = i;
      load();
    } });
    list.style.cssText = "width: 230px; height: 220px";
    const text = (key) => Field("", { size: 18, oninput: (e) => {
      const m = items[cur];
      if (!m) return;
      m[key] = e.target.value.trim();
      if (key === "caption") {
        m[key] = e.target.value;
        if (m.auto) f.name.value = m.name = autoName(m.caption, m);
      }
      if (key === "name") m.auto = false;
      refresh();
    } });
    const flag = (key, label) => Check(label, false, (v) => {
      if (!items[cur]) return;
      items[cur][key] = v;
      refresh();
    });
    const f = { caption: text("caption"), name: text("name"), shortcut: text("shortcut"), enabled: flag("enabled", "Enabled"), checkable: flag("checkable", "Checkable"), checked: flag("checked", "Checked") };
    const autoName = (caption, me) => {
      const base = "mnu" + (caption.replace(/[^A-Za-z0-9 ]/g, "").replace(/(^| )(\w)/g, (_m, _s, c) => c.toUpperCase()).replace(/ /g, "") || "Item");
      let n = base, i = 2;
      while (others.has(n) || items.some((m) => m !== me && m.name === n)) n = base + i++;
      return n;
    };
    const load = () => {
      const m = items[cur];
      for (const k of ["caption", "name", "shortcut"]) f[k].value = m?.[k] ?? "";
      for (const k of ["enabled", "checkable", "checked"]) f[k].checked = !!m?.[k];
    };
    const refresh = () => {
      let prev = -1;
      for (const m of items) {
        prev = m.level = clamp(m.level, 0, Math.min(prev + 1, 3));
        if (!m.level && m.caption === "-") m.caption = m.name || "Menu";
      }
      list.setItems(items.map(rowText));
      list.select(cur, false);
    };
    const add = (at) => {
      const m = M.newMenuItem("", "", items[cur]?.level || 0, { auto: true });
      m.name = autoName("", m);
      items.splice(at, 0, m);
      cur = at;
      refresh();
      load();
      f.caption.focus();
    };
    const move = (by) => {
      if (!items[cur] || !items[cur + by]) return;
      [items[cur], items[cur + by]] = [items[cur + by], items[cur]];
      cur += by;
      refresh();
      load();
    };
    const indent = (by) => {
      if (items[cur]) items[cur].level += by;
      refresh();
    };
    const wrong = () => {
      const seen = new Set(others);
      for (const [i, m] of items.entries()) {
        const why = !m.caption ? "Every item needs a caption (use “-” for a separator)." : seen.has(m.name) ? `There is already something called “${m.name}”.` : project.checkName(m.name, project.form.menu.find((x) => x.name === m.name) || m);
        if (why) return [i, why];
        seen.add(m.name);
      }
      return null;
    };
    const finish = async () => {
      const bad = wrong();
      if (bad) {
        cur = bad[0];
        refresh();
        load();
        return alert(bad[1], { icon: "caution" });
      }
      remember(true);
      const names = items.filter((m) => m.old && m.old !== m.name);
      project.recode((s) => {
        names.forEach((m, i) => (s = M.renameInCode(s, m.old, `__rename${i}`, ["click"])));
        names.forEach((m, i) => (s = M.renameInCode(s, `__rename${i}`, m.name, ["click"])));
        return s;
      });
      project.form.menu = M.cleanMenu(items);
      win.destroy();
      showForm();
      touch();
    };
    const win = app.window({ title: `Menu Editor - ${project.form.name}`, modal: true, owner: designer.win, pad: 10 }, col(row(list, h("div.col", h("div.form", Label("Caption"), f.caption, Label("Name"), f.name, Label("Shortcut"), f.shortcut),
      h("div.small", "For example Cmd+O.  Caption “-” makes a line."), f.enabled, f.checkable, f.checked)), h("div.row.wrap.tight", Button("←", () => indent(-1)), Button("→", () => indent(1)), Button("↑", () => move(-1)), Button("↓", () => move(1)),
      Button("Next", () => add(cur < 0 ? items.length : cur + 1)), Button("Insert", () => add(Math.max(0, cur))), Button("Delete", () => {
        items.splice(cur, 1);
        cur = Math.min(cur, items.length - 1);
        refresh();
        load();
      }), spring(), Button("Cancel", () => win.destroy()), Button("OK", finish, { isDefault: true }))));
    win.body.querySelector(".row").classList.add("top");
    refresh();
    load();
  };

  // ------------------------------------------------------------ running
  const state = () => {
    runButton.text = paused() ? "▶ Continue" : "▶ Run";
    runButton.disabled = running() && !paused();
    endButton.disabled = !running();
  };
  const jump = (form, line, key) => {
    if (form !== project.current) switchForm(form);
    code.win.activate();
    code.edit[key] = line;
  };
  const start = async (step = false) => {
    if (running()) return;
    props.commit();
    code.flush();
    code.edit.current = code.edit.wrong = null;
    output.clear();
    for (const [i, f] of project.forms.entries()) {
      const bad = checkSyntax(f.code);
      if (bad) {
        output.write(`${project.formObject(i)}, line ${bad.line}: ${bad.message}`);
        output.win.activate();
        jump(i, bad.line, "wrong");
        return say(`Line ${bad.line}: ${bad.message}`);
      }
    }
    starting = true;
    designer.win.hide();
    state();
    say("Running…");
    debug.idle("Running…   Break (Run menu) stops it again.");
    const stops = project.forms.map((_f, i) => breaks[i] || new Set());
    const mine = {};
    run = mine;
    const got = await runProgram(new M.Project({ ...project.state(), current: 0 }), {
      app, step, debug: true, at: { x: designer.win.x, y: designer.win.y }, breakpoints: stops, print: (s) => output.write(s),
      onerror: (message, form, line) => {
        output.write(`${line ? `${project.formObject(form)}, line ${line}: ` : ""}${message}`);
        output.win.show();
        if (line) jump(form, line, "wrong");
        say(message);
      },
      onstop: (info) => queueMicrotask(() => {
        jump(info.form, info.line, "current");
        debug.win.hidden && debug.win.show();
        debug.stopped(info);
        say(`Stopped in ${info.name}, line ${info.line}.`);
        state();
      }),
      ongo: () => {
        code.edit.current = null;
        debug.idle("Running…   Break (Run menu) stops it again.");
        say("Running…");
        queueMicrotask(state);
      },
      onend: () => {
        run = null;
        code.edit.current = null;
        debug.idle("The program isn't running.");
        say("The program has ended.");
        state();
        if (!app.ended && !main.closed) designer.win.activate();
      },
      started: (p) => {
        live = p;
        starting = false;
        state();
      },
    });
    live = got;
    starting = false;
    state();
  };
  const end = () => live?.stop();
  const go = (how) => {
    if (paused()) live.rt.resume(how);
    else say("The program isn't stopped.");
  };
  const breakIn = () => {
    live.rt.breakIn();
    say("It stops at the next line of your code that runs.");
  };

  // ------------------------------------------------------------ files
  const safe = async () => {
    props.commit();
    code.flush();
    return !dirty || saveFirst(path ? fs.base(path) : project.forms[0].form.name, () => save());
  };
  const load = (p, from = null) => {
    end();
    project = p;
    path = from;
    past = [];
    future = [];
    breaks = [];
    dirty = false;
    output.clear();
    showForm();
    designer.win.activate();
    select([]);
  };
  async function fresh() {
    if (await safe()) load(new M.Project());
  }
  async function open(p = null) {
    if (!(await safe())) return;
    p ||= await openFile({ title: "Open a program", exts: [".rbp", ".py"], dir: "/Programs" });
    if (!p) return;
    try {
      const text = await fs.text(p);
      if (fs.ext(p) === ".py") {
        const { importBuilder } = await import("./from-python.js");
        const { data, notes } = importBuilder(text);
        load(new M.Project(data));
        dirty = true;
        titles();
        output.write(notes);
        output.win.show();
      } else load(new M.Project(JSON.parse(text)), p);
    } catch (e) {
      alert(`“${fs.base(p)}” could not be opened.\n\n${e instanceof SyntaxError ? "This is not a Builder program." : e.message}`, { icon: "stop" });
    }
  }
  const writeTo = async (p) => {
    props.commit();
    code.flush();
    await fs.write(p, project.serialize());
    path = p;
    dirty = false;
    titles();
    say(`Saved ${fs.base(p)}.`);
    return true;
  };
  async function save() {
    return path ? writeTo(path) : saveAs();
  }
  async function saveAs() {
    const p = await saveFile({ title: "Save the program", initial: path || project.forms[0].form.name + ".rbp", exts: [".rbp"], dir: "/Programs" });
    return p ? writeTo(p) : false;
  }
  async function onDesktop(on) {
    const was = project.desktop;
    project.desktop = on;
    if (!(await save())) return (project.desktop = was);
    if (on) alert(fs.dirname(path) === "/Programs" ? `“${project.forms[0].form.name}” is on the desktop now.` : "Only programs saved in the Programs folder show on the desktop.  Save it there to see its icon.");
  }

  load(project);
  if (file) await open(file);
  else if (extra === "tour") load(M.tourProject());
  if (roomy) designer.win.activate();
}
