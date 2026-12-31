// The Comic Shop: comics, manga, graphic novels, light novels and novelizations at the
// Internet Archive, by category, language, year and title.  The window is rack.js, and what is
// on the shelves is in comics-core.js.
import { COMICS_STOCK, LANGUAGES } from "./comics-core.js";
import { rack } from "./rack.js";

const HELP = `The shop has the comics, manga, graphic novels, light novels and novelizations (books made from films, television and games) that people have given to the Internet Archive (archive.org).  It needs a network.

FINDING ONE

Choose a category on the left.  The five in the margin, such as Manga, hold everything of their kind, and those under them a part of it.  Or type a title or a subject and press Return.  Words in "quotation marks" are looked for together.  A search keeps to the category that is chosen: Everything looks everywhere.

The four buttons narrow it to a decade, then to a year, set the order, and choose a language.

The Archive has never sorted its comics.  The smaller categories go by the words people wrote about them, and many wrote nothing.  So if a series is not where you expect it, look for its title in Manga, in Comics or in Everything.

The same goes for years.  Few manga have one, and about a quarter of the comics.  A year in the title will do as well.  What has neither is left out as soon as you choose a time.

Golden Age is 1933 to 1956.  Whole Series has those the Archive keeps together: open one to see its books.  All Its Books, under the picture of a book, does the same from there, if it belongs to one.

What is marked as being for adults is left out, unless you ask for it in the Options menu.  That goes by the words people wrote about it, so now and then one gets through.

READING

Double-click a cover (or choose it and press Read) to open it.  Many hold a whole series: choose the volume from the list that comes up.  At the end of one you are asked whether to go on to the next, and the Go menu has them all.

Click the right or left side of the page to turn it, or swipe.  Double-click the middle to come closer, and drag to move about; two fingers work too.

   ← →                    turn to that side
   Space  Page Down       next page
   Backspace  Page Up     the page before
   Home  End              first and last page
   + −  0                 closer, farther, whole page
   T                      one page or two
   R                      right to left, or left to right
   P                      all pages, small
   F                      the whole screen

Manga opens to be read from right to left: the next page is on the left.  If one goes the wrong way, press Right to Left.  It is remembered for that book.  If the two halves of a drawing across two pages are not side by side, choose Pair the Pages the Other Way in the View menu.

For long strips, choose Fit the Width in the View menu.  Space then goes down the strip, and on.

Some novels were given as text as well as pages.  As Text opens those in the Reader, where you choose the size of the letters.  The book is then kept on this disk, in Documents, Books.

A book opens at the page where you left it.  Recently Read, at the bottom of the categories, keeps the last ones, and Add to Favourites those you like.

The books stay at the Internet Archive, and belong to whoever published them.`;

export default (app) => rack(app, {
  title: "Comic Shop", stock: COMICS_STOCK, languages: LANGUAGES, help: HELP, direction: true,
  about: "Comics, manga, graphic novels, light novels and novelizations from the Internet Archive, to browse by category, language, year and title, and to read.\n\nThey were given to the Archive (archive.org) by its visitors.",
  item: ["book", "books"], series: ["series", "series"],
});
