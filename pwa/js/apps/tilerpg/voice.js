// Reads Greek aloud, for Kalokairi: from recordings, if there are any, and otherwise
// with the browser's own Greek voice, if it has one.
//
// The recordings are one file, voice/kalokairi.voice, made by
// tools/record_kalokairi.py (which says what is in it).  They are not in git, nor in
// sw.js's list, being large and not always there: this keeps them itself, in a cache
// of their own that a new version of the desktop leaves alone.
import { audio, playSamples } from "../../sound.js";

const FILE = new URL("../../../voice/kalokairi.voice", import.meta.url).href, CACHE = "kalokairi-voice", MAGIC = "RETROVOICE1\n";
const speech = window.speechSynthesis;
const browsers = () => speech?.getVoices().find((v) => /^el([-_]|$)/i.test(v.lang)); // (Android says el_GR)
browsers(); // (which has some browsers go and look for them)

let pack = null, looked = null, chosen = false; // the recordings: { blob, start, lines }; chosen by hand?
let turn = 0, playing = null;

async function opened(blob) {
  const head = await blob.slice(0, 21).text();
  if (!head.startsWith(MAGIC)) throw new Error("That is not a file of recordings for Kalokairi.");
  const size = parseInt(head.slice(12), 16), start = 21 + size;
  const { lines } = JSON.parse(await blob.slice(21, start).text());
  if (Object.values(lines).some(([at, n]) => start + at + n > blob.size)) throw new Error("The file of recordings is not all there.");
  return { blob, start, lines };
}
const cache = () => (window.caches ? caches.open(CACHE) : null); // (none without https)
async function store(blob, from) {
  try {
    await (await cache())?.put(FILE, new Response(blob, { headers: { "x-from": from } }));
    return !!window.caches;
  } catch (e) {
    console.warn("The Greek recordings could not be kept.", e);
    return false;
  }
}
const stamp = (r) => r.headers.get("etag") || r.headers.get("last-modified") || "";

// Looks for recordings: those kept before, at once, and then the server's, if newer.
async function look() {
  let kept = null;
  try {
    kept = await (await cache())?.match(FILE);
    if (kept) pack = await opened(await kept.blob());
  } catch {
    kept = null; // (spoilt: get them again)
  }
  const from = kept?.headers.get("x-from");
  if (from === "device") return; // chosen by hand: leave it at that
  try {
    const there = await fetch(FILE, { method: "HEAD", cache: "no-cache" });
    if (!there.ok || (kept && stamp(there) === from)) return;
    const got = await fetch(FILE, { cache: "no-cache" });
    if (!got.ok) return;
    const blob = await got.blob(), fresh = await opened(blob);
    if (chosen) return; // (meanwhile)
    pack = fresh;
    await store(blob, stamp(got));
  } catch {
    // no network, or no recordings there: go on with what there is
  }
}
export const findRecordings = () => (looked ||= look());

// Recordings from a file on this device.  Says whether they will still be here next time.
export async function useRecordings(file) {
  const fresh = await opened(file);
  [pack, chosen] = [fresh, true];
  return store(file, "device");
}

export function hush() {
  turn++;
  if (playing?.playing) playing.stop();
  playing = null;
  speech?.cancel();
  return null;
}

// Stands in for the game's class of that name.
export function Voice() {
  findRecordings();
  const say = async (sound) => {
    const mine = ++turn;
    try {
      const data = await audio().decodeAudioData(await sound.arrayBuffer());
      if (mine === turn) playing = playSamples(data);
    } catch (e) {
      console.warn("A Greek recording would not play.", e);
    }
  };
  return {
    off: false,
    get cmd() {
      return pack || browsers() ? "voice" : null;
    },
    ready() {
      return !this.off && !!this.cmd;
    },
    stop: hush,
    speak(text) {
      hush();
      text = text.replace(/[«»_[\]←→↑↓]/g, " ").replace(/\s+/g, " ").trim();
      if (!this.ready() || !/\p{Script=Greek}/u.test(text)) return null;
      const at = pack && Object.hasOwn(pack.lines, text) && pack.lines[text];
      if (at) {
        say(pack.blob.slice(pack.start + at[0], pack.start + at[0] + at[1]));
        return null;
      }
      const voice = browsers();
      if (!voice) return null;
      if (text === text.toUpperCase()) text = text.toLowerCase(); // (capitals get spelt out)
      speech.speak(Object.assign(new SpeechSynthesisUtterance(text), { voice, lang: "el-GR", rate: 0.85 }));
      return null;
    },
  };
}
