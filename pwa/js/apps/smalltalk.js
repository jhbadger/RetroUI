// Smalltalk: Jonathan Badger's mini-smalltalk, a Smalltalk-80, with the desktop's own windows for its tools.
//
// The system itself runs in a worker (smalltalk/worker.js); here are the System Browser, Workspaces,
// the Transcript, Inspectors, Notebooks, and the windows that its packages ask for.
import * as fs from "../fs.js";
import { alert, askString, confirm, openFile, saveFile } from "../dialogs.js";
import { popup } from "../menus.js";
import { Button, Label, List, Radio, Scroller, Var, h } from "../ui.js";
import { activeWindow, area } from "../windows.js";
import { copyText, helpWindow, pasteText } from "./common.js";
import { cellAt, cells, highlight, notebookHTML, withResult } from "./smalltalk/highlight.js";
import { getTheme } from "../theme.js";
import { isMono, luminance } from "../appearance.js";

const HOME = "/Documents/Smalltalk", ALL = "-- all --", SMALL = 256 * 1024;
const WELCOME = `"Workspace: select an expression (or leave the cursor on its line) and use the Do menu,
 or ctrl-D (do it), ctrl-P (print it), ctrl-I (inspect it)."

3 + 4 * 2.
(1 to: 10) inject: 0 into: [:a :b | a + b].
#(3 1 2) asSortedCollection.
Transcript show: 'Hello from Smalltalk-80'; cr.
Smalltalk allClasses size.
`;
const NEW_NOTEBOOK = `# Notes

A notebook is a text file of prose with Smalltalk in it. The code goes between
fence lines of three backquotes, as in Markdown:

\`\`\`smalltalk
squares := (1 to: 10) collect: [:i | i * i].
squares inject: 0 into: [:a :b | a + b]
\`\`\`

Put the cursor anywhere in a cell and print it (ctrl-P) to run the whole cell:
its value appears in a result block under it, replaced each time the cell runs.
ctrl-D runs it without showing the value, ctrl-R runs every cell from the top,
and ctrl-S saves the file. Select some text to run just that, as in a workspace.
A variable assigned without being declared is kept from one cell to the next:

\`\`\`smalltalk
squares last
\`\`\`
`;
const HELP = `Ctrl+D        do it: evaluate what is selected, or the line the cursor is on
Ctrl+P        print it: and write the answer after it
Ctrl+I        inspect it: and open an Inspector on the answer (Ctrl+T too, where the
              browser does not keep that key for itself)
Ctrl+S        accept a method, a class or a comment in the System Browser; save a notebook
Ctrl+L        cancel: back to what it was, in the System Browser
Ctrl+R        run every cell of a notebook
Ctrl+.        stop what is running

On a Mac, Cmd works as well as Ctrl.  In a list, type a letter to go to the next name
that begins with it.  A right click, or a long press, opens the menu of a list or of
some text.

To begin, choose Tutorials in the Smalltalk menu.

What you change is saved by itself: each class and method goes into changes.st, in the
folder Smalltalk in Documents, and is read again the next time.  Save Image keeps
everything, with the values of your variables, in st.image; it is what Smalltalk starts
from after that.  The text of a workspace is not saved, unless you save it yourself.

Names of files without a folder are in Documents/Smalltalk.  What Smalltalk writes is on
the desktop's disk, and what is on the disk can be read from Smalltalk.

Packages (Prolog, Forth, Scheme, APL, Bio, Stats and others) are in the Smalltalk menu,
under Load Package.  With the package Debugger, an error opens a window on its stack.`;

let current = null; // the one that is running: a file that is opened goes to it

export default async function smalltalk(app, file) {
  if (current) return current.open(file); // (this one has no windows, so it ends)
  app.aboutText = "Mini-smalltalk: a Smalltalk-80, with its own virtual machine and class library.";
  current = { open: openThere };
  app.onEnd(() => {
    current = null;
    worker?.terminate();
  });

  // ---- the system in its worker
  let worker = null, ready = false, asked = 0, busy = 0, said = "", oldImage = false, extras = [], quitting = false;
  const waiting = new Map(), bars = new Set(), browsers = new Set(), transcripts = new Set(), notebooks = new Map(), tools = new Set(), views = new Set();
  const ask = (request, more = {}) => new Promise((ok) => {
    const id = ++asked, w = worker, works = request !== "call";
    if (!w) return ok({ error: "Smalltalk is not running.", stopped: true });
    waiting.set(id, (r) => {
      if (works && w === worker) {
        busy--;
        showBusy();
      }
      ok(r);
    });
    if (works) {
      busy++;
      setTimeout(showBusy, 300);
    }
    w.postMessage({ request, id, ...more });
  });
  const call = async (name, ...args) => {
    const r = await ask("call", { name, args });
    if (r.error) throw new Error(r.error);
    return r.value;
  };
  const showBusy = () => bars.forEach((b) => b.busy(busy > 0));
  const say = (win, s) => (win?.bar || activeWindow()?.bar)?.say(s);

  // ---- its files are the desktop's: SENT is what it has been told of, a time for each
  const sent = new Map();
  let done = Promise.resolve(), telling = 0;
  const listed = () => {
    const out = [], go = (d) => fs.list(d, true).forEach((e) => {
      out.push(e);
      if (e.dir) go(e.path);
    });
    go("/");
    return out;
  };
  const carry = async (e) => {
    const m = { path: e.path, dir: !!e.dir, size: e.size || 0, time: e.time || 0 };
    if (!e.dir && (e.path.startsWith(HOME + "/") || (m.size <= SMALL && e.path.startsWith("/Documents/")))) m.data = await fs.bytes(e.path).catch(() => null);
    return m;
  };
  const stamp = (e) => (e.dir ? -1 : e.time);
  async function news() {
    const out = [], now = new Set();
    for (const e of listed()) {
      now.add(e.path);
      if (sent.get(e.path) === stamp(e)) continue;
      sent.set(e.path, stamp(e));
      out.push(await carry(e));
    }
    for (const p of [...sent.keys()].reverse()) if (!now.has(p)) {
      sent.delete(p);
      out.push({ path: p, gone: true });
    }
    return out;
  }
  const tellDisk = () => {
    clearTimeout(telling);
    telling = setTimeout(() => (done = done.then(async () => {
      const disk = await news();
      if (disk.length) worker?.postMessage({ disk });
    })), 60);
  };
  const OPS = { write: (p, b) => fs.write(p, b), mkdir: (p) => fs.exists(p) || fs.mkdir(p), trash: (p) => fs.exists(p) && fs.trash(p) };
  app.onEnd(fs.onFiles(() => ready && tellDisk()));

  function hear(m) {
    if (m.id) {
      waiting.get(m.id)?.(m.reply);
      waiting.delete(m.id);
    } else if (m.transcript) transcript(m.transcript);
    else if (m.op) {
      done = done.then(() => OPS[m.op](...m.args)).then(() => {
        const e = fs.stat(m.args[0]);
        e ? sent.set(e.path, stamp(e)) : sent.delete(m.args[0]);
      }).catch((e) => alert(`Smalltalk could not write “${fs.base(m.args[0])}”.  ${e.message}`, { icon: "stop" }));
    } else if (m.need) {
      const e = fs.stat(m.need);
      if (e) fs.bytes(e.path).then((data) => {
        worker?.postMessage({ disk: [{ path: e.path, size: e.size, time: e.time, data }] });
        say(null, `“${fs.base(e.path)}” has been brought in: try that again`);
      }).catch(() => {});
    } else if (m.changed) {
      if (m.changed.failed) alert(`Your changes could NOT be saved in\n${m.changed.path}\n\nThey will be lost when Smalltalk is closed.`, { icon: "stop" });
      else if (m.changed.count) say(null, `saved in ${m.changed.path}  (${m.changed.count} ${m.changed.count === 1 ? "change" : "changes"} since it was started)`);
      browsers.forEach((b) => b.refresh());
    } else if (m.event) EVENTS[m.event]?.(m);
    else if (m.stopped) {
      const why = m.stopped;
      halt();
      alert(`Smalltalk has stopped: ${why}\n\nYour classes and methods are in changes.st.`, { icon: "stop", buttons: ["Quit", "Start Again"] }).then((b) => (b === "Start Again" ? begin() : app.end()));
    }
  }
  const EVENTS = {
    inspect: (m) => inspector(m.n),
    lesson: (m) => lesson(m.a, m.b),
    tool: (m) => workspace({ title: m.b, text: m.c, tool: m.a }),
    listtool: (m) => listTool(m.a, m.b),
    notebook: (m) => notebook(m.a),
    menu: () => call("web_menu").then((l) => (extras = l)),
    failed: (m) => walkback(`Error in a background process: ${m.a}`, m.a, m.b),
    ask: async (m) => {
      const w = worker, reply = await askString(m.a, { initial: m.b, title: "Smalltalk" });
      if (w === worker) w.postMessage({ answer: m.n, reply });
    },
    quit: () => quit(),
  };
  function halt() {
    worker?.terminate();
    worker = null;
    ready = false;
    busy = 0;
    showBusy();
    const cut = [...waiting.values()];
    waiting.clear();
    for (const f of cut) f({ error: "Interrupted", stopped: true });
    for (const v of [...views]) v.destroy(); // the objects they show are gone
  }
  async function begin() {
    halt();
    if (!fs.exists(HOME)) await fs.mkdir(HOME);
    sent.clear();
    const zip = await fetch(new URL("./smalltalk/system.zip", import.meta.url));
    if (!zip.ok) throw new Error("Its files could not be fetched.");
    const start = { zip: await zip.arrayBuffer(), disk: await news(), oldImage };
    if (app.ended) return;
    const w = (worker = new Worker(new URL("./smalltalk/worker.js", import.meta.url), { type: "module" }));
    const hello = await new Promise((ok, no) => {
      w.onmessage = ({ data }) => {
        if (w !== worker) return;
        if (data.ready || data.badImage) ok(data);
        else if (data.stopped && !ready) no(new Error(data.stopped));
        else hear(data);
      };
      w.onerror = (e) => no(new Error(e.message || "The virtual machine could not be started."));
      w.postMessage({ start }, [start.zip]);
    });
    if (hello.badImage) {
      await fs.trash(`${HOME}/st.image`);
      await alert(`st.image could not be used: ${hello.badImage}.\n\nIt is in the Trash now, and Smalltalk has been started without it.`, { icon: "caution" });
      return begin();
    }
    ready = true;
    w.onerror = (e) => hear({ stopped: e.message });
    extras = await call("web_menu");
    if (hello.ready.wrong) alert(`Something in changes.st could not be read:\n${hello.ready.wrong}\n\nThe rest of it has been.`, { icon: "caution" });
    if (hello.ready.notice) alert(hello.ready.notice, { icon: "caution" });
    if (hello.ready.old) alert("st.image was saved by an older version of Smalltalk than this, so it has not been used.  It still holds what you saved in it.", { buttons: ["Use It Anyway", "Leave It"], ok: 1, cancel: 1, icon: "caution" }).then((b) => {
      if (b !== "Use It Anyway") return;
      oldImage = true;
      begin().then(() => browsers.forEach((x) => x.refresh()));
    });
    browsers.forEach((b) => b.refresh());
    tellDisk();
  }
  async function again() {
    if (!(await confirm("Start Smalltalk again?  Your classes and methods are saved, but the values of variables are lost, unless you save the image first.", { yes: "Start Again" }))) return;
    await begin().catch((e) => alert(e.message, { icon: "stop" }));
  }
  const stop = () => worker?.postMessage({ stop: true });
  async function quit() {
    if (quitting) return;
    quitting = true;
    const n = [...notebooks.values()].filter((b) => b.dirty).length;
    const yes = await confirm(`Quit Smalltalk?  Your classes and methods are saved.${n ? `\n\n${n === 1 ? "One notebook has" : `${n} notebooks have`} changes that are NOT saved.` : ""}`, { yes: "Quit" });
    quitting = false;
    if (yes) app.end();
  }

  // ---- text with colours: a text field over its own coloured picture, so that long lines can wrap
  function Text(value, { paint = null, readOnly = false, onchange } = {}) {
    const pre = h("pre.st-pre", { ariaHidden: true }), ta = h("textarea.st-text", { spellcheck: false, readOnly, ariaLabel: "Text" });
    for (const k of ["autocapitalize", "autocorrect", "autocomplete"]) ta.setAttribute(k, "off");
    const el = Scroller(h("div.st-room", h("div.st-both", pre, ta)));
    el.classList.add("text-box", "st-edit");
    const draw = () => {
      if (paint) pre.innerHTML = paint(ta.value) + "\n";
      else pre.textContent = ta.value + "\n";
    };
    ta.addEventListener("input", () => {
      draw();
      onchange?.();
    });
    ta.addEventListener("keydown", (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.isComposing || ta.readOnly) return;
      if (e.key === "Tab" && !e.shiftKey) {
        e.preventDefault();
        el.type("\t");
      } else if (e.key === "Enter") {
        const v = ta.value, from = v.lastIndexOf("\n", ta.selectionStart - 1) + 1, indent = /^[\t ]*/.exec(v.slice(from, ta.selectionStart))[0];
        if (!indent) return;
        e.preventDefault();
        el.type("\n" + indent);
        reveal();
      }
    });
    el.content.addEventListener("pointerdown", (e) => { // under the last line
      if (e.target !== el.content) return;
      e.preventDefault();
      ta.focus({ preventScroll: true });
      ta.setSelectionRange(ta.value.length, ta.value.length);
    });
    // where a place in the text is, by the picture under it
    const reveal = (pos = ta.selectionEnd) => {
      const walk = document.createTreeWalker(pre, NodeFilter.SHOW_TEXT), range = document.createRange();
      for (let n, left = pos; (n = walk.nextNode()); left -= n.length) if (left <= n.length) {
        range.setStart(n, Math.max(0, Math.min(left, n.length - 1)));
        range.setEnd(n, Math.min(n.length, range.startOffset + 1));
        const r = range.getBoundingClientRect(), box = el.content.getBoundingClientRect();
        if (r.top < box.top) el.content.scrollTop -= box.top - r.top + 20;
        else if (r.bottom > box.bottom) el.content.scrollTop += r.bottom - box.bottom + 20;
        return;
      }
    };
    el.text = ta;
    el.draw = draw;
    el.reveal = reveal;
    // as typing would, so that Undo works
    el.type = (s) => {
      if (document.activeElement !== ta) ta.focus({ preventScroll: true });
      if (document.activeElement === ta && !ta.readOnly && document.execCommand(s ? "insertText" : "delete", false, s)) return;
      ta.setRangeText(s, ta.selectionStart, ta.selectionEnd, "end");
      ta.dispatchEvent(new Event("input"));
    };
    el.put = (from, to, s) => {
      ta.setSelectionRange(from, to);
      el.type(s);
    };
    el.set = (s, top = true) => {
      ta.value = s;
      draw();
      if (top) el.content.scrollTop = 0;
    };
    Object.defineProperty(el, "value", { get: () => ta.value, set: (s) => el.set(s) });
    el.selected = () => ta.value.slice(ta.selectionStart, ta.selectionEnd);
    el.line = () => {
      const v = ta.value, a = v.lastIndexOf("\n", ta.selectionStart - 1) + 1, b = v.indexOf("\n", ta.selectionStart);
      return [a, b < 0 ? v.length : b];
    };
    // what is selected, or the line: [text, where it ends]
    el.wanted = () => {
      const s = el.selected();
      if (s) return [s, ta.selectionEnd];
      const [a, b] = el.line();
      return [ta.value.slice(a, b), b];
    };
    shade(el);
    el.set(value);
    edits.add(el);
    return el;
  }
  const edits = new Set();
  // colours show on light and on dark; on what is between (grey, teal), bold and italic do instead
  function shade(el) {
    const theme = getTheme(), light = luminance(theme.colors.field);
    el.classList.toggle("mono", isMono(theme) || (light > 0.3 && light < 0.8));
    el.classList.toggle("dark", light <= 0.3);
  }
  app.onTheme(() => edits.forEach((el) => {
    if (!el.isConnected) return edits.delete(el);
    shade(el);
  }));

  // ---- the line at the bottom of a window
  function Bar(first = "") {
    const text = h("span.st-said", first), button = Button("Stop", stop, { minWidth: 50 }), el = h("div.st-bar", text, button);
    button.hidden = !(busy > 0);
    button.addEventListener("mousedown", (e) => e.preventDefault()); // the text keeps the keys: this goes away when it is pressed
    const bar = { el, say: (s) => (text.textContent = s), busy: (on) => {
      button.hidden = !on;
      if (on && !text.textContent.endsWith("…")) text.textContent = "running…";
      else if (!on && text.textContent === "running…") text.textContent = "";
    } };
    bars.add(bar);
    return bar;
  }

  // ---- menus
  const it = (label, command, accel, disabled) => ({ label, command, accel, disabled });
  const failsafe = (fn) => (...a) => Promise.resolve(fn(...a)).catch((e) => ready && alert(e.message, { icon: "stop" }));
  const system = () => [
    it("System Browser", () => browser()), it("Workspace", () => workspace()), it("Transcript", showTranscript), it("New Notebook…", newNotebook), it("Open Notebook…", openNotebook), "-",
    it("Tutorials…", failsafe(tutorials)), it("Load Package…", failsafe(packages)), ...(extras.length ? [{ label: "From Packages", menu: extras.map((label, i) => it(label, () => tell("SystemMenu", "run:", [i + 1]))) }] : []), "-",
    it("Browse Class…", failsafe(browseClass)), it("File In…", failsafe(fileIn)), it("Save Image…", failsafe(saveImage)), it("Collect Garbage", () => call("web_collect").then(() => say(null, "garbage collected"))), "-",
    it("Stop", stop, "Cmd+."), it("Start Again…", again), "-", it("Quit Smalltalk", quit),
  ];
  const helpMenu = ["Help", [it("Using Smalltalk", () => helpWindow(app, "Using Smalltalk", HELP))]];
  const edit = (el) => {
    const ta = el.text, focus = () => ta.focus({ preventScroll: true });
    return {
      copy: () => copyText(el.selected()),
      cut: async () => (await copyText(el.selected())) && el.type(""),
      paste: async () => {
        const s = await pasteText();
        focus();
        if (s) el.type(s);
      },
      all: () => (focus(), ta.select()),
      undo: () => (focus(), document.execCommand("undo")),
    };
  };
  // `el` is a function, since a window can have more than one text
  const editMenu = (el) => ["Edit", [{ ...it("Undo", () => edit(el()).undo(), "Cmd+Z"), native: true }, "-", { ...it("Cut", () => edit(el()).cut(), "Cmd+X"), native: true }, { ...it("Copy", () => edit(el()).copy(), "Cmd+C"), native: true },
    { ...it("Paste", () => edit(el()).paste(), "Cmd+V"), native: true }, { ...it("Select All", () => edit(el()).all(), "Cmd+A"), native: true }]];
  const DO = [["Do It", "do", "Cmd+D"], ["Print It", "print", "Cmd+P"], ["Inspect It", "inspect", "Cmd+I"]];
  const doMenu = (fn, more = []) => ["Do", [...DO.map(([label, want, key]) => it(label, () => fn(want), key)), ...more]];
  const textMenu = (el, fn, more = []) => el.addEventListener("contextmenu", (e) => {
    el.text.focus({ preventScroll: true });
    const x = edit(el), ro = el.text.readOnly;
    popup([...(fn ? [...DO.map(([label, want]) => it(label, () => fn(want))), "-"] : []), ...(more.length ? [...more, "-"] : []), it("Copy", x.copy), ...(ro ? [] : [it("Cut", x.cut), it("Paste", x.paste)]), it("Select All", x.all)], e);
  });
  const isApple = /Mac|iPhone|iPad/.test(navigator.platform);
  // Ctrl+T everywhere, and on a Mac the original's control keys beside the Cmd ones
  const keys = (win, fn, more = {}) => (win.onkey = (e) => {
    if (!e.ctrlKey || e.altKey || e.metaKey) return;
    const k = e.key.toLowerCase(), run = k === "t" ? () => fn("inspect") : isApple && (k === "d" ? () => fn("do") : k === "p" ? () => fn("print") : k === "i" ? () => fn("inspect") : k === "." ? stop : more[k]);
    if (!run) return;
    e.preventDefault();
    run();
  });

  // ---- evaluating
  const wrong = (r) => {
    if (r.stopped) say(null, r.walkback ? `stopped in ${r.walkback.split("\n")[0]}` : "stopped");
    else if (!r.shown) walkback(`Error: ${r.error}`, r.error, r.walkback);
  };
  async function evaluate(win, src, want, { receiver = 0, tool } = {}) {
    if (!ready) return null;
    const r = await ask("eval", { src, want, receiver, tool });
    if (r.error) wrong(r);
    else if (want === "inspect") inspector(r.handle);
    return r.error ? null : r;
  }
  async function tell(to, selector, args = [], list = false) {
    const r = await ask("send", { to, selector, args, list });
    if (r.error) wrong(r);
    return r.error ? null : r;
  }
  // do it, print it or inspect it, in some text
  async function perform(win, el, want, how) {
    const [src, end] = el.wanted();
    if (!src.trim()) return;
    if (want !== "print") return void ((await evaluate(win, src, want, how)) && want === "do" && say(win, "done"));
    const was = el.value, r = await evaluate(win, src, want, how);
    if (!r || win.closed) return;
    if (el.text.readOnly) return void say(win, r.text);
    const s = (how?.tool ? "\n" : " ") + r.text, at = el.value === was ? end : Math.min(end, el.value.length);
    el.put(at, at, s);
    el.text.setSelectionRange(at, at + s.length);
    el.reveal();
  }
  function walkback(title, error, stack) {
    const el = Text(`${error}\n\n${stack}`, { readOnly: true });
    const win = app.window({ title: title.slice(0, 90), width: 460, height: 260, menus: [["Smalltalk", system], editMenu(() => el), helpMenu] }, h("div.fill.col.tight", el));
    textMenu(el);
    win.focusEl = el.text;
    el.text.focus({ preventScroll: true });
  }

  // ---- the Transcript
  function transcript(s) {
    said = (said + s).slice(-200000);
    for (const t of transcripts) t.show();
  }
  function showTranscript(where) {
    const open = [...transcripts][0];
    if (open) return open.win.activate();
    const el = Text(said, { readOnly: true }), clear = () => {
      said = "";
      el.set("");
    }, all = it("Clear", clear, "Cmd+K");
    const win = app.window({ title: "System Transcript", width: 460, height: 220, ...where, menus: [["Smalltalk", system], ["Transcript", [all]], editMenu(() => el), helpMenu] }, h("div.fill.col.tight", el));
    let due = 0;
    const t = { win, show: () => (due ||= requestAnimationFrame(() => {
      due = 0;
      el.set(said, false);
      el.content.scrollTop = el.content.scrollHeight;
    })) };
    textMenu(el, null, [all]);
    transcripts.add(t);
    win.ondestroy = () => transcripts.delete(t);
    win.focusEl = el.text;
    t.show();
    return win;
  }

  // ---- Workspaces: for Smalltalk, or for the language of a package, whose class TOOL evaluates the text
  let count = 0;
  function workspace({ title = null, text = WELCOME, tool = null, path = null, plain = !!tool, where = {} } = {}) {
    const name = title || (count++ ? `Workspace ${count}` : "Workspace"), el = Text(text, { paint: plain ? null : (s) => highlight(s) }), bar = Bar();
    const go = (want) => perform(win, el, want, { tool });
    const save = async (as) => {
      const p = (!as && path) || (await saveFile({ title: "Save Text As", initial: `${HOME}/${path ? fs.base(path) : tool ? `${name}.txt` : "workspace.st"}`, owner: win }));
      if (!p) return;
      await fs.write(p, el.value);
      win.title = fs.base((path = p));
      say(win, `saved ${p}`);
    };
    const win = app.window({ title: name, width: 520, height: 300, ...where, menus: [["Smalltalk", system], ["File", [it("Open Text…", async () => {
      const p = await openFile({ title: "Open Text", dir: HOME, owner: win });
      if (p) openText(p);
    }, "Cmd+O"), it("Save Text", () => save(), "Cmd+S"), it("Save Text As…", () => save(true)), "-", it("File In This Text", async () => {
      const p = path || `${HOME}/workspace.st`;
      if (!path && fs.exists(p) && !(await confirm(`This saves the text as ${p} first, over what is there.`, { yes: "File In", owner: win }))) return;
      await fs.write((path = p), el.value);
      fileInFrom(p);
    }, null, () => !!tool), "-", it("Close", () => win.close(), "Cmd+W")]], editMenu(() => el), doMenu(go), helpMenu] }, h("div.fill.col.tight", el, bar.el));
    win.bar = bar;
    win.ondestroy = () => bars.delete(bar);
    keys(win, go, { s: () => save() });
    textMenu(el, go);
    win.focusEl = el.text;
    if (activeWindow() === win) el.text.focus({ preventScroll: true });
    return win;
  }
  async function openText(p) {
    workspace({ title: fs.base(p), text: await fs.text(p), path: p, plain: fs.ext(p) !== ".st" });
  }
  // the window of the tutorials: the next lesson takes the place of the one before
  let lessons = null;
  function lesson(title, text) {
    if (!lessons || lessons.win.closed) {
      const el = Text(""), bar = Bar(), go = (want) => perform(win, el, want);
      const win = app.window({ title, width: 640, height: 520, menus: [["Smalltalk", system], editMenu(() => el), doMenu(go), ["Lesson", [it("Next", () => step("next"), "Cmd+]"), it("Previous", () => step("previous"), "Cmd+["), it("Contents", () => step("contents"))]], helpMenu] }, h("div.fill.col.tight", el, bar.el));
      // each tutorial says at its foot what goes on to the next lesson: "Tutorial next", "ForthTutorial next" and so on
      const step = (what) => {
        const m = [...el.value.matchAll(/^\s*([A-Z]\w*) (?:next|previous|contents|start|goTo: .*)\s*$/gm)].at(-1);
        if (m) evaluate(win, `${m[1]} ${what}`, "do");
      };
      win.bar = bar;
      win.ondestroy = () => bars.delete(bar);
      keys(win, go);
      textMenu(el, go);
      win.focusEl = el.text;
      lessons = { win, el };
    }
    lessons.win.title = title;
    lessons.el.set(text);
    lessons.win.activate();
    lessons.el.text.focus({ preventScroll: true });
    lessons.el.text.setSelectionRange(0, 0);
  }

  // ---- lists: a letter goes to the next name that begins with it
  function Names(opts) {
    const el = List([], opts);
    el.list.addEventListener("keydown", (e) => {
      if (e.key.length !== 1 || e.metaKey || e.ctrlKey || e.altKey) return;
      const k = e.key.toLowerCase(), n = el.items.length;
      for (let i = 1; i <= n; i++) {
        const j = (el.index + i + n) % n;
        if (!String(el.items[j]).toLowerCase().startsWith(k)) continue;
        e.preventDefault();
        return el.select(j);
      }
    });
    return el;
  }

  // ---- Inspectors.  HANDLE is the object's number in the worker, which holds it for us
  async function inspector(handle) {
    const [name, fields] = [await call("web_class_name", handle), await call("web_fields", handle)];
    if (app.ended) return;
    let last = null;
    const list = Names({ onselect: (_, i) => show(i), onopen: () => deeper(), oncontext: (e) => popup([it("Inspect", deeper), it("Update", update)], e) });
    const value = Text("", { readOnly: true }), code = Text('"evaluate expressions here with self bound to the inspected object"\n', { paint: (s) => highlight(s) }), bar = Bar();
    const at = () => (document.activeElement === value.text ? value : code), go = (want) => perform(win, at(), want, { receiver: handle });
    const show = async (i) => {
      last = i;
      const h1 = await call("web_field", handle, i), r = await ask("print", { handle: h1 });
      call("web_release", h1);
      if (last === i) value.value = r.text ?? "";
    };
    const deeper = async () => list.index >= 0 && inspector(await call("web_field", handle, list.index));
    const update = async () => {
      const i = list.index;
      list.setItems(await call("web_fields", handle));
      list.select(Math.min(i, list.items.length - 1));
    };
    const win = app.window({ title: `Inspector: ${name}`, width: 520, height: 330, menus: [["Smalltalk", system], editMenu(at), doMenu(go), ["Field", [it("Inspect", deeper), it("Update", update, "Cmd+U")]], helpMenu] },
      h("div.fill.col.tight", h("div.st-inspector", list, value, code), bar.el));
    win.bar = bar;
    win.ondestroy = () => {
      bars.delete(bar);
      views.delete(win);
      if (ready) call("web_release", handle);
    };
    views.add(win);
    keys(win, go);
    textMenu(value, go);
    textMenu(code, go);
    list.setItems(fields);
    list.select(0);
    win.focusEl = list.list;
  }

  // ---- Notebooks: a file of prose, with Smalltalk between lines of three backquotes
  const full = (p) => (p.startsWith("/") ? p : `${HOME}/${p}`).replace(/\/\.\//g, "/");
  async function newNotebook() {
    const p = await saveFile({ title: "New Notebook", initial: `${HOME}/${fs.base(fs.unused(`${HOME}/notes.md`))}` });
    if (p) notebook(p, true);
  }
  async function openNotebook() {
    const p = await openFile({ title: "Open Notebook", exts: [".md", ".txt"], dir: HOME });
    if (p) notebook(p);
  }
  async function notebook(p, fresh = false) {
    let path = full(p);
    if (notebooks.has(path)) return notebooks.get(path).win.activate();
    fresh ||= !fs.exists(path);
    const text = fresh ? NEW_NOTEBOOK : await fs.text(path), bar = Bar(fresh ? "a new notebook, not saved yet: ctrl-S saves it" : ""), book = { dirty: fresh };
    const el = Text(text, { paint: notebookHTML, onchange: () => {
      if (!book.dirty) {
        book.dirty = true;
        title();
      }
    } });
    const title = () => (win.title = `Notebook: ${fs.base(path)}${book.dirty ? " *" : ""}`);
    const save = async (as) => {
      const to = as ? await saveFile({ title: "Save Notebook As", initial: path, owner: win }) : path;
      if (!to) return false;
      await fs.write(to, el.value);
      notebooks.delete(path);
      notebooks.set((path = to), book);
      book.dirty = false;
      title();
      say(win, `saved ${path}`);
      return true;
    };
    // run cell I; print: also put its value under it
    const run = async (i, print) => {
      const c = cells(el.value)[i], r = await evaluate(win, el.value.slice(c.body, c.bodyEnd), print ? "print" : "do");
      if (win.closed) return false;
      if (!r) {
        el.text.setSelectionRange(c.body, c.body);
        el.reveal();
        return false;
      }
      const now = cells(el.value);
      if (print && now[i]) {
        const at = el.text.selectionStart, top = el.content.scrollTop, [from, to, s] = withResult(el.value, now, i, r.text), move = at >= to ? s.length - (to - from) : 0;
        el.put(from, to, s);
        el.text.setSelectionRange(at + move, at + move);
        el.content.scrollTop = top;
        const under = cells(el.value)[i + 1];
        if (!move) el.reveal(under ? under.end - 1 : from + s.length);
      }
      return true;
    };
    const go = async (want) => {
      const list = cells(el.value), i = el.selected() ? -1 : cellAt(list, el.text.selectionStart, el.value.length);
      if (i < 0 || list[i].kind !== "code") return perform(win, el, want);
      if (want === "inspect") return evaluate(win, el.value.slice(list[i].body, list[i].bodyEnd), want);
      if (await run(i, want === "print")) say(win, "done");
    };
    const all = async () => {
      let n = 0;
      for (let i = 0; i < cells(el.value).length; i++) { // printing a value may add a cell after this one
        if (cells(el.value)[i].kind !== "code") continue;
        if (!(await run(i, true))) return say(win, `stopped at cell ${n + 1}: it failed`);
        n++;
      }
      say(win, `ran ${n} ${n === 1 ? "cell" : "cells"}`);
    };
    const clear = () => {
      const list = cells(el.value).filter((c) => c.kind === "result");
      for (const c of list.toReversed()) el.put(c.open, c.end, "");
      say(win, `removed ${list.length} ${list.length === 1 ? "result" : "results"}`);
    };
    const revert = async () => {
      if (!fs.exists(path)) return say(win, "it has not been saved yet");
      if (book.dirty && !(await confirm("Throw away the changes made since the notebook was last saved?", { yes: "Revert", owner: win }))) return;
      el.value = await fs.text(path);
      book.dirty = false;
      title();
    };
    const win = app.window({ title: "Notebook", width: 640, height: 480, menus: [["Smalltalk", system], ["File", [it("Save", () => save(), "Cmd+S"), it("Save As…", () => save(true)), it("Revert…", revert), "-", it("Close", () => win.close(), "Cmd+W")]], editMenu(() => el),
      doMenu(go, ["-", it("Run All Cells", all, "Cmd+R"), it("Clear Results", clear)]), helpMenu], onclose: async () => {
      if (!book.dirty) return true;
      const b = await alert(`“${fs.base(path)}” has changes that are not saved.`, { icon: "caution", buttons: ["Don't Save", "Cancel", "Save"], ok: 2, cancel: 1, owner: win });
      return b === "Save" ? save() : b === "Don't Save";
    } }, h("div.fill.col.tight", el, bar.el));
    book.win = win;
    win.bar = bar;
    win.ondestroy = () => {
      bars.delete(bar);
      notebooks.delete(path);
    };
    notebooks.set(path, book);
    keys(win, go, { s: () => save(), r: all });
    textMenu(el, go, [it("Run All Cells", all), it("Clear Results", clear)]);
    title();
    win.focusEl = el.text;
    el.text.focus({ preventScroll: true });
  }

  // (without the empty line that the library's files have before each method)
  const methodSource = async (cls, meta, selector) => (await call("web_source", cls, +meta, selector)).replace(/^\n+/, "");

  // ---- the System Browser: category, class, protocol, selector, and the code
  async function browser({ cls = null, meta = false, selector = null, where = {} } = {}) {
    const at = { cat: "", cls: "", meta: false, proto: "", sel: "", mode: "template" }; // mode: template, class, method, comment
    let clean = "", moves = 0;
    const list = (on, menu) => Names({ onselect: (v) => leave(() => on(v)), oncontext: (e) => popup(menu(), e) });
    const cats = list((v) => pick({ cat: v, cls: "", proto: "", sel: "", mode: "template" }), () => catMenu), classes = list((v) => pick({ cls: v, proto: "", sel: "", mode: "class" }), () => classMenu);
    const protos = list((v) => pick({ proto: v, sel: "", mode: "method" }), () => protoMenu), sels = list((v) => pick({ sel: v, mode: "method" }), () => selMenu);
    const side = new Var("instance"), turn = () => leave(() => pick({ meta: side.value === "class", proto: "", sel: "", mode: at.cls ? "class" : at.mode }));
    const sides = [Radio("Instance", side, "instance", turn), Radio("Class", side, "class", turn)];
    const code = Text("", { paint: (s) => (at.mode === "comment" ? plain(s) : highlight(s, at.mode === "method")), onchange: () => title() }), bar = Bar();
    const plain = (s) => s.replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c]);
    const dirty = () => code.value !== clean;
    const title = () => (win.title = (at.cls ? `System Browser: ${at.cls}${at.meta ? " class" : ""}${at.sel ? `>>${at.sel}` : ""}` : "System Browser") + (dirty() ? " *" : ""));
    const mark = () => {
      const put = (l, v) => l.index !== l.items.indexOf(v) && l.select(l.items.indexOf(v), false);
      put(cats, at.cat);
      put(classes, at.cls);
      put(protos, at.proto);
      put(sels, at.sel);
      side.value = at.meta ? "class" : "instance";
    };
    // what has been typed, and not accepted, is not thrown away without asking
    const leave = async (fn) => {
      if (dirty() && !(await confirm("The code has changes that you have not accepted.  Throw them away?", { yes: "Throw Away", owner: win }))) return mark();
      return fn();
    };
    async function fill() {
      const n = ++moves, [a, b, c, d] = await Promise.all([call("web_categories"), at.cat ? call("web_classes", at.cat) : [], at.cls ? call("web_protocols", at.cls, +at.meta) : [], at.cls && at.proto ? call("web_selectors", at.cls, +at.meta, at.proto === ALL ? "" : at.proto) : []]);
      if (n !== moves || win.closed) return false;
      const put = (l, items) => items.join("\n") !== l.items.join("\n") && l.setItems(items);
      put(cats, at.cat && !a.includes(at.cat) ? [...a, at.cat].sort() : a);
      put(classes, b);
      const p = c.length ? [ALL, ...c] : c;
      put(protos, at.proto && !p.includes(at.proto) ? [...p, at.proto] : p);
      put(sels, d);
      mark();
      return true;
    }
    async function source() {
      if (at.cls && at.mode === "comment") return call("web_comment", at.cls);
      if (at.cls && at.mode === "class") return call("web_definition", at.cls);
      if (at.cls && at.mode === "method") return at.sel ? methodSource(at.cls, at.meta, at.sel) : 'message selector and argument names\n\t"comment stating purpose of message"\n\n\t| temporary variable names |\n\tstatements';
      return `Object subclass: #NameOfClass\n\tinstanceVariableNames: 'instVarName1 instVarName2'\n\tclassVariableNames: 'ClassVarName1'\n\tcategory: '${(at.cat || "Unclassified").replaceAll("'", "''")}'`;
    }
    const show = async () => {
      const n = moves, s = await source();
      if (n !== moves || win.closed) return;
      code.value = clean = s;
      title();
    };
    async function pick(to) {
      Object.assign(at, to);
      if (await fill()) await show();
    }
    const accept = async () => {
      const src = code.value;
      if (at.mode === "method" && at.cls) {
        const proto = at.proto && at.proto !== ALL ? at.proto : at.sel ? await call("web_protocol_of", at.cls, +at.meta, at.sel) : "as yet unclassified", r = await call("web_accept", at.cls, +at.meta, proto, src);
        if (r[0] === "!") {
          say(win, `not accepted: ${r.slice(1)}`);
          return alert(r.slice(1), { title: "Compile error", icon: "stop", owner: win });
        }
        clean = src;
        Object.assign(at, { sel: r.slice(1), proto: at.proto || proto });
        await fill();
        title();
        say(win, `accepted ${at.sel}`);
      } else if (at.mode === "comment" && at.cls) {
        await call("web_accept_comment", at.cls, src);
        clean = src;
        title();
        say(win, "comment accepted");
      } else {
        if (!(await evaluate(win, src, "do"))) return;
        const name = /#([A-Za-z_]\w*)/.exec(src)?.[1], cat = name && (await call("web_category_of", name));
        clean = src;
        if (cat) {
          await pick({ cat, cls: name, proto: "", sel: "", mode: "class" });
          say(win, `class ${name} defined`);
        } else title();
      }
    };
    const cancel = () => {
      code.value = clean;
      title();
    };
    const go = (want) => perform(win, code, want);
    const needClass = () => !at.cls, needMethod = () => !at.sel;
    const fileOut = async (names, name) => {
      const p = `${HOME}/${name.replace(/[ /]/g, "_")}.st`;
      let s = "";
      for (const c of names) s += await call("web_file_out", c);
      await fs.write(p, s);
      say(win, `filed out to ${p}`);
    };
    const catMenu = [it("Add Category…", async () => {
      const s = await askString("New class category:", { owner: win });
      if (s) leave(() => pick({ cat: s, cls: "", proto: "", sel: "", mode: "template" }));
    }), it("File Out Category", failsafe(() => fileOut(classes.items, at.cat)), null, () => !at.cat), it("New Class", () => leave(() => pick({ cls: "", proto: "", sel: "", mode: "template" }))), it("Update", () => fill())];
    const classMenu = [it("Definition", () => leave(() => pick({ sel: "", mode: "class" })), null, needClass), it("Comment", () => leave(() => pick({ sel: "", mode: "comment" })), null, needClass), "-",
      it("File Out", failsafe(() => fileOut([at.cls], at.cls)), null, needClass), it("Remove Class…", async () => {
        if (!(await confirm(`Remove class ${at.cls} from the system?`, { yes: "Remove", owner: win }))) return;
        await call("web_remove_class", at.cls);
        await pick({ cls: "", proto: "", sel: "", mode: "template" });
      }, null, needClass)];
    const protoMenu = [it("Add Protocol…", async () => {
      const s = await askString("New message protocol:", { owner: win });
      if (s) leave(() => pick({ proto: s, sel: "", mode: "method" }));
    }, null, needClass), it("New Method", () => leave(() => pick({ sel: "", mode: "method" })), null, needClass)];
    const selMenu = [it("Senders", failsafe(() => methods(at.sel, true)), null, needMethod), it("Implementors", failsafe(() => methods(at.sel, false)), null, needMethod), "-", it("Remove Method…", async () => {
      if (!(await confirm(`Remove ${at.cls}${at.meta ? " class" : ""}>>${at.sel}?`, { yes: "Remove", owner: win }))) return;
      await call("web_remove_method", at.cls, +at.meta, at.sel);
      await pick({ sel: "", mode: "method" });
    }, null, needMethod)];
    const more = [it("Accept", failsafe(accept), "Cmd+S"), it("Cancel", cancel, "Cmd+L")];
    const win = app.window({ title: "System Browser", width: 760, height: 480, ...where, menus: [["Smalltalk", system], editMenu(() => code), doMenu(go, ["-", ...more]), ["Category", catMenu], ["Class", classMenu], ["Method", [...protoMenu, "-", ...selMenu]], helpMenu],
      onclose: async () => !dirty() || confirm("The code has changes that you have not accepted.  Close it anyway?", { yes: "Close", owner: win }) },
    h("div.fill.col.tight", h("div.st-panes", cats, h("div.st-classes", classes, h("div.row.st-sides", sides)), protos, sels), code, bar.el));
    win.bar = bar;
    const me = { win, refresh: async () => { // something may have changed, but not what is being written here
      if (at.cls && !(await call("web_category_of", at.cls)) && !dirty()) return pick({ cls: "", proto: "", sel: "", mode: "template" });
      const was = clean;
      if (!(await fill()) || dirty()) return;
      const s = await source();
      if (s !== was && clean === was && !dirty()) {
        code.set((clean = s), false);
        title();
      }
    } };
    browsers.add(me);
    win.ondestroy = () => {
      browsers.delete(me);
      bars.delete(bar);
    };
    keys(win, go, { s: failsafe(accept), l: cancel });
    textMenu(code, go, more);
    win.focusEl = cats.list;
    if (cls) await pick({ cat: await call("web_category_of", cls), cls, meta, ...(selector ? { proto: await call("web_protocol_of", cls, +meta, selector), sel: selector, mode: "method" } : { proto: "", sel: "", mode: "class" }) });
    else await pick({});
    for (const l of [cats, classes, protos, sels]) l.list.children[l.index]?.scrollIntoView({ block: "nearest" });
    return win;
  }
  async function browseClass() {
    const s = (await askString("Browse class:", {}))?.trim();
    if (!s) return;
    const all = await call("web_classes", ""), name = all.find((n) => n === s) || all.find((n) => n.toLowerCase() === s.toLowerCase());
    if (name) browser({ cls: name });
    else await alert(`There is no class named ${s}.`);
  }
  // who sends a message, or who implements it
  async function methods(selector, senders) {
    const found = await call("web_find", selector, +senders), split = (s) => {
      const [c, sel] = s.split(">>"), meta = c.endsWith(" class");
      return { cls: meta ? c.slice(0, -6) : c, meta, selector: sel };
    };
    const code = Text("", { readOnly: true, paint: (s) => highlight(s, true) }), open = () => list.item && browser(split(list.item));
    const list = Names({ onselect: async (s) => {
      const m = split(s);
      code.value = await methodSource(m.cls, m.meta, m.selector);
    }, onopen: open, oncontext: (e) => popup([it("Browse", open)], e) });
    const win = app.window({ title: `${senders ? "Senders" : "Implementors"} of ${selector}`, width: 480, height: 340, menus: [["Smalltalk", system], editMenu(() => code), ["Method", [it("Browse", open, "Cmd+B"), "-", it("Senders", () => methods(selector, true)), it("Implementors", () => methods(selector, false))]], helpMenu] },
      h("div.fill.col.tight.st-found", list, code));
    textMenu(code);
    list.setItems(found);
    if (found.length) list.select(0);
    else code.value = "(none)";
    win.focusEl = list.list;
  }

  // ---- what a package shows with a list, and something about each thing in it (the test runner, the debugger, ...)
  async function listTool(cls, name) {
    const text = Text("", { readOnly: true }), bar = Bar(), labels = (await tell(cls, "commandLabels", [], true))?.list;
    if (!labels || app.ended) return;
    let latest = 0;
    const detail = async (i) => {
      const n = ++latest, r = await tell(cls, "detailAt:", [i + 1]);
      if (r && n === latest) text.value = r.text ?? "";
    };
    const fill = async () => {
      const r = await tell(cls, "listItems", [], true), keep = list.index;
      if (!r) return;
      list.setItems(r.list);
      const i = Math.min(Math.max(keep, 0), r.list.length - 1);
      if (i >= 0) list.select(i, false);
      await detail(i);
    };
    const command = async (i) => {
      const r = await tell(cls, "command:at:", [i + 1, list.index + 1]);
      if (!r || win.closed) return;
      await fill();
      if (r.text !== null) text.value = r.text;
    };
    const menu = labels.map((label, i) => (label === "-" ? "-" : it(label, () => command(i))));
    const list = Names({ onselect: (_, i) => detail(i), oncontext: (e) => menu.length && popup(menu, e) });
    const win = app.window({ title: name, width: 720, height: 400, menus: [["Smalltalk", system], ["Command", menu.length ? menu : [it("(none)", () => {}, null, true)]], editMenu(() => text), helpMenu] }, h("div.fill.col.tight", h("div.st-two", list, text), bar.el));
    win.bar = bar;
    win.ondestroy = () => {
      bars.delete(bar);
      views.delete(win);
    };
    views.add(win);
    textMenu(text);
    win.focusEl = list.list;
    await fill();
  }

  // ---- choosing from a list
  function choose(title, prompt, items, yes) {
    return new Promise((ok) => {
      const list = Names({ onopen: () => finish(list.index) }), finish = (i) => {
        win.destroy();
        ok(i);
      };
      const win = app.window({ title, width: 600, height: 380, modal: true, resizable: false, onclose: () => (ok(-1), true) }, h("div.fill.col.pad", Label(prompt), list, h("div.row.buttons", h("div.spring"), Button("Cancel", () => finish(-1), { minWidth: 80 }), Button(yes, () => finish(list.index), { isDefault: true, minWidth: 80 }))));
      win.onkey = (e) => (e.key === "Escape" ? finish(-1) : e.key === "Enter" && finish(list.index));
      list.classList.add("st-choices");
      list.setItems(items);
      list.select(0);
      win.focusEl = list.list;
      list.list.focus();
    });
  }
  async function tutorials() {
    const names = (await tell("Smalltalk", "tutorialNames", [], true))?.list, shown = (await tell("Smalltalk", "tutorialListing", [], true))?.list;
    if (!names?.length) return;
    const i = names.length === 1 ? 0 : await choose("Tutorials", "Each package that is loaded brings its own.", shown || names, "Open");
    if (i >= 0) evaluate(null, `Smalltalk startTutorial: '${names[i].replaceAll("'", "''")}'`, "do");
  }
  async function packages() {
    const names = (await tell("Smalltalk", "availablePackages", [], true))?.list, shown = (await tell("Smalltalk", "packageListing", [], true))?.list;
    if (!names?.length) return;
    const i = await choose("Load Package", "A * marks the packages that are loaded already.", shown || names, "Load");
    if (i < 0) return;
    const win = activeWindow();
    say(win, `loading ${names[i]}…`);
    if (await tell("Smalltalk", "loadPackage:", [names[i]])) say(win, `loaded package ${names[i]}`);
  }
  async function fileIn() {
    const p = await openFile({ title: "File In", exts: [".st"], dir: HOME });
    if (p) fileInFrom(p);
  }
  async function fileInFrom(p) {
    clearTimeout(telling);
    done = done.then(async () => {
      sent.delete(p); // send it now, whatever its size
      const e = fs.stat(p);
      sent.set(p, stamp(e));
      worker?.postMessage({ disk: [{ path: p, size: e.size, time: e.time, data: await fs.bytes(p) }] });
    });
    await done;
    const r = await ask("fileIn", { path: p });
    if (r.error) await alert(`“${fs.base(p)}” was not filed in without trouble.\n\n${r.error}`, { icon: "stop" });
    else say(null, `filed in ${p}`);
  }
  async function saveImage() {
    const p = `${HOME}/st.image`;
    if (!(await confirm(`Save the whole system in ${p}?\n\nEverything is kept but the windows and what is running.  Smalltalk starts from it the next time, and changes.st begins again, since the image has what was in it.`, { yes: "Save" }))) return;
    const r = await tell("Smalltalk", "snapshotAs:", [p]);
    if (r?.text) await alert(`The image could not be saved: ${r.text}`, { icon: "stop" });
    else if (r) say(null, `saved image ${p}`);
  }
  async function openThere(p) {
    if (!p) return [...app.windows].at(-1)?.activate();
    if (fs.ext(p) !== ".st") return notebook(p);
    const b = await alert(`What shall be done with “${fs.base(p)}”?\n\nFiling it in runs it: its classes and methods become part of Smalltalk.`, { buttons: ["Cancel", "Show the Text", "File It In"], ok: 2, cancel: 0 });
    if (b === "File It In") fileInFrom(p);
    else if (b === "Show the Text") openText(p);
  }

  // ---- the desk to begin with: the browser above, a workspace and the Transcript below
  const a = area(), wide = a.w >= 760 && a.h >= 520;
  const m = getTheme().window_metrics("document"), bar = getTheme().menubar_height(), edge = m.left + m.right, over = m.top + m.bottom + bar;
  const W = Math.min(a.w - 24, 1180), top = Math.round((a.h - 16) * 0.58), x = Math.round((a.w - W) / 2), half = Math.floor(W / 2) - 3, low = a.h - 16 - top - 6;
  const place = (px, py, w, ht) => (wide ? { where: { x: px, y: py, width: w - edge, height: ht - over } } : {});
  try {
    const first = workspace({ ...place(x, 8 + top + 6, half, low) });
    first.bar.say("starting…");
    await begin();
    showTranscript(place(x + half + 6, 8 + top + 6, W - half - 6, low).where);
    await browser(place(x, 8, W, top));
    first.bar.say("");
    first.activate();
    if (file) openThere(file);
  } catch (e) {
    if (!app.ended) throw e;
  }
}
