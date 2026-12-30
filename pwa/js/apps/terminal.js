// Terminal: a command line for the desktop's own disk, for JavaScript, and for Oberon (./oberon/obc.js).
import * as fs from "../fs.js";
import { apps, launch, openPath, running } from "../app.js";
import { isMono } from "../appearance.js";
import { getTheme, setTheme, themes } from "../theme.js";
import { Scroller, Var, clamp, h } from "../ui.js";
import { popup } from "../menus.js";
import { copyText, pasteText } from "./common.js";
import { saveFirst } from "../dialogs.js";
import { editor } from "./terminal-editor.js";
import { makeScreen } from "./neogenera/screen.js";
import { USAGE as OBC, samples, toJs } from "./oberon/obc.js";

const LOOKS = { theme: "Colors: the theme's", green: "Green screen", amber: "Amber screen", dark: "White on black", light: "Black on white", blue: "Blue" };
const INK = { green: ["#33ff66", "#001a06"], amber: ["#ffb000", "#1a0f00"], dark: ["#e6e6e6", "#000000"], light: ["#000000", "#ffffff"], blue: ["#a5a5ff", "#4242e7"] };
const ANSI = ["#000000", "#cc2020", "#1e9e2e", "#b08000", "#3060e0", "#a030a0", "#0f9090", "#c8c8c8", "#707070", "#ff5050", "#40d050", "#e8c020", "#6090ff", "#e060e0", "#40d0d0", "#ffffff"];
const beyond = (n) => (n < 232 ? `rgb(${[Math.floor((n - 16) / 36), Math.floor((n - 16) / 6) % 6, (n - 16) % 6].map((v) => (v ? 55 + 40 * v : 0))})` : `rgb(${[0, 0, 0].fill(8 + 10 * (n - 232))})`); // colors 16 to 255
const HELP = `ls [-l] [dir]     cd dir       pwd           tree        ll is ls -l
cat file...       head, tail [-n N]          wc
cp from to        mv from to   rm [-r] file  mkdir dir    touch file
grep [-inv] text [file...]     sort [-nr]    uniq [-c]    rev      nl
echo words        seq a [b]    date          cal          df       find [dir] [text]
gunzip [-c] file.gz            read [name]   a line that is typed
open file|program theme [name] apps          kill program
gbemu cart.gb     plays a cartridge of the Game Boy, or the Color; other programs start by name too
run file.js       JavaScript in a file (await, print, input, read, write, list)
js                JavaScript typed line by line          js 6*7   one line of it
foo words         runs foo.js, when it is in the folder /bin (or another that $PATH lists)
obc file.mod      makes file.js from a program in Oberon    run file.mod  makes and runs it
obc -x            puts sample programs in Oberon in Documents             obc  says more
emacs [+line] [file]           the editor, also called edit (C-h in it shows the keys)
history           clear        exit          fortune      cowsay words

Join commands with |  ;  &&  and send what they say to a file with > or >>.
< file gives a program a file to read, and 2> sends only its complaints to one.
Tab finishes a name, the up arrow brings back what you typed, ^C stops
(three times ^C, for a program that has the whole screen).
rm puts things in the Trash.`;
const FORTUNES = ["There is no place like 127.0.0.1.", "A watched progress bar never fills.", "It worked yesterday.", "Save early, save often.", "To err is human. To really foul things up takes a computer.", "The best way to predict the past is to keep a backup of it.", "Have you tried turning it off and on again?", "640K was never enough.", "There are 10 kinds of people: those who read binary, and those who do not."];

// Words, with quotes, \\ and $NAME understood; operators come out as {op}.
export function split(line, vars = {}) {
  const out = [];
  let word = null, wild = false;
  const end = () => {
    if (word !== null) out.push({ word, wild });
    word = null;
    wild = false;
  }, name = (i) => /^\w+|^\?/.exec(line.slice(i))?.[0];
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (c === "'") {
      const j = line.indexOf("'", i + 1);
      if (j < 0) throw new Error("a quotation mark is missing");
      word = (word ?? "") + line.slice(i + 1, j);
      i = j;
    } else if (c === '"') {
      word ??= "";
      for (i++; line[i] !== '"'; i++) {
        if (i >= line.length) throw new Error("a quotation mark is missing");
        if (line[i] === "\\" && '"\\$'.includes(line[i + 1])) word += line[++i];
        else if (line[i] === "$" && name(i + 1)) {
          const n = name(i + 1);
          word += vars[n] ?? "";
          i += n.length;
        } else word += line[i];
      }
    } else if (c === "\\" && i + 1 < line.length) word = (word ?? "") + line[++i];
    else if (c === "$" && name(i + 1)) {
      const n = name(i + 1);
      word = (word ?? "") + (vars[n] ?? "");
      i += n.length;
    } else if (/\s/.test(c)) end();
    else if (c === "#" && word === null) break;
    else if (c === "2" && word === null && line[i + 1] === ">") {
      const op = line.startsWith("2>&1", i) ? "2>&1" : "2>";
      out.push({ op });
      i += op.length - 1;
    } else if ("|;&><".includes(c)) {
      end();
      const two = line.slice(i, i + 2), op = [">>", "&&", "||"].includes(two) ? two : c;
      out.push({ op });
      i += op.length - 1;
    } else {
      word = (word ?? "") + c;
      wild ||= c === "*" || c === "?";
    }
  }
  end();
  return out;
}

export default async function terminal(app, file) {
  app.aboutText = "A command line for the desktop's own disk, and for programs in JavaScript and Oberon.\n\nIt cannot reach the computer the desktop is running on: a web page is not allowed to. Type help to begin.";
  let cwd = file && !fs.stat(file)?.dir ? fs.dirname(file) : file || "/Documents", past = app.get("history", []), at = past.length, draft = "", px = app.get("px", 13), busy = null, js = false, worker = null, asking = null, onScreen = false, ed = null, stopped = false, status = 0, last = null;
  let shown = 0, runs = [], runsMade = 0; // characters on the page; scripts that are running, the last one started by the one before it
  const vars = { HOME: "/Documents", PATH: "/bin", USER: "you", SHELL: "retrosh", TERM: "xterm-256color" }, look = new Var(app.get("look", "theme"));
  const prompt = h("span"), entry = h("input", { spellcheck: false, autocomplete: "off", ariaLabel: "Command line" }), line = h("div.term-line", prompt, entry), text = h("div"), page = h("div.term-page", text, line), el = Scroller(page);
  entry.setAttribute("autocapitalize", "off");
  entry.setAttribute("autocorrect", "off");
  el.classList.add("term");


  // ---- what is shown
  let pen = {};
  let late = "", soon = 0;
  const catchUp = () => {
    const s = late;
    cancelAnimationFrame(soon);
    late = "";
    soon = 0;
    put(s);
  };
  /** what a script says: shown once a frame, and only the end of it when there is more than anybody could read */
  function putSoon(s) {
    late += s;
    if (late.length > 2e5) late = late.slice(late.indexOf("\n", late.length - 1e5) + 1 || -1e5);
    soon ||= requestAnimationFrame(catchUp);
  }
  function put(s, into = text) {
    if (late) catchUp();
    if (app.ended || !s) return;
    if (s.includes("\x1b[2J") && text.lastChild?.className === "term-screen") { // (cleared by the program that left it)
      shown -= text.lastChild.textContent.length;
      text.lastChild.remove();
    }
    const near = page.scrollHeight - page.scrollTop - page.clientHeight < 60;
    for (const part of s.replace(/\x1b\[[?\d;]*[@-ln-~]/g, "").split(/(\x1b\[[\d;]*m)/)) {
      const m = /^\x1b\[([\d;]*)m$/.exec(part);
      if (m) {
        const codes = (m[1] || "0").split(";").map(Number);
        for (let i = 0; i < codes.length; i++) {
          const n = codes[i];
          if (!n) pen = {};
          else if (n === 1) pen.fontWeight = "bold";
          else if (n === 3) pen.fontStyle = "italic";
          else if (n === 4) pen.textDecoration = "underline";
          else if (n === 7) pen.filter = "invert(1)";
          else if ((n >= 30 && n < 38) || (n >= 90 && n < 98)) pen.color = ANSI[n < 90 ? n - 30 : n - 82];
          else if (n >= 40 && n < 48) pen.background = ANSI[n - 40];
          else if (n === 38 || n === 48) {
            const rgb = codes[i + 1] === 2, c = rgb ? `rgb(${codes.slice(i + 2, i + 5)})` : ANSI[codes[i + 2]] ?? beyond(codes[i + 2]);
            pen[n === 38 ? "color" : "background"] = c;
            i += rgb ? 4 : 2;
          }
        }
      } else if (part && (shown += part.length)) into.append(Object.keys(pen).length ? h("span", { style: Object.entries(pen).map(([k, v]) => `${k.replace(/[A-Z]/g, (c) => "-" + c.toLowerCase())}:${v}`).join(";") }, part) : part);
    }
    while (text.childNodes.length > 6000 || (shown > 4e5 && text.childNodes.length > 1)) {
      shown -= text.firstChild.textContent.length;
      text.firstChild.remove();
    }
    if (near || !busy) requestAnimationFrame(bottom);
  }
  /** what a program with the whole screen leaves there; its lines are not broken, however narrow the window gets */
  function putScreen(lines) {
    put("");
    const [ink, paper] = INK[look.value] || INK.dark, el = h("div.term-screen", { style: `white-space:pre;overflow:hidden;color:${ink};background:${paper}` });
    text.append(el);
    pen = {};
    put(joined(lines), el);
    pen = {};
  }
  function wipeAll() {
    late = "";
    text.replaceChildren();
    shown = 0;
  }
  /** what is on the last line, taken off the page: it goes before what is typed there */
  function lastLine() {
    put("");
    let s = "";
    for (let n; (n = text.lastChild); ) {
      const t = n.textContent, cut = t.lastIndexOf("\n") + 1;
      s = t.slice(cut) + s;
      shown -= t.length - cut;
      if (cut) {
        n.textContent = t.slice(0, cut);
        break;
      }
      n.remove();
    }
    return s;
  }
  const bottom = () => {
    page.scrollTop = page.scrollHeight;
    el.sync();
  };
  const nice = (p) => (p === vars.HOME ? "~" : p.startsWith(vars.HOME + "/") ? "~" + p.slice(vars.HOME.length) : p);
  function ready() {
    prompt.textContent = asking ? asking.prompt : busy ? "" : js ? "> " : `${nice(cwd)} % `;
    entry.style.opacity = busy && !asking ? 0 : 1;
    bottom();
  }

  // ---- the disk, as commands see it
  const where = (p = "") => {
    const parts = [];
    for (const s of (p.startsWith("/") ? p : p === "~" || p.startsWith("~/") ? vars.HOME + p.slice(1) : cwd + "/" + p).split("/")) if (s === "..") parts.pop();
    else if (s && s !== ".") parts.push(s);
    return "/" + parts.join("/");
  };
  const must = (p) => {
    const q = where(p);
    if (!fs.exists(q)) throw new Error(`${p}: there is no such file`);
    return q;
  }, plain = (p) => {
    const q = must(p);
    if (fs.stat(q).dir) throw new Error(`${p}: is a folder`);
    return q;
  };
  function wildcards(w) {
    const full = where(w), dir = fs.dirname(full), rx = new RegExp("^" + fs.base(full).replace(/[.+^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*").replace(/\?/g, ".") + "$");
    const got = fs.exists(dir) ? fs.list(dir).map((e) => fs.base(e.path)).filter((n) => rx.test(n)) : [], head = w.slice(0, w.lastIndexOf("/") + 1);
    return got.length ? got.map((n) => head + n) : [w];
  }
  const flags = (args, takes = "") => {
    const f = {}, rest = [];
    for (let i = 0; i < args.length; i++) {
      const a = args[i];
      if (!/^-[a-zA-Z]/.test(a) && !(takes && /^-\d+$/.test(a))) rest.push(a);
      else if (/^-\d+$/.test(a)) f.n = a.slice(1);
      else for (let j = 1; j < a.length; j++) {
        if (takes.includes(a[j])) {
          f[a[j]] = a.slice(j + 1) || args[++i];
          break;
        }
        f[a[j]] = true;
      }
    }
    return [f, rest];
  };
  const lines = (s) => s.replace(/\n$/, "").split("\n"), joined = (l) => (l.length ? l.join("\n") + "\n" : "");
  const input = async (files, stdin) => (files.length ? (await Promise.all(files.map((f) => fs.text(plain(f))))).map((t) => (t && !t.endsWith("\n") ? t + "\n" : t)).join("") : stdin ?? "");
  const day = (t) => new Date(t).toLocaleString("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
  const program = (w) => apps.find((a) => a.id === w.toLowerCase() || a.name.toLowerCase() === w.toLowerCase());
  function* walk(dir) {
    for (const e of fs.list(dir)) {
      yield e;
      if (e.dir) yield* walk(e.path);
    }
  }
  async function copy(from, to) {
    if (fs.stat(from).dir) {
      if (to === from || to.startsWith(from + "/")) throw new Error("a folder cannot go inside itself");
      if (!fs.exists(to)) await fs.mkdir(to);
      for (const e of fs.list(from)) await copy(e.path, fs.join(to, fs.base(e.path)));
    } else await fs.write(to, await fs.bytes(from));
  }
  /** the folders whose scripts are commands everywhere */
  const pathDirs = () => [...new Set((vars.PATH ?? "").split(":").filter(Boolean).map(where))].filter((d) => fs.stat(d)?.dir);
  const isScript = (p) => fs.ext(p) === ".js" && !!fs.stat(p) && !fs.stat(p).dir;
  const onPath = (name) => (name.includes("/") ? undefined : pathDirs().flatMap((d) => [fs.join(d, name + ".js"), fs.join(d, name)]).find(isScript));
  const target = (from, to) => (fs.stat(to)?.dir ? fs.join(to, fs.base(from)) : to);
  const COMMANDS = {
    help: () => HELP + "\n",
    pwd: () => cwd + "\n",
    cd([d = "~"]) {
      const q = d === "-" ? last || cwd : must(d);
      if (!fs.stat(q).dir) throw new Error(`${d}: is not a folder`);
      [last, cwd] = [cwd, q];
      vars.PWD = cwd;
    },
    ls(args, _, pipe) {
      const [f, rest] = flags(args), out = [];
      for (const p of rest.length ? rest : ["."]) {
        const q = must(p), es = fs.stat(q).dir ? fs.list(q) : [fs.stat(q)], mark = (e) => (e.dir ? (pipe ? fs.base(e.path) + "/" : `\x1b[34;1m${fs.base(e.path)}/\x1b[0m`) : fs.base(e.path));
        if (rest.length > 1) out.push(`${p}:`);
        if (f.l) out.push(...es.map((e) => `${(e.dir ? "-" : fs.sizeText(e.size || 0)).padStart(11)}  ${day(e.time).padStart(13)}  ${mark(e)}`));
        else if (pipe || f[1]) out.push(...es.map(mark));
        else {
          const w = Math.max(8, ...es.map((e) => fs.base(e.path).length + 1)) + 2, n = Math.max(1, Math.floor(columns() / w));
          for (let i = 0; i < es.length; i += n) out.push(es.slice(i, i + n).map((e) => mark(e) + " ".repeat(w - fs.base(e.path).length - (e.dir ? 1 : 0))).join(""));
        }
      }
      return joined(out);
    },
    tree([d = "."]) {
      const out = [d], go = (dir, pad) => fs.list(dir).forEach((e, i, all) => {
        const end = i === all.length - 1;
        out.push(`${pad}${end ? "└── " : "├── "}${fs.base(e.path)}${e.dir ? "/" : ""}`);
        if (e.dir) go(e.path, pad + (end ? "    " : "│   "));
      });
      go(must(d), "");
      return joined(out);
    },
    find: ([d = ".", ...words]) => joined([...walk(must(d))].map((e) => e.path).filter((p) => !words.length || fs.base(p).toLowerCase().includes(words.join(" ").toLowerCase()))),
    cat: (args, stdin) => input(args, stdin),
    async head(args, stdin) {
      const [f, rest] = flags(args, "n");
      return joined(lines(await input(rest, stdin)).slice(0, +f.n || 10));
    },
    async tail(args, stdin) {
      const [f, rest] = flags(args, "n");
      return joined(lines(await input(rest, stdin)).slice(-(+f.n || 10)));
    },
    async wc(args, stdin) {
      const t = await input(args, stdin);
      return [t.split("\n").length - 1, t.split(/\s+/).filter(Boolean).length, new TextEncoder().encode(t).length].map((n) => String(n).padStart(7)).join(" ") + "\n";
    },
    async sort(args, stdin) {
      const [f, rest] = flags(args), l = lines(await input(rest, stdin)).sort((a, b) => (f.n ? parseFloat(a) - parseFloat(b) || 0 : a < b ? -1 : a > b ? 1 : 0));
      return joined(f.r ? l.reverse() : l);
    },
    async uniq(args, stdin) {
      const [f, rest] = flags(args), out = [];
      for (const s of lines(await input(rest, stdin))) out.at(-1)?.[0] === s ? out.at(-1)[1]++ : out.push([s, 1]);
      return joined(out.map(([s, n]) => (f.c ? String(n).padStart(5) + " " : "") + s));
    },
    rev: async (args, stdin) => joined(lines(await input(args, stdin)).map((s) => [...s].reverse().join(""))),
    nl: async (args, stdin) => joined(lines(await input(args, stdin)).map((s, i) => `${String(i + 1).padStart(6)}  ${s}`)),
    async grep(args, stdin, pipe) {
      const [f, [pat, ...files]] = flags(args), out = [];
      if (pat === undefined) throw new Error("grep [-inv] text [file...]");
      const rx = new RegExp(pat, f.i ? "i" : "");
      for (const p of files.length ? files : [null]) lines(p ? await fs.text(plain(p)) : stdin ?? "").forEach((s, i) => {
        const m = rx.exec(s);
        if (!!m === !!f.v) return;
        const shown = m?.[0] && !pipe ? `${s.slice(0, m.index)}\x1b[31;1m${m[0]}\x1b[0m${s.slice(m.index + m[0].length)}` : s;
        out.push((files.length > 1 ? p + ":" : "") + (f.n ? i + 1 + ":" : "") + shown);
      });
      if (!out.length) status = 1;
      return joined(out);
    },
    echo: (args) => (args[0] === "-n" ? args.slice(1).join(" ") : args.join(" ") + "\n"),
    printf: ([f = "", ...a]) => f.replace(/\\n/g, "\n").replace(/\\t/g, "\t").replace(/\\e/g, "\x1b").replace(/%[sd]/g, () => a.shift() ?? ""),
    seq(a) {
      const [from, to] = a.length > 1 ? [+a[0], +a[1]] : [1, +a[0]], out = [];
      for (let i = from; i <= to && out.length < 1e5; i++) out.push(i);
      return joined(out);
    },
    async mkdir(args) {
      const [, rest] = flags(args);
      for (const d of rest) {
        if (fs.exists(where(d))) throw new Error(`${d}: is there already`);
        const parts = where(d).split("/").slice(1);
        for (let i = 1; i <= parts.length; i++) {
          const p = "/" + parts.slice(0, i).join("/");
          if (!fs.exists(p)) await fs.mkdir(p);
        }
      }
    },
    async touch(args) {
      for (const f of args) if (!fs.exists(where(f))) await save(where(f), "");
    },
    async rm(args) {
      const [f, rest] = flags(args);
      if (!rest.length) throw new Error("rm [-r] file...");
      for (const p of rest) {
        const q = must(p);
        if (q.split("/").length < 3 && fs.stat(q).dir) throw new Error(`${p}: belongs to the desktop`);
        if (fs.stat(q).dir && !f.r) throw new Error(`${p}: is a folder (use rm -r)`);
        if (cwd === q || cwd.startsWith(q + "/")) throw new Error(`${p}: you are in it`);
        await fs.trash(q);
      }
    },
    async cp(args) {
      const [, rest] = flags(args), to = where(rest.pop());
      if (!rest.length) throw new Error("cp from to");
      for (const p of rest) {
        const q = must(p), t = target(q, to);
        if (t !== q) await copy(q, t);
      }
    },
    async mv(args) {
      const to = where(args.pop());
      if (!args.length) throw new Error("mv from to");
      for (const p of args) {
        const q = must(p), t = target(q, to);
        if (q.split("/").length < 3 && fs.stat(q).dir) throw new Error(`${p}: belongs to the desktop`);
        if (t.startsWith(q + "/")) throw new Error("a folder cannot go inside itself");
        if (t === q) continue;
        if (fs.exists(t)) await fs.trash(t);
        await fs.rename(q, t);
      }
    },
    async df() {
      const s = await navigator.storage?.estimate?.();
      return s ? `Used ${fs.sizeText(s.usage)} of ${fs.sizeText(s.quota)}\n` : "The browser does not say.\n";
    },
    date: () => new Date().toString().replace(/ \(.*/, "") + "\n",
    cal() {
      const t = new Date(), first = new Date(t.getFullYear(), t.getMonth(), 1), n = new Date(t.getFullYear(), t.getMonth() + 1, 0).getDate(), title = t.toLocaleString("en", { month: "long", year: "numeric" });
      const cells = [...Array(first.getDay()).fill("  "), ...Array.from({ length: n }, (_, i) => (i + 1 === t.getDate() ? `\x1b[7m${String(i + 1).padStart(2)}\x1b[0m` : String(i + 1).padStart(2)))], out = [title.padStart(10 + title.length / 2), "Su Mo Tu We Th Fr Sa"];
      for (let i = 0; i < cells.length; i += 7) out.push(cells.slice(i, i + 7).join(" "));
      return joined(out);
    },
    whoami: () => "you\n", uname: () => "RetroUI (JavaScript)\n", fortune: () => FORTUNES[Math.floor(Math.random() * FORTUNES.length)] + "\n",
    async cowsay(args, stdin) {
      const s = lines(args.length ? args.join(" ") : stdin || "Moo."), w = Math.max(...s.map((x) => x.length));
      return ` ${"_".repeat(w + 2)}\n${s.map((x) => `< ${x.padEnd(w)} >`).join("\n")}\n ${"-".repeat(w + 2)}\n        \\   ^__^\n         \\  (oo)\\_______\n            (__)\\       )\\/\\\n                ||----w |\n                ||     ||\n`;
    },
    history: () => joined(past.map((s, i) => `${String(i + 1).padStart(5)}  ${s}`)),
    clear: wipeAll,
    exit: () => win.close(),
    apps: () => joined(apps.map((a) => `${a.id.padEnd(12)}${a.name}`)),
    async open([w, f]) {
      if (!w) throw new Error("open file or program");
      const a = !fs.exists(where(w)) && program(w);
      if (a) await launch(a.id, f ? must(f) : null);
      else await openPath(must(w));
    },
    theme([name]) {
      if (!name) return joined(themes.map((t) => `${t.name === getTheme().name ? "*" : " "} ${t.name.padEnd(12)}${t.title}`));
      if (!themes.some((t) => t.name === name)) throw new Error(`${name}: there is no such theme`);
      setTheme(name);
    },
    ps: () => joined([...running].map((a) => `${a.info.id.padEnd(12)}${[...a.windows].map((w) => w.title).join(", ")}`)),
    async kill([w]) {
      const a = [...running].find((r) => r.info.id === w);
      if (!a) throw new Error(`${w || "kill"}: is not running`);
      for (const x of [...a.windows]) await x.close();
      if (!a.windows.size) a.end();
    },
    sleep: ([n]) => new Promise((r) => setTimeout(r, Math.min(3600, +n || 1) * 1000)),
    async run([f, ...args], stdin, pipe, err) {
      if (!f) throw new Error("run file.js or file.mod");
      const q = plain(f);
      return script(fs.ext(q) === ".mod" ? await toJs(q, moduleDirs(q), {}) : await fs.text(q), { args, stdin, pipe, err });
    },
    async obc(args) {
      const o = { dirs: [] }, files = [];
      for (let i = 0; i < args.length; i++) {
        if (args[i] === "-o") o.out = args[++i];
        else if (args[i] === "-I" || args[i] === "--mod-path") o.dirs.push(...(args[++i] ?? "").split(":").map(must));
        else if (args[i] === "-c") o.check = true;
        else if (args[i] === "-x") o.samples = true;
        else if (args[i].startsWith("-")) throw new Error(`obc: there is no ${args[i]}\n${OBC}`);
        else files.push(args[i]);
      }
      if (o.samples) {
        const to = where(files[0] ?? "/Documents/Oberon"), n = await samples(to);
        return `${n ? `${n} files are in ${nice(to)} now` : `They are in ${nice(to)} already`}.  Try:  cd ${nice(to)}/examples; run snake.mod\n`;
      }
      if (!files.length) return OBC;
      if (o.out && files.length > 1) throw new Error("obc: -o is for one program");
      const made = [];
      for (const f of files) {
        const q = plain(f), to = o.out ? where(o.out) : q.replace(/\.mod$/i, "") + ".js";
        const code = await toJs(q, moduleDirs(q, o.dirs), { check: o.check });
        if (to === q) throw new Error(`obc: ${f} would write over itself`);
        await save(to, code);
        made.push(`${nice(to)} is ready\n`);
      }
      return made.join("");
    },
    async gunzip(args) {
      const [f, rest] = flags(args);
      let out = "";
      for (const p of rest) {
        const q = plain(p), data = await new Response(new Blob([await fs.bytes(q)]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer().catch(() => {
          throw new Error(`${p}: is not a gzip file`);
        });
        if (f.c) out += new TextDecoder().decode(data);
        else if (!/\.gz$/i.test(q)) throw new Error(`${p}: its name does not end in .gz`);
        else {
          await save(q.slice(0, -3), new Uint8Array(data));
          await fs.trash(q);
        }
      }
      return out;
    },
    async read([name = "REPLY"], stdin) {
      vars[name] = stdin === null ? ((await question()) ?? "") : lines(stdin)[0];
    },
    true() {},
    false: () => void (status = 1),
    async js(args, stdin, pipe, err) {
      if (args.length) return script(args.join(" "), { echo: true, stdin, pipe, err });
      js = true;
      put("JavaScript. print(…), await read(file), write(file, text), list(), input(question), sh(command).  exit or ^D to leave.\n");
    },
  };
  COMMANDS.emacs = async (args, stdin, pipe) => {
    if (pipe) throw new Error("emacs needs the screen to itself");
    const at = args.find((a) => /^\+\d+$/.test(a)), f = args.find((a) => a !== at);
    const locate = (p) => ({ path: where(p), name: fs.base(where(p)) }), time = (p) => fs.stat(p)?.time ?? 0;
    const read = async (p) => {
      const l = locate(p), st = fs.stat(l.path);
      if (st?.dir) throw new Error(`${p}: is a folder`);
      if (!st && !fs.stat(fs.dirname(l.path))?.dir) throw new Error(`${p}: there is no such folder`);
      const t = st ? await fs.text(l.path) : null;
      if (t?.includes("\0")) throw new Error(`${p}: is not text`);
      return { ...l, text: t, time: time(l.path) };
    };
    ed = editor({
      read, locate, time, copy: copyText, title: (n) => (win.title = `emacs: ${n}`),
      write: async (p, t) => {
        await save(p, t);
        return time(p);
      },
      complete(typed) {
        const cut = typed.lastIndexOf("/") + 1, dir = where(typed.slice(0, cut) || ".");
        return fs.stat(dir)?.dir ? fs.list(dir).filter((e) => fs.base(e.path).startsWith(typed.slice(cut))).map((e) => typed.slice(0, cut) + fs.base(e.path) + (e.dir ? "/" : "")) : [];
      },
    }, f ? await read(f) : { path: null, name: "untitled", text: stdin ?? "", time: 0 }, at ? +at.slice(1) : 0);
    el.hidden = true;
    el.after(ed.el);
    win.focusEl = ed.input;
    dress();
    ed.el.addEventListener("contextmenu", context);
    ed.input.focus();
    await ed.done;
    ed.el.remove();
    ed = null;
    el.hidden = false;
    win.focusEl = entry;
    win.title = "Terminal";
    entry.focus();
  };
  COMMANDS.edit = COMMANDS.emacs;
  COMMANDS.dir = COMMANDS.ls;
  COMMANDS.ll = (args, ...rest) => COMMANDS.ls(["-l", ...args], ...rest);
  COMMANDS.node = COMMANDS.js;
  COMMANDS.zcat = (args, ...rest) => COMMANDS.gunzip(["-c", ...args], ...rest);
  COMMANDS.man = COMMANDS.help;
  const moduleDirs = (file, more = []) => [...new Set([fs.dirname(file), ...more, cwd, fs.join(cwd, "Modules"), fs.join(fs.dirname(fs.dirname(file)), "Modules")])];
  const save = async (p, t) => {
    if (p === "/dev/null") return;
    if (fs.stat(p)?.dir) throw new Error(`${p}: is a folder`);
    if (!fs.stat(fs.dirname(p))?.dir) throw new Error(`${fs.dirname(p)}: there is no such folder`);
    await fs.write(p, t);
  };
  const columns = () => Math.floor((page.clientWidth - 12) / (px * 0.602));

  // ---- JavaScript, in a worker.  An Oberon program is JavaScript too, that calls for its library (./oberon/runtime.js).
  const DISK = { // what that asks of the disk; it is told null or false when something cannot be done
    isFolder: (p) => p === "/" || !!fs.stat(p)?.dir,
    read: (p, run) => (p === "/dev/stdin" ? new TextEncoder().encode(run.stdin ?? "") : fs.exists(p) && !fs.stat(p).dir ? fs.bytes(p) : null),
    async write(p, bytes) {
      if (p.startsWith("/tmp/") && !fs.exists("/tmp")) await fs.mkdir("/tmp");
      await save(p, bytes);
      return true;
    },
    remove: async (p) => fs.exists(p) && !fs.stat(p).dir && (await fs.trash(p), true),
    async rename(a, b) {
      if (!fs.exists(a) || fs.stat(b)?.dir) return false;
      if (a !== b && fs.exists(b)) await fs.trash(b);
      await fs.rename(a, b);
      return true;
    },
    list: (p) => (DISK.isFolder(p) ? [...(p === "/" ? [] : [{ name: "..", dir: true }]), ...fs.list(p, true).map((e) => ({ name: fs.base(e.path), dir: !!e.dir, size: e.size || 0, time: e.time || 0 }))] : null),
    async room() {
      const e = await navigator.storage?.estimate?.();
      return e ? e.quota - e.usage : 0;
    },
  };
  const CALLS = {
    read: (_, p) => fs.text(plain(p)), write: (_, p, t) => save(where(p), t), list: (_, d) => fs.list(must(d || ".")).map((e) => fs.base(e.path)), sh: (_, s) => shell(s, true),
    input: async (run, q) => (run.stdin === null ? (await question(q)) ?? "" : (nextLine(run) ?? "").replace(/\n$/, "")),
    async line(run) {
      if (run.stdin !== null) return nextLine(run);
      const s = await question();
      return s === null ? null : s + "\n";
    },
    async disk(run, what, ...args) {
      try {
        return await DISK[what](...args, run);
      } catch {
        return null;
      }
    },
    async exec(run, line, dir) { // (in the program's folder, not the shell's)
      const was = cwd;
      cwd = dir;
      try {
        if (run.pipe) run.out += await shell(line, true);
        else await shell(line);
      } catch (e) {
        complain(run, e.message + "\n");
        return 1;
      } finally {
        cwd = was;
      }
      return status;
    },
    copy: (_, t) => copyText(t), paste: () => pasteText(),
  };
  function nextLine(run) {
    const at = run.stdin.indexOf("\n"), s = at < 0 ? run.stdin : run.stdin.slice(0, at + 1);
    run.stdin = run.stdin.slice(s.length);
    return s || null;
  }
  const say = (run, s) => {
    if (!run?.pipe) return putSoon(s);
    run.out += s;
    if (run.out.length > 1e8) {
      put("It says too much for a pipe or a file.\n");
      halt(1);
    }
  }, complain = (run, s) => (run?.err ? run.err(s) : put(s));
  function hear(w, m) {
    const run = runs.find((r) => r.id === m.run);
    if (m.print) say(run, m.print);
    if (m.error) complain(run, m.error);
    if (m.screen !== undefined && run) {
      if (m.lines?.length) run.pipe ? say(run, joined(m.lines)) : putScreen(m.lines);
      toScreen(m.screen);
    }
    if (m.mouse !== undefined) screen?.mouse(m.mouse);
    if (m.paint && onScreen) screen.cells(m.paint);
    if (m.done) run?.end(m.status);
    if (m.call) Promise.resolve().then(() => CALLS[m.what](run, ...m.args)).then((value) => w.postMessage({ reply: m.call, value }), (e) => w.postMessage({ reply: m.call, error: e.message }));
  }
  function script(code, { args = [], stdin = null, pipe = false, err = null, echo = false } = {}) {
    if (!worker) {
      const w = (worker = new Worker(new URL("./terminal-worker.js", import.meta.url), { type: "module" }));
      w.onmessage = ({ data }) => w === worker && hear(w, data);
      w.onerror = (e) => {
        put(`\x1b[31m${e.message || "JavaScript could not be started."}\x1b[0m\n`);
        halt(1);
      };
    }
    return new Promise((ok) => {
      const run = { id: ++runsMade, out: "", stdin, pipe, err, end(s) {
        runs = runs.filter((r) => r !== run);
        status = s;
        ok(run.out);
      } };
      runs.push(run);
      worker.postMessage({ id: run.id, code, args, echo, cwd, env: { ...vars, PWD: cwd }, size: roomFor(), screen: !pipe && stdin === null });
    });
  }
  function halt(s) { // everything that is running; names made so far go with it
    worker?.terminate();
    worker = null;
    toScreen(false);
    for (const r of runs) r.end(s);
  }
  /** a line that is typed; null for ^D */
  const question = (q = "") => new Promise((ok) => {
    asking = { prompt: lastLine() + q, ok };
    ready();
    entry.focus();
  });

  // ---- a program that has the whole screen
  let screen = null, stops = [];
  const theScreen = () => {
    if (screen) return screen;
    screen = makeScreen((m) => {
      if (String(m.key) === "99,4") { // ^C is a key like others there, unless it comes again and again
        stops = [...stops.filter((t) => t > Date.now() - 1500), Date.now()];
        if (stops.length > 2) return interrupt();
      }
      worker?.postMessage(m);
    }, copyText);
    screen.entry.ariaLabel = "The program's screen";
    screen.el.hidden = true;
    el.after(screen.el);
    dress();
    return screen;
  };
  function toScreen(on) {
    if (on === onScreen) return;
    theScreen();
    onScreen = on;
    stops = [];
    screen.clear();
    screen.el.hidden = !on;
    el.hidden = on;
    win.focusEl = on ? screen.entry : entry;
    if (on) screen.fit();
    else ready();
    if (!app.ended) win.focusEl.focus({ preventScroll: true });
  }
  function roomFor() { // rows and columns
    const s = theScreen(), was = [el.hidden, s.el.hidden];
    [el.hidden, s.el.hidden] = [true, false];
    const [r, c] = s.size();
    [el.hidden, s.el.hidden] = was;
    if (!was[0]) bottom();
    return [r, c];
  }

  // ---- running a line
  async function pipeline(parts, capture) {
    let data = null;
    for (let i = 0; i < parts.length; i++) {
      const words = [], tokens = parts[i];
      let to = null, add = false, errTo = null, errs = "";
      for (let k = 0; k < tokens.length; k++) {
        const t = tokens[k];
        if (!t.op) words.push(...(t.wild ? wildcards(t.word) : [t.word]));
        else if (t.op === "2>&1") errTo = t.op;
        else {
          const f = tokens[++k]?.word;
          if (f === undefined) throw new Error(`a name is needed after ${t.op}`);
          if (t.op === "<") data = f === "/dev/tty" ? null : f === "/dev/null" ? "" : await fs.text(plain(f));
          else if (t.op === "2>") errTo = where(f);
          else [to, add] = [where(f), t.op === ">>"];
        }
      }
      const [name, ...args] = words, set = /^(\w+)=(.*)$/s.exec(name || "");
      status = 0;
      let out = "";
      if (set) vars[set[1]] = set[2];
      else if (name !== undefined) {
        const pipe = i < parts.length - 1 || !!to || capture, err = errTo && ((s) => (errs += s)), file = [name, name + ".js"].find((n) => [".js", ".mod"].includes(fs.ext(n)) && fs.exists(where(n))), found = onPath(name);
        try {
          if (Object.hasOwn(COMMANDS, name)) out = (await COMMANDS[name](args, data, pipe, err)) ?? "";
          else if (file === name) out = await COMMANDS.run([file, ...args], data, pipe, err);
          else if (found) out = await COMMANDS.run([found, ...args], data, pipe, err);
          else if (program(name)) await launch(program(name).id, args[0] ? must(program(name).id === "gbemu" && !fs.exists(where(args[0])) && fs.exists(`/Gameboy/${args[0]}`) ? `/Gameboy/${args[0]}` : args[0]) : null);
          else if (file) out = await COMMANDS.run([file, ...args], data, pipe, err);
          else throw new Error(`${name}: there is no such command (try help)`);
        } catch (e) {
          if (!err) throw e;
          err(e.message + "\n");
          status = 1;
        }
        if (errTo === "2>&1") out = errs + out;
        else if (errTo) await save(errTo, errs);
      }
      if (stopped) return "";
      if (to) {
        await save(to, (add && fs.exists(to) ? await fs.text(to) : "") + out.replace(/\x1b\[[?\d;]*[@-~]/g, ""));
        out = "";
      }
      data = out;
    }
    return data || "";
  }
  async function shell(source, capture = false) {
    let all = "";
    vars["?"] = status;
    const tokens = split(source, vars), jobs = [];
    let job = { how: ";", parts: [[]] };
    for (const t of tokens) {
      if ([";", "&&", "||", "&"].includes(t.op)) {
        jobs.push(job);
        job = { how: t.op, parts: [[]] };
      } else if (t.op === "|") job.parts.push([]);
      else job.parts.at(-1).push(t);
    }
    jobs.push(job);
    for (const j of jobs) {
      if (stopped) break;
      if ((j.how === "&&" && status) || (j.how === "||" && !status)) continue;
      try {
        const out = await pipeline(j.parts, capture);
        if (capture) all += out;
        else put(out && !out.endsWith("\n") ? out + "\n" : out);
      } catch (e) {
        status = 1;
        if (capture) throw e;
        put(`${e.message}\n`);
      }
    }
    return all;
  }
  function answer(s) {
    const a = asking;
    if (s === null) put(prompt.textContent + "\n");
    asking = null;
    ready();
    a.ok(s);
  }
  async function enter() {
    const s = entry.value;
    entry.value = "";
    put(prompt.textContent + s + "\n");
    if (asking) return answer(s);
    if (busy) return;
    if (s.trim() && past.at(-1) !== s) past = [...past, s].slice(-200);
    app.set({ history: past });
    at = past.length;
    if (!s.trim()) return ready();
    stopped = false;
    busy = true;
    ready();
    try {
      if (!js) await shell(s);
      else if (/^\s*(exit|quit)\s*(\(\s*\))?;?\s*$/.test(s)) js = false;
      else await script(s, { echo: true });
    } catch (e) {
      put(e.message + "\n");
    }
    busy = null;
    put("");
    if (text.lastChild && !text.lastChild.textContent.endsWith("\n")) put("\n");
    if (!app.ended) ready();
  }
  function interrupt() {
    if (ed) return ed.press("C-g");
    if (!onScreen) put(prompt.textContent + entry.value + "^C\n");
    entry.value = "";
    asking = null;
    at = past.length;
    if (busy) {
      stopped = true;
      halt(130);
    }
    ready();
  }
  function complete() {
    const upto = entry.value.slice(0, entry.selectionStart), rest = entry.value.slice(entry.selectionStart), word = /(?:\\.|[^\s|;&><])*$/.exec(upto)[0], first = !upto.slice(0, upto.length - word.length).trim(), bare = word.replace(/\\(.)/g, "$1");
    const cut = bare.lastIndexOf("/") + 1, dir = where(bare.slice(0, cut) || "."), start = bare.slice(cut);
    const commands = first && !cut ? [...Object.keys(COMMANDS), ...pathDirs().flatMap((d) => fs.list(d).map((e) => e.path).filter(isScript).map(fs.stem))].filter((n) => n.startsWith(start)) : [];
    const files = fs.stat(dir)?.dir ? fs.list(dir).filter((e) => fs.base(e.path).startsWith(start) && !(isScript(e.path) && commands.includes(fs.stem(e.path)) && onPath(fs.stem(e.path)) === e.path)) : []; // (a script on the path is there by its short name already)
    const names = [...new Set([...commands.map((n) => n + " "), ...files.map((e) => fs.base(e.path) + (e.dir ? "/" : " "))])];
    if (!names.length) return;
    let same = names[0];
    for (const n of names) while (!n.startsWith(same)) same = same.slice(0, -1);
    if (names.length > 1 && same === start) put(prompt.textContent + entry.value + "\n" + names.join("  ") + "\n");
    const tail = same.endsWith(" ") ? " " : "", put2 = (bare.slice(0, cut) + (tail ? same.slice(0, -1) : same)).replace(/([ '"\\$*?|;&><#])/g, "\\$1") + tail, head = upto.slice(0, upto.length - word.length) + put2;
    entry.value = head + rest;
    entry.setSelectionRange(head.length, head.length);
  }
  const recall = (n) => {
    if (at === past.length) draft = entry.value;
    at = clamp(at + n, 0, past.length);
    entry.value = at === past.length ? draft : past[at];
    setTimeout(() => entry.setSelectionRange(1e6, 1e6));
  };
  entry.onkeydown = (e) => {
    const k = e.key, ctrl = e.ctrlKey && !e.metaKey && !e.altKey && { c: () => (getSelection().toString() ? 0 : interrupt()), l: () => (wipeAll(), ready()), d: () => entry.value || (asking ? answer(null) : js ? ((js = false), put("\n"), ready()) : win.close()), u: () => (entry.value = ""), a: () => entry.setSelectionRange(0, 0), e: () => entry.setSelectionRange(1e6, 1e6), k: () => (entry.value = entry.value.slice(0, entry.selectionStart)) }[k.toLowerCase()];
    const fn = ctrl || (!e.metaKey && !e.ctrlKey && { Enter: enter, ArrowUp: () => recall(-1), ArrowDown: () => recall(1), Tab: complete }[k]);
    if (!fn || e.isComposing) return;
    e.preventDefault();
    e.stopPropagation();
    fn();
  };
  const chosen = () => getSelection().toString(), copyIt = () => (ed ? ed.copy() : onScreen ? copyText(screen.pickedText()) : chosen() ? copyText(chosen()) : 0), pasteIt = async () => {
    const t = await pasteText();
    if (ed) {
      ed.paste(t);
      return ed.input.focus();
    }
    if (onScreen) return screen.paste(t);
    if (t) entry.setRangeText(t.replace(/\n$/, ""), entry.selectionStart, entry.selectionEnd, "end");
    entry.focus();
  }, everything = () => (ed ? ed.all() : onScreen ? 0 : getSelection().selectAllChildren(text)), wipe = () => {
    if (ed || onScreen) return;
    wipeAll();
    ready();
  };
  page.addEventListener("click", () => chosen() || entry.focus());
  const context = (e) => {
    e.preventDefault();
    e.stopPropagation();
    popup([it("Copy", copyIt), it("Paste", pasteIt), it("Select All", everything), ...(ed ? [] : ["-", it("Clear", wipe)])], e);
  };
  el.addEventListener("contextmenu", context);
  const it = (label, command, accel) => ({ label, command, accel }), size = (n) => {
    px = clamp(n, 8, 32);
    app.set({ px });
    dress();
  };
  function dress() {
    const [fg, bg] = INK[look.value] || ["var(--field-fg)", "var(--field)"];
    for (const x of [page, ed?.el]) if (x) Object.assign(x.style, { color: fg, background: bg, fontSize: px + "px" });
    if (screen) { // (programs that draw their own screen count on a dark one)
      const [ink, paper] = INK[look.value] || INK.dark;
      Object.assign(screen.el.style, { color: ink, background: paper });
      screen.ground(paper);
      screen.font(px);
    }
    if (ed) {
      ed.el.style.setProperty("--ed-fg", fg);
      ed.el.style.setProperty("--ed-bg", bg);
      // which colours can be read: on dark, on light, or one ink only
      const n = getComputedStyle(ed.el).backgroundColor.match(/[\d.]+/g).map(Number);
      ed.el.classList.toggle("ed-dark", n[0] * 0.3 + n[1] * 0.59 + n[2] * 0.11 < 120);
      ed.el.classList.toggle("ed-one", ["green", "amber"].includes(look.value) || (look.value === "theme" && isMono(getTheme())));
      ed.draw();
    }
    el.sync();
  }
  const win = app.window({ title: "Terminal", width: 672, height: 470, menus: [
    ["Shell", [it("New Window", () => launch("terminal"), "Cmd+N"), "-", it("Send Interrupt (^C)", interrupt), "-", it("Close", () => win.close(), "Cmd+W")]],
    ["Edit", [it("Copy", copyIt, "Cmd+C"), it("Paste", pasteIt, "Cmd+V"), it("Select All", everything), "-", it("Clear", wipe, "Cmd+K")]],
    ["View", [...Object.entries(LOOKS).map(([value, label]) => ({ label, radio: look, value, command: () => {
      app.set({ look: look.value });
      dress();
    } })), "-", it("Bigger Text", () => size(px + 1), "Cmd+="), it("Smaller Text", () => size(px - 1), "Cmd+-"), it("Default Text Size", () => size(13), "Cmd+0")]],
  ] }, h("div.fill.col.tight", el));
  win.onresize = bottom;
  win.onclose = async () => !ed?.dirty() || (await saveFirst(ed.name(), () => {
    const e = ed;
    return Promise.race([e.save(), e.done]);
  }));
  win.focusEl = entry;
  app.onEnd(() => {
    worker?.terminate();
    screen?.end();
  });
  app.onTheme(dress);
  dress();
  vars.PWD = cwd;
  put(`RetroUI shell. Type help for the commands.\n`);
  ready();
  entry.focus();
  if (file && [".js", ".mod"].includes(fs.ext(file))) {
    entry.value = `run ${fs.base(file).replace(/([ '"\\$*?|;&><#])/g, "\\$1")}`;
    await enter();
  } else if (file && !fs.stat(file)?.dir) {
    entry.value = `cat ${fs.base(file).replace(/([ '"\\$*?|;&><#])/g, "\\$1")}`;
    await enter();
  }
}
