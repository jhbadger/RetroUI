
# PART IV: Polish and Ship {.part}

The last six hours are about making stacks that work, look good and are easy to look after: finding bugs, adding effects and sounds, managing big stacks, understanding what is in the file, and a final project that uses everything.

# Hour 19: Finding Bugs

::: {.objectives}
**In this hour you will learn:**

* How to read a script error
* The usual causes of errors, and how to find them
* How to use breakpoints to stop a script and look inside it
:::

## What a Bug Is

A **bug** is a mistake in a script. Some mistakes stop the script: they are *errors*. Others let it run but give the wrong answer. Errors are the friendly ones, because MagicDeck tells you about them.

## Reading an Error

When a script fails, a dialog titled **Script Error** appears:

```
In the script of button “Order”, line 2:

Field Quantity has no property “vallue”.
```

Read it from the bottom. The *last line* says what went wrong; the *first line* says where: which object’s script and which line. Click **Edit Script** and the editor opens with that line marked. Click **OK** to dismiss the message and carry on.

The kinds of error you will meet most often:

| Message | Usually means |
|---|---|
| `There is nothing called “Totl”.` | A typing mistake in a name, or an object that is not on this card. Capitals count |
| `Field Quantity has no property “vallue”.` | A typing mistake in a property or method |
| `There is no card “Nowhere”.` | `go()` was given a name or number that doesn’t exist |
| `“Total” is an object: set one of its properties…` | You wrote `Total = 5` where you meant `Total.value = 5` |
| `TypeError: … is not a function` | Brackets after something that cannot be called, such as `Total.text()`, or a method that this kind of value does not have |
| `TypeError: Assignment to constant variable.` | You changed something made with `const`; make it with `let` |
| `Unexpected token` | The script is not valid JavaScript, often because a bracket is missing. The **Check** button finds these before you run |

The exact words of the `TypeError` messages depend on your browser.

Errors in a handler stop *that handler*, and the rest of the stack carries on. An error in a timer cancels the timer.

## The Quiet Ones

JavaScript is easy-going, and lets some mistakes through that other languages would stop at. These give no message at all, only a strange result:

| You see | Because |
|---|---|
| `205` instead of `25` | `+` *joins* when either side is text: `"20" + 5` is `"205"`. Do the sum first, in brackets or on a line of its own |
| `NaN` | A calculation with something that is not a number, such as a field with a word in it |
| `0` that should not be | An empty field counts as 0 when you multiply |
| `undefined` | A variable or a `g` value that nobody has set |
| An `if` that is always true | `=` where you meant `===` |

## Four Ways to Look

1. **Read the message.** Nine times out of ten the line it names has the typo.
2. **Press Check** in the script editor after every change. It catches mistakes in the shape of the program before you run anything.
3. **Print.** Add `print(price, toppings)` to see values. The output appears in the Message Box (**Cmd+M**). This is the oldest debugging tool there is, and it still works.
4. **Use the Message Box.** Type the offending expression and see what it gives: `Quantity.value`, `Price.text`.

## A Bug Hunt

Here is a script with three mistakes. It should multiply a price by a quantity and add 5 dollars for delivery. It belongs on a button in a stack with fields `Price` and `Quantity` (unlocked) and `Total` (locked):

```{.javascript #bug-hunt}
function mouseUp() {
  const cost = Price.value * Quantity.vallue
  Total.text = "Total: $" + cost + 5
}
```

Find them before you read on. (1) `vallue` is misspelt. This is the loud one: MagicDeck tells you. (2) `"Total: $" + cost + 5` works from left to right. It joins the cost to the text, and then joins the 5 to that, so 4 at 5 dollars each comes to `Total: $205`. (3) If a field is empty the total is 0, and if it holds a word the total is `NaN`. The last two are quiet: nothing stops, and the answer is wrong. A repaired script:

```{.javascript #bug-fixed}
function mouseUp() {
  const price = Price.value, quantity = Quantity.value
  if (typeof price !== "number" || typeof quantity !== "number") {
    answer("Please fill in both numbers.")
    return
  }
  const cost = price * quantity + 5
  Total.text = "Total: $" + cost.toFixed(2)
}
```

## Breakpoints

Sometimes nothing fails but the answer is wrong. You need to stop the script half way and *look*. That is what a **breakpoint** is: a line where the script halts.

Open the **Order** script from the pizza stack of Hour 7. Down the left side of the editor the lines are numbered. **Click the number of line 6**, the line that begins `price += 1.5`. The number turns red and so does the line. (You can also click in the line and press **F9**.) Press **Apply** to save.

Choose Browse, tick a topping, and click **Order**. The script runs up to line 6 and *stops*. A **Debugger** window appears:

* The status line says where you are: `Stopped: mouseUp in the script of button “Order”, line 6`.
* **Call stack** lists the function that is running (and, later, whoever called it).
* **Variables** shows what the script knows at this moment: under *In this function*, `price` is `10` (if **Medium** is chosen), and `toppings` is an array of the check boxes that are ticked. Line 6 itself has not run yet.
* The editor marks the stopped line in yellow.

Look at `price`. Is it what you expected? That is all a debugger is: a way to look at the facts mid-flight. Press **Continue** (**F5**) and the script carries on to the end. The total appears.

::: {.note}
**Note.** While a script is stopped the card ignores the mouse, so you cannot start a second script by accident. The menus, the script editor and the Debugger itself all work as usual.
:::

::: {.caution}
**Caution.** A breakpoint belongs to a *line number of the saved script*. If you add or remove lines above a breakpoint, check that it is still where you want it. To remove one, click its number again. **Debug > Clear All Breakpoints** removes every breakpoint in the stack.
:::

::: {.note}
**Note.** A function that you hand over by its name, as the stopwatch hands `tick` to `every`, runs without stopping: breakpoints inside it are passed by. So are those in the little unnamed functions you give to `filter` or `map`. To look inside such a function, `print` from it, or let it call another function and set the breakpoint there.
:::

## Summary

Read the last line of an error first, then the line it points at. Watch out for the quiet mistakes, `NaN` above all. When the code runs but gives the wrong answer, set a breakpoint, run, and look at the variables.

## Workshop

**Quiz**

1. Which line of an error message says what the problem is?
2. How do you set a breakpoint?
3. What does **Continue** do?

**Exercises**

1. Put a deliberate typo in a script, run it, and use **Edit Script** to jump straight to it.
2. Put a breakpoint on the first line inside the `mouseUp` of the **Stopwatch**’s button (Hour 17). Click the button twice, and see how `g.ticker` differs between the two stops. (Type `g.ticker` on the Immediate line at the bottom of the Debugger.)

# Hour 20: Stepping, the Immediate Line and Errors

::: {.objectives}
**In this hour you will learn:**

* How to run a script one line at a time
* How to try expressions in the stopped script
* How to stop at the next script that runs, and at the place where an error happens
:::

## Walking Through a Script

A stopped script can be sent forward in four ways:

| Button | Key | Does |
|---|---|---|
| **Continue** | F5 | Runs on until the next breakpoint, or the end |
| **Step Into** | F11 | Runs one line, going *into* any function it calls |
| **Step Over** | F10 | Runs one line, treating a function call as one step |
| **Step Out** | Shift+F11 | Runs until the current function returns |
| **Stop** | | Ends the script immediately |

(On some computers the F-keys do other things, such as showing the desktop. The buttons in the Debugger always work.)

Try it on the slider from Hour 16. Open the `Track` button’s script, which reads:

```{.javascript #slider-again}
function setLevel(x) {
  x = Math.max(me.left, Math.min(me.right, x))
  Knob.moveTo(x - Knob.width / 2, Knob.top)
  Level.value = Math.round((x - me.left) * 100 / me.width)
}

function mouseDown(x, y) {
  setLevel(x)
}

function mouseDrag(x, y) {
  setLevel(x)
}
```

Click the number beside the line `setLevel(x)` in `mouseDown` (line 8) to set a breakpoint, press **Apply**, Browse, and click on the bar.

1. The script stops on line 8. In **Variables**, `x` and `y` are the click position.
2. Press **Step Into**. You are now *inside* `setLevel`, on its first line. The **Call stack** shows `setLevel` above `mouseDown`.
3. Press **Step Over**. Line 2, the clamping line, runs and you stop on line 3. Look at `x` in **Variables**: it has been kept inside the bar. Press **Step Over** again: line 3 runs (the knob moves on the card) and you stop on line 4.
4. Press **Step Out**. The rest of `setLevel` runs and the function returns to `mouseDown`, which has nothing left to do, so the script ends.

Had you pressed **Step Over** on line 8 instead of **Step Into**, the whole of `setLevel` would have run as a single step.

Click any row in the **Call stack** to see the line that function has got to.

## The Immediate Line

At the bottom of the Debugger window is the **Immediate** line. Type any JavaScript and press Return: the answer (or an error) appears above it. It runs *in the function that is stopped*, so it sees the function’s variables, the objects on the card and every command:

```
x - me.left
Knob.left
Level.text
(x - me.left) * 100 / me.width
```

You can also run statements, such as `g.test = 1` or `x = 200`. They act on the real thing: change `x` here, and the script goes on with the `x` you gave it. That is a quick way to ask “would it work if this were right?” (Something made with `const` cannot be changed, here or anywhere else.)

## Pause at the Next Script

What if you do not know which script is responsible? Choose **Debug > Pause at Next Script**, and then click something. The first line of the next handler to run stops, wherever it is. Use **Step Into** to follow it. The setting works once and then switches itself off.

## Break on Errors

Choose **Debug > Break on Errors** (it has a tick when on). Now, when a script fails, instead of only showing the message, the debugger opens *at the line where it failed*, with all the variables as they were. The message begins `It went wrong:` and ends `The variables are as they were then.` The stepping buttons are greyed out, because the script cannot be resumed; **Close** finishes with it.

It is the most useful single setting for hunting bugs: you see what the variables were at the instant of the crash, not just what the error said.

::: {.tip}
**Tip.** If **Break on Errors** is on and you would rather see the normal error dialog, switch it off in the **Debug** menu. The error is still written in the Message Box either way.
:::

## Good Habits

::: {.dodont}
**DO** set a breakpoint on the *first* line you do not understand, not the line that fails.\
**DON’T** leave breakpoints in a stack you give to somebody else. Use **Debug > Clear All Breakpoints** before you save and share. (Breakpoints are not saved in the file, but it is a good habit.)
:::

A few facts worth knowing:

* Everything else waits while a script is stopped: timers, `idle`, and anything you choose from the **Go** menu. They have their turn when the script has finished.
* Closing the Debugger window while a script is stopped is the same as **Continue**.
* If you quit MagicDeck while a script is stopped, the script is ended first.
* **Debug > Stop Scripts** (**Cmd+.**) ends whatever is running, timers and all. It is the way out of a script that never finishes.

## Summary

Step Into, Step Over and Step Out walk through a script line by line; the Immediate line tries expressions in the stopped function; Pause at Next Script and Break on Errors find the code you cannot place.

## Workshop

**Quiz**

1. What is the difference between **Step Into** and **Step Over**?
2. Does changing a local variable in the Immediate line change the running script?
3. What does **Break on Errors** show you that the normal dialog does not?

**Exercises**

1. Use **Pause at Next Script** to follow what happens when you click a button in the Quiz of Hour 15, stepping into `nextCard()`’s consequence, the `openCard` handler.
2. Turn on **Break on Errors**, run the buggy script from Hour 19, and read the variables at the point of failure.

# Hour 21: Effects, Sounds and Layout

::: {.objectives}
**In this hour you will learn:**

* How to add visual effects when moving between cards
* How to keep sounds in a stack and play them
* How to line objects up exactly
:::

## Visual Effects

When you move from one card to another, you can have the old card wipe away, slide out, or shrink to reveal the new one.

| Effect | What happens |
|---|---|
| `wipe left`, `wipe right`, `wipe up`, `wipe down` | A straight edge sweeps across, uncovering the new card |
| `push left`, `push right`, `push up`, `push down` | The new card pushes the old one off the screen |
| `iris open` | The new card grows from the centre |
| `iris close` | The old card shrinks to the centre |

Each runs at a **speed**: `slow`, `normal` or `fast`. There are two ways to ask for one.

**From a script**, as part of `go`:

```javascript
go("Moon", {effect: "iris open"})
nextCard({effect: "push left", speed: "fast"})
back({effect: "push right"})
```

or in two steps, with `effect()` choosing the effect for the *next* change of card:

```javascript
effect("wipe down", "slow")
go("Result")
```

**From the card itself.** Choose **Objects > Card Info…** and set **Effect on arrival** and **Effect speed**. Whenever you arrive on that card, from anywhere, the effect plays. An effect named in a script takes priority over the card’s own, and `{effect: "none"}` switches it off for one move.

Effects only play when you are browsing. While one runs, clicks are ignored for a moment.

::: {.tip}
**Tip.** Use effects to say something. Pushing left means “next,” pushing right means “back”; an iris closing means “the end.” An effect on every move quickly becomes tiresome.
:::

## Sounds

A stack can carry its own sounds. Choose **File > Sounds…**:

| Button | Does |
|---|---|
| **Import…** | Choose a sound file, give it a name, and keep it in the stack |
| **Play** and **Stop** | Try it out (double-clicking a sound plays it) |
| **Rename…** | Change the sound’s name |
| **Delete** | Remove it |

The list shows each sound’s name, length and size. Sounds can be WAV, MP3, M4A, OGG, FLAC or AAC files on the desktop’s disk, so drag them there first. Because they are saved inside the `.deck` file, MagicDeck keeps them small: anything but a small WAV file is turned into a plain one, and there is a limit of about a minute for each.

In a script:

| Command | Does |
|---|---|
| `play("chime")` | Plays the sound called `chime` |
| `play("harpsichord", "c d e")` | Plays a tune (below) |
| `stopSound()` | Stops whatever is playing |
| `sounds()` | A list of the names of the stack’s sounds |

```javascript
function mouseUp() {
  play("click")
  Count.value += 1
}
```

If you ask for a sound that is not there, the error lists the ones that are. Only one of the stack’s sounds plays at a time; starting another ends the first.

### Tunes

Give `play` an instrument and some notes and it plays them. The instruments are `harpsichord`, `flute`, `bell`, `organ`, `boing` and `square`.

```javascript
play("flute", "c4q d e f g4h g")
```

Each note is a letter, then `#` or `b` for a sharp or a flat, then the octave (4 is the middle one), then the length: `w` whole, `h` half, `q` quarter, `e` eighth, `s` sixteenth. The octave and the length carry on to the next note until you change them. `r` is a rest.

::: {.note}
**Note.** The Welcome stack has two sounds, `click` and `chime`, made by MagicDeck itself. Look at the Counter and Moon scripts to see them used.
:::

## Layout

When several objects must line up, do not nudge them by eye. Select them (drag a box round them, or Shift-click) and use the **Layout** menu. **The last object you select is the reference** the others match, so Shift-click it last.

| Command | Effect |
|---|---|
| **Align Left**, **Right**, **Top**, **Bottom** | Move the others to share the reference’s edge |
| **Align Horizontal Centres**, **Vertical Centres** | Share its centre line |
| **Make Same Width**, **Same Height**, **Same Size** | Copy its size |
| **Centre Horizontally on Card**, **Vertically on Card** | Centre each object on the card |
| **Space Evenly Across**, **Down** | Keep the outermost two where they are and even out the gaps between all (three or more objects) |

Layout is one undo step.

## Project: A Tidy Control Strip

Make a stack `Controls` and drop five buttons of different sizes and positions. Select them all with the mouse, with the one you like best selected *last*. Choose **Make Same Size**, **Align Top**, then **Space Evenly Across**. In three commands a mess becomes a tidy strip.

Now use **Card Info…** to give the card an *iris open* arrival, put a `play("click")` in each button’s script after importing a short sound with that name, and compare the stack before and after.

## Summary

Effects dress a change of card, sounds are kept inside the stack and played by name, tunes need no sound at all, and the Layout menu lines up whatever you select, using the last-picked object as the guide.

## Workshop

**Quiz**

1. Which effect makes the *old* card shrink towards the middle?
2. Which note does `play("bell", "g5h")` play, and for how long?
3. Which object do the Layout commands use as the reference?

**Exercises**

1. Give each card of the Pages stack a different effect on arrival and watch for the ones that look best.
2. Import a sound file, and make a transparent button over a picture of a bell that plays it.

# Hour 22: Looking After a Big Stack

::: {.objectives}
**In this hour you will learn:**

* How to see, reorder and manage cards with the Card Sorter
* How to copy cards and backgrounds, within a stack and between stacks
* How to search every card and script, and replace text
:::

## The Card Sorter

Choose **View > Card Sorter** (**Cmd+K**). A window opens with a small picture of every card, in order, each with its number and name. The card you are on has a thick outline.

| To… | Do this |
|---|---|
| Go to a card | Click its picture |
| Go there and close the sorter | Double-click it |
| Reorder | Drag a picture to a new place. A bar shows where it will land |
| Pick several | Shift-click or Control-click the pictures; drag them together as a block |
| Delete | Press Delete, or use the right-click menu |
| More commands | Right-click: **Go to Card**, **Card Info…**, **Cut Card**, **Copy Card**, **Paste Card**, **Duplicate Card**, **Delete Card** |

You cannot delete every card, and **Edit > Undo** brings back a deleted or moved card.

## Copying Cards and Backgrounds

The **Edit** menu has **Cut Card**, **Copy Card** and **Paste Card**, and **Copy Background** and **Paste Background**. A pasted card appears *after the current card*, and you go to it.

**Within one stack,** a pasted card stays on its original background, so the new card matches its siblings.

**Between stacks,** copy the cards, open the other stack with **File > Open Stack…** (in the same window, or in a second MagicDeck: start the program again), and paste. The cards bring *copies of their backgrounds* with them, along with the paint, objects and scripts. All the MagicDecks on the desktop share the copied cards.

**Paste Background** makes a new background (with its objects and paint) and a new card on it, and takes you there. It is a quick way to reuse a design.

::: {.caution}
**Caution.** Sounds are *not* carried along with pasted cards. If a pasted script calls `play("chime")`, import the sound into the new stack too, or the script will report that the sound is missing. Cards pasted into a stack with different-sized cards keep their position; they may need re-arranging.
:::

## Find

Choose **Edit > Find…** (**Cmd+F**). The **Find** window searches the whole stack:

| Setting | Meaning |
|---|---|
| **Find** | What to look for |
| **Match capitals**, **Whole words**, **Regular expression** | The usual options. Without the last, your text is matched literally |
| **Look in: Text** | The words in fields, buttons and text objects. A field on a background is searched once for each card that shows it |
| **Look in: Scripts** | Every script in the stack, with line numbers |
| **Look in: Names** | Card names and object names |

Press **Find All**. The results list says, for each match, the card, what kind of thing it was found in, and the text of the line. **Double-click** a result to go there: for text the card appears and the object is ringed in red for a moment; for a script the script editor opens at the line. **Next** and **Previous** (and **Edit > Find Again**, **Cmd+Shift+G**) step through the results.

### Replace

Type something in **Replace with**. **Replace** changes the selected result; **Replace All** changes every one, after asking you to confirm how many. Replacing is one undo step. Some details:

* Styled text keeps its styling: the bold part of a field stays bold after the words change.
* In a regular expression, `$1` in the replacement stands for the first bracketed group of the match.
* **Names** are found but never replaced. To rename an object, use its Info dialog, then use Find in *Scripts* to fix the references to the old name.
* If a replacement leaves a script that can no longer be read, the status line tells you.

### Find in the Script Editor

The script editor has its own bar: click **Find…**, or press **Cmd+F** in the editor. It has **Find** and **Replace** boxes, **Next** (also **Cmd+G**), **Replace**, and **All**, which replaces every one.

## Project: Renaming

Open the Pizza stack. Choose the `Total` field’s Info and rename it `Price`. Run the order button: it fails with `There is nothing called “Total”.` Use **Find** with *Look in: Scripts* to find `Total`, then **Replace All** with `Price`. The order button works again.

## Summary

The Card Sorter shows every card and reorders them; cards and backgrounds copy within and between stacks; Find searches text, scripts and names, and replaces what it finds.

## Workshop

**Quiz**

1. How do you move several cards at once in the Card Sorter?
2. What comes along when you paste cards into a different stack?
3. Why does Find not replace names?

**Exercises**

1. Copy two cards from the Welcome stack into a new stack, and see what the Moon card’s script says when you click the moon. Why?
2. Find every script in the Welcome stack that uses `go(`.

# Hour 23: Under the Hood

::: {.objectives}
**In this hour you will learn:**

* What is inside a `.deck` file
* How MagicDeck runs scripts
* Where the safety checks are, and what the limits are
:::

## The `.deck` File

A `.deck` file is text in a format called JSON, so you can open it in any text editor. The desktop has one: start **Terminal**, under Making Programs, and type `edit` and the file’s name, such as `edit /Stacks/Hello.deck`. (**Control+H** shows its keys.) Here is the **Hello** stack of Hour 3, a little abbreviated:

```json
{
 "magicdeck": 2,
 "language": "javascript",
 "uid": "3f9c51e0…",
 "name": "Hello",
 "w": 640, "h": 400,
 "script": "",
 "store": {},
 "next_id": 5,
 "backgrounds": [
  {"id": 1, "name": "Background", "color": "#ffffff",
   "script": "", "parts": []}
 ],
 "cards": [
  {"id": 2, "name": "", "bg": 1, "script": "",
   "parts": [
    {"kind": "field", "id": 3, "name": "Greeting",
     "x": 40, "y": 120, "w": 300, "h": 40, "visible": true,
     "script": "",
     "p": {"text": "", "style": "rect", "locked": true, "size": 24, ...}},
    {"kind": "button", "id": 4, "name": "Hello", ...,
     "script": "function mouseUp() {\n  Greeting.text = \"Hello, world!\"\n}\n",
     "p": {"text": "Say hello", "style": "round", ...}}
   ],
   "data": {}}
 ]
}
```

What you can read in it:

* `"magicdeck": 2` and `"language"` say which kind of scripts the stack has. A stack from the Python MagicDeck has a 1 there.

* The **stack** has a name, a card size (`w`, `h`), a script, a `store`, and a `uid`, an identity that lets MagicDeck tell its own cards from another stack’s when pasting.
* **Backgrounds** and **cards** have ids, names, scripts and lists of `parts` (objects).
* Each **part** has a `kind` (`button`, `field`, `rect`, `oval`, `line`, `poly`, `pencil`, `text`, `image`), a position and size, and `p`, the properties belonging to its kind.
* A card’s `data` holds the text of fields *on its background* for that card (see Hour 10), keyed by the part’s id.
* Paint layers appear as `"paint"` entries containing a PNG picture encoded as text. Pictures, icons and sounds are also encoded as text inside the file (base64).

Order in the lists is order on the screen: the last part is in front.

::: {.caution}
**Caution.** You *can* edit a `.deck` by hand, and it is a fine way to make large changes, but keep a copy first. MagicDeck refuses a file that is not valid, and tells you roughly what is wrong. It will not run any script on opening unless you allow it.
:::

## How Scripts Run

Each owner of a script gets its *own world*, a set of names nobody else sees, made when the script is first needed. MagicDeck runs the script’s outside-the-handlers code in it once and notes which functions were defined: they are its handlers and its helpers.

When a script uses a name it has not made itself, MagicDeck looks it up *at that moment*, in this order:

* `me` and `target`, which say who is who;
* the commands (`go`, `answer`, …), `g` and `store`;
* helper functions from the scripts above it on the message path;
* the objects on the current card and its background.

Before a script runs, MagicDeck also rewrites a copy of it a little, putting in the waiting: that is why `ask()` can simply return an answer, although the person may take a minute to type it. You never see the copy.

That is why names are always up to date. It is also why two scripts do not share ordinary variables: each has its own world, and only `g`, `store` and the objects themselves are shared.

A message climbs from the object to the card, the background and the stack, stopping at the first script that has a handler for it, unless `passMessage()` is called. `idle` and the Message Box use the same machinery. Messages stand in a queue: a script finishes before the next one starts.

## The Stopped Script

The rewritten copy also has a small check before every statement: *is there a breakpoint here, or a step in progress, or has somebody pressed Stop Scripts?* That is all a debugger needs. A stopped script waits at its check, and the rest of the program stays responsive.

## Safety

* A stack with scripts you have not trusted opens only with your permission (Hour 5). MagicDeck remembers permission by a fingerprint of all the scripts, kept with the desktop’s settings, so *any* change to any script asks again.
* **View > Scripts Enabled** switches scripts off for the stack you have open.
* Your browser keeps every web page away from the files on your computer, and that goes for scripts too. But a script can reach everything on the RetroUI desktop’s disk, and the network, which is why the trust question matters.

## Limits Worth Knowing

* A window shows one stack at a time. Start a second MagicDeck to see two at once.
* **Undo** keeps forty steps, and restores the *whole* stack (including field text) as it was.
* Pictures are made no larger than the card, and a sound can be about a minute long, so that a stack stays a reasonable size.
* A timer’s function looks for its objects on the card that is showing, so cancel timers when you leave their card.
* Fonts are by name: a stack on another computer uses a substitute if the font is not installed there.

## Themes

The desktop’s theme decides how windows, menus and **system**-style buttons are drawn, in the style of classic computers. It does *not* change what your stack looks like inside the card, which uses the colours you chose. A stack made in one theme works in all of them.

## Where to Look Further

**View > MagicDeck Help** has every message, command and property on one page. And MagicDeck itself is written in JavaScript, in the files whose names begin with `deck-` in RetroUI’s source code. When you can read those, you can write your own.

## Summary

A stack is one JSON text file. Each script runs in its own world, names are looked up at the moment they are used, and MagicDeck asks before running scripts it has not seen.

## Workshop

**Quiz**

1. What format is a `.deck` file?
2. Why do two scripts not share an ordinary variable?
3. What does MagicDeck remember when you click **Run Scripts**?

**Exercises**

1. Duplicate a stack in **Files**, open the copy in a text editor, change a button’s title in the JSON, and open the stack.
2. Look at a stack with a painted card: find its `"paint"` entry and notice how large it is.

# Hour 24: The Capstone: Haunted House

::: {.objectives}
**In this hour you will:**

* Combine backgrounds, hotspots, scripts, shared helpers, `g` and `store`
* Build a complete little adventure game
:::

## The Game

**Haunted House.** You are in the Hall. The front door is locked. Somewhere in the house is a key. Explore four rooms, pick up the lamp and the key, and escape in as few moves as you can. The best score is remembered in the stack.

The map:

```
          Library ── Cellar
             │
 Garden ──── Hall ──── (front door)
```

* The **Hall** has doors to the **Library** and the **Garden**, and the **front door**, which needs the **Key**.
* The **Library** has a door back to the Hall, a **trapdoor** to the **Cellar** (too dark to enter without the **Lamp**) and a **book** that gives a hint.
* The **Garden** has a door back to the Hall, and the **Lamp**.
* The **Cellar** has stairs up to the Library, and the **Key**.
* Leaving by the front door takes you to a final card, **Free**.

## Step 1: The Stack and Its Background

Make a new stack named `Haunted House`. Choose **Objects > Background Info…** and give the background the name `Rooms` and the colour `#2a2438`. Press **Cmd+B** to edit the background and make three locked fields, style **transparent**, text colour `#ffffff`:

| Name | Position | Text |
|---|---|---|
| `Moves` | Top left | `Moves: 0` |
| `Inventory` | Top right | `You carry: nothing` |
| `Msg` | Along the bottom, wide | (empty), Text size `16` |

Press **Cmd+B** again to leave the background.

## Step 2: Make the Cards

On the first card choose **Card Info…** and name it `Hall`. Make three more cards with **Edit > New Card**, naming them `Library`, `Garden` and `Cellar`. (They share the `Rooms` background and so have the status fields.) Make a fifth card, `Free`, the same way.

## Step 3: Furnish a Room

On the **Hall** card put:

* A **Text** object, size `32`, white: `The Hall`.
* A locked transparent **Field** `Description` in white with a sentence or two. (This is just decoration; you can type it in the Info dialog.)
* Three doors, each a **Rounded Rectangle** filled `#7a4a21`, about 90 × 130 pixels, with a **Text** label under each: `Library`, `Garden` and `Front door`.
* Over each door, a **Button** of style **transparent**, no title: name them `ToLibrary`, `ToGarden` and `FrontDoor`. Make sure each is in front of its door.

On each of the other rooms make the same kind of title, description, and the doors and objects in this table. Duplicating the Hall (**Edit > Duplicate Card**) and then changing the names and labels is quicker than starting from scratch.

| Room | Transparent hotspots over doors | Other objects |
|---|---|---|
| **Library** | `ToHall`, `Trapdoor` | A button `Book`, style **round**, Title `Read the book` |
| **Garden** | `ToHall` | A button `Lamp`, style **round**, Title `Take the lamp` |
| **Cellar** | `ToLibrary` | A button `Key`, style **round**, Title `Take the key` |
| **Free** | (none) | A locked field `Result`, size `20`, centred; a button `Again`, Title `Play again` |

## Step 4: The Scripts

Now the interesting part. Let each room’s objects be *very* short, and put the logic in the shared scripts.

The **stack’s script** sets up and resets the game. `openStack` runs once when the stack opens:

```{.javascript #house-stack}
function resetGame() {
  g.items = []
  g.moves = 0
  cards["Garden"].Lamp.show()
  cards["Cellar"].Key.show()
}

function openStack() {
  resetGame()
}
```

The **background’s script** holds the helpers every room uses, and runs `openCard` when you arrive anywhere:

```{.javascript #house-bg}
function say(text) {
  Msg.text = text
}

function status() {
  Inventory.text = "You carry: " + (g.items.join(", ") || "nothing")
  Moves.text = "Moves: " + g.moves
}

function have(item) {
  return g.items.includes(item)
}

function take(item, thing) {
  g.items.push(item)
  thing.hide()
  status()
  say(`You take the ${item.toLowerCase()}.`)
}

function walk(room, needs, why) {
  if (needs && !have(needs)) {
    say(why)
    return
  }
  g.moves += 1
  go(room, {effect: "push left"})
}

function openCard() {
  status()
  say("")
}
```

Every door hotspot then needs only one line.

On the **Hall**:

```{.javascript #house-hall-library}
function mouseUp() {
  walk("Library")
}
```

(`ToGarden` is the same with `"Garden"`.) The front door needs the key:

```{.javascript #house-frontdoor}
function mouseUp() {
  walk("Free", "Key", "The front door is locked.")
}
```

On the **Library**, `ToHall` uses `walk("Hall")` and the trapdoor needs the lamp:

```{.javascript #house-trapdoor}
function mouseUp() {
  walk("Cellar", "Lamp", "It is pitch dark down there. You need a light.")
}
```

The book gives a hint:

```{.javascript #house-book}
function mouseUp() {
  say("The book says: the key is somewhere dark and damp.")
}
```

In the **Garden** the lamp button takes itself:

```{.javascript #house-lamp}
function mouseUp() {
  take("Lamp", me)
}
```

and the **Cellar**’s key button is the same with `take("Key", me)`. `ToHall` in the Garden is `walk("Hall")` and `ToLibrary` in the Cellar is `walk("Library")`.

Finally, the **Free** card’s script celebrates and records the best score, and its **Again** button starts over:

```{.javascript #house-free}
function openCard() {
  if (store.best === undefined || g.moves < store.best) store.best = g.moves
  Result.text = `You escaped in ${g.moves} moves.  Best ever: ${store.best}.`
  status()
  say("Free at last!")
}
```

```{.javascript #house-again}
function mouseUp() {
  resetGame()
  go("Hall", {effect: "iris open"})
}
```

## Step 5: Play It

Choose **Browse**. Click the door to the Garden, take the lamp, go back to the Hall, then the Library, then the trapdoor. Take the key. Climb back up, return to the Hall and open the front door. The game counts seven moves. Try to go down the trapdoor *without* the lamp, and the front door without the key: each says why not. Close and reopen the stack: the best score is still there, because it was kept in `store`.

## How It Works

* **Hotspots over pictures.** Every door is a graphic with a transparent button over it. The scripts do the work; the pictures are just what you see.
* **Shared helpers.** `walk`, `take`, `say` and `status` live in the background’s script, so every card’s buttons can call them. They find `Msg`, `Inventory` and `Moves` on whichever card is showing.
* **`g`.** The inventory and the move count are in `g`, which every script sees. The stack’s `openStack` handler sets them up, and **Play again** resets them.
* **Values for helpers.** `walk` can be given one, two or three values. `walk("Library")` leaves out `needs` and `why`, which are then `undefined`, and `undefined` counts as false.
* **`store`.** The best score is kept in the file.
* **A subtle point.** The Free card handles `openCard` itself, so the background’s `openCard` does not run there. That is why `status()` is called by hand. (Adding `passMessage()` would also work.)

## Going Further

* Add sounds (Hour 21): `play("chime")` when you pick something up, and a fanfare on the Free card.
* Add a **Cat** in the Garden that gives you the key if you have the lamp.
* Paint the rooms (Hour 11) behind the doors with the paint tools instead of rectangles.
* Add a timer: you must escape in two minutes (Hour 17).
* Share it: **File > Download a Copy**, and send the file (Hour 5).

## Summary

A complete game in five cards, a background and three short scripts. You used hotspots, shared helpers, shared state, saved state, effects and the message path. That is the whole of MagicDeck.

## Workshop

**Quiz**

1. Where do the helpers `walk()` and `say()` live, and why?
2. How does the game remember the best score?
3. Why does the Free card call `status()`?

**Exercises**

1. Add a fifth room, the **Attic**, reached from the Library, containing a second item.
2. Make the Hall’s front door say how many moves you have taken when you fail to open it.

# Appendix A: Answers to the Quizzes {.unnumbered}

**Hour 1.** (1) A stack. (2) With **Go > Go to Card…** and the name, or the Home buttons. (3) Returns you to the card you were on before.

**Hour 2.** (1) The **Browse** tool. (2) Runs JavaScript as though from the card’s script. (3) In the lower half of the Tools palette.

**Hour 3.** (1) `mouseUp`. (2) So that people can’t type over what the script puts there. (3) `null`.

**Hour 4.** (1) 1. (2) `go("next")` always means the following card; `go(2)` is always card number 2. (3) It wraps round to the first.

**Hour 5.** (1) The stack has unsaved changes. (2) The stack opens with scripts switched off. (3) 160 × 120.

**Hour 6.** (1) Shift-click each, or drag a box around them. (2) So that it sits behind the other objects, as a picture does behind the hotspots laid over it. (3) Shows transparent buttons (and hidden objects) as dashed outlines while browsing.

**Hour 7.** (1) **transparent**. (2) Give them all the same **Radio group**. (3) `Name.checked`.

**Hour 8.** (1) `text` is always a string; `value` is a number when the text looks like one. (2) The key is thrown away. (3) **scroll**.

**Hour 9.** (1) Graphics have no scripts and are not clickable; a transparent button over them is. (2) A blue dashed outline, with any tool except Browse or with **Show Buttons** on. (3) Double-click the last corner, press Return, or click near the first corner.

**Hour 10.** (1) **Objects > Edit Background** (Cmd+B). (2) Its own text: empty, or the field’s default text. (3) **Card Info…**, then the **Background** menu.

**Hour 11.** (1) Paint is just pixels, not an object, so nothing in it can receive a click. (2) Makes the Rectangle and Oval tools fill their shapes. (3) Turn on **Edit Background** first.

**Hour 12.** (1) Edit the field, select the words with the mouse, and use the **Text** menu. (2) Left, above and only. (3) Takes the styling off all the field’s text.

**Hour 13.** (1) The name of the message. (2) Button, card, background, stack. (3) Lets the message carry on to the next script on the path after this handler has run.

**Hour 14.** (1) `right` is `left + width`, the edge on the right-hand side. (2) `cards["Home"].Title`. (3) A string.

**Hour 15.** (1) Goes to the first card. (2) `openCard`. (3) Because a card script’s own `openCard` handled the message first, and did not pass it on.

**Hour 16.** (1) `mouseDrag`. (2) To the card, because pictures cannot be clicked. (3) Return `false` from its `keyDown` handler when the key is `x`.

**Hour 17.** (1) `every(1, function)`. (2) The handler ends after each click, so a local variable would be gone. (3) `g` lasts while the stack is open; `store` is saved in the file.

**Hour 18.** (1) `"Yes"`, the rightmost button. (2) `null`. (3) An empty field gives one empty line, which would otherwise be counted as an item.

**Hour 19.** (1) The last line. (2) Click a line number, or press F9. (3) Runs the script on to the next breakpoint or its end.

**Hour 20.** (1) Step Into goes into functions that the line calls; Step Over runs them as one step. (2) Yes: the script goes on with the new value. (3) The variables as they were when the error happened.

**Hour 21.** (1) `iris close`. (2) The G above the middle octave, for a half note. (3) The last one selected.

**Hour 22.** (1) Shift- or Control-click them, then drag. (2) The cards’ objects, paint and scripts, and copies of their backgrounds, but not sounds. (3) Because renaming an object has to be done in its Info dialog; Find can then repair the scripts.

**Hour 23.** (1) JSON text. (2) Each script has its own world; only `g`, `store` and the objects are shared. (3) A fingerprint of all the stack’s scripts, so it will not ask again unless one changes.

**Hour 24.** (1) In the background’s script, so that every card’s buttons can call them. (2) It keeps it in `store`, which is saved in the stack. (3) Because the card’s `openCard` handled the message, so the background’s did not run.

# Appendix B: Objects at a Glance {.unnumbered}

| Kind | What it is | Made with | Can have a script |
|---|---|---|---|
| **button** | Something to click; nine styles | Button tool | Yes |
| **field** | Text, locked or editable; four styles | Field tool | Yes |
| **rect**, **round**, **oval** | Filled or outlined shapes | Rectangle, Rounded Rectangle, Oval tools | No |
| **line** | A line, with optional arrow heads | Line tool | No |
| **poly** | A many-sided shape | Polygon tool | No |
| **text** | Words on the card | Text tool | No |
| **image** | A picture from a file | Picture tool | No |
| Card, background, stack | The containers | New Card, New Background, New Stack | Yes |

**Button styles:** transparent, opaque, rectangle, round, shadow, oval, system, checkbox, radio.

**Field styles:** rect, scroll, transparent, shadow.

**Paint tools:** Pencil, Brush, Eraser, Spray Can, Fill, Line, Rectangle, Oval, Select Pixels.

**Effects:** none, wipe left/right/up/down, push left/right/up/down, iris open, iris close. **Speeds:** slow, normal, fast.

# Appendix C: Commands and Messages {.unnumbered}

## Commands

| Command | Meaning |
|---|---|
| `go(where, {effect, speed})` | Go to a card by number, name, `"next"`, `"prev"`, `"first"`, `"last"` or card value |
| `nextCard()`, `prevCard()`, `firstCard()`, `lastCard()` | Same, with the usual `effect` and `speed` options |
| `back({effect, speed})` | Return to the previous card |
| `effect(name, speed)` | Choose the effect for the next move |
| `newCard(name)` | Make a card after this one; returns it |
| `deleteCard(card)` | Remove a card (default: this one) |
| `addButton({name, left, top, width, height, text, style, script})` | Make a button; returns it |
| `addField({name, left, top, width, height, text, style})` | Make a field; returns it |
| `answer(message, button1, button2, …)` | Ask with buttons; returns the one pressed |
| `ask(prompt, first)` | Ask for text; returns it, or `null`. `first` is there to begin with |
| `print(…)` | Write to the Message Box |
| `random(6)`, `random(1, 10)` | A whole number from 1 to 6, or from 1 to 10. `random()` is a fraction from 0 to 1 |
| `wait(seconds)` | Wait before going on with the next line |
| `beep()` | A beep |
| `play(name)`, `stopSound()`, `sounds()` | Stack sounds |
| `play(instrument, notes)` | A tune |
| `after(seconds, fn)`, `every(seconds, fn)`, `cancel(timer)` | Timers |
| `passMessage()` | Let the message go on to the next level |
| `send(message, object, …)` | Send a message to an object (default: this card), with any extra values |

## Names Always Available

| Name | Meaning |
|---|---|
| `me`, `target` | This script’s owner; where the message was first sent |
| `card`, `bg`, `stack`, `cards` | Where you are, and all the cards |
| `g` | A shared notice-board for this session |
| `store` | Values saved in the stack |
| `Math`, `Date`, `JSON` … | JavaScript’s own tools |

## Object Properties

`name`, `kind`, `visible`, `left`, `top`, `width`, `height`, `right`, `bottom`, `script`; `text`, `value`, `lines`, `font`, `size`, `bold`, `italic`, `underline`, `fore`, `align`; `enabled`, `hilite`/`checked`, `style`, `showName`, `group`, `icon`, `iconPos`, `locked`, `back`, `fill`, `outline`, `lineWidth`, `arrow`, `closed`, `stretch`, `runs`.

## Object Methods

`show()`, `hide()`, `click()`, `move(dx, dy)`, `moveTo(x, y)`, `append(text)`, `clear()`, `focus()`, `styleRange(start, end, {…})`, `plain()`, `toFront()`, `toBack()`, `delete()`.

## Messages

`mouseDown`, `mouseUp`, `mouseDoubleClick`, `mouseEnter`, `mouseLeave`, `mouseWithin`, `mouseMove`, `mouseDrag`, `keyDown`, `openField`, `closeField`, `textChange`, `openCard`, `closeCard`, `openBackground`, `closeBackground`, `onNewCard`, `onDeleteCard`, `idle`, `openStack`, `closeStack`. See Hour 13 for who receives what.

## From Python to JavaScript

If you know the Python MagicDeck, this is what changes in a script. (MagicDeck does most of it for you when you open an old stack.)

| In Python | In JavaScript |
|---|---|
| `def mouse_up():` | `function mouseUp() { … }` |
| `open_card`, `key_down`, `move_to` | `openCard`, `keyDown`, `moveTo` |
| `def new_card():` (the message) | `function onNewCard() { … }` |
| `"Hello, %s!" % name` | `` `Hello, ${name}!` `` |
| `"%.2f" % price` | `price.toFixed(2)` |
| `True`, `False`, `None` | `true`, `false`, `null` |
| `and`, `or`, `not` | `&&`, `||`, `!` |
| `==` | `===` |
| `go("Moon", effect="iris open")` | `go("Moon", {effect: "iris open"})` |
| `getattr(g, "n", 0)` | `g.n || 0` |
| `store.get("best", 0)` | `store.best || 0` |
| `random.randint(1, 6)` | `random(1, 6)` |
| `len(cards)`, `for c in cards:` | `cards.length`, `for (const c of cards)` |
| `"Return"`, `"Left"` | `"Enter"`, `"ArrowLeft"` |

# Appendix D: Keyboard Shortcuts {.unnumbered}

On non-Mac systems read **Cmd** as **Ctrl**.

| Command | Keys |
|---|---|
| New Stack / Open / Save / Save As | Cmd+Shift+N / Cmd+O / Cmd+S / Cmd+Shift+S |
| Quit | Cmd+Q |
| Undo / Redo | Cmd+Z / Cmd+Shift+Z |
| Cut / Copy / Paste | Cmd+X / Cmd+C / Cmd+V |
| Duplicate / Select All | Cmd+D / Cmd+A |
| New Card | Cmd+N |
| Find / Find Again | Cmd+F / Cmd+Shift+G |
| Back / First / Previous / Next / Last | Cmd+Left / Cmd+1 / Cmd+2 / Cmd+3 / Cmd+4 |
| Go to Card | Cmd+G |
| Object Info / Edit Script | Cmd+I / Cmd+E |
| Edit Background | Cmd+B |
| Card Sorter / Message Box | Cmd+K / Cmd+M |
| Bold / Italic / Underline | Cmd+Shift+B / Cmd+Shift+I / Cmd+Shift+U |
| Toggle Breakpoint | F9 |
| Continue / Step Into / Step Over / Step Out | F5 / F11 / F10 / Shift+F11 |
| Stop Scripts | Cmd+. |
| In the script editor: Apply / Find / Next | Cmd+Return / Cmd+F / Cmd+G |
| Nudge selected object (1 pixel / 8 pixels) | Arrow keys / Shift+arrow keys |
| Delete selected object | Delete or Backspace |
| Finish a polygon / cancel it | Return / Escape |

# Appendix E: Glossary {.unnumbered}

**Array.** A list of values, numbered from 0. JavaScript writes one in square brackets.

**Background.** A layer of objects and paint shared by many cards.

**Browse.** To use a stack as its author intended, with the Browse tool.

**Button.** An object you click. It has a style: transparent, opaque, rectangle, round, shadow, oval, system, checkbox or radio.

**Card.** One screenful of a stack, with objects, paint and a script.

**Disk.** The desktop’s own store of files, kept by the browser.

**Field.** An object holding text, locked or editable.

**Graphic.** A shape, line, polygon, text or picture drawn as an object.

**Handler.** A function in a script named for the message it handles.

**Hotspot.** A transparent button laid over a picture.

**`g`.** The shared notice-board of values that lasts while the stack is open.

**Message.** A named event sent to an object, such as `mouseUp` or `openCard`.

**Message path.** The route a message takes: object, card, background, stack.

**Name.** The word scripts use for an object; a valid JavaScript name.

**`NaN`.** “Not a number”: what arithmetic gives when it makes no sense.

**Object.** A button, field or graphic on a card or background.

**Paint layer.** The bitmap under the objects of a card or background.

**Property.** A named fact about an object that scripts can read and often set.

**Script.** The handlers belonging to an object, card, background or stack.

**Stack.** A file of cards: a `.deck`.

**`store`.** Values saved inside the stack.

**Tool.** What the mouse does on the card: browse, select, make an object, or paint.
