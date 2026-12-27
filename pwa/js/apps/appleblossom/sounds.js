// A worker that makes the game's sounds, so that the game needn't wait.  It is sent
// the tune wanted first, and sends back [made or tunes, name, samples].
import { engine } from "../grognard/py.js";
import { modules } from "./game.js";
import { hooks } from "./shell.js";

onmessage = ({ data: first }) => {
  const game = engine({ ...modules, shell: ($req, $M) => Object.assign($M, hooks({})) })("appleblossom"), send = (kind, name, list) => {
    const samples = Float32Array.from(list, (v) => Math.max(-1, Math.min(1, v)));
    postMessage([kind, name, samples], [samples.buffer]);
  };
  const maker = game.SoundMaker();
  maker.write = (name, list) => send("made", name, list);
  maker.synthesize_music = () => {
    for (const name of game.MUSIC.keys().sort((a, b) => (b === first) - (a === first))) send("tunes", name, game.render_tune(game.MUSIC.get(name)));
  };
  maker.synthesize();
};
