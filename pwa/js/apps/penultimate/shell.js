// The module "shell" of the ported game: what its Python keeps in classes and
// functions of the desktop's, made of what a browser has.
import { Gamepad, pack_bits, unpack_bits } from "../tilerpg/shell.js";
import { names } from "./tiles.js";

// touch: whether fingers do the pointing; Sound(): what plays; pads(): the gamepads
// to listen to; load() and store(data): the saved game, a dictionary.
export const hooks = ({ touch, Sound, pads, load, store }) => ({
  ANDROID: touch, Sound, TILE_PNG: names, Gamepad: () => Gamepad(pads), load_saved: load, write_saved: store, pack_bits, unpack_bits,
});
