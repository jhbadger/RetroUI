// A worker that makes a game's sounds, so that the game needn't wait.  It is sent the
// game's tunes and which are wanted first, and sends back [made or tunes, name, samples].
import { engine, fromText } from "../grognard/py.js";
import { modules } from "./engine.js";
import { shell } from "./shell.js";

onmessage = ({ data: [text, first] }) => {
  const $req = engine({ ...modules, shell: shell({ get: () => null }) }), { EFFECTS } = $req("sound"), { render } = $req("music"), tunes = fromText(text);
  const send = (kind, name, list) => {
    const samples = Float32Array.from(list, (v) => Math.max(-1, Math.min(1, v)));
    postMessage([kind, name, samples], [samples.buffer]);
  };
  for (const [name, make] of EFFECTS.items()) send("made", name, make());
  for (const name of tunes.keys().sort((a, b) => first.includes(b) - first.includes(a))) send("tunes", name, render(tunes.get(name)));
};
