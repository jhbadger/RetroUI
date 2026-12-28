// The Address Book's cards: how they are kept, filed, searched, and read from and
// written as vCards, which is how telephones pass contacts on.  Knows nothing of the browser.

export const TEXTS = ["name", "company", "phone", "mobile", "email", "web", "address", "birthday", "notes"];
export const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
export const newCard = (more = {}) => ({ id: newId(), plain: false, ...Object.fromEntries(TEXTS.map((k) => [k, ""])), picture: "", ...more });
export const isBlank = (c) => !c.picture && TEXTS.every((k) => !c[k].trim());
export const title = (c) => c.name.trim() || c.company.trim() || c.email.trim() || c.mobile.trim() || c.phone.trim() || "(no name)";

const isPicture = (s) => typeof s === "string" && /^data:image\/(png|jpeg|gif|webp|bmp);base64,[A-Za-z0-9+/=]*$/.test(s);

// What is in a file, put right where it is odd.  Throws if it isn't an address book.
export function readBook(text) {
  let b = null;
  try {
    b = JSON.parse(text);
  } catch {
    // told below
  }
  if (b?.kind !== "retroui-cards" || !Array.isArray(b.cards)) throw new Error("That is not an address book.");
  const seen = new Set();
  const cards = b.cards.filter((c) => c && typeof c === "object").map((c) => {
    const card = newCard({ plain: c.plain === true, picture: isPicture(c.picture) ? c.picture : "" });
    for (const k of TEXTS) if (typeof c[k] === "string" || typeof c[k] === "number") card[k] = String(c[k]);
    if (typeof c.id === "string" && !seen.has(c.id)) card.id = c.id;
    seen.add(card.id);
    return card;
  });
  return { cards, byLast: b.byLast === true };
}
// (what is empty is left out)
export const writeBook = ({ cards, byLast }) => JSON.stringify({ kind: "retroui-cards", version: 1, byLast: !!byLast,
  cards: cards.filter((c) => !isBlank(c)).map((c) => Object.fromEntries(Object.entries(c).filter(([, v]) => v))) }, null, 1);

// --------------------------------------------------------------------------
// Filing and finding
// --------------------------------------------------------------------------
const ODD = { ø: "o", ł: "l", đ: "d", ð: "d", þ: "th", æ: "ae", œ: "oe", ß: "ss", ı: "i" };
export const fold = (s) => s.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").replace(/[øłđðþæœßı]/g, (c) => ODD[c]);

// What a card is filed under: "Aya Kimura" is under K if last names count, "Kimura, Aya" always.
export function fileKey(card, byLast = false) {
  const s = title(card);
  if (!byLast || card.plain || !card.name.trim() || s.includes(",")) return s;
  const words = s.split(/\s+/);
  let end = words.length;
  while (end > 2 && /^(jr|sr|ii|iii|iv|phd|md|esq)\.?$/i.test(words[end - 1])) end--;
  return [words[end - 1], ...words.slice(0, end - 1), ...words.slice(end)].join(" ");
}
export function letterOf(key) {
  const c = fold(key).match(/[\p{L}\p{N}]/u)?.[0] || "";
  return /[a-z]/.test(c) ? c.toUpperCase() : "#";
}
const order = new Intl.Collator(undefined, { numeric: true, sensitivity: "base" });
export const filed = (cards, byLast) => cards.map((c) => [fileKey(c, byLast), c]).sort(([a, x], [b, y]) => order.compare(a, b) || order.compare(title(x), title(y))).map(([, c]) => c);

// Every word has to be somewhere on the card; a number may be typed without its spaces and dashes.
export function matches(card, query) {
  const all = fold(TEXTS.map((k) => card[k]).join("\n")), digits = [card.phone, card.mobile, card.notes].map((s) => s.replace(/[\s().\-/]/g, "")).join("\n");
  const number = query.replace(/[\s().\-/]/g, "");
  if (/^\+?\d{3,}$/.test(number) && digits.includes(number)) return true;
  return fold(query).split(/\s+/).every((w) => all.includes(w));
}

// --------------------------------------------------------------------------
// Birthdays
// --------------------------------------------------------------------------
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
// {y, m, d} (y is null if it isn't said), or null.  "5/12" could be two days, so it is neither.
export function parseBirthday(s) {
  const t = String(s).trim().toLowerCase(), month = (w) => (w.length < 3 ? 0 : MONTHS.findIndex((m) => m.toLowerCase().startsWith(w)) + 1);
  let q, r = null;
  if ((q = /^(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})(?!\d)/.exec(t)) || (q = /^(\d{4})(\d\d)(\d\d)(?!\d)/.exec(t))) r = [+q[1], +q[2], +q[3]];
  else if ((q = /^--(\d\d)-?(\d\d)$/.exec(t))) r = [null, +q[1], +q[2]];
  else if ((q = /^(\d{1,2})(?:st|nd|rd|th)?\s+(?:of\s+)?([a-z]+)\.?,?(?:\s+(\d{4}))?$/.exec(t))) r = [q[3] ? +q[3] : null, month(q[2]), +q[1]];
  else if ((q = /^([a-z]+)\.?\s+(\d{1,2})(?:st|nd|rd|th)?,?(?:\s+(\d{4}))?$/.exec(t))) r = [q[3] ? +q[3] : null, month(q[1]), +q[2]];
  if (!r) return null;
  let [y, m, d] = r;
  if (y === 1604) y = null; // how some telephones say that the year isn't known
  return m >= 1 && m <= 12 && d >= 1 && d <= new Date(Date.UTC(y ?? 2000, m, 0)).getUTCDate() ? { y, m, d } : null;
}
export const birthdayText = ({ y, m, d }) => `${d} ${MONTHS[m - 1]}${y ? " " + y : ""}`;
// How many days until the next one, and the age it brings (or null).
export function nextBirthday({ y, m, d }, now = new Date()) {
  const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  let year = now.getFullYear();
  if (Date.UTC(year, m - 1, d) < today) year++;
  return { days: Math.round((Date.UTC(year, m - 1, d) - today) / 864e5), age: y && year > y ? year - y : null };
}

// --------------------------------------------------------------------------
// Where a card's telephone, e-mail and web address lead ("" if nowhere)
// --------------------------------------------------------------------------
export const telLink = (s) => {
  const n = s.trim().replace(/\s*(ext?\.?|x)\s*(\d+)\s*$/i, ",$2").replace(/[^\d+*#,]/g, "");
  return /\d/.test(n) ? "tel:" + n.replaceAll("#", "%23") : "";
};
export const mailLink = (s) => (/^[^\s@,;?&]+@[^\s@,;?&]+$/.test(s.trim()) ? "mailto:" + encodeURIComponent(s.trim()).replace("%40", "@") : "");
export function webLink(s) {
  const t = s.trim();
  if (!t || /\s/.test(t)) return "";
  try {
    const u = new URL(/^https?:\/\//i.test(t) ? t : "https://" + t);
    return u.hostname.includes(".") && !u.username ? u.href : "";
  } catch {
    return "";
  }
}
export const mapLink = (s) => (s.trim() ? "https://www.openstreetmap.org/search?query=" + encodeURIComponent(s.trim().replace(/\s*\n\s*/g, ", ")) : "");

export function cardText(c) {
  const lines = [title(c)];
  const say = (label, s) => s.trim() && lines.push(label + s.trim());
  if (!c.plain) {
    if (c.name.trim()) say("", c.company);
    say("", c.address);
    say("Phone: ", c.phone);
    say("Mobile: ", c.mobile);
    say("E-mail: ", c.email);
    say("Web: ", c.web);
    say("Birthday: ", c.birthday);
  }
  say("", c.notes);
  return lines.join("\n");
}

// --------------------------------------------------------------------------
// vCards: versions 2.1 (Android), 3.0 and 4.0
// --------------------------------------------------------------------------
const unescape = (s) => s.replace(/\\([\s\S])/g, (_, c) => (c === "n" || c === "N" ? "\n" : c));
const pieces = (s, at = ";") => { // split where the sign isn't escaped
  const out = [""];
  for (let i = 0; i < s.length; i++) {
    if (s[i] === "\\" && i + 1 < s.length) out[out.length - 1] += s[i] + s[++i];
    else if (s[i] === at) out.push("");
    else out[out.length - 1] += s[i];
  }
  return out;
};
function unquote(s, charset) { // =C3=A9
  const bytes = [];
  for (let i = 0; i < s.length; i++) {
    if (s[i] === "=" && /^[0-9a-f]{2}$/i.test(s.slice(i + 1, i + 3))) {
      bytes.push(parseInt(s.slice(i + 1, i + 3), 16));
      i += 2;
    } else bytes.push(...new TextEncoder().encode(s[i]));
  }
  let d;
  try {
    d = new TextDecoder(charset || "utf-8");
  } catch {
    d = new TextDecoder();
  }
  return d.decode(Uint8Array.from(bytes)).replace(/\r\n?/g, "\n");
}
function* properties(text) {
  const lines = text.replace(/^\ufeff/, "").split(/\r\n|\r|\n/);
  for (let i = 0; i < lines.length; i++) {
    let line = lines[i];
    while (/^[ \t]/.test(lines[i + 1] || "") && lines[i + 1].trim()) line += lines[++i].slice(1);
    if (/^[^:]*quoted-printable/i.test(line)) while (line.endsWith("=") && i + 1 < lines.length) line = line.slice(0, -1) + lines[++i];
    const q = /^((?:"[^"]*"|[^":])*):([\s\S]*)$/.exec(line);
    if (!q) continue;
    const [name, ...rest] = q[1].match(/(?:"[^"]*"|[^";])+/g) || [""], types = new Set();
    let quoted = false, charset = "";
    for (const p of rest) {
      const [k, v] = p.includes("=") ? [p.slice(0, p.indexOf("=")).trim().toLowerCase(), p.slice(p.indexOf("=") + 1).replaceAll('"', "")] : ["type", p];
      if (k === "charset") charset = v;
      else if (/^quoted-printable$/i.test(v)) quoted = true;
      else if (k === "type") for (const t of v.toLowerCase().split(",")) types.add(t.trim());
    }
    yield { name: name.replace(/^[^.]*\./, "").trim().toUpperCase(), types, value: quoted ? unquote(q[2], charset) : q[2] };
  }
}
export function readVcards(text) {
  const out = [];
  let c = null, extra = [], names = "", org = "", photo = "";
  const put = (key, value, label) => {
    const s = value.trim();
    if (!s || s === c[key]) return;
    if (!c[key]) c[key] = s;
    else extra.push(`${label}: ${s.replace(/\n/g, ", ")}`);
  };
  for (const { name, types, value } of properties(text)) {
    if (name === "BEGIN" && /^vcard$/i.test(value.trim())) {
      c = newCard();
      extra = [];
      names = org = photo = "";
    } else if (!c) continue;
    else if (name === "END") {
      c.name ||= names;
      if (!c.name && org) c.name = org;
      if (org !== c.name) c.company = org;
      if (extra.length) c.notes = [c.notes, extra.join("\n")].filter(Boolean).join("\n");
      if (isPicture(photo)) c.picture = photo;
      if (!isBlank(c)) out.push(c);
      c = null;
    } else if (name === "FN") c.name ||= unescape(value).trim();
    else if (name === "N") {
      const [last, first, middle, before, after] = pieces(value).map((s) => unescape(s).trim());
      names = [before, first, middle, last, after].filter(Boolean).join(" ");
    } else if (name === "ORG") org ||= pieces(value).map((s) => unescape(s).trim()).filter(Boolean).join(", ");
    else if (name === "TITLE") put("notes", unescape(value), "Title");
    else if (name === "TEL") {
      const n = unescape(value).trim().replace(/^tel:/i, "").replace(/;.*$/, ""), kind = ["work", "home", "fax", "pager"].filter((t) => types.has(t)).join(" ");
      if (types.has("fax") || types.has("pager")) extra.push(`${kind[0].toUpperCase()}${kind.slice(1)}: ${n}`);
      else if (types.has("cell") || types.has("iphone")) put("mobile", n, "Mobile");
      else put("phone", n, kind ? `${kind[0].toUpperCase()}${kind.slice(1)} phone` : "Phone");
    } else if (name === "EMAIL") put("email", unescape(value).replace(/^mailto:/i, ""), "E-mail");
    else if (name === "URL") put("web", unescape(value), "Web");
    else if (name === "ADR") {
      const [box = "", more = "", street = "", city = "", region = "", code = "", country = ""] = pieces(value).map((s) => unescape(s).trim());
      put("address", [box, more, street, [city, [region, code].filter(Boolean).join(" ")].filter(Boolean).join(", "), country].filter(Boolean).join("\n"), "Address");
    } else if (name === "BDAY") {
      const b = parseBirthday(value);
      put("birthday", b ? birthdayText(b) : unescape(value), "Birthday");
    } else if (name === "NOTE") c.notes = [unescape(value).trim(), c.notes].filter(Boolean).join("\n");
    else if (name === "PHOTO" && !photo) {
      const kind = [...types].find((t) => /jpe?g|png|gif|webp|bmp/.test(t))?.replace(/^image\//, "").replace("jpg", "jpeg") || "jpeg", s = value.replace(/\s/g, "");
      photo = /^data:/i.test(s) ? s.replace("\\,", ",").replace("\\;", ";") : `data:image/${kind};base64,${s}`;
    }
  }
  return out;
}

const escape = (s) => s.replace(/\\/g, "\\\\").replace(/\r?\n/g, "\\n").replace(/([,;])/g, "\\$1");
function folded(line) { // at most 75 bytes to a line, and no letter cut in two
  const out = [""], size = (ch) => (ch < "\x80" ? 1 : ch < "\u0800" ? 2 : ch < "\uffff" && ch.length === 1 ? 3 : 4);
  let n = 0;
  for (const ch of line) {
    if (n + size(ch) > 74) {
      out.push(" ");
      n = 1;
    }
    out[out.length - 1] += ch;
    n += size(ch);
  }
  return out.join("\r\n");
}
export function writeVcards(cards) {
  const lines = [];
  for (const c of cards) {
    const name = title(c), comma = name.indexOf(","), words = name.split(/\s+/);
    const [last, first] = comma > 0 ? [name.slice(0, comma).trim(), name.slice(comma + 1).trim()] : words.length > 1 ? [words.at(-1), words.slice(0, -1).join(" ")] : ["", name];
    lines.push("BEGIN:VCARD", "VERSION:3.0", `N:${escape(last)};${escape(first)};;;`, "FN:" + escape(name));
    const put = (head, s) => s.trim() && lines.push(head + escape(s.trim()));
    if (!c.plain) {
      put("ORG:", c.company);
      put("TEL;TYPE=VOICE:", c.phone);
      put("TEL;TYPE=CELL:", c.mobile);
      put("EMAIL;TYPE=INTERNET:", c.email);
      put("URL:", c.web);
      if (c.address.trim()) lines.push(`ADR;TYPE=HOME:;;${escape(c.address.trim())};;;;`);
    }
    const b = c.plain ? null : parseBirthday(c.birthday), two = (n) => String(n).padStart(2, "0");
    if (b) lines.push(b.y ? `BDAY:${String(b.y).padStart(4, "0")}-${two(b.m)}-${two(b.d)}` : `BDAY:--${two(b.m)}-${two(b.d)}`);
    put("NOTE:", c.plain || b || !c.birthday.trim() ? c.notes : [c.notes.trim(), "Birthday: " + c.birthday.trim()].filter(Boolean).join("\n"));
    const q = /^data:image\/(\w+);base64,(.*)$/.exec(c.picture);
    if (q) lines.push(`PHOTO;ENCODING=b;TYPE=${q[1].toUpperCase()}:${q[2]}`);
    lines.push("END:VCARD");
  }
  return lines.map(folded).join("\r\n") + "\r\n";
}

// The cards that aren't in the book yet: the same name with a number, an e-mail or whatever
// else there is the same counts as being there.
export function fresh(cards, incoming) {
  const numbers = (c) => [c.phone, c.mobile].map((s) => s.replace(/\D/g, "")).filter(Boolean), mark = (c) => [...numbers(c), c.email.trim().toLowerCase()].filter(Boolean);
  const known = new Map();
  const add = (c) => known.set(fold(title(c)), [...(known.get(fold(title(c))) || []), c]);
  cards.forEach(add);
  return incoming.filter((c) => {
    const mine = mark(c), there = (known.get(fold(title(c))) || []).some((o) => (mine.length ? mark(o).some((x) => mine.includes(x)) : !mark(o).length && o.notes.trim() === c.notes.trim() && o.address.trim() === c.address.trim()));
    if (!there) add(c);
    return !there;
  });
}
