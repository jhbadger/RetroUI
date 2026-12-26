# PART III: Making It Respond {.part}

You know the controls. Now you will learn to write the code behind them properly: events in depth, keys and the mouse, control arrays, menus, other windows, and files.

# Hour 13: Event Procedures in Depth

::: objectives
**In this hour you will learn:**

- How Builder matches procedures to events
- The Object and Event menus of the Code window
- How the form’s own events work
- Sharing data between procedures
:::

## The Naming Rule

Builder finds your event procedures by **name**: `ControlName_event`. If a function with that name exists in your code, it is connected; if not, nothing happens. There is no other wiring. This works with any ordinary JavaScript function, which means you can write your own helpers beside them:

```{.javascript #show-total}
function showTotal() {
  Total.text = (Price.value * Qty.value).toFixed(2)
}

function Price_change() {
  showTotal()
}

function Qty_change() {
  showTotal()
}
```

`showTotal` has no control name and no event in its name, so it is just a function. Anything the events share belongs in a helper like this.

## The Code Window’s Menus

Along the top of the Code window you will find two menus: **Object** and **Event**. Pick `Button1` and `click`, and Builder jumps to `Button1_click`, writing an empty one if it does not exist yet. Events that already have a procedure are marked with a dot in the list. Double-clicking a control on the form does the same for its *main* event.

| Control | Main event | Other events |
|----|----|----|
| Label, Image, Canvas, Button, CheckBox, RadioButton | `click` |  |
| TextBox | `change` | `enter` |
| TextArea | `change` |  |
| ListBox | `select` | `doubleClick` |
| ComboBox | `select` |  |
| Slider | `change` |  |
| Timer | `timer` |  |

Every control but the Timer also has mouse events (`mouseDown`, `mouseMove`, `mouseUp`), and text boxes, text areas and list boxes have key and focus events (`keyPress`, `keyDown`, `keyUp`, `gotFocus`, `lostFocus`). The next hour covers these.

::: caution
**Caution.** Capitals count. `Todo_doubleclick` is not `Todo_doubleClick`, and a procedure whose name isn’t quite right is simply never called. If an event seems dead, let the Event menu write the name for you.
:::

## Events with Arguments

Most procedures take no arguments. A few do:

```{.javascript #event-args}
function Text1_keyPress(key) { }             // which key
function Canvas1_mouseDown(button, x, y) { } // which button, and where
function Canvas1_mouseMove(x, y) { }
function Size_click(index) { }               // control arrays (Hour 15)
```

The arguments come in exactly that order, with any names you like.

## The Form’s Events

The form has its own:

| Event | When |
|------------------------------------|------------------------------------|
| `Form_load` | The form first appears. Set things up here. |
| `Form_unload` | The user closes it. Return `false` to refuse. |
| `Form_resize` | The window changed size. |
| `Form_keyPress(key)`, `Form_keyDown(key)`, `Form_keyUp(key)` | A key was pressed anywhere in the window |
| `Form_mouseDown(button, x, y)` etc. | The mouse anywhere in the window |

Asking “Are you sure?” on the way out:

```{.javascript #unload}
function Form_unload() {
  const answer = msgbox("Quit without saving?", {buttons: "yesno", icon: "question"})
  if (answer !== "Yes") return false
}
```

::: tip
**Tip.** `msgbox` with `buttons: "yesno"` returns the *label* of the button, a string, so compare with `"Yes"`.
:::

::: note
**Note.** **Run \> End** stops a program at once, without asking `Form_unload`. Close the window itself when you want to try that procedure.
:::

## Sharing Data Between Procedures

Anything you make *inside* a procedure is thrown away when it ends. To keep a value, make it with `let` at the top level of the Code window (outside any procedure). Every procedure can then use it:

```{.javascript #score}
let score = 0

function Hit_click() {
  score += 1
  Label1.text = `Score: ${score}`
}
```

Use `const` for something every procedure needs but none changes, such as `const LIVES = 3`.

::: note
**Note.** The code of all your forms runs as one program. A function or a variable made in one form’s code can be used in another’s, so don’t make two with the same name.
:::

::: tip
**Tip.** Lines at the top level run once, as the program starts, just before `Form_load`. Keep them for making variables, and do the setting up in `Form_load`, where people will look for it.
:::

## Summary

Event procedures are matched by name. Helpers are ordinary functions. Values that must last live in variables outside the procedures.

## Workshop

**Quiz**

1.  What would you name the procedure for double-clicking a list box called `Names`?
2.  How does a `Form_unload` stop a form closing?
3.  Where do you put a `let` so that its value lasts from one event to the next?

**Exercises**

1.  Write a price/quantity/total program using the `showTotal` pattern. What happens if either box is blank? What if one holds a word?
2.  Add an “Are you sure?” to a program of your own.

# Hour 14: The Keyboard and the Mouse

::: objectives
**In this hour you will learn:**

- Key events and how to cancel a key
- Mouse events and coordinates
- The pointer property
- Focus events
:::

## Key Events

Text boxes, text areas and list boxes, and the form itself, have `keyPress`, `keyDown` and `keyUp`. There are two flavours. `keyPress` is for *typing*: the procedure receives the character typed, such as `"a"` or `"7"`, and nothing happens for keys that produce no character (arrows, function keys). `keyDown` and `keyUp` receive the key’s *name*, such as `"Enter"`, `"Escape"`, `"Backspace"`, `"ArrowUp"`, `"F1"` or `"a"`.

The Tour refuses digits:

```{.javascript #no-digits}
function Text1_keyPress(key) {
  if (key >= "0" && key <= "9") return false
}
```

**Returning `false` cancels the key**: it never reaches the box. Any other return leaves it alone.

An upper-case-only box:

```{.javascript #upper-only}
function Code_keyPress(key) {
  if (key !== key.toUpperCase()) {
    Code.text += key.toUpperCase()
    return false
  }
}
```

::: note
**Note.** `keyDown` and `keyUp` fire for every press and release, including keys that type nothing. For games and shortcuts use them; use `keyPress` when you care about the character typed. To see what a key is called, put `print(key)` in a `keyDown` and press it.
:::

## Form-Level Keys

A `Form_keyDown` sees keys no matter which control has focus. Use it for shortcuts:

```{.javascript #escape-closes}
function Form_keyDown(key) {
  if (key === "Escape") Form.close()
}
```

## Mouse Events

Every control you can see, and the form, offers `mouseDown(button, x, y)`, `mouseMove(x, y)` and `mouseUp(button, x, y)`. The coordinates are in pixels *inside that control*, with 0, 0 at its top-left corner. The `button` is a number: 1 for the left button, 2 for the middle and 3 for the right.

```{.javascript #dots}
function Canvas1_mouseDown(button, x, y) {
  if (button === 1) Canvas1.circle(x, y, 5, "blue", "blue")
  else Canvas1.clear()
}
```

If the button is held down while the mouse moves, the control where it went down keeps getting the moves, and the `mouseUp`, even outside its edges. That is why Sketch Pad never loses track.

## Project: Whack-a-Square

(We’ll finish this in Hour 24.) For now, draw a Canvas `Field` and show the mouse position on a label `Where`:

```{.javascript #where}
function Field_mouseMove(x, y) {
  Where.text = `x=${x}  y=${y}`
}
```

## The Pointer

Set a control’s **Pointer** property to `hand`, `cross`, `text`, `wait` or `help`. Do it at design time, or in code, to show busy states:

```{.javascript #pointer}
Field.pointer = "cross"      // a crosshair over the canvas
Go.pointer = "hand"          // a pointing hand over a button
```

## Focus Events

`gotFocus` and `lostFocus` fire as a control gains or loses the keyboard. A classic use: check a field the moment the user leaves it.

```{.javascript #age}
function Age_lostFocus() {
  if (/^\d+$/.test(Age.text)) Age.back = ""
  else Age.back = "#ffcccc"
}
```

The pattern between the slashes means “from beginning (`^`) to end (`$`), one or more digits (`\d+`).” `test` says whether the text fits it. Setting `back` to `""` restores the theme’s colour.

## Summary

Keys come as strings; returning `false` from a key procedure cancels the key. Mouse positions are relative to the control.

## Workshop

**Quiz**

1.  How do you stop a key being typed?
2.  Where is `0, 0` in a mouse event?
3.  Which event fires when a user leaves a text box?

**Exercises**

1.  Make a text box that accepts only digits.
2.  Use `Form_keyDown` so that the arrow keys (`"ArrowLeft"`, `"ArrowRight"`, `"ArrowUp"`, `"ArrowDown"`) move a small label around the form.

# Hour 15: Control Arrays

::: objectives
**In this hour you will learn:**

- What a control array is, and why you want one
- How to create one
- Index arguments and looping over an array
:::

## Twenty Buttons, One Procedure

A calculator needs ten digit buttons. You could write `Button1_click` through `Button10_click`, each nearly the same. A **control array** says: these ten buttons are *one* thing, with one name and one procedure, and each knows its number.

## Making an Array

1.  Draw a button. Name it `Digit`.
2.  With it selected, choose **Edit \> Add to Control Array**. A twin appears with the same name.
3.  Repeat the command for each further member you want. (Ordinary copy and paste makes independent controls, not array members.)

The members are `Digit[0]`, `Digit[1]`, and so on. Set each one’s **Text** in Properties; the **Array Index** property shows its number.

Now write *one* procedure, which gets an extra first argument, `index`:

```{.javascript #digits}
function Digit_click(index) {
  Display.text += index
}
```

If the buttons were created in order and captioned `0` to `9`, `Digit[3]` shows “3”, and the procedure uses the index to put the matching number in the display. (`Display.text` is a string, so here `+=` joins, which for once is exactly what we want.)

::: note
**Note.** Group boxes and timers can’t join arrays.
:::

## Using Arrays in Code

A control array is an ordinary JavaScript array:

| Expression               | Meaning                      |
|--------------------------|------------------------------|
| `Digit[3]`               | Member 3                     |
| `Digit.length`           | How many members             |
| `for (const b of Digit)` | Every member, in index order |

```{.javascript #digit-loop}
function Form_load() {
  for (const b of Digit) b.tip = "Digit " + b.text
}

function Clear_click() {
  Display.text = ""
  for (const b of Digit) b.enabled = true
}
```

## Example from the Tour

The Tour has an array `Size` with three buttons: *Small*, *Medium*, *Large*:

```{.javascript #tour-size}
function Size_click(index) {
  Slider1.value = [3, 8, 15][index]
}
```

One procedure, three buttons, and the index picks the number out of a list.

## Project: Tic-Tac-Toe Board

Build a grid of nine buttons, an array called `Cell`, with their **Text** emptied, and a label `Turn`. Keep an array of nine strings in a variable outside the procedures, and another saying whose turn it is.

```{.javascript #tictactoe}
const board = ["", "", "", "", "", "", "", "", ""]
let turn = "X"

function Cell_click(index) {
  if (board[index]) return            // already taken
  board[index] = turn
  Cell[index].text = turn
  turn = turn === "X" ? "O" : "X"
  Turn.text = `${turn} to play`
}
```

The line with the question mark is a small *if* that gives a value: if `turn` is `"X"`, then `"O"`, otherwise `"X"`. And yes, `board` may be a `const` although its contents change: `const` says that the name `board` will always mean this same list.

Checking for a winner is left as an exercise.

## Summary

A control array shares one name and one procedure; the extra `index` argument tells you which member fired.

## Workshop

**Quiz**

1.  How do you make a control array?
2.  What is the first argument of an array’s event procedures?
3.  Which controls can’t be in an array?

**Exercises**

1.  Build a digit pad: ten buttons, a display, a Clear key.
2.  Finish tic-tac-toe: after each move check the eight winning lines and announce a winner with `msgbox`.

# Hour 16: Menus

::: objectives
**In this hour you will learn:**

- How to use the Menu Editor
- Captions, shortcuts, separators and sub-menus
- Menu events, and `caption`, `enabled` and `checked` from code
:::

## Why a Menu Bar?

Buttons are for the things users do most. Menus are for everything else, and for the things users expect to find under *File*, *Edit* and *Help*.

## The Menu Editor

Choose **Project \> Menu Editor…** (**Cmd+Shift+M**). The editor lists your menu items in order. Press **Next** to add one after the item you are on, or **Insert** to put one before it. For each you set:

- a **Caption**, what the user sees: `Open…`,
- a **Name**, which is how code refers to it. Builder makes one from the caption, such as `mnuOpen`, and you can change it,
- a **Shortcut**, if you want one: `Cmd+O`,
- its **level**: the **→** button indents an item, to put it inside the one above, and **←** brings it back out. The **↑** and **↓** buttons move it,
- whether it is **Enabled**, whether it is **Checkable** (it has a tick that goes on and off), and whether it starts out **Checked**.

A caption of `-` makes a separator line. Items with further items inside them become sub-menus.

::: tip
**Tip.** Write shortcuts with **Cmd**. On other systems, it automatically means **Ctrl**.
:::

::: caution
**Caution.** Stay away from `Cmd+Q`, `Cmd+W`, `Cmd+N`, `Cmd+T` and `Cmd+R`. In a browser tab they belong to the browser, which may close, open or reload something before your program hears of it. The function keys are a good second choice: `F2` is a perfectly good shortcut.
:::

## Menu Events

Each menu item has one event, `click`. The procedure is `name_click`. Clicking an item in the Form window’s own menu bar takes you to it.

```{.javascript #menu-clear}
function mnuClear_click() {
  Canvas1.clear()
}

function mnuQuit_click() {
  Form.close()
}
```

## Menu Items in Code

Menu items are objects in code, like controls, with three properties:

```{.javascript #menu-props}
mnuSave.enabled = false         // grey out
mnuBig.checked = true           // tick mark
mnuView.caption = "View (3)"    // change the text
```

Only an item that is **Checkable** can be ticked. Choosing such an item turns its tick on or off *before* your procedure runs, so all the procedure has to do is look. A “Big Text” item for a text area:

```{.javascript #menu-big}
function mnuBig_click() {
  Memo1.fontsize = mnuBig.checked ? 20 : 0
}
```

(A font size of 0 means the theme’s own.)

## The Menu Bar and Window Height

Builder adds the menu bar’s height to the form’s, so the *client area* you design is exactly what you see.

## Project: Text Pad Menu

Build a form with one big TextArea `Pad`. In the Menu Editor make:

    File
        New
        Open…        Cmd+O
        Save…        Cmd+S
        -
        Quit
    Edit
        Clear
    Help
        About…

Builder names them `mnuFile`, `mnuNew`, `mnuOpen`, `mnuSave`, `mnuItem` (the line), `mnuQuit`, `mnuEdit`, `mnuClear`, `mnuHelp` and `mnuAbout`. Then:

```{.javascript #textpad-menu}
function mnuNew_click() {
  Pad.text = ""
}

function mnuClear_click() {
  Pad.text = ""
}

function mnuQuit_click() {
  Form.close()
}

function mnuAbout_click() {
  msgbox("Text Pad 1.0\nMade with Builder.", {title: "About"})
}
```

Open and Save come in Hour 18.

## Summary

The Menu Editor makes captions, shortcuts and sub-menus; each item has a `click` event and three properties.

## Workshop

**Quiz**

1.  How do you make a separator?
2.  What is the procedure for a menu item named `mnuPrint`?
3.  Which three properties do menu items have?

**Exercises**

1.  Add an **Edit \> Upper Case** command that capitalises the text.
2.  Add a **View \> Bold** item with a tick mark that turns `Pad.bold` on and off.

# Hour 17: More Than One Form

::: objectives
**In this hour you will learn:**

- How to add forms with **Project \> Add Form**
- How to show, hide and close them
- Modal dialogs, `msgbox` and `inputbox`
:::

## Adding a Form

Choose **Project \> Add Form**. A fresh form appears, named `Form2` or the next free name like it. The Project menu lists all of your forms with a tick by the one you are designing; click one to switch. Each form has its own controls and its own page of code.

The first form is the **startup form**: the one the program opens with. In code it is `Form`. The others are called by their names, such as `Form2`. **Set as Startup Form** swaps a form into first place. (The two exchange names in your code.)

::: caution
**Caution.** Names are shared by the whole program. If your first form has a `Text1`, `Form2` can’t have one. Builder numbers new controls to avoid clashes, and refuses a name that is taken.
:::

## Showing and Hiding

```{.javascript #form-show}
Form2.show()               // open it; the program carries on
Form2.hide()               // put it away
Form2.show({modal: true})  // open it and wait until it is closed
Form2.close()              // close it (its unload procedure may refuse)
```

The first time a form is shown, its `Form2_load` runs.

A **modal** form blocks the others until the user closes it. That is the dialog: *“tell me this before we go on.”*

The program ends when no form is left on the screen.

## Project: A Settings Dialog

The first form has a label `Greeting` and a button `Options`. The second, which you rename `Prefs`, has a TextBox `NewText` and buttons `OkBtn` and `CancelBtn`.

On the first form:

```{.javascript #prefs-main}
function Options_click() {
  NewText.text = Greeting.text
  Prefs.show({modal: true})
}
```

On `Prefs`:

```{.javascript #prefs-dialog}
function OkBtn_click() {
  Greeting.text = NewText.text
  Prefs.hide()
}

function CancelBtn_click() {
  Prefs.hide()
}
```

Controls on other forms are reachable by name from anywhere, since names are shared, and you can fill them in before their form has ever been shown.

::: tip
**Tip.** Set **Default** on `OkBtn` so that Return accepts the dialog.
:::

## Forms Have Properties Too

```{.javascript #form-props}
Prefs.title = "Preferences"
Prefs.width = 300
Prefs.left = 100
Prefs.top = 100
```

`Prefs.center()` puts a form that is showing in the middle of the desktop; tick **Centered** in Properties if it should open there. You can even attach your own values: `Form.score = 0`.

## msgbox and inputbox

```{.javascript #boxes}
msgbox("Saved.")
const answer = msgbox("Delete it?", {buttons: "yesno", icon: "warning"})
const choice = msgbox("Save changes?", {buttons: ["Cancel", "Discard", "Save"]})
const name = inputbox("What is your name?", {default: "Anonymous"})
```

`msgbox(message, {title, buttons, icon, default})` takes `buttons` of `"ok"`, `"okcancel"`, `"yesno"`, `"yesnocancel"`, `"retrycancel"`, or an array of your own labels; `icon` of `"info"`, `"question"`, `"warning"`, `"error"` or `""` for none. The rightmost button is the one Return presses, unless `default` names another. It returns the label of the button pressed.

`inputbox(prompt, {title, default})` returns the text, or `null` if the user cancelled.

```{.javascript #rename}
function Rename_click() {
  const text = inputbox("New name:", {default: Label1.text})
  if (text !== null) Label1.text = text
}
```

::: note
**Note.** If you know JavaScript, you may be looking for `await`. You don’t need it here. Builder sees which calls have to wait for an answer (`msgbox`, `inputbox`, `wait`, a modal `show`, the file commands of Hour 18) and arranges the waiting itself. Hour 22 explains how.
:::

## Summary

More forms mean more windows; `show({modal: true})` makes a dialog; `msgbox` and `inputbox` handle the simple questions.

## Workshop

**Quiz**

1.  What does `Form2.show({modal: true})` do that `Form2.show()` doesn’t?
2.  What does `inputbox` return if the user cancels?
3.  When does the program end?

**Exercises**

1.  Add an About dialog form to a program, opened from the Help menu.
2.  Use `msgbox` with custom buttons to ask a three-way question.

# Hour 18: Saving Data

::: objectives
**In this hour you will learn:**

- Using the standard Open and Save windows
- Reading and writing text files
- What to do when something goes wrong with a file
- Remembering settings between runs
:::

## The Desktop’s Disk

Your programs read and write files on the desktop’s own disk, the one you see in Files. A file’s full name, its *path*, starts with a slash and names the folders on the way: `/Documents/letter.txt`. Programs can’t reach the files of your computer, but *you* can carry them across: drop a file on the desktop to bring it in, and use **Save a Copy to This Device** in Files to take one out.

Four commands do the work:

| Command | Does |
|------------------------------------|------------------------------------|
| `chooseFile([".txt"])` | Shows the Open window, with only files of these kinds, and returns the path chosen |
| `chooseSaveFile("Untitled.txt")` | Shows the Save window with this name filled in, and returns the path chosen |
| `readFile(path)` | Returns what is in a file, as a string |
| `writeFile(path, text)` | Writes a string to a file, replacing what was there |

The first two return `null` if the user cancelled.

## Finishing Text Pad

Back in the Hour 16 project, add:

```{.javascript #textpad-files}
let current = null            // the file we are editing

function mnuOpen_click() {
  const path = chooseFile([".txt"])
  if (!path) return
  Pad.text = readFile(path)
  current = path
  Form.title = path
}

function mnuSave_click() {
  const path = current || chooseSaveFile("Untitled.txt")
  if (!path) return
  writeFile(path, Pad.text)
  current = path
  Form.title = path
}
```

`!path` is true for `null`, so both procedures stop if the user cancels. And **New** should now forget the old file, or the next Save would write over it:

```{.javascript #textpad-new}
function mnuNew_click() {
  Pad.text = ""
  current = null
  Form.title = "Text Pad"
}
```

Run it, type something, and choose **File \> Save…**. Close and re-run, and choose **Open…**. You have written a text editor.

## When Things Go Wrong

Files can fail: one may have been deleted since you last looked, or the disk may be full. A failing command *throws an error*, which ends the procedure and puts a message in Output. The users of your finished program see a message too, but one you might have worded more kindly. To deal with an error yourself, put the risky part inside `try` and the remedy inside `catch`:

```{.javascript #try-catch}
function OpenNotes_click() {
  try {
    Pad.text = readFile("/Documents/notes.txt")
  } catch (error) {
    msgbox("The notes could not be opened.\n\n" + error.message, {icon: "error"})
  }
}
```

If nothing goes wrong, the `catch` part is skipped. If something does, the rest of the `try` part is skipped, and `error.message` says what happened: `There is no file called “notes.txt”.`

## Remembering Settings

A program that remembers what you typed last time needs somewhere to put it. A small file will do. `JSON.stringify` turns a list or a set of named values into a string, and `JSON.parse` turns it back:

```{.javascript #settings}
const SETTINGS = "/Documents/greeter.json"

function Form_load() {
  let saved = {name: ""}
  try {
    saved = JSON.parse(readFile(SETTINGS))
  } catch (error) {
    // the first run: there is nothing saved yet
  }
  Text1.text = saved.name
}

function Form_unload() {
  writeFile(SETTINGS, JSON.stringify({name: Text1.text}))
}
```

`{name: ""}` is an **object**: a set of values, each with a name, which you reach with a dot. The first run finds no file, and that is not a mistake, so the `catch` part has nothing to do.

::: tip
**Tip.** Files doesn’t list a file whose name starts with a dot. Call yours `/Documents/.greeter.json` and it stays out of the user’s way.
:::

## Summary

Use `chooseFile` and `chooseSaveFile` to ask, `readFile` and `writeFile` for the files themselves, `JSON` for anything that isn’t plain text, and `try`/`catch` for what may go wrong.

## Workshop

**Quiz**

1.  What does `chooseFile` return on Cancel?
2.  What does `readFile` do if the file isn’t there?
3.  Why does the settings example use `JSON.stringify`?

**Exercises**

1.  Make the to-do list from Hour 10 save its items to a JSON file on exit and reload them on start. (Hint: `JSON.stringify(Todo.items)`.)
2.  Make Text Pad ask “Save changes?” in `Form_unload` if the text has changed.
