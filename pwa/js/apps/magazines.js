// Magazine Rack: the magazines the Internet Archive has scanned, by category, by year and by
// name.  The window is rack.js, and what is on the shelves is in magazines-core.js.
import { MAGAZINES } from "./magazines-core.js";
import { rack } from "./rack.js";

const HELP = `The rack holds the magazines that the Internet Archive (archive.org) has scanned: hundreds of thousands of issues.  It needs a network.

FINDING ONE

Choose a category on the left, or type a title or a subject and press Return.  Words in "quotation marks" are looked for together.  A search keeps to the category that is chosen: All Magazines looks everywhere.

The two buttons for time narrow it to a decade, and then to a year.  They go by the date the Archive has for an issue; one without a date is left out as soon as you choose a time.

Issues / Titles: Titles shows the magazines themselves instead of single issues.  Open one to see its issues, oldest first.

All Its Issues, under the picture of an issue, does the same from there.

The categories are the Archive's own shelves.  Much of it has never been sorted, and is only in All Magazines.

Magazines marked as being for adults are left out, unless you ask for them in the Options menu.  That goes by the words people wrote about them, so now and then one gets through.

READING

Double-click a cover (or choose it and press Read) to open it.  Click the right or left side of the page to turn it, or swipe.  Double-click the middle to come closer, and drag to move about; two fingers work too.

   → Space  Page Down     next page
   ← Backspace  Page Up   the page before
   Home  End              first and last page
   + −  0                 closer, farther, whole page
   T                      one page or two
   P                      all pages, small
   F                      the whole screen

An issue opens at the page where you left it.  Recently Read, at the bottom of the categories, keeps the last ones, and Add to Favourites those you like.

Some items at the Archive are a whole run of a magazine in one: choose the issue from the list that comes up.

Of some issues the Archive has only a PDF, and no picture of the cover.  Such a PDF is fetched whole and its pages are drawn here, so it takes longer to open.

The magazines stay at the Internet Archive, and belong to whoever published them.  Nothing you read is kept on this disk except where you were.`;

export default (app) => rack(app, {
  title: "Magazine Rack", stock: MAGAZINES, help: HELP,
  about: "Magazines from the Internet Archive, to browse by category, by year and by name, and to read.\n\nThe scans are the Archive's (archive.org), made by its volunteers.",
  item: ["issue", "issues"], series: ["magazine", "magazines"], titles: true,
});
