// Radio Theatre's player: the strip at the bottom of its window.  It plays a list of
// broadcasts one after another, and remembers where one was in each.
import { Button, Label, Slider, h } from "../ui.js";
import { clock, coverOf, dateText, keyOf, remember, soundOf } from "./radio-core.js";

const SPEEDS = [0.8, 1, 1.15, 1.3, 1.5, 1.75, 2], SLEEP = [15, 30, 45, 60, 90], MOST = 3000;

// onchange() when what is playing, or what has been heard, is another; say(text) for the
// status line.
export function Player(app, { onchange, say }) {
  const audio = new Audio();
  audio.preload = "metadata";
  let queue = [], pos = -1, now = null, saved = 0, moved = 0, tries = 0, begun = false, startedAt = 0, sleepAt = 0, sleepTimer = 0, lastOne = false, closed = false;
  // key: seconds in, or -1 for one heard to the end
  let places = app.get("places", {});

  const title = Label("Nothing is playing", { className: "label title-font clip" }), sub = Label("", { className: "label small clip" });
  const b = (text, fn, tip, width = 34) => Button(text, fn, { minWidth: width, tip });
  const main = b("▶", () => toggle(), "Play or pause (Space)", 44), at = Label("", { className: "label small radio-time" }), len = Label("", { className: "label small radio-time" });
  const buttons = [b("◀◀", () => step(-1), "The one before"), b("−15", () => skip(-15), "Back 15 seconds"), main, b("+30", () => skip(30), "On 30 seconds"), b("▶▶", () => step(1), "The next one")];
  const seek = Slider({ min: 0, max: 1, value: 0, step: 5, page: 60, onchange: (v) => {
    if (!now) return;
    moved = Date.now();
    at.textContent = clock(v);
    audio.currentTime = v;
  } });
  const volume = Slider({ min: 0, max: 100, value: app.get("volume", 90), step: 5, page: 10, onchange: (v) => {
    audio.volume = v / 100;
    app.set({ volume: v });
  } });
  audio.volume = volume.value / 100;
  const el = h("div.radio-strip", h("div.radio-now", title, sub), h("div.row.radio-keys", ...buttons), h("div.row.radio-seek", at, h("div.slider-box", seek), len), h("div.row.radio-volume", Label("Vol", { className: "label small" }), h("div.slider-box", volume)));

  function show() {
    title.textContent = now ? now.title : "Nothing is playing";
    sub.textContent = now ? [now.series, dateText(now.date)].filter(Boolean).join("  •  ") : "Choose a series, and then an episode.";
    const run = !!now && !audio.paused;
    main.text = run ? "❚❚" : "▶";
    for (const x of buttons) x.disabled = !now;
    if ("mediaSession" in navigator) navigator.mediaSession.playbackState = run ? "playing" : now ? "paused" : "none";
    tick();
  }
  const length = () => (Number.isFinite(audio.duration) ? audio.duration : now?.secs || 0);
  function tick() {
    const d = length();
    len.textContent = d ? clock(d) : "";
    seek.disabled = !now || !d;
    if (Date.now() - moved < 700) return;
    at.textContent = now ? clock(audio.currentTime) : "";
    seek.max = d || 1;
    seek.value = now ? Math.min(audio.currentTime, d || 1) : 0;
  }

  // ---- where one was
  const state = (e) => {
    const p = places[keyOf(e)];
    return !p ? "" : p < 0 ? "done" : "begun";
  };
  function setState(e, p) {
    const k = keyOf(e), { [k]: _, ...rest } = places;
    if (p) rest[k] = p;
    // the oldest are forgotten first
    const all = Object.entries(rest);
    places = all.length > MOST ? Object.fromEntries(all.slice(-MOST)) : rest;
    app.set({ places });
    onchange();
  }
  function keep() {
    saved = Date.now();
    if (!now || !audio.readyState || !(audio.currentTime > 5) || audio.ended) return;
    const left = length() - audio.currentTime;
    // the last minute is thanks to the sponsor
    setState(now, length() > 300 && left < 45 ? -1 : Math.floor(audio.currentTime));
  }

  // ---- playing
  function play(list, i) {
    if (now) keep();
    queue = list;
    tries = 0;
    start(i);
  }
  async function start(i, from = null) {
    const e = queue[i];
    if (!e) return;
    [pos, now, moved, begun] = [i, e, 0, false];
    audio.pause();
    const was = places[keyOf(e)] || 0;
    startedAt = from ?? (was > 5 ? was - 3 : 0);
    // (asking for a place in the address starts there without fetching what is before it)
    audio.src = soundOf(e) + (startedAt ? `#t=${startedAt}` : "");
    speed();
    app.set({ recent: remember(app.get("recent", []), { ...e, part: e.file }, 100) });
    show();
    onchange();
    say("Tuning in…");
    if ("mediaSession" in navigator) navigator.mediaSession.metadata = new MediaMetadata({ title: e.title, artist: e.series, album: dateText(e.date), artwork: [{ src: coverOf(e.id) }] });
    try {
      await audio.play();
      if (now === e) begun = true;
    } catch (wrong) {
      if (now !== e || closed || wrong.name === "AbortError") return;
      if (wrong.name === "NotAllowedError") say("Press ▶ to start.");
      else failed(e);
    }
  }
  // Everything is kept on two servers, and the Archive may name the one that is resting.  And
  // some recordings have a scratch the browser stumbles over: those go on a little further.
  function failed(e) {
    if (now !== e || closed) return;
    begun = false;
    show();
    if (++tries < 4 && navigator.onLine !== false) {
      const scratch = audio.error?.code === 3, t = Math.max(audio.currentTime, startedAt) + (scratch ? 2 * tries : 0);
      say(scratch ? "There is a bad place in this recording.  Going on after it…" : "It did not come.  Trying again…");
      setTimeout(() => now === e && !closed && start(pos, t), scratch ? 100 : 1500 * tries);
    } else say(navigator.onLine === false ? "There is no network." : `“${e.title}” did not come from the Internet Archive.  Try again later, or another recording.`);
  }
  function toggle() {
    if (!now) return;
    if (!audio.paused) return audio.pause();
    tries = 0;
    if (audio.error || !audio.src) start(pos);
    else audio.play().catch(() => failed(now));
  }
  function skip(s) {
    if (!now || !audio.readyState) return;
    moved = 0;
    audio.currentTime = Math.max(0, Math.min(length() - 1, audio.currentTime + s));
    tick();
  }
  function step(d) {
    if (!now) return;
    if (d < 0 && (audio.currentTime > 5 || !queue[pos - 1])) return skip(-1e9);
    if (!queue[pos + d]) return say("That was the last one in the list.");
    keep();
    tries = 0;
    start(pos + d);
  }
  const speed = () => (audio.defaultPlaybackRate = audio.playbackRate = app.get("speed", 1));

  audio.ontimeupdate = () => {
    tick();
    if (audio.currentTime > startedAt + 5) tries = 0;
    if (now && !audio.paused && Date.now() - saved > 10000) keep();
  };
  audio.ondurationchange = tick;
  audio.onplay = show;
  audio.onpause = () => {
    keep();
    show();
  };
  audio.onwaiting = () => now && say("Waiting for the Internet Archive…");
  audio.onplaying = () => {
    say("");
    show();
  };
  audio.onerror = () => now && begun && failed(now); // (one that never began is told by play)
  audio.onended = () => {
    setState(now, -1);
    show();
    if (lastOne) {
      lastOne = false;
      say("Good night.");
    } else if (app.get("onward", true) && queue[pos + 1]) start(pos + 1);
  };

  // ---- stopping by itself
  function sleep(minutes) {
    clearTimeout(sleepTimer);
    sleepAt = minutes ? Date.now() + minutes * 60000 : 0;
    lastOne = false;
    if (minutes) sleepTimer = setTimeout(() => {
      sleepAt = 0;
      audio.pause();
      say("Good night.");
    }, minutes * 60000);
    say(minutes ? `It will stop in ${minutes} minutes.` : "");
  }
  const menu = () => [
    { label: audio.paused ? "Play" : "Pause", command: toggle, disabled: !now }, { label: "Back 15 Seconds", command: () => skip(-15), disabled: !now }, { label: "On 30 Seconds", command: () => skip(30), disabled: !now },
    { label: "Next Episode", command: () => step(1), disabled: !queue[pos + 1] }, { label: "Previous Episode", command: () => step(-1), disabled: !now }, "-",
    { label: "Speed", menu: () => SPEEDS.map((s) => ({ label: s === 1 ? "As It Was" : `${s} ×`, check: app.get("speed", 1) === s, command: () => (app.set({ speed: s }), speed()) })) },
    { label: "Stop by Itself", menu: () => [{ label: "Never", check: !sleepAt && !lastOne, command: () => sleep(0) }, { label: "After This Episode", check: lastOne, command: () => (sleep(0), (lastOne = true)) }, "-",
      ...(sleepAt ? [{ label: `In ${Math.max(1, Math.round((sleepAt - Date.now()) / 60000))} minutes`, check: true, disabled: true }, "-"] : []), ...SLEEP.map((m) => ({ label: `After ${m} Minutes`, command: () => sleep(m) }))] },
    { label: "Go On to the Next Episode", check: app.get("onward", true), command: () => app.set({ onward: !app.get("onward", true) }) }];

  const keys = { play: toggle, pause: () => audio.pause(), nexttrack: () => step(1), previoustrack: () => step(-1), seekbackward: () => skip(-15), seekforward: () => skip(30), seekto: (d) => skip(d.seekTime - audio.currentTime) };
  const hold = (on) => {
    if ("mediaSession" in navigator) for (const [k, fn] of Object.entries(keys)) try {
      navigator.mediaSession.setActionHandler(k, on ? fn : null);
    } catch {}
  };
  hold(true);
  addEventListener("pagehide", keep);
  show();
  return { el, play, toggle, skip, step, menu, state, setState, audio, get now() { return now; }, forget: () => (places = {}), close() {
    keep();
    closed = true;
    clearTimeout(sleepTimer);
    removeEventListener("pagehide", keep);
    hold(false);
    for (const k of ["ontimeupdate", "onpause", "onerror", "onplay", "onended", "onwaiting", "onplaying", "ondurationchange"]) audio[k] = null;
    now = null;
    audio.pause();
    audio.removeAttribute("src");
    audio.load();
    if ("mediaSession" in navigator) navigator.mediaSession.metadata = null;
  } };
}
