// A play: its book of words, read from plain text, and what stands on the stage at every moment of it.
// Knows nothing of the browser.
import { KINDS, POSES, readLook } from "./figures.js";
import { FOILS, PAINTS } from "./ink.js";
import { SCENES } from "./scenery.js";
import { SCORES } from "./scores.js";

export const LIGHTS = { day: "Day", dawn: "Dawn", dusk: "Dusk", night: "Night", dark: "Dark", candle: "Candle-light" };
export const EFFECTS = { "red fire": "Red Fire", "blue fire": "Blue Fire", "green fire": "Green Fire", lightning: "Lightning", explosion: "Explosion", smoke: "Smoke", stars: "Stars" };
export const SOUNDS = { thunder: "Thunder", shot: "Pistol Shot", clash: "Clash of Swords", bell: "Bell", knock: "Knocking", splash: "Splash", horn: "Horn", roar: "Roar", clock: "Clock Strikes Twelve", applause: "Applause", scream: "Scream", purr: "Purr", train: "Train" };
export const WEATHER = { rain: "Rain", snow: "Snow", petals: "Petals" };
export const TUNES = { overture: "Overture", hurry: "Hurry", mystery: "Mysterious", sad: "Sad", march: "March", waltz: "Waltz", hornpipe: "Hornpipe", triumph: "Triumph" };
for (const [name, [title]] of Object.entries(SCORES)) TUNES[name] = title;
export const PLACES = { "far left": 12, left: 28, centre: 50, center: 50, middle: 50, right: 72, "far right": 88 };
const titled = (s) => s.toLowerCase().replace(/^the /, "");
const SCENE_WORDS = Object.fromEntries(Object.entries(SCENES).flatMap(([k, v]) => [[k, k], [titled(v[0]), k]]));
const POSE_WORDS = Object.fromEntries(Object.entries(POSES).flatMap(([k, v]) => [[k, k], [v.title, k]]));

// ---- reading the book --------------------------------------------------------------------------------
// Problems are kept, with their lines, and the play goes on without them.
export function read(text) {
  const play = { title: "Untitled", about: "", coloured: true, cast: new Map(), cues: [], scenes: [], paint: {}, problems: [], text };
  const bad = (line, message) => play.problems.push({ line, message });
  const lines = text.split(/\r?\n/), find = (s) => [...play.cast.keys()].find((k) => k.toLowerCase() === s.trim().toLowerCase());
  let speech = null;
  lines.forEach((raw, i) => {
    const line = raw.trim(), n = i + 1;
    if (!line || line.startsWith("#")) return void (speech = null);
    let m;
    if (line.startsWith("[")) {
      speech = null;
      if (!line.endsWith("]")) bad(n, "A direction ends with ].");
      const acts = line.replace(/^\[|\]$/g, "").split(";").map((s) => s.trim()).filter(Boolean).map((s) => direction(s, play, (msg) => bad(n, msg))).filter(Boolean).flat();
      if (acts.length) play.cues.push({ line: n, kind: "acts", acts });
      if (!play.scenes.length) bad(n, "This comes before the first Scene.");
      return;
    }
    if ((m = /^(title|about|coloured|character|dress|colour|scene)\s*:\s*(.*)$/i.exec(line)) && !find(m[1])) {
      speech = null;
      const key = m[1].toLowerCase(), rest = m[2];
      if (key === "title") play.title = rest || "Untitled";
      else if (key === "about") play.about = rest;
      else if (key === "coloured") play.coloured = !/^no/i.test(rest);
      else if (key === "character") {
        const [who, look = ""] = rest.split("|"), q = /^([^(]+?)\s*(?:\((.*)\))?\s*$/.exec(who);
        if (!q) return bad(n, "A character needs a name.");
        const oops = [];
        play.cast.set(q[1], { name: q[1], about: q[2] || "", looks: { "": readLook(look, oops) }, line: n });
        oops.forEach((o) => bad(n, o));
      } else if (key === "dress") {
        const [who, look = ""] = rest.split("|"), [name, label = "2d dress"] = who.split(",").map((s) => s.trim()), k = find(name), oops = [];
        if (!k) return bad(n, `There is no character called “${name}”.`);
        play.cast.get(k).looks[label.toLowerCase()] = readLook(look, oops);
        oops.forEach((o) => bad(n, o));
      } else if (key === "colour") {
        const q = /^(.+)\s+(\S+)\s+(\S+)$/.exec(rest), c = q && paintWord(q[3]);
        if (!q || c === undefined) return bad(n, "Write: Colour: who, the part, and a colour.");
        (play.paint[q[1]] ||= {})[q[2]] = c;
      } else {
        const q = /^([^,—–]+?)\s*(?:[,—–]\s*(.*))?$/.exec(rest), name = q && SCENE_WORDS[titled(q[1])];
        if (!name) bad(n, `There is no scenery called “${q ? q[1] : rest}”.  There are: ${Object.keys(SCENES).join(", ")}.`);
        play.scenes.push({ name: name || "forest", title: q?.[2] || SCENES[name || "forest"][0], cue: play.cues.length });
        play.cues.push({ line: n, kind: "scene", scene: play.scenes.length - 1 });
      }
      return;
    }
    if ((m = /^([^:(]+?)\s*(?:\(([^)]*)\))?\s*:\s*(.*)$/.exec(line)) && find(m[1])) {
      if (!play.scenes.length) bad(n, "This comes before the first Scene.");
      play.cues.push((speech = { line: n, end: n, kind: "speech", who: find(m[1]), how: m[2] || "", text: m[3] }));
      return;
    }
    if (speech) Object.assign(speech, { text: speech.text + " " + line, end: n });
    else bad(n, m ? `There is no character called “${m[1]}”.` : "This is not a speech, a scene or a [direction].");
  });
  if (!play.scenes.length) bad(lines.length, "A play needs a Scene.");
  return play;
}
function paintWord(w) {
  const c = w.toLowerCase();
  return c === "plain" ? null : PAINTS[c] || /^#[0-9a-f]{6}$/.test(c) ? c : FOILS[c.replace("foil:", "")] ? "foil:" + c.replace("foil:", "") : undefined;
}

const place = (s) => {
  const w = s.trim().toLowerCase().replace(/^the /, "");
  return w in PLACES ? PLACES[w] : /^\d+$/.test(w) && +w <= 100 ? +w : null;
};
const soundWord = (w) => (w in SOUNDS ? w : Object.keys(SOUNDS).find((k) => SOUNDS[k].toLowerCase() === w));
// One direction, such as "Grindoff enters left to 40 defying".
function direction(s, play, bad) {
  const low = s.toLowerCase().replace(/\.$/, "");
  let m;
  if (low in EFFECTS) return { do: "effect", name: low };
  const heard = soundWord(low);
  if (heard) return { do: "sound", name: heard };
  if (low in WEATHER) return { do: "weather", name: low };
  if (/^(rain|snow|petals) stops?$/.test(low)) return { do: "weather", name: null };
  if (low === "music stops") return { do: "music", name: null };
  if (/^curtain( falls)?$/.test(low)) return { do: "curtain", down: true };
  if (/^curtain rises$/.test(low)) return { do: "curtain", down: false };
  if ((m = /^wait (\d+(\.\d+)?)$/.exec(low))) return { do: "wait", secs: Math.min(20, +m[1]) };
  if ((m = /^(music|light|sound)\s*:\s*(.+)$/.exec(low))) {
    const [list, what] = { music: [TUNES, "tune"], light: [LIGHTS, "light"], sound: [SOUNDS, "sound"] }[m[1]];
    const name = list === SOUNDS ? soundWord(m[2]) : m[2];
    if (name in list) return { do: m[1], name };
    return void bad(`There is no ${what} called “${m[2]}”.  There are: ${Object.keys(list).join(", ")}.`);
  }
  // who: one name, several with "and" or commas, or all
  const names = [...play.cast.keys()].sort((a, b) => b.length - a.length), who = [];
  let rest = s.trim().replace(/\.$/, "");
  if (/^all\b/i.test(rest)) {
    who.push("*");
    rest = rest.slice(3);
  } else for (;;) {
    const k = names.find((n) => rest.toLowerCase().startsWith(n.toLowerCase()) && !/^[a-z0-9]/i.test(rest.slice(n.length)));
    if (!k) break;
    who.push(k);
    rest = rest.slice(k.length);
    const more = /^\s*(,\s*and|,|and|&)\s+/i.exec(rest);
    if (!more) break;
    rest = rest.slice(more[0].length);
  }
  if (!who.length) return void bad(`I don't know what “${s}” means, or who it is about.`);
  rest = rest.trim().toLowerCase().replace(/^,\s*/, "");
  const each = (f) => who.map((k, i) => f(k, i));
  if (/^fights?$/.test(rest)) return who.length === 2 ? { do: "fight", who } : void bad("It takes two to fight: “A and B fight”.");
  // a pose at the end goes with whatever comes before it
  let pose = null;
  for (const [w, k] of Object.entries(POSE_WORDS)) if (rest === w || rest.endsWith(" " + w)) {
    pose = k;
    rest = rest.slice(0, rest.length - w.length).replace(/[\s,]*(as)?[\s,]*$/, "");
    break;
  }
  const posed = pose ? each((k) => ({ do: "pose", who: k, pose })) : [];
  if (!rest) return pose ? posed : void bad(`What does ${who.join(" and ")} do?`);
  const spread = (to) => (i) => (to === null || who.length < 2 ? to : Math.max(4, Math.min(96, to + (i - (who.length - 1) / 2) * 13)));
  if ((m = /^enters?(?: from)?(?: the)? ?(left|right|above|below|by the trap|trap)?(?:,? ?to (.+))?$/.exec(rest))) {
    const side = { below: "trap", "by the trap": "trap" }[m[1]] || m[1] || "left", to = m[2] ? place(m[2]) : side === "left" ? 32 : side === "right" ? 68 : 50;
    if (to === null) return void bad(`“${m[2]}” is not a place: use left, centre, right, or a number from 0 to 100.`);
    return [...posed, ...each((k, i) => ({ do: "enter", who: k, side, to: spread(to)(i) }))];
  }
  if ((m = /^(?:exits?|exeunt|goes? off|go off|leaves?|runs? off)(?: by)?(?: the)? ?(left|right|above|below|trap)?$/.exec(rest))) return [...posed, ...each((k) => ({ do: "exit", who: k, side: m[1] === "below" ? "trap" : m[1] || null }))];
  if (/^(sinks?|vanish(es)?)$/.test(rest)) return each((k) => ({ do: "exit", who: k, side: "trap" }));
  if (/^(flies|fly)( up| off)?$/.test(rest)) return each((k) => ({ do: "exit", who: k, side: "above" }));
  if ((m = /^(?:goe?s?|moves?|comes?|runs?|walks?|cross(?:es)?)? ?to (.+)$/.exec(rest)) || (m = /^(at) (.+)$/.exec(rest))) {
    const to = place(m.at(-1));
    if (to === null) return void bad(`“${m.at(-1)}” is not a place: use left, centre, right, or a number from 0 to 100.`);
    return [...posed, ...each((k, i) => ({ do: m[1] === "at" ? "place" : "go", who: k, to: spread(to)(i) }))];
  }
  if (/^turns?( round)?$/.test(rest)) return each((k) => ({ do: "face", who: k, to: 0 }));
  if ((m = /^faces?(?: the)? (left|right)$/.exec(rest))) return each((k) => ({ do: "face", who: k, to: m[1] === "left" ? -1 : 1 }));
  if (/^(falls?|dies|die)( down)?$/.test(rest)) return each((k) => ({ do: "fall", who: k, down: true }));
  if (/^(rises?|gets? up)$/.test(rest)) return each((k) => ({ do: "fall", who: k, down: false }));
  if ((m = /^(?:comes?|goes?|is|stands?) ?(?:to the |in |in the )?(forward|front|back|behind)$/.exec(rest))) return each((k) => ({ do: "row", who: k, row: /f/.test(m[1][0]) ? 0 : 2 }));
  if ((m = /^(?:is )?in (?:the |his |her |their )?(.+)$/.exec(rest))) {
    const label = m[1] === "1st dress" ? "" : m[1];
    if (who.some((k) => k !== "*" && !play.cast.get(k).looks[label])) return void bad(`${who.join(" and ")} has no “${label}”.  Add a line: Dress: ${who[0]}, ${label} | coat …`);
    return each((k) => ({ do: "dress", who: k, label }));
  }
  return void bad(`I don't know how to “${rest}”.`);
}

// ---- the stage ------------------------------------------------------------------------------------------
// An actor: x from 0 to 100, y how high it hangs (or how deep it has sunk), face 1 right or -1 left,
// row 0 (in front) to 2.  While it moves, `mo` says from where, since when and for how long.
export const empty = () => ({ scene: null, actors: {}, light: "day", music: null, weather: null, curtain: true });
const OFF = { left: [-14, 0], right: [114, 0], trap: [null, -1], above: [null, 1.5] };
export const isThing = (play, who) => !!play.cast.get(who)?.looks[""].thing;

export function where(a, now) {
  const m = a.mo;
  if (!m || now === null) return { x: a.x, y: a.y, moving: false };
  const t = Math.max(0, Math.min(1, (now - m.at) / m.secs));
  if (m.fight && t < 1) return { x: a.x + m.fight * Math.sin(t * Math.PI * 7) * 2.4 * Math.sin(t * Math.PI), y: Math.abs(Math.sin(t * Math.PI * 7)) * 0.03, moving: true, fight: t };
  if (m.fight) return { x: a.x, y: a.y, moving: false }; // the fight is over
  const k = m.y0 === a.y ? t : t * t * (3 - 2 * t);
  return { x: m.x0 + (a.x - m.x0) * k, y: m.y0 + (a.y - m.y0) * k, moving: t < 1 };
}
// Put a change on the stage, at the time `now` (in seconds), or null for at once.  Says how long it takes.
export function apply(play, st, act, now = null) {
  if (act.who === "*") return Math.max(0, ...Object.keys(st.actors).filter((k) => !isThing(play, k) && !st.actors[k].gone).map((who) => apply(play, st, { ...act, who }, now)));
  const a = typeof act.who === "string" ? st.actors[act.who] : null, w = a && where(a, now);
  const move = (q, x, y, speed = 27) => {
    const from = where(q, now), secs = Math.max(0.35, from.y === y ? Math.abs(from.x - x) / speed : 1.5);
    Object.assign(q, { x, y });
    q.mo = now === null ? null : { x0: from.x, y0: from.y, at: now, secs };
    return secs;
  };
  switch (act.do) {
    case "enter": case "place": {
      const thing = isThing(play, act.who), [ox, oy] = act.do === "place" ? [act.to, 0] : OFF[act.side], n = Object.values(st.actors).filter((q) => !q.gone).length;
      const old = a && !a.gone ? a : { pose: "stand", dress: "", ...(a || {}) }, big = thing || play.cast.get(act.who).looks[""].size > 1.3;
      delete st.actors[act.who];
      const q = (st.actors[act.who] = { ...old, x: ox ?? act.to, y: oy, mo: null, gone: false, fallen: false, side: act.side === "right" ? 1 : act.side === "left" ? -1 : 0, face: act.do === "place" ? 1 : ox === null ? (act.to > 50 ? -1 : 1) : Math.sign(act.to - ox) || 1, row: a && !a.gone ? a.row : big ? 2 : n % 3 });
      return act.do === "place" ? 0 : move(q, act.to, 0);
    }
    case "exit": {
      if (!a || a.gone) return 0;
      const side = act.side || (w.x < 50 ? "left" : "right"), [ox, oy] = OFF[side];
      if (ox !== null) Object.assign(a, { face: ox < w.x ? -1 : 1 });
      const secs = move(a, ox ?? w.x, oy, 34);
      if (now === null) delete st.actors[act.who];
      else a.gone = true;
      return secs;
    }
    case "go":
      if (!a) return apply(play, st, { do: "enter", who: act.who, side: act.to < 50 ? "left" : "right", to: act.to }, now);
      if (Math.abs(act.to - w.x) > 0.5) a.face = act.to < w.x ? -1 : 1;
      return move(a, act.to, 0);
    case "pose":
      if (a) Object.assign(a, { pose: act.pose });
      else st.actors[act.who] = { gone: true, x: -50, y: 0, pose: act.pose, dress: "", face: 1, row: 0 }; // (it will come in like that)
      return a ? 0.35 : 0;
    case "face":
      if (a) Object.assign(a, { face: act.to || -a.face, fixed: true });
      return 0.3;
    case "fall":
      if (a) Object.assign(a, { fallen: act.down, fellAt: now });
      return 0.8;
    case "row":
      if (a) a.row = act.row;
      return 0.2;
    case "dress":
      if (a) a.dress = act.label;
      else st.actors[act.who] = { gone: true, x: -50, y: 0, pose: "stand", dress: act.label, face: 1, row: 0 };
      return 0.2;
    case "fight": {
      const [p, q] = act.who.map((k) => st.actors[k]);
      if (!p || !q) return 0;
      const flip = where(p, now).x <= where(q, now).x ? 1 : -1, mid = Math.max(18, Math.min(82, (where(p, now).x + where(q, now).x) / 2));
      for (const [r, d] of [[p, -flip], [q, flip]]) Object.assign(r, { x: mid + d * 8.5, y: 0, face: -d, pose: "fight", mo: now === null ? null : { at: now, secs: 4.6, fight: d } });
      p.row = q.row = 0;
      return 4.8;
    }
    case "light":
      st.light = act.name;
      return 0.5;
    case "music":
      st.music = act.name;
      return 0;
    case "weather":
      st.weather = act.name;
      return 0.3;
    case "curtain":
      Object.assign(st, { curtain: act.down, curtainAt: now });
      return 2;
    case "wait":
      return act.secs;
    case "sound":
      return { clock: 5, thunder: 1.2, applause: 2 }[act.name] || 0.7;
    case "effect":
      return { explosion: 2.4, lightning: 0.9, "red fire": 1.4, "blue fire": 1.4, "green fire": 1.4, smoke: 0.6, stars: 1 }[act.name];
  }
  return 0;
}
// A whole cue.
export function perform(play, st, cue, now = null) {
  for (const [k, a] of Object.entries(st.actors)) if (a.gone && a.mo && (now === null || now >= a.mo.at + a.mo.secs)) delete st.actors[k];
  if (cue.kind === "scene") {
    Object.assign(st, { before: st.scene && !st.curtain ? st.scene : null, scene: play.scenes[cue.scene].name, title: play.scenes[cue.scene].title, number: cue.scene, sceneAt: now, actors: {}, light: "day", weather: null, curtainAt: st.curtain ? now : null, curtain: false });
    // what the next line says of light, weather and music is so from the start
    const next = play.cues[play.cues.indexOf(cue) + 1];
    if (next?.kind === "acts") for (const c of next.acts) if (["light", "weather", "music"].includes(c.do)) apply(play, st, c, now);
    return 2.2;
  }
  if (cue.kind === "speech") {
    const a = st.actors[cue.who];
    if (a && !a.gone && !a.fixed && !play.cast.get(cue.who).looks[a.dress]?.thing && !/aside|audience/i.test(cue.how)) { // one speaks to the nearest person
      const near = Object.entries(st.actors).filter(([k, q]) => k !== cue.who && !q.gone && !isThing(play, k)).sort((p, q) => Math.abs(p[1].x - a.x) - Math.abs(q[1].x - a.x))[0];
      if (near && near[1].x !== a.x) a.face = near[1].x < a.x ? -1 : 1;
    }
    return Math.max(1.6, 1 + cue.text.split(/\s+/).length * 0.33);
  }
  for (const q of Object.values(st.actors)) if (cue.acts.some((c) => c.do === "go")) q.fixed = false;
  return Math.max(0, ...cue.acts.map((c) => apply(play, st, c, now)));
}
// The stage when `n` cues have been given.
export function stageAt(play, n) {
  const st = empty();
  for (let i = 0; i < Math.min(n, play.cues.length); i++) perform(play, st, play.cues[i]);
  for (const [k, a] of Object.entries(st.actors)) if (a.gone && a.x !== -50) delete st.actors[k];
  Object.assign(st, { before: null, sceneAt: null, curtainAt: null });
  return st;
}

// ---- writing in the book ----------------------------------------------------------------------------------
export const say = (act) => {
  const to = (v) => Object.keys(PLACES).find((k) => PLACES[k] === Math.round(v)) || String(Math.round(v));
  switch (act.do) {
    case "enter": return `${act.who} enters ${act.side === "trap" ? "by the trap" : act.side} to ${to(act.to)}`;
    case "place": return `${act.who} at ${to(act.to)}`;
    case "exit": return act.side === "trap" ? `${act.who} sinks` : `${act.who} exits ${act.side || ""}`.trim();
    case "go": return `${act.who} goes to ${to(act.to)}`;
    case "pose": return `${act.who} ${POSES[act.pose].title}`;
    case "face": return act.to ? `${act.who} faces ${act.to < 0 ? "left" : "right"}` : `${act.who} turns`;
    case "fall": return `${act.who} ${act.down ? "falls" : "rises"}`;
    case "row": return `${act.who} ${act.row ? "goes back" : "comes forward"}`;
    case "dress": return `${act.who} in ${act.label || "1st dress"}`;
    case "fight": return `${act.who.join(" and ")} fight`;
    case "light": case "music": return act.name ? `${act.do[0].toUpperCase() + act.do.slice(1)}: ${act.name}` : "Music stops";
    case "sound": case "effect": return act.name[0].toUpperCase() + act.name.slice(1);
    case "weather": return act.name ? act.name[0].toUpperCase() + act.name.slice(1) : "Rain stops";
    case "curtain": return act.down ? "Curtain" : "Curtain rises";
    default: return `Wait ${act.secs}`;
  }
};
export const insertAfter = (text, line, more) => {
  const all = text.split("\n");
  all.splice(line, 0, more);
  return all.join("\n");
};
// Change the colours in the book: `paint` is {who: {part: colour}}.
export function withPaint(text, paint, coloured) {
  const keep = text.split("\n").filter((l) => !/^\s*(colour|coloured)\s*:/i.test(l)), lines = [];
  for (const [who, parts] of Object.entries(paint)) for (const [part, c] of Object.entries(parts)) lines.push(`Colour: ${who} ${part} ${c ? c.replace("foil:", "") : "plain"}`);
  const at = keep.findIndex((l) => /^\s*title\s*:/i.test(l));
  keep.splice(at + 1, 0, `Coloured: ${coloured ? "yes" : "no"}`);
  while (keep.length && !keep.at(-1).trim()) keep.pop();
  return keep.join("\n") + "\n" + (lines.length ? "\n" + lines.join("\n") + "\n" : "");
}
export const withTitle = (text, title) => (/^\s*title\s*:/im.test(text) ? text.replace(/^\s*title\s*:.*$/im, () => "Title: " + title) : `Title: ${title}\n${text}`);
// Each dress is coloured by itself, under a name such as "Lothair, disguise".
export const paintName = (who, dress) => (dress ? `${who}, ${dress}` : who);
// The colour of a part: what was painted, or the shop's, or none.
export const colorIn = (play, who) => (part, shop) => {
  const own = play.paint[who];
  return own && part in own ? own[part] : play.coloured ? shop : null;
};
export { KINDS };
