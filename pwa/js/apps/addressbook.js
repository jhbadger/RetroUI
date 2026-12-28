// Address Book: cards in a stack, in the manner of the Cardfile of Windows 1 to 3.
import * as fs from "../fs.js";
import { isMono } from "../appearance.js";
import { getTheme } from "../theme.js";
import { popup } from "../menus.js";
import { Button, Field, List, TextArea, Var, clamp, h } from "../ui.js";
import { alert, askString, confirm, openFile, saveFile } from "../dialogs.js";
import { copyItem, printPages } from "../accessories.js";
import { beep } from "../sound.js";
import { IMAGES_EXT, loadImage, toCanvas } from "./common.js";
import { TEXTS, birthdayText, cardText, fileKey, filed, fresh, isBlank, letterOf, mailLink, mapLink, matches, newCard, nextBirthday, parseBirthday, readBook, readVcards, telLink, title, webLink, writeBook, writeVcards } from "./addressbook-cards.js";

const HOME = "/Documents/Address Book.cards", LETTERS = ["#", ..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"], PICTURE = 240;
const ABOUT = `Each person has a card, and the cards are kept in alphabetical order.  Click a card behind to bring it to the front, or a letter to go to the first card under it.  Page Up and Page Down leaf through them.

Type in the box at the top to find a card by anything written on it.

Import Contacts, in the File menu, takes the .vcf file that a telephone or an e-mail program makes of its contacts.  Everything is saved as you type.`;
const open = new Map(); // path -> what is open there
const plural = (n, what) => `${n} ${what}${n === 1 ? "" : "s"}`;

export default async function addressbook(app, file) {
  app.aboutText = ABOUT;
  const contacts = file && fs.ext(file) === ".vcf" ? file : null;
  let path = contacts || !file ? HOME : file;
  if (!open.has(path)) {
    try {
      await openBook(app, path);
    } catch (e) {
      if (path !== HOME) throw e;
      // one that can't be read is left as it is, and never written over
      path = fs.unused(HOME);
      await alert(`“${fs.base(HOME)}” could not be read, so here is a new one.  The old one is still in Documents.\n\n${e.message}`, { icon: "caution" });
      await openBook(app, path);
    }
  } else open.get(path).win.activate();
  if (contacts) await open.get(path).bringIn(contacts);
}

async function openBook(app, path) {
  const book = fs.exists(path) ? readBook(await fs.text(path)) : { cards: [], byLast: false };
  if (open.has(path)) return open.get(path).win.activate(); // (opened twice at once)
  let cards = book.cards, sorted = [], front = null, gone = null, wide = 0;
  const byLast = new Var(book.byLast), view = new Var(app.get("view", "cards"));
  const isList = () => sorted.length > 0 && (view.value === "list" || !!find.value.trim());
  const at = () => sorted.indexOf(front);

  // ---- saving, a moment after the last change
  let timer = 0, writing = Promise.resolve(), told = false;
  const save = () => {
    clearTimeout(timer);
    timer = 0;
    const text = writeBook({ cards, byLast: byLast.value });
    return (writing = writing.then(() => fs.write(path, text)).then(() => (told = false), (e) => {
      if (!told) alert(`The cards could not be saved.\n\n${e.message}`, { icon: "stop" });
      told = true;
    }));
  };
  const touch = () => {
    clearTimeout(timer);
    timer = setTimeout(save, 500);
  };
  const flush = () => (timer ? save() : writing);
  const hiding = () => document.visibilityState === "hidden" && flush();
  document.addEventListener("visibilitychange", hiding);

  // ---- the front card
  const inputs = {}, acts = [];
  const line = (key, label, act = null, props = {}) => {
    const area = key === "address";
    const el = (inputs[key] = area ? h("textarea.ab-in", { rows: 3, spellcheck: false }) : h("input.ab-in", { type: "text", spellcheck: false, autocomplete: "off", ...props }));
    el.setAttribute("aria-label", label);
    if (["email", "web"].includes(key)) el.setAttribute("autocapitalize", "off");
    const go = act && Button(act[0], () => follow(act[1](el.value)), { tip: act[2] });
    if (go) acts.push(() => (go.style.visibility = act[1](el.value) ? "" : "hidden"));
    return h("div.ab-line" + (area ? ".top" : ""), h("span.ab-label", label), el, go || h("span"));
  };
  const follow = (to) => {
    if (!to) return;
    const a = h("a", { href: to });
    if (to.startsWith("http")) Object.assign(a, { target: "_blank", rel: "noopener noreferrer" });
    a.click();
  };
  const name = (inputs.name = h("input.ab-in.ab-name", { type: "text", spellcheck: false, autocomplete: "off", placeholder: "Name", ariaLabel: "Name" }));
  const photo = h("button.ab-photo", { title: "Picture", onclick: (e) => (front.picture ? popup(pictureMenu(), e) : choosePicture()) });
  const notesBox = TextArea("", { placeholder: "Notes", ariaLabel: "Notes" });
  inputs.notes = notesBox.text;
  const lines = h("div.ab-lines", line("company", "Company"), line("phone", "Phone", ["Call", telLink, "Call this number"], { type: "tel" }), line("mobile", "Mobile", ["Call", telLink, "Call this number"], { type: "tel" }),
    line("email", "E-mail", ["Write", mailLink, "Write to this address"], { inputMode: "email" }), line("web", "Web", ["Visit", webLink, "Open this page"], { inputMode: "url" }),
    line("address", "Address", ["Map", mapLink, "Find this address on OpenStreetMap"]), line("birthday", "Birthday", null, { placeholder: "12 May 1980" }));
  const card = h("div.ab-card.front", h("div.ab-head", name), h("div.ab-body", photo, lines, notesBox));
  for (const k of TEXTS) {
    inputs[k].addEventListener("input", () => {
      if (!front) return;
      front[k] = inputs[k].value;
      for (const fn of acts) fn();
      touch();
    });
    // a new name goes to its place once it is written
    inputs[k].addEventListener("change", () => front && arrange());
  }
  name.addEventListener("keydown", (e) => {
    if (e.key !== "Enter") return;
    e.preventDefault(); // (or the new line would go into the notes)
    (front?.plain ? inputs.notes : inputs.company).focus();
  });
  function fill() {
    card.hidden = !front;
    if (!front) return;
    for (const k of TEXTS) if (inputs[k].value !== front[k]) inputs[k].value = front[k];
    card.classList.toggle("plain", front.plain);
    photo.hidden = front.plain && !front.picture;
    photo.replaceChildren(front.picture ? h("img", { src: front.picture, alt: "" }) : "Picture");
    photo.classList.toggle("empty", !front.picture);
    for (const fn of acts) fn();
  }

  // ---- the cards behind it, each with its name showing
  const behind = h("div.ab-behind"), nothing = h("div.ab-nothing", h("div", "There are no cards yet."), h("div.row", Button("New Card", () => add()), Button("Import Contacts…", () => importContacts())),
    h("div.small", "Contacts from a telephone come in a .vcf file, which its contacts program can make."));
  const room = h("div.ab-room", behind, card, nothing);
  function stack() {
    const w = room.clientWidth, ht = room.clientHeight, n = sorted.length;
    nothing.hidden = n > 0;
    if (!w || !front) return behind.replaceChildren();
    const tall = card.firstChild.offsetHeight || 26, step = w < 500 ? 7 : 14, least = front.plain ? 180 : tall > 28 ? 420 : 350;
    const k = Math.min(n - 1, clamp(Math.floor((ht - 16 - least) / tall), ht > 260 ? 2 : 0, 9)), cw = w - 17 - k * step, ch = ht - 17 - k * tall;
    const put = (el, i) => Object.assign(el.style, { left: 8 + i * step + "px", top: 8 + (k - i) * tall + "px", width: cw + "px", height: ch + "px" });
    put(card, 0);
    const i0 = at();
    behind.replaceChildren(...Array.from({ length: k }, (_, j) => {
      const c = sorted[(i0 + k - j) % n], el = h("div.ab-card", { onclick: () => go(c) }, h("div.ab-head", h("span", title(c))));
      put(el, k - j);
      return el;
    }));
  }


  // ---- all of them in a list
  const list = List([], { onselect: (c) => isList() && setFront(c), onopen: (c) => c && openCard(c),
    render: (c) => h("div.ab-row", h("span", title(c)), h("span", c.plain ? c.notes.split("\n")[0] : c.mobile || c.phone), h("span", c.plain ? "" : c.email)) });
  list.classList.add("ab-list");
  let touched = false;
  list.list.addEventListener("pointerdown", (e) => (touched = e.pointerType === "touch"));
  list.list.addEventListener("click", (e) => touched && e.target.closest(".list-row") && list.item && openCard(list.item)); // a tap is enough

  // ---- finding
  const find = Field("", { placeholder: "Find", type: "search", ariaLabel: "Find", oninput: () => show(true) });
  find.onkeydown = (e) => {
    if (e.key === "Enter") {
      const c = list.item || list.items[0];
      if (find.value.trim() && c) openCard(c);
      else if (find.value.trim()) beep();
    } else if (e.key === "Escape" && find.value) {
      e.stopPropagation();
      find.value = "";
      show();
    } else if (e.key === "ArrowDown" && isList() && list.items.length) {
      e.preventDefault();
      if (list.index < 0) list.select(0);
      list.list.focus();
    }
  };
  const letters = LETTERS.map((l) => h("button.ab-letter", { onclick: () => letter(l), title: l === "#" ? "Everything that doesn't start with A to Z" : l }, l));
  const letterFor = (c) => letterOf(fileKey(c, byLast.value));
  function letter(l) {
    find.value = "";
    leave();
    if (!sorted.length) return show();
    const same = sorted.filter((c) => letterFor(c) === l);
    // the next one with that letter, or else the first card further on
    const c = same.length ? same[(same.indexOf(front) + 1) % same.length] : l === "#" ? sorted[0] : sorted.find((x) => letterFor(x) !== "#" && letterFor(x) > l) || sorted.at(-1);
    front = c;
    show();
  }

  // ---- showing it all
  const status = h("div.status");
  function arrange() {
    sorted = filed(cards, byLast.value);
    if (!sorted.includes(front)) front = sorted[0] || null;
    show();
  }
  function show(searching = false) {
    const on = isList(), q = find.value.trim(), found = q ? sorted.filter((c) => matches(c, q)) : sorted;
    room.hidden = on;
    list.hidden = !on;
    swap.text = view.value === "list" ? "Cards" : "List";
    if (on) {
      const same = found.length === list.items.length && found.every((c, i) => c === list.items[i]) && !dirtyList;
      if (!same) list.setItems(found);
      dirtyList = false;
      const i = searching ? (found.length ? 0 : -1) : found.indexOf(front);
      list.select(i, false);
    }
    fill();
    stack();
    mark(found, q);
  }
  let dirtyList = false;
  function mark(found = sorted, q = find.value.trim()) {
    const has = new Set(sorted.map(letterFor)), now = front && !q ? letterFor(front) : null;
    letters.forEach((b, i) => {
      b.classList.toggle("none", !has.has(LETTERS[i]));
      b.classList.toggle("on", LETTERS[i] === now);
    });
    status.textContent = q ? `${found.length ? plural(found.length, "card") : "No card"} with “${q}”` : front ? `Card ${at() + 1} of ${sorted.length}` : "No cards";
  }
  // An empty card that is left is thrown away.
  function leave(next = null) {
    if (!front || front === next || !isBlank(front)) return;
    cards = cards.filter((c) => c !== front);
    sorted = sorted.filter((c) => c !== front);
    front = null;
    dirtyList = true;
  }
  function setFront(c) {
    front = c;
    fill();
    mark();
  }
  function go(c) {
    if (document.activeElement && card.contains(document.activeElement)) document.activeElement.blur(); // (what was being written is filed first)
    leave(c);
    front = c;
    show();
  }
  function openCard(c) {
    find.value = "";
    setView("cards");
    go(c);
    win.el.focus({ preventScroll: true });
  }
  const setView = (v) => {
    view.value = v;
    app.set({ view: v });
    show();
  };
  function turn(n) {
    if (document.activeElement && card.contains(document.activeElement)) document.activeElement.blur();
    if (!sorted.length) return beep();
    const row = isList() ? list.items : sorted;
    if (!row.length) return beep();
    const i = row.indexOf(front), c = row[(i + n + row.length) % row.length];
    leave(c);
    front = c;
    show();
  }

  // ---- cards come and go
  function add(more = {}) {
    find.value = "";
    if (front) leave();
    front = newCard(more);
    cards.push(front);
    if (view.value === "list") setView("cards");
    arrange();
    name.focus();
  }
  function duplicate() {
    if (!front || isBlank(front)) return beep();
    const { id: _, ...rest } = front;
    add(rest);
    dirtyList = true;
    name.select();
    touch();
  }
  async function remove() {
    if (!front) return beep();
    const c = front;
    if (!isBlank(c) && !(await confirm(`Throw away the card of “${title(c)}”?`, { yes: "Throw Away", owner: win }))) return;
    const i = at();
    cards = cards.filter((x) => x !== c);
    gone = isBlank(c) ? gone : c;
    sorted = sorted.filter((x) => x !== c);
    front = sorted[Math.min(i, sorted.length - 1)] || null;
    show();
    touch();
  }
  function bringBack() {
    if (!gone) return beep();
    leave();
    cards.push(gone);
    front = gone;
    gone = null;
    find.value = "";
    arrange();
    touch();
  }

  // ---- pictures
  const pictureMenu = () => [{ label: "Change Picture…", command: choosePicture }, { label: "Remove Picture", disabled: !front?.picture, command: () => setPicture(front, "") }];
  function setPicture(c, s) {
    c.picture = s;
    fill();
    touch();
  }
  // Small enough to keep hundreds of them in one file.
  async function small(src) {
    const im = await loadImage(src), k = Math.min(1, PICTURE / Math.max(im.naturalWidth, im.naturalHeight));
    const c = toCanvas(im, im.naturalWidth * k, im.naturalHeight * k), g = c.getContext("2d");
    g.globalCompositeOperation = "destination-over"; // (what is see-through becomes white)
    g.fillStyle = "#fff";
    g.fillRect(0, 0, c.width, c.height);
    return c.toDataURL("image/jpeg", 0.85);
  }
  async function choosePicture() {
    const c = front, p = c && (await openFile({ title: "Picture", exts: IMAGES_EXT, dir: "/Pictures", owner: win }));
    if (!p) return;
    try {
      setPicture(c, await small(p));
    } catch (e) {
      alert(e.message, { icon: "stop", owner: win });
    }
  }

  // ---- contacts from elsewhere, and to it
  async function bringIn(p) {
    let got = [];
    try {
      got = readVcards(await fs.text(p));
    } catch (e) {
      return alert(e.message, { icon: "stop", owner: win });
    }
    if (!got.length) return alert(`There are no contacts in “${fs.base(p)}”.`, { icon: "stop", owner: win });
    const added = fresh(cards, got), there = got.length - added.length;
    if (!added.length) return alert(`${got.length === 1 ? "The contact" : `All ${got.length} contacts`} in “${fs.base(p)}” ${got.length === 1 ? "is" : "are"} in the book already.`, { owner: win });
    if (!(await confirm(`Add ${plural(added.length, "contact")} from “${fs.base(p)}” to “${fs.stem(path)}”?${there ? `\n\n${there === 1 ? "One more is" : `${there} more are`} in it already.` : ""}`, { yes: "Add", icon: "note", owner: win }))) return;
    status.textContent = "Adding…";
    for (const c of added) if (c.picture) c.picture = await small(c.picture).catch(() => "");
    leave();
    cards.push(...added);
    find.value = "";
    front = filed(added, byLast.value)[0];
    dirtyList = true;
    arrange();
    await save();
  }
  async function importContacts() {
    const p = await openFile({ title: "Import Contacts", exts: [".vcf"], owner: win });
    if (p) await bringIn(p);
  }
  const written = (some) => writeVcards(some.filter((c) => !isBlank(c)));
  async function exportTo(some, called) {
    const p = await saveFile({ title: "Export Contacts", initial: called.replaceAll("/", "-") + ".vcf", owner: win });
    if (p) await fs.write(p, written(some));
  }

  // ---- the menu's other things
  async function newBook() {
    const n = (await askString("Name of the new address book:", { initial: "Address Book 2", owner: win }))?.trim().replaceAll("/", "-");
    if (!n) return;
    const p = fs.unused(`/Documents/${n}.cards`);
    await fs.write(p, writeBook({ cards: [], byLast: byLast.value }));
    await openBook(app, p);
  }
  async function another() {
    const p = await openFile({ exts: [".cards", ".vcf"], owner: win });
    if (!p) return;
    if (fs.ext(p) === ".vcf") return bringIn(p);
    if (open.has(p)) return open.get(p).win.activate();
    await openBook(app, p).catch((e) => alert(`“${fs.base(p)}” could not be opened.\n\n${e.message}`, { icon: "stop" }));
  }
  function birthdays() {
    const all = sorted.filter((c) => !c.plain && c.birthday.trim()), known = all.map((c) => [c, parseBirthday(c.birthday)]).filter(([, b]) => b).map(([c, b]) => ({ c, b, ...nextBirthday(b) })).sort((a, b) => a.days - b.days);
    const rest = all.length - known.length, hint = "Write them as 12 May 1980, May 12 or 1980-05-12.";
    if (!known.length) return alert(all.length ? `None of the birthdays on the cards could be read.  ${hint}` : `No card has a birthday yet.  ${hint}`, { owner: win });
    const when = (n) => (n === 0 ? "Today" : n === 1 ? "Tomorrow" : `In ${n} days`);
    const box = List(known, { onopen: ({ c }) => (cards.includes(c) ? (win.activate(), openCard(c)) : beep()),
      render: ({ c, b, days, age }) => h("div.ab-row", h("span", title(c)), h("span", when(days)), h("span", birthdayText({ ...b, y: null }) + (age ? ` (${age})` : ""))) });
    app.window({ title: "Birthdays", width: 400, height: 260, owner: win }, h("div.fill.col.pad", box, h("div.small", rest ? `${plural(rest, "birthday")} could not be read.  ${hint}` : "The number is how old they will be.  Double-click one for the card.")));
  }
  const print = () => {
    const some = sorted.filter((c) => !isBlank(c));
    if (!some.length) return beep();
    printPages([h("div.ab-print", some.map((c) => {
      const [first, ...more] = cardText(c).split("\n");
      return h("div", h("b", first), more.length ? "\n" + more.join("\n") : "");
    }))], { margin: "0.75in" });
  };

  const swap = Button("List", () => setView(view.value === "list" ? "cards" : "list"), { minWidth: 60 });
  const bar = h("div.row.toolbar.ab-bar", Button("New", () => add()), Button("◂", () => turn(-1), { tip: "Previous card", width: 38 }), Button("▸", () => turn(1), { tip: "Next card", width: 38 }), find, swap);
  const it = (label, command, accel, more) => ({ label, command, accel, ...more }), none = () => !front;
  const win = app.window({ title: path === HOME ? "Address Book" : fs.stem(path), width: 540, height: matchMedia("(pointer: coarse)").matches ? 640 : 500, minWidth: 260, minHeight: 200, onclose: async () => {
    leave();
    await flush();
  }, menus: [
    ["File", () => [it("New Address Book…", newBook), it("Open…", another, "Cmd+O"), "-", it("Import Contacts…", importContacts), { label: "Export Contacts", disabled: none, menu: [
      it("This Card…", () => exportTo([front], title(front)), null, { disabled: none }), it("All Cards…", () => exportTo(sorted, fs.stem(path)), null, { disabled: none }), "-",
      it("All Cards to This Device", () => fs.download(fs.stem(path) + ".vcf", written(sorted), "text/vcard"), null, { disabled: none })] }, "-",
    it("Print…", print, "Cmd+P", { disabled: none }), "-", it("Close", () => win.close(), "Cmd+W")]],
    ["Edit", () => [it(gone ? `Bring Back “${title(gone).slice(0, 24)}”` : "Bring Back Card", bringBack, null, { disabled: !gone }), "-", it("Copy Card as Text", () => copyItem({ kind: "text", text: cardText(front) }), null, { disabled: none }), "-",
      it("Choose Picture…", choosePicture, null, { disabled: none }), it("Remove Picture", () => setPicture(front, ""), null, { disabled: () => !front?.picture })]],
    ["Card", () => [it("New Card", () => add(), "Cmd+N"), it("New Plain Card", () => add({ plain: true })), it("Duplicate", duplicate, "Cmd+D", { disabled: none }), it("Throw Away…", remove, null, { disabled: none }), "-",
      it("Previous", () => turn(-1), "PageUp"), it("Next", () => turn(1), "PageDown"), "-",
      it("Plain Card", () => {
        front.plain = !front.plain;
        show();
        touch();
      }, null, { check: () => !!front?.plain, disabled: none })]],
    ["View", () => [{ label: "Cards", radio: view, value: "cards", command: () => setView("cards") }, { label: "List", radio: view, value: "list", command: () => setView("list") }, "-",
      it("File by Last Name", () => {
        arrange();
        touch();
      }, null, { check: byLast }), "-", it("Find", () => find.focus(), "Cmd+F"), it("Birthdays…", birthdays)]]] },
  bar, h("div.ab-letters", letters), room, list, status);
  win.el.classList.toggle("ab-mono", isMono(getTheme()));
  win.onkey = (e, typing) => {
    if (e.key === "PageUp" || e.key === "PageDown") {
      if (list.contains(e.target)) return;
      e.preventDefault();
      turn(e.key === "PageUp" ? -1 : 1);
    } else if (typing || e.ctrlKey || e.metaKey || e.altKey) return;
    else if (e.key === "Delete" && front) remove();
    else if (/^\p{L}$/u.test(e.key) && !e.target.closest?.(".button, button")) letter(letterOf(e.key)); // a letter goes to its cards
  };
  win.ondestroy = () => {
    open.delete(path);
    document.removeEventListener("visibilitychange", hiding);
    flush();
  };
  const unwatch = new ResizeObserver(() => {
    const now = room.clientWidth * 1e5 + room.clientHeight;
    if (now === wide || room.hidden) return;
    wide = now;
    stack();
  });
  unwatch.observe(room);
  app.onEnd(() => unwatch.disconnect());
  app.onTheme(() => {
    win.el.classList.toggle("ab-mono", isMono(getTheme()));
    requestAnimationFrame(stack);
  });
  open.set(path, { win, bringIn });
  arrange();
  return win;
}
