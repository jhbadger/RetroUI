// The Calendar's appointments, and its reminders.  The desktop starts this itself
// (js/main.js), so that reminders come whether or not the Calendar is open.
import * as config from "../config.js";
import * as fs from "../fs.js";
import { sound } from "../sound.js";
import { Button, List, h, row, spring } from "../ui.js";
import { alert } from "../dialogs.js";
import { launch } from "../app.js";
import { Win, activeWindow, area } from "../windows.js";
import { Choice } from "./common.js";
import { bellOf, dateText, due, isAllDay, nextDay, startOf, startsOn, timeText, today } from "./calendar-core.js";

const PATH = "/Documents/.calendar";
export const SOUNDS = [["chime", "Chimes"], ["bell", "Alarm Bell"], ["beeper", "Digital Beeper"], ["cuckoo", "Cuckoo"], ["harpsichord", "One Note"], ["silent", "None"]];
const KEY = "app_calendar"; // the same settings as the program's own app.get
export const setting = (key, fallback) => config.get(KEY, {})[key] ?? fallback;
export const h24 = () => setting("h24", !new Intl.DateTimeFormat([], { hour: "numeric" }).resolvedOptions().hour12);

// --------------------------------------------------------------------------
// The appointments
// --------------------------------------------------------------------------
export const view = { show: null }; // the open Calendar's way to go to an appointment
export const book = { events: [], past: [], future: [] };
const listeners = new Set();
export function onBook(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}
let loading = null, writing = Promise.resolve(), ready = false;
export const load = () => (loading ??= (async () => {
  if (fs.exists(PATH)) {
    const text = await fs.text(PATH);
    try {
      const got = JSON.parse(text).events;
      if (!Array.isArray(got)) throw new Error("no appointments in it");
      book.events = got;
    } catch (err) { // keep what is there, for somebody to mend
      const aside = fs.unused("/Documents/Damaged Calendar.txt");
      await fs.write(aside, text);
      alert(`The Calendar's appointments could not be read, so it starts empty.  What was there is in Documents, as “${fs.base(aside)}”.\n\n${err.message}`, { icon: "caution" });
    }
  }
  ready = true;
})());

function put(events) {
  book.events = events;
  const text = JSON.stringify({ version: 1, events });
  writing = writing.then(() => fs.write(PATH, text)).catch((err) => alert(`Your change to the Calendar could not be saved.\n\n${err.message}`, { icon: "stop" }));
  listeners.forEach((fn) => fn());
  return writing;
}
export function change(events) {
  book.past = [...book.past.slice(-49), book.events];
  book.future = [];
  return put(events);
}
export function undo(from = book.past, to = book.future) {
  if (!from.length) return;
  to.push(book.events);
  put(from.pop());
}
export const redo = () => undo(book.future, book.past);

// --------------------------------------------------------------------------
// Reminders
// --------------------------------------------------------------------------
// `calendar_bell` holds {since: the moment up to which reminders were looked at,
// again: [[id, day, when]] ones to come (back) at a time of their own,
// up: [[id, day]] those on the screen, which come back if the page is closed on them}.
let state = { since: 0, again: [], up: [] }, win = null, list = null, minutes = 10;
const keep = () => config.set({ calendar_bell: state });
const same = (a, b) => a[0] === b[0] && a[1] === b[1];
// What [id, day] stands for now, if it is still so.
function find([id, day]) {
  const ev = book.events.find((e) => e.id === id);
  return ev && startsOn(ev, day) ? { ev, day } : null;
}
export function whenText({ ev, day }) {
  const off = day - today(), when = { 0: "Today", 1: "Tomorrow", [-1]: "Yesterday" }[off] || dateText(day, { year: Math.abs(off) > 300 });
  return isAllDay(ev) ? when : `${when}, ${timeText(ev.time, h24())}`;
}

// A reminder that would have come before now, for something still to start, comes as it starts.
export function lateBell(ev) {
  if (!ev || ev.remind === null || ev.remind === undefined) return;
  const now = Date.now(), day = nextDay(ev, today()), o = day !== null && { ev, day };
  if (!o || bellOf(o) > now || startOf(o) <= now) return;
  state.again = [...state.again.filter((a) => !same(a, [ev.id, day])), [ev.id, day, startOf(o)]];
  keep();
}

function check() {
  if (!ready) return;
  const now = Date.now(), fresh = due(book.events, Math.min(state.since, now), now).map((o) => [o.ev.id, o.day]);
  const back = state.again.filter((a) => a[2] <= now);
  const add = [...fresh, ...back.map((a) => a.slice(0, 2))].filter((a) => find(a) && !state.up.some((u) => same(u, a)));
  state.since = now;
  state.again = state.again.filter((a) => a[2] > now && find(a));
  state.up = [...state.up.filter(find), ...add];
  // (when nothing has happened, `since` is written once in a while only)
  if (add.length || back.length || now - (config.get("calendar_bell")?.since || 0) > 60000) keep();
  if (add.length) ring(add);
  else if (win) show();
}

function ring(items) {
  show();
  const name = setting("sound", "chime");
  if (name !== "silent" && navigator.userActivation?.hasBeenActive !== false) sound(name); // browsers allow no sound before the first tap
  if (document.hidden && setting("system", false) && globalThis.Notification?.permission === "granted") for (const it of items) notify(find(it));
}
async function notify(o) {
  try {
    const reg = await navigator.serviceWorker.ready;
    await reg.showNotification(o.ev.title, { body: whenText(o) + (o.ev.where ? "\n" + o.ev.where : ""), icon: "icons/icon-192.png", tag: `${o.ev.id}/${o.day}` });
  } catch (err) {
    console.warn("No system notification:", err);
  }
}

// The window comes in front of the others, but leaves the keyboard to whoever has it.
function show() {
  if (!state.up.length) {
    win?.destroy();
    return;
  }
  const items = state.up.map((u) => ({ u, ...find(u) }));
  if (!win) {
    const was = activeWindow(), focus = document.activeElement;
    list = List([], { onopen: (it) => open(it), render: (it) => h("span", h("b", it.ev.title), h("br"), whenText(it) + (it.ev.where ? `, ${it.ev.where}` : "")) });
    list.classList.add("reminder-list");
    const picked = () => (list.item ? [list.item] : list.items);
    win = new Win({ title: "Reminder", resizable: false, pad: 12, className: "reminder", onclose: () => dismiss(list.items) }, h("div.col", list,
      row(Button("Snooze", () => dismiss(picked(), minutes)), Choice([5, 10, 15, 30, 60, 180, 1440].map((n) => [n, n < 60 ? `${n} minutes` : n === 60 ? "1 hour" : n < 1440 ? `${n / 60} hours` : "1 day"]), minutes, (v) => (minutes = v))),
      row(Button("Show", () => open(picked()[0])), spring(), Button("Done", () => dismiss(picked()), { isDefault: true, minWidth: 70 }))));
    win.ondestroy = () => (win = null);
    win.onkey = (e) => {
      if (e.key === "Escape" || e.key === "Enter") dismiss(picked());
    };
    win.moveTo(area().w - win.w - 8, 8);
    if (was && !was.closed) {
      was.activate();
      if (was.el.contains(focus)) focus.focus({ preventScroll: true });
    }
  }
  if (JSON.stringify(list.items) !== JSON.stringify(items)) list.setItems(items);
}
function dismiss(items, snooze = 0) {
  const gone = items.map((it) => it.u);
  state.up = state.up.filter((u) => !gone.some((g) => same(g, u)));
  if (snooze) state.again.push(...gone.map((g) => [...g, Date.now() + snooze * 60000]));
  keep();
  show();
}
function open(it) {
  dismiss([it]);
  const show = [it.ev.id, it.day];
  view.show?.(...show); // it may be open already
  launch("calendar", null, { show });
}

// Show what a reminder will be like, for the menu.
export function tryBell() {
  const name = setting("sound", "chime");
  if (name !== "silent") sound(name);
}
// Every reminder to come, soonest first: [moment, occurrence]
export function upcoming(days = 60) {
  const now = Date.now(), out = [];
  for (const ev of book.events) {
    if (ev.remind === null || ev.remind === undefined) continue;
    for (let day = nextDay(ev, today()); day !== null && day <= today() + days; day = nextDay(ev, day + 1)) {
      if (bellOf({ ev, day }) > now) {
        out.push([bellOf({ ev, day }), { ev, day }]);
        break;
      }
    }
  }
  for (const a of state.again) if (find(a)) out.push([a[2], find(a)]);
  return out.sort((a, b) => a[0] - b[0]);
}

export async function start() {
  const old = config.get("calendar_bell");
  state = { again: [], up: [], ...old, since: old?.since || Date.now() };
  await load();
  state.up = state.up.filter(find);
  if (state.up.length) show();
  check();
  setInterval(check, 5000);
  document.addEventListener("visibilitychange", () => document.hidden || check());
  onBook(check);
}
