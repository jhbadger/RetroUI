#!/usr/bin/env node
// Checks the Calendar's dates, repeats, reminders and .ics files, without a browser:
//
//     node pwa/tools/check_calendar.mjs
process.env.TZ = "America/Chicago"; // the clocks change there, which is part of the test
const { addMonths, bellOf, dateText, dayOf, due, fromIcs, fromIso, iso, merge, moment, nextDay, occurrences, onDay, parseDate, parseTime, repeatText, replace, rows, sideBySide, timeText, toIcs, weekStart, weekday } = await import("../js/apps/calendar-core.js");

let passed = 0, failed = 0;
const ok = (v, what) => (v ? passed++ : (failed++, console.log("FAIL:", what)));
const eq = (got, want, what) => ok(JSON.stringify(got) === JSON.stringify(want), `${what}: ${JSON.stringify(got)}, not ${JSON.stringify(want)}`);
const make = (date, more = {}) => ({ id: "a", title: "A", date, time: 540, mins: 60, where: "", notes: "", kind: "", remind: null, repeat: null, ...more });
const dates = (ev, from, to) => occurrences([].concat(ev), fromIso(from), fromIso(to)).map((o) => iso(o.day));
const NOW = fromIso("2026-12-28"); // a Monday

// ---- days and times
eq([weekday(NOW), iso(weekStart(NOW, 0)), iso(weekStart(NOW, 1)), weekday(dayOf(1969, 12, 28))], [1, "2026-12-27", "2026-12-28", 0], "weeks");
eq([iso(addMonths(fromIso("2027-01-31"), 1)), iso(addMonths(NOW, -12)), iso(addMonths(NOW, 1))], ["2027-02-28", "2025-12-28", "2027-01-28"], "months");
for (const [s, want] of [["12/28", "2026-12-28"], ["12/27", "2027-12-27"], ["1/5/27", "2027-01-05"], ["2028-02-29", "2028-02-29"], ["feb 29", "2028-02-29"], ["2/30/2027", null], ["Sept 3rd", "2027-09-03"], ["3 March 2027", "2027-03-03"],
  ["tomorrow", "2026-12-29"], ["mon", "2027-01-04"], ["Friday", "2027-01-01"], ["+3", "2026-12-31"], ["soon", null], ["", null], ["13/1", null]]) {
  const got = parseDate(s, NOW);
  eq(got === null ? null : iso(got), want, `date “${s}”`);
}
eq(iso(parseDate("5/1", NOW, true)), "2027-01-05", "the day first");
for (let d = NOW; d < NOW + 800; d += 7) if (parseDate(dateText(d), NOW) !== d || parseDate(dateText(d, { long: true }), NOW) !== d) ok(false, "a date reads its own writing");
eq(["9", "9:30 pm", "9.30pm", "1930", "12 am", "12:15pm", "noon", "7a", "9 p.m.", "25", "13 pm", "9:75", ""].map(parseTime), [540, 1290, 1290, 1170, 0, 735, 720, 420, 1260, null, null, null, null], "times");
for (let m = 0; m < 1440; m++) if (parseTime(timeText(m)) !== m || parseTime(timeText(m, true)) !== m) ok(false, "a time reads its own writing");

// ---- repeats
const rep = (date, repeat, more) => make(date, { repeat, ...more });
eq(dates(make("2026-12-28"), "2026-12-01", "2026-12-31"), ["2026-12-28"], "once");
eq(dates(rep("2026-12-28", { every: "day", n: 3, until: "2027-01-05" }), "2026-12-01", "2027-02-01"), ["2026-12-28", "2026-12-31", "2027-01-03"], "every third day");
eq(dates(rep("2026-12-28", { every: "week", n: 2, days: [1, 4] }), "2026-12-01", "2027-01-20"), ["2026-12-28", "2026-12-31", "2027-01-11", "2027-01-14"], "every other week");
eq(dates(rep("2026-12-31", { every: "month", n: 1 }), "2026-12-01", "2027-05-31"), ["2026-12-31", "2027-01-31", "2027-03-31", "2027-05-31"], "the 31st");
eq(dates(rep("2026-12-08", { every: "nth", n: 1 }), "2026-12-01", "2027-02-28"), ["2026-12-08", "2027-01-12", "2027-02-09"], "the second Tuesday");
eq(dates(rep("2026-12-29", { every: "nth", n: 1 }), "2026-12-01", "2027-02-28"), ["2026-12-29", "2027-01-26", "2027-02-23"], "the last Tuesday");
eq(dates(rep("2024-02-29", { every: "year", n: 1 }), "2025-01-01", "2032-12-31"), ["2028-02-29", "2032-02-29"], "the 29th of February");
eq(dates(rep("2026-12-28", { every: "day", n: 1, until: "2026-12-30" }, { skip: ["2026-12-29"] }), "2026-12-01", "2027-02-01"), ["2026-12-28", "2026-12-30"], "one left out");
eq(dates(make("2026-12-28", { time: null, days: 4 }), "2026-12-31", "2027-01-31"), ["2026-12-28"], "a long one is still there on its last day");
eq(dates(make("2026-12-28", { time: null, days: 4 }), "2027-01-01", "2027-01-31"), [], "and gone after it");
eq(repeatText(rep("2026-12-29", { every: "nth", n: 1 })), "every month on the last Tuesday", "a repeat in words");
const late = { ev: make("2026-12-28", { time: 1380, mins: 120 }), day: NOW };
eq([onDay(late, NOW), onDay(late, NOW + 1), onDay(late, NOW + 2)], [[1380, 1440], [0, 60], null], "past midnight");

// ---- places on the page
eq(sideBySide([["a", 540, 600], ["b", 570, 630], ["c", 600, 660], ["d", 700, 720]]).map((s) => [s.item, s.col, s.of]), [["a", 0, 2], ["b", 1, 2], ["c", 0, 2], ["d", 0, 1]], "side by side");
eq(rows(occurrences([make("2026-12-28", { title: "x", time: null, days: 3 }), make("2026-12-29", { title: "y" }), make("2026-12-31", { title: "z" })], NOW, NOW + 6), NOW, NOW + 6).map((o) => [o.ev.title, o.row]), [["x", 0], ["y", 1], ["z", 0]], "rows");

// ---- changing one of many
const weekly = rep("2026-12-07", { every: "week", n: 1, days: [1] }), third = { ev: weekly, day: fromIso("2026-12-21") }, all = (evs) => dates(evs, "2026-12-01", "2027-01-05");
const moved = { ...weekly, date: "2026-12-22", repeat: { every: "week", n: 1, days: [2] } };
eq(all(replace([weekly], third, moved, "one")), ["2026-12-07", "2026-12-14", "2026-12-22", "2026-12-28", "2027-01-04"], "move one");
eq(all(replace([weekly], third, moved, "later")), ["2026-12-07", "2026-12-14", "2026-12-22", "2026-12-29", "2027-01-05"], "move the later ones");
eq(all(replace([weekly], third, moved, "all")), ["2026-12-08", "2026-12-15", "2026-12-22", "2026-12-29", "2027-01-05"], "move all");
eq(all(replace([weekly], third, null, "one")), ["2026-12-07", "2026-12-14", "2026-12-28", "2027-01-04"], "delete one");
eq(all(replace([weekly], third, null, "later")), ["2026-12-07", "2026-12-14"], "delete the later ones");
eq(all(replace([weekly], third, null, "all")), [], "delete all");
eq(replace([weekly], { ev: weekly, day: fromIso("2026-12-07") }, null, "later"), [], "nothing is left of a series ended before it began");
const first = rep("2027-01-01", { every: "month", n: 1 });
eq(dates(replace([first], { ev: first, day: fromIso("2027-03-01") }, { ...first, date: "2027-02-28" }, "all"), "2027-02-01", "2027-04-30"), ["2027-02-28", "2027-03-28", "2027-04-28"], "monthly, moved over the end of a month");
eq(weekly, rep("2026-12-07", { every: "week", n: 1, days: [1] }), "the original is not touched (undo needs it)");

// ---- reminders
const bell = (ev, since, now) => due([ev], +new Date(since), +new Date(now)).map((o) => iso(o.day));
const nine = make("2026-12-28", { remind: 15 });
eq([bell(nine, "2026-12-28T08:44:00", "2026-12-28T08:44:59"), bell(nine, "2026-12-28T08:44:59", "2026-12-28T08:45:00"), bell(nine, "2026-12-28T08:45:00", "2026-12-28T10:00:00")], [[], ["2026-12-28"], []], "it rings once, on time");
eq(bell(make("2026-12-28", { remind: 10080 }), "2026-12-21T08:59:00", "2026-12-21T09:00:00"), ["2026-12-28"], "a week before");
eq(bell(make("2026-12-28", { time: null, days: 1, remind: 1440 }), "2026-12-27T08:59:00", "2026-12-27T09:00:00"), ["2026-12-28"], "the day before one of a whole day");
eq(bell(rep("2026-12-01", { every: "day", n: 1 }, { remind: 0 }), "2026-12-10T12:00:00", "2026-12-20T12:00:00"), ["2026-12-20"], "after ten days away, only the latest");
eq(bell(make("2026-12-28"), "2026-12-01T00:00:00", "2027-12-01T00:00:00"), [], "none asked for");
eq(new Date(bellOf({ ev: make("2027-03-14", { remind: 0 }), day: fromIso("2027-03-14") })).getHours(), 9, "nine o'clock on the day the clocks change");
eq((moment(fromIso("2027-03-15")) - moment(fromIso("2027-03-14"))) / 36e5, 23, "which has 23 hours");

// ---- .ics
const many = [nine, make("2026-12-24", { id: "b", title: "Christmas; at home, all of us\nand Zoë 🎄 " + "long ".repeat(30).trim(), time: null, mins: undefined, days: 3, notes: "a\\b", kind: "home", remind: 1440 }),
  rep("2026-12-28", { every: "week", n: 2, days: [1, 4], until: "2027-06-01" }, { id: "c", skip: ["2027-01-11"], where: "Room 5, left" }), rep("2026-12-29", { every: "nth", n: 1 }, { id: "d", remind: 0 }),
  rep("2026-12-08", { every: "nth", n: 3 }, { id: "e", time: 1380, mins: 120 }), rep("2024-02-29", { every: "year", n: 1 }, { id: "f", time: null, days: 1, mins: undefined, remind: 0 })];
const text = toIcs(many), back = fromIcs(text), bare = (e) => { const { id, uid, mins, days, ...rest } = e; return Object.fromEntries(Object.entries({ ...rest, long: mins ?? days }).filter((x) => x[1] !== undefined).sort()); };
eq(back.events.map(bare), many.map(bare), "out and in again");
ok(text.split("\r\n").every((l) => new TextEncoder().encode(l).length <= 75), "no line is too long");
const again = merge(many, back.events);
eq([again.events.length, again.added, again.renewed], [6, 0, 6], "importing one's own export doubles nothing");
const wrap = (...lines) => fromIcs(["BEGIN:VCALENDAR", "BEGIN:VEVENT", "UID:1", "SUMMARY:T", ...lines, "END:VEVENT", "END:VCALENDAR"].join("\r\n"));
const one = (...lines) => wrap(...lines).events[0];
eq((({ date, time, mins }) => [date, time, mins])(one("DTSTART:20261229T030000Z", "DURATION:PT1H30M")), ["2026-12-28", 1260, 90], "Greenwich time");
eq((({ date, time }) => [date, time])(one('DTSTART;TZID="Europe/London":20270720T010000')), ["2027-07-19", 1140], "another time zone");
eq((({ date, time }) => [date, time])(one("DTSTART;TZID=Central Standard Time:20270720T010000")), ["2027-07-20", 60], "a time zone nobody knows");
const tz = one("DTSTART;TZID=Asia/Tokyo:20261229T090000", "RRULE:FREQ=WEEKLY;BYDAY=TU,TH;COUNT=3");
eq([dates(tz, "2026-12-01", "2027-03-01")], [["2026-12-28", "2026-12-30", "2027-01-04"]], "a repeat in another time zone");
eq(dates(one("DTSTART:20261229T090000", "RRULE:FREQ=WEEKLY;BYDAY=TU,TH;COUNT=3"), "2026-12-01", "2027-03-01"), ["2026-12-29", "2026-12-31", "2027-01-05"], "so many times");
eq(dates(one("DTSTART;TZID=Asia/Tokyo:20261229T090000", "RRULE:FREQ=DAILY;COUNT=3"), "2026-12-01", "2027-03-01"), ["2026-12-28", "2026-12-29", "2026-12-30"], "so many times, in another time zone");
eq(wrap("DTSTART:20261229T090000", "RRULE:FREQ=MONTHLY;BYDAY=MO,TU;BYSETPOS=1").odd, 1, "a repeat it can't do is counted");
const series = fromIcs(`BEGIN:VCALENDAR\nBEGIN:VEVENT\nUID:s\nSUMMARY:S\nDTSTART:20261201T090000\nRRULE:FREQ=DAILY;COUNT=3\nEND:VEVENT\nBEGIN:VEVENT\nUID:s\nRECURRENCE-ID:20261202T090000\nDTSTART:20261205T100000\nSUMMARY:S moved\nEND:VEVENT\nEND:VCALENDAR`);
eq(dates(series.events, "2026-12-01", "2026-12-31"), ["2026-12-01", "2026-12-03", "2026-12-05"], "one of a series, moved");
let said = "";
try { fromIcs("hello"); } catch (e) { said = e.message; }
eq(said, "That is not a calendar file.", "not a calendar");

console.log(`${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
