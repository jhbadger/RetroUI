// Task Manager: the programs running on this desktop.  After demo_taskmgr.py.
import * as d from "../draw.js";
import * as fs from "../fs.js";
import { isMono } from "../appearance.js";
import { onRunning, running } from "../app.js";
import { getTheme } from "../theme.js";
import { Button, Field, Label, List, Radio, Separator, Stage, Var, h, soon, spring } from "../ui.js";
import { popup } from "../menus.js";
import { confirm } from "../dialogs.js";
import { ago } from "./sysinfo.js";

const KEEP = 60, SPEEDS = [["High (every second)", 1000], ["Normal (every 2 seconds)", 2000], ["Low (every 5 seconds)", 5000], ["Paused", 0]];
const COLS = [["name", "Program", 5], ["windows", "Windows", 2], ["title", "In front", 5], ["time", "Running for", 3]];

export default async function taskmgr(app) {
  app.aboutText = "The programs running on this desktop, and how busy the page is.\n\nEnd Task asks a program to close; Force Quit does not ask.";
  let sort = "name", down = false, shown = [], busy = 0, lag = 0, since = performance.now();
  const speed = new Var(app.get("speed", 2000)), page = new Var("Programs"), work = [], mem = [];
  // How late a timer comes tells how busy the page is.
  let due = performance.now() + 100;
  app.every(100, () => {
    const t = performance.now();
    if (!document.hidden) lag += Math.max(0, t - due);
    due = Math.max(due, t) + 100;
  });
  const find = Field("", { className: "field grow1", ariaLabel: "Find", oninput: () => fill() }), status = h("div.status");
  const heads = h("div.music-row.task-heads", ...COLS.map(([k, t, w]) => h("button.plain", { style: `flex: ${w} ${w} 0`, onclick() {
    down = sort === k && !down;
    sort = k;
    fill();
  } }, t)));
  const list = List([], { onselect: () => buttons(), onopen: (_, i) => [...shown[i].app.windows].at(-1)?.activate(), oncontext: (e, _, i) => {
    if (i < 0) return;
    list.select(i);
    popup([{ label: "Bring to Front", command: () => [...shown[i].app.windows].at(-1)?.activate() }, "-", { label: "End Task", command: () => end() }, { label: "Force Quit…", command: () => end(true) }], e);
  }, render: (r) => h("span.music-row", ...COLS.map(([k, , w]) => h("span", { style: `flex: ${w} ${w} 0` }, k === "time" ? (r.time < 60000 ? `${Math.floor(r.time / 1000)} seconds` : ago(r.time)) : String(r[k])))) });
  const endBtn = Button("End Task", () => end()), force = Button("Force Quit…", () => end(true));
  const chosen = () => shown[list.index]?.app, buttons = () => (endBtn.disabled = force.disabled = !chosen());
  function fill() {
    const was = chosen(), words = find.value.trim().toLowerCase();
    shown = [...running].map((a) => ({ app: a, name: a.name, windows: a.windows.size, title: [...a.windows].at(-1)?.title || "", time: Date.now() - a.started })).filter((r) => (r.name + " " + r.title).toLowerCase().includes(words));
    shown.sort((a, b) => (typeof a[sort] === "number" ? a[sort] - b[sort] : a[sort].localeCompare(b[sort])) * (down ? -1 : 1));
    list.setItems(shown, true);
    list.select(shown.findIndex((r) => r.app === was), false);
    [...heads.children].forEach((b, i) => (b.textContent = COLS[i][1] + (COLS[i][0] === sort ? (down ? " ▼" : " ▲") : "")));
    buttons();
    status.textContent = `${running.size} program${running.size === 1 ? "" : "s"}, ${[...running].reduce((n, a) => n + a.windows.size, 0)} windows`;
  }
  async function end(hard = false) {
    const a = chosen();
    if (!a) return;
    if (!hard) for (const w of [...a.windows]) await w.close();
    if (!hard && !a.windows.size) a.end();
    if (hard && (await confirm(`Force “${a.name}” to quit?  Anything in it that is not saved will be lost.`, { yes: "Force Quit", no: "Cancel" }))) a.end();
    if (!app.ended) fill();
  }
  // ---- performance
  const Graph = (data, most) => Stage((c, w, ht) => {
    const k = getTheme().colors, mono = isMono(getTheme()), back = mono ? k.field : "#000000", line = mono ? k.field_fg : "#00e030", grid = mono ? null : "#004818", top = most();
    d.fill(c, 0, 0, w, ht, back);
    if (grid) for (let i = 1; i < 8; i++) {
      if (i < 4) d.hline(c, 0, w, Math.round((ht * i) / 4), grid);
      d.vline(c, Math.round((w * i) / 8), 0, ht, grid);
    }
    const g = c.ctx;
    g.strokeStyle = line;
    g.lineWidth = 1.5;
    g.beginPath();
    data.forEach((v, i) => g.lineTo(w - ((data.length - 1 - i) * w) / (KEEP - 1), ht - 2 - (ht - 4) * Math.min(1, v / top)));
    g.stroke();
    d.frame(c, 0, 0, w - 1, ht - 1, k.border);
  }, { width: null, height: 110 });
  const heap = () => performance.memory?.usedJSHeapSize ?? null, cpu = Graph(work, () => 100), memory = Graph(mem, () => (heap() === null ? Math.max(1000, ...mem) * 1.2 : Math.max(5e7, ...mem) * 1.2)), cpuText = Label(""), memText = Label(""), totals = h("div.form.small");
  for (const g of [cpu, memory]) g.style.cssText = "height: 110px; width: 100%; flex: 1 1 110px; min-height: 60px";
  const programs = h("div.col.tight.grow1", h("div.row", Label("Find:"), find), heads, list, h("div.row", spring(), force, endBtn)), perf = h("div.col.tight.grow1", cpuText, cpu, memText, memory, totals);
  function sample() {
    const t = performance.now();
    busy = Math.min(100, (100 * lag) / Math.max(1, t - since));
    [lag, since] = [0, t];
    const nodes = document.getElementsByTagName("*").length, used = heap();
    work.push(busy);
    mem.push(used ?? nodes);
    for (const l of [work, mem]) if (l.length > KEEP) l.shift();
    cpuText.textContent = `Page busy: ${Math.round(busy)}%`;
    memText.textContent = used === null ? `Things on the page: ${nodes.toLocaleString("en")}` : `Memory: ${fs.sizeText(used)}`;
    totals.replaceChildren(...[["Programs", running.size], ["Page elements", nodes.toLocaleString("en")], ["Up for", ago(t)]].flatMap(([k, v]) => [Label(k + ":"), Label(String(v))]));
    soon(cpu);
    soon(memory);
    if (list.contains(document.activeElement) || page.value === "Programs") fill();
  }
  let timer = 0;
  function pace() {
    clearInterval(timer);
    app.set({ speed: speed.value });
    if (speed.value) timer = setInterval(sample, speed.value);
  }
  const turn = () => {
    programs.hidden = page.value !== "Programs";
    perf.hidden = !programs.hidden;
    sample();
  };
  const win = app.window({ title: "Task Manager", width: 500, height: 420, menus: [
    ["File", [{ label: "End Task", command: () => end(), accel: "Cmd+E" }, { label: "Force Quit…", command: () => end(true) }, "-", { label: "Close", command: () => win.close(), accel: "Cmd+W" }]],
    ["View", [{ label: "Refresh Now", command: sample }, "-", ...SPEEDS.map(([label, value]) => ({ label, radio: speed, value, command: pace }))]],
  ] }, h("div.fill.col.pad", h("div.row", Radio("Programs", page, "Programs", turn), Radio("Performance", page, "Performance", turn)), programs, perf, status));
  app.onEnd(() => clearInterval(timer));
  onRunning(() => !app.ended && fill());
  app.onTheme(sample);
  turn();
  pace();
}
