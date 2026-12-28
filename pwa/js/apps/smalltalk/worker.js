// Smalltalk's own thread: system.js, spoken to by messages from ../smalltalk.js.
import { makeSystem } from "./system.js";

let system = null;
const waiting = []; // what came before it had started
const stopped = (e) => postMessage({ stopped: e.message || String(e) });

async function hear(m) {
  if (m.start) {
    const make = () => makeSystem({ ...m.start, zip: new Uint8Array(m.start.zip), post: (x) => postMessage(x) });
    const s = await make();
    if (s.failed) return postMessage({ badImage: s.failed });
    system = s;
    postMessage({ ready: { notice: s.notice, wrong: s.wrong, old: s.old, from: s.from, made: s.made } });
    for (const w of waiting.splice(0)) hear(w).catch(stopped);
  } else if (!system) waiting.push(m);
  else if (m.disk) system.bring(m.disk);
  else if (m.stop) system.stop();
  else if (m.answer !== undefined) system.answer(m.answer, m.reply);
  else if (m.request) postMessage({ id: m.id, reply: await system.ask(m) });
}
onmessage = ({ data }) => hear(data).catch(stopped);
addEventListener("unhandledrejection", (e) => stopped(e.reason));
