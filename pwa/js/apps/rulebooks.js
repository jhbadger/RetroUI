// Rulebook Shelf: the role-playing games, wargames and their supplements that the Internet Archive
// has, by kind of game, by year, by language and by name.  The window is rack.js, and what is on
// the shelves is in rulebooks-shelf.js.
import { LANGUAGES } from "./magazines-core.js";
import { rack } from "./rack.js";
import { RULEBOOKS, languages } from "./rulebooks-shelf.js";

const HELP = `The shelf holds the rulebooks, supplements and adventures that people have put in the Internet Archive (archive.org): nearly nine thousand, for role-playing games and for wargames.  It needs a network.

FINDING ONE

Choose a category on the left, or type a title or a subject and press Return.  Words in "quotation marks" are looked for together.  A search keeps to the category that is chosen: All Rulebooks looks everywhere.

The two buttons for time narrow it to a decade, and then to a year.  Fewer than half of these books have a date at the Archive.  Of the others, only those with the year in their title are found by it.

The button for language goes by what the Archive says of a book.  Many say nothing, and some have been marked wrongly by a machine.

THE CATEGORIES

Role-Playing and Wargames have everything of their kind; those under them are for one sort of game each.  The Archive has hardly sorted these books, so a category here is a list of games: it finds the books that have one in their title or their subjects.  A book can be in several, and an odd one can turn up that is about something else.  What is in no category is still in Role-Playing, Wargames or All Rulebooks.

Heroes & Westerns has superheroes, spies, pirates and the Old West.  Early War Games has the Prussian officers' Kriegsspiel, and H. G. Wells's Little Wars.

Magazines, such as Dragon and White Dwarf, are in the Magazine Rack, under Board & Other Games.

Books marked as being for adults are left out, unless you ask for them in the Options menu.

READING

Double-click a cover (or choose it and press Read) to open it.  Click the right or left side of the page to turn it, or swipe.  Double-click the middle to come closer, and drag to move about; two fingers work too.

   → Space  Page Down     next page
   ← Backspace  Page Up   the page before
   Home  End              first and last page
   + −  0                 closer, farther, whole page
   T                      one page or two
   P                      all pages, small
   F                      the whole screen

A book opens at the page where you left it, so the rules can wait while you play.  All Pages is a quick way to a table.  Recently Read, at the bottom of the categories, keeps the last ones, and Add to Favourites those you like.

Some items at the Archive are a whole box or a whole line of books in one: choose the book from the list that comes up.

Of some books the Archive has only a PDF, and no picture of the cover.  Such a PDF is fetched whole and its pages are drawn here, so it takes longer to open, each time.  In a list of books its size stands beside it.

The books stay at the Internet Archive, and belong to whoever published them.  Nothing you read is kept on this disk except where you were.`;

export default (app) => rack(app, {
  title: "Rulebook Shelf", stock: RULEBOOKS, help: HELP, languages: languages(LANGUAGES),
  about: "Rulebooks and supplements for role-playing games and wargames from the Internet Archive, to browse by kind, by year, by language and by name, and to read.\n\nThe scans are the Archive's (archive.org), put there by its visitors.",
  item: ["book", "books"], series: ["line", "lines"], hint: "Game, title or subject",
});
