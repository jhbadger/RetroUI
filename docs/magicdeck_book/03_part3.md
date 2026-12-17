
# PART III: Making It Respond {.part}

Six hours about scripts. You have written a few lines already; now you will learn the rules properly: how messages find a script, how scripts talk to objects, how to move between cards, how to respond to the mouse and the keyboard, how to use time, and how to keep information.

# Hour 13: Scripts and Messages

::: {.objectives}
**In this hour you will learn:**

* Where scripts live, and how to open and edit them
* What a handler is and how messages find it
* How a message travels from an object to the card, background and stack
* How to share code between scripts
:::

## Where Scripts Live

Five kinds of thing can have a script:

| Owner | How to open its script |
|---|---|
| A **button** or **field** | Select it, press **Cmd+E**; or **Script…** in its Info dialog; or right-click it and choose **Script…** |
| A **card** | **Cmd+E** with nothing selected; or **Card Info… > Script…**; or right-click an empty part of the card |
| A **background** | **Objects > Background Info… > Script…** |
| The **stack** | **File > Stack Info… > Script…** |

(Graphics have no scripts. Lay a transparent button over one, as in Hour 9.)

The script editor is a small text editor with colours for Python keywords, line numbers down the left, and these controls:

| Control | What it does |
|---|---|
| **Add handler** | A menu of the messages this kind of object can handle. Choosing one adds an empty handler (or jumps to it if it is already there) |
| **Check** | Looks for mistakes in the structure of the program (not in the names) |
| **Find…** | A search-and-replace bar (Hour 22) |
| **Apply** (**Cmd+S**) | Checks and saves the script, and keeps the window open |
| **OK** | Applies and closes |
| **Cancel** | Closes, asking first if you have unsaved changes |

The **Tab** key inserts four spaces. **Return** keeps the indentation of the line above, and indents one more level after a line that ends in a colon.

::: {.caution}
**Caution.** Python cares about indentation. All the lines inside a handler must be indented by the same amount, and four spaces is the convention. If **Check** reports “unexpected indent” or “expected an indented block,” look at the line it names.
:::

## Handlers and Messages

A script is made of functions called **handlers**. A handler’s *name* says which **message** it is for:

```python
def mouse_up():
    print("clicked")
```

When something happens, MagicDeck sends a message. A click on a button sends `mouse_down` when the mouse button goes down and `mouse_up` when it is let go over the button. Arriving on a card sends `open_card`. If the receiving object’s script has a handler with that name, it runs.

::: {.term}
**New Term.** A **message** is a named event sent to an object. A **handler** is a function in a script with the message’s name. “Handling” a message means running the handler.
:::

Some messages carry information. `mouse_up(x, y)` is told where on the card the mouse was. A handler may ask for as many of the extra values as it wants, or none: `def mouse_up():` and `def mouse_up(x, y):` are both fine. Python’s usual rules about extra arguments do *not* apply here. MagicDeck passes only as many as the handler takes.

Hour 16 covers the mouse and keyboard messages; here is the complete list, to refer back to:

| Message | Sent to | When |
|---|---|---|
| `mouse_down(x, y)`, `mouse_up(x, y)` | Button, field; or the card if nothing is under the pointer | The mouse button goes down / comes up |
| `mouse_double_click(x, y)` | The same | The second click of a double-click, after its `mouse_up` |
| `mouse_enter()`, `mouse_leave()` | Button, field | The pointer moves onto / off the object |
| `mouse_within(x, y)` | Button, field | The pointer moves while inside the object |
| `mouse_move(x, y)` | The button or field under the pointer, or the card | The pointer moves, button up |
| `mouse_drag(x, y)` | The object the mouse went down on | The pointer moves with the button down |
| `key_down(key)` | The field being typed in, or the card | A key is pressed |
| `open_field()`, `close_field()` | Field | Editing it starts / ends |
| `text_change()` | Field | The text was typed into |
| `open_card()`, `close_card()` | Card | Arriving at / leaving it |
| `open_background()`, `close_background()` | Background | Moving between cards with different backgrounds |
| `new_card()`, `delete_card()` | Card | It has just been made / is about to be removed |
| `idle()` | The current card | Several times a second while browsing |
| `open_stack()`, `close_stack()` | Stack | The stack opens / closes |

## The Message Path

If the object’s script does not handle a message, the message does not vanish. It climbs:

```
object  →  card  →  background  →  stack
```

First the object that was clicked, then the card it is on, then the card’s background, then the stack. The *first script that has a handler for the message handles it, and that ends the journey*. If you want the message to carry on up to the next script as well, call `pass_message()` in the handler.

::: {.note}
**Note.** A button on a *background* has the same path: it goes to the card that is currently showing, then that card’s background, then the stack.
:::

That is why a single `mouse_up` handler on the *card* hears every click on a button that has no handler of its own, and why the stack’s script is a good home for code every card needs.

Inside a handler, two special names tell you who is who:

| Name | Meaning |
|---|---|
| `me` | The object whose script this is |
| `target` | The object the message was first sent to |

In a button’s own script they are the same. In a card’s script handling a button’s click, `me` is the card and `target` is the button.

## Project: Message Trail

Make a stack `Trail` with one button named `Poke`. Give it scripts at all four levels (use the places in the table above), each printing a line:

The **button**:

```{.python #trail-button}
def mouse_up():
    print("button heard it")
    pass_message()
```

The **card**:

```{.python #trail-card}
def mouse_up():
    print("card heard it, and it was meant for", target.name)
    pass_message()
```

The **background**:

```{.python #trail-bg}
def mouse_up():
    print("background heard it")
```

The **stack**:

```{.python #trail-stack}
def mouse_up():
    print("stack heard it")
```

Open the Message Box (**Cmd+M**), Browse, and click **Poke**. You see:

```
button heard it
card heard it, and it was meant for Poke
background heard it
```

The stack never heard it, because the background handled the message and did not pass it on. Add `pass_message()` to the background’s handler and click again: now the stack hears it too. Delete the button’s `pass_message()` call and click: the card and everything above it hear nothing.

## Sharing Code

A function you define in a script is available in scripts *below* it on the path. A helper defined in the card’s script can be called from any button on that card; one defined in the background’s script, from every card and object using it; one in the stack’s script, from anywhere.

```python
# in the card's script
def shout(text):
    Banner.text = text.upper() + "!"
```

```python
# in a button's script on that card
def mouse_up():
    shout("welcome")
```

A helper runs in *its own* script’s world, so a helper in the card’s script sees the objects of the card showing at that moment, and a helper in the stack’s script sees the objects of whatever card is current when it runs.

## Variables in a Script

Anything you write outside a handler runs once, when MagicDeck first needs the script. Use that for setting up values that must last:

```python
count = 0

def mouse_up():
    global count
    count += 1
    print(count)
```

The `global` line is Python’s way of saying “I mean the `count` outside, not a new one.” Without it you get an error. The value lasts while the stack is open, until the script is edited (or you use Undo, which starts every script afresh). Values that several scripts must share belong in `g` (Hour 17).

## Summary

Scripts belong to objects, cards, backgrounds and the stack. A script is a set of handlers named for messages; a message goes to the object, then the card, the background and the stack until some handler takes it.

## Workshop

**Quiz**

1. What must a handler’s name be?
2. In what order does a click on a card’s button travel?
3. What does `pass_message()` do?

**Exercises**

1. Put `def mouse_up(x, y): print(x, y)` in the card’s script and click on empty parts of the card. What numbers do you see at the top-left corner, and at the bottom-right?
2. In the Trail stack, move the background’s handler into the stack’s script. What changes in the output?

# Hour 14: Talking to Objects

::: {.objectives}
**In this hour you will learn:**

* How a script refers to objects, and what you can read and change
* The methods objects understand
* How to reach objects on other cards
* How to make new objects from a script
:::

## Objects Are Names

Every object on the card that is showing, and on its background, is available in scripts under the name you gave it. You have used this since Hour 3: `Greeting.text = "..."`.

If two objects share a name, one on the card and one on the background, the card’s object wins.

## Properties

A **property** is a fact about an object that you can read, and in most cases set. All kinds share these:

| Property | Meaning |
|---|---|
| `name` | The object’s name (setting it needs a valid name) |
| `kind` | `"button"`, `"field"`, `"rect"`, `"oval"`, … (read only) |
| `visible` | Whether it is shown. `me.visible = False` hides it |
| `left`, `top`, `width`, `height` | Position and size in pixels |
| `right`, `bottom` | `left + width` and `top + height` (read only) |
| `script` | Its script, as a string |

Then there are properties for text-like objects:

| Property | Meaning |
|---|---|
| `text` | The words (a string) |
| `value` | The words as a number when they look like one |
| `lines` | The words as a list of lines (fields) |
| `font`, `size`, `bold`, `italic`, `underline`, `fore` | Text style; `fore` is the colour |
| `align` | `"left"`, `"center"` or `"right"` |

And properties for specific kinds:

| Property | Applies to |
|---|---|
| `enabled` | Buttons |
| `hilite` or `checked` | Check boxes and radio buttons (and the highlighted state of other buttons) |
| `style` | Buttons and fields: the style names from Hours 7 and 8 |
| `show_name`, `group`, `icon`, `icon_pos` | Buttons |
| `locked` | Fields |
| `back` | Buttons and fields: fill colour |
| `fill`, `outline` | Shapes (colours; the line width is set in Info) |
| `arrow`, `closed`, `stretch` | Lines, polygons, pictures |
| `runs` | Fields: the styled stretches (read only) |

Note that `width` and `height` always mean the object’s size in pixels. Setting a property that the object does not have is an error, so typing `Count.colour = "red"` tells you about the mistake instead of silently doing nothing.

## Methods

A **method** is something an object can *do*:

| Method | Meaning |
|---|---|
| `show()`, `hide()` | Make visible or invisible |
| `click()` | Behave as though it were clicked |
| `move(dx, dy)` | Shift by that many pixels |
| `move_to(x, y)` | Put the top-left corner at that spot |
| `append(text)`, `clear()` | Add to, or empty, the text |
| `focus()` | Start editing a field |
| `style_range(start, end, …)`, `plain()` | Style stretches of a field’s text (Hour 12) |
| `to_front()`, `to_back()` | Change the stacking order |
| `delete()` | Remove the object |

## The Place You Are In

Four other names describe where the script is running:

| Name | What it gives you |
|---|---|
| `card` | The card showing: `card.name` (can be set), `card.number`, `card.parts`, `card.script`, `card.go()`, `card.clear_paint()` |
| `bg` | Its background: `bg.name`, `bg.color` (can be set), `bg.clear_paint()` |
| `stack` | The stack: `stack.name`, `stack.width`, `stack.height`, `stack.count` |
| `cards` | All the cards (below) |

## Reaching Other Cards

`cards` is a list-like thing that you can index by name or by number (from 1), count with `len()`, and loop over.

```python
cards["Home"].Title.text = "Welcome back"
print(len(cards), cards[2].name)
for c in cards:
    print(c.number, c.name)
```

After a card’s name you can use the name of any object on that card (or on its background) to reach it. Hour 10’s **Find** script used this: `c.Name.text` is the `Name` field as it is on card `c`.

::: {.caution}
**Caution.** A card also has properties of its own (`name`, `number`, `parts`, `script`). If you name an object `name` or `number`, the card’s property wins when you reach the object through the card. Give your objects capitalised names (`Name`, `Total`) and the problem never arises.
:::

## Making Objects from a Script

Two commands create objects on the current card:

```python
add_button(name, left, top, width, height, text, style, script)
add_field(name, left, top, width, height, text, style)
```

All the arguments are optional and have sensible defaults; each returns the new object, so you can go on to set properties:

```python
b = add_button("Extra", 20, 300, 100, 28, "Extra!", style="oval")
b.script = "def mouse_up():\n    answer('You clicked the extra button')\n"
```

The `script` of a new button is a *string* containing the script’s text. Objects made this way are real: they are saved with the stack and can be edited like any other. `b.delete()` removes it again.

## Project: Catch Me

A button that runs away when you try to click it. Make a stack `Catch` with one button named `Catch`, titled `Catch me!`. Its script:

```{.python #catch-me}
def mouse_enter():
    me.move_to(random.randint(20, stack.width - me.width - 20),
               random.randint(20, stack.height - me.height - 20))

def mouse_up():
    answer("You caught me!")
```

Browse and try. As soon as the pointer touches the button, `mouse_enter` jumps it to a random place. (You can only win if you are quick, or if you click just as it arrives.) Two new ideas hide in the script: `me`, the button itself; and `stack.width`, so the button never jumps off the card. And `random` needs no `import`, because `random`, `math` and `time` are always ready.

Make it fairer: give it a score.

```{.python #catch-score}
def mouse_up():
    g.caught = getattr(g, "caught", 0) + 1
    me.text = "Caught %d" % g.caught
```

## Summary

Scripts read and set properties, call methods, reach other cards through `cards`, and can create new objects with `add_button` and `add_field`.

## Workshop

**Quiz**

1. What is the difference between `left` and `right`?
2. How do you reach the `Title` field on the card called `Home` from a script on another card?
3. What type is the `script` of a new button?

**Exercises**

1. Write a button script that makes a field `Note` twice as wide each time it is clicked, up to the width of the card.
2. Write a button script that hides itself, and another button that shows it again.

# Hour 15: Going Places

::: {.objectives}
**In this hour you will learn:**

* Every way to name the card you want to go to
* How to react to arriving and leaving
* How to make and delete cards from a script
:::

## The `go` Command

`go(where)` takes you to a card. `where` may be:

| You write | You go to |
|---|---|
| `go(3)` | Card number 3 (counting from 1) |
| `go("Home")` | The card named `Home` (capitals don’t matter) |
| `go("next")` | The next card, wrapping from the last to the first |
| `go("prev")` | The previous card, wrapping the other way |
| `go("first")`, `go("last")` | The ends |
| `go(card)` or `go(cards["Home"])` | A card you already hold |

The short forms `next_card()`, `prev_card()`, `first_card()` and `last_card()` do the same as the matching `go("next")` and so on. `back()` goes to the card you were on before (the last fifty are remembered). If there is no such card, `go` raises an error that names it.

## Arriving and Leaving

When you move from one card to another MagicDeck sends, in this order:

1. `close_card` to the card you are leaving;
2. `close_background` to its background, if the next card has a different one;
3. `open_background` to the new card’s background, if it changed;
4. `open_card` to the new card.

By the time the arrival messages are sent, the new card is already showing, so a handler can fill in fields at once. `open_card` is the most useful message in the book: it is how a card sets itself up.

::: {.caution}
**Caution.** A message that is handled does not go on to the next level. If a *card* script has an `open_card` handler and the *background* has one too, only the card’s runs, unless the card’s calls `pass_message()`. This catches almost everybody once.
:::

## Making and Removing Cards

| Command | Does |
|---|---|
| `new_card()` or `new_card("Name")` | Makes a card after this one, on the same background, and returns it (you stay where you are) |
| `delete_card()` | Removes the card you are on, moving to the next first |
| `delete_card(cards["Old"])` | Removes a particular card |

A stack always keeps at least one card, so deleting the last one is an error. Just before a card is removed it is sent `delete_card`, and when one is made (by a script, by **Edit > New Card**, by pasting or by **Duplicate Card**) it is sent `new_card`. A card’s `new_card` handler is a fine place to set up its fields.

::: {.note}
**Note.** `new_card` and `delete_card` are the names of both a *command* and a *message*. Inside a `new_card` handler the command still works: `new_card()` makes another card. The handler does not hide it.
:::

## Project: Quiz

A three-question quiz. Make a stack `Quiz` with five cards, named `Start`, `Q1`, `Q2`, `Q3` and `Result`.

| Card | Contents |
|---|---|
| `Start` | A text object `Three questions about computers`, and a button `Begin` |
| `Q1` | A text object with the question `What does CPU stand for?` and three buttons: `Central Processing Unit`, `Computer Personal Unit`, `Central Program Utility` |
| `Q2` | `Which of these is a programming language?` with buttons `Python`, `Pythagoras`, `Pyrex` |
| `Q3` | `How many bits are there in a byte?` with buttons `4`, `8`, `16` |
| `Result` | A locked field `Result`, and a button `Again` |

Scripts. The **Begin** button:

```{.python #quiz-begin}
def mouse_up():
    go("Q1")
```

The *Start* card’s script resets the score each time you arrive:

```{.python #quiz-start}
def open_card():
    g.score = 0
```

Every **wrong** answer button:

```{.python #quiz-wrong}
def mouse_up():
    next_card()
```

Every **right** answer (the first button on Q1, `Python` on Q2, `8` on Q3):

```{.python #quiz-right}
def mouse_up():
    g.score += 1
    next_card()
```

The *Result* card’s script shows the score, and **Again** goes back:

```{.python #quiz-result}
def open_card():
    Result.text = "You scored %d out of 3." % g.score
```

```{.python #quiz-again}
def mouse_up():
    go("Start")
```

Browse from the first card. The score travels in `g`, the shared notice-board that Hour 17 describes in full.

Improve it: instead of a separate wrong-answer button that simply moves on, make the buttons tell the user how they did.

```python
def mouse_up():
    answer("Sorry, that’s not it.")
    next_card()
```

## Summary

`go()` takes numbers, names, `"next"`, `"prev"`, `"first"`, `"last"` and card values. `open_card` and `close_card` let a card set itself up and tidy up, `new_card()` and `delete_card()` make and remove cards.

## Workshop

**Quiz**

1. What does `go("next")` do on the last card?
2. Which message sets up a card when you arrive?
3. Why might a background’s `open_card` handler not run?

**Exercises**

1. Add a fourth question to the quiz and update the score message to say “out of 4”.
2. Make a `Back` button on the question cards that calls `back()`. Try using it after you have pressed an answer.

# Hour 16: The Mouse and the Keyboard

::: {.objectives}
**In this hour you will learn:**

* The messages for pressing, moving, dragging and double-clicking
* How to read the pointer’s position
* How to react to keys, and to throw them away
:::

## What the Mouse Sends

You have used `mouse_up`. Here is the whole family. In each handler you may ask for the pointer’s position as `x, y`, in pixels from the top-left corner of the card.

| Message | What happened |
|---|---|
| `mouse_down(x, y)` | The mouse button went down over the object |
| `mouse_up(x, y)` | It came up over the same object (a *click*) |
| `mouse_double_click(x, y)` | A double-click: sent *after* the second `mouse_up` |
| `mouse_enter()` and `mouse_leave()` | The pointer moved on to, or off, the object |
| `mouse_within(x, y)` | The pointer moved while over the object |
| `mouse_move(x, y)` | The pointer moved over the card or an object (button up) |
| `mouse_drag(x, y)` | The pointer moved with the button held down, even if it has left the object |

If the pointer is over empty card (or over a graphic or painting, which cannot be clicked) the messages go to the *card*. If it is over a button or field, they go to that object first and then climb as usual.

::: {.note}
**Note.** The movement messages are only sent if some script handles them, so having none of them in your stack costs nothing.
:::

## Project: A Slider

A slider is a classic use of `mouse_drag`. Make a stack `Slider`. On the card put:

| Name | Kind | Settings |
|---|---|---|
| `Bar` | Rectangle | A thin, wide rectangle, fill `#cccccc`: the groove |
| `Knob` | Oval | About 20 × 20, fill `#1a3a7a`, sitting on the bar |
| `Track` | Button | Style **transparent**, no title, covering the whole bar |
| `Level` | Field | Locked, centred, text `0` |

Give **Track** this script:

```{.python #slider-track}
def set_level(x):
    x = max(me.left, min(me.right, x))
    Knob.move_to(x - Knob.width // 2, Knob.top)
    Level.value = round((x - me.left) * 100 / me.width)

def mouse_down(x, y):
    set_level(x)

def mouse_drag(x, y):
    set_level(x)
```

Browse. Press on the bar, and drag. The knob follows the pointer and `Level` shows a number from 0 to 100. The first line of `set_level` clamps `x` so the knob cannot leave the bar: `min` picks the smaller of two numbers, `max` the larger. Because `Track` is a button, the messages go to it even when the pointer has left the bar. That is the point of `mouse_drag`.

## A Follower

For fun, make an oval `Ball` and put this in the **card’s** script:

```{.python #ball-follow}
def mouse_move(x, y):
    Ball.move_to(x - Ball.width // 2, y - Ball.height // 2)
```

The ball follows the pointer wherever it goes on the card (graphics cannot be clicked, so the messages reach the card).

## Keys

The card (and the stack) receives `key_down(key)` when a key is pressed and nothing else is being edited. The argument is the character for printable keys (`"a"`, `"5"`, `" "`) and a *key name* for the others: `"Return"`, `"Tab"`, `"Escape"`, `"BackSpace"`, `"Left"`, `"Right"`, `"Up"` and `"Down"`.

```{.python #ball-keys}
def key_down(key):
    steps = dict(Left=(-10, 0), Right=(10, 0), Up=(0, -10), Down=(0, 10))
    if key in steps:
        Ball.move(*steps[key])
```

Put that in the card’s script, click once on the card to give it the keyboard, and press the arrow keys.

::: {.caution}
**Caution.** The card only hears keys if it has the keyboard focus. Click on the card (anywhere that isn’t an unlocked field) first, otherwise the keys go nowhere.
:::

Keys typed into an *unlocked field* go to the field first: `key_down(key)` in the field’s script, then up the path. If a handler returns `False`, the key is thrown away, and that is how Hour 8’s temperature converter refuses letters. `text_change()` tells the field that its text has changed.

## Summary

The mouse family of messages covers pressing, releasing, double-clicking, entering, leaving, moving and dragging; each can be told where the pointer is. `key_down` reports keys, and returning `False` in a field cancels one.

## Workshop

**Quiz**

1. Which message keeps arriving while the mouse button is held down and the mouse moves?
2. Where does a message go when the pointer is over a picture on the card?
3. How do you stop a field accepting the letter `x`?

**Exercises**

1. In the Slider, change the knob’s colour as the level goes up. (Hint: for a graphic the colour property is `fill`, as in `Knob.fill = "#ff0000"`.)
2. Make a card that reports the pointer position in a field as you move it over the card.

# Hour 17: Timers, Idling and Memory

::: {.objectives}
**In this hour you will learn:**

* How to run something later, or repeatedly
* What `idle` is for
* The three places to keep information: `g`, `store` and fields
:::

## Doing Something Later

| Command | Does |
|---|---|
| `after(seconds, function)` | Calls the function once, after that many seconds. Returns a timer number |
| `every(seconds, function)` | Calls it again and again |
| `cancel(timer)` | Stops a timer started with either |

The *function* is passed without brackets: `every(1, tick)`, not `every(1, tick())`.

A message that appears for two seconds and goes away:

```{.python #after-note}
def mouse_up():
    Note.text = "Saved!"
    after(2, clear_note)

def clear_note():
    Note.text = ""
```

The shortest interval is a fiftieth of a second. If a function called by a timer makes a mistake, the timer is cancelled and the problem is reported, so a broken timer cannot flood you with error dialogs.

## Project: Stopwatch

Make a stack `Stopwatch` with a locked field `Display` (text `0`, size 48, centred) and a button `StartStop` titled `Start`. The button’s script:

```{.python #stopwatch-button}
def tick():
    Display.value += 1

def mouse_up():
    if getattr(g, "ticker", None) is None:
        g.ticker = every(1, tick)
        me.text = "Stop"
    else:
        cancel(g.ticker)
        g.ticker = None
        me.text = "Start"
```

and the *card’s* script, which tidies up if you leave:

```{.python #stopwatch-card}
def close_card():
    if getattr(g, "ticker", None) is not None:
        cancel(g.ticker)
        g.ticker = None
        StartStop.text = "Start"
```

Browse. The first click starts counting seconds; the second stops it. `g.ticker` remembers the timer number between clicks: the button’s handler runs once per click, so it cannot keep the number in a local variable.

::: {.caution}
**Caution.** A timer keeps running when you leave the card, and its function still talks to the objects it knew. Cancel timers in `close_card` when they only make sense on one card, as the stopwatch does.
:::

## Idle

If a script defines `idle()`, MagicDeck sends it to the card about five times a second while you are browsing, whatever else is going on. A card showing the time:

```{.python #idle-clock}
def idle():
    Clock.text = time.strftime("%H:%M:%S")
```

`idle` is cheap if nobody handles it, so MagicDeck does not send it unless some script has a handler. It stops while you are using an editing tool, or while a script is stopped in the debugger. For anything that must happen at an exact interval use `every`.

## Where to Keep Things

| Place | Lasts | Good for |
|---|---|---|
| A **local variable** inside a handler | Until the handler ends | Working things out |
| A variable at the **top of a script** (with `global`) | While the stack is open and the script is unchanged | A private counter |
| **`g`** | While the stack is open | Anything several scripts share: the score, a timer number, the player’s inventory |
| **`store`** | Saved *in the stack file* | High scores, settings, counters that must survive |
| A **field** (or a check box) | Saved in the file | What the user should see and edit |

`g` is a notice-board: set anything you like, `g.score = 0`, and every script sees it. Use `getattr(g, "name", default)` to read something that might not be there yet. Closing the stack clears it.

`store` is a dictionary that is saved with the stack. Its keys are strings and its values must be things that fit in a text file: numbers, strings, `True`/`False`/`None`, and lists and dictionaries of those.

```python
def mouse_up():
    best = store.get("best", 0)
    if g.score > best:
        store["best"] = g.score
        answer("A new high score!")
```

::: {.tip}
**Tip.** Fields make a good database. The text in a field is saved, shown to the user and editable, all for free. You will use one in Hour 18.
:::

## Summary

`after`, `every` and `cancel` run functions later; `idle` runs a handler continually; `g` shares values between scripts for a session and `store` keeps them in the file.

## Workshop

**Quiz**

1. How do you make something happen every second?
2. Why does the stopwatch keep its timer in `g` and not in a local variable?
3. What is the difference between `g` and `store`?

**Exercises**

1. Make a countdown timer: a field set by the user, a **Go** button, and an `every(1, tick)` that counts down to zero and then says `answer("Time’s up!")`.
2. Make a visit counter that remembers across sessions, using `store` in the stack’s `open_stack` handler.

# Hour 18: Talking to the User, and Keeping Lists

::: {.objectives}
**In this hour you will learn:**

* `answer`, `ask`, `print` and `beep`
* The Message Box as a workbench
* How to keep a list in a field
:::

## Four Ways to Speak

| Command | Does |
|---|---|
| `answer(message, button1, button2, …)` | Shows a message with the buttons you name (one button, `OK`, if you name none) and returns the label of the one pressed |
| `ask(prompt, default)` | Asks for a line of text and returns it, or `None` if cancelled |
| `print(…)` | Writes to the Message Box |
| `beep()` | Rings the system bell |

The rightmost button of `answer` is the default one, the one Return presses. Put the safest choice on the left and the likely one on the right:

```python
if answer("Throw this card away?", "Keep it", "Throw it away") == "Throw it away":
    delete_card()
```

## The Message Box as a Workbench

The Message Box (**Cmd+M**) runs what you type as though it were part of the *card’s* script. All the card’s objects, and all the commands, are available. That makes it a fine way to try an idea before you commit it to a script:

```
Total.text
Mushrooms.checked = True
[p.name for p in card.parts]
len(cards)
store
```

A line that is an expression shows its value; a statement just runs. If you define a function (`def twice(n): return n * 2`) it stays there for the rest of the session, ready to call. Errors are shown in the Message Box without a dialog, and the up and down arrows bring back what you typed before.

## Project: To-Do List

Make a stack `Todo`. On the card:

| Name | Kind | Settings |
|---|---|---|
| `Todos` | Field | Style **scroll**, unlocked, size 16, wide and tall |
| `Count` | Field | Locked, style transparent, text `0 items` |
| `Add` | Button | Style **round**, Title `Add…` |
| `Done` | Button | Style **round**, Title `Done with first` |

The **Add** script:

```{.python #todo-add}
def mouse_up():
    item = ask("New item?")
    if item:
        items = [line for line in Todos.lines if line]
        Todos.lines = items + [item]
        store["added"] = store.get("added", 0) + 1
        Count.text = "%d items" % (len(items) + 1)
```

The **Done** script:

```{.python #todo-done}
def mouse_up():
    items = [line for line in Todos.lines if line]
    if items and answer("Finished “%s”?" % items[0], "No", "Yes") == "Yes":
        Todos.lines = items[1:]
        Count.text = "%d items" % (len(items) - 1)
```

How it works. `Todos.lines` is a list of the field’s lines. An empty field gives one empty line, so the list comprehension `[line for line in Todos.lines if line]` throws empty lines away. Assigning a list to `Todos.lines` writes the lines back, joined with line breaks.

Browse, add a few items, press **Done**, then save the stack and open it again. *The list is still there*, because the text of a field is part of the file. And `store["added"]` has counted every item you have ever added, even those you finished. You can see it in the Message Box with `store`.

## Tidy Up on Start

If you want the count right when the stack opens, use the card’s `open_card`:

```{.python #todo-open}
def open_card():
    n = len([line for line in Todos.lines if line])
    Count.text = "%d item%s" % (n, "" if n == 1 else "s")
```

## Summary

`answer` and `ask` talk to the user, `print` talks to you, and the Message Box lets you try anything. A field’s `lines` make a simple saved list.

## Workshop

**Quiz**

1. What does `answer("Sure?", "No", "Yes")` return if the user presses Return?
2. What does `ask()` return if the user cancels?
3. Why do the To-Do scripts filter out empty lines?

**Exercises**

1. Add a **Sort** button that sorts the list: `Todos.lines = sorted(items)`.
2. Add a **Clear all** button that asks first.
