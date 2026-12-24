// Music: plays files, internet radio and the Internet Archive.  After demo_music.py.
// The sources that need helper programs (YouTube, Bandcamp and so on) are not
// here: a web page is not allowed to reach them.
import * as fs from "../fs.js";
import { Button, Field, Label, List, Radio, Separator, Slider, Var, h, spring } from "../ui.js";
import { Combo, popup } from "../menus.js";
import { alert, openFile } from "../dialogs.js";
import { iconImage } from "../app.js";
import { copyText } from "./common.js";

const AUDIO = [".mp3", ".m4a", ".aac", ".flac", ".ogg", ".oga", ".opus", ".wav", ".weba"], LISTS = [".m3u", ".m3u8", ".pls"];
const FIELDS = ["Any field", "Artist", "Album", "Title", "Genre"], NAMES = { artist: "artist", by: "artist", album: "album", title: "title", track: "title", song: "title", genre: "genre", tag: "genre" };
const FILTERS = { All: null, Songs: "track", Albums: "item", Radio: "station" };
export const time = (s) => {
  if (!Number.isFinite(s)) return "";
  s = Math.floor(s);
  const m = Math.floor(s / 60) % 60, p = (n) => String(n).padStart(2, "0");
  return s >= 3600 ? `${Math.floor(s / 3600)}:${p(m)}:${p(s % 60)}` : `${m}:${p(s % 60)}`;
};
const seconds = (t) => (t === undefined || t === null || t === "" ? null : String(t).split(":").reduce((a, b) => a * 60 + +b, 0) || null);
const make = (src, kind, title, more) => ({ src, kind, title, artist: "", album: "", dur: null, url: "", page: "", key: "", info: "", art: "", ...more });
const one = (v) => (Array.isArray(v) ? v.join(", ") : v || "");
// {any, artist, album, title, genre} from  words artist:some one album:that one
export function query(text, field = "Any field") {
  const q = { any: "" };
  let at = field === "Any field" ? "any" : field.toLowerCase();
  for (const w of text.split(/\s+/)) {
    const m = /^(\w+):(.*)$/.exec(w), k = m && Object.hasOwn(NAMES, m[1].toLowerCase()) && NAMES[m[1].toLowerCase()];
    if (k) at = k;
    q[at] = `${q[at] || ""} ${k ? m[2] : w}`.trim();
  }
  return q;
}
async function json(url) {
  const r = await fetch(url, { signal: AbortSignal.timeout(20000) });
  if (!r.ok) throw new Error(`the server answered ${r.status}`);
  return r.json();
}

// ---- where music comes from
const web = (u) => (/^https?:\/\//i.test(u || "") ? u : "");
// A secure page may only play secure streams.
const playable = (u) => web(u) && (location.protocol !== "https:" || /^https:/i.test(u));
async function radio(q) {
  if (!q.any && !q.genre && !q.title) return [];
  const tries = q.genre ? [{ tag: q.genre, ...(q.any && { name: q.any }) }] : [{ name: q.any || q.title }, { tag: q.any || q.title }], out = new Map();
  for (const t of tries) {
    const params = new URLSearchParams({ ...t, limit: 60, hidebroken: "true", order: "clickcount", reverse: "true" });
    let rows = null, wrong;
    for (const host of ["de1", "de2", "all"]) try {
      rows ??= await json(`https://${host}.api.radio-browser.info/json/stations/search?${params}`);
    } catch (e) {
      wrong = e;
    }
    if (!rows && !out.size) throw wrong;
    for (const r of rows || []) {
      const url = playable(r.url_resolved || r.url);
      if (url && !r.hls && !out.has(r.stationuuid)) out.set(r.stationuuid, make("Radio", "station", r.name.trim(), { artist: (r.tags || "").split(",").slice(0, 4).join(", "), album: r.country || "", url, page: web(r.homepage), key: r.stationuuid, info: [r.bitrate && r.bitrate + "k", r.codec].filter(Boolean).join(" "), art: playable(r.favicon) || "" }));
    }
  }
  return [...out.values()];
}
const picture = (id) => "https://archive.org/services/img/" + encodeURIComponent(id);
async function archive(q) {
  const clean = (s) => s.replace(/[()[\]{}:"\\^~/]/g, " "), terms = [q.any && `(${clean(q.any)})`, ...[["artist", "creator"], ["album", "title"], ["title", "title"], ["genre", "subject"]].map(([k, f]) => q[k] && `${f}:(${clean(q[k])})`)].filter(Boolean);
  const fielded = terms.length > 1 || !q.any, tries = fielded ? [[terms.join(" AND "), true]] : [[`(title:(${clean(q.any)}) OR creator:(${clean(q.any)}))`, true], [terms[0], false]];
  for (const [text, sort] of tries) {
    const p = new URLSearchParams([["q", text + " AND mediatype:(audio OR etree)"], ...["identifier", "title", "creator", "date"].map((f) => ["fl[]", f]), ["rows", "40"], ["output", "json"], ...(sort ? [["sort[]", "downloads desc"]] : [])]);
    const docs = (await json("https://archive.org/advancedsearch.php?" + p)).response?.docs || [];
    if (docs.length) return docs.map((r) => make("Internet Archive", "item", one(r.title) || r.identifier, { artist: one(r.creator), album: one(r.title), page: "https://archive.org/details/" + r.identifier, key: r.identifier, info: String(r.date || "").slice(0, 10), art: picture(r.identifier) }));
  }
  return [];
}
const FORMATS = ["VBR MP3", "MP3", "128Kbps MP3", "64Kbps MP3", "Ogg Vorbis", "Flac", "WAVE"];
async function tracks(it) {
  const d = await json("https://archive.org/metadata/" + encodeURIComponent(it.key)), files = d.files || [], fmt = FORMATS.find((f) => files.some((x) => x.format === f)), num = (f) => parseInt(f.track) || 9999;
  return files.filter((f) => fmt && f.format === fmt).sort((a, b) => num(a) - num(b) || (a.name < b.name ? -1 : 1)).map((f) => make("Internet Archive", "track", one(f.title) || fs.stem(f.name), {
    artist: one(f.creator) || one(d.metadata?.creator) || it.artist, album: one(d.metadata?.title) || it.title, dur: seconds(f.length), url: `https://archive.org/download/${encodeURIComponent(it.key)}/${f.name.split("/").map(encodeURIComponent).join("/")}`, page: it.page, art: it.art, alb: { ...it, alb: undefined } }));
}

// The name, artist, album and cover written in an MP3 file (ID3 version 2).
export function tags(b) {
  const out = {}, latin = (x) => String.fromCharCode(...x), safe = (o) => ((b[o] & 127) << 21) | ((b[o + 1] & 127) << 14) | ((b[o + 2] & 127) << 7) | (b[o + 3] & 127), big = (o, n) => b.subarray(o, o + n).reduce((a, v) => a * 256 + v, 0);
  if (latin(b.subarray(0, 3)) !== "ID3") return out;
  const old = b[3] === 2, head = old ? 6 : 10, end = Math.min(b.length, 10 + safe(6)), WANT = { TIT2: "title", TT2: "title", TPE1: "artist", TP1: "artist", TALB: "album", TAL: "album" };
  const words = (x) => new TextDecoder(["windows-1252", "utf-16", "utf-16be", "utf-8"][x[0]] || "utf-8").decode(x.subarray(1)).replace(/\0+$/, "").replaceAll("\0", ", ");
  for (let p = 10; p + head < end && b[p]; ) {
    const id = latin(b.subarray(p, p + (old ? 3 : 4))), n = old ? big(p + 3, 3) : b[3] === 4 ? safe(p + 4) : big(p + 4, 4), x = b.subarray(p + head, p + head + n);
    if (!n) break;
    if (WANT[id]) out[WANT[id]] = words(x);
    else if (id === "APIC" && !out.art) {
      const type = latin(x.subarray(1, x.indexOf(0, 1))), wide = x[0] === 1 || x[0] === 2;
      let q = x.indexOf(0, 1) + 2;
      while (q < x.length && (x[q] || (wide && x[q + 1]))) q += wide ? 2 : 1;
      if (/^image\//.test(type)) out.art = new Blob([x.subarray(q + (wide ? 2 : 1))], { type });
    }
    p += head + n;
  }
  return out;
}
const known = new Map(); // what the files on the disk say about themselves
async function fromDisk(path) {
  if (!known.has(path)) {
    let t = {};
    try {
      t = tags(await fs.bytes(path));
    } catch {}
    known.set(path, t);
  }
  const { art, ...t } = known.get(path);
  return make("Disk", "track", fs.stem(path), { ...Object.fromEntries(Object.entries(t).filter((e) => e[1])), key: path, path, info: fs.ext(path).slice(1) });
}
function* sounds(dir = "/") {
  for (const e of fs.list(dir)) if (e.dir) yield* e.path === "/Trash" ? [] : sounds(e.path);
  else if (AUDIO.includes(fs.ext(e.path))) yield e.path;
}
async function disk(q) {
  const all = await Promise.all([...sounds()].map(fromDisk)), has = (words, s) => words.toLowerCase().split(/\s+/).every((w) => s.toLowerCase().includes(w));
  return all.filter((it) => Object.entries(q).every(([k, v]) => !v || (k === "any" ? has(v, [it.title, it.artist, it.album, it.path].join(" ")) : k !== "genre" && has(v, it[k]))));
}
async function playlist(path) {
  const out = [];
  let name = "";
  for (const raw of (await fs.text(path)).split(/\r?\n/)) {
    const pls = /^File\d+=(.*)/i.exec(raw), line = pls ? pls[1] : raw.trim();
    if (/^#EXTINF/.test(line)) name = line.slice(line.indexOf(",") + 1);
    if (!line || (!pls && /^[#[]|^\w+=/.test(line))) continue;
    const p = line.startsWith("/") ? line : fs.join(fs.dirname(path), line);
    if (web(line)) out.push(make("Address", "track", name || line, { url: line, page: line }));
    else if (fs.exists(p)) out.push(await fromDisk(p));
    name = "";
  }
  return out;
}
const SOURCES = { Radio: radio, "Internet Archive": archive, "On this disk": disk };

export default async function music(app, file) {
  app.aboutText = "Plays the music on the disk, some fifty thousand internet radio stations (radio-browser.info) and the recordings of the Internet Archive.\n\nType words to search for, or an address to play. artist:, album:, title: and genre: search one thing.";
  const audio = new Audio(), rgb = app.get("volume", 80);
  audio.volume = rgb / 100;
  let results = [], view = "", past = [], queue = [], pos = -1, now = null, favs = app.get("favourites", []), search = 0, blobUrl = null, artUrls = [], failures = 0;
  const id = (it) => [it.src, it.kind, it.key || it.url].join("|"), loved = (it) => favs.some((f) => id(f) === id(it));
  const plain = ({ alb, ...it }) => ({ ...it, ...(alb && { alb: plain(alb) }) });

  const status = h("div.status"), say = (t) => (status.textContent = t);
  const words = Field("", { className: "field grow1", placeholder: "Search, or an address to play", ariaLabel: "Search", onkeydown: (e) => e.key === "Enter" && find() });
  const names = ["All", ...Object.keys(SOURCES)], source = Combo(names, Math.max(0, names.indexOf(app.get("source", "All"))), (i, t) => {
    app.set({ source: t });
    if (words.value.trim()) find();
  }), field = Combo(FIELDS, 0, () => words.value.trim() && find());

  // ---- lists
  const line = (cols) => (it) => h("span.music-row", ...cols.map(([w, f]) => h("span", { style: `flex: ${w} ${w} 0` }, f(it))));
  const what = (it) => (it.dur ? time(it.dur) : it.info || (it.kind === "item" ? "Album" : ""));
  const COLS = [[34, (it) => (it.kind === "item" ? "▸ " : "") + it.title + (loved(it) ? " ♥" : "")], [22, (it) => it.artist], [16, (it) => it.album], [9, what], [12, (it) => it.src]];
  const listOf = (cols, extra) => List([], { multi: true, render: line(cols), onopen: (_, i) => activate(extra(), i), oncontext: (e, _, i) => i >= 0 && menu(extra(), i, e) });
  const res = listOf(COLS, () => res), fav = listOf(COLS, () => fav), que = List([], { multi: true, render: (it) => h("span.music-row", h("span", { style: "flex: 0 0 14px" }, queue[pos] === it ? "▶" : ""), h("span", { style: "flex: 2 2 0" }, it.title), h("span", { style: "flex: 1 1 0" }, it.artist)), onopen: (_, i) => play(i), oncontext: (e, _, i) => i >= 0 && menu(que, i, e) });
  const chosen = (l) => l.selected.map((i) => l.items[i]).filter(Boolean);
  const tab = new Var("Results"), filter = new Var(app.get("fav_filter", "All"));
  const back = Button("◀ Back", goBack, { disabled: true }), title = Label("", { className: "label title-font clip" });
  const resBox = h("div.col.tight.grow1", h("div.row", back, title, spring(), Button("Play all", () => playAll(res))), res), favBox = h("div.col.tight.grow1", h("div.row.wrap", Label("Show:"), ...Object.keys(FILTERS).map((k) => Radio(k, filter, k, () => {
    app.set({ fav_filter: k });
    showFavs();
  }))), fav);
  function showTab(name) {
    if (name) tab.value = name;
    resBox.hidden = tab.value !== "Results";
    favBox.hidden = !resBox.hidden;
  }
  function show(name, items) {
    [view, results] = [name, items];
    title.textContent = name;
    back.disabled = !past.length;
    res.setItems(items);
    showTab("Results");
  }
  const showFavs = () => fav.setItems(favs.filter((f) => !FILTERS[filter.value] || f.kind === FILTERS[filter.value]), true);
  const showQueue = () => que.setItems(queue, true);
  function goBack() {
    if (past.length) {
      const [n, items] = past.pop();
      show(n, items);
    }
  }
  function love(items) {
    for (const it of items) favs = loved(it) ? favs.filter((f) => id(f) !== id(it)) : [...favs, plain(it)];
    app.set({ favourites: favs });
    showFavs();
    res.setItems(results, true);
    playing();
  }

  // ---- finding
  async function find() {
    const text = words.value.trim(), mine = ++search;
    if (!text) return;
    if (web(text)) return add([make("Address", "track", decodeURI(text.split("/").pop() || text), { url: text, page: text })], "now");
    const q = query(text, field.text), names = source.text === "All" ? Object.keys(SOURCES) : [source.text], got = new Map(), wrong = [];
    let left = names.length;
    past = [];
    show(`“${text}”`, []);
    say("Searching…");
    await Promise.all(names.map(async (n) => {
      try {
        got.set(n, await SOURCES[n](q));
      } catch (e) {
        wrong.push(`${n}: ${navigator.onLine ? e.message : "there is no network"}`);
      }
      left--;
      if (mine !== search || app.ended) return;
      show(view, names.flatMap((k) => got.get(k) || []));
      say(left ? "Searching…" : [`${results.length} found`, ...wrong].join("   "));
    }));
  }
  const expand = async (it) => (it.kind === "item" ? tracks(it) : [it]);
  async function openItem(it) {
    say("Opening…");
    try {
      const t = await tracks(it);
      past.push([view, results]);
      show(it.title, t);
      say(t.length ? `${t.length} tracks` : "There is nothing here that a browser can play.");
    } catch (e) {
      say("That could not be opened: " + e.message);
    }
  }
  function activate(l, i) {
    const it = l.items[i];
    if (!it) return;
    if (it.kind === "item") return openItem(it);
    // a track in an open album plays the rest of the album after it
    if (l === res && it.kind === "track" && results.every((r) => r.kind === "track")) {
      queue = [...results];
      play(i);
    } else add([it], "now");
  }
  async function add(items, when = "last") {
    let all;
    try {
      all = (await Promise.all(items.map(expand))).flat().map((t) => ({ ...t }));
    } catch (e) {
      return say("That could not be opened: " + e.message);
    }
    if (!all.length) return say("There is nothing to play in that.");
    const at = when === "last" ? queue.length : pos + 1;
    queue.splice(at, 0, ...all);
    if (when === "now") play(at);
    else say(`${all.length} added to the queue`);
    showQueue();
  }
  async function playAll(l) {
    const t = l.items.filter((it) => it.kind !== "item");
    if (!t.length) return;
    queue = t.map((x) => ({ ...x }));
    play(0);
  }

  // ---- playing
  const cover = h("div.music-art", { title: "Go to the album", onclick: () => album(now) }), nowTitle = Label("Nothing playing", { className: "label title-font clip" }), nowSub = Label("", { className: "label clip" });
  const albumBtn = Button("Go to album ▸", () => album(now), { disabled: true }), loveBtn = Button("♡ Favourite", () => now && love([now.alb || now]), { disabled: true });
  const pause = Button("▶", toggle, { minWidth: 36, tip: "Play or pause" }), at = Label("", { className: "label small" }), len = Label("", { className: "label small" });
  const seek = Slider({ min: 0, max: 1, value: 0, step: 5, page: 15, onchange: (v) => {
    if (Number.isFinite(audio.duration)) audio.currentTime = v;
  } }), volume = Slider({ min: 0, max: 100, value: rgb, step: 5, page: 10, onchange: (v) => {
    audio.volume = v / 100;
    app.set({ volume: Math.round(v) });
  } });
  async function artFor(it) {
    const own = it?.path && known.get(it.path)?.art, put = (el) => cover.replaceChildren(el), blank = () => {
      const i = iconImage("music"), c = h("canvas", { width: i.width, height: i.height });
      c.getContext("2d").drawImage(i, 0, 0);
      put(c);
    };
    blank();
    const src = own ? URL.createObjectURL(own) : playable(it?.art);
    if (own) artUrls.push(src);
    if (!src) return;
    const im = h("img", { src, alt: "", referrerPolicy: "no-referrer" });
    im.onload = () => now === it && put(im);
  }
  function playing() {
    nowTitle.textContent = now ? now.title : "Nothing playing";
    nowSub.textContent = now ? [now.artist, now.album !== now.title && now.album, now.src].filter(Boolean).join("  ·  ") : "";
    albumBtn.disabled = !now?.alb;
    loveBtn.disabled = !now;
    loveBtn.text = `${now && loved(now.alb || now) ? "♥" : "♡"} Favourite${now?.alb ? " album" : ""}`;
    win.title = now ? now.title : "Music";
    pause.text = audio.paused ? "▶" : "❚❚";
    showQueue();
  }
  async function play(i) {
    const it = queue[i];
    if (!it) return;
    pos = i;
    now = it;
    audio.pause();
    if (blobUrl) URL.revokeObjectURL(blobUrl);
    blobUrl = null;
    artFor(it);
    playing();
    say("Loading…");
    try {
      if (it.path) blobUrl = URL.createObjectURL(await fs.blob(it.path));
      if (now !== it) return;
      audio.src = blobUrl || it.url;
      await audio.play();
      failures = 0;
      say("");
      if ("mediaSession" in navigator) navigator.mediaSession.metadata = new MediaMetadata({ title: it.title, artist: it.artist, album: it.album });
    } catch (e) {
      if (now !== it || e.name === "AbortError") return;
      say(e.name === "NotAllowedError" ? "Press ▶ to start." : `“${it.title}” could not be played here.`);
      if (e.name !== "NotAllowedError" && ++failures < 4 && queue[pos + 1]) setTimeout(() => now === it && !app.ended && next(), 1200);
    }
    playing();
  }
  function toggle() {
    if (!now) return queue.length ? play(0) : activate(res, res.index);
    if (audio.paused) audio.play().catch(() => play(pos));
    else audio.pause();
  }
  const next = () => (queue[pos + 1] ? play(pos + 1) : stop()), prev = () => (audio.currentTime > 4 && Number.isFinite(audio.duration) ? (audio.currentTime = 0) : play(Math.max(0, pos - 1)));
  function stop() {
    audio.pause();
    audio.removeAttribute("src");
    audio.load();
    now = null;
    pos = -1;
    artFor(null);
    playing();
    tick();
    say("");
  }
  function album(it) {
    if (it?.alb) openItem(it.alb);
  }
  function drop() {
    const gone = new Set(chosen(que)), playingNow = queue[pos];
    queue = queue.filter((it) => !gone.has(it));
    pos = queue.indexOf(playingNow);
    showQueue();
  }
  function tick() {
    const d = audio.duration, live = !Number.isFinite(d);
    at.textContent = now ? time(audio.currentTime) : "";
    len.textContent = !now ? "" : live ? (now.kind === "station" ? "live" : time(now.dur)) : time(d);
    seek.disabled = live;
    if (!live) seek.max = d;
    seek.value = live ? 0 : audio.currentTime;
  }
  audio.ontimeupdate = tick;
  audio.ondurationchange = tick;
  audio.onplay = audio.onpause = () => (pause.text = audio.paused ? "▶" : "❚❚");
  audio.onended = next;
  audio.onwaiting = () => now && say("Loading…");
  audio.onplaying = () => say("");
  if ("mediaSession" in navigator) for (const [k, fn] of [["play", toggle], ["pause", toggle], ["nexttrack", next], ["previoustrack", prev]]) navigator.mediaSession.setActionHandler(k, fn);

  // ---- menus and keys
  function menu(l, i, e) {
    if (!l.selected.includes(i)) l.select(i);
    const it = l.items[i], sel = chosen(l), go = web(it.page);
    popup([{ label: it.kind === "item" ? "Open" : "Play", command: () => (l === que ? play(i) : activate(l, i)) }, it.kind === "item" && { label: "Play all", command: async () => {
      queue = [];
      pos = -1;
      add([it], "now");
    } }, l === que ? { label: "Remove from queue", command: drop } : { label: "Play next   (N)", command: () => add(sel, "next") }, l !== que && { label: "Add to queue   (A)", command: () => add(sel) },
    it.alb && { label: "Go to album   (G)", command: () => album(it) }, { label: `${loved(it) ? "Remove from" : "Add to"} favourites   (F)`, command: () => love(sel) }, it.alb && { label: `${loved(it.alb) ? "Remove album from" : "Add album to"} favourites`, command: () => love([it.alb]) },
    ...(go ? ["-", { label: "Open web page", command: () => window.open(go, "_blank", "noopener") }, { label: "Copy link", command: () => copyText(go) }] : [])], e);
  }
  async function openFiles(paths) {
    const all = [];
    for (const p of paths) all.push(...(LISTS.includes(fs.ext(p)) ? await playlist(p) : [await fromDisk(p)]));
    if (!all.length) return alert("There is nothing in that list that can be played.");
    add(all, "now");
  }
  const choose = async () => {
    const p = await openFile({ exts: [...AUDIO, ...LISTS], dir: "/", title: "Open Audio" });
    if (p) openFiles([p]);
  }, onDisk = async () => {
    search++;
    past.push([view, results]);
    const all = await disk({});
    show("On this disk", all);
    say(all.length ? `${all.length} on the disk` : "There is no music on the disk yet. Drop some files on the desktop.");
  };
  const it = (label, command, accel) => ({ label, command, accel });
  const win = app.window({ title: "Music", width: 860, height: 600, menus: [
    ["File", [it("Open Audio File…", choose, "Cmd+O"), it("Music on This Disk", onDisk), "-", it("Close", () => win.close(), "Cmd+W")]],
    ["Play", [it("Play / Pause   (Space)", toggle), it("Next", next), it("Previous", prev), it("Stop", stop)]],
    ["Go", [it("Search", () => words.focus(), "Cmd+F"), it("Back   (Backspace)", goBack), "-", it("Album of the Playing Track", () => album(now), "Cmd+G"), it("Favourite What Is Playing", () => now && love([now.alb || now]), "Cmd+D")]],
  ] }, h("div.row.music-top", words, source, field, Button("Search", find, { isDefault: true })),
  h("div.music-mid", h("div.col.tight.music-left", h("div.row", Radio("Results", tab, "Results", () => showTab()), Radio("Favourites", tab, "Favourites", () => showTab())), resBox, favBox),
    h("div.col.tight.music-left", h("div.row", Label("Queue", { className: "label title-font" }), spring(), Button("Clear", () => {
      queue = queue.filter((q) => q === now);
      pos = queue.length - 1;
      showQueue();
    })), que)), Separator(),
  h("div.row.music-now", cover, h("div.col.tight.grow1", nowTitle, nowSub, h("div.row.wrap", albumBtn, loveBtn))),
  h("div.row.music-bar", Button("◀◀", prev, { minWidth: 36, tip: "Previous" }), pause, Button("▶▶", next, { minWidth: 36, tip: "Next" }), Button("■", stop, { minWidth: 36, tip: "Stop" }), at, h("div.grow1.slider-box", seek), len, Label("Vol", { className: "label small" }), h("div.music-vol", volume)), status);
  win.onkey = (e, typing) => {
    if (e.ctrlKey || e.metaKey) return;
    if (typing) return;
    const l = [res, fav, que].find((x) => x.contains(document.activeElement)) || (tab.value === "Results" ? res : fav), k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    const fn = { " ": toggle, "/": () => words.focus(), Backspace: l === que ? drop : goBack, Delete: l === que && drop, a: () => add(chosen(l)), n: () => add(chosen(l), "next"), f: () => love(chosen(l)), g: () => album(chosen(l)[0]) }[k];
    if (!fn) return;
    e.preventDefault();
    fn();
  };
  app.onEnd(() => {
    search++;
    now = null;
    audio.pause();
    audio.removeAttribute("src");
    if (blobUrl) URL.revokeObjectURL(blobUrl);
    artUrls.forEach((u) => URL.revokeObjectURL(u));
    if ("mediaSession" in navigator) navigator.mediaSession.metadata = null;
  });
  app.onTheme(() => showTab());
  artFor(null);
  showTab();
  showFavs();
  tick();
  if (file) await openFiles([file]);
  else if (favs.length) showTab("Favourites");
  else await onDisk();
  past = [];
  back.disabled = true;
  words.focus();
}
