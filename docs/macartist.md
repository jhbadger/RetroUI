# Working through "Becoming a MacArtist" with RetroUI

Vahé Guzelimian's *Becoming a MacArtist* teaches drawing on the first
Macintosh with MacPaint, MacDraw and MacWrite. Three RetroUI programs stand in
for those three. This guide says where to find what the lessons ask for, and
where things differ. It contains nothing from the book itself, so have the book
open beside it; `demo_reader.py` reads the EPUB.

| In the book | Here | Start it with |
| --- | --- | --- |
| MacPaint | Easel | `python3 demo_easel.py` |
| MacDraw | Drafting | `python3 demo_drafting.py` |
| MacWrite | Writer | `python3 demo_writer.py` |
| Clipboard, Scrapbook, Key Caps | the same names | Apple menu, or Edit > Show Clipboard |
| The Finder | Desktop | `python3 demo_desktop.py` |

On Linux and Windows, Command is Control and Option is Alt.

## Chapter 2: the three programs

**The logo (Easel).** Every tool and Edit command it uses is there, with the
same names. Goodies > Grid snaps to 8 dots. The lasso closes up around what it
circles, and dragging with Option leaves the original behind.

**The scale drawing (Drafting).** Layout > Custom Rulers sets the scale: choose
the major spacing, minor divisions and numbering, and drag from the ruler to
move the zero point. The grid follows the minor divisions. Layout > Show Size
shows dimensions as you drag. Fill and Pen are not menus: click the Fill or Pen
box below the drawing, then a pattern. Line widths are beside them, and in the
Lines menu with the arrowheads.

**The advertising copy (Writer).** Format > Insert Ruler puts a ruler above the
paragraph you are in. Drag tabs out of the two wells at its left (the dotted
one is the decimal tab), and drag them off the bottom to remove them. Option-8
types the bullet on a Mac.

## Chapter 3: moving pictures and words

Cut, Copy and Paste work between all three programs, and the Scrapbook keeps
things for good.

- Easel to Writer: the picture gets a line of its own. Click it for handles;
  drag it sideways to place it.
- Drafting to Easel: the shapes turn into dots.
- Drafting to Drafting, by way of the Clipboard or Scrapbook: they stay shapes.
- Easel to Drafting: the picture becomes one object, which can be resized.
- Pictures travel among these programs only. For others, save or export a PNG.

## Chapter 4: MacPaint techniques

| To do this | In Easel |
| --- | --- |
| Undo, then change your mind | the \` / ~ key flips between the two; Command-Z goes back further |
| Clear a selection | Backspace |
| Select or clear the whole window | double-click the marquee or the eraser |
| FatBits | double-click the pencil, or Command-click with it; Option is the hand |
| See the whole page | double-click the hand |
| Paint see-through | hold Command with the brush, spray can or filled shapes |
| Patterned borders | hold Option with a line or shape |
| Stretch | Command-drag a marquee selection; add Shift to keep its proportions |
| Trails of copies | Option-Command-drag; the line width sets the spacing |
| Trace Edges, with shadow | Command-E, Command-Shift-E |
| Change or borrow a pattern | double-click it, then click dots, or click in the picture |
| Brush shapes and mirrors | double-click the brush; Goodies > Brush Mirrors |

Custom patterns are saved in the picture's own file, so a file of patterns is
simply a picture saved under another name. The lessons built on these (custom
erasers and brushes, bas-relief, shadowed and reversed text, borders, ornaments)
need nothing else.

## Chapter 5: MacDraw techniques

- Hold Command as you finish a shape to keep the tool, and to add the shape to
  what is already selected.
- Edit > Duplicate, move the copy, and Duplicate again: the step repeats.
- Layering, grouping ("taping together"), locking ("taping down"), rotating and
  flipping are in the Arrange menu, as is Paste in Back.
- Edit > Reshape shows the corners of a polygon or the ends of an arc; Smooth
  and Unsmooth curve and straighten it.
- Select one shape and type: the words wrap to fit inside it. Click with the
  text tool for a caption, or drag with it for a paragraph.
- To mask, draw a white-filled shape with no line. Outlined text with Fill set
  to N gives white letters.
- Layout > Drawing Size goes up to 12 by 5 pages. Reduce centres on whatever is
  selected. Enlarge goes past normal size, which MacDraw's did not.

## Chapters 6 and 7: projects and printing

Print makes a PDF and opens it in your usual viewer; print from there. Nothing
goes to a printer on its own. Easel's Print Final smooths the steps in
diagonals, and Print Draft prints the dots as they are. File > Print Catalog
prints small copies of all the MacPaint pictures in a folder. Drafting and
Writer print at 288 dots to the inch, or 72 with Print Draft. The advice on
ribbons, paper jams and Imagewriter settings has no counterpart.

## Chapter 8: working from originals

- **Tracing.** Instead of taping a transparency to the screen, use File >
  Tracing Sheet in Easel. The picture shows in grey under the page and never
  prints. File > Show Tracing Sheet hides it.
- **Digitizing.** File > Digitize Picture takes the place of the camera: open a
  photograph, set its size, brightness and contrast, and choose scattered dots,
  an even screen or plain black and white.

## Chapter 9: files and disks

Desktop has folders, icons and a trash. Floppy disks, Disk Copy, the start-up
program and the Font Mover are not imitated.

## Differences to expect

- **Fonts.** The menus use the original names, but the letters come from the
  closest typefaces on your computer, so widths and line breaks will not match
  the book's figures. London, San Francisco and Los Angeles are loose matches.
- **Picture fonts.** Cairo is a small set of 28 new drawings on some of
  the usual keys; Key Caps shows them. Fallingwater is not included.
- **Writer on screen.** Text aligned to both margins looks ragged on the right
  until it is printed, and an outlined word at the end of a line may break in
  the middle. There are no headers, footers or page numbers.
- **Files.** Easel opens and saves real MacPaint files. Drafting and Writer
  have formats of their own and cannot open MacDraw or MacWrite documents.
