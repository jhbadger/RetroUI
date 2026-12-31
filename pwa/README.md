# RetroUI for the browser

The RetroUI desktop, its themes and its programs, in JavaScript.  It runs in
any current browser, can be installed as an app, and works without a network.

    python3 pwa/serve.py --open

then use the browser's Install command (Safari: File > Add to Dock; on a phone:
Share > Add to Home Screen).  Everything is a plain file, with nothing to build,
so any web server will do; away from `localhost` it has to be https for the
installing and offline parts.  `serve.py` also passes CEEFAX on to Teletext
and Project Gutenberg's books on to the Reader, which no plain web server does,
and listens to this computer only.

**After changing any file** run `python3 pwa/tools/make_sw.py` before putting it
on a server.  It renews the list of files and the version in `sw.js`; without
it, visitors keep the old files.  (`serve.py` does this by itself.)

## What is different from the Python programs

* There is no dock.  The bar at the bottom has the Programs menu, a button for
  each open window, and the clock.
* The programs' icons are in folders on the desktop, one for each category of the
  Programs menu; Folders by Category, in that menu, turns this off and on.  Clean
  Up Desktop sends every icon to the nearest free place on the grid, and Put Icons
  Back in Order lines them up in columns again.  All three are also in the menu of
  a right-click on the desktop, and in the Special menu of a folder.
* Files are on a disk of the desktop's own, kept by the browser.  Drop files on
  the desktop, or press From This Device… in an Open window, to bring them in;
  Save a Copy to This Device, in a folder's File menu, gets them out.  Clearing the site's data in the
  browser erases the disk.
* **Builder and MagicDeck are scripted in JavaScript.**  Write it as if every
  question waited for its answer: `if (msgbox("Sure?", {buttons: "yesno"}) ===
  "Yes") …` and `wait(1)` just work, with no `await`.
* Names of several words are in camel case (`nextCard()`, `Canvas1_mouseDown`),
  and options go in braces: `go("Home", {effect: "iris close"})`.
* Programs from the Python Builder and `.deck` files open here.  Their scripts
  are translated; a line that can't be is left as a comment, and listed.  It
  covers the usual things (functions, loops, strings, lists, dictionaries,
  `random`, `math`) but not classes, `with`, or other modules, so read a longer
  script through.  Saving makes a new file, which Python can't open.
* The Terminal is a small shell for the desktop's disk, with a JavaScript
  console.  It can't reach the computer it runs on, or start its programs.
  `emacs file.js` (or `edit`) opens a small editor with Emacs keys and coloured
  JavaScript and Oberon; C-h in it lists the keys.  `obc file.mod` turns a program in Oberon into
  a JavaScript one: see Oberon, below.  A `.js` file in the disk's `bin` folder is a command
  in every folder: `foo` runs `/bin/foo.js`, and Tab finishes its name.  `PATH` lists such folders,
  and `PATH=$PATH:/Documents/tools` adds one until the window closes.
* NeoGenera is a Lisp system with its own windows: a Listener, an editor, documentation,
  demos and games (Keys, in its Help menu, lists what a keyboard, a mouse and a finger can
  do there).  Plain Listener, in its Lisp menu, does without the windows.  It has to be made first: see NeoGenera, below.
* The Browser shows only sites that allow themselves to be shown inside another
  page.  Many don't; In a Tab opens those.
* Writer has the manners of MacWrite: a ruler at the top of every document, the page
  number in the scroll box, a line where each page ends, and Insert Page Break.  The
  Python Writer opens its files, but leaves the page breaks out.
* Sheet has those of the first Excels for the Macintosh, with number formats, column
  widths, Fill, Sort and charts (File > New Chart draws the selected cells).  These are
  kept in a `.sheet` file; a `.csv`, which is all the Python Sheet reads, keeps only
  what is in the cells.
* Address Book has no Python twin.  It is a stack of cards in alphabetical order, like the
  Cardfile of the first Windows, with room for a picture and notes; a plain card has only
  notes.  Import Contacts reads the `.vcf` file that a phone's contacts program makes (or open
  one in Files), and Export Contacts writes one.  It saves as you type, in `Address
  Book.cards` in Documents.  Call, Write and Visit pass on to the device; Map looks the
  address up on OpenStreetMap.  Nothing else leaves the desktop.
* Calendar has no Python twin.  It keeps appointments, shown by the day, week or month or in a
  list, with repeats and reminders.  Calendar Help lists its keys and what a finger can do.  A
  reminder comes in front of whatever is open, with the Calendar open or not, but only while the
  desktop is running: one missed is shown at the next start.  Export and Import use `.ics`
  files, as other calendars do.  Appointments are kept in `/Documents/.calendar`.
* Slides has no Python twin.  It makes presentations: ten designs, eight layouts, words, shapes,
  pictures, charts, tables and notes for the speaker.  Show (F5) puts them on the whole screen,
  with transitions, things that come a click at a time, a pen to draw on them, and the notes (T)
  with the next slide.  File > Example Presentation has some of each.  It saves `.slides` files,
  pictures included, and exports PDF; it does not read or write PowerPoint's files.
* Viewer shows PDFs with the browser's own PDF viewer.  Present (the button, or in
  the View menu) shows one as slides on the whole screen: S puts two pages side
  by side, and ? shows the keys.
* Reader finds and downloads books from Project Gutenberg (Get Books…), and keeps
  them in Documents, in Books.  Searching works anywhere; downloading needs
  `serve.py`, as the site does not let other web pages fetch its books.
* Three books come with the desktop: "Learn Builder in 24 Hours" and "Learn MagicDeck
  in 24 Hours", in JavaScript editions, and "Aya Kimura's Guide to the Fitting Room".
  `js/books.js` puts them in Documents, in Books, once: one that is thrown away does
  not come back.  They are written in `docs/builder_js_book`, `docs/magicdeck_js_book`
  and `docs/fittingroom_book`; after a change run the `build.sh` there, then
  `make_sw.py`.  `node pwa/tools/check_books.mjs` runs the examples of the first two
  in a browser without a window.
* Music plays files, internet radio and the Internet Archive.
* Magazine Rack has no Python twin.  It browses the magazines that the Internet Archive has
  scanned, by category (the Archive's own shelves), by decade and year, by language, or by words,
  as single issues or as titles with all their issues, and shows them a page or two at a time.
  An issue opens where you left it, and there is a list of favourites.  It needs a network, but
  not `serve.py`.  Magazines marked as being for adults are left out unless you ask, in its
  Options menu.  Those the Archive only lends out are left out too.
* The Comic Shop has no Python twin.  It is Magazine Rack's window with other shelves: the
  Internet Archive's comics, manga, graphic novels, light novels and novelizations, by category,
  language, decade and year, or by words.  The Archive has not sorted these, so the smaller
  categories go by the subjects people wrote, and much is only in the large ones.  A year in the
  title does for a date, since most have none.  Manga opens from right to left (R turns it round),
  an item with many volumes goes on from one to the next, and a novel given as an EPUB can be read
  as text in the Reader.  What is marked as being for adults is left out unless you ask.
  Of some items at the Archive there is only a PDF, without pictures of its pages or its cover.  In
  all the programs with this window such a PDF is fetched whole and drawn by PDF.js, and items with
  nothing to read in them are left out.
* Rulebook Shelf has no Python twin.  It is Magazine Rack's window with the Internet Archive's
  role-playing games, wargames and their supplements in it, by kind of game.  The Archive has
  hardly sorted these, so its categories are lists of games to look for (`js/apps/rulebooks-shelf.js`).
* Radio Theatre has no Python twin.  It plays the old radio dramas and comedies that the Internet
  Archive keeps.  Its shelf of 270 series is sorted by kind, and narrowed by decade, year and
  country; Whole Archive searches everything else there.  A series opens as a list of its
  broadcasts by date, to be narrowed by word or year.  It goes on where you left off, plays the
  next one by itself, and has a sleep timer and a choice of speeds.  It needs a network, but not
  `serve.py`.
* Euchre has no Python twin.  You and a partner play against two others; the computer
  plays all three.  Click or tap a card to play it, or press 1 to 5; P passes, O orders
  up, H gives a hint.  The game is saved as you go.  Good Players deal the cards they can't see
  again and again and play each choice out; Easy Players go by rules of thumb.
* The Fitting Room has no Python twin.  It is a paper doll as a solid figure, with
  the wardrobe, Style and occasions of the separate fitting-room program.  It
  needs WebGL.  Her bust, waist, hips and rear can be adjusted, and her clothes are cut
  to fit.  She can crouch or kneel as well as stand, and her skirts fold or lie on the
  floor as she does.  You can draw patterns of your own for her clothes, or make them from
  pictures by Paint or Easel (My patterns, or New Pattern in the dye pot).  She shifts
  her weight and looks about while she waits, unless the system asks for less motion.
  Underwear is all lined and opaque.  Everything about her is made in code: there are no models or
  pictures to load.
* The Drawing School has no Python twin.  It teaches drawing in seventeen lessons, from
  straight lines to whole anime girls, a step at a time, by tracing, copying or from
  memory.  Check compares what was drawn in a step with the lesson, gives up to three
  stars, and marks what is missing.  Drawings are kept in `/Documents/.drawing`.
* Right-Hand Piano has no Python twin.  It teaches the piano to somebody playing with
  the right hand alone, in the order of the book "Right-Handed Piano: A Complete
  Tutorial": from middle C to a tune with its harmony and bass in one hand.  It plays each piece, waits
  while it is learnt, and then listens for the right keys at the right time.  The
  music is written in letters, or on the staff.  Given a tune and its chords, it makes
  five one-hand arrangements itself; New Piece does this for your own.  Play on the
  screen, the computer's keys, or a MIDI keyboard.  The piano is worked out in code.
* Tracker has no Python twin.  It writes music in patterns, in the manner of the Amiga's
  trackers, and opens and saves their `.mod` files, of four channels or more.  Thirty-five
  sounds, worked out in code, come with it, and three songs to take apart (File > Example
  Songs); sound files can be made into sounds too.  Play on the screen, or on the computer's
  keys.  Export as a Sound File makes a `.wav`.  Oberon's `.mod` files still open in the
  Terminal: the desktop looks inside to tell.
* Grognard is the thirty-six wargames of the separate grognard program in one
  window.  Choose one from the list, or from the Scenarios menu at any time; the
  game being played is saved, and each scenario keeps its own.  Quit, in a game,
  goes back to the list.  Speed, skill and sound carry over from one to the next.
* Penultimate is the separate role-playing game of that name.  Its game is saved as
  you go from place to place and when you close it, apart from the Python one's.
  Keys, taps and a gamepad all work, and a tall window (or a phone) gets the tall
  layout.
* Apple Blossom Village is the separate farming game of that name.  Its game is saved
  as each day ends and when you close it, apart from the Python one's.  Keys, taps and a
  gamepad all work, and a tall window (or a phone) gets the tall layout.
* TileRPG is the seventeen role-playing games of the separate tilerpgs project in one
  window.  Choose one from the list, or from the Games menu at any time; the game
  being played is saved, and each keeps its own.  "Other games", in a game's menu,
  goes back to the list.  Sound, music, zoom and the size of the text carry over.
  Kalokairi reads its Greek aloud, from recordings if you make them (see below), and
  otherwise if the browser has a Greek voice.
* BlobberRPG is the seven dungeon crawls of the separate blobberrpg project in one
  window.  Choose one from the list, or from the Games menu at any time; the game being
  played is saved, and each keeps its own, with six slots besides.  "Other games", in a
  game's menu, goes back to the list.  Sound, music and the speed of fights carry over.
  The Grey Hush and the second Sunshine Squad can take on a party saved here in the game
  before.  A tall window (or a phone) gets the upright layout.
* Changeling has no Python twin.  It is a dungeon crawl in the manner of Rogue and NetHack, in
  tiles: ten levels, new each time, with 13 potions, 11 scrolls, 12 wands and 7 rings whose looks
  are shuffled for every game.  Nearly anything can be turned into nearly anything else: you, a
  monster, a friend, or what lies on the floor.  In another shape you have its strength and its
  tricks.  Animals are won over with food, and most others by a scroll or a wand; they follow you,
  fight for you and grow up.  Tap where to go or use the keys; How to Play, in its Game menu, has
  them all.  The game is kept as you go, and you have one life.
* Toy Theatre has no Python twin.  It is the paper theatre of the 1800s that Robert Louis Stevenson wrote
  of in "A Penny Plain and Twopence Coloured".  Its shop has twelve plays, among them The Miller and His Men
  with the explosion of the mill, Snow Depth at Twinbrook, abridged from the novel, La Bohème, with fifteen of
  Puccini's own tunes (scores.js), Kyd's Spanish Tragedy in his own verse, Treasure Island,
  The King in Yellow, from Chambers's fragments, The Mikado, with twenty of Sullivan's tunes, Aida, with twenty of Verdi's, and The Magic Flute, with twenty-six of Mozart's; take one plain and colour its sheets yourself, with paints, a saucer to
  mix them in and tinsel, or take it coloured.  The theatre performs it with music, red fire and thunder, and
  the browser's voices if you like, or you give the cues, drag the actors along their wires and speak for them.
  Write It Down puts what you do on the stage into the play's book, which is plain text (How to Use the
  Theatre, in its Help menu, lists all it understands).  New Character dresses new actors.  The sheets can be
  printed, for scissors.  Plays are `.play` files, in Toy Theatre in Documents.  All of it is drawn, and
  played, by code.
* Game Boy has no Python twin.  It plays cartridges of the Game Boy and the Game Boy Color:
  choose one from its list, bring in a `.gb` or `.gbc` file (or one in a `.zip`), or type
  `gbemu cart.gb` in the Terminal.  None come with it.  Keys, taps and a gamepad all work;
  Keys, in its Game menu, lists them.  Cartridges and saves are kept in `/Gameboy`, a folder on
  the Disk: what a game saves goes beside its cartridge, in a `.sav` file that other emulators
  read too, and F5 and F8 save the whole machine and bring it back.  Cartridges elsewhere on the
  disk are listed too, and Move All to Gameboy brings them, and their saves, into the folder.
  Tick Original Game Boy, on the list or below the picture, and Color cartridges that also play
  on the first one do so.  There is no link cable.  A `.gb` file that is really a GenBank one still opens in Genome:
  the desktop looks inside to tell.
* Text Adventures has no Python twin.  It plays stories for the Z-machine, versions 3, 4, 5 and 8:
  Infocom's, and those compiled with Inform or from ZIL.  Zork I, II and III come with it; bring in
  others as `.z3`, `.z4`, `.z5`, `.z8`, `.zblorb` or Infocom's own `.dat` files, or in a `.zip`.  A
  second window draws the map as you explore.  Drag a room to move it, and its lines come along;
  double-click one to walk there.  How to Play, in its Story menu, has the rest.  Undo Turn works in
  every story, the story goes on where you left it, and saved games are in Quetzal, which Frotz and
  others read too.  There are no pictures or recorded sounds, and version 6 is not played.
* The Task Manager lists the desktop's programs, not the computer's.
* In a browser tab, some shortcuts (Cmd+W, Cmd+N, Cmd+T) belong to the browser.
  They mostly reach the programs once the desktop is installed.

Scripts of a stack or a Builder program run with the whole page's access: they
can read and change everything on the desktop's disk, and use the network.
Only run ones you trust.

## Where things are

    index.html, style.css, sw.js      the page, its styles, the offline worker
    js/theme-base.js, js/themes/      the themes, written by tools/port_themes.py
    js/draw.js                          from the Python ones: change those instead
    js/tkcanvas.js, js/pyish.js       just enough of Tk's canvas and of Python for them
    js/ui.js, windows.js, menus.js    controls, windows, menus
    js/dialogs.js, js/fs.js           dialogs; the disk
    js/pdf.js                         pages of a PDF as pictures (Viewer, Jigsaw)
    js/app.js, js/shell.js            starting programs; the desktop and its bar
    js/script.js                      runs user scripts, with stepping and breakpoints
    js/apps/                          the programs; from-python.js is the translator
    js/apps/rack*.js                  the window for browsing the Internet Archive, and the one for reading, that
                                        Magazine Rack and programs like it share
    js/apps/comics*.js                the Comic Shop: its help, and what is on its shelves (comics-core.js)
    js/apps/magazines*.js             Magazine Rack: what is on its shelves, and what is asked of the Internet
                                        Archive (magazines-core.js, which knows nothing of the browser)
    js/apps/rulebooks*.js             Rulebook Shelf: its window, and what is on its shelves
    js/apps/radio*.js                 Radio Theatre: its window, its player, what it asks the Internet Archive and
                                        how it reads the files' names (radio-core.js), and the shelf of series
                                        (radio-shelf.js, written by tools/make_radio.mjs)
    js/apps/covers.js                 the covers in rows of Magazine Rack and Radio Theatre
    js/apps/addressbook*.js           Address Book: its window, and the cards with their vCards
    js/apps/calendar*.js              Calendar: its window, its sums (dates, repeats, .ics), and its
                                        store, which main.js starts so that reminders always come
    js/apps/euchre*.js                Euchre: its window, and the rules with the computer's players
    js/apps/doll-*.js                 the Fitting Room's doll, wardrobe, rules and places, and the
                                        patterns you draw and the window for drawing them
    js/apps/drawschool*.js            the Drawing School: its window, its lessons, how drawings are
                                        compared, the people in them, and the lines they are made of
    js/apps/righthand*.js             Right-Hand Piano: its window, its lessons and songs, how music
                                        is read, arranged and judged, the page and keys, the sound
    js/apps/slides*.js                Slides: its window, what a presentation is (which knows nothing of the
                                        browser), how slides are drawn, the show, and the example
    js/apps/show.js                   the whole screen for a show, for Slides and for Viewer's PDFs
    js/apps/tracker*.js               Tracker: its window, the player and .mod files (which know nothing
                                        of the browser), its sounds and songs, the way to the
                                        speakers, and the window for one sound
    js/apps/grognard.js               Grognard's window; its games and their engine are in
    js/apps/grognard/                   grognard/, written by tools/port_grognard.py, but for
                                        py.js (Python's ways, for them) and sounds.js
    js/apps/penultimate.js            Penultimate's window and map; the game itself is in
    js/apps/penultimate/                penultimate/, written by tools/port_penultimate.py, but
                                        for shell.js and sounds.js.  It uses grognard/py.js
    js/apps/appleblossom.js           Apple Blossom Village's window; the game itself is in
    js/apps/appleblossom/               appleblossom/, written by tools/port_appleblossom.py, but
                                        for shell.js, sounds.js and village.js, the play area.
                                        It uses grognard/py.js and tilerpg/table.js
    js/apps/tilerpg.js                TileRPG's window; its games and their engine are in
    js/apps/tilerpg/                    tilerpg/, written by tools/port_tilerpg.py, but for
                                        shell.js, sounds.js, dialogs.js, voice.js (Kalokairi's
                                        Greek, read aloud), and table.js, the
                                        window round the map, which Penultimate
                                        and Apple Blossom Village have too
    js/apps/blobber.js                BlobberRPG's window; its games and their engine are in
    js/apps/blobber/                    blobber/, written by tools/port_blobber.py, but for
                                        shell.js and sounds.js
    js/apps/changeling.js             Changeling's window; the rest is in
    js/apps/changeling/                 changeling/: game.js (the rules), dungeon.js (levels, sight),
                                        data.js (creatures and things) and sprites.js (pictures, as
                                        letters) know nothing of the browser; art.js draws them
    js/apps/toytheatre.js             Toy Theatre's window; the rest is in
    js/apps/toytheatre/                 toytheatre/: play.js (the book of words, and the stage at each cue), figures.js
                                        (the actors, made of a pose and a dress), scenery.js, plays.js and ink.js
                                        (shapes, paints, printing) know nothing of the browser until something is
                                        printed; house.js draws the theatre, sheets.js the sheets, sounds.js plays
                                        the tunes, and those of the opera are in scores.js
    js/apps/gbemu.js                  Game Boy's window; the machine itself is in
    js/apps/gbemu/                      gbemu/: core.js (processor, picture, timer), apu.js (sound)
                                        and cart.js (cartridges) know nothing of the browser
    js/apps/adventure.js              Text Adventures' window; the rest is in
    js/apps/adventure/                  adventure/: machine.js (the Z-machine), screen.js, quetzal.js
                                        (saved games) and map.js (rooms, and where the player is)
                                        know nothing of the browser; mapview.js is the map's window
    js/apps/neogenera.js              NeoGenera's window; the kernel that runs its Lisp is in
    js/apps/neogenera/                  neogenera/: worker.js runs it, world.js keeps the system
    js/apps/oberon/                     the Terminal's Oberon compiler; see Oberon, below
    js/apps/smalltalk/                  Smalltalk's virtual machine and class library; see Smalltalk, below
    vendor/acorn/                     the JavaScript parser script.js uses (MIT licence)
    vendor/pdfjs/                     PDF.js 6.2.108, draws PDF pages (Apache licence)
    vendor/three/                     three.js r180, 3D for the Fitting Room (MIT licence)
    vendor/zork/                      Zork I to III, as Infocom compiled them (Microsoft, MIT licence)
    tools/                            port_themes.py, port_icons.py, port_buddy.py, port_grognard.py,
                                      check_grognard.py, port_penultimate.py, check_penultimate.py, port_tilerpg.py,
                                      check_tilerpg.py, port_blobber.py, check_blobber.py,
                                      port_appleblossom.py, check_appleblossom.py, make_sw.py,
                                      kalokairi_lines.py, record_kalokairi.py,
                                      build_neogenera.py, neogenera.mjs, port_oberon.py, check_oberon.mjs,
                                      port_smalltalk.py, check_smalltalk.mjs, smalltalk/,
                                      oberon.mjs, check_patterns.mjs, check_gbemu.mjs,
                                      check_addressbook.mjs, check_tracker.mjs, check_slides.mjs,
                                      check_changeling.mjs, check_toytheatre.mjs, check_magazines.mjs, check_comics.mjs, check_rulebooks.mjs, make_radio.mjs, check_radio.mjs, check_adventure.mjs and its stories/
    voice/                            Kalokairi's recordings, if you make them; not in git
    neogenera/                        NeoGenera's system, once it is made; not in git

After changing a Python theme, run `python3 pwa/tools/port_themes.py` from the
top folder, then `make_sw.py`.

After changing a Grognard game or its engine, run `python3 pwa/tools/port_grognard.py
[folder]` (it looks in `~/lib/src/grognard`), then `make_sw.py`.  `python3
pwa/tools/check_grognard.py` plays every game in both languages, from the same
random numbers, and says where they first differ; it needs node, opens no windows,
and takes about a minute.

After changing Penultimate, run `python3 pwa/tools/port_penultimate.py [the game]`
(it looks in `~/lib/src/penultimate`), then `make_sw.py`.  `python3
pwa/tools/check_penultimate.py` builds worlds and plays them in both languages, in
the same way, in a few seconds.

After changing Apple Blossom Village, run `python3 pwa/tools/port_appleblossom.py [the
game]` (it looks in `~/lib/src/AppleBlossom`), then `make_sw.py`.  `python3
pwa/tools/check_appleblossom.py` compares every picture and sound and plays the game in
both languages, in the same way; name `tiles`, `play`, `asked` (everything play seldom
comes to) or `sounds` for less.  All of it takes some minutes.

After changing a TileRPG game or its engine, run `python3 pwa/tools/port_tilerpg.py
[folder]` (it looks in `~/lib/src/tilerpgs`), then `make_sw.py`.  `python3
pwa/tools/check_tilerpg.py` compares every tile, sound and tune, plays every game at
random in both languages, and runs the games' own tests in both; name `tiles`, `play`
or `tested`, or some games, for less.  All of it takes a minute and a half.

`node pwa/tools/check_addressbook.mjs` checks how the Address Book files, finds, imports and
exports cards.

`node pwa/tools/check_magazines.mjs` checks what Magazine Rack asks the Internet Archive and how it
reads the answers, in a second; with `--live` it also asks the Archive what each category holds.
`node pwa/tools/check_comics.mjs` does the same for the Comic Shop.

`node pwa/tools/check_rulebooks.mjs` does so for Rulebook Shelf.  The Archive refuses a question of more
than 2046 letters, and this says when a category has grown too long.

`node pwa/tools/check_radio.mjs` does the same for Radio Theatre, and checks its shelf.  To put a
series on the shelf, add a line to the list in `tools/make_radio.mjs` and run it with `--keep`: it
counts the broadcasts and their years at the Archive.

`node pwa/tools/check_euchre.mjs` checks Euchre's rules and plays whole games, in
about fifteen seconds.

`node pwa/tools/check_changeling.mjs [games]` checks Changeling's rules, then plays whole games, some with
sense and some at random, in about half a minute.

`node pwa/tools/check_toytheatre.mjs` checks Toy Theatre's drawings, performs its plays, and checks that
the book can say all that can be done on the stage, in a second.

`node pwa/tools/check_tracker.mjs` checks Tracker's player, files, sounds and songs, in a few
seconds; with `--wav FOLDER` it also writes the songs there, to listen to.

`node pwa/tools/check_slides.mjs` checks what Slides does with words, outlines, builds, layouts
and files, in a second.

`node pwa/tools/check_adventure.mjs` checks Text Adventures' Z-machine, saved games and map, in a
second; name a test story such as `praxix.z5` to run that too.

`node pwa/tools/check_calendar.mjs` checks the Calendar's dates, repeats, reminders and
`.ics` files, in a second.

### Kalokairi's Greek voice

The recordings are about 20 MB, so they are not in git.  To make them, on any computer
with [uv](https://docs.astral.sh/uv/):

    uv run pwa/tools/record_kalokairi.py

It fetches a Greek voice for Piper (63 MB) the first time, takes a few minutes, and
writes `pwa/voice/kalokairi.voice`.  Without a network, copy the folder
`pwa/tools/voice` over from a computer that has it, or name the voice with `--voice
FILE.onnx`.

Then either put `pwa/voice/` on the server with the rest, where the game finds it by
itself, or copy `kalokairi.voice` to the phone or tablet and choose it there: Greek
Voice File…, in TileRPG's Game menu while Kalokairi is being played.  The browser keeps
the recordings (but only over https, or from `localhost`), and then needs no network.

The script reads what to record from `tools/kalokairi_lines.json`.  After changing the
Python game, renew that with `python3 pwa/tools/kalokairi_lines.py`; with `--check` it
also plays the game through, and says if anything spoken is missing.

After changing a BlobberRPG game or its engine, run `python3 pwa/tools/port_blobber.py
[folder]` (it looks in `~/lib/src/blobberrpg`), then `make_sw.py`.  `python3
pwa/tools/check_blobber.py` compares every picture, texture, sound and tune, visits every
level, shop, person and guardian, plays at random, and runs the games' own story tests,
all in both languages and pixel for pixel; name `things`, `places`, `play` or `stories`,
or some games, for less.  All of it takes a minute and a half.

All four lean on `grognard/py.js`: check them all after changing it.

After changing the Game Boy, run `node pwa/tools/check_gbemu.mjs [folder]`.  It plays the
test cartridges of [game-boy-test-roms](https://github.com/c-sp/game-boy-test-roms/releases)
(unpacked in `~/lib/src/game-boy-test-roms`, if no folder is given) and says which fail, in some
ten seconds.

### NeoGenera

Only NeoGenera's kernel is written again here, in JavaScript (`js/apps/neogenera/`).  Its
Lisp is not copied: the kernel loads the heap image that NeoGenera's own build makes.  To
make the browser's file from it, and again whenever the Lisp has changed:

    python3 pwa/tools/build_neogenera.py [folder]

It looks in `~/lib/src/NeoGenera`, and changes nothing there.  If the image in its `build/`
is older than the Lisp, it builds a copy in `~/.cache/retroui/neogenera` first, which needs
a C compiler and a minute or two.  With `--check` it only says whether the Lisp has changed.

What it writes, `pwa/neogenera/neogenera.world`, is about 5 MB and not in git.  Put
`pwa/neogenera/` on the server with the rest: the browser keeps the file, needs no network
from then on, and says when there is a newer one.  Or copy the file to the tablet and
choose it there, with System from a File… in the Lisp menu (over https or from `localhost`).

`tools/neogenera.mjs` runs the same kernel under node, with the arguments of NeoGenera's
own program, so its tests run on it.  From NeoGenera's folder:

    node --stack-size=4000 --expose-gc …/pwa/tools/neogenera.mjs -i build/neogenera.img \
        --no-toplevel --load tests/lisp/run-all.lisp

If the C kernel gets new primitives, `build_neogenera.py` names those the JavaScript one lacks.

For `:edit` and M-. to show NeoGenera's own Lisp, the source has to be on the desktop's disk.
Make a zip in NeoGenera's folder, take it to the tablet, and choose Source from a Zip… in the
Lisp menu, which unpacks it into `Documents/NeoGenera`:

    zip -rq ~/neogenera-source.zip lisp examples docs/manual -x '*.nfasl' '*.DS_Store'

Make it when you make `neogenera.world`: definitions are found by their place in the file.

Its window system is NeoGenera's own too.  It writes to a terminal, as it does elsewhere:
`neogenera/term.js` reads the control codes and `neogenera/screen.js` draws the characters
and pictures on a canvas and sends back the keys, the mouse and the finger.

Saving a world, sockets and other programs do not work in the browser.

### Oberon

The Terminal's `obc` is [oberon-transpiler](https://github.com/jhbadger/oberon-transpiler) for
the browser: the same Oberon, made into JavaScript instead of C.

    obc -x                       puts the samples and modules in Documents/Oberon
    cd Oberon/examples
    obc fact.mod                 makes fact.js, which can be read, and changed
    fact.js                      runs it; so does ./fact
    run snake.mod                both at once
    echo 10 | ./fact > out.txt   programs can be joined, as other commands can

A program that draws its own screen gets the whole window, with keys and the mouse; ^C three
times, or Send Interrupt in the Shell menu, stops one that does not stop by itself.  `run ide.mod`
is an editor for Oberon that compiles and runs what is in it (F9).  Opening a `.mod` file in
Files runs it.  `emacs file.mod` colours Oberon and indents it: Enter and Tab put a line where it
belongs, going in as far as the rest of the file does, and END, ELSE and the like move back
as they are typed.  The JavaScript needs the Terminal, whose library it uses.

`obc -c` makes a program that checks its ARRAYs: without it, writing outside one does nothing,
and reading there gives nonsense or stops the program.  Errors name the line of the Oberon.

What a browser cannot do is missing: Raylib, Tk, sockets and sixels, and the programs that use
them; `Parallel` does one thing after the other; and `OS.Exec` runs the Terminal's own commands,
so there is no `curl` for `radio`, `chatbot` or `ollamachat`.

`js/apps/oberon/` holds the compiler (`parse.js`, `compile.js`), the library (`library.js` lists
it, `runtime.js` does it) and a terminal's control codes (`vt.js`).  The modules and samples in
`oberon.zip` are the original's; after changing those, run

    python3 pwa/tools/port_oberon.py [folder] && python3 pwa/tools/make_sw.py

which looks in `~/lib/src/oberon-transpiler`.  `node pwa/tools/check_oberon.mjs [folder]` checks the
compiler, and `node pwa/tools/oberon.mjs file.mod` runs a program without a browser.

### Smalltalk

Smalltalk (in Making Programs) is [mini-smalltalk](https://github.com/jhbadger/mini-smalltalk): its
own virtual machine, compiled from the same C to WebAssembly, and its own class library and
packages.  Only its text windows are left out: the Transcript, Workspaces, the System Browser,
Inspectors, Notebooks, the lessons, the Debugger and the test runner are windows of the desktop.
Tutorials in the Smalltalk menu is where to begin, and Using Smalltalk in the Help menu lists the keys.

Classes and methods that are accepted are saved in `Documents/Smalltalk/changes.st` as they are
made, and read again the next time; Save Image keeps the variables too, in `st.image` beside it.
Programs in Smalltalk read and write the desktop's own disk.  A file over 256 KB outside
`Documents/Smalltalk` is not there the first time it is asked for: it is brought in then, and the
line at the bottom of the window says to try again.  What runs too long is stopped by the Stop
button, or Ctrl+. (Cmd+. on a Mac).

The browser sets two limits: pages can be fetched only from servers that let other web pages read
them, and the browser may keep some keys for itself, such as Ctrl+T (Ctrl+I inspects as well).

After changing mini-smalltalk, run

    python3 pwa/tools/port_smalltalk.py [folder] && python3 pwa/tools/make_sw.py

which looks in `~/lib/src/mini-smalltalk`.  For changes in its Smalltalk that is all.  If its C has
changed, the virtual machine is made again, which needs [Emscripten](https://emscripten.org) (made with
7.0.5) with `emcc` on the PATH; the script says so if it is missing.  `tools/smalltalk/web.c`
takes the place of the C of the text windows, and calls the rest as it is.
`node pwa/tools/check_smalltalk.mjs [folder]` runs mini-smalltalk's own tests and those of its packages
in the browser's version, under node; it takes about two minutes.
