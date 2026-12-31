// Dealings with the Internet Archive's scanned pages: what to ask it, and what to make of its
// answers.  Magazine Rack and the programs like it (rack.js) share this.  It knows nothing of
// the browser but `fetch`, so tools/check_magazines.mjs can run it.
//
// What a program has on its shelves is its *stock*, an object with
//   categories    [{ id, name, collections: [...] | query: "...", titles, level }]:  collections of
//                 the Archive's, or any query of its search;  titles: true for a category of
//                 whole series instead of single items;  level: 1 to stand under the one before
//   base          a query everything has to meet, or ""
//   adult         a query for what is left out unless want.adult is true, or ""
//   never         a query for what is always left out, or ""
//   first         the earliest year that makes sense
//   titleYears    true if a year in the title will do as well as a date
//   isShelf(c)    whether a collection is a mere shelf, and not the series an item belongs to
//   tidy(title)   the title as it is to be shown (optional)
//   tidyPart(name)  the same for the parts of an item (optional)
//   rightToLeft(info)  whether an item is read from right to left, where the Archive does not
//                 say so (optional)
export const SITE = "https://archive.org/";
export const PAGE = 60; // covers asked for at a time

export const any = (words) => `(${words.map((s) => (/[^\w-]/.test(s) ? `"${s}"` : s)).join(" OR ")})`;
export const about = (...subjects) => `subject:${any(subjects)}`;
// The categories are shelves of the Archive's own: collections that hold magazines, which are
// collections in their turn.  An issue is in all those above it.
const shelf = (id, name, ...collections) => ({ id, name, collections });
export const CATEGORIES = [
  shelf("all", "All Magazines", "magazine_rack"),
  shelf("computers", "Computers", "computermagazines"),
  shelf("videogames", "Video Games", "videogamemagazines"),
  shelf("games", "Board & Other Games", "gamemagazines"),
  shelf("electronics", "Electronics & Radio", "electronicsmagazines", "radiomagazines", "audiomagazines"),
  shelf("science", "Science", "sciencemagazines", "academicmagazines"),
  shelf("pulps", "Pulps", "pulpmagazinearchive"),
  shelf("sf", "Science Fiction", "sfmagazines", "science_fiction_mags", "pulp_misc_sf"),
  shelf("stories", "Stories & Writing", "writingmagazines"),
  shelf("news", "News", "newsmagazines"),
  shelf("politics", "Politics", "politicalmagazines"),
  shelf("history", "History", "historymagazines"),
  shelf("military", "Military", "militarymagazines", "gunmagazines"),
  shelf("business", "Business", "businessmagazines"),
  shelf("faith", "Religion", "faithmagazines"),
  shelf("art", "Art & Photography", "artmagazines", "photographymagazines"),
  shelf("film", "Film & Television", "cinemamagazines", "videomagazines"),
  shelf("music", "Music", "musicmagazines"),
  shelf("anime", "Anime & Manga", "animemangamagazines"),
  shelf("humor", "Humour & Cartoons", "humor_magazines"),
  shelf("life", "Fashion & Living", "lifestylemagazines", "fashionmagazines"),
  shelf("home", "House & Garden", "househomemagazines", "horticultural-magazines"),
  shelf("food", "Food & Cooking", "foodmagazines"),
  shelf("health", "Health & Fitness", "healthandfitnessmagazines"),
  shelf("hobbies", "Hobbies & Crafts", "hobbymagazines", "knittingmagazines"),
  shelf("sport", "Sport", "sportsmagazines"),
  shelf("travel", "Travel & Places", "travelmagazines", "regional_culture_magazines"),
  shelf("outdoors", "Nature & Outdoors", "outdoormagazines", "diving_magazines", "boatingmagazines"),
  shelf("transport", "Cars, Planes & Trains", "transportationmagazines"),
  shelf("young", "For the Young", "kidmagazines"),
];
export const LEWD = ["porn", "pornography", "pornographic", "erotica", "erotic", "nude", "nudes", "nudity", "xxx", "hentai", "playboy", "penthouse", "hustler", "barely legal", "undressed", "sex"];
const ADULT = `(${about(...LEWD, "adult magazine", "adult magazines", "men's magazine", "men's magazines", "lad mag")} OR title:${any(LEWD)} OR collection:(adultgamemagazines OR adultgamemagazinesmisc) OR identifier:(adultgamemagazines OR adultgamemagazinesmisc))`;
export const LANGUAGES = [["Any language", ""], ["English", "eng OR English OR en"], ["French", "fre OR fra OR French OR fr"], ["German", "ger OR deu OR German OR de"], ["Spanish", "spa OR Spanish OR es"], ["Italian", "ita OR Italian OR it"], ["Portuguese", "por OR Portuguese OR pt"], ["Dutch", "dut OR nld OR Dutch OR nl"], ["Polish", "pol OR Polish OR pl"], ["Russian", "rus OR Russian OR ru"], ["Japanese", "jpn OR Japanese OR ja"], ["Greek", "gre OR ell OR Greek OR el"]];
export const SORTS = [["Most Read", "downloads desc"], ["Oldest First", "date asc"], ["Newest First", "date desc"], ["By Title", "titleSorter asc"], ["Lately Added", "addeddate desc"]];

// Words somebody typed, with what the search would take for its own marks removed.
// "Quoted words" stay together.
export function plain(words) {
  const out = [];
  for (const [, phrase, word] of words.matchAll(/"([^"]*)"|([^\s"]+)/g)) {
    const w = (phrase ?? word).replace(/[^\p{L}\p{N}'’\s]+/gu, " ").replace(/\s+/g, " ").trim();
    if (!w) continue;
    if (phrase !== undefined || w.includes(" ")) out.push(`"${w}"`);
    else out.push(/^(AND|OR|NOT|TO)$/.test(w) ? w.toLowerCase() : w);
  }
  return out.join(" ");
}

// want: { category, words, from, to, language, magazine, titles }
//   from, to   years, or null;  magazine  the collection its issues are in
//   titles     look for magazines instead of issues
//   adult      true to have those for adults too
export function question(want, stock = MAGAZINES) {
  const kind = stock.categories.find((c) => c.id === want.category) || stock.categories[0], words = plain(want.words || ""), first = stock.first;
  const titles = titlesIn(want, stock), whole = want.magazine || kind.collections;
  const parts = [`mediatype:${titles ? "collection" : "texts"}`, want.magazine ? `collection:${want.magazine}` : whole ? `collection:${any(whole)}` : `(${kind.query})`];
  if (!titles) parts.push("NOT access-restricted-item:true");
  if (!titles && stock.base) parts.push(`(${stock.base})`);
  if (stock.never) parts.push(`NOT (${stock.never})`);
  if (words) parts.push(`(title:(${words})^10 OR (${words}))`);
  if (!want.adult && stock.adult) parts.push(`NOT ${stock.adult}`);
  if (!titles) {
    if (want.from || want.to) {
      const dated = `date:[${want.from || first}-01-01 TO ${want.to || 2100}-12-31]`, years = [];
      if (stock.titleYears && want.from && want.to && want.to - want.from < 12) for (let y = +want.from; y <= +want.to; y++) years.push(y);
      parts.push(years.length ? `(${dated} OR title:(${years.join(" OR ")}))` : dated);
    }
    // slips of the pen, such as the year 1066, would come first
    else if (/^date/.test(want.sort || "")) parts.push(`NOT date:[* TO ${first - 1}-12-31]`, `NOT date:[${new Date().getFullYear() + 1}-02-01 TO *]`);
  }
  if (!titles && want.language) parts.push(`language:(${want.language})`);
  return parts.join(" AND ");
}
// Whether it is whole series that are asked for: by the switch, or by the category.
export const titlesIn = (want, stock = MAGAZINES) => !want.magazine && !!(want.titles || stock.categories.find((c) => c.id === want.category)?.titles);
export function searchAddress(want, page = 1, stock = MAGAZINES) {
  const p = new URLSearchParams([["q", question(want, stock)], ...["identifier", "title", "date", "year", "creator", "collection", "downloads"].map((f) => ["fl[]", f]), ["rows", PAGE], ["page", page], ["output", "json"]]);
  // no order asked for, and words to look for: the best match first
  const sort = want.sort || (want.words?.trim() ? "" : want.magazine ? "date asc" : "downloads desc");
  if (sort) p.append("sort[]", sort);
  return SITE + "advancedsearch.php?" + p;
}
export const one = (v) => String((Array.isArray(v) ? v[0] : v) ?? "").replace(/\s+/g, " ").trim();
export const many = (v) => (Array.isArray(v) ? v : v === undefined || v === null ? [] : [v]).map(String);
export const coverOf = (id) => SITE + "services/img/" + encodeURIComponent(id);
// It gives a picture of a temple for an item without one of its own.  All that tells it from a
// cover is its size.
export const isTemple = (im) => im.naturalWidth === 320 && im.naturalHeight === 220;
export const pageOf = (id) => SITE + "details/" + encodeURIComponent(id);

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
// "1984-06-01T00:00:00Z" is "June 1984".  The Archive writes the first of January for a
// year alone, so that is only the year.
export function dateText(date) {
  const [, y, m, d] = /^(\d{4})(?:-(\d\d))?(?:-(\d\d))?/.exec(one(date)) || [];
  if (!y) return "";
  if (!m || m === "00" || !MONTHS[m - 1] || (m === "01" && (d ?? "01") === "01")) return y;
  return (d && d !== "01" && d !== "00" ? +d + " " : "") + `${MONTHS[m - 1]} ${y}`;
}
const issue = (d, titles, stock) => ({ id: d.identifier, title: tidyTitle(d.title, stock) || d.identifier, date: titles ? "" : dateText(d.date || d.year), by: one(d.creator), collections: many(d.collection), magazine: !!titles });

const tidyTitle = (title, stock) => (stock.tidy ? stock.tidy(one(title)) : one(title));

export class Trouble extends Error {
  constructor(text, status = 0) {
    super(text);
    this.status = status;
  }
}
// Ask, and give the answer as JSON.  What goes wrong is said in words for the window.
export async function ask(address, signal) {
  const limit = AbortSignal.timeout(45000);
  let r;
  try {
    r = await fetch(address, { signal: signal ? AbortSignal.any([signal, limit]) : limit });
    if (r.ok) return await r.json();
  } catch (e) {
    if (signal?.aborted) throw signal.reason;
    if (globalThis.navigator?.onLine === false) throw new Trouble("There is no network.");
    if (e instanceof SyntaxError) throw new Trouble("The Internet Archive's answer could not be understood.");
    throw new Trouble(e.name === "TimeoutError" ? "The Internet Archive took too long to answer." : "The Internet Archive could not be reached.");
  }
  throw new Trouble(r.status === 429 ? "The Internet Archive asks for a little patience.  Try again in a minute." : `The Internet Archive answered with an error (${r.status}).`, r.status);
}

export async function search(want, page = 1, signal, stock = MAGAZINES) {
  const got = await ask(searchAddress(want, page, stock), signal), titles = titlesIn(want, stock);
  if (!got.response) throw new Trouble("The Internet Archive could not make sense of that search.");
  const { docs = [], numFound = 0 } = got.response;
  return { items: docs.map((d) => issue(d, titles, stock)), found: numFound, more: page * PAGE < Math.min(numFound, 10000) && docs.length > 0 };
}

// Collections that hold many magazines, and so are not "this magazine".
const SHELVES = /^(magazine_rack|magazine_packs|.*(misc|inbox).*|.+magazines|.+_mags|pulpmagazinearchive|additional_collections|opensource|texts|folkscanomy.*|community|fav-.*|journals|periodicals|americana|internetarchivebooks|inlibrary|printdisabled|.*-unsorted)$/;
export const isShelf = (c) => SHELVES.test(c);
export const magazinesOf = (collections, stock = MAGAZINES) => collections.filter((c) => !stock.isShelf(c));

// What can be read here: pages made into pictures, or a PDF to be drawn.  (There are also items that
// are only a ZIP file, say, and those would be a cover that can't be opened.)
export const READABLE = "format:(processed OR pdf)";
export const MAGAZINES = { categories: CATEGORIES, base: READABLE, adult: ADULT, never: "", first: 1650, titleYears: false, isShelf }; // (there were no magazines before 1650)

const PICTURES = /_(jp2|tif|jpg)\.(zip|tar)$/i;
// What the Archive says of one item.  `parts` are the issues in it: most have one, but some
// people put a whole run into a single item.
export function describe(meta, stock = MAGAZINES) {
  const m = meta.metadata || {}, files = meta.files || [], parts = [], packs = files.filter((f) => PICTURES.test(f.name) && !/_(orig|raw)_/i.test(f.name));
  for (const f of packs) {
    const name = f.name.replace(PICTURES, "");
    if (parts.some((p) => p.name === name)) continue;
    const pdf = files.find((x) => x.name === name + ".pdf") || files.find((x) => x.name === name + "_text.pdf");
    // (an EPUB somebody sent in is the book itself; the Archive's own are guessed from the pictures)
    const text = files.find((x) => x.name === name + ".epub" && x.source === "original");
    parts.push({ name, title: name.split("/").at(-1).replace(/_/g, " ").trim(), pdf: pdf?.name || null, size: +pdf?.size || 0, text: text?.name || null });
  }
  // PDFs that the Archive has not made pictures of: the reader draws their pages itself
  for (const f of files) if (/\.pdf$/i.test(f.name) && f.source === "original" && String(f.private) !== "true") {
    const name = f.name.replace(/\.pdf$/i, "");
    if (parts.some((p) => p.name === name || p.pdf === f.name)) continue;
    parts.push({ name, title: name.split("/").at(-1).replace(/_/g, " ").replace(/\s+/g, " ").trim(), pdf: f.name, size: +f.size || 0, text: files.find((x) => x.name === name + ".epub" && x.source === "original")?.name || null, drawn: true });
  }
  parts.sort((a, b) => a.name.localeCompare(b.name, "en", { numeric: true, sensitivity: "base" }));
  // files in several folders: the folder says which run they are of
  const folder = (p) => p.name.split("/").slice(0, -1).at(-1) || "", folders = new Set(parts.map(folder));
  for (const p of parts) if (folders.size > 1 && folder(p)) p.title = `${folder(p).replace(/_/g, " ").trim()} / ${p.title}`;
  if (stock.tidyPart) {
    const names = parts.map((p) => stock.tidyPart(p.title)); // (two that would be called the same keep their own names)
    parts.forEach((p, i) => names.filter((n) => n === names[i]).length === 1 && (p.title = names[i]));
  }
  return { id: m.identifier, title: tidyTitle(m.title, stock), date: dateText(m.date || m.year), publisher: one(m.publisher) || one(m.creator), language: many(m.language).join(", "), description: many(m.description).join("\n\n"),
    subjects: many(m.subject).flatMap((s) => s.split(";")).map((s) => s.trim()).filter(Boolean), collections: many(m.collection), count: parseInt(m.imagecount) || 0, servers: [...new Set([meta.server, ...(meta.workable_servers || []), meta.d1, meta.d2].filter(Boolean))], dir: meta.dir, parts, dark: !!meta.is_dark || !m.identifier, locked: one(m["access-restricted-item"]) === "true" };
}
export async function details(id, signal, stock = MAGAZINES) {
  return describe(await ask(SITE + "metadata/" + encodeURIComponent(id), signal), stock);
}

// The pages of one issue: [{ w, h, uri }], and whether it is read from right to left.
export function pagesFrom(answer) {
  const o = answer?.data?.brOptions, all = (o?.data || []).flat();
  return { pages: all.filter((p) => p.uri).map((p) => ({ w: +p.width || 1000, h: +p.height || 1400, uri: p.uri })), rtl: o?.pageProgression === "rl" };
}
export class NoPictures extends Trouble {}
export async function pages(info, part = info.parts[0], signal) {
  let wrong = null;
  // everything is kept on two servers, and now and then one is resting
  for (const server of info.servers) try {
    const p = new URLSearchParams({ id: info.id, itemPath: info.dir, server, format: "json", requestUri: `/details/${info.id}`, ...(part && { subPrefix: part.name }) });
    const got = pagesFrom(await ask(`https://${server}/BookReader/BookReaderJSIA.php?${p}`, signal));
    if (got.pages.length) return got;
    break;
  } catch (e) {
    if (signal?.aborted) throw e;
    if (e.status === 400 || e.status === 404) break; // (it has no pictures of the pages)
    wrong ??= e;
  }
  throw wrong || new NoPictures("The Internet Archive has no pictures of these pages.  Its web page may have a file to download.");
}
// The address of a page that is to be `width` real pixels wide: the server halves the
// picture as often as it is told to.
export function picture(page, width) {
  let scale = 1;
  while (scale < 32 && page.w / (scale * 2) >= width * 0.85) scale *= 2;
  return `${page.uri}${page.uri.includes("?") ? "&" : "?"}scale=${scale}&rotate=0`;
}

// Which pages lie open together.  The cover is alone, and so is a page that is a picture of
// two already.  `shift` pairs them the other way, for scans with a page too many or too few.
export function spreads(pages, two, shift = false) {
  const out = [], wide = (p) => p.w > p.h * 1.15;
  for (let i = 0; i < pages.length; i++) {
    if (two && (shift || i > 0) && i + 1 < pages.length && !wide(pages[i]) && !wide(pages[i + 1])) out.push([i, ++i]);
    else out.push([i]);
  }
  return out;
}

// The address of a file that lets itself be fetched by other web pages.
// (It sends the whole of it, and not a part when asked for one.)
export const fileOf = (id, name) => `${SITE}cors/${encodeURIComponent(id)}/${name.split("/").map(encodeURIComponent).join("/")}`;

// What to call one part of an item on its own: "v01" says too little.
export function partName(title, part) {
  const word = (s) => s.toLowerCase().normalize("NFKD").replace(/[^\p{L}\p{N}]+/gu, "");
  const first = title.split(/\s+/).find((w) => word(w).length > 3) || title;
  return word(part).includes(word(first)) ? part : `${title}: ${part}`;
}

// "19 MB", or "" for what is too small to matter.
export const megabytes = (n) => (n >= 1e6 ? `${Math.round(n / 1e6).toLocaleString()} MB` : "");
// Fetch a whole file, telling told(so far, of) as it comes.
export async function fetchFile(id, name, size, told, signal) {
  const lost = () => new Trouble("The Internet Archive did not send the book.  Try again in a little while.");
  try {
    const r = await fetch(fileOf(id, name), { signal });
    if (!r.ok) throw lost();
    const got = [], of = +r.headers.get("content-length") || size;
    let n = 0;
    for (const reader = r.body.getReader(); ;) {
      const { done, value } = await reader.read();
      if (done) break;
      got.push(value);
      told((n += value.length), of);
    }
    const all = new Uint8Array(n);
    n = 0;
    for (const x of got) {
      all.set(x, n);
      n += x.length;
    }
    return all;
  } catch (e) {
    if (signal?.aborted) throw signal.reason;
    throw e instanceof Trouble ? e : lost();
  }
}

// A list that is remembered: the newest first, each once.
export const remember = (list, item, most) => [item, ...list.filter((x) => x.id !== item.id || x.part !== item.part)].slice(0, most);
