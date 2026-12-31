// The window for reading of Magazine Rack and the programs like it (rack.js): the pages of one
// item, one or two at a time.
import { Button, Label, List, Scroller, Separator, Slider, clamp, h, spring } from "../ui.js";
import { alert, askString, confirm, dialog } from "../dialogs.js";
import { launch } from "../app.js";
import { pdfBook } from "../pdf.js";
import * as fs from "../fs.js";
import * as core from "./magazines-core.js";

const LARGE = 60e6; // bytes that are not fetched without asking
const ZOOMS = [1, 1.25, 1.5, 2, 2.5, 3, 4, 6];

// Items that hold a whole run: which one?  `last` is the name of the one read last.
async function choosePart(info, owner, nouns, last) {
  let picked = info.parts.find((p) => p.name === last) || null;
  const list = List(info.parts.map((p) => p.title + (p.drawn && core.megabytes(p.size) ? `  (${core.megabytes(p.size)})` : "")), { onselect: (_, i) => (picked = info.parts[i]), onopen: () => ok() });
  list.classList.add("mag-parts");
  const body = h("div.col", Label(`“${info.title}” holds ${info.parts.length} ${nouns[1]}.  Which one?`, { className: "message" }), list);
  if (picked) setTimeout(() => list.select(info.parts.indexOf(picked)), 50); // (once it can scroll there)
  const ok = () => body.closest(".window")?.querySelector(".buttons .button:last-child")?.invoke();
  const got = await dialog(body, { buttons: ["Cancel", "Read"], focus: list.list, owner, check: (b) => b !== "Read" || !!picked });
  return got === "Read" ? picked : null;
}

// spec: the program's, as in rack.js.  item: { id, title, date, part, partTitle }.  seen(item) is
// told where the reader is, to be remembered; was(id, part) gives what was, with its page, and
// without a part the one read last.
export async function openReader(app, spec, item, seen, was) {
  const { stock, item: nouns } = spec, Item = nouns[0][0].toUpperCase() + nouns[0].slice(1);
  let shift = false, info = null, part = null, pages = [], rtl = false, groups = [], at = 0, two = app.get("two", "auto"), zoom = 1, showing = false, going = new AbortController(), noted = 0, turn = 0, book = null, seeing = null, pdfGoing = null;
  const b = (text, fn, tip) => Button(text, fn, { minWidth: 32, tip });
  const stage = h("div.mag-stage", { tabIndex: 0 }), sheet = h("div.mag-sheet"), message = h("div.mag-message", "Fetching the pages…"), small = h("div.mag-grid.mag-small", { hidden: true });
  const leave = h("button.mag-leave", { ariaLabel: "Leave the full screen", title: "Leave the full screen", onclick: () => document.exitFullscreen() }, "✕");
  stage.append(sheet, message);
  const smallScroller = Scroller(small, { unit: 80 }), room = h("div.mag-stage-room", stage, leave);
  smallScroller.classList.add("mag-all");
  smallScroller.hidden = true;
  const count = Label("", { className: "label mag-count" }), slider = Slider({ min: 0, max: 1, value: 0, page: 10, onchange: (v) => {
    tell(v);
    clearTimeout(slid);
    slid = setTimeout(() => go(v), 180);
  } });
  let slid = 0, guess = false;
  const twoBtn = b("Two Pages", () => setTwo(isTwo() ? "one" : "two"), "One page or two (T)"), allBtn = b("All Pages", () => all(!showing), "Every page, small (P)");
  const turnBtn = b("Right to Left", () => setRtl(!rtl), "Which way the pages go (R)");
  turnBtn.hidden = !spec.direction;
  const textBtn = b("As Text", () => asText(), "The book's own words, in the Reader");
  textBtn.hidden = true;
  const mi = (label, command, accel, rest) => ({ label, command, accel, disabled: !pages.length, ...rest });
  const nameNow = () => (part && info.parts.length > 1 ? core.partName(item.title, part.title) : item.partTitle ? core.partName(item.title, item.partTitle) : item.title);
  const win = app.window({ title: nameNow(), width: spec.direction ? 830 : 720, height: 600, minWidth: 240, minHeight: 240, menus: [
    ["File", () => [mi("Get the PDF", pdf, null, { disabled: !info }), mi("Read as Text", asText, null, { disabled: !textOf() }), { label: "Show Its Web Page", command: web }, "-", { label: "Close", command: () => win.close(), accel: "Cmd+W" }]],
    ["Go", () => [mi("Next Page", () => step(1)), mi("Previous Page", () => step(-1)), mi("First Page", () => go(0)), mi("Last Page", () => go(pages.length - 1)), "-", mi("Go to Page…", ask, "Cmd+G"),
      ...(info?.parts.length > 1 ? ["-", mi(`Next ${Item}`, () => toPart(beside(1)), null, { disabled: !beside(1) }), mi(`Previous ${Item}`, () => toPart(beside(-1)), null, { disabled: !beside(-1) }), mi(`Another ${Item}…`, another)] : [])]],
    ["View", () => [mi("Closer", () => closer(1), "Cmd+="), mi("Farther", () => closer(-1), "Cmd+-"), mi("Whole Page", () => setZoom(1), "Cmd+0"), mi("Fit the Width", width, "Cmd+1"), "-", ...[["auto", "One Page or Two, by the Window"], ["one", "One Page"], ["two", "Two Pages"]].map(([k, label]) => ({ label, check: two === k, command: () => setTwo(k) })), mi("Pair the Pages the Other Way", () => {
      shift = !shift;
      draw();
    }, null, { check: shift, disabled: !pages.length || !isTwo() }), mi("Right to Left", () => setRtl(!rtl), null, { check: rtl }), "-", mi("All Pages", () => all(!showing), null, { check: showing }), mi("Full Screen", full, "Cmd+Shift+F")]],
  ] }, h("div.row.mag-bar", b("◀", () => side(-1), "Turn back"), b("▶", () => side(1), "Turn on"), b("−", () => closer(-1), "Farther"), b("+", () => closer(1), "Closer"), b("Fit", () => setZoom(1), "The whole page"), twoBtn, turnBtn, allBtn, textBtn, spring(), b("Full Screen", full, "The whole screen (F)")),
    Separator(), room, smallScroller, h("div.row.mag-foot", slider, count));
  win.focusEl = stage;
  stage.focus();

  const space = () => [stage.clientWidth, stage.clientHeight];
  const isTwo = () => (two === "auto" ? space()[0] > space()[1] * 1.1 : two === "two");
  const group = () => groups.findIndex((g) => g.includes(at));
  const tell = (i) => {
    const g = groups.find((x) => x.includes(i)) || [i];
    count.textContent = pages.length ? `${g.map((n) => n + 1).join("–")} of ${pages.length}` : "";
  };

  // ---- drawing
  // One page as an element of the right size, with its picture on the way.  `old` is the one
  // there now, whose picture stays until a sharper one has come.
  function paper(i, w, ht, old) {
    const el = old || h("div.mag-page"), dots = w * (window.devicePixelRatio || 1), src = pages[i].draw ? `${i}@${Math.ceil(dots / 100)}` : core.picture(pages[i], dots);
    Object.assign(el.style, { width: w + "px", height: ht + "px" });
    el.page = i;
    if (el.src === src) return el;
    el.src = src;
    const im = h("img", { alt: `Page ${i + 1}`, draggable: false, referrerPolicy: "no-referrer", decoding: "async" });
    el.classList.add("waiting");
    im.onload = () => {
      if (el.src !== src) return;
      el.classList.remove("waiting");
      el.replaceChildren(im);
    };
    im.onerror = () => {
      if (el.src !== src) return;
      el.classList.remove("waiting");
      el.src = null;
      if (!el.querySelector("img")) el.replaceChildren(h("button.mag-again", { onclick: (e) => {
        e.stopPropagation();
        el.replaceChildren();
        draw();
      } }, "This page did not come.\nTry again"));
    };
    if (pages[i].draw) pages[i].draw(dots).then((made) => (im.src = made), () => im.onerror());
    else im.src = src;
    return el;
  }
  function fit(g) {
    const [w, ht] = space(), pad = 8, tall = Math.max(...g.map((i) => pages[i].h));
    // (pages side by side are made equally tall: scans differ by a few dots)
    const wide = g.reduce((n, i) => n + (pages[i].w * tall) / pages[i].h, 0);
    return { k: Math.min((w - pad * 2) / wide, (ht - pad * 2) / tall), wide, tall };
  }
  function draw() {
    if (!pages.length || !stage.clientWidth || win.closed) return;
    groups = core.spreads(pages, isTwo(), shift);
    const g = groups[group()], { k, tall } = fit(g), old = [...sheet.children].filter((e) => e.page !== undefined);
    const order = rtl ? [...g].reverse() : g, ht = Math.max(1, Math.floor(tall * k * zoom));
    const els = order.map((i) => paper(i, Math.floor((pages[i].w * ht) / pages[i].h), ht, old.find((e) => e.page === i)));
    if (els.length !== sheet.children.length || els.some((e, i) => sheet.children[i] !== e)) sheet.replaceChildren(...els);
    stage.classList.toggle("closer", zoom > 1);
    twoBtn.selected = isTwo();
    turnBtn.selected = rtl;
    tell(at);
    if (slider.value !== at) slider.value = at;
    // the next pages are fetched early, the ones before after them
    if (zoom === 1) for (const n of [group() + 1, group() - 1]) for (const i of groups[n] || []) {
      const f = fit(groups[n]), im = new Image(), dots = ((pages[i].w * f.tall * f.k) / pages[i].h) * (window.devicePixelRatio || 1);
      if (pages[i].draw) {
        pages[i].draw(dots, false).catch(() => {});
        continue;
      }
      im.referrerPolicy = "no-referrer";
      im.src = core.picture(pages[i], dots);
    }
  }
  function setZoom(z, x = space()[0] / 2, y = space()[1] / 2) {
    if (!pages.length) return;
    const f = fit(groups[group()]);
    z = clamp(z, 1, Math.max(8, space()[0] / (f.wide * f.k))); // (a strip a yard long wants more)
    const r = sheet.getBoundingClientRect(), s = stage.getBoundingClientRect(), fx = (x + s.left - r.left) / r.width, fy = (y + s.top - r.top) / r.height;
    zoom = z;
    draw();
    const q = sheet.getBoundingClientRect();
    stage.scrollLeft += q.left + fx * q.width - (x + s.left);
    stage.scrollTop += q.top + fy * q.height - (y + s.top);
  }
  const closer = (d) => setZoom(d > 0 ? ZOOMS.find((z) => z > zoom * 1.01) || 6 : ZOOMS.findLast((z) => z < zoom * 0.99) || 1);
  function width() {
    if (!pages.length) return;
    const { k, wide } = fit(groups[group()]);
    setZoom((space()[0] - 32) / (wide * k), space()[0] / 2, 0);
    stage.scrollTop = 0;
  }
  function setTwo(v) {
    two = v;
    app.set({ two });
    draw();
  }

  // ---- turning pages
  function go(i, bottom = false) {
    if (!pages.length) return;
    clearTimeout(slid);
    if (showing) all(false);
    at = clamp(i, 0, pages.length - 1);
    draw();
    stage.scrollTop = bottom ? stage.scrollHeight : 0;
    stage.scrollLeft = rtl ? stage.scrollWidth : 0;
    note();
  }
  function step(d, bottom) {
    const g = groups[group() + d];
    if (g) go(g[0], bottom);
    else if (d > 0 && beside(1)) onward();
  }
  // The one before or after this, in an item that holds several.
  const beside = (d) => (part ? info.parts[info.parts.indexOf(part) + d] : undefined);
  let asking = false;
  async function onward() {
    if (asking) return;
    asking = true;
    const next = beside(1), yes = await confirm(`That was the end.  Go on to “${next.title}”?`, { yes: "Go On", icon: "note", owner: win });
    asking = false;
    if (yes && !win.closed) toPart(next);
    else stage.focus();
  }
  function toPart(p) {
    if (!p || p === part) return;
    if (noted) remember();
    if (showing) all(false);
    part = p;
    [pages, groups, at, zoom, shift] = [[], [], 0, 1, false];
    sheet.replaceChildren();
    small.replaceChildren();
    shut();
    fetchIt();
  }
  async function another() {
    const p = await choosePart(info, win, nouns, part?.name);
    if (!win.closed) toPart(p);
  }
  function setRtl(v) {
    if (!pages.length) return;
    rtl = v;
    // only what goes against the first guess has to be remembered
    const { [item.id]: _, ...rest } = app.get("turned", {});
    app.set({ turned: v === guess ? rest : { ...rest, [item.id]: v } });
    draw();
  }
  const side = (d) => step(rtl ? -d : d); // the page on the right is the one before, in a manga
  const note = () => {
    clearTimeout(noted);
    noted = setTimeout(remember, 800);
  };
  function remember() {
    clearTimeout(noted);
    noted = 0;
    if (pages.length) seen({ id: item.id, title: item.title, date: item.date || info.date, ...(part && { part: part.name, partTitle: part.title }), page: at });
  }
  async function ask() {
    const n = parseInt(await askString(`Go to page (1 to ${pages.length}):`, { initial: String(at + 1), owner: win }));
    if (n) go(n - 1);
  }
  function all(on) {
    showing = on;
    allBtn.selected = on;
    room.hidden = on;
    smallScroller.hidden = small.hidden = !on;
    if (!on) {
      stage.focus();
      return draw();
    }
    if (!small.children.length) small.append(...pages.map((p, i) => h("div.mag-item", { onclick: () => go(i) },
      h("div.mag-cover", h("img", { alt: "", loading: "lazy", decoding: "async", referrerPolicy: "no-referrer", ...(!p.draw && { src: core.picture(p, 110 * (window.devicePixelRatio || 1)) }) })), h("div.mag-date", String(i + 1)))));
    if (book && !seeing) {
      // (pages of a PDF are drawn when they come into view)
      seeing = new IntersectionObserver((all) => all.forEach((x) => {
        if (!x.isIntersecting) return;
        seeing.unobserve(x.target);
        const im = x.target.querySelector("img");
        pages[[...small.children].indexOf(x.target)]?.draw(110 * (window.devicePixelRatio || 1)).then((src) => (im.src = src), () => {});
      }), { root: small, rootMargin: "100px" });
      for (const c of small.children) seeing.observe(c);
    }
    [...small.children].forEach((c, i) => c.classList.toggle("on", !!groups[group()]?.includes(i)));
    small.children[at]?.scrollIntoView({ block: "center" });
  }

  // ---- the mouse and fingers
  let press = null, moved = false, pinch = null, rolled = 0, clicked = 0;
  stage.addEventListener("pointerdown", (e) => {
    if (e.button) return;
    press = { x: e.clientX, y: e.clientY, left: stage.scrollLeft, top: stage.scrollTop };
    moved = false;
    if (e.pointerType !== "touch" && zoom > 1) stage.setPointerCapture(e.pointerId);
  });
  stage.addEventListener("pointermove", (e) => {
    if (!press || pinch) return;
    const dx = e.clientX - press.x, dy = e.clientY - press.y;
    if (Math.hypot(dx, dy) > 6) moved = true;
    if (zoom > 1 && e.pointerType !== "touch") { // (a finger scrolls by itself)
      stage.scrollLeft = press.left - dx;
      stage.scrollTop = press.top - dy;
    }
  });
  stage.addEventListener("pointerup", (e) => {
    if (!press) return;
    const dx = e.clientX - press.x, dy = e.clientY - press.y;
    press = null;
    if (!moved) return tap(e);
    if (pinch || zoom > 1 || e.pointerType !== "touch" || Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy)) return;
    side(dx < 0 ? 1 : -1);
  });
  stage.addEventListener("pointercancel", () => (press = null));
  // (not "click": after a swipe, a browser may take the next tap for the end of it)
  function tap(e) {
    if (!pages.length || e.target.closest("button")) return;
    const r = stage.getBoundingClientRect(), x = (e.clientX - r.left) / r.width;
    if (zoom === 1 && (x < 0.3 || x > 0.7)) {
      clicked = 0;
      return side(x < 0.5 ? -1 : 1);
    }
    // (a double click told by hand: a finger's does not always make one)
    if (e.timeStamp - clicked < 400) {
      clicked = 0;
      setZoom(zoom > 1 ? 1 : 2.5, e.clientX - r.left, e.clientY - r.top);
    } else clicked = e.timeStamp;
  }
  const apart = (e) => Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY);
  stage.addEventListener("touchstart", (e) => {
    if (e.touches.length !== 2 || !pages.length) return;
    e.preventDefault();
    pinch = { d: apart(e), zoom };
    moved = true;
  }, { passive: false });
  stage.addEventListener("touchmove", (e) => {
    if (!pinch || e.touches.length !== 2) return;
    e.preventDefault();
    const r = stage.getBoundingClientRect();
    setZoom((pinch.zoom * apart(e)) / pinch.d, (e.touches[0].clientX + e.touches[1].clientX) / 2 - r.left, (e.touches[0].clientY + e.touches[1].clientY) / 2 - r.top);
  }, { passive: false });
  for (const k of ["touchend", "touchcancel"]) stage.addEventListener(k, (e) => {
    if (!pinch || e.touches.length) return;
    pinch = null;
    if (zoom < 1.08) setZoom(1);
  });
  stage.addEventListener("wheel", (e) => {
    if (e.ctrlKey || e.metaKey) {
      e.preventDefault();
      const r = stage.getBoundingClientRect();
      return setZoom(zoom * Math.exp(-clamp(e.deltaY, -60, 60) / 150), e.clientX - r.left, e.clientY - r.top);
    }
    if (zoom > 1) return;
    e.preventDefault();
    if (e.timeStamp - rolled < 300 || Math.abs(e.deltaY) < 4) return;
    rolled = e.timeStamp;
    step(Math.sign(e.deltaY));
  }, { passive: false });
  function full() {
    if (document.fullscreenElement) return document.exitFullscreen();
    if (showing) all(false);
    // An iPhone has no full screen for pages: there the window fills the desktop instead.
    if (room.requestFullscreen) room.requestFullscreen({ navigationUI: "hide" }).catch(() => {});
    else win.zoom();
  }
  // Down the page while there is more of it, and then on to the next.
  function down(d) {
    const most = stage.scrollHeight - stage.clientHeight;
    if (zoom > 1 && (d > 0 ? stage.scrollTop < most - 4 : stage.scrollTop > 4)) stage.scrollBy({ top: d * stage.clientHeight * 0.85 });
    else step(d, d < 0);
  }
  win.onkey = (e, typing) => {
    if (typing || e.metaKey || e.ctrlKey || e.altKey || !pages.length) return;
    const pan = (x, y) => stage.scrollBy({ left: x * 80, top: y * 80 });
    const fn = { ArrowRight: () => (zoom > 1 ? pan(1, 0) : side(1)), ArrowLeft: () => (zoom > 1 ? pan(-1, 0) : side(-1)), ArrowDown: () => (zoom > 1 ? pan(0, 1) : step(1)), ArrowUp: () => (zoom > 1 ? pan(0, -1) : step(-1)), " ": () => down(e.shiftKey ? -1 : 1), PageDown: () => step(1), PageUp: () => step(-1), Backspace: () => step(-1), Home: () => go(0), End: () => go(pages.length - 1), "+": () => closer(1), "=": () => closer(1), "-": () => closer(-1), 0: () => setZoom(1), t: () => setTwo(isTwo() ? "one" : "two"), p: () => all(!showing), r: () => setRtl(!rtl), f: full, Escape: () => showing && all(false) }[e.key.length === 1 ? e.key.toLowerCase() : e.key];
    if (!fn) return;
    if (e.target.closest?.(".slider") && e.key.startsWith("Arrow")) return;
    e.preventDefault();
    fn();
  };

  // ---- the rest of the menus
  const web = () => window.open(core.pageOf(item.id), "_blank", "noopener");
  function pdf() {
    const p = part || info.parts[0];
    if (!p?.pdf) return alert("The Internet Archive has no PDF of this one.  Its web page may have other files.", { owner: win });
    window.open(`${core.SITE}download/${encodeURIComponent(item.id)}/${p.pdf.split("/").map(encodeURIComponent).join("/")}`, "_blank", "noopener");
  }

  // Some were sent in as an EPUB: the text itself, which the Reader sets in any size.
  const textOf = () => (part || info?.parts[0])?.text;
  async function asText() {
    const name = textOf();
    if (!name || textBtn.disabled) return;
    const dir = "/Documents/Books", path = `${dir}/${nameNow().replace(/[/\\:*?"<>|\u0000-\u001f]+/g, " ").replace(/\s+/g, " ").replace(/^[. ]+/, "").slice(0, 90).trim() || item.id}.epub`;
    textBtn.disabled = true;
    textBtn.text = "Fetching…";
    try {
      if (!fs.exists(path)) {
        let data;
        try {
          const r = await fetch(core.fileOf(item.id, name), { signal: going.signal });
          if (r.ok) data = new Uint8Array(await r.arrayBuffer());
        } catch {
          if (win.closed) return;
        }
        if (data?.[0] !== 0x50 || data[1] !== 0x4b) throw new core.Trouble("The Internet Archive did not send the text.  Try again in a little while.");
        if (!fs.exists(dir)) await fs.mkdir(dir);
        await fs.write(path, data);
      }
      launch("reader", path);
    } catch (e) {
      if (!win.closed) alert(e.message, { owner: win, icon: "stop" });
    } finally {
      textBtn.disabled = false;
      textBtn.text = "As Text";
    }
  }

  function shut() {
    pdfGoing?.abort();
    seeing?.disconnect();
    book?.close();
    book = seeing = null;
  }
  const sizes = new ResizeObserver(() => draw());
  sizes.observe(stage);
  win.ondestroy = () => {
    if (noted) remember();
    turn++;
    clearTimeout(slid);
    sizes.disconnect();
    shut();
    going.abort();
    if (document.fullscreenElement === room) document.exitFullscreen().catch(() => {});
  };

  // ---- fetching it
  // The pages as the Archive's pictures, or else drawn here from the PDF.
  async function getPages(now) {
    const p = part || info.parts[0];
    if (!p?.drawn) try {
      return await core.pages(info, p, going.signal);
    } catch (e) {
      if (!(e instanceof core.NoPictures) || !p?.pdf) throw e;
    }
    const mb = core.megabytes(p.size);
    if (p.size > LARGE) await new Promise((yes) => message.replaceChildren(h("div", `The Internet Archive has only a PDF of this one, of ${mb}, and all of it has to be fetched.`), h("div.row", Button("Fetch It", yes), Button("Web Page", web))));
    if (win.closed || now !== turn) return null;
    const say = (t) => !win.closed && now === turn && (message.textContent = t);
    say(`Fetching the PDF${mb && `, ${mb}`}…`);
    pdfGoing = new AbortController();
    const data = await core.fetchFile(info.id, p.pdf, p.size, (n, of) => say(`Fetching the PDF${mb && `, ${mb}`}…  ${of ? Math.min(100, Math.floor((n / of) * 100)) + "%" : core.megabytes(n)}`), pdfGoing.signal);
    say("Opening the PDF…");
    const made = await pdfBook(data).catch((e) => {
      throw new core.Trouble(`${e.message}  Its web page may have other files.`);
    });
    if (win.closed || now !== turn) {
      made.close();
      return null;
    }
    book = made;
    return { pages: made.pages, rtl: false };
  }
  async function fetchIt() {
    const now = ++turn;
    message.hidden = false;
    message.replaceChildren("Fetching the pages…");
    try {
      info ??= await core.details(item.id, going.signal, stock);
      if (win.closed || now !== turn) return;
      if (info.dark) throw new core.Trouble("This one is no longer at the Internet Archive.");
      if (info.locked) throw new core.Trouble("The Internet Archive only lends this one out, on its own web page.");
      if (info.parts.length > 1 && !part) {
        part = info.parts.find((p) => p.name === item.part) || (await choosePart(info, win, nouns, was(item.id)?.part));
        if (win.closed) return;
        if (!part) return win.close();
      }
      win.title = nameNow();
      textBtn.hidden = !textOf();
      const got = await getPages(now);
      if (!got || win.closed || now !== turn) return;
      pages = got.pages;
      guess = got.rtl || !!stock.rightToLeft?.(info);
      rtl = app.get("turned", {})[item.id] ?? guess;
      message.hidden = true;
      slider.max = Math.max(1, pages.length - 1);
      groups = core.spreads(pages, isTwo(), shift);
      go(was(item.id, part?.name)?.page || 0);
    } catch (e) {
      if (win.closed || now !== turn) return;
      message.replaceChildren(h("div", e.message), h("div.row", Button("Try Again", fetchIt), Button("Web Page", web)));
    }
  }
  await fetchIt();
}
