// Calendar: appointments by the day, the week and the month, or in a list.
import * as fs from "../fs.js";
import { blend, isMono } from "../appearance.js";
import { ellipsize } from "../draw.js";
import { popup } from "../menus.js";
import { getTheme } from "../theme.js";
import { Button, Check, Field, Label, List, Scrollbar, Stage, Var, clamp, h, row, soon } from "../ui.js";
import { Radio, alert, askString, dialog, openFile, saveFile } from "../dialogs.js";
import { Choice, helpWindow } from "./common.js";
import * as store from "./calendar-store.js";
import { DAYS, KINDS, MONTHS, addMonths, dateText, dayOf, fromIcs, fromIso, inOrder, isAllDay, iso, localDay, matches, merge, minuteNow, newId, nextDay, nth, occurrences,
  onDay, parseDate, parseTime, parts, remindText, repeatText, replace, rows, settle, shift, sideBySide, span, startsOn, timeText, toIcs, today, weekStart, weekday } from "./calendar-core.js";

const { book, setting } = store;
const HOUR = 44; // the height of an hour
const HUES = { "": "#4a78b8", work: "#3a6ad0", home: "#3a9a50", health: "#d04848", birthday: "#d058a8", travel: "#d88a28", fun: "#8a58c8" };
const BELLS = [null, 0, 5, 10, 15, 30, 60, 120, 1440, 2880, 10080];
const DAY_FIRST = new Intl.DateTimeFormat([], { day: "numeric", month: "numeric" }).formatToParts(0)[0].type === "day";
const HELP = `Click or tap a day or an hour to choose it.  To make an appointment there, press New, double-click, or tap it again.

An appointment opens with a double-click, or a second tap.  Drag it to move it to another day or time; pull its lower edge, in the Day and Week, to make it longer.  (With a finger, tap it first.)  With a mouse, drag over some hours to make an appointment that long.

A finger moves the hours up and down, and a swipe to the side turns the page.

Dates can be typed in many ways: 12/28, Dec 28, 28 December 2026, tomorrow, Friday, or +3 for three days from now.  So can times: 9, 9:30 pm, 1930, noon.

KEYS
Arrows                 another day or hour, or appointment in the List
Tab, Shift+Tab         the next appointment of the day, or the one before
Page Up, Page Down     the page before, the next page
Enter                  open the appointment, or make one
Delete                 delete the appointment
T                      today
D  W  M  L             Day, Week, Month, List
N                      new appointment
G                      go to a date

REMINDERS
They come whichever program is in front, and whether or not the Calendar is open, but only while this desktop is.  Those that were missed are shown when it is opened again.  A tablet or phone may put the desktop to sleep some minutes after you go to something else.

System Notifications, in the Reminders menu, also shows them as the device's own when the desktop is running out of sight.

Reminders of all-day appointments count from nine in the morning.

OTHER CALENDARS
Export makes an .ics file, which other calendars can read, and is also a way to keep a copy.  Import adds what is in one; appointments that are here already are renewed, not doubled.`;

// --------------------------------------------------------------------------
// A small month, for the side of the Day and for choosing dates
// --------------------------------------------------------------------------
const CELL = 25, MINI_H = 22 + 16 + 6 * CELL;
function drawMini(c, x, y, shown, { picked, first, busy = null }, hits) {
  const t = getTheme(), k = t.colors, f = t.font("small"), { y: yy, m } = parts(shown), w = 7 * CELL;
  c.create_text(x + w / 2, y + 10, { text: `${MONTHS[m - 1]} ${yy}`, font: t.font("ui"), fill: k.fg });
  for (const [dir, ax, s] of [[-1, x, "◂"], [1, x + w - 30, "▸"]]) {
    c.create_text(ax + 15, y + 10, { text: s, font: t.font("ui"), fill: k.fg });
    hits.push({ x: ax, y: y - 4, w: 30, h: 28, turn: dir });
  }
  for (let i = 0; i < 7; i++) c.create_text(x + i * CELL + CELL / 2, y + 30, { text: DAYS[(i + first) % 7][0], font: f, fill: k.fg });
  const from = weekStart(dayOf(yy, m, 1), first);
  for (let i = 0; i < 42; i++) {
    const day = from + i, p = parts(day), cx = x + (i % 7) * CELL, cy = y + 38 + Math.floor(i / 7) * CELL, on = day === picked;
    if (on) c.create_rectangle(cx + 1, cy + 1, cx + CELL - 1, cy + CELL - 1, { fill: k.select });
    if (day === today()) c.create_rectangle(cx + 1, cy + 1, cx + CELL - 2, cy + CELL - 2, { outline: k.fg });
    c.create_text(cx + CELL / 2, cy + CELL / 2, { text: p.d, font: f, fill: on ? k.select_fg : p.m === m ? k.fg : k.disabled });
    if (busy?.has(day)) c.create_rectangle(cx + CELL / 2 - 1, cy + CELL - 5, cx + CELL / 2 + 2, cy + CELL - 3, { fill: on ? k.select_fg : k.fg });
    hits.push({ x: cx, y: cy, w: CELL, h: CELL, day, mini: true });
  }
}
const at = (hits, x, y) => hits.findLast((b) => x >= b.x && x < b.x + b.w && y >= b.y && y < b.y + b.h) || null;

async function askDay(day, first) {
  let shown = day, hits = [];
  const st = Stage((c) => {
    hits = [];
    drawMini(c, 4, 4, shown, { picked: day, first }, hits);
  }, { width: 7 * CELL + 8, height: MINI_H + 8, down(x, y) {
    const hit = at(hits, x, y);
    if (hit?.turn) shown = addMonths(shown, hit.turn);
    else if (hit) shown = day = hit.day;
    soon(st);
  } });
  return (await dialog(h("div.col", st), { title: "Choose a Day", buttons: ["Cancel", "OK"] })) === "OK" ? day : null;
}

// --------------------------------------------------------------------------
// The form for one appointment
// --------------------------------------------------------------------------
// Gives the appointment as filled in, "delete", or null.
async function askEvent(o, { isNew, h24, first }) {
  const { ev, day } = o, whole = isAllDay(ev), endMin = whole ? 0 : ev.time + (ev.mins || 0);
  let from = day, to = day + (whole ? (ev.days || 1) - 1 : Math.floor(endMin / 1440)), t0 = whole ? 540 : ev.time, t1 = whole ? 600 : endMin % 1440, out = null;
  let kind = ev.kind || "", bell = ev.remind ?? null, every = ev.repeat?.every || "";
  const title = Field(ev.title, { size: 30 }), where = Field(ev.where || "", { size: 30 }), notes = h("textarea.field", { rows: 3, cols: 32, value: ev.notes || "" });
  const say = h("div.label.small", { style: { maxWidth: "340px", minHeight: "1.3em" } });
  const why = (s) => (say.textContent = s || (every === "month" && parts(from).d > 28 ? `Months without a day ${parts(from).d} are passed over.` : "\u00a0"));
  const allDay = Check("All day", whole, () => sync());
  // a date typed or chosen, with a button for a small month
  const dateField = (get, set) => {
    const f = Field(dateText(get()), { size: 18, ariaLabel: "Date" });
    f.onchange = () => {
      const got = parseDate(f.value, today(), DAY_FIRST);
      if (got !== null) set(got);
      why(got === null && "Type a date such as Dec 28, 12/28 or tomorrow.");
      sync();
    };
    return Object.assign(row(f, Button("▾", async () => {
      const got = await askDay(get(), first);
      if (got !== null) set(got);
      sync();
    }, { tip: "Choose from a month", width: 34 })), { f, show: () => (f.value = dateText(get())) });
  };
  const timeField = (get, set) => {
    const f = Field(timeText(get(), h24), { size: 9, ariaLabel: "Time" });
    f.onchange = () => {
      const got = parseTime(f.value);
      if (got !== null) set(got);
      why(got === null && "Type a time such as 9, 9:30 pm or 21:30.");
      sync();
    };
    f.show = () => (f.value = timeText(get(), h24));
    return f;
  };
  // moving the beginning takes the end along
  const setFrom = (d) => {
    const only = ticks.filter((t) => t.checked);
    if (only.length === 1 && only[0] === ticks[weekday(from)]) ticks.forEach((t, i) => (t.checked = i === weekday(d)));
    [from, to] = [d, to + d - from];
  };
  const setT0 = (t) => {
    const end = to * 1440 + t1 + t - t0;
    [t0, to, t1] = [t, Math.floor(end / 1440), end % 1440];
  };
  const d0 = dateField(() => from, setFrom), d1 = dateField(() => to, (d) => (to = d)), h0 = timeField(() => t0, setT0), h1 = timeField(() => t1, (t) => (t1 = t));
  // repeats
  const n = Field(ev.repeat?.n || 1, { size: 3 }), unit = Label(""), until = Field(ev.repeat?.until ? dateText(fromIso(ev.repeat.until)) : "", { size: 16, placeholder: "for ever" });
  const chosen = ev.repeat?.days?.length ? ev.repeat.days : [weekday(from)];
  const ticks = DAYS.map((d, i) => Check(d.slice(0, 2), chosen.includes(i))), order = DAYS.map((_, i) => ticks[(i + first) % 7]);
  const nthName = () => `Monthly, on the ${["first", "second", "third", "fourth", "last"][nth(from) - 1]} ${DAYS[weekday(from)]}`;
  const repeat = Choice([["", "Never"], ["day", "Daily"], ["week", "Weekly"], ["month", "Monthly, on the same date"], ["nth", "Monthly, on the same weekday"], ["year", "Yearly"]], every, (v) => {
    every = v;
    why();
    sync();
  });
  const often = h("div.row.wrap", Label("Every"), n, unit), which = h("div.row.wrap", { style: { maxWidth: "330px", gap: "2px 8px" } }, order), end = h("div.row", Label("Until"), until);
  const more = h("div.col", { style: { gap: "5px" } }, often, which, end), blank = h("span");
  function sync() {
    for (const f of [d0, d1, h0, h1]) f.show();
    h0.hidden = h1.hidden = allDay.checked;
    more.hidden = blank.hidden = !every;
    which.hidden = every !== "week";
    unit.textContent = { day: "day(s)", week: "week(s), on", month: "month(s)", nth: `month(s): ${nthName().slice(12)}`, year: "year(s)" }[every] || "";
  }
  const bells = [...new Set([...BELLS, bell])].sort((a, b) => (a ?? -1) - (b ?? -1));
  const form = h("div.form", Label("What:"), title, Label("Starts:"), h("div.row.wrap", d0, h0, allDay), Label("Ends:"), h("div.row.wrap", d1, h1), Label("Repeats:"), repeat, blank, more,
    Label("Reminder:"), Choice(bells.map((b) => [b, remindText(b)]), bell, (v) => (bell = v)), Label("Where:"), where, Label("Kind:"), Choice(KINDS, kind, (v) => (kind = v)), Label("Notes:"), notes);
  form.classList.add("cal-form");
  sync();
  why();
  const check = (b) => {
    if (b !== "OK") return true;
    const bad = (s) => {
      why(s);
      return false;
    };
    // a field still being typed in when Return was pressed
    for (const f of [d0.f, d1.f]) if (parseDate(f.value, today(), DAY_FIRST) === null) return bad("Type a date such as Dec 28, 12/28 or tomorrow.");
    for (const f of [h0, h1]) if (parseTime(f.value) === null) return bad("Type a time such as 9, 9:30 pm or 21:30.");
    const a = document.activeElement;
    if ([d0.f, d1.f, h0, h1].includes(a)) a.onchange();
    const mins = (to - from) * 1440 + t1 - t0, last = until.value.trim() ? parseDate(until.value, from, DAY_FIRST) : null, days = ticks.flatMap((t, i) => (t.checked ? [i] : []));
    if (allDay.checked ? to < from : mins < 0) return bad("It ends before it starts.");
    if (every && !(Number.isInteger(+n.value) && +n.value > 0)) return bad("How often?  Type a number, such as 1 or 2.");
    if (every && until.value.trim() && last === null) return bad("Until when?  Type a date, or leave it empty.");
    if (every && last !== null && last < from) return bad("The repeats end before it starts.");
    if (every === "week" && !days.length) return bad("Tick at least one day of the week.");
    out = { ...shift(ev, from - day), title: title.value.trim() || "Untitled", date: iso(from), where: where.value.trim(), notes: notes.value.trim(), kind, remind: bell };
    delete out.mins;
    delete out.days;
    if (allDay.checked) Object.assign(out, { time: null, days: to - from + 1 });
    else Object.assign(out, { time: t0, mins });
    out.repeat = every ? { every, n: +n.value, ...(every === "week" && { days }), ...(last !== null && { until: iso(last) }), ...(ev.repeat?.wkst === 0 && { wkst: 0 }) } : null;
    if (out.repeat && nextDay(settle(structuredClone({ ...out, skip: [] })), from) === null) return bad("With these repeats it would never happen.");
    return true;
  };
  const got = await dialog(h("div.col", form, say), { title: isNew ? "New Appointment" : "Appointment", buttons: [...(isNew ? [] : ["Delete"]), "Cancel", "OK"], cancel: isNew ? 0 : 1, focus: title, check });
  return got === "OK" ? out : got === "Delete" ? "delete" : null;
}

// For one that repeats: which of them?
async function askWhich(verb) {
  const v = new Var("one");
  const got = await dialog(h("div.col", Label("This appointment repeats."), ...[["one", `${verb} only this one`], ["later", `${verb} this and all later ones`], ["all", `${verb} all of them`]].map(([k, s]) => Radio(s, v, k))),
    { title: "Repeating Appointment", buttons: ["Cancel", "OK"] });
  return got === "OK" ? v.value : null;
}

// --------------------------------------------------------------------------
// The program
// --------------------------------------------------------------------------
export default async function calendar(app, file, extra) {
  await store.load();
  if (file && store.view.show) return void (await importFile(file)); // it is open: that one shows them
  const vars = { view: new Var(setting("view", "month")), monday: new Var(setting("monday", new Intl.Locale(navigator.language || "en-US").getWeekInfo?.().firstDay === 1)), h24: new Var(store.h24()),
    sound: new Var(setting("sound", "chime")), remind: new Var(setting("remind", 15) === "none" ? null : setting("remind", 15)), system: new Var(setting("system", false) && globalThis.Notification?.permission === "granted") };
  let cur = today(), minute = Math.min(22, new Date().getHours() + 1) * 60, sel = null, mini = cur, scroll = 8 * HOUR, hits = [], press = null, words = "", W = 0, H = 0, grid = null, glide = 0;
  const first = () => (vars.monday.value ? 1 : 0), view = () => vars.view.value, time = (m) => timeText(m, vars.h24.value);
  const isSel = (o) => !!sel && sel.ev.id === o.ev.id && sel.day === o.day;
  const range = () => { // the days on show
    if (view() === "day") return [cur, cur];
    if (view() === "week") return [weekStart(cur, first()), weekStart(cur, first()) + 6];
    const { y, m } = parts(cur), a = weekStart(dayOf(y, m, 1), first());
    return [a, weekStart(dayOf(y, m + 1, 0), first()) + 6];
  };

  // ---- painting
  const mono = () => isMono(getTheme());
  function box(c, o, x, y, w, ht, text, { moving = false } = {}) {
    const k = getTheme().colors, on = isSel(o) || moving, hue = HUES[o.ev.kind || ""] || HUES[""];
    c.create_rectangle(x, y, x + w, y + ht, { fill: on ? k.select : mono() ? k.field : blend(k.field, hue, 0.25) });
    if (!mono()) c.create_rectangle(x, y, x + Math.min(3, w), y + ht, { fill: hue });
    else if (ht > 5) c.create_rectangle(x, y, x + w - 1, y + ht - 1, { outline: k.field_fg });
    else c.create_rectangle(x, y, x + w, y + ht, { fill: k.field_fg });
    if (text) {
      const f = getTheme().font("small"), lh = f.metrics("linespace"), room = w - 7, fill = on ? k.select_fg : k.field_fg;
      const lines = text.slice(0, Math.max(1, Math.floor(ht / lh)));
      const top = Math.max(0, Math.min(2, (ht - lh * lines.length) / 2));
      if (room > 6) lines.forEach((s, i) => c.create_text(x + 5, y + top + i * lh, { text: ellipsize(s, f, room), font: f, fill, anchor: "nw" }));
    }
  }
  const lineOf = (o) => (isAllDay(o.ev) ? o.ev.title : `${time(o.ev.time).replace(":00", "").replace(" ", "")} ${o.ev.title}`);
  const draggedDay = (o) => (press?.mode === "move" && isSel(o) ? press.day : null);

  function paintMonth(c) {
    const t = getTheme(), k = t.colors, f = t.font("small"), lh = f.metrics("linespace") + 1, [from, to] = range(), weeks = (to - from + 1) / 7;
    const top = lh + 6, cw = W / 7, ch = (H - top) / weeks, month = parts(cur).m, tiny = cw < 64;
    const numH = lh + 3, barH = tiny ? 5 : lh, step = barH + 1, max = Math.max(0, Math.floor((ch - numH - 1) / step));
    const X = (i) => Math.round(i * cw), Y = (i) => Math.round(top + i * ch);
    c.create_rectangle(0, 0, W, top, { fill: k.window });
    for (let i = 0; i < 7; i++) c.create_text(X(i) + cw / 2, top / 2, { text: DAYS[(i + first()) % 7].slice(0, cw < 90 ? 3 : 9), font: f, fill: k.fg });
    const all = occurrences(book.events, from, to);
    for (let wk = 0; wk < weeks; wk++) {
      const a = from + wk * 7, laid = rows(all.filter((o) => o.day <= a + 6 && o.day + span(o.ev) > a), a, a + 6);
      for (let i = 0; i < 7; i++) {
        const day = a + i, p = parts(day), x = X(i), y = Y(wk), on = day === cur, now = day === today();
        if (p.m !== month) c.create_rectangle(x, y, X(i + 1), Y(wk + 1), { fill: blend(k.field, k.field_fg, mono() ? 0 : 0.05) });
        if (on) c.create_rectangle(x + 1, y + 1, X(i + 1) - 1, Y(wk + 1) - 1, { outline: k.field_fg, width: 2 });
        const s = String(p.d), sw = f.measure(s) + 8;
        if (now) c.create_rectangle(x + 2, y + 2, x + 2 + sw, y + numH, { fill: k.field_fg });
        c.create_text(x + 6, y + 2, { text: s, font: f, fill: now ? k.field : p.m === month ? k.field_fg : k.disabled, anchor: "nw" });
        hits.push({ x, y, w: X(i + 1) - x, h: Y(wk + 1) - y, day });
        const over = laid.filter((o) => o.a <= day && o.b >= day), hidden = over.filter((o) => o.row >= max).length;
        if (hidden && !tiny) {
          const more = `+${over.filter((o) => o.row >= max - (max > 1 ? 1 : 0)).length}`;
          c.create_text(X(i + 1) - 4, y + 2, { text: more, font: f, fill: k.field_fg, anchor: "ne" });
          hits.push({ x: X(i + 1) - f.measure(more) - 14, y, w: f.measure(more) + 14, h: numH, more: day });
        }
      }
      const crowded = (o) => laid.some((q) => q.row >= max && q.a <= o.b && q.b >= o.a);
      for (const o of laid) {
        if (o.row >= max || (!tiny && max > 1 && o.row === max - 1 && crowded(o))) continue;
        const x = X(o.a - a) + 2, y = Y(wk) + numH + o.row * step, w = X(o.b - a + 1) - 2 - x;
        box(c, o, x, y, w, barH, tiny ? null : [lineOf(o)]);
        if (!tiny) hits.push({ x, y, w, h: barH, occ: { ev: o.ev, day: o.day }, on: null });
      }
    }
    for (let i = 1; i < 7; i++) c.create_line(X(i), top, X(i), H, { fill: k.border });
    for (let i = 0; i < weeks; i++) c.create_line(0, Y(i), W, Y(i), { fill: k.border });
    if (press?.mode === "move" && press.day) {
      const i = press.over - from;
      if (i >= 0 && i <= to - from) c.create_rectangle(X(i % 7) + 2, Y(Math.floor(i / 7)) + 2, X((i % 7) + 1) - 2, Y(Math.floor(i / 7) + 1) - 2, { outline: k.select, width: 3 });
    }
  }

  function paintHours(c) {
    const t = getTheme(), k = t.colors, f = t.font("small"), lh = f.metrics("linespace") + 1, [from, to] = range(), n = to - from + 1;
    const side = n === 1 && W > 560 ? 7 * CELL + 20 : 0, left = f.measure(vars.h24.value ? "00:00" : "12 pm") + 10, cw = (W - side - left) / n, X = (i) => Math.round(left + i * cw);
    const all = occurrences(book.events, from, to), whole = rows(all.filter((o) => isAllDay(o.ev)), from, to), lanes = Math.min(4, Math.max(0, ...whole.map((o) => o.row + 1)));
    const head = n > 1 ? lh + 8 : 0, strip = lanes * (lh + 5) + 6, top = head + strip, right = W - side;
    grid = { x: left, y: top, w: right - left, h: H - top, cw, from, n, left };
    scroll = clamp(scroll, 0, Math.max(0, 24 * HOUR - grid.h));
    bar.set(scroll / (24 * HOUR), Math.min(1, (scroll + grid.h) / (24 * HOUR)));
    // the hours, under everything else
    const g = c.ctx;
    g.save();
    g.beginPath();
    g.rect(0, top, right, H - top);
    g.clip();
    const Y = (m) => Math.round(top + (m / 60) * HOUR - scroll), soft = mono() ? k.disabled : blend(k.field, k.field_fg, 0.22), faint = blend(k.field, k.field_fg, 0.1);
    for (let hr = 0; hr < 24; hr++) {
      if (!mono() && (hr < 8 || hr >= 18)) c.create_rectangle(left, Y(hr * 60), right, Y(hr * 60 + 60), { fill: blend(k.field, k.field_fg, 0.04) });
      c.create_line(left, Y(hr * 60), right, Y(hr * 60), { fill: soft });
      c.create_line(left, Y(hr * 60 + 30), right, Y(hr * 60 + 30), { fill: mono() ? k.disabled : faint, dash: mono() ? [1, 3] : [] });
      c.create_text(left - 5, Y(hr * 60) + 2, { text: vars.h24.value ? time(hr * 60) : time(hr * 60).replace(":00", ""), font: f, fill: k.field_fg, anchor: "ne" });
    }
    for (let i = 0; i < n; i++) {
      const day = from + i, x = X(i), w = X(i + 1) - x;
      hits.push({ x, y: top, w, h: H - top, slot: day });
      if (day === cur && !sel && !press?.mode) c.create_rectangle(x + 1, Y(minute) + 1, x + w - 2, Y(minute + 30) - 1, { outline: k.field_fg, width: 2 });
      const items = all.filter((o) => !isAllDay(o.ev)).map((o) => [o, onDay(o, day)]).filter((v) => v[1]).map(([o, v]) => [o, ...v]);
      for (const { item: o, from: a, to: b, col, of } of sideBySide(items)) {
        if (draggedDay(o) !== null || (press?.mode === "size" && isSel(o))) continue;
        const iw = (w - 6) / of, bx = Math.round(x + 2 + col * iw), y = Y(a), ht = Math.max(lh, Y(b) - y - 1);
        box(c, o, bx, y, Math.round(iw) - 1, ht, ht < lh * 2 ? [lineOf(o)] : [o.ev.title, time(o.ev.time), ...(o.ev.where ? [o.ev.where] : [])]);
        hits.push({ x: bx, y, w: Math.round(iw) - 1, h: ht, occ: o, on: day, last: day === o.day + span(o.ev) - 1, grid: true });
      }
      if (day === today()) {
        const y = Y(minuteNow()), ink = mono() ? k.field_fg : "#d02020";
        c.create_rectangle(x, y - 1, x + w, y + 1, { fill: ink });
        c.create_oval(x - 3, y - 3, x + 3, y + 3, { fill: ink, outline: null });
      }
      if (i) c.create_line(x, top, x, H, { fill: k.border });
    }
    // what is being dragged
    if (press?.mode === "move" && !isAllDay(sel.ev)) {
      for (let i = 0; i < n; i++) {
        const part = onDay({ ev: { ...sel.ev, time: press.time }, day: press.day }, from + i);
        if (part) box(c, sel, X(i) + 2, Y(part[0]), X(i + 1) - X(i) - 5, Math.max(lh, Y(part[1]) - Y(part[0]) - 1), [`${time(press.time)} ${sel.ev.title}`], { moving: true });
      }
    } else if (press?.mode === "size") {
      const end = press.end, part = onDay({ ev: { ...sel.ev, mins: end }, day: sel.day }, press.hit.on);
      if (part) box(c, sel, X(press.hit.on - from) + 2, Y(part[0]), cw - 5, Math.max(lh, Y(part[1]) - Y(part[0]) - 1), [`until ${time(sel.ev.time + end)}`, sel.ev.title], { moving: true });
    } else if (press?.mode === "range") {
      const [a, b] = [Math.min(press.a, press.b), Math.max(press.a, press.b)], x = X(press.hit.slot - from);
      c.create_rectangle(x + 2, Y(a), x + cw - 3, Y(b), { fill: k.select });
      c.create_text(x + 6, Y(a) + 2, { text: ellipsize(`${time(a)} – ${time(b)}`, f, cw - 12), font: f, fill: k.select_fg, anchor: "nw" });
    }
    g.restore();
    // the days, and what lasts all of them
    c.create_rectangle(0, 0, right, top, { fill: k.window });
    for (let i = 0; i < n; i++) {
      const day = from + i, x = X(i), w = X(i + 1) - x, now = day === today();
      if (n > 1) {
        const p = parts(day), s = w < 52 ? `${DAYS[weekday(day)][0]} ${p.d}` : `${DAYS[weekday(day)].slice(0, 3)} ${p.d}`;
        if (now) c.create_rectangle(x + 1, 2, x + w - 1, head - 2, { fill: k.fg });
        else if (day === cur) c.create_rectangle(x + 2, 2, x + w - 3, head - 3, { outline: k.fg });
        c.create_text(x + w / 2, head / 2, { text: s, font: f, fill: now ? k.window : k.fg });
        hits.push({ x, y: 0, w, h: head, more: day });
      }
      hits.push({ x, y: head, w, h: strip, strip: day });
      if (i) c.create_line(x, 0, x, top, { fill: k.shade });
    }
    for (const o of whole) {
      if (o.row >= lanes) continue;
      let { a, b } = o;
      if (draggedDay(o) !== null) [a, b] = [Math.max(from, press.day), Math.min(to, press.day + span(o.ev) - 1)];
      if (b < a) continue;
      const x = X(a - from) + 2, y = head + 3 + o.row * (lh + 5), w = X(b - from + 1) - 2 - x;
      box(c, o, x, y, w, lh + 3, [o.ev.title]);
      hits.push({ x, y, w, h: lh + 3, occ: { ev: o.ev, day: o.day }, on: null });
    }
    c.create_line(0, top - 1, right, top - 1, { fill: k.border });
    if (side) {
      c.create_rectangle(right, 0, W, H, { fill: k.window });
      c.create_line(right, 0, right, H, { fill: k.border });
      const { y, m } = parts(mini), a = dayOf(y, m, 1) - 7, busy = new Set(occurrences(book.events, a, a + 49).flatMap((o) => Array.from({ length: Math.min(50, span(o.ev)) }, (_, i) => o.day + i)));
      drawMini(c, right + 10, 10, mini, { picked: cur, first: first(), busy }, hits);
    }
  }

  const stage = Stage((c, w, ht) => {
    [W, H] = [w, ht];
    hits = [];
    c.create_rectangle(0, 0, w, ht, { fill: getTheme().colors.field });
    view() === "month" ? paintMonth(c) : paintHours(c);
  }, {
    down(x, y, e) {
      const hit = at(hits, x, y), touch = e.pointerType === "touch";
      cancelAnimationFrame(glide);
      if (!hit) return false;
      press = { x, y, hit, touch, mode: null, scroll, was: !!hit.occ && isSel(hit.occ), v: 0, t: e.timeStamp, ly: y };
      if (!touch) tap(hit, y);
    },
    move(x, y, e) {
      const p = press, dx = x - p.x, dy = y - p.y;
      if (!p.mode && Math.hypot(dx, dy) > (p.touch ? 10 : 5)) p.mode = begin(p, dx, dy);
      if (p.mode === "scroll") {
        const dt = Math.max(1, e.timeStamp - p.t);
        p.v = 0.6 * p.v + (0.4 * (p.ly - y)) / dt;
        [p.t, p.ly] = [e.timeStamp, y];
        scroll = p.scroll - dy;
      } else if (p.mode === "move") {
        if (view() === "month") {
          const h2 = hits.findLast((b) => b.day !== undefined && x >= b.x && x < b.x + b.w && y >= b.y && y < b.y + b.h);
          if (h2) [p.day, p.over] = [sel.day + h2.day - p.start, h2.day];
        } else {
          const col = clamp(Math.floor((x - grid.x) / grid.cw), 0, grid.n - 1);
          p.day = sel.day + grid.from + col - p.start;
          if (!isAllDay(sel.ev)) {
            const min = sel.ev.time + Math.round(((dy + scroll - p.scroll) / HOUR) * 4) * 15;
            p.time = clamp(min, 0, 1425);
            edge(y);
          }
        }
      } else if (p.mode === "size") {
        p.end = Math.max(15, Math.round((sel.ev.time + sel.ev.mins + ((dy + scroll - p.scroll) / HOUR) * 60) / 15) * 15 - sel.ev.time);
        p.end = Math.min(p.end, (p.hit.on - sel.day + 1) * 1440 - sel.ev.time);
        edge(y);
      } else if (p.mode === "range") {
        p.b = clamp(Math.round(minuteAt(y) / 15) * 15, 0, 1440);
        edge(y);
      }
      if (p.mode) soon(stage);
    },
    async up(x, y, e) {
      const p = press;
      press = null;
      soon(stage);
      if (e.type === "pointercancel") return;
      if (!p.mode) {
        if (p.touch) p.was ? edit() : tap(p.hit, p.y, true);
      } else if (p.mode === "swipe") {
        if (Math.abs(x - p.x) > 50) turn(x < p.x ? 1 : -1);
      } else if (p.mode === "scroll") {
        let v = e.timeStamp - p.t < 60 ? p.v : 0, last = performance.now();
        const go = (now) => {
          scroll += v * (now - last);
          v *= Math.exp((last - now) / 325);
          last = now;
          soon(stage);
          if (Math.abs(v) > 0.03) glide = requestAnimationFrame(go);
        };
        go(last);
      } else if (p.mode === "range" && p.a !== p.b) {
        await create(p.hit.slot, Math.min(p.a, p.b), Math.abs(p.a - p.b));
      } else if (p.mode === "move" && (p.day !== sel.day || p.time !== sel.ev.time)) {
        await put(sel, { ...shift(sel.ev, p.day - sel.day), date: iso(p.day), time: p.time }, "Move");
      } else if (p.mode === "size" && p.end !== sel.ev.mins) await put(sel, { ...structuredClone(sel.ev), date: iso(sel.day), mins: p.end }, "Change");
    },
    hover(x, y) {
      const hit = at(hits, x, y);
      stage.style.cursor = hit?.occ && onEdge(hit, y) ? "ns-resize" : "";
    },
    dbl(x, y, e) {
      if (e.pointerType === "touch" || lastTouch) return;
      const hit = at(hits, x, y);
      if (hit?.occ) edit();
      else if (hit && (hit.day ?? hit.slot ?? hit.strip) !== undefined && !hit.mini) hit.strip !== undefined ? create(hit.strip, null) : create();
    },
    menu(x, y, e) {
      const hit = at(hits, x, y);
      if (press) press.mode = "none"; // a finger held still: this was not a tap
      if (!hit) return;
      tap(hit, y);
      popup(sel ? itemMenu() : [{ label: "New Appointment…", command: () => create() }, { label: "Show the Day", command: () => setView("day") }], e);
    },
    wheel(x, y, e) {
      if (view() !== "month") {
        scroll += e.deltaMode ? e.deltaY * 30 : e.deltaY;
        soon(stage);
      }
    },
  });
  let lastTouch = false;
  stage.addEventListener("pointerdown", (e) => (lastTouch = e.pointerType === "touch"), true);
  const bar = Scrollbar("vertical", (what, n, unit) => {
    if (what === "moveto") scroll = n * 24 * HOUR;
    else scroll += n * (unit === "units" ? HOUR / 2 : grid.h * 0.9);
    soon(stage);
  }, "");
  const minuteAt = (y) => ((y - grid.y + scroll) / HOUR) * 60;
  const onEdge = (hit, y) => hit.grid && hit.last && hit.h > 12 && y > hit.y + hit.h - 7;
  const edge = (y) => (scroll += y > H - 16 ? 8 : y < grid.y + 12 ? -8 : 0);
  function begin(p, dx, dy) {
    const { hit } = p;
    if (hit.occ && (!p.touch || p.was)) {
      if (onEdge({ ...hit, h: hit.h + (p.touch ? 6 : 0) }, p.y + (p.touch ? 12 : 0))) return "size";
      Object.assign(p, { day: sel.day, time: sel.ev.time });
      const under = hits.findLast((b) => b.day !== undefined && p.x >= b.x && p.x < b.x + b.w && p.y >= b.y && p.y < b.y + b.h);
      p.start = p.over = view() === "month" ? under.day : grid.from + clamp(Math.floor((p.x - grid.x) / grid.cw), 0, grid.n - 1);
      return "move";
    }
    if (p.touch) return Math.abs(dx) > Math.abs(dy) ? "swipe" : view() === "month" ? "none" : "scroll";
    if (hit.slot === undefined) return "none";
    p.a = p.b = Math.floor(minuteAt(p.y) / 15) * 15;
    return "range";
  }
  // A click or tap on something: choose it.  A second tap of a finger on the same thing goes on.
  function tap(hit, y, finger = false) {
    if (hit.turn) mini = addMonths(mini, hit.turn);
    else if (hit.more !== undefined) go(hit.more, "day");
    else if (hit.occ) {
      sel = hit.occ;
      cur = clamp(hit.on ?? sel.day, ...range());
    } else if (hit.slot !== undefined || hit.strip !== undefined) {
      const day = hit.slot ?? hit.strip, min = hit.slot === undefined ? minute : clamp(Math.floor(minuteAt(y) / 30) * 30, 0, 1410), again = finger && !sel && day === cur && min === minute;
      sel = null;
      [cur, minute] = [day, min];
      if (hit.strip !== undefined && finger) return void create(day, null);
      if (again) create();
    } else {
      const again = finger && !sel && hit.day === cur && view() === "month";
      sel = null;
      cur = hit.day;
      if (again) setView("day");
    }
    show();
  }

  // ---- the list
  const list = List([], {
    render: ({ ev, day, head }) => h("div.cal-line", h("span", head ? h("b", dateText(day, { year: Math.abs(day - today()) > 300 })) : ""), h("span", isAllDay(ev) ? "All day" : time(ev.time)), h("span", ev.title, ev.where && `, ${ev.where}`)),
    onselect: (o) => {
      sel = { ev: o.ev, day: o.day };
      cur = o.day;
      say();
    },
    onopen: () => edit(), oncontext: (e, o) => o && popup(itemMenu(), e),
  });
  list.classList.add("cal-list");
  let before = -1;
  list.list.addEventListener("pointerdown", () => (before = list.index), true);
  list.list.addEventListener("click", (e) => e.pointerType === "touch" && before === list.index && list.item && edit());
  const found = h("div.label", { style: { flex: 1 } }), finding = h("div.row", { hidden: true, style: { padding: "4px 8px", flex: "none" } }, found, Button("Show All", () => find("")));
  let from = cur; // the first day of the list
  function fillList() {
    let items;
    if (words) {
      items = book.events.filter((ev) => matches(ev, words)).map((ev) => ({ ev, day: ev.repeat ? nextDay(ev, today()) ?? fromIso(ev.date) : fromIso(ev.date) })).sort(inOrder);
      found.textContent = `${items.length || "No"} appointment${items.length === 1 ? "" : "s"} with “${words}”`;
    } else items = occurrences(book.events, from, from + 365).slice(0, 1000);
    finding.hidden = !words;
    list.setItems(items.map((o, i) => ({ ...o, head: !i || items[i - 1].day !== o.day })));
    const i = list.items.findIndex(isSel);
    if (i >= 0) list.select(i, false);
  }

  // ---- what the window says
  const title = h("div.cal-title"), status = h("div.status"), tabs = Object.fromEntries([["day", "Day"], ["week", "Week"], ["month", "Month"], ["list", "List"]].map(([k, s]) => [k, Button(s, () => setView(k))]));
  function say() {
    const { y, m } = parts(cur), [a, b] = range();
    title.textContent = view() === "month" ? `${MONTHS[m - 1]} ${y}` : view() === "week" ? `${dateText(a, { year: parts(a).y !== parts(b).y }).slice(5)} – ${dateText(b).slice(5)}`
      : view() === "day" ? dateText(cur, { long: stage.clientWidth > 420 }) : words ? "Found" : `From ${dateText(from)}`;
    if (sel) {
      const { ev, day } = sel, end = isAllDay(ev) ? day + (ev.days || 1) - 1 : ev.time + ev.mins;
      const when = isAllDay(ev) ? dateText(day, { year: false }) + (end > day ? ` – ${dateText(end, { year: false })}` : "") : `${dateText(day, { year: false })}, ${time(ev.time)}${ev.mins ? ` – ${time(end)}` : ""}`;
      status.textContent = [ev.title, when, ev.where, repeatText(ev)].filter(Boolean).join("  ·  ");
    } else {
      const n = occurrences(book.events, cur, cur).length;
      status.textContent = view() === "list" ? (list.items.length ? `${list.items.length} appointment${list.items.length === 1 ? "" : "s"}` : words ? "" : "Nothing in the year from this day") : `${dateText(cur)}  ·  ${n || "no"} appointment${n === 1 ? "" : "s"}`;
    }
  }
  function show() {
    const inList = view() === "list";
    for (const [k, b] of Object.entries(tabs)) b.selected = k === view();
    stage.hidden = inList;
    bar.hidden = inList || view() === "month";
    list.hidden = !inList;
    if (inList) fillList();
    else finding.hidden = true;
    say();
    soon(stage);
  }
  function setView(v) {
    if (v !== vars.view.value) {
      vars.view.value = v;
      if (v === "list") from = cur;
      else words = "";
    }
    app.set({ view: v });
    show();
  }
  function go(day, v = view()) {
    cur = mini = from = day;
    sel = null;
    setView(v);
  }
  const turn = (n) => go(view() === "day" ? cur + n : view() === "week" ? cur + 7 * n : addMonths(view() === "list" ? from : cur, n));
  const seeMinute = (m) => {
    if (!grid) return;
    const y = (m / 60) * HOUR;
    if (y < scroll) scroll = y - 8;
    else if (y + HOUR / 2 > scroll + grid.h) scroll = y + HOUR / 2 - grid.h + 8;
  };
  function find(s) {
    words = s.trim();
    sel = null;
    if (words) vars.view.value = "list";
    show();
  }

  // ---- changing things
  const options = () => ({ h24: vars.h24.value, first: first() });
  // Keep what was chosen chosen, if it is still there.
  function reselect(id, day) {
    const ev = book.events.find((e) => e.id === id);
    sel = ev && startsOn(ev, day) ? { ev, day } : null;
  }
  async function put(o, changed, verb) {
    const which = o.ev.repeat ? await askWhich(verb) : "all";
    if (!which) return false;
    if (!book.events.includes(o.ev)) return false; // it went away meanwhile
    const had = new Set(book.events.map((e) => e.id)), events = replace(book.events, o, changed, which);
    sel = null;
    store.change(events);
    if (changed) {
      const day = fromIso(changed.date), now = events.find((e) => !had.has(e.id)) || events.find((e) => e.id === o.ev.id);
      cur = mini = day;
      reselect(now.id, day);
      if (now.time !== o.ev.time || now.date !== o.ev.date || now.remind !== o.ev.remind) store.lateBell(now);
    }
    show();
    return true;
  }
  async function create(day = cur, min = view() === "month" || view() === "list" ? 540 : minute, mins = 60) {
    const whole = min === null, ev = { id: newId(), title: "", date: iso(day), time: min, ...(whole ? { days: 1 } : { mins }), where: "", notes: "", kind: "", remind: whole ? null : vars.remind.value, repeat: null };
    const got = await askEvent({ ev, day }, { ...options(), isNew: true });
    if (!got) return;
    settle(got);
    store.change([...book.events, got]);
    store.lateBell(got);
    cur = mini = fromIso(got.date);
    if (from > cur) from = cur;
    reselect(got.id, cur);
    if (got.time !== null) seeMinute(got.time);
    show();
  }
  async function edit(o = sel) {
    if (!o) return;
    const got = await askEvent(o, options());
    if (got === "delete") await remove(o);
    else if (got) await put(o, got, "Change");
  }
  async function remove(o = sel) {
    if (o) await put(o, null, "Delete");
  }
  function duplicate() {
    if (!sel) return;
    const { skip, uid, ...ev } = structuredClone(sel.ev), day = sel.day;
    Object.assign(ev, { id: newId(), date: iso(day), repeat: null });
    store.change([...book.events, ev]);
    reselect(ev.id, day);
    show();
  }
  const itemMenu = () => [{ label: "Open…", command: () => edit() }, { label: "Duplicate", command: duplicate }, "-", { label: "Delete", command: () => remove() }];

  // ---- files
  async function importFile(path) {
    try {
      const got = fromIcs(await fs.text(path)), all = merge(book.events, got.events);
      if (!got.events.length) return void (await alert("There are no appointments in that file."));
      store.change(all.events);
      const s = (n) => `${n} appointment${n === 1 ? "" : "s"}`;
      await alert([`${s(all.added)} added${all.renewed ? `, ${all.renewed} renewed` : ""}.`, got.odd && `${s(got.odd)} repeated in a way this calendar can't, so only the first of each is here.`].filter(Boolean).join("\n\n"));
    } catch (err) {
      await alert(`Could not import “${fs.base(path)}”.\n\n${err.message}`, { icon: "stop" });
    }
  }
  const importAny = async () => {
    const path = await openFile({ title: "Import a Calendar", exts: [".ics"] });
    if (path) importFile(path);
  };
  const exportAll = async () => {
    const path = await saveFile({ title: "Export the Calendar", initial: "Calendar.ics" });
    if (path) await fs.write(path, toIcs(book.events)).catch((err) => alert(`Could not export.\n\n${err.message}`, { icon: "stop" }));
  };
  const askGo = async () => {
    const s = await askString("Go to which date?", { initial: dateText(cur) }), day = s && parseDate(s, today(), DAY_FIRST);
    if (day !== null && s) go(day);
    else if (s) alert("That is not a date.  Type one such as Dec 28, 12/28/2027 or tomorrow.");
  };

  // ---- reminders
  async function askSystem() {
    if (!vars.system.value) return app.set({ system: false });
    const ok = globalThis.Notification && navigator.serviceWorker && (await Notification.requestPermission()) === "granted";
    vars.system.value = !!ok;
    app.set({ system: !!ok });
    if (!ok) alert("The browser does not allow RetroUI to show notifications.  This can be changed in the browser's settings for this site.");
  }
  function showUpcoming() {
    const all = store.upcoming(), line = ([ms, o]) => `${dateText(localDay(ms), { year: false })}, ${time(minuteNow(new Date(ms)))}   ${o.ev.title}`;
    helpWindow(app, "Reminders to Come", all.length ? all.map(line).join("\n") : "No reminders in the next 60 days.", win);
  }

  const win = app.window({ title: "Calendar", width: 760, height: 560, minWidth: 300, minHeight: 260, menus: [
    ["File", [{ label: "New Appointment…", accel: "Cmd+N", command: () => create() }, "-", { label: "Import…", command: importAny }, { label: "Export…", command: exportAll },
      { label: "Save a Copy to This Device", command: () => fs.download("Calendar.ics", toIcs(book.events), "text/calendar") }, "-", { label: "Close", accel: "Cmd+W", command: () => win.close() }]],
    ["Edit", () => [{ label: "Undo", accel: "Cmd+Z", disabled: !book.past.length, command: () => store.undo() }, { label: "Redo", accel: "Cmd+Shift+Z", disabled: !book.future.length, command: () => store.redo() }, "-",
      { label: "Open Appointment…", accel: "Cmd+O", disabled: !sel, command: () => edit() }, { label: "Duplicate", accel: "Cmd+D", disabled: !sel, command: duplicate }, { label: "Delete", disabled: !sel, command: () => remove() }, "-",
      { label: "Find…", accel: "Cmd+F", command: async () => {
        const s = await askString("Find appointments with:", { initial: words });
        if (s !== null) find(s);
      } }]],
    ["View", [...Object.entries({ day: "Day", week: "Week", month: "Month", list: "List" }).map(([k, s], i) => ({ label: s, radio: vars.view, value: k, accel: `Cmd+${i + 1}`, command: () => {
      if (k === "list") from = cur;
      else words = "";
      setView(k);
    } })), "-", { label: "Today", accel: "Cmd+T", command: () => goToday() }, { label: "Go to Date…", accel: "Cmd+G", command: askGo }, "-",
      { label: "Week Starts on Monday", check: vars.monday, command: () => (app.set({ monday: vars.monday.value }), show()) },
      { label: "24-Hour Time", check: vars.h24, command: () => (app.set({ h24: vars.h24.value }), show()) }]],
    ["Reminders", [{ label: "Reminders to Come…", command: showUpcoming }, "-",
      { label: "For New Appointments", menu: BELLS.map((b) => ({ label: remindText(b), radio: vars.remind, value: b, command: () => app.set({ remind: b ?? "none" }) })) },
      { label: "Sound", menu: store.SOUNDS.map(([k, s]) => ({ label: s, radio: vars.sound, value: k, command: () => {
        app.set({ sound: k });
        store.tryBell();
      } })) }, { label: "System Notifications", check: vars.system, command: askSystem }]],
    ["Help", [{ label: "Calendar Help", command: () => helpWindow(app, "Calendar Help", HELP, win) }]],
  ] }, h("div.row.cal-bar", Button("◂", () => turn(-1), { tip: "Before", width: 36 }), Button("Today", () => goToday()), Button("▸", () => turn(1), { tip: "Next", width: 36 }), title, Object.values(tabs), Button("New…", () => create())),
  finding, h("div.cal-main", stage, bar, list), status);
  // After a tap browsers play a click of the mouse at the same place, which would take
  // the keyboard away from a form that has just opened there.
  for (const el of [stage, win.body.firstChild]) el.addEventListener("touchend", (e) => e.cancelable && e.preventDefault());
  const goToday = () => {
    minute = Math.min(1410, Math.floor(minuteNow() / 30) * 30);
    go(today());
    seeMinute(minute);
  };
  win.onkey = (e, typing) => {
    if (typing || e.metaKey || e.ctrlKey || e.altKey) return;
    const step = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key], key = e.key.toLowerCase();
    const letters = { d: () => setView("day"), w: () => setView("week"), m: () => setView("month"), l: () => setView("list"), t: goToday, n: () => create(), g: askGo };
    if (step && view() !== "list") {
      const [dx, dy] = step;
      sel = null;
      if (view() === "month") cur += dx + 7 * dy;
      else {
        cur += dx;
        minute = clamp(minute + 30 * dy, 0, 1410);
        seeMinute(minute);
      }
      mini = cur;
      show();
    } else if (e.key === "PageUp" || e.key === "PageDown") turn(e.key === "PageUp" ? -1 : 1);
    else if (e.key === "Tab" && view() !== "list" && e.target === win.el) {
      const all = occurrences(book.events, cur, cur), i = all.findIndex(isSel);
      if (!all.length) return;
      sel = all[(i + (e.shiftKey ? (i < 0 ? 0 : -1) : 1) + all.length) % all.length];
      if (!isAllDay(sel.ev)) seeMinute(sel.ev.time);
      show();
    } else if (e.key === "Enter") sel ? edit() : create();
    else if (e.key === "Delete" || e.key === "Backspace") remove();
    else if (e.key === "Escape" && (sel || words)) find("");
    else if (letters[key] && !e.repeat) letters[key]();
    else return;
    e.preventDefault();
  };
  win.onresize = () => soon(stage);
  store.view.show = (id, day) => {
    go(day);
    reselect(id, day);
    if (sel && !isAllDay(sel.ev)) seeMinute(sel.ev.time);
    show();
  };
  app.onEnd(() => (store.view.show = null));
  app.onEnd(store.onBook(() => {
    if (sel) reselect(sel.ev.id, sel.day);
    show();
  }));
  app.onTheme(() => show());
  // the line of the present, and a new day
  let day0 = today();
  app.every(30000, () => {
    if (today() !== day0) {
      if (cur === day0) go(today());
      day0 = today();
    }
    soon(stage);
  });
  show();
  if (extra?.show) store.view.show(...extra.show);
  if (file) importFile(file);
}
