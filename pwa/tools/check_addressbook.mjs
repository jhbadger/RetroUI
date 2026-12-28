#!/usr/bin/env node
// Checks the Address Book's cards, without a browser: filing, finding, birthdays, and
// contacts read from and written to .vcf files.
//
//     node pwa/tools/check_addressbook.mjs
import { TEXTS, birthdayText, cardText, filed, fresh, letterOf, mailLink, mapLink, matches, newCard, nextBirthday, parseBirthday, readBook, readVcards, telLink, title, webLink, writeBook, writeVcards, fileKey } from "../js/apps/addressbook-cards.js";

let passed = 0, failed = 0;
const ok = (v, what) => (v ? passed++ : (failed++, console.log("FAIL:", what)));
const eq = (got, want, what) => ok(JSON.stringify(got) === JSON.stringify(want), `${what}: ${JSON.stringify(got)}, not ${JSON.stringify(want)}`);
const say = (c) => Object.fromEntries(TEXTS.filter((k) => c[k]).map((k) => [k, c[k]]));
const PNG = "data:image/png;base64,iVBORw0KGgo=";

// ---- filing
const people = ["Aya Kimura", "Zoë Adams", "Østen Berg", "Kimura, Ken", "Martin King Jr.", "3 Cooks", "Plato", "Ωmega"].map((name) => newCard({ name }));
eq(filed(people, false).map(title), ["3 Cooks", "Aya Kimura", "Kimura, Ken", "Martin King Jr.", "Østen Berg", "Plato", "Zoë Adams", "Ωmega"], "as written");
eq(filed(people, true).map(title), ["Zoë Adams", "Østen Berg", "3 Cooks", "Aya Kimura", "Kimura, Ken", "Martin King Jr.", "Plato", "Ωmega"], "by last name");
eq(["Østen", "émile", "3 Cooks", "", "Ωmega", "“Quoted”"].map(letterOf), ["O", "E", "#", "#", "#", "Q"], "letters");
eq(fileKey(newCard({ name: "Bread for Friday", plain: true }), true), "Bread for Friday", "a plain card is filed as written");
eq(title(newCard({ email: "a@b.c" })), "a@b.c", "a card with no name");

// ---- finding
const aya = newCard({ name: "Aya Kimura", phone: "+81 (3) 1234-5678", address: "1 Hill St\nKyōto", notes: "likes tea" });
eq(["kyoto", "KIM aya", "31234", "3 1234", "tea hill", "coffee", "aya coffee", "99"].map((q) => matches(aya, q)), [true, true, true, true, true, false, false, false], "found");

// ---- birthdays
eq(["12 May 1980", "May 12", "12th of May", "sept. 3rd, 2001", "1980-05-12", "19800512", "--0512", "1604-05-12", "29 Feb", "29 Feb 2001", "31 April", "5/12", "Ma 3", "soon", ""].map((s) => { const b = parseBirthday(s); return b && birthdayText(b); }),
  ["12 May 1980", "12 May", "12 May", "3 September 2001", "12 May 1980", "12 May 1980", "12 May", "12 May", "29 February", null, null, null, null, null, null], "birthdays read");
const now = new Date(2026, 11, 28, 23, 30);
eq([nextBirthday({ y: 1980, m: 12, d: 28 }, now), nextBirthday({ y: null, m: 1, d: 1 }, now), nextBirthday({ y: 1990, m: 12, d: 27 }, now)], [{ days: 0, age: 46 }, { days: 4, age: null }, { days: 364, age: 37 }], "the next one");

// ---- where things lead
eq(["+1 (555) 010-7788", "555 0100 ext. 12", "none", ""].map(telLink), ["tel:+15550107788", "tel:5550100,12", "", ""], "telephones");
eq(["a.b@c.org", "a@b.c?bcc=x@y.z", "nobody"].map(mailLink), ["mailto:a.b@c.org", "", ""], "e-mail");
eq(["example.org/a", "http://example.org", "javascript:alert(1)", "data:text/html,x", "https://a@b.c", "two words"].map(webLink), ["https://example.org/a", "http://example.org/", "", "", "", ""], "web");
eq(mapLink("1 Hill St\nKyoto"), "https://www.openstreetmap.org/search?query=1%20Hill%20St%2C%20Kyoto", "maps");

// ---- kept and read back
const book = { cards: [{ ...aya, picture: PNG }, newCard({ name: "Milk", plain: true, notes: "2 pints" })], byLast: true };
eq(readBook(writeBook(book)), book, "a book comes back the same");
eq(readBook(writeBook({ cards: [newCard()], byLast: false })).cards.length, 0, "an empty card isn't kept");
for (const bad of ["", "{}", "[1]", "null", '{"kind":"retroui-cards"}']) {
  let e = null;
  try { readBook(bad); } catch (x) { e = x; }
  ok(e, `refused: ${bad}`);
}
const odd = readBook('{"kind":"retroui-cards","cards":[null,{"id":"a","name":5,"picture":"https://x.y/z.png"},{"id":"a","notes":{}}]}').cards;
eq([odd.length, odd[0].name, odd[0].picture, odd[1].notes, new Set(odd.map((c) => c.id)).size], [2, "5", "", "", 2], "odd ones are put right");

// ---- vCards: as Android writes them
const android = ["BEGIN:VCARD", "VERSION:2.1", "N;CHARSET=UTF-8;ENCODING=QUOTED-PRINTABLE:Garc=C3=ADa;Jos=C3=A9;;;", "FN;CHARSET=UTF-8;ENCODING=QUOTED-PRINTABLE:Jos=C3=A9=20=", "Garc=C3=ADa", "TEL;CELL:555-0100", "TEL;WORK;PREF:555-0101", "TEL;HOME:555-0102", "TEL;WORK;FAX:555-0103", "EMAIL;HOME:jose@example.org",
  "ADR;HOME;ENCODING=QUOTED-PRINTABLE:;;1 Main St=0D=0AApt 2;Springfield;IL;62701;USA", "ORG:Acme;Sales", "BDAY:1980-05-12", "NOTE;ENCODING=QUOTED-PRINTABLE:one=0Atwo", "PHOTO;ENCODING=BASE64;JPEG:/9j/4AAQ", " SkZJRg==", "", "END:VCARD", ""].join("\r\n");
const jose = readVcards(android)[0];
eq(say(jose), { name: "José García", company: "Acme, Sales", phone: "555-0101", mobile: "555-0100", email: "jose@example.org", address: "1 Main St\nApt 2\nSpringfield, IL 62701\nUSA", birthday: "12 May 1980", notes: "one\ntwo\nHome phone: 555-0102\nWork fax: 555-0103" }, "version 2.1");
eq(jose.picture, "data:image/jpeg;base64,/9j/4AAQSkZJRg==", "its picture");
// ---- as Apple and Google write them
const apple = "BEGIN:VCARD\nVERSION:3.0\nN:Kimura;Aya;;Dr.;\nFN:Dr. Aya Kimura\nitem1.EMAIL;type=INTERNET;type=pref:aya@example.jp\nitem1.X-ABLabel:_$!<Other>!$_\nTEL;type=CELL;type=VOICE:+81 90 1234\nBDAY;X-APPLE-OMIT-YEAR=1604:1604-03-02\nNOTE:a\\, b\\; c\\\\d\\ne \n folded\nEND:VCARD\nBEGIN:VCARD\nVERSION:4.0\nN:;;;;\nFN:\nORG:Tea House\nTEL;TYPE=\"voice,work\";VALUE=uri:tel:+81-75-1\nURL:https\\://tea.example\nBDAY:--0512\nPHOTO:data:image/png;base64,iVBORw0KGgo=\nEND:VCARD\nBEGIN:VCARD\nEND:VCARD";
const [a3, a4, none] = readVcards(apple);
eq(say(a3), { name: "Dr. Aya Kimura", mobile: "+81 90 1234", email: "aya@example.jp", birthday: "2 March", notes: "a, b; c\\d\ne folded" }, "version 3.0");
eq([say(a4), a4.picture, none], [{ name: "Tea House", phone: "+81-75-1", web: "https://tea.example", birthday: "12 May" }, PNG, undefined], "version 4.0");
eq([readVcards(""), readVcards("no contacts here: none"), readVcards("BEGIN:VCARD\nFN:cut short")], [[], [], []], "not contacts");
// ---- written and read again
const all = [jose, a3, a4, newCard({ name: "Tester, 日本語 ".repeat(9).trim(), notes: "semi;colon, back\\slash\nnew line" }), newCard({ name: "Odd", birthday: "in spring" })];
const out = writeVcards(all), back = readVcards(out);
eq(back.slice(0, 4).map(say), all.slice(0, 4).map(say), "there and back");
eq([back[0].picture, back[4].notes], [jose.picture, "Birthday: in spring"], "with pictures, and birthdays that aren't dates");
ok(out.split("\r\n").every((l) => Buffer.byteLength(l) <= 75), "no line is too long");
eq([fresh(all.slice(0, 4), back.slice(0, 4)).length, fresh([], [...back, ...back]).length, fresh([aya], [newCard({ name: "aya kimura" }), newCard({ name: "Aya Kimura", mobile: "+81-3-1234-5678" })]).length], [0, 5, 1], "what is there isn't added again");
eq(cardText(a4), "Tea House\nPhone: +81-75-1\nWeb: https://tea.example\nBirthday: 12 May", "as text");

console.log(`${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
