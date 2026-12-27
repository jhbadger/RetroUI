// The module "shell" of the ported game: what its Python keeps in classes and
// functions of the desktop's, made of what a browser has.
import { $b } from "../grognard/py.js";
import { Gamepad, worded } from "../tilerpg/shell.js";

// Python's repr(sorted(look.items())), a list of tuples: lists and tuples are one and
// the same here, but the curls in a portrait start from these very words.
const spelled = (x) => (Array.isArray(x) ? `(${x.map(spelled).join(", ")}${x.length === 1 ? "," : ""})` : $b.repr(x));
const look_words = (look) => `[${$b.sorted(look.items()).map(spelled).join(", ")}]`;

// touch: whether fingers do the pointing; Sound(): what plays; pads(): the gamepads
// to listen to; load() and store(data): the saved game, a dictionary.
export const hooks = ({ touch = false, Sound, pads, load, store }) => ({
  ANDROID: touch, Sound, Gamepad: () => Gamepad(pads), load_saved: load, look_words, write_saved: (data) => store(worded(data)),
});
