// Desktop Buddy: a little friend who walks about the desktop.  After demo_buddy.py.
import * as fs from "../fs.js";
import { beep } from "../sound.js";
import { Var, clamp, h } from "../ui.js";
import { popup } from "../menus.js";
import { alert, askString } from "../dialogs.js";
import { area } from "../windows.js";
import { ACROSS, CHARACTERS } from "./buddy-data.js";

const DURATIONS = { idle: [2500, 6000], rest: [4000, 9000], walk: [2500, 7500], run: [1200, 3000], fidget: [2500, 5000], wave: [1800, 3200], yawn: [2400, 3200], jump: null, show: [3000, 5000], sleep: [25000, 70000], happy: [1800, 2600], munch: [2600, 3500] };
const WEIGHTS = { idle: 16, walk: 34, run: 6, fidget: 14, wave: 6, yawn: 6, jump: 6, show: 8, rest: 8 }, SPEEDS = { walk: 14, run: 44 }, FOLLOWING = ["idle", "walk", "run", "fidget", "rest", "wave", "show", "yawn"];
const either = ([a, b]) => a + Math.floor(Math.random() * (b - a + 1)), one = (l) => l[Math.floor(Math.random() * l.length)], side = () => (Math.random() < 0.5 ? 1 : -1);
const NUDGES = ["Rest your eyes: look at something far away for 20 seconds.", "Time for a sip of water!", "Stretch your shoulders and roll your neck.", "Blink a few times. Your eyes will thank you.", "Stand up and walk around for a minute.", "Sit up straight and unclench your jaw."];

// ---- when to remind
const UNIT = { h: 3600, m: 60, s: 1 }, HOW = "Say when: for example  10 stand up  or  15:30 meeting.";
export const clock = (ms) => new Date(ms).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
export function span(sec) {
  sec = Math.round(sec);
  const s = (n, w) => `${n} ${w}${n === 1 ? "" : "s"}`;
  if (sec < 60 || (sec < 120 && sec % 60)) return s(sec, "second");
  const min = Math.round(sec / 60), hr = Math.floor(min / 60);
  return [hr && s(hr, "hour"), min % 60 && s(min % 60, "minute")].filter(Boolean).join(" ");
}
// {due, message, when} from "10 stand up", "1h30 call mum", "90s tea" or "3pm lunch"
export function parseReminder(text, now = Date.now()) {
  const s = (text || "").replace(/^\s*(in|at)\s+/i, "").trim(), words = (t) => t.replace(/^[\s:,-]+/, "").replace(/^(to|that)\s+/i, "").trim() || "Time's up!";
  const at = /^(\d{1,2}):(\d{2})\s*(am|pm)?(?![a-z0-9])/i.exec(s) || /^(\d{1,2})()\s*(am|pm)(?![a-z])/i.exec(s);
  if (at) {
    let hour = +at[1];
    const min = +at[2] || 0, half = at[3]?.toLowerCase();
    if (half && (hour < 1 || hour > 12)) throw new Error("That hour doesn't look right.");
    if (half) hour = (hour % 12) + (half === "pm" ? 12 : 0);
    if (hour > 23 || min > 59) throw new Error("That time doesn't look right.");
    const due = new Date(now);
    due.setHours(hour, min, 0, 0);
    if (due <= now) due.setDate(due.getDate() + 1);
    return { due: +due, message: words(s.slice(at[0].length)), when: "at " + clock(due) };
  }
  const number = /\s*(\d+(?:\.\d+)?)\s*(hours?|hrs?|h|minutes?|mins?|m|seconds?|secs?|s)?(?![a-z])/iy;
  let total = 0, pos = 0, last = "";
  for (;;) {
    number.lastIndex = pos;
    const m = number.exec(s);
    if (!m) break;
    // a bare number is minutes, or the next unit down, and ends the time
    const unit = m[2]?.[0].toLowerCase(), k = unit ? UNIT[unit] : { "": 60, h: 60, m: 1 }[last];
    if (!k) break;
    total += +m[1] * k;
    pos = number.lastIndex;
    if (!unit) break;
    last = unit;
  }
  if (!total) throw new Error(HOW);
  if (total > 7 * 86400) throw new Error("That is too far ahead (a week at most).");
  return { due: now + total * 1000, message: words(s.slice(pos)), when: "in " + span(total) };
}

export default async function buddy(app) {
  app.staysOpen = true;
  app.again = () => leaving || (enter("wave"), remark("idle", 1, 3500));
  let key = app.get("character", "kitten"), size = app.get("size", 0), floor = app.get("floor"), shown = "", drag = null, pointer = null, nextNudge = 0, order = [], hour = new Date().getHours(), pomo = null, leaving = false;
  const pic = h("canvas.buddy", { role: "img", ariaLabel: "Desktop buddy" }), bubble = h("div.buddy-bubble", { hidden: true }), layer = h("div.buddy-layer", pic, bubble), sheets = {};
  document.getElementById("windows").append(layer);
  const file = "/Documents/.reminders.json";
  let reminders = fs.exists(file) ? await fs.text(file).then(JSON.parse).catch(() => []) : [];
  const keep = () => fs.write(file, JSON.stringify(reminders));

  // ---- what it is doing, and where
  const b = { x: 0, facing: side(), state: "idle", t: 0, dur: 0, follow: app.get("follow", false), followLeft: 0, chatty: app.get("chatty", true), speech: null, gap: either([8000, 20000]), alone: 0, held: false, top: 0 };
  const char = () => CHARACTERS[key], scale = () => Math.max(1, char().scale + size), W = () => char().w * scale(), H = () => char().h * scale(), edge = () => Math.max(0, area().w - W()), ground = () => clamp(floor ?? area().h, H(), area().h);
  const top = () => (b.held ? b.top : ground() - H()), anim = (s = b.state) => char().anims[s] || char().anims.idle, length = (s) => anim(s).reduce((n, f) => n + f[2], 0);
  function enter(state, dur) {
    b.state = state;
    b.t = 0;
    b.dur = dur ?? (DURATIONS[state] ? either(DURATIONS[state]) : length(state));
    if (SPEEDS[state]) b.facing = b.x < edge() * 0.12 ? 1 : b.x > edge() * 0.88 ? -1 : side();
  }
  const say = (text, ms = 2200 + 55 * text.length, sticky = false) => (b.speech = { text, left: ms, sticky });
  const remark = (when, chance = 1, ms) => char().lines[when] && Math.random() < chance && say(one(char().lines[when]), ms), following = () => b.follow || b.followLeft > 0;
  function next() {
    const was = b.state;
    if (following()) return "idle";
    if (was === "yawn") return Math.random() < 0.5 ? "sleep" : "idle";
    if (["sleep", "jump", "happy", "alert"].includes(was)) return "idle";
    if (was === "munch") return "happy";
    const w = { ...WEIGHTS };
    if (was !== "idle") {
      delete w[was];
      w.idle = 30;
    }
    if (b.alone > 180000 && w.yawn) w.yawn *= 4; // nobody about: it gets sleepy
    const names = Object.keys(w).filter((n) => char().anims[n]);
    let pick = Math.random() * names.reduce((n, k) => n + w[k], 0);
    return names.find((n) => (pick -= w[n]) <= 0) || "idle";
  }
  function step(ms) {
    b.x += (b.facing * SPEEDS[b.state] * scale() * ms) / 1000;
    if (b.x <= 0 || b.x >= edge()) {
      b.x = clamp(b.x, 0, edge());
      b.facing = -b.facing;
    }
  }
  function chase(ms) {
    const gap = pointer[0] - W() / 2 - b.x, moving = !!SPEEDS[b.state];
    if (Math.abs(gap) < W() * (moving ? 0.5 : 1)) {
      if (moving) enter("idle", 1500);
      b.facing = gap > 0 ? 1 : -1;
      return;
    }
    const want = Math.abs(gap) > W() * 4 ? "run" : "walk";
    if (b.state !== want) enter(want, Infinity);
    b.facing = gap > 0 ? 1 : -1;
    b.dur = Infinity;
    step(ms);
  }
  function tick(ms) {
    b.alone += ms;
    b.gap -= ms;
    b.followLeft = Math.max(0, b.followLeft - ms);
    if (b.speech && !b.speech.sticky && (b.speech.left -= ms) <= 0) b.speech = null;
    if (b.held) return;
    b.t += ms;
    if (following() && pointer && FOLLOWING.includes(b.state)) chase(ms);
    else if (SPEEDS[b.state]) step(ms);
    b.x = clamp(b.x, 0, edge());
    if (b.t < b.dur) return;
    enter(next());
    if (b.chatty && !b.speech && b.gap <= 0 && ["idle", "walk", "wave", "fidget"].includes(b.state)) {
      remark("idle", 0.5);
      b.gap = either([30000, 90000]);
    }
  }
  const drawing = () => {
    const frames = anim();
    let t = b.t % length();
    const f = frames.find((s) => (t -= s[2]) < 0) || frames[0];
    return f[b.facing > 0 ? 0 : 1];
  };
  function paint() {
    const sheet = sheets[key], n = drawing(), c = char(), k = scale(), flip = c.flips && b.facing < 0, sig = [key, n, k, flip].join();
    if (!sheet?.complete || !sheet.naturalWidth) return;
    if (sig !== shown) {
      shown = sig;
      pic.width = c.w;
      pic.height = c.h;
      pic.style.width = c.w * k + "px";
      pic.style.height = c.h * k + "px";
      const g = pic.getContext("2d", { willReadFrequently: true });
      if (flip) g.setTransform(-1, 0, 0, 1, c.w, 0);
      g.drawImage(sheet, (n % ACROSS) * c.w, Math.floor(n / ACROSS) * c.h, c.w, c.h, 0, 0, c.w, c.h);
    }
    const x = Math.round(b.x), y = Math.round(top());
    pic.style.transform = `translate(${x}px, ${y}px)`;
    const s = b.speech;
    bubble.hidden = !s;
    if (!s) return;
    if (bubble.said !== s) {
      bubble.said = s;
      bubble.replaceChildren(s.text, ...(s.sticky ? [h("small", "(click the buddy to dismiss)")] : []));
    }
    const bw = bubble.offsetWidth, bh = bubble.offsetHeight;
    bubble.style.transform = `translate(${Math.round(clamp(x + W() / 2 - bw / 2, 4, Math.max(4, area().w - bw - 4)))}px, ${y - bh - 4 >= 0 ? y - bh - 4 : y + H() + 4}px)`;
  }

  // ---- things that happen to it
  const touched = () => (b.alone = 0);
  function pet() {
    touched();
    b.state === "sleep" ? remark("wake") : remark("pet", 1, 3000);
    enter("happy");
  }
  function feed() {
    touched();
    remark("treat", 1, 3500);
    enter("munch");
  }
  function play() {
    touched();
    remark("play", 1, 3000);
    if (char().play === "dance") return enter("show", 7000);
    b.followLeft = 12000;
    if (["sleep", "dangle"].includes(b.state)) enter("idle");
  }
  function notify(text, sticky = true, ms = 9000) {
    if (sticky && b.state === "alert" && b.speech?.sticky) text = b.speech.text + "\n" + text;
    b.held = false;
    enter("alert", sticky ? Infinity : ms);
    say(text, ms, sticky);
    beep();
  }
  function wear(name) {
    key = CHARACTERS[name] ? name : "kitten";
    sheets[key] ??= h("img", { src: `buddy/${key}.png`, alt: "" });
    app.set({ character: key });
    enter("wave");
    remark("idle", 1, 3500);
  }
  const nudge = (min) => {
    app.set({ nudge: min });
    nextNudge = min ? Date.now() + min * 60000 : 0;
  };
  function watch() {
    const now = Date.now(), due = reminders.filter((r) => r[0] <= now);
    if (due.length) {
      reminders = reminders.filter((r) => r[0] > now);
      keep();
      for (const [, text] of due) notify("Reminder: " + text);
    }
    if (pomo && now >= pomo.end) {
      if (pomo.work) {
        const min = ++pomo.done % 4 ? 5 : 15;
        Object.assign(pomo, { work: false, end: now + min * 60000 });
        notify(`Round ${pomo.done} done! Take a ${min} minute break.`);
      } else {
        Object.assign(pomo, { work: true, end: now + 25 * 60000 });
        notify("Break's over. Back to it: 25 minutes of focus.");
      }
    }
    if (nextNudge && now >= nextNudge) {
      nudge(app.get("nudge", 0));
      if (!order.length) order = [...NUDGES].sort(() => Math.random() - 0.5);
      notify(order.pop(), false);
    }
    const hr = new Date().getHours();
    if (hr !== hour) {
      hour = hr;
      if (app.get("chime", false)) notify(hr === 0 ? "It's midnight!" : hr === 12 ? "It's noon!" : `It's ${hr % 12 || 12} o'clock!`, false, 6000);
    }
  }
  async function remind() {
    const t = await askString("Remind you when, and of what?\n\nFor example:\n   10 stand up\n   1h30 call mum\n   15:30 team meeting", { title: "New Reminder" });
    if (!t?.trim() || app.ended) return;
    try {
      const r = parseReminder(t);
      reminders = [...reminders, [r.due, r.message]].sort((x, y) => x[0] - y[0]);
      keep();
      say(`OK! I'll remind you ${r.when}: ${r.message}`, 5000);
      enter("happy");
    } catch (e) {
      alert(e.message, { icon: "caution" });
    }
  }
  async function list() {
    if ((await alert("Reminders\n\n" + reminders.map(([t, s]) => `${clock(t)}   ${s}`).join("\n"), { buttons: ["Clear All", "OK"] })) === "Clear All") {
      reminders = [];
      keep();
    }
  }
  function goodbye() {
    if (leaving) return;
    leaving = true;
    b.held = false;
    enter("wave");
    remark("bye", 1, 1500);
    setTimeout(() => app.end(), 1300);
  }
  function menu() {
    const it = (label, command) => ({ label, command }), radio = (value, pairs, fn) => {
      const v = new Var(value);
      return pairs.map(([k, label]) => ({ label, radio: v, value: k, command: () => fn(k) }));
    }, toggle = (label, on, fn) => ({ label, check: () => on, command: () => fn(!on) }), left = pomo && Math.max(0, Math.ceil((pomo.end - Date.now()) / 1000));
    return [it("Pet", pet), it("Give a Treat", feed), it(char().play === "chase" ? "Play" : "Dance", play), it("Tell Me Something", () => remark("tell", 1, 7000)), "-",
      it("What Time Is It?", () => say(`It's ${clock(Date.now())} on ${new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}.`, 5000)), it("Remind Me…", remind), reminders.length && it(`Reminders (${reminders.length})…`, list),
      pomo ? it(`Stop Pomodoro (${pomo.work ? "Focus" : "Break"} ${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")})`, () => {
        pomo = null;
        say("Pomodoro stopped.");
      }) : it("Start Pomodoro (25 / 5)", () => {
        pomo = { work: true, end: Date.now() + 25 * 60000, done: 0 };
        say("Pomodoro started! 25 minutes of focus. I'll tell you when it's break time.", 6000);
        enter("wave");
      }), { label: "Rest and Water Nudges", menu: radio(app.get("nudge", 0), [[0, "Off"], [20, "Every 20 minutes"], [30, "Every 30 minutes"], [60, "Every hour"]], (m) => {
        nudge(m);
        say(m ? `I'll nudge you every ${m} minutes.` : "OK, no more nudges.");
      }) }, toggle("Announce the Hour", app.get("chime", false), (on) => {
        app.set({ chime: on });
        say(on ? "I'll tell you when the hour changes." : "OK, quiet on the hour.");
      }), "-", toggle("Follow My Mouse", b.follow, (on) => {
        app.set({ follow: (b.follow = on) });
        if (on) remark("play", 1, 2500);
      }), toggle("Chatty", b.chatty, (on) => app.set({ chatty: (b.chatty = on) })), it("Take a Nap", () => {
        b.speech = null;
        enter("sleep");
      }), it("Back to the Bottom", () => {
        app.set({ floor: (floor = null) });
        enter("jump");
      }), "-", { label: "Character", menu: radio(key, Object.entries(CHARACTERS).map(([k, c]) => [k, c.title]), wear) }, { label: "Size", menu: radio(size, [[-1, "Small"], [0, "Medium"], [1, "Large"]], (s) => app.set({ size: (size = s) })) }, "-", it("Goodbye", goodbye)];
  }

  // ---- the pointer: only the drawn parts of the picture count
  const place = (e) => {
    const r = layer.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top];
  };
  const solid = (e) => {
    const [x, y] = place(e), px = Math.floor((x - Math.round(b.x)) / scale()), py = Math.floor((y - Math.round(top())) / scale());
    if (px < 0 || py < 0 || px >= pic.width || py >= pic.height) return false;
    return pic.getContext("2d").getImageData(px, py, 1, 1).data[3] > 0;
  };
  const watchPointer = (e) => {
    pointer = place(e);
    if (!drag) pic.style.pointerEvents = solid(e) ? "auto" : "none";
  }, before = (e) => {
    if (!drag) pic.style.pointerEvents = solid(e) ? "auto" : "none";
  };
  addEventListener("pointermove", watchPointer, true);
  // a finger does not hover, so look before the press is given to anything
  addEventListener("touchstart", (before.touch = (e) => before(e.touches[0])), { capture: true, passive: true });
  let hold = 0;
  pic.onpointerdown = (e) => {
    if (e.button || e.ctrlKey) return;
    e.preventDefault();
    e.stopPropagation();
    const [x, y] = place(e);
    drag = { x, y, bx: b.x, top: top(), moved: false };
    pic.setPointerCapture(e.pointerId);
    hold = e.pointerType === "touch" && setTimeout(() => {
      if (drag?.moved === false) {
        drag = null;
        popup(menu(), e.clientX, e.clientY);
      }
    }, 600);
  };
  pic.onpointermove = (e) => {
    if (!drag) return;
    const [x, y] = place(e), dx = x - drag.x, dy = y - drag.y;
    if (!drag.moved && Math.abs(dx) + Math.abs(dy) > 5) {
      drag.moved = b.held = true;
      touched();
      enter("dangle", Infinity);
      remark("pickup", 0.6, 2500);
    }
    if (!drag.moved) return;
    b.x = clamp(drag.bx + dx, -W() / 2, area().w - W() / 2);
    b.top = clamp(drag.top + dy, 0, area().h - H() / 2);
  };
  pic.onpointerup = pic.onpointercancel = () => {
    clearTimeout(hold);
    const was = drag;
    drag = null;
    if (!was) return;
    if (was.moved) {
      floor = Math.round(b.top + H());
      if (floor >= area().h - 4) floor = null;
      app.set({ floor });
      b.held = false;
      enter("jump");
      remark("drop", 0.5, 2500);
    } else if (b.state === "alert") {
      b.speech = null;
      touched();
      enter("happy");
    } else pet();
  };
  pic.oncontextmenu = (e) => {
    e.preventDefault();
    e.stopPropagation();
    drag = null;
    popup(menu(), e);
  };

  b.x = Math.random() * edge();
  wear(key);
  nudge(app.get("nudge", 0));
  let last = performance.now();
  app.every(40, () => {
    const now = performance.now();
    if (!document.hidden) tick(Math.min(250, now - last));
    last = now;
    paint();
  });
  app.every(1000, watch);
  app.onEnd(() => {
    layer.remove();
    removeEventListener("pointermove", watchPointer, true);
    removeEventListener("touchstart", before.touch, true);
  });
}
