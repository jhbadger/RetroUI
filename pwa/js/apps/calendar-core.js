// The Calendar's sums, with no drawing: days, times, repeats, reminders, and .ics files.
//
// A day is a whole number (days since 1 January 1970), so that adding one never trips
// over a change of the clocks.  An appointment is
//   {id, title, date: "2026-12-28", time: minutes after midnight or null (all day),
//    mins (how long) or days (how many, when all day), where, notes, kind,
//    remind: minutes before or null,
//    repeat: null or {every: "day" | "week" | "month" | "nth" | "year", n, days, until, wkst},
//    skip: [dates it does not happen on]}
// An occurrence is {ev, day}: the appointment, and the day this one of them begins.
export const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
export const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
export const KINDS = [["", "None"], ["work", "Work"], ["home", "Home"], ["health", "Health"], ["birthday", "Birthday"], ["travel", "Travel"], ["fun", "Fun"]];
export const ALL_DAY_BELL = 9 * 60; // reminders of whole days count from nine in the morning
const pad = (n, w = 2) => String(n).padStart(w, "0");
const mod = (a, b) => ((a % b) + b) % b;

// --------------------------------------------------------------------------
// Days and times
// --------------------------------------------------------------------------
export const dayOf = (y, m, d) => Math.round(Date.UTC(y, m - 1, d) / 864e5);
export function parts(day) {
  const d = new Date(day * 864e5);
  return { y: d.getUTCFullYear(), m: d.getUTCMonth() + 1, d: d.getUTCDate() };
}
export const weekday = (day) => mod(day + 4, 7); // Sunday is 0
export const monthDays = (y, m) => parts(dayOf(y, m + 1, 0)).d;
export function iso(day) {
  const { y, m, d } = parts(day);
  return `${pad(y, 4)}-${pad(m)}-${pad(d)}`;
}
export const fromIso = (s) => dayOf(...s.split("-").map(Number));
export const localDay = (ms) => {
  const d = new Date(ms);
  return dayOf(d.getFullYear(), d.getMonth() + 1, d.getDate());
};
export const today = () => localDay(Date.now());
export const minuteNow = (d = new Date()) => d.getHours() * 60 + d.getMinutes();
// The moment, in milliseconds, of a minute of a day, by the clock on the wall.
export function moment(day, min = 0) {
  const { y, m, d } = parts(day);
  return +new Date(y, m - 1, d, 0, min);
}
export const weekStart = (day, first = 0) => day - mod(weekday(day) - first, 7);
// The same day of another month, or that month's last.
export function addMonths(day, n) {
  const { y, m, d } = parts(day), t = y * 12 + m - 1 + n, yy = Math.floor(t / 12), mm = mod(t, 12) + 1;
  return dayOf(yy, mm, Math.min(d, monthDays(yy, mm)));
}
export function dateText(day, { year = true, long = false } = {}) {
  const { y, m, d } = parts(day), cut = (s) => (long ? s : s.slice(0, 3));
  return `${cut(DAYS[weekday(day)])}, ${cut(MONTHS[m - 1])} ${d}${year ? `, ${y}` : ""}`;
}
export function timeText(min, h24 = false) {
  const hr = Math.floor(mod(min, 1440) / 60), mm = pad(mod(min, 60));
  return h24 ? `${pad(hr)}:${mm}` : `${hr % 12 || 12}:${mm} ${hr < 12 ? "am" : "pm"}`;
}
// "9:00" "9.30 pm" "1930" "7a" "noon" -> minutes after midnight, or null
export function parseTime(text) {
  const s = text.trim().toLowerCase().replace(/\./g, (c, i, all) => (/\d/.test(all[i + 1] || "") ? ":" : ""));
  if (s === "noon") return 720;
  if (s === "midnight") return 0;
  const m = /^(\d{1,2})(?::?(\d\d))?\s*(a|p)?m?$/.exec(s);
  if (!m) return null;
  let hr = +m[1];
  const min = +(m[2] || 0);
  if (m[3]) {
    if (hr < 1 || hr > 12) return null;
    hr = (hr % 12) + (m[3] === "p" ? 12 : 0);
  }
  return hr < 24 && min < 60 ? hr * 60 + min : null;
}
// "Mon, Dec 28, 2026" "28 dec" "12/28" "2026-12-28" "tomorrow" "friday" "+3" -> a day, or null.
// A date without a year is the next one there is, counting from `now`.
export function parseDate(text, now = today(), dayFirst = false) {
  let s = text.trim().toLowerCase();
  const word = { today: 0, tomorrow: 1, yesterday: -1 }[s];
  if (word !== undefined) return now + word;
  let m = /^([+-]\d{1,4})$/.exec(s);
  if (m) return now + +m[1];
  const named = DAYS.findIndex((d) => s.length > 2 && d.toLowerCase().startsWith(s));
  if (named >= 0) return now + (mod(named - weekday(now), 7) || 7);
  s = s.replace(/^(sun|mon|tue|wed|thu|fri|sat)[a-z]*[\s,.]+/, "");
  let y, mo, d;
  if ((m = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(s))) [y, mo, d] = m.slice(1).map(Number);
  else if ((m = /^(\d{1,2})[/.](\d{1,2})(?:[/.](\d{4}|\d\d))?$/.exec(s))) {
    [mo, d] = dayFirst ? [+m[2], +m[1]] : [+m[1], +m[2]];
    y = m[3] && +m[3];
  } else {
    const name = (/[a-z]{3,}/.exec(s) || [""])[0];
    m = /^(?:([a-z]{3,})\.?\s*(\d{1,2})(?:st|nd|rd|th)?|(\d{1,2})(?:st|nd|rd|th)?\s*([a-z]{3,})\.?)(?:[\s,]+(\d{4}))?$/.exec(s);
    mo = MONTHS.findIndex((x) => x.toLowerCase().startsWith(name === "sept" ? "sep" : name)) + 1;
    if (!m || !mo) return null;
    d = +(m[2] || m[3]);
    y = m[5] && +m[5];
  }
  if (y && y < 100) y += 2000;
  const real = (yy) => mo >= 1 && mo <= 12 && d >= 1 && d <= monthDays(yy, mo);
  if (y) return real(y) ? dayOf(y, mo, d) : null;
  for (y = parts(now).y; y < parts(now).y + 9; y++) if (real(y) && dayOf(y, mo, d) >= now) return dayOf(y, mo, d);
  return null;
}

// --------------------------------------------------------------------------
// When appointments happen
// --------------------------------------------------------------------------
export const isAllDay = (ev) => ev.time === null || ev.time === undefined;
// How many days one of them touches.
export const span = (ev) => (isAllDay(ev) ? ev.days || 1 : Math.max(1, Math.ceil((ev.time + (ev.mins || 0)) / 1440)));
export const nth = (day) => Math.ceil(parts(day).d / 7); // the 1st, 2nd... of its weekday in the month
const isLast = (day) => parts(day).m !== parts(day + 7).m;

export function startsOn(ev, day) {
  const first = fromIso(ev.date), r = ev.repeat;
  if (day < first || ev.skip?.includes(iso(day))) return false;
  if (!r) return day === first;
  if (r.until && iso(day) > r.until) return false;
  const n = r.n || 1, a = parts(first), b = parts(day), months = (b.y - a.y) * 12 + b.m - a.m;
  switch (r.every) {
    case "day": return (day - first) % n === 0;
    case "week": {
      const wk = r.wkst ?? 1;
      return (r.days?.length ? r.days : [weekday(first)]).includes(weekday(day)) && ((weekStart(day, wk) - weekStart(first, wk)) / 7) % n === 0;
    }
    case "month": return b.d === a.d && months % n === 0;
    case "nth": return weekday(day) === weekday(first) && months % n === 0 && (nth(first) === 5 ? isLast(day) : nth(day) === nth(first));
    case "year": return b.d === a.d && b.m === a.m && (b.y - a.y) % n === 0;
  }
  return false;
}
// Every occurrence that touches the days from `from` to `to`, in order.
export function occurrences(events, from, to) {
  const out = [];
  for (const ev of events) {
    const first = fromIso(ev.date), lo = Math.max(first, from - span(ev) + 1);
    const hi = Math.min(to, !ev.repeat ? first : ev.repeat.until ? fromIso(ev.repeat.until) : to);
    for (let day = lo; day <= hi; day++) if (startsOn(ev, day)) out.push({ ev, day });
  }
  return out.sort(inOrder);
}
export const inOrder = (a, b) => a.day - b.day || (a.ev.time ?? -1) - (b.ev.time ?? -1) || span(b.ev) - span(a.ev) || a.ev.title.localeCompare(b.ev.title);
// The first occurrence on or after a day, within some years, or null.
export function nextDay(ev, from, years = 9) {
  for (let day = Math.max(fromIso(ev.date), from), end = day + years * 366; day <= end; day++) {
    if (startsOn(ev, day)) return day;
    if (!ev.repeat || (ev.repeat.until && iso(day) > ev.repeat.until)) return null;
  }
  return null;
}
// The part of a timed occurrence that is on one day: [from, to] in minutes, or null.
export function onDay({ ev, day }, on) {
  const from = Math.max(0, ev.time - (on - day) * 1440), to = Math.min(1440, ev.time + (ev.mins || 0) - (on - day) * 1440);
  return on < day || on >= day + span(ev) ? null : [from, to];
}
// Appointments at the same time stand side by side: gives each [item, from, to] a column and how many there are.
export function sideBySide(items) {
  const out = [];
  let group = [], end = -1;
  const close = () => {
    const of = Math.max(0, ...group.map((g) => g.col + 1));
    for (const g of group) out.push({ ...g, of });
    group = [];
  };
  for (const [item, from, to0] of [...items].sort((a, b) => a[1] - b[1] || b[2] - a[2])) {
    const to = Math.max(to0, from + 20); // a short one still takes the room of its name
    if (from >= end) close();
    let col = 0;
    while (group.some((g) => g.col === col && g.to > from)) col++;
    group.push({ item, from, to, col });
    end = group.length === 1 ? to : Math.max(end, to);
  }
  close();
  return out;
}
// Rows for bars across a week (or a day): each occurrence gets the first row free on all its days.
export function rows(occs, from, to) {
  const taken = [];
  return occs.map((o) => {
    const a = Math.max(from, o.day), b = Math.min(to, o.day + span(o.ev) - 1);
    let row = 0;
    const free = (r) => { for (let d = a; d <= b; d++) if (taken[r]?.has(d)) return false; return true; };
    while (!free(row)) row++;
    taken[row] ||= new Set();
    for (let d = a; d <= b; d++) taken[row].add(d);
    return { ...o, a, b, row };
  });
}

// --------------------------------------------------------------------------
// Changing them
// --------------------------------------------------------------------------
export const newId = () => Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 10);

// A weekly appointment begins on the first of its own days.
export function settle(ev) {
  if (ev.repeat?.every === "week" && ev.repeat.days?.length) {
    let day = fromIso(ev.date);
    while (!ev.repeat.days.includes(weekday(day))) day++;
    ev.date = iso(day);
  }
  return ev;
}
export function shift(ev, days) {
  const out = structuredClone(ev), move = (s) => iso(fromIso(s) + days);
  out.date = move(ev.date);
  if (ev.skip) out.skip = ev.skip.map(move);
  if (ev.repeat?.days) out.repeat.days = ev.repeat.days.map((d) => mod(d + days, 7)).sort();
  return out;
}
// Put `changed` (or nothing, to delete) in the place of an occurrence.  Which: "all", "one" or "later".
// `changed.date` is the day this very occurrence should have.  Gives the new list of appointments.
export function replace(events, { ev, day }, changed, which = "all") {
  const others = events.filter((e) => e !== ev), old = structuredClone(ev);
  if (!ev.repeat || (which === "later" && nextDay(ev, fromIso(ev.date)) === day)) which = "all";
  if (which === "all") {
    if (!changed) return others;
    const by = fromIso(changed.date) - day, out = { ...changed, id: ev.id };
    // the same kind of repeat keeps its past; another kind begins from this one
    if (ev.repeat && changed.repeat?.every === ev.repeat.every) {
      out.date = iso(fromIso(ev.date) + by);
      // (moved over the end of a month, "day 1" would become 31 rather than 28)
      if (!["day", "week"].includes(ev.repeat.every) && !startsOn({ ...out, skip: null }, fromIso(changed.date))) out.date = changed.date;
    }
    if (out.repeat && ev.skip) out.skip = ev.skip.map((s) => iso(fromIso(s) + by));
    return [...others, settle(out)];
  }
  const { skip, uid, ...rest } = changed || {};
  if (which === "one") {
    old.skip = [...(old.skip || []), iso(day)];
    return [...others, old, ...(changed ? [{ ...rest, id: newId(), repeat: null }] : [])];
  }
  old.repeat.until = iso(day - 1);
  return [...others, old, ...(changed ? [settle({ ...rest, id: newId(), ...(skip && { skip }) })] : [])];
}

// --------------------------------------------------------------------------
// Reminders
// --------------------------------------------------------------------------
export const startOf = ({ ev, day }) => moment(day, isAllDay(ev) ? ALL_DAY_BELL : ev.time);
export function bellOf(o) {
  return startOf(o) - o.ev.remind * 60000;
}
// The occurrences whose reminder falls after `since` and not after `now`: for each
// appointment only the latest, so a week away doesn't bring seven of the same.
export function due(events, since, now) {
  const out = [];
  for (const ev of events) {
    if (ev.remind === null || ev.remind === undefined) continue;
    const ahead = Math.ceil(ev.remind / 1440) + 1;
    let hit = null;
    for (const o of occurrences([ev], localDay(since) - 1, localDay(now) + ahead)) {
      const at = bellOf(o);
      if (at > since && at <= now) hit = o;
    }
    if (hit) out.push(hit);
  }
  return out.sort(inOrder);
}
export function remindText(mins) {
  if (mins === null || mins === undefined) return "None";
  if (!mins) return "When it starts";
  for (const [n, name] of [[10080, "week"], [1440, "day"], [60, "hour"], [1, "minute"]]) if (mins % n === 0) return `${mins / n} ${name}${mins === n ? "" : "s"} before`;
}
export function repeatText(ev) {
  const r = ev.repeat;
  if (!r) return "";
  const n = r.n || 1, first = fromIso(ev.date), each = (one) => (n === 1 ? `every ${one}` : `every ${n} ${one}s`);
  const s = { day: () => each("day"), year: () => each("year"), month: () => `${each("month")} on day ${parts(first).d}`,
    nth: () => `${each("month")} on the ${["first", "second", "third", "fourth", "last"][nth(first) - 1]} ${DAYS[weekday(first)]}`,
    week: () => `${each("week")} on ${(r.days?.length ? r.days : [weekday(first)]).map((d) => DAYS[d].slice(0, 3)).join(", ")}` }[r.every]();
  return s + (r.until ? ` until ${dateText(fromIso(r.until))}` : "");
}
export const matches = (ev, words) => words.toLowerCase().split(/\s+/).filter(Boolean).every((w) => `${ev.title} ${ev.where || ""} ${ev.notes || ""}`.toLowerCase().includes(w));

// --------------------------------------------------------------------------
// .ics files (RFC 5545), which other calendars read and write
// --------------------------------------------------------------------------
const TWO = ["SU", "MO", "TU", "WE", "TH", "FR", "SA"];
const escape = (s) => s.replace(/([\\;,])/g, "\\$1").replace(/\r?\n/g, "\\n");
const unescape = (s) => s.replace(/\\([nN\\;,])/g, (_, c) => (/n/i.test(c) ? "\n" : c));
const stamp = (day, min) => iso(day + Math.floor(min / 1440)).replaceAll("-", "") + `T${pad(Math.floor(mod(min, 1440) / 60))}${pad(mod(min, 60))}00`;
function fold(line) { // no line longer than 75 bytes
  const out = [], enc = new TextEncoder();
  let now = "", size = 0;
  for (const ch of line) {
    const n = enc.encode(ch).length;
    if (size + n > 74) {
      out.push(now);
      now = " ";
      size = 1;
    }
    now += ch;
    size += n;
  }
  return [...out, now].join("\r\n");
}
export function toIcs(events, now = new Date()) {
  const made = now.toISOString().replace(/[-:]|\.\d+/g, ""), out = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//RetroUI//Calendar//EN"];
  for (const ev of events) {
    const first = fromIso(ev.date), whole = isAllDay(ev), plain = (s) => s.replaceAll("-", ""), r = ev.repeat;
    out.push("BEGIN:VEVENT", `UID:${ev.uid || ev.id + "@retroui"}`, `DTSTAMP:${made}`, `SUMMARY:${escape(ev.title)}`);
    if (whole) out.push(`DTSTART;VALUE=DATE:${plain(ev.date)}`, `DTEND;VALUE=DATE:${plain(iso(first + (ev.days || 1)))}`);
    else out.push(`DTSTART:${stamp(first, ev.time)}`, `DTEND:${stamp(first, ev.time + (ev.mins || 0))}`);
    if (r) {
      const rule = [`FREQ=${{ day: "DAILY", week: "WEEKLY", month: "MONTHLY", nth: "MONTHLY", year: "YEARLY" }[r.every]}`];
      if (r.n > 1) rule.push(`INTERVAL=${r.n}`);
      if (r.every === "week") rule.push(`BYDAY=${(r.days?.length ? r.days : [weekday(first)]).map((d) => TWO[d]).join(",")}`);
      if (r.every === "nth") rule.push(`BYDAY=${nth(first) === 5 ? -1 : nth(first)}${TWO[weekday(first)]}`);
      if (r.wkst === 0) rule.push("WKST=SU");
      if (r.until) rule.push(`UNTIL=${plain(r.until)}${whole ? "" : "T235959"}`);
      out.push(`RRULE:${rule.join(";")}`);
      for (const s of ev.skip || []) out.push(whole ? `EXDATE;VALUE=DATE:${plain(s)}` : `EXDATE:${stamp(fromIso(s), ev.time)}`);
    }
    if (ev.where) out.push(`LOCATION:${escape(ev.where)}`);
    if (ev.notes) out.push(`DESCRIPTION:${escape(ev.notes)}`);
    if (ev.kind) out.push(`CATEGORIES:${ev.kind.toUpperCase()}`);
    if (ev.remind !== null && ev.remind !== undefined) {
      const m = ev.remind - (whole ? ALL_DAY_BELL : 0);
      out.push("BEGIN:VALARM", "ACTION:DISPLAY", `DESCRIPTION:${escape(ev.title)}`, `TRIGGER:${m > 0 ? "-" : ""}PT${Math.abs(m)}M`, "END:VALARM");
    }
    out.push("END:VEVENT");
  }
  return [...out, "END:VCALENDAR"].map(fold).join("\r\n") + "\r\n";
}

// "20261228" or "20261228T090000[Z]", perhaps in another time zone -> {day, min} by the clock here
function readWhen({ value, args }) {
  const m = /^(\d{4})(\d\d)(\d\d)(?:T(\d\d)(\d\d)(\d\d)?(Z)?)?$/.exec(value.trim());
  if (!m) return null;
  const [y, mo, d, hr, mi] = m.slice(1, 6).map((v) => +(v || 0));
  if (!m[4]) return { day: dayOf(y, mo, d), min: null };
  const here = (ms) => ({ day: localDay(ms), min: minuteNow(new Date(ms)) }), utc = Date.UTC(y, mo - 1, d, hr, mi);
  if (m[7]) return here(utc);
  if (args.TZID) {
    try {
      const f = new Intl.DateTimeFormat("en-US", { timeZone: args.TZID, hourCycle: "h23", year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric" });
      const ahead = (ms) => {
        const p = Object.fromEntries(f.formatToParts(ms).map((x) => [x.type, +x.value]));
        return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute) - ms;
      };
      return here(utc - ahead(utc - ahead(utc)));
    } catch {
      // a zone with a name of its own: take the time as it is written
    }
  }
  return { day: dayOf(y, mo, d), min: hr * 60 + mi };
}
function readLength(s) { // "-PT15M", "P1DT2H" -> minutes
  const m = /^([+-]?)P(?:(\d+)W)?(?:(\d+)D)?(?:T(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?)?$/.exec(s.trim());
  return m && (m[1] === "-" ? -1 : 1) * (+(m[2] || 0) * 10080 + +(m[3] || 0) * 1440 + +(m[4] || 0) * 60 + +(m[5] || 0));
}
// A repeat this calendar can do, or null.  `day` is the first day.
function readRule(text, day, min) {
  const r = Object.fromEntries(text.toUpperCase().split(";").map((p) => p.split("="))), n = +(r.INTERVAL || 1), { m, d } = parts(day);
  const known = ["FREQ", "INTERVAL", "BYDAY", "BYMONTHDAY", "BYMONTH", "UNTIL", "COUNT", "WKST"];
  if (Object.keys(r).some((k) => !known.includes(k))) return null;
  if ((r.BYMONTHDAY && r.BYMONTHDAY !== String(d)) || (r.BYMONTH && (r.BYMONTH !== String(m) || r.FREQ !== "YEARLY"))) return null;
  const by = r.BYDAY?.split(",").map((s) => /^([+-]?\d+)?(SU|MO|TU|WE|TH|FR|SA)$/.exec(s));
  if (by?.some((b) => !b)) return null;
  const out = { every: { DAILY: "day", WEEKLY: "week", MONTHLY: "month", YEARLY: "year" }[r.FREQ], n };
  if (!out.every) return null;
  const days = by && [...new Set(by.map((b) => TWO.indexOf(b[2])))].sort();
  if (out.every === "week") {
    if (by) out.days = days;
    if (r.WKST === "SU") out.wkst = 0;
  } else if (by && out.every === "day" && n === 1 && by.every((b) => !b[1])) Object.assign(out, { every: "week", days });
  else if (by && out.every === "month" && by.length === 1 && days[0] === weekday(day) && (+by[0][1] === nth(day) || (+by[0][1] === -1 && nth(day) === 5))) out.every = "nth";
  else if (by) return null;
  if (r.UNTIL) {
    const u = readWhen({ value: r.UNTIL, args: {} });
    if (!u) return null;
    out.until = iso(u.day - (min !== null && u.min !== null && u.min < min ? 1 : 0));
  } else if (r.COUNT) {
    const ev = { date: iso(day), repeat: out };
    let last = day;
    for (let k = 1, at = day; k < Math.min(+r.COUNT, 5000); k++) {
      at = nextDay(ev, at + 1, 100);
      if (at === null) break;
      last = at;
    }
    out.until = iso(last);
  }
  return out;
}
// Gives {events, odd}: `odd` counts repeats it can't do, of which only the first is kept.
export function fromIcs(text) {
  if (!/BEGIN:VCALENDAR/i.test(text)) throw new Error("That is not a calendar file.");
  const lines = text.replace(/\r?\n[ \t]/g, "").split(/\r?\n/), events = [], moved = [];
  let ev = null, inside = [], odd = 0;
  for (const line of lines) {
    const m = /^([A-Za-z0-9-]+)((?:;[^=:;]+=(?:"[^"]*"|[^:;]*))*):(.*)$/.exec(line);
    if (!m) continue;
    const name = m[1].toUpperCase(), value = m[3];
    const args = Object.fromEntries([...m[2].matchAll(/;([^=]+)=(?:"([^"]*)"|([^;]*))/g)].map((a) => [a[1].toUpperCase(), a[2] ?? a[3]]));
    if (name === "BEGIN") {
      inside.push(value.toUpperCase());
      if (inside.at(-1) === "VEVENT") ev = { skip: [] };
    } else if (name === "END") {
      const what = inside.pop();
      if (what === "VEVENT" && ev) finish(ev);
      if (what === "VEVENT") ev = null;
    } else if (ev && inside.at(-1) === "VEVENT") {
      if (name === "EXDATE") for (const v of value.split(",")) ev.skip.push({ value: v, args });
      else ev[name] ??= { value, args };
    } else if (ev && inside.at(-1) === "VALARM" && name === "TRIGGER" && args.RELATED !== "END") ev.trigger ??= readLength(value);
  }
  function finish(e) {
    const at = e.DTSTART && readWhen(e.DTSTART), end = e.DTEND && readWhen(e.DTEND);
    if (!at || e.STATUS?.value.toUpperCase() === "CANCELLED") return;
    const whole = at.min === null, long = e.DURATION && readLength(e.DURATION.value), str = (k) => unescape(e[k]?.value || "").trim();
    const out = { id: newId(), title: str("SUMMARY") || "Untitled", date: iso(at.day), time: at.min };
    if (whole) out.days = Math.max(1, end ? end.day - at.day : Math.round((long || 1440) / 1440));
    else out.mins = Math.max(0, end ? (end.day - at.day) * 1440 + (end.min || 0) - at.min : long || 0);
    const kind = str("CATEGORIES").toLowerCase();
    Object.assign(out, { where: str("LOCATION"), notes: str("DESCRIPTION"), kind: KINDS.some((k) => k[0] === kind) ? kind : "", remind: null, repeat: null });
    if (Number.isFinite(e.trigger)) out.remind = Math.max(0, (whole ? ALL_DAY_BELL : 0) - e.trigger);
    if (e.UID) out.uid = e.UID.value;
    if (e["RECURRENCE-ID"]) {
      const was = readWhen(e["RECURRENCE-ID"]);
      if (was) moved.push([e.UID?.value, iso(was.day)]);
      if (out.uid && was) out.uid += "/" + iso(was.day);
    } else if (e.RRULE) {
      // days are given by the clock of the file's time zone; here they may be the day before or after
      const written = /^(\d{4})(\d\d)(\d\d)/.exec(e.DTSTART.value), there = dayOf(+written[1], +written[2], +written[3]);
      out.repeat = readRule(e.RRULE.value, there, at.min);
      if (out.repeat?.days) out.repeat.days = out.repeat.days.map((d) => mod(d + at.day - there, 7)).sort();
      if (out.repeat && /COUNT=/i.test(e.RRULE.value)) out.repeat.until = iso(fromIso(out.repeat.until) + at.day - there);
      if (!out.repeat) odd++;
      const skip = e.skip.map(readWhen).filter(Boolean).map((w) => iso(w.day));
      if (skip.length) out.skip = skip;
    }
    events.push(out);
  }
  for (const [uid, date] of moved) { // one of a series that was changed by itself
    const all = events.find((x) => x.uid === uid && x.repeat);
    if (all) (all.skip ||= []).push(date);
  }
  return { events, odd };
}
// Add those of a file to a list; ones that are there already (the same UID) are renewed.
export function merge(events, more) {
  const key = (e) => e.uid || e.id + "@retroui", now = new Map(events.map((e) => [key(e), e]));
  let added = 0, renewed = 0;
  for (const e of more) {
    const old = now.get(key(e));
    old ? renewed++ : added++;
    now.set(key(e), old ? { ...e, id: old.id } : e);
  }
  return { events: [...now.values()], added, renewed };
}
