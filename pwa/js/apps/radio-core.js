// Radio Theatre's dealings with the Internet Archive: what to ask it, and what to make of
// its answers.  This knows nothing of the browser but `fetch`, so tools/check_radio.mjs and
// tools/make_radio.mjs can run it.
import { SITE, ask, many, one, plain, Trouble } from "./magazines-core.js";
export { SITE, Trouble, ask, coverOf, many, one, pageOf, plain, remember } from "./magazines-core.js";
export const PAGE = 60; // recordings asked for at a time

// The kinds of programme.  The Archive hardly sorts its radio, so the series in
// radio-shelf.js are sorted by hand; `words` are what people write who do label theirs.
export const CATEGORIES = [
  { id: "all", name: "All Programmes" },
  { id: "detective", name: "Private Eyes & Sleuths", words: ["detective", "private eye", "private investigator", "sherlock holmes", "sleuth"] },
  { id: "crime", name: "Crime & Police", words: ["crime", "crime drama", "true crime", "police"] },
  { id: "mystery", name: "Mystery & Suspense", words: ["mystery", "suspense", "thriller"] },
  { id: "horror", name: "Horror & the Uncanny", words: ["horror", "supernatural", "ghost stories", "ghost story"] },
  { id: "sf", name: "Science Fiction", words: ["science fiction", "sci-fi", "scifi"] },
  { id: "western", name: "Westerns", words: ["western", "westerns", "cowboy"] },
  { id: "adventure", name: "Adventure & Spies", words: ["adventure", "espionage", "spies"] },
  { id: "comedy", name: "Comedy", words: ["comedy", "sitcom", "otr comedy", "otr sitcom"] },
  { id: "plays", name: "Plays & Anthologies", words: ["anthology", "radio play", "radio plays", "shakespeare", "theater", "theatre"] },
  { id: "serial", name: "Serials & Romance", words: ["soap opera", "otr soap opera", "serial", "romance"] },
  { id: "young", name: "For the Young", words: ["children's series", "childrens series", "juvenile", "kinderhoorspel"] },
  { id: "history", name: "History & War", words: ["history", "american history", "world war ii", "wwii"] },
];
export const COUNTRIES = [["Any Country", ""], ["United States", "us"], ["Britain", "uk"], ["Canada", "ca"], ["Australia", "au"], ["South Africa", "za"]];
export const SORTS = [["Best Known", "known"], ["By Name", "name"], ["Oldest First", "old"], ["Most Episodes", "many"]];
export const SEARCH_SORTS = [["Best Match", ""], ["Most Heard", "downloads desc"], ["By Title", "titleSorter asc"], ["Lately Added", "addeddate desc"]];

// ---- the shelf of series
const fold = (s) => s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replace(/[’']/g, "").replace(/[^\p{L}\p{N}]+/gu, " ").trim();
const bare = (s) => s.replace(/^(the|a|an) /i, "");
// want: { category, words, from, to, country, order }
export function onShelf(shelf, want) {
  const words = fold((want.words || "").replaceAll('"', " ")).split(" ").filter(Boolean);
  const out = shelf.filter((s) => (!want.category || want.category === "all" || s.kinds.includes(want.category)) && (!want.country || s.country === want.country) &&
    (!want.from || s.to >= want.from) && (!want.to || (s.from && s.from <= want.to)) && words.every((w) => fold(`${s.name} ${s.also || ""}`).includes(w)));
  const name = (a, b) => bare(a.name).localeCompare(bare(b.name), "en", { numeric: true });
  if (want.order === "name") out.sort(name);
  else if (want.order === "old") out.sort((a, b) => (a.from || 9999) - (b.from || 9999) || name(a, b));
  else if (want.order === "many") out.sort((a, b) => b.count - a.count);
  return out;
}

// ---- searching the Archive itself
const any = (words) => `(${words.map((s) => (/[^\w]/.test(s) ? `"${s}"` : s)).join(" OR ")})`;
const RADIO = `(collection:oldtimeradio OR subject:("audio drama" OR "radio drama" OR "radio play" OR "radio plays" OR "radio theatre" OR "radio theater" OR hoorspel OR hörspiel))`;
// want: { category, words, from, to }, and the shelf, whose names help to find a category
export function question(want, shelf = []) {
  const words = plain(want.words || ""), kind = CATEGORIES.find((c) => c.id === want.category);
  const parts = ["mediatype:audio", RADIO, "NOT access-restricted-item:true"];
  if (words) parts.push(`(title:(${words})^10 OR (${words}))`);
  if (kind?.words) {
    const names = shelf.filter((s) => s.kinds.includes(kind.id) && s.name.includes(" ")).slice(0, 60).map((s) => plain(s.name.replace(/[’']/g, " ")).replaceAll('"', ""));
    parts.push(`(subject:${any(kind.words)}${names.length ? ` OR title:${any(names)}` : ""})`);
  }
  if (want.from || want.to) {
    // The Archive's date is mostly that of the upload, so what people wrote counts too.
    const a = want.from || 1920, b = want.to || new Date().getFullYear(), years = Array.from({ length: b - a + 1 }, (_, i) => a + i);
    const old = b < 1990 ? `date:[${a}-01-01 TO ${b}-12-31] OR ` : "";
    parts.push(`(${old}title:${any(years.map(String))} OR subject:${any([...years.map(String), ...(b - a === 9 && a % 10 === 0 ? [`${a}s`] : [])])})`);
  }
  return parts.join(" AND ");
}
export function searchAddress(want, page = 1, shelf = []) {
  const p = new URLSearchParams([["q", question(want, shelf)], ...["identifier", "title", "creator", "collection", "downloads"].map((f) => ["fl[]", f]), ["rows", PAGE], ["page", page], ["output", "json"]]);
  const sort = want.sort || (want.words?.trim() ? "" : "downloads desc");
  if (sort) p.append("sort[]", sort);
  return SITE + "advancedsearch.php?" + p;
}
export async function search(want, page = 1, signal, shelf = []) {
  const got = await ask(searchAddress(want, page, shelf), signal);
  if (!got.response) throw new Trouble("The Internet Archive could not make sense of that search.");
  const { docs = [], numFound = 0 } = got.response;
  return { items: docs.map((d) => ({ id: d.identifier, title: one(d.title) || d.identifier, by: one(d.creator) })), found: numFound, more: page * PAGE < Math.min(numFound, 10000) && docs.length > 0 };
}

// ---- when an episode was on the air
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const day = (y, m, d) => {
  if (y < 100) y += 1900;
  if (y < 1920 || y > 2030 || m < 1 || m > 12 || d > 31) return null;
  return `${y}-${String(m).padStart(2, "0")}${d ? "-" + String(d).padStart(2, "0") : ""}`;
};
// The first date in a name such as "Dragnet_49-06-10_ep002" or "ormb19500409 090", as
// { date, text }: `text` is what stood there.  Two figures for a year mean 1926 to 1999.
export function dateIn(name) {
  const tries = [
    [/(?<!\d)((?:19|20)\d\d)[-_. /]([01]\d)[-_. /]([0-3]\d|\d(?!\d)|xx|\?\?)/i, (a, b, c) => [a, b, c]],
    [/(?<!\d)([2-9]\d)[-_. /]([01]\d)[-_. /]([0-3]\d|xx|\?\?)/i, (a, b, c) => +a > 25 && [a, b, c]],
    [/(?<!\d)([01]?\d)[-_. /]([0-3]?\d)[-_. /]((?:19|20)?\d\d)(?!\d)/, (a, b, c) => (+c > 25) && [c, a, b]],
    [/(?<!\d)(19[2-9]\d)([01]\d)([0-3]\d)/, (a, b, c) => [a, b, c]],
    [/(?<!\d)([2-9]\d)([01]\d)([0-3]\d)(?!\d)/, (a, b, c) => +a > 25 && [a, b, c]],
  ];
  for (const [re, order] of tries) {
    const m = re.exec(name), o = m && order(m[1], m[2], m[3]), date = o && day(+o[0], +o[1], +o[2] || 0);
    if (date) return { date, text: m[0] };
  }
  // "49-xx-xx" is 1949, and "4x-xx-xx" says next to nothing
  const x = /(?<!\d)(?:19)?([2-9x]|x(?=x))([\dx])[-_. ]?(?:xx[-_. ]?xx|0000(?!\d))/i.exec(name);
  if (x) return /\d\d/.test(x[1] + x[2]) && +(x[1] + x[2]) > 25 ? { date: "19" + x[1] + x[2], text: x[0] } : { date: "", text: x[0] };
  const y = /(?<!\d)(19[2-8]\d)(?!\d)/.exec(name);
  return y ? { date: y[1], text: y[0], rough: true } : null;
}
export function dateText(date) {
  const [y, m, d] = (date || "").split("-");
  return !y ? "" : !m ? y : `${d ? +d + " " : ""}${MONTHS[m - 1]} ${y}`;
}
export const seconds = (t) => (t === undefined || t === null || t === "" ? 0 : String(t).split(":").reduce((a, b) => a * 60 + +b, 0) || 0);

// ---- what is in one item
const SOUND = /\.(mp3|ogg|oga|m4a|m4b|aac|opus|flac|wav)$/i, RANK = ["mp3", "m4a", "aac", "m4b", "ogg", "oga", "opus", "flac", "wav"];
const stem = (name) => name.replace(SOUND, "").replace(/_(64kb|vbr|128kb)$/i, "");
// "JaneBuysTwoSuits" in words of its own; McGee is left alone
const spaced = (s) => s.trim().split(" ").map((w, _, all) => (all.length > 1 && (w.match(/\p{Ll}\p{Lu}/gu)?.length || 0) < 2 ? w : w.replace(/(\p{Ll})(\p{Lu})/gu, "$1 $2").replace(/(\p{Lu})(\p{Lu}\p{Ll})/gu, "$1 $2").replace(/(\p{L})(\d)/gu, "$1 $2").replace(/(\d)(\p{Lu})/gu, "$1 $2"))).join(" ");
const loose = (s) => new RegExp("^\\W*(?:the\\W*)?" + fold(bare(s)).split(" ").map((w) => w.replace(/s$/, "s?")).join("[\\W_]*") + "(?!\\p{Ll})[\\W_]*", "iu");
// "Dragnet_49-06-10_ep002_Homicide" of the series "Dragnet" is "Homicide".
function heading(raw, dated, names) {
  // (some put how it was recorded after the name, and Radio Index a sum of the file)
  let t = raw.replace(SOUND, "").replace(/ - [0-9a-f]{16}$/, "").replace(/\s*\(\d+-\d+\)\s*\d+\s+\d+m\d+s$/, "");
  if (dated && !dated.rough) t = t.replace(dated.text, " \u0001 ");
  t = t.replace(/_+/g, " ").replace(/\s+/g, " ").split("\u0001").map(spaced).join(" \u0001 ").replace(/(^|\s)(\d{2,4})(?=\p{Lu}\p{L})/gu, "$1$2 ");
  // what stands before the date is the name of the series, unless nothing comes after it
  const [head, ...tail] = t.split("\u0001"), after = tail.join(" ").replace(/^[\s\-–—.,:;)\]]+/, "");
  if (/\p{L}{2}/u.test(after)) t = after;
  else t = head;
  for (const n of names) if (fold(n).length > 2) t = t.replace(loose(n), "") || t;
  t = t.replace(/^[\s\-–—.,:;)\]]*(?:[([#]?\s*(?:ep(?:isode)?s?\.?\s*)?#?\s*(?:\d{1,4}|x{2,4})\s*[)\]]?(?=[\s\-–—.,:]|$)[\s\-–—.,:]*)/i, (m) => (t.length - m.length > 2 ? "" : m));
  t = t.replace(/^\s*[-–—.,:;]+\s*/, "").replace(/\s*[-–—,:;]+\s*$/, "").replace(/\s+/g, " ").trim();
  return /[\p{L}\p{N}]/u.test(t) ? t : raw.replace(SOUND, "").replace(/_+/g, " ").trim();
}
// What the Archive says of one item, and the broadcasts in it.
export function describe(meta, series = "") {
  const m = meta.metadata || {}, id = m.identifier, files = (meta.files || []).filter((f) => SOUND.test(f.name) && !/^history\//.test(f.name)), best = new Map();
  const rank = (f) => RANK.indexOf(SOUND.exec(f.name)[1].toLowerCase()) * 2 + (f.source === "original" ? 0 : 1);
  for (const f of files) {
    const k = stem(f.name), was = best.get(k);
    if (!was || rank(f) < rank(was)) best.set(k, f);
  }
  const chosen = [...best.values()], times = new Map();
  for (const f of chosen) times.set(one(f.title), (times.get(one(f.title)) || 0) + 1);
  const title = one(m.title), short = title.split(/ - | : | \(| \d+ ep/i)[0], episodes = chosen.map((f) => {
    const file = f.name.split("/").at(-1), own = one(f.title), raw = own && !(chosen.length > 3 && times.get(own) > 2) && /\p{L}/u.test(own) ? own : file;
    const inName = dateIn(file), inTitle = dateIn(raw), inAlbum = dateIn(one(f.album));
    const when = [inName, inTitle, inAlbum].find((x) => x?.date && !x.rough) || (inName?.date ? inName : inTitle);
    const names = [...new Set([series, short, one(f.creator), title].filter(Boolean))].sort((a, b) => b.length - a.length);
    return { id, file: f.name, title: heading(raw, inTitle, names), date: when?.date || "", rough: !!when?.rough, secs: seconds(f.length), size: +f.size || 0 };
  });
  // a year in a title is as likely part of it, where others have a whole date
  if (episodes.some((e) => e.date && !e.rough)) for (const e of episodes) if (e.rough) e.date = "";
  // nor was a programme of the 1940s first heard in 2008: that is when it was copied
  const dated = episodes.filter((e) => e.date);
  if (dated.filter((e) => e.date < "1995").length * 2 > dated.length) for (const e of dated) if (e.date > "2000") e.date = "";
  for (const e of episodes) delete e.rough;
  return { id, title, by: one(m.creator), description: many(m.description).join("\n\n"), subjects: many(m.subject).flatMap((s) => s.split(/[;,]/)).map((s) => s.trim()).filter(Boolean), episodes: inOrder(episodes), dark: !!meta.is_dark || !id };
}
// By date; those without one keep their place in the alphabet, after the others.
export function inOrder(episodes) {
  const n = (a, b) => a.file.localeCompare(b.file, "en", { numeric: true, sensitivity: "base" });
  return episodes.sort((a, b) => (a.date && b.date ? (a.date < b.date ? -1 : a.date > b.date ? 1 : n(a, b)) : a.date ? -1 : b.date ? 1 : n(a, b)));
}
export async function details(id, signal, series) {
  const d = describe(await ask(SITE + "metadata/" + encodeURIComponent(id), signal), series);
  if (d.dark) throw new Trouble("The Internet Archive no longer has this one.");
  return d;
}
export const soundOf = (e) => `${SITE}download/${encodeURIComponent(e.id)}/${e.file.split("/").map(encodeURIComponent).join("/")}`;
export const keyOf = (e) => `${e.id}/${e.file}`;

// Which of them: { words, from, to }
export function pick(episodes, { words = "", from = null, to = null } = {}) {
  const w = fold(words).split(" ").filter(Boolean);
  return episodes.filter((e) => (!from || (e.date.slice(0, 4) >= String(from) && e.date.slice(0, 4) <= String(to || from))) && w.every((x) => fold(`${e.title} ${dateText(e.date)}`).includes(x)));
}
export const yearsOf = (episodes) => [...new Set(episodes.map((e) => e.date.slice(0, 4)).filter(Boolean))].sort();
// What to choose from: [text, from, to]
export function spans(episodes) {
  const years = yearsOf(episodes).map(Number), tens = [...new Set(years.map((y) => y - (y % 10)))];
  return [["Any Year", null, null], ...(tens.length > 1 && years.length > 6 ? tens.map((t) => [`${t}s`, t, t + 9]) : []), ...(years.length > 1 ? years.map((y) => [String(y), y, y]) : [])];
}

// 1:02:05
export function clock(s) {
  s = Math.max(0, Math.floor(s || 0));
  const p = (n) => String(n).padStart(2, "0"), h = Math.floor(s / 3600);
  return h ? `${h}:${p(Math.floor(s / 60) % 60)}:${p(s % 60)}` : `${Math.floor(s / 60)}:${p(s % 60)}`;
}
