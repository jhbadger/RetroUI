// The dialogs that TileRPG's games make characters with (and the like).  A game says
// what to ask in a dictionary, the form: tkshell.py, in the Python, says what may be in
// one.  Clover Vale, Dead Drop, Broken Moon and Ashen Clover have dialogs of their own
// there; here they are forms as well.
import { Button, h } from "../../ui.js";
import { dialog } from "../../dialogs.js";
import { area } from "../../windows.js";
import { $D } from "../grognard/py.js";

const D = (o) => new $D(Object.entries(o)), SMALL = ["Helvetica", 12, ""], MONO = ["Menlo", 12, ""];
let groups = 0;

// The four askers, for a table's shell.  G is the game, with its colours.
export function askers(G, table, owner) {
  let asking = false;

  async function ask_form(title, form, done) {
    if (asking || table.over) return;
    asking = true;
    const get = (k, other = null) => form.get(k) ?? other, small = ["Helvetica", get("size", 12), ""], bold = [...small.slice(0, 2), "bold"];
    // (as big as the words round the map, but never too small to read)
    const u = Math.max(1, Math.min(1.35, table.UI[0]));
    const styled = (el, font, colour) => {
      el.style.font = table.font([font[0], 100, font[2] || ""]).replace(/\d+px/, `${Math.round(font[1] * u * 1.05)}px/1.35`);
      if (colour) el.style.color = colour;
      return el;
    };
    const p = (text, font, colour) => styled(h("div.who-text", text), font, colour), heading = (text) => p(text, bold, G.ACCENT);
    const chosen = new Map(), refresh = [];
    const name = get("name") === null ? null : styled(h("input.pen-entry", { value: get("name"), size: 20, maxLength: 40, autocomplete: "off", spellcheck: false, ariaLabel: "Name" }), MONO);
    let sex = get("sex", "");

    // One of a few: [value, what it says]
    const radios = (options, value, pick, font = small) => {
      const group = "who" + ++groups;
      return options.map(([v, label]) => styled(h("label.who-pick", h("input", { type: "radio", name: group, checked: v === value, onchange: () => (pick(v), show()) }), label), font));
    };
    const top = h("div.who-line", name && get("name_label", "Name:") && p(get("name_label", "Name:"), small), name, ...radios(get("sexes", []), sex, (v) => (sex = v)));

    const columns = [], column = (n) => (columns[n] ??= h("div.who-column"));
    let picture = null;
    if (get("preview")) {
      const z = Math.round(get("preview_zoom", 8) * u);
      picture = h("canvas.who-picture", { width: 16, height: 16, style: { width: 16 * z + "px", height: 16 * z + "px" }, role: "img", ariaLabel: "How they look" });
      column(get("preview_column", 0)).append(picture);
    }
    const kinds = {
      choice(f, el) {
        const key = f.get("key"), menu = f.get("menu"), box = h(menu ? "select.pen-entry" : "div");
        let shown = null;
        chosen.set(key, f.get("default"));
        if (menu) {
          el.append(h("label.who-line", p(f.get("label"), small), styled(box, small)));
          box.onchange = () => (chosen.set(key, box.value), show());
        } else el.append(heading(f.get("label")), box);
        refresh.push((who) => {
          const say = f.get("values"), values = [...(typeof say === "function" ? say(who) : say)];
          if (!values.includes(chosen.get(key))) chosen.set(key, values[0]);
          const state = JSON.stringify([values, chosen.get(key)]);
          if (state === shown) return;
          shown = state;
          const had = box.contains(document.activeElement);
          box.replaceChildren(...(menu ? values.map((v) => h("option", { value: v, selected: v === chosen.get(key) }, v))
            : radios(values.map((v) => [v, v]), chosen.get(key), (v) => chosen.set(key, v), f.get("bold") ? bold : small)));
          if (had && !menu) box.querySelector(":checked")?.focus();
        });
      },
      radios(f, el) {
        const key = f.get("key"), box = h("div.who-line");
        let shown = null;
        chosen.set(key, f.get("default"));
        el.append(box);
        refresh.push(() => {
          if (shown === chosen.get(key)) return;
          shown = chosen.get(key);
          const had = box.contains(document.activeElement);
          box.replaceChildren(...radios(f.get("values"), shown, (v) => chosen.set(key, v)));
          if (had) box.querySelector(":checked")?.focus();
        });
      },
      points(f, el) {
        el.append(heading(f.get("label")));
        for (const k of f.get("keys")) {
          const line = p("", MONO), bump = (d, sign) => Button(sign, () => (f.get("bump")(k, d), show()), { tip: `${d < 0 ? "Less" : "More"} ${k}` });
          el.append(h("div.who-line.points", line, bump(-1, "-"), bump(1, "+")));
          refresh.push(() => (line.textContent = f.get("line")(k)));
        }
      },
      checks(f, el) {
        el.append(heading(f.get("label")));
        for (const [item, label, enabled] of f.get("items")) {
          const box = h("input", { type: "checkbox", disabled: !enabled, onchange: () => (f.get("toggle")(item), show()) });
          el.append(styled(h("label.who-pick", box, label), small));
          refresh.push(() => (box.checked = !!f.get("on")(item)));
        }
      },
      text(f, el) {
        const line = p("", f.get("font") || MONO, f.get("colour") || G.INK);
        line.style.maxWidth = Math.round((f.get("wrap") || 240) * u) + "px";
        el.append(line);
        refresh.push((who) => (line.textContent = f.get("fn")(who)));
      },
      // Clover Vale's: which of a few coats and manes
      looks(f, el) {
        chosen.set(f.get("key"), 0);
        const swatches = radios(Array.from({ length: f.get("n") }, (_, i) => [i, ""]), 0, (v) => chosen.set(f.get("key"), v));
        swatches.forEach((s, i) => (s.firstChild.ariaLabel = `Look ${i + 1}`));
        el.append(h("div.who-line", heading(f.get("label")), ...swatches.map((s) => (s.classList.add("who-look"), s))));
        refresh.push((who) => f.get("looks")(who).forEach(([coat, mane], i) => (swatches[i].style.background = `linear-gradient(135deg, ${coat} 60%, ${mane} 60%)`)));
      },
    };
    for (const f of get("fields", [])) {
      const el = h("div");
      column(f.get("column") || 0).append(el);
      kinds[f.get("kind")](f, el);
    }
    const sheet = h("div.who-sheet"), wrong = p("", small, G.BAD);
    sheet.style.maxWidth = Math.round(get("sheet_wrap", 360) * u) + "px";
    wrong.setAttribute("role", "alert");

    const current = () => new $D([...chosen, ["name", name ? name.value : ""], ["sex", sex]]);
    const look = () => {
      const renamed = get("renamed")?.(current()) ?? null;
      if (renamed !== null && name) name.value = renamed;
      for (const fn of refresh) fn(current());
      const who = current();
      if (picture) {
        const ink = picture.getContext("2d");
        ink.clearRect(0, 0, 16, 16);
        get("preview")(who).forEach((r, y) => r.forEach((c, x) => {
          if (!c) return;
          ink.fillStyle = c;
          ink.fillRect(x, y, 1, 1);
        }));
      }
      sheet.replaceChildren(...get("sheet")(who).map(([text, colour, font]) => p(text, font, colour)));
      wrong.textContent = "";
    };
    function show() {
      table.run(look); // (which sees to whatever goes wrong)
    }
    show();
    if (table.over) return void (asking = false);

    const actions = [...get("actions", [])].map(([label, fn]) => Button(label, () => {
      const made = table.run(() => fn(current()));
      if (typeof made === "string" && name) name.value = made;
      else if (made instanceof $D) for (const [k, v] of made.items()) chosen.set(k, v);
      show();
    }));
    const [words, font] = get("heading"), room = area(), begin = get("begin", "Begin");
    const box = h("div.pen.who", h("div", styled(h("b", words), font, G.ACCENT), get("subheading") && p(get("subheading"), ["Helvetica", 11, "italic"], G.INK_DIM)), top.childElementCount > 0 && top, h("div.who-columns", ...columns.filter(Boolean), sheet), wrong);
    for (const k in table.colours) box.style.setProperty("--pen-" + k, table.colours[k]);
    box.style.setProperty("--pen-mono", Math.round(12 * u) + "px");
    box.style.maxWidth = Math.max(240, room.w - 60) + "px";
    box.style.maxHeight = Math.max(160, room.h - 150) + "px";
    const got = await dialog(box, {
      title, owner: owner(), focus: matchMedia("(pointer: coarse)").matches ? sheet : name, buttons: get("cancel", true) ? ["Cancel", begin] : [begin], extra: actions.length ? h("div.row", ...actions) : null,
      check: (label) => {
        const problem = label === begin && get("check") ? table.run(() => get("check")(current())) : null;
        if (problem) wrong.textContent = problem;
        return !problem;
      },
    });
    asking = false;
    table.run(() => done(got === begin ? current() : null));
    if (!table.over && !table.game.talk) table.focus();
  }

  // Dead Drop, Broken Moon and Ashen Clover: a background, and characteristics rolled
  // until you like them.
  const ask_hero = (words, men, women) => (title, form, done) => {
    const roll = form.get("roll"), att = form.get("attracted") || null;
    let sex = form.get("sex"), bg = form.get("background"), chars = roll(bg);
    const fields = [D({ kind: "choice", key: "bg", label: "", values: form.get("backgrounds"), default: bg, bold: true, column: 0 })];
    if (att) fields.unshift(D({ kind: "text", fn: () => "Drawn to:", font: SMALL }), D({ kind: "radios", key: "att", values: [["F", "women"], ["M", "men"]], default: att }));
    ask_form(title, D({
      heading: [form.get("heading") || words, ["Georgia", 16, "bold"]], name: form.get("suggest")(sex), sexes: [["M", men], ["F", women]], sex, fields,
      renamed(who) {
        if (who.get("bg") !== bg) chars = roll((bg = who.get("bg")));
        return who.get("sex") === sex ? null : form.get("suggest")((sex = who.get("sex")));
      },
      sheet(who) {
        const [desc, sheet] = form.get("sheet")(who.get("bg"), who.get("sex"), who.get("att") ?? "", chars);
        return [[desc, G.INK_DIM, SMALL], [sheet, G.INK, MONO]];
      },
      actions: [["Roll again", () => ((chars = roll(bg)), null)]],
    }), (who) => done(who && [who.get("name"), who.get("sex"), who.get("att") ?? "", who.get("bg"), chars]));
  };

  // Clover Vale: an Origin, a Heart, a Calling, a look, and Essences, points moved from
  // one to another.
  function ask_pony(title, form, done) {
    const base = new $D(form.get("essences").map((e) => [e, form.get("start")]));
    let hand = 0, lines = null;
    const full = (who) => {
      who.set("base", new $D(base.items()));
      return who;
    };
    const fields = form.get("groups").map(([key, label, values, first], n) => D({ kind: "choice", key, label, values, default: first, bold: n === 1, column: n < 2 ? 0 : 1 }));
    fields.push(D({ kind: "looks", key: "look", label: "Look", n: form.get("n_looks"), looks: form.get("looks"), column: 1 }),
      D({ kind: "points", label: "Essences (move points: - then +)", keys: form.get("essences"), column: 1, line: (e) => lines.get(e), bump(e, d) {
        const now = base.get(e);
        if (d < 0 ? now <= form.get("least") : now >= form.get("most") || !hand) return;
        base.set(e, now + d);
        hand -= d;
      } }),
      D({ kind: "text", column: 1, colour: G.GOLD, fn: () => (hand ? `Points in hand: ${hand}` : "") }));
    ask_form(title, D({
      heading: ["Who are you?", ["Helvetica", 16, "bold italic"]], name: form.get("name")(), sexes: form.get("sexes"), sex: form.get("sex"), fields,
      renamed(who) {
        lines = form.get("sheet")(full(who))[0]; // (for the points, which are shown before the sheet)
        return null;
      },
      sheet(who) {
        const [, desc, sheet] = form.get("sheet")(full(who));
        return [[desc, G.INK_DIM, SMALL], [sheet, G.INK, MONO]];
      },
      actions: [["Another name", () => form.get("name")()]],
      check: () => (hand ? `Put the ${hand} point${hand > 1 ? "s" : ""} back first!` : null),
    }), (who) => done(who && full(who)));
  }

  return { ask_form, ask_pony, ask_agent: ask_hero("Your dossier", "a man", "a woman"), ask_hero: G.TITLE === "Ashen Clover" ? ask_hero("Your dossier", "a stallion", "a mare") : ask_hero("Your dossier", "a man", "a woman") };
}
