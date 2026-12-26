// NeoGenera: A Lisp system in the manner of the Lisp Machines, on a kernel in JavaScript, with a plain Listener.
//
// The kernel is js/apps/neogenera/; the Lisp is NeoGenera's own heap image, made into one file by
// tools/build_neogenera.py.  It runs in a worker (neogenera/worker.js); this is its window.
import * as fs from "../fs.js";
import { Scroller, clamp, h } from "../ui.js";
import { popup } from "../menus.js";
import { alert, confirm, openFile } from "../dialogs.js";
import { copyText, helpWindow, pasteText } from "./common.js";
import { findWorld, forgetWorld, newerWorld, useWorld } from "./neogenera/world.js";

const KEYS = `Return          evaluate, once every parenthesis is closed
Ctrl+Return     send it as it is, closed or not
Shift+Return    a new line
Tab             finish the name, or list the names that begin so
Up, Down        what you typed before (at the first and the last line)
Ctrl+C          clear the line; or interrupt what is running
Ctrl+D          leave, if nothing is typed
Ctrl+L          clear the window
Ctrl+A, Ctrl+E  to the start, to the end of the line
Ctrl+K, Ctrl+U  delete to the end, to the start of the line

An error opens NeoGenera's own debugger.  Type a number to choose a way out,
:abort to go back to the Listener, :bt to see what was running, :help for the rest.

Files are on the desktop's disk, and names without a folder are in Documents:
(load "test.lisp").  Files in /tmp last until NeoGenera is closed.

The window system is not here yet, nor are other programs, sockets, and saving a
world.`;
const NONE = `There is no NeoGenera system here yet.

On the computer that has NeoGenera's Lisp, run

    python3 pwa/tools/build_neogenera.py

It makes pwa/neogenera/neogenera.world.  Put that on the server with the rest, or choose the file from this device.`;

/** how deep in parentheses the end of TEXT is, and the column the next line would begin at; depth is -1 inside a string */
export function scan(text) {
  const open = [];
  let line = 0;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (c === "\n") line = i + 1;
    else if (c === "\\") i++;
    else if (c === "#" && text[i + 1] === "\\") i += 2;
    else if (c === "#" && text[i + 1] === "|") {
      i = text.indexOf("|#", i + 2) + 1;
      if (!i) return { depth: -1, column: 0 };
    } else if (c === ";") {
      while (i + 1 < text.length && text[i + 1] !== "\n") i++;
    } else if (c === '"' || c === "|") {
      for (i++; i < text.length && text[i] !== c; i++) if (text[i] === "\\") i++;
      if (i >= text.length) return { depth: -1, column: 0 };
    } else if (c === "(") open.push(i - line);
    else if (c === ")") open.pop();
  }
  return { depth: open.length, column: open.length ? open.at(-1) + 2 : 0 };
}

export default async function neogenera(app, file) {
  app.aboutText = "A Lisp system in the manner of the Lisp Machines, on a kernel written in JavaScript.\n\nAll of its Lisp is NeoGenera's own.";
  let worker = null, state = "", world = null, past = app.get("history", []), at = past.length, draft = "", px = app.get("px", 13), last = "", asked = 0, note = "", toLoad = file || null;
  const prompt = h("span"), entry = h("textarea", { spellcheck: false, autocomplete: "off", ariaLabel: "Lisp", rows: 1 }), line = h("div.term-line.ng-line", prompt, entry), text = h("div"), page = h("div.term-page", text, line), el = Scroller(page);
  entry.setAttribute("autocapitalize", "off");
  entry.setAttribute("autocorrect", "off");
  el.classList.add("term");

  // ---- what is shown: whole lines in `text`, the last one, which is not finished, before the entry
  const bottom = () => {
    page.scrollTop = page.scrollHeight;
    el.sync();
  };
  function put(s, node = null) {
    if (app.ended) return;
    const near = page.scrollHeight - page.scrollTop - page.clientHeight < 60, all = last + s, cut = all.lastIndexOf("\n") + 1;
    if (cut) text.append(all.slice(0, cut));
    last = all.slice(cut);
    if (last.length > 4000) {
      text.append(last);
      last = "";
    }
    if (node) text.append(node);
    prompt.textContent = last;
    while (text.childNodes.length > 5000) text.firstChild.remove();
    if (near) requestAnimationFrame(bottom);
  }
  const fit = () => {
    entry.style.height = "0";
    entry.style.height = entry.scrollHeight + "px";
  };
  const setEntry = (s, pos = s.length) => {
    entry.value = s;
    entry.setSelectionRange(pos, pos);
    fit();
  };
  const show = () => (win.title = "NeoGenera" + (note ? `: ${note}` : state === "busy" ? ": running" : ""));

  // ---- the system
  let done = Promise.resolve(), ops = 0;
  const disk = () => { // (everything but the Trash)
    const out = [], go = (d) => fs.list(d).forEach((e) => {
      out.push({ path: e.path, dir: !!e.dir, size: e.size || 0, time: e.time || 0 });
      if (e.dir) go(e.path);
    });
    go("/");
    return out;
  };
  const OPS = { write: (p, b) => fs.write(p, b), trash: (p) => fs.exists(p) && fs.trash(p), rename: (a, b) => fs.rename(a, b), mkdir: (p) => fs.mkdir(p) };
  const names = new Map();
  function hear(w, m) {
    if (m.out) put(m.out);
    else if (m.state) {
      state = m.state;
      show();
      if (toLoad && state === "input") {
        send(`(load ${JSON.stringify(toLoad)})`);
        toLoad = null;
      }
    } else if (m.read) {
      done = done.then(() => fs.bytes(m.read)).catch(() => null).then((data) => w.postMessage({ file: m.read, data }));
    } else if (m.op) {
      done = done.then(() => OPS[m.op](...m.args)).catch((e) => put(`\n; The disk: ${e.message}\n`)).then(() => ops++);
      done.then(tellDisk);
    } else if (m.names) {
      names.get(m.id)?.(m.names);
      names.delete(m.id);
    } else if (m.clipboard) copyText(m.clipboard);
    else if (m.picture) {
      const { rgb, w: iw, h: ih } = m.picture, c = h("canvas", { width: iw, height: ih }), im = new ImageData(iw, ih);
      for (let i = 0, j = 0; i < iw * ih * 4; i += 4, j += 3) im.data.set([rgb[j], rgb[j + 1], rgb[j + 2], 255], i);
      c.getContext("2d").putImageData(im, 0, 0);
      c.style.cssText = "display:block;max-width:100%;margin:4px 0";
      put("", c);
    } else if (m.failed) {
      put(`\nNeoGenera has stopped: ${m.failed}\nLisp > Start Again begins afresh.\n`);
      stop();
    } else if (m.ended) win.close();
  }
  const tellDisk = () => worker?.postMessage({ disk: disk(), after: ops });
  function stop() {
    worker?.terminate(); // what was defined goes with it
    worker = null;
    state = "";
    show();
  }
  async function begin() {
    stop();
    note = "starting";
    show();
    world = await findWorld();
    if (app.ended) return;
    if (!world) {
      note = "";
      show();
      if ((await alert(NONE, { buttons: ["Cancel", "Choose File…"], owner: win })) === "Choose File…") return choose();
      return;
    }
    const w = (worker = new Worker(new URL("./neogenera/worker.js", import.meta.url), { type: "module" }));
    ops = 0;
    done = Promise.resolve();
    w.onmessage = ({ data }) => w === worker && (note &&= "", hear(w, data));
    w.onerror = (e) => w === worker && hear(w, { failed: e.message || "the kernel could not be started." });
    const image = await world.image.arrayBuffer();
    if (w !== worker) return;
    w.postMessage({ start: { image, disk: disk() } }, [image]);
    const newer = await newerWorld(world);
    if (newer && w === worker) put(`\n; There is a newer NeoGenera now${newer.commit ? ` (${newer.commit})` : ""}: Lisp > Start Again uses it.\n${last}`);
  }
  async function again() {
    if (worker && !(await confirm("Start NeoGenera again?  What you have defined in it is lost.", { yes: "Start Again", owner: win }))) return;
    text.replaceChildren();
    last = "";
    put("");
    await begin();
    entry.focus();
  }
  async function choose() {
    const [f] = await fs.pickFromDevice(); // (Android does not know .world files, so all are shown)
    if (!f) return;
    try {
      if (!(await useWorld(f))) await alert("This browser cannot keep the file (that needs https), so it cannot be used.", { owner: win });
      else await begin();
    } catch (e) {
      await alert(e.message, { icon: "stop", owner: win });
    }
  }
  async function servers() {
    await forgetWorld();
    await again();
  }

  // ---- typing
  function send(s) {
    if (!worker) return;
    put(s + "\n");
    if (s.trim() && past.at(-1) !== s) past = [...past, s].slice(-200);
    app.set({ history: past });
    at = past.length;
    setEntry("");
    worker.postMessage({ input: s + "\n" });
    bottom();
  }
  const newline = () => {
    const i = entry.selectionStart, { depth, column } = scan(entry.value.slice(0, i));
    entry.setRangeText("\n" + " ".repeat(depth > 0 ? column : 0), i, entry.selectionEnd, "end");
    fit();
    bottom();
  };
  const enter = () => (scan(entry.value).depth ? newline() : send(entry.value));
  const atPrompt = () => state === "input" && /^[^\s>]+> $/.test(last);
  function interrupt() {
    if (entry.value) {
      put(entry.value + "^C\n" + last);
      setEntry("");
      at = past.length;
    } else if (worker && !atPrompt()) {
      put("^C\n");
      worker.postMessage({ interrupt: true });
    }
  }
  const recall = (n) => {
    if (at === past.length) draft = entry.value;
    at = clamp(at + n, 0, past.length);
    setEntry(at === past.length ? draft : past[at]);
  };
  async function complete() {
    const i = entry.selectionStart, word = /[^\s()'`,"#;]*$/.exec(entry.value.slice(0, i))[0];
    if (!word) return newlineIndent();
    if (!worker) return;
    const id = ++asked, got = await new Promise((ok) => {
      names.set(id, ok);
      worker.postMessage({ complete: word, id });
    });
    if (!got.length || entry.selectionStart !== i || !entry.value.slice(0, i).endsWith(word)) return;
    let same = got[0];
    for (const n of got) while (!n.startsWith(same)) same = same.slice(0, -1);
    if (same.length > word.length || (got.length === 1 && same !== word)) entry.setRangeText(same, i - word.length, i, "end");
    else if (got.length > 1) put(entry.value + "\n" + got.slice(0, 200).join("  ") + (got.length > 200 ? `  and ${got.length - 200} more` : "") + "\n" + last);
    bottom();
  }
  const newlineIndent = () => { // Tab with no name before it: indent this line
    const i = entry.selectionStart, start = entry.value.lastIndexOf("\n", i - 1) + 1, { depth, column } = scan(entry.value.slice(0, start)), old = /^ */.exec(entry.value.slice(start))[0].length;
    if (start && depth > 0) entry.setRangeText(" ".repeat(column), start, start + old, i <= start + old ? "end" : "preserve");
  };
  const wipe = () => {
    text.replaceChildren();
    bottom();
  };
  const first = () => !entry.value.slice(0, entry.selectionStart).includes("\n"), final = () => !entry.value.slice(entry.selectionEnd).includes("\n");
  const lineEnds = () => {
    const i = entry.selectionStart, e = entry.value.indexOf("\n", i);
    return [entry.value.lastIndexOf("\n", i - 1) + 1, e < 0 ? entry.value.length : e];
  };
  const CTRL = {
    c: () => (entry.selectionStart !== entry.selectionEnd || getSelection().toString() ? false : interrupt()), l: wipe,
    d: () => (entry.value ? false : win.close()),
    a: () => entry.setSelectionRange(lineEnds()[0], lineEnds()[0]), e: () => entry.setSelectionRange(lineEnds()[1], lineEnds()[1]),
    k: () => entry.setRangeText("", entry.selectionStart, lineEnds()[1], "end"), u: () => entry.setRangeText("", lineEnds()[0], entry.selectionStart, "end"),
    enter: () => send(entry.value),
  };
  const PLAIN = { Enter: enter, Tab: complete, ArrowUp: () => (first() ? recall(-1) : false), ArrowDown: () => (final() ? recall(1) : false) };
  entry.onkeydown = (e) => {
    if (e.isComposing || e.metaKey || e.altKey) return;
    const fn = e.ctrlKey ? CTRL[e.key.toLowerCase()] : e.shiftKey ? (e.key === "Enter" ? newline : null) : PLAIN[e.key];
    if (!fn || fn() === false) return;
    e.preventDefault();
    e.stopPropagation();
    fit();
  };
  // a keyboard on the screen may not say which key it was, only that it wants a new line
  entry.addEventListener("beforeinput", (e) => {
    if (e.inputType !== "insertLineBreak" && e.inputType !== "insertParagraph") return;
    e.preventDefault();
    enter();
  });
  entry.oninput = fit;

  // ---- the window
  const it = (label, command, accel) => ({ label, command, accel }), chosen = () => getSelection().toString();
  const copyIt = () => copyText(chosen() || entry.value.slice(entry.selectionStart, entry.selectionEnd)), pasteIt = async () => {
    const t = await pasteText();
    if (t) entry.setRangeText(t.replace(/\r\n?/g, "\n").replace(/\n$/, ""), entry.selectionStart, entry.selectionEnd, "end");
    fit();
    entry.focus();
  };
  const loadIt = async () => {
    const p = await openFile({ title: "Load", exts: [".lisp", ".nfasl"], owner: win });
    if (p) send(`(load ${JSON.stringify(p)})`);
  };
  const size = (n) => {
    px = clamp(n, 8, 32);
    app.set({ px });
    dress();
  };
  const dress = () => {
    Object.assign(page.style, { color: "var(--field-fg)", background: "var(--field)", fontSize: px + "px" });
    fit();
    el.sync();
  };
  const which = () => alert(world ? `NeoGenera ${world.info.commit || ""}\nMade ${new Date(world.info.made * 1000).toLocaleString()}\n${world.from === "device" ? "From a file on this device." : "From the server."}` : "No system has been found yet.", { owner: win });
  page.addEventListener("click", () => chosen() || entry.focus());
  el.addEventListener("contextmenu", (e) => {
    e.preventDefault();
    e.stopPropagation();
    popup([it("Copy", copyIt), it("Paste", pasteIt), it("Select All", () => getSelection().selectAllChildren(text)), "-", it("Clear", wipe)], e);
  });
  const win = app.window({ title: "NeoGenera", width: 680, height: 460, menus: [
    ["Lisp", [it("Load File…", loadIt), it("Interrupt (^C)", interrupt), "-", it("Start Again", again), it("System from a File…", choose), it("System from the Server", servers), it("Which System Is This?", which), "-", it("Close", () => win.close(), "Cmd+W")]],
    ["Edit", [it("Copy", copyIt, "Cmd+C"), it("Paste", pasteIt, "Cmd+V"), it("Select All", () => getSelection().selectAllChildren(text)), "-", it("Clear", wipe, "Cmd+K")]],
    ["View", [it("Bigger Text", () => size(px + 1), "Cmd+="), it("Smaller Text", () => size(px - 1), "Cmd+-"), it("Default Text Size", () => size(13), "Cmd+0")]],
    ["Help", [it("Keys", () => helpWindow(app, "The Listener's Keys", KEYS, win))]],
  ] }, h("div.fill.col.tight", el));
  win.onresize = () => {
    fit();
    bottom();
  };
  win.focusEl = entry;
  app.onEnd(() => worker?.terminate());
  app.onEnd(fs.onFiles(() => done.then(tellDisk)));
  app.onTheme(dress);
  dress();
  entry.focus();
  await begin();
}
