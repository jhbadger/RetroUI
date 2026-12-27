// The books that come with the desktop: put on its disk once, in Documents,
// in Books.  They are ordinary files there, so one thrown away stays away.
import * as config from "./config.js";
import * as fs from "./fs.js";

const SHELF = "/Documents/Books";
export const BOOKS = {
  "builder.epub": "Learn Builder in 24 Hours.epub",
  "magicdeck.epub": "Learn MagicDeck in 24 Hours.epub",
  "fittingroom.epub": "Aya Kimura's Guide to the Fitting Room.epub",
};

export async function giveBooks() {
  for (const [file, name] of Object.entries(BOOKS)) {
    if ((config.get("books_given") || []).includes(file)) continue;
    try {
      const path = fs.join(SHELF, name);
      if (!fs.exists(path)) {
        const r = await fetch(new URL("../books/" + file, import.meta.url));
        if (!r.ok) throw new Error(`the server answered ${r.status}`);
        await fs.write(path, await r.blob());
      }
      config.set({ books_given: [...(config.get("books_given") || []), file] });
    } catch (err) {
      console.warn(`${name} could not be put on the disk; it is tried again next time.`, err); // no network, or a full disk
    }
  }
}
