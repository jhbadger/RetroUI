# PART II: The Controls {.part}

Six hours, fourteen tools. By the end of Part II you will have used every control in the Toolbox, and built a tip calculator, a quiz, a stopwatch and a drawing pad.

# Hour 7: Labels and Buttons

::: objectives
**In this hour you will learn:**

- What Labels are for, and how to change them from code
- How Buttons, default buttons and the `click` event work
- How to build a tip calculator, and how to protect it from nonsense
:::

## Labels

A **Label** shows text the user can’t edit. Use it for captions, results and messages. In Properties you can set its **Text**, its **Font** (one of `ui`, `title`, `small` or `text`), its **Alignment** (`w`, `center` or `e`, for west, centre and east: left, centred and right), its colours, **Bold**, **Italic** and **Font Size**. From code you can change all of these but the font and the alignment.

Labels have a `click` event too. That makes a label a handy cheap link:

```{.javascript #label-click}
function Label5_click() {
  Label5.fore = "purple"
  msgbox("You clicked the label.")
}
```

## Buttons

A **Button** does one thing: it fires `click`. Properties include `text`, `enabled`, `visible` and `tip`. If you tick **Default**, the button is drawn as the default button, the one the Return key presses.

## Project: Tip Calculator

Make a new project called `Tips` and draw:

| Control | Name    | Text          | Notes                   |
|---------|---------|---------------|-------------------------|
| Label   | Label1  | `Bill:`       |                         |
| TextBox | Bill    |               |                         |
| Label   | Label2  | `Tip %:`      |                         |
| TextBox | Percent | `15`          |                         |
| Button  | Calc    | `Work It Out` | Default                 |
| Label   | Result  |               | Alignment `center`, Bold |

Now the code. Double-click **Calc**:

```{.javascript #tips-first}
function Calc_click() {
  const bill = Bill.value
  const tip = bill * Percent.value / 100
  const total = bill + tip
  Result.text = `Tip: ${tip.toFixed(2)}   Total: ${total.toFixed(2)}`
}
```

`toFixed(2)` turns a number into a string with two decimal places. Run it. Type 40 and press the button. You see `Tip: 6.00   Total: 46.00`.

Now type `forty` and press the button. Nothing seems to happen, but the Output window shows:

    Form, line 5: TypeError: total.toFixed is not a function

That is a strange complaint for such a simple mistake, and it is worth seeing where it comes from. `Bill.value` is the string `"forty"`, because it doesn’t look like a number. JavaScript can’t multiply a string like that, but instead of stopping it gives a special value, `NaN`, “not a number.” Then `bill + tip` *joins* the two into the string `"fortyNaN"`. And only on line 5 does something finally give up, because strings have no `toFixed`.

::: term
**New Term.** **`NaN`** is what JavaScript gives when arithmetic makes no sense. It is catching: anything worked out from `NaN` is `NaN` too. It isn’t equal to anything, not even to itself, so test for it with `Number.isNaN(x)`.
:::

Real programs need to expect mistakes, and it is best to catch them at the door.

## Guarding Against Bad Input

`Number(…)` turns a string into a number, or into `NaN` if it can’t. An `if` does the rest:

```{.javascript #tips-guarded}
function Calc_click() {
  const bill = Number(Bill.text)
  const percent = Number(Percent.text)
  if (Number.isNaN(bill) || Number.isNaN(percent)) {
    msgbox("Please type numbers only.", {icon: "warning"})
    Bill.focus()
    return
  }
  const tip = bill * percent / 100
  Result.text = `Tip: ${tip.toFixed(2)}   Total: ${(bill + tip).toFixed(2)}`
}
```

`||` means *or*. `return` leaves the procedure at once, so the lines after it are not reached when something is wrong.

::: term
**New Term.** `msgbox(message, {…})` is Builder’s message box. It waits for the user to press a button and returns the label of the button pressed. The extra settings go in curly brackets, each with its name: `{icon: "warning"}`. You will use it constantly (more in Hour 17).
:::

::: dodont
**DO** assume users will type nonsense.\
**DON’T** forget the blank box: `Number("")` is 0, just as `.value` is, so an empty bill is a bill of nothing. If that isn’t what you want, test for `Bill.text.trim() === ""` as well.
:::

::: note
**Note.** JavaScript compares with three equals signs, `===`, and *not equal* is `!==`. A single `=` puts a value into something. Writing `if (x = 5)` by accident changes `x` instead of asking about it.
:::

## Summary

Labels show, buttons do. A small calculator needed one procedure and one `if`.

## Workshop

**Quiz**

1.  Which property of a button makes Return press it?
2.  What does setting a label’s **Alignment** to `e` do?
3.  What does `msgbox` return?

**Exercises**

1.  Add a second button, **Clear**, that blanks the Bill box and the result and puts the cursor in the bill box.
2.  Add a **Split** text box (“People:”) and show the share per person. What should happen if somebody types 0?

# Hour 8: Text Boxes and Text Areas

::: objectives
**In this hour you will learn:**

- Single-line text boxes and multi-line text areas
- The `change` and `enter` events
- Password, locked and length-limited boxes
:::

## TextBox

A **TextBox** holds one line. Beyond `text`, `value` and `focus()`, it has:

| Property    | Effect                                        |
|-------------|-----------------------------------------------|
| `password`  | Show dots instead of the characters           |
| `maxlength` | Limit the number of characters (0 = no limit) |
| `locked`    | The user can read and select but not type     |

Its events are `change` (any edit) and `enter` (Return pressed). In code, `Text1_change()` and `Text1_enter()`.

## TextArea

A **TextArea** (its names start with `Memo`) holds many lines, with scroll bars and optional word wrap. It has `text` and `value`, and one main event, `change`. To append a line:

```{.javascript #memo-append}
Memo1.text += "another line\n"
```

`\n` inside a string stands for “start a new line.”

## Project: Live Counter

Draw a TextArea `Memo1` and a Label `Count`. Then:

```{.javascript #counter}
function Memo1_change() {
  const text = Memo1.text
  const words = text.split(/\s+/).filter(Boolean).length
  Count.text = `${text.length} characters, ${words} words`
}
```

Every keystroke runs `Memo1_change`, so the label is always right.

The middle line is a little machine worth having. `split(/\s+/)` cuts the text wherever there is a stretch of blank space (that is what the pattern between the slashes says) and gives a list of the pieces. `filter(Boolean)` throws away the empty pieces. `length` counts what is left.

## Project: Login Box

Two text boxes, `User` and `Pass`, a button `Login`. Set **Password** on `Pass`:

```{.javascript #login}
function Login_click() {
  if (User.text === "guest" && Pass.text === "secret") {
    msgbox("Welcome, guest!")
  } else {
    msgbox("Wrong name or password.", {icon: "error"})
    Pass.text = ""
    Pass.focus()
  }
}
```

`&&` means *and*: both sides must be true.

::: caution
**Caution.** This is a toy. Never put real passwords in program code, where anybody can read them in the saved file.
:::

## Summary

Text boxes are the main way to get data in. Use `change` to react as users type and `enter` for “done.”

## Workshop

**Quiz**

1.  What does a **Max Length** of 0 mean?
2.  Which event fires on every keystroke?
3.  What is the difference between a TextBox and a TextArea?

**Exercises**

1.  Make the login box lock out after three wrong guesses by disabling the button. (You will need a variable that remembers the count. Hint: see the stopwatch in Hour 11.)
2.  Make a TextBox that shows how many characters are left of a 20-character limit.

# Hour 9: Check Boxes and Option Buttons

::: objectives
**In this hour you will learn:**

- How `CheckBox` and `RadioButton` differ
- How radio button groups work
- How to build a short quiz
:::

## CheckBox

A **CheckBox** is an on/off switch. Its `checked` property is `true` or `false`. Its event is `click`. `value` is the same as `checked`.

```{.javascript #check-lock}
function Check1_click() {
  Text1.locked = Check1.checked
}
```

## RadioButton (Option Buttons)

**Option buttons** come in sets, of which only one can be on. Builder calls the control a **RadioButton** and names the first `Option1`. The set is decided by the **Group** property: radio buttons with the same group name belong together. The default is `group1`.

To make two independent sets, give the second set a different group name, such as `size`. Drawing the sets inside separate Group Boxes (Hour 12) also keeps the look tidy, but it is the **Group** property that does the work.

```{.javascript #option-click}
function Option1_click() {
  Label1.text = "Small"
}
```

## Project: Pizza Order

Draw a Group Box captioned *Size* containing three option buttons `Small`, `Medium` and `Large` (names `OptSmall`, `OptMedium`, `OptLarge`) and a check box each for toppings `Cheese` and `Olives`. Add a button `Order` and a label `Summary`.

```{.javascript #pizza}
function Order_click() {
  let size = "large"
  if (OptSmall.checked) size = "small"
  else if (OptMedium.checked) size = "medium"
  const toppings = []
  if (Cheese.checked) toppings.push("cheese")
  if (Olives.checked) toppings.push("olives")
  Summary.text = `One ${size} pizza with ${toppings.join(", ") || "nothing extra"}`
}
```

`[]` is an empty list, which JavaScript calls an *array*. `push` adds something to its end, and `join(", ")` makes one string of it, with a comma and a space between the items. An empty list makes an empty string, and `|| "nothing extra"` steps in when what comes before it is empty.

Notice that the size starts out *large* and is changed if another option is on. It is safer to make sure that a choice always exists. Builder ticks the first option button you draw on a form for you; for any further set, tick one option’s **Checked** property yourself.

## Project: A Three-Question Quiz

Put each question in its own Group Box, with three option buttons that share a group name of their own, and add a **Score** button. Count the right answers:

```{.javascript #quiz-score}
function Score_click() {
  let right = 0
  if (OptParis.checked) right += 1
  if (OptFour.checked) right += 1
  if (OptBlue.checked) right += 1
  msgbox(`You got ${right} out of 3.`)
}
```

## Summary

Check boxes are independent; option buttons in the same group are mutually exclusive.

## Workshop

**Quiz**

1.  Which property puts option buttons in the same set?
2.  What is the event for both controls?
3.  What does `Check1.value` return?

**Exercises**

1.  Add a second set of option buttons for crust (thin/thick) to the pizza.
2.  Make the quiz disable the **Score** button after it has been pressed once.

# Hour 10: List Boxes and Combo Boxes

::: objectives
**In this hour you will learn:**

- List boxes and combo boxes, and how they differ
- The `items` property, which is a JavaScript array
- Selecting, adding and removing items
:::

## ListBox and ComboBox

A **ListBox** shows several items at once and lets you pick one. A **ComboBox** shows one at a time and drops a list down when clicked. In code they are almost the same.

At design time, the **Items** property is a comma-separated string: `Red, Green, Blue`. At run time it is an array, and any change you make to it shows at once:

| Expression                      | Meaning                                 |
|---------------------------------|-----------------------------------------|
| `List1.items`                   | The items                               |
| `List1.items[0]`                | The first one (counting starts at 0)    |
| `List1.items.push("x")`         | Add one at the end                      |
| `List1.items.unshift("x")`      | Insert at the top                       |
| `List1.items.splice(2, 1)`      | Starting at position 2, remove 1        |
| `List1.items.length`            | How many                                |
| `List1.items.includes("x")`     | Is it there?                            |
| `List1.items.indexOf("x")`      | Where is it? (-1 = it isn’t)            |
| `List1.items = ["a", "b"]`      | Replace all                             |
| `List1.items = []`              | Empty the list                          |
| `List1.index`                   | Position of the chosen item (-1 = none) |
| `List1.text`                    | The chosen item, or `""`                |

Events: `select` for both, and `doubleClick` for list boxes.

## Project: To-Do List

Draw `Todo` (ListBox, with **Items** emptied), `NewItem` (TextBox), `Add` and `Done` (Buttons).

```{.javascript #todo}
function Add_click() {
  const chore = NewItem.text.trim()
  if (chore) {
    Todo.items.push(chore)
    NewItem.text = ""
  }
  NewItem.focus()
}

function NewItem_enter() {
  Add_click()
}

function Done_click() {
  if (Todo.index >= 0) Todo.items.splice(Todo.index, 1)
}

function Todo_doubleClick() {
  Done_click()
}
```

`if (chore)` is true for any string but an empty one. Run it. Add three chores. Double-click one to cross it off.

::: caution
**Caution.** When nothing is selected, `Todo.index` is `-1`. And `splice(-1, 1)` counts from the end: it removes the *last* item, which is rarely what you want. Always check `index >= 0`.
:::

## Combo Boxes for Short Choices

A combo box is a compact way of offering a few choices. The Tour used one for pen colours:

```{.javascript #combo-colour}
const colour = Combo1.text.toLowerCase()
```

The **Selected** property sets which item starts selected (0 is the first).

## Summary

Lists and combos hold `items`, an ordinary array, and report their choice by `index` and `text`.

## Workshop

**Quiz**

1.  What does `Todo.index` equal when nothing is selected?
2.  Which event is available on list boxes but not combo boxes?
3.  How do you empty a list?

**Exercises**

1.  Add a **Clear All** button, asking first with `msgbox("Clear everything?", {buttons: "yesno"})`.
2.  Add a label that always shows how many items remain. (Update it whenever the list changes.)

# Hour 11: Sliders, Progress Bars and Timers

::: objectives
**In this hour you will learn:**

- Sliders and progress bars, and their `value`, `minimum` and `maximum`
- The invisible Timer control
- How to keep a value from one event to the next
- How to build a stopwatch and a countdown
:::

## Slider

A **Slider** picks a number in a range. Properties: `value`, `minimum`, `maximum`, and **Vertical** at design time. Its event is `change`.

```{.javascript #slider}
function Slider1_change() {
  Label1.text = `Volume: ${Slider1.value}`
}
```

## ProgressBar

A **ProgressBar** shows how far along something is. Its properties are `value` and `maximum`; a `value` out of range is brought back to the nearest legal one. It has no main event.

```{.javascript #progress}
Progress1.maximum = 200
Progress1.value = 50
```

## Timer

A **Timer** is invisible when the program runs. On the form it is a small icon you can place anywhere (it takes no room in the finished program). It has:

- `interval`: milliseconds between ticks (1000 = one second)
- `enabled`: whether it is ticking
- one event: `timer`, as in `Timer1_timer()`

::: note
**Note.** Set **Enabled** to off at design time if the timer should wait to be started.
:::

## Project: Stopwatch

Draw:

- a big Label `Display` (text `0.0`, font size 32 if you like),
- Buttons `StartStop` (text `Start`) and `Reset`,
- a Timer `Tick`, interval `100`, **Enabled** off.

The program needs somewhere to remember the elapsed time between events. A variable made inside a procedure vanishes when the procedure ends. A variable made with `let` *outside* all procedures lasts as long as the program, and every procedure can read it and change it. Put these at the top of the Code window:

```{.javascript #stopwatch}
let started = 0       // when the current run began
let elapsed = 0       // time banked from earlier runs, in milliseconds

function StartStop_click() {
  if (Tick.enabled) {                 // running: stop
    elapsed += Date.now() - started
    Tick.enabled = false
    StartStop.text = "Start"
  } else {                            // stopped: go
    started = Date.now()
    Tick.enabled = true
    StartStop.text = "Stop"
  }
}

function Tick_timer() {
  const time = elapsed + Date.now() - started
  Display.text = (time / 1000).toFixed(1)
}

function Reset_click() {
  elapsed = 0
  Tick.enabled = false
  StartStop.text = "Start"
  Display.text = "0.0"
}
```

`Date.now()` is the time in milliseconds. (Milliseconds since when? Since the start of 1970, but it doesn’t matter: only the difference between two of them does.) The stopwatch reads the clock rather than counting ticks, because a tick may come a little late when the computer is busy.

::: caution
**Caution.** Write `let` *once*, where the variable is made. If you write `let elapsed = 0` again inside `Reset_click`, that makes a *new* variable with the same name, which belongs to that procedure alone and vanishes when it ends. The outer one is untouched, the watch doesn’t reset, and no error is reported. This is the most common mistake in all of Part III.
:::

## Project: Countdown

Make a `Progress1` bar with **Maximum** and **Value** 10, a Label `Label1`, a Timer with interval 1000, and this code:

```{.javascript #countdown}
let left = 10

function Timer1_timer() {
  left -= 1
  Progress1.value = left
  Label1.text = `${left} seconds left`
  if (left === 0) {
    Timer1.enabled = false
    msgbox("Time's up!")
  }
}
```

## Waiting Without a Timer

For a short show, there is a simpler way. `wait(seconds)` pauses the procedure it is in, while the rest of the program, and the desktop, go on:

```{.javascript #launch}
function Launch_click() {
  Launch.enabled = false
  for (let n = 3; n > 0; n--) {
    Label1.text = String(n)
    wait(1)
  }
  Label1.text = "Lift off!"
  Launch.enabled = true
}
```

The `for` line reads: start with `n` at 3; keep going while `n` is more than 0; take 1 off after each round. The button is disabled meanwhile, because the user could otherwise press it again and set a second countdown going beside the first.

## Summary

Sliders pick numbers, progress bars show them, and timers make time pass. Variables made outside every procedure carry values between events.

## Workshop

**Quiz**

1.  How long is an `interval` of 250?
2.  Why does the stopwatch make `started` and `elapsed` outside the procedures?
3.  Does a Timer appear in the running program?

**Exercises**

1.  Make the slider control the timer’s speed (`Timer1.interval = Slider1.value`). Set the slider’s **Minimum** to something sensible first.
2.  Turn the countdown into a “boil an egg” timer with a set of option buttons for 3, 5 and 7 minutes.

# Hour 12: Pictures, Canvases and Group Boxes

::: objectives
**In this hour you will learn:**

- How to show a picture with an Image control
- How to draw with a Canvas
- How Group Boxes contain other controls, and how tab order works
:::

## Image

The **Image** control shows a picture. In Properties, find **Picture**, click **Choose…** and pick a PNG, JPEG, GIF, WebP, BMP or SVG file. (To use one from your computer, drop it on the desktop first, or press **From This Device…** in the Open window.) The picture is stored *inside* your program, so the program stays a single file. One that is more than 900 pixels wide or high is scaled down to that. **Stretch** fits the picture to the control; **Back Color** fills the space around it.

## Canvas

A **Canvas** is a blank sheet you draw on from code, with these methods:

| Call | Draws |
|------------------------------------|------------------------------------|
| `Canvas1.line(x1, y1, x2, y2, color, width)` | a line |
| `Canvas1.rect(x1, y1, x2, y2, color, fill, width)` | a rectangle |
| `Canvas1.oval(x1, y1, x2, y2, color, fill, width)` | an ellipse in the box |
| `Canvas1.circle(x, y, r, color, fill, width)` | a circle around a centre |
| `Canvas1.polygon([x1, y1, x2, y2, …], color, fill, width)` | a polygon |
| `Canvas1.write(x, y, text, color, size, bold, anchor)` | text |
| `Canvas1.pset(x, y, color)` | one pixel |
| `Canvas1.clear()` | erase everything |

Colours are names (`"red"`, `"gray"`) or hex (`"#ff8800"`). Only the first few arguments are required; the rest have defaults. Coordinates are in pixels, `0, 0` is the top-left corner, and y grows downward. Note the square brackets round the points of a polygon: they are one list.

```{.javascript #canvas-load}
function Form_load() {
  Canvas1.rect(10, 10, 110, 60, "black", "yellow")
  Canvas1.circle(60, 35, 15, "red", "red")
  Canvas1.polygon([130, 60, 150, 10, 170, 60], "black", "lightblue")
  Canvas1.write(10, 70, "A canvas!", "blue", 14, true)
  Canvas1.line(0, 100, 150, 100, "gray", 2)
}
```

The Canvas’s events: `click` plus the mouse events you meet in Hour 14.

## Project: Sketch Pad

A Canvas called `Pad`, a combo `Ink` with the items `black, red, green, blue`, and a button `Clear`.

```{.javascript #sketch}
let down = false
let lastX = 0
let lastY = 0

function Pad_mouseDown(button, x, y) {
  down = true
  lastX = x
  lastY = y
}

function Pad_mouseMove(x, y) {
  if (!down) return
  Pad.line(lastX, lastY, x, y, Ink.text, 2)
  lastX = x
  lastY = y
}

function Pad_mouseUp(button, x, y) {
  down = false
}

function Clear_click() {
  Pad.clear()
}
```

Run it and scribble.

## GroupBox

A **GroupBox** is a labelled frame. It is also a *container*: draw a control *inside* it (or drag one in) and it becomes part of the group. Move the group box and everything in it moves; delete it and everything goes. Option buttons in a group box look organised, and `Group1.visible = false` hides them all at once.

::: note
**Note.** A GroupBox can hold any control but a Timer, and that includes another GroupBox. A position inside a group box is counted from the inside of the box, not from the form.
:::

## Tab Order

When a user presses **Tab** the focus hops from control to control. Text boxes, text areas and list boxes have a **Tab Index** property; the lowest goes first. Number them in the order a person would fill in the form. (In a text area Tab types a tab, so there the hopping ends.)

## Summary

Images show pictures, canvases draw under your control, group boxes organise, and tab order makes forms pleasant to use from the keyboard.

## Workshop

**Quiz**

1.  Where is the point `0, 0` on a canvas?
2.  What happens to controls in a group box when you move the group box?
3.  What happens to a picture that is larger than 900 pixels?

**Exercises**

1.  Draw a house with `rect`, `polygon` and `circle` in `Form_load`.
2.  Give Sketch Pad a Slider that sets the line width.
