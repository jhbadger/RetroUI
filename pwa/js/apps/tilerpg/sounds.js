// A worker that makes a game's sounds, so that the game needn't wait.  It is sent
// [game, the tune wanted first], and sends back [made or tunes, name, samples].
import { $D, engine } from "../grognard/py.js";
import { modules } from "./engine.js";
import { hooks, textwrap, tilerpg } from "./shell.js";

onmessage = async ({ data: [id, first] }) => {
  const mod = await import(`./games/${id}.js`), $req = engine({ ...modules, textwrap, tilerpg, [id]: mod.default, shell: hooks({ load: () => new $D(), pads: () => [] }) });
  const { MUSIC } = $req(id), { Sound, render_tune } = $req("sound"), maker = Sound(), send = (kind, name, list) => {
    const samples = Float32Array.from(list, (v) => Math.max(-1, Math.min(1, v)));
    postMessage([kind, name, samples], [samples.buffer]);
  };
  maker.write = (name, list) => send("made", name, list);
  maker.synthesize_music = () => {
    for (const name of MUSIC.keys().sort((a, b) => (b === first) - (a === first))) send("tunes", name, render_tune(MUSIC.get(name)));
  };
  maker.synthesize();
};
