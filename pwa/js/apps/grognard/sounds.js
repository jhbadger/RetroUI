// A worker that makes a scenario's sounds, so that the game needn't wait.  It is sent
// [scenario, the tune wanted first], and sends back [made or tunes, name, samples].
import { modules } from "./engine.js";
import { engine, module } from "./py.js";

onmessage = async ({ data: [id, first] }) => {
  const $req = engine(modules, { get: () => null, put() {}, rename() {} }), $M = module(id);
  (await import(`./games/${id}.js`)).default($req, $M);
  const { EFFECTS, render_tune } = $req("sound"), send = (kind, name, list) => {
    const samples = Float32Array.from(list);
    postMessage([kind, name, samples], [samples.buffer]);
  };
  for (const [name, make] of EFFECTS.items()) send("made", name, make());
  for (const name of ($M.MUSIC?.keys() || []).sort((a, b) => (b === first) - (a === first))) send("tunes", name, render_tune($M.MUSIC.get(name)));
};
