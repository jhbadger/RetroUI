// Clock: eleven faces, alarms and a timer.
import * as config from "../config.js";
import { sound } from "../sound.js";
import { Button, Check, Field, Label, List, Stage, Var, h, row, soon, spring } from "../ui.js";
import { alert, dialog } from "../dialogs.js";
import { Choice } from "./common.js";
import { STYLES, format_alarm_time, moment } from "./clock-faces.js";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const SOUNDS = [["bell", "Alarm Bell"], ["beeper", "Digital Beeper"], ["chime", "Chimes"], ["buzzer", "Buzzer"], ["cuckoo", "Cuckoo"], ["silent", "Silent (flash only)"]];
const SNOOZES = [1, 5, 10, 15, 20, 30];

// Read a time typed by a person: "7:05", "7.05 pm", "1930", "7 am".  Gives "HH:MM" or null.
export function parseTime(text) {
  const m = /^(\d{1,2})(?:[:.]?(\d\d))?\s*([ap]?)m?$/.exec(text.trim().toLowerCase());
  if (!m) return null;
  let hr = +m[1];
  const min = +(m[2] || 0);
  if (m[3]) {
    if (hr < 1 || hr > 12) return null;
    hr = (hr % 12) + (m[3] === "p" ? 12 : 0);
  }
  return hr < 24 && min < 60 ? `${String(hr).padStart(2, "0")}:${String(min).padStart(2, "0")}` : null;
}
const daysText = (d) => {
  const s = [...d].sort().join("");
  return { "": "Once", "0123456": "Every day", "01234": "Weekdays", "56": "Weekends" }[s] ?? [...d].sort().map((i) => DAYS[i]).join(" ");
};
// When an alarm will next ring, as a time in milliseconds, or null.
export function nextFire(a, now) {
  if (!a.enabled) return null;
  if (a.snoozed > now) return a.snoozed;
  if (a.kind === "timer") return a.due >= now - 1000 ? a.due : null;
  const [hr, min] = a.time.split(":").map(Number);
  for (let i = 0; i < 8; i++) {
    const d = new Date(now);
    d.setDate(d.getDate() + i);
    d.setHours(hr, min, 0, 0);
    if (+d > now && (!a.days.length || a.days.includes((d.getDay() + 6) % 7))) return +d;
  }
  return null;
}
export function isDue(a, now) {
  if (!a.enabled) return false;
  if (a.snoozed) return now >= a.snoozed;
  if (a.kind === "timer") return now >= a.due;
  const d = new Date(now), m = moment(d);
  return m.hm === a.time && a.last !== d.toDateString() + m.hm && (!a.days.length || a.days.includes((d.getDay() + 6) % 7));
}

export default function clock(app) {
  const vars = {}, KEYS = { style: "led", h24: false, seconds: false, date: true, chime: false };
  for (const [k, v] of Object.entries(KEYS)) {
    vars[k] = new Var(app.get(k, v));
    vars[k].watch((x) => app.set({ [k]: x }));
  }
  let alarms = config.get("clock_alarms", []), ringing = null, waiting = [], playing = null, next = null, lastSecond = -1, listWin = null, note = "";
  const face = () => STYLES.find((s) => s.key === vars.style.value) || STYLES[0], t0 = performance.now();
  app.aboutText = "Eleven clock styles and alarms with sounds, snooze, repeat days and a countdown timer.  Alarms ring while the clock is open.";
  const save = () => {
    config.set({ clock_alarms: alarms });
    next = alarms.map((a) => [nextFire(a, Date.now()), a]).filter((x) => x[0]).sort((a, b) => a[0] - b[0])[0] || null;
    listWin?.refresh();
    status();
    soon(stage);
  };

  const stage = Stage((c) => {
    const t = (performance.now() - t0) / 1000;
    face().draw(c, { now: moment(new Date()), h24: vars.h24.value, seconds: vars.seconds.value, date: vars.date.value, next_alarm: next && moment(new Date(next[0])),
      any_alarm: alarms.some((a) => a.enabled), ringing: !!ringing, t, colon: true, flash: !!ringing && Math.floor(t * 3) % 2 === 0 });
  }, { width: 10, height: 10 });
  const say = h("div.label"), snoozeBtn = Button("Snooze", snooze), banner = h("div.row", { style: { display: "none" } }, say, spring(), snoozeBtn, Button("Stop", () => stop(), { isDefault: true }));
  const line = h("div.label.small");

  function status() {
    if (ringing) return (line.textContent = "\u00a0");
    if (note) return (line.textContent = note);
    if (!next) return (line.textContent = "No alarms set.  Alarm ▸ New Alarm… or Set Timer…");
    const [when, a] = next, mins = Math.floor((when - Date.now()) / 60000), hr = Math.floor(mins / 60), d = new Date(when);
    line.textContent = `Next: ${a.kind === "timer" ? d.toLocaleTimeString() : `${DAYS[(d.getDay() + 6) % 7]} ${format_alarm_time(moment(d).hm, vars.h24.value)}`}${a.label ? `, ${a.label}` : ""}, in ${hr ? `${hr} h ${mins % 60} min` : mins ? `${mins} min` : "less than a minute"}`;
  }
  function start(a) {
    ringing = { a, at: Date.now() };
    const when = a.kind === "timer" ? moment(new Date()).hm : a.time;
    say.textContent = `${format_alarm_time(when, vars.h24.value)}: ${a.label || (a.kind === "timer" ? "Timer" : "Alarm")}`;
    snoozeBtn.text = `Snooze ${a.snooze} min`;
    banner.style.display = "";
    win.activate();
    status();
  }
  function stop(missed = false) {
    if (!ringing) return;
    const { a } = ringing;
    ringing = null;
    playing?.stop();
    playing = null;
    banner.style.display = "none";
    note = missed ? `Missed: ${a.label || "alarm"}` : "";
    save();
    if (waiting.length) start(waiting.shift());
  }
  function snooze() {
    if (!ringing) return;
    const { a } = ringing;
    a.snoozed = Date.now() + 60000 * a.snooze;
    a.enabled = true;
    if (!alarms.includes(a)) alarms.push(a);
    stop();
    note = `Snoozed until ${format_alarm_time(moment(new Date(a.snoozed)).hm, vars.h24.value)}`;
    status();
  }
  function tick() {
    const now = new Date();
    if (now.getSeconds() !== lastSecond) {
      lastSecond = now.getSeconds();
      const due = alarms.filter((a) => isDue(a, +now));
      for (const a of due) {
        a.last = now.toDateString() + moment(now).hm;
        a.snoozed = null;
        if (!a.days.length || a.kind === "timer") a.enabled = false;
        ringing ? waiting.push(a) : start(a);
      }
      if (due.length) {
        alarms = alarms.filter((a) => a.kind !== "timer" || a.enabled);
        save();
      }
      if (vars.chime.value && !now.getMinutes() && !now.getSeconds() && !ringing) sound("strike", now.getHours() % 12 || 12);
      if (lastSecond === 0) note = "";
      status();
      soon(stage);
    }
    if (ringing) {
      if (Date.now() - ringing.at > 120000) stop(true);
      else if (ringing.a.sound !== "silent" && !playing?.playing) playing = sound(ringing.a.sound);
    }
    if (ringing || face().group === "analog" || face().moving) soon(stage);
  }
  app.every(50, tick);
  app.onEnd(() => playing?.stop());

  async function askAlarm(a) {
    const time = Field(format_alarm_time(a?.time || "07:00", vars.h24.value), { size: 10 }), label = Field(a?.label || "", { size: 24 }), why = h("div.label.small", "\u00a0");
    const days = DAYS.map((d, i) => Check(d, !!a?.days.includes(i)));
    let snd = a?.sound || "bell", snz = a?.snooze || 5, heard = null, when = null;
    const preset = (l, ds) => Button(l, () => days.forEach((c, i) => (c.checked = ds.includes(i))));
    const got = await dialog(h("div.col", h("div.form", Label("Time:"), time, Label("Label:"), label, Label("Repeat:"), h("div.row.wrap", { style: { maxWidth: "300px" } }, days),
      h("span"), row(preset("Once", []), preset("Weekdays", [0, 1, 2, 3, 4]), preset("Every Day", [0, 1, 2, 3, 4, 5, 6])),
      Label("Sound:"), row(Choice(SOUNDS, snd, (v) => (snd = v)), Button("Try", () => {
        heard?.stop();
        heard = sound(snd);
      })), Label("Snooze:"), Choice(SNOOZES.map((n) => [n, `${n} minute${n === 1 ? "" : "s"}`]), snz, (v) => (snz = v))), why),
    { title: a ? "Edit Alarm" : "New Alarm", buttons: ["Cancel", "OK"], focus: time, check(b) {
      if (b !== "OK") return true;
      when = parseTime(time.value);
      why.textContent = when ? "" : "Type a time such as 7:30 or 7:30 pm.";
      return !!when;
    } });
    heard?.stop();
    if (got !== "OK") return null;
    return { kind: "alarm", time: when, label: label.value.trim(), days: days.flatMap((c, i) => (c.checked ? [i] : [])), sound: snd, snooze: snz, enabled: true, last: "", snoozed: null };
  }
  const newAlarm = async () => {
    const a = await askAlarm();
    if (a) {
      alarms.push(a);
      save();
    }
  };
  async function newTimer() {
    const mins = Field("5", { size: 6 }), label = Field("Timer", { size: 20 });
    let snd = "bell";
    const got = await dialog(h("div.form", Label("Minutes:"), row(mins, [1, 5, 10, 15, 30, 60].map((n) => Button(n, () => (mins.value = n), { minWidth: 24 }))), Label("Label:"), label, Label("Sound:"), Choice(SOUNDS, snd, (v) => (snd = v))),
      { title: "Set Timer", buttons: ["Cancel", "Start"], focus: mins, check: (b) => b === "Cancel" || +mins.value > 0 });
    if (got !== "Start") return;
    alarms.push({ kind: "timer", due: Date.now() + 60000 * +mins.value, time: "", label: label.value.trim(), days: [], sound: snd, snooze: 5, enabled: true, last: "", snoozed: null });
    save();
  }
  function showAlarms() {
    if (listWin && !listWin.closed) return listWin.activate();
    const describe = (a) => (a.enabled ? "✓ " : "\u2003 ") + (a.kind === "timer" ? `Timer  ${new Date(a.due).toLocaleTimeString()}  ${a.label}` : `${format_alarm_time(a.time, vars.h24.value)}  ${daysText(a.days)}${a.label ? "  " + a.label : ""}`);
    const list = List([], { render: describe, onopen: () => edit() });
    const pick = (fn) => () => list.item && fn(list.item);
    const edit = pick(async (a) => {
      if (a.kind === "timer") return alert("A timer can be deleted, but not changed.");
      const b = await askAlarm(a);
      if (b) Object.assign(a, b);
      save();
    });
    listWin = app.window({ title: "Alarms", width: 380, height: 260, owner: win }, h("div.col.pad.fill", list, row(Button("New…", newAlarm), Button("Edit…", edit), Button("On/Off", pick((a) => {
      a.enabled = !a.enabled;
      save();
    })), Button("Delete", pick((a) => {
      alarms.splice(alarms.indexOf(a), 1);
      save();
    })))));
    listWin.refresh = () => !listWin.closed && list.setItems(alarms, true);
    listWin.refresh();
  }
  const setStyle = () => {
    const s = face();
    s.reset?.();
    stage.size(...s.size);
    stage.style.zoom = Math.min(1, (innerWidth - 40) / s.size[0]);
    win.title = `Clock: ${s.title}`;
    soon(stage);
  };
  const again = () => {
    listWin?.refresh();
    status();
    soon(stage);
  };
  const styleItem = (s) => ({ label: `${s.group === "digital" ? "Digital" : "Analog"}: ${s.title}`, radio: vars.style, value: s.key, command: setStyle });
  const win = app.window({ title: "Clock", resizable: false, pad: 8, menus: [
    ["Clock", [...STYLES.filter((s) => s.group === "digital").map(styleItem), "-", ...STYLES.filter((s) => s.group === "analog").map(styleItem), "-",
      { label: "24-Hour Time", check: vars.h24, command: again }, { label: "Show Seconds", check: vars.seconds, command: again }, { label: "Show Date", check: vars.date, command: again }, { label: "Hourly Chime", check: vars.chime }]],
    ["Alarm", [{ label: "Alarms…", accel: "Cmd+L", command: showAlarms }, { label: "New Alarm…", accel: "Cmd+N", command: newAlarm }, { label: "Set Timer…", accel: "Cmd+T", command: newTimer }, "-",
      { label: "Snooze", command: snooze }, { label: "Stop Alarm", command: () => stop() }, "-",
      { label: "Try a Sound", menu: [...SOUNDS.filter((s) => s[0] !== "silent").map(([k, l]) => ({ label: l, command: () => {
        playing?.stop();
        playing = sound(k);
      } })), { label: "Strike the Hour", command: () => (playing = sound("strike", 3)) }, "-", { label: "Stop Sound", command: () => playing?.stop() }] }]],
  ] }, h("div.col", h("div.sideways", stage), banner, line));
  win.onkey = (e) => {
    if (e.key === "Escape") stop();
    else if (e.key === " " && ringing) snooze();
  };
  setStyle();
  save();
}
