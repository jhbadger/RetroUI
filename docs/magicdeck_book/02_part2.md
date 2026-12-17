
# PART II: The Objects {.part}

Six hours, one kind of thing per hour. You will meet the nine kinds of button, the text field, the graphics, backgrounds, the paint layer, and finally fonts and pictures on buttons. Every hour ends with a small stack you can keep.

# Hour 7: Buttons

::: {.objectives}
**In this hour you will learn:**

* The nine button styles, and when to use each
* How check boxes and radio buttons remember what you picked
* How to enable and disable buttons
:::

## Nine Kinds of Button

A button’s **Style** is set in its Info dialog. The style changes how the button is drawn and how it behaves.

| Style | What it looks like | Use it for |
|---|---|---|
| **transparent** | Nothing at all | A click target laid over a picture (Hour 9) |
| **opaque** | A filled rectangle with no edge | A flat coloured block |
| **rectangle** | A rectangle with a border | Plain buttons |
| **round** | A rectangle with rounded corners | The classic Macintosh button |
| **shadow** | A rectangle with a drop shadow | Buttons that should stand out |
| **oval** | An ellipse | Playful buttons, “go” and “stop” |
| **system** | Whatever the current theme draws | Buttons that should match the window |
| **checkbox** | A small square with a tick | An option that is on or off |
| **radio** | A small circle with a dot | One choice among several |

Make a new stack and a button of each style. For each, double-click it and choose the style in the Info dialog. Then switch to the **Browse** tool and press them: the opaque, rectangle, round, shadow and oval styles flash to their opposite colours while the mouse is down, and the system style shows its theme’s pressed look.

All buttons share these Info settings:

| Setting | What it does |
|---|---|
| **Title** | The words on the button |
| **Show title** | If off, the title is hidden (useful for transparent buttons and picture buttons) |
| **Enabled** | A disabled button greys out and ignores clicks |
| **Highlighted / checked** | Whether it is ticked (check boxes and radio buttons) or shown inverted (the other styles) |
| **Fill colour** and **Text colour** | Override the default white and black, or the theme’s colours |
| **Visible** | A hidden button cannot be seen or clicked |

::: {.note}
**Note.** Colours are written as `#rrggbb` (red, green and blue, two hex digits each): `#ff0000` is red, `#ffffff` is white. The **Choose…** button next to a colour opens a colour picker, and **None** removes the colour, going back to the default.
:::

## Check Boxes and Radio Buttons

A check box is on or off. Clicking it flips it, and then sends it the usual `mouse_up` message. In a script you read it as `Cheese.checked`, which is `True` or `False`.

Radio buttons are *a set* of choices where only one can be on. MagicDeck knows which radio buttons belong together by their **Radio group**: a word you type in the Info dialog. Radio buttons that share a group (and live on the same layer, card or background) switch each other off. Give a group of radio buttons the same group word, say `size`, and clicking one of them clears the rest. If you leave the group empty, all the radio buttons with an empty group are one set.

## Project: Pizza Order

We will build an order form: pick a size, tick toppings, press **Order**, see the price.

Make a new stack named `Pizza`. Put a text object `Pizza Parlour` near the top (use size 28). Then make these objects:

| Name | Kind | Settings |
|---|---|---|
| `Small` | button | style **radio**, Title `Small ($8)`, Radio group `size` |
| `Medium` | button | style **radio**, Title `Medium ($10)`, Radio group `size`, **Highlighted** ticked |
| `Large` | button | style **radio**, Title `Large ($12)`, Radio group `size` |
| `Mushrooms` | button | style **checkbox**, Title `Mushrooms (+$1.50)` |
| `Olives` | button | style **checkbox**, Title `Olives (+$1.50)` |
| `Peppers` | button | style **checkbox**, Title `Peppers (+$1.50)` |
| `Order` | button | style **round**, Title `Order` |
| `Total` | field | **Locked**, Text size 24, Align `center` |

Lay them out with the radio buttons in a column on the left, the check boxes in a column on the right, the **Order** button below and the **Total** field below that. Then give the **Order** button this script:

```{.python #pizza-order}
def mouse_up():
    price = 8
    if Medium.checked:
        price = 10
    if Large.checked:
        price = 12
    toppings = [t for t in (Mushrooms, Olives, Peppers) if t.checked]
    price += 1.5 * len(toppings)
    Total.text = "$%.2f" % price
```

Browse and try it. *Look at the names*: `Medium`, `Large` and `Mushrooms` are the names you gave in the Info dialog, and a script can use them like variables that stand for the objects. The line that builds `toppings` collects the check boxes that are ticked.

::: {.tip}
**Tip.** Because the three toppings are objects you can use them in a loop. If you add a fourth topping, add it to the list in the script and the code still works.
:::

## Enabling and Disabling

A script can switch a button off and on:

```{.python #pizza-disable}
def open_card():
    Order.enabled = True

def mouse_up():
    Order.enabled = False     # only one order at a time
```

(The second handler would live in the Order button’s own script; the first in the card’s script, which you reach with **Objects > Card Info… > Script…**. Hour 13 explains where scripts go.) A disabled button’s `mouse_up` handler is never run.

You can also *press* a button from a script, as though it had been clicked, with `Order.click()`. That makes it easy to share code: a **Reset** button might end with `Order.click()` to recalculate.

## Summary

Buttons come in nine styles. Check boxes and radio buttons keep an on-or-off value that scripts read as `.checked`; radio buttons switch each other off when they share a group.

## Workshop

**Quiz**

1. Which style of button is invisible?
2. How do you make three radio buttons act as one set?
3. How does a script find out whether a check box is ticked?

**Exercises**

1. Add a fourth topping and a **Clear** button that unticks all the toppings and resets the size to Medium. (Hint: `Mushrooms.checked = False`, `Medium.checked = True`.)
2. Change the price rule so that **Large** costs $12 *only* on weekdays. (Hint: `time.localtime().tm_wday` is 0 for Monday and 5 and 6 for the weekend.)

# Hour 8: Text Fields

::: {.objectives}
**In this hour you will learn:**

* The difference between locked and unlocked fields
* The four field styles
* How to read text as text, as numbers and as lines
* How to react to typing
:::

## Locked and Unlocked

A **field** holds text. It has a **Locked** setting:

* An **unlocked** field can be typed into while you are browsing. Click in it and type. Click outside it, or press Escape, when you are done.
* A **locked** field cannot be typed in, but a script can still change what it shows. Locked fields are how a stack shows results, labels and messages.

A locked field can also be *clicked* like a button: it receives `mouse_up` and the other mouse messages (Hour 16). An unlocked field starts editing when it is clicked.

## Four Styles

| Style | Look |
|---|---|
| **rect** | A white box with a thin border |
| **scroll** | The same, with a scroll bar down the right. The mouse wheel scrolls it |
| **transparent** | No box at all, just the text. Good for labels on pictures |
| **shadow** | A box with a drop shadow |

Other Info settings for a field: the text itself (a multi-line box), the font, size, bold, italic and underline, alignment (`left`, `center` or `right`), the text colour and the fill colour.

## Text, Numbers and Lines

In scripts, a field has several properties that are all views of the same text:

| Property | What it gives you |
|---|---|
| `F.text` | The text, always a string |
| `F.value` | The text as a number if it looks like one (`"12"` is `12`, `"2.5"` is `2.5`), otherwise as it is |
| `F.lines` | A list of the lines |

You can set any of them. Setting `F.value = 3.0` writes `3`. Setting `F.lines = ["a", "b"]` writes two lines. Methods help too: `F.append("more")` adds to the end; `F.clear()` empties the field.

`value` is what makes counters easy:

```python
Count.value += 1
```

reads the number in `Count`, adds one and writes it back.

::: {.caution}
**Caution.** If the field is empty or holds words, `F.value` gives you the string, not a number, and `F.value + 1` is a `TypeError`. When the text might not be a number, check first: `isinstance(F.value, (int, float))`.
:::

## Reacting to Typing

An unlocked field sends its script two messages as someone types:

* `key_down(key)` is sent *before* each key is used. The argument is the character (`"a"`, `"7"`, `" "`), or for keys that have no character a name such as `"Return"`, `"BackSpace"`, `"Left"` or `"Tab"`. **If the handler returns `False`, the key is thrown away.**
* `text_change()` is sent *after* the text has changed, and `F.text` already holds the new text.

## Project: Temperature Converter

Make a stack named `Temperature`. Put a text object `Celsius` and `Fahrenheit` as labels and two fields:

| Name | Kind | Settings |
|---|---|---|
| `Celsius` | field | unlocked, style rect, Text size 24 |
| `Fahrenheit` | field | **Locked**, style shadow, Text size 24 |

Type this into the `Celsius` field’s script:

```{.python #temp-celsius}
def key_down(key):
    # digits, a minus sign and a point are welcome; so are editing keys
    return key in "0123456789.-" or len(key) > 1

def text_change():
    c = Celsius.value
    if isinstance(c, (int, float)):
        Fahrenheit.value = round(c * 9 / 5 + 32, 1)
    else:
        Fahrenheit.text = ""
```

Browse the stack, click in the Celsius box and type `100`. The Fahrenheit box shows `212`. Type `-40`: it shows `-40`. Press a letter: nothing happens, because `key_down` returned `False`.

How it works. `key_down` returns `True` for characters in the string of allowed ones, and for any key name longer than one character, such as `BackSpace`. For everything else the result is `False`, which throws the key away. Then `text_change` turns the text into a number. If it is still a string (empty, or just `-`), the answer is cleared.

::: {.note}
**Note.** Because the handler stops every character that is not a digit, it also stops Cmd+V paste. For a real program you might let pasted text through and clean it in `text_change`.
:::

## A Scrolling Notepad

Make a field `Notes`, style **scroll**, unlocked. Add a button **Stamp** with:

```{.python #notes-stamp}
def mouse_up():
    Notes.append(time.strftime("%H:%M  ") + "\n")
```

Each click adds a time stamp to the end of the notes. (`time` is already available in every script.) `append` does not move the scroll position, so if the notes are long you may need to scroll down.

## Summary

Fields are locked (display only) or unlocked (typed into), in four styles. Scripts read the text as `.text`, `.value` or `.lines` and react with `key_down` and `text_change`.

## Workshop

**Quiz**

1. What is the difference between `F.text` and `F.value`?
2. What does a `key_down` handler do when it returns `False`?
3. Which style of field has a scroll bar?

**Exercises**

1. Add a **Fahrenheit-to-Celsius** direction: make `Fahrenheit` unlocked as well and give it a `text_change` that updates `Celsius`. Watch out: updating the other box triggers *its* `text_change`. Why does that not loop for ever? (Hint: only the field you are typing in sends the message.)
2. Make a locked field that shows the number of lines in `Notes` (`len(Notes.lines)`) and update it from the `Stamp` script.

# Hour 9: Graphics and Invisible Buttons

::: {.objectives}
**In this hour you will learn:**

* How to draw rectangles, ovals, lines, polygons, text and pictures
* How to colour them
* How to make a graphic respond to the mouse with a transparent button
:::

## Graphics Are Objects

The shapes you draw with the object tools are *objects*, like buttons and fields. You can move them, resize them, name them, hide them and arrange them in front of and behind one another. They are drawn as smooth lines at any size. (The paint tools, in Hour 11, draw pixels instead.)

| Tool | You get |
|---|---|
| **Rectangle** | A rectangle |
| **Rounded Rectangle** | A rectangle with rounded corners |
| **Oval** | An ellipse, or a circle if you drag a square |
| **Line** | A straight line, with an optional arrow head at either end or both |
| **Polygon** | A shape with as many corners as you like |
| **Text** | One or more lines of text |
| **Picture** | A PNG or GIF picture from a file |

For shapes, drag out a box. For a **Line**, drag from one end to the other. For a **Polygon**, *click* each corner in turn. A dashed line follows the pointer. Finish by double-clicking the last corner, by pressing Return, or by clicking near the first corner to close the shape. Press Escape to throw it away.

For **Text** you drag out a box, then type what it should say. For a **Picture** you drag out a box, then choose a file. A picture can be stretched to fit its box (the Info dialog’s **Stretch to fit**). Pictures are stored inside the stack, so the file need not travel with it, and so there is a limit of about 750 KB for each.

## Describing Graphics

Double-click any graphic for its Info dialog:

| Setting | Applies to |
|---|---|
| **Fill colour** | Rectangle, rounded rectangle, oval, polygon (empty means see-through) |
| **Line colour** and **Line width** | All shapes and lines (empty colour means no outline) |
| **Arrow head** | Lines: none, first, last or both |
| **Closed** | Polygons: closed shapes can be filled |
| **Text**, **Font**, **Text size** and so on | Text objects |
| **Stretch to fit** | Pictures |

Graphics have **no scripts** of their own, and they cannot be clicked in Browse mode: the mouse passes through them. That is on purpose. There is a better tool for making a graphic respond.

## The Invisible Button

Lay a button of style **transparent** over the graphic. It draws nothing, but it catches clicks. Because the button is a normal button, it has a script. The picture is the *look*; the button is the *behaviour*.

::: {.term}
**New Term.** A **hotspot** is a transparent button laid over a picture.
:::

Because you cannot see a transparent button, MagicDeck draws a blue dashed outline round it whenever you are using any tool but Browse, and when **View > Show Buttons** is on.

## Project: Night Sky

Make a new stack named `Night Sky`. Draw, in this order (the order matters, because later objects are in front):

1. A **Rectangle**: name `Sky`, **Fill colour** `#101a40`, **Line colour** none. Make it nearly as big as the card.
2. An **Oval** about 120 pixels across: name `MoonPicture`, **Fill colour** `#f6f1c8`, **Line colour** `#d8d29a`, **Line width** `2`.
3. Two small ovals for craters, fill `#dcd6a8`, no line.
4. A **Polygon** shaped like a star or a diamond: name `Star`, **Fill colour** `#ffe066`, no line.
5. A **Field**: name `Note`, style **transparent**, **Locked**, **Text colour** `#ffffff`, text `Click the moon.`
6. A **Button**: name `Moon`, style **transparent**. Clear its **Title**, clear **Show title**, and drag it to exactly cover the moon.

Choose any tool but Browse: you should see a blue dashed box around the moon. Open the `Moon` button’s script and type:

```{.python #moon-button}
def mouse_up():
    g.pokes = getattr(g, "pokes", 0) + 1
    Note.text = "You poked the moon %d time%s." % (g.pokes, "" if g.pokes == 1 else "s")
    Star.visible = not Star.visible

def mouse_enter():
    Note.text = "Click the moon."
```

Browse and click the moon. The message counts the pokes; the star flashes. When the pointer comes back to the moon, the note resets.

The special name `g` is a place to keep values while the stack is open; Hour 17 explains it. The line `getattr(g, "pokes", 0)` means “the value of `g.pokes`, or 0 if it has not been set yet.”

::: {.caution}
**Caution.** If clicking does nothing, the transparent button is probably *behind* the oval. Select it, and choose **Objects > Bring to Front**.
:::

::: {.tip}
**Tip.** A hotspot does not have to be a rectangle. For a round moon, a rectangle just covering it works well enough. For an awkward shape, cover it with several hotspots that share one script, or check the pointer’s position in the script: `mouse_up(x, y)` receives where the click was.
:::

## Summary

Graphics are drawn with the Rectangle, Rounded Rectangle, Oval, Line, Polygon, Text and Picture tools. They have no scripts; to make one respond, lay a transparent button over it.

## Workshop

**Quiz**

1. Why can you not click a rectangle directly?
2. What shows you where a transparent button is?
3. How do you finish drawing a polygon?

**Exercises**

1. Add a second hotspot over the star that says `Twinkle!` in the note field when clicked.
2. Draw a house with rectangles and a polygon roof, and make the door a hotspot that shows a message. Use **Send to Back** to put the wall behind the door.

# Hour 10: Backgrounds

::: {.objectives}
**In this hour you will learn:**

* What a background is and why it exists
* How to edit the background and put objects on it
* How fields on a background hold different text on each card
* How to make several backgrounds
:::

## Two Layers

Each card has *two* layers of objects. Nearest the viewer is the card layer. Behind it is the **background**. A background belongs to many cards at once. Any object you put on a background shows on every card that uses it.

::: {.term}
**New Term.** A **background** is a layer of objects, paint and colour shared by all the cards that use it. A card is always on exactly one background.
:::

That is the answer to a question from Hour 4. If every page of a stack should have **Next** and **Prev** buttons, put them on the background once.

When you make a new card with **Edit > New Card**, it uses the same background as the card you were on.

## Editing the Background

Choose **Objects > Edit Background** (**Cmd+B**). The title bar gains the words `- background`, and the card’s own objects disappear, so only the background’s objects remain. Everything you make now goes onto the background. Choose the command again to return to the card.

::: {.note}
**Note.** While you edit the background you can only select, move and change background objects. This stops you from dragging a button off the card and finding that it has become part of the background.
:::

## Fields on a Background Remember Their Text for Each Card

This is the clever part. Suppose a background holds a field `Name`. Card 1 can show *Ada*, card 2 *Grace* and card 3 *Alan*. The field is the same object on all three, so its size, style and script are shared. But the text typed into it is kept **separately for each card**. The same goes for whether a check box is ticked, and for a field’s styled text.

That makes a background the right place for a form: build the form once, then make a card for each person, order or recipe.

## Project: Address Cards

Make a stack called `Rolodex`. Choose **Objects > Background Info…** and set the colour to `#fff6d6` (a pale cream). Then press Cmd+B to edit the background, and make:

| Name | Kind | Settings |
|---|---|---|
| (text) | Text | `Name:` at the left, `Phone:` below it, `Notes:` below that |
| `Name` | field | unlocked, size 18 |
| `Phone` | field | unlocked, size 18 |
| `Notes` | field | unlocked, style **scroll** |
| `Prev` | button | style **system**, Title `◀` |
| `Next` | button | style **system**, Title `▶` |
| `New` | button | style **system**, Title `New card` |
| `Find` | button | style **system**, Title `Find…` |

Give them scripts:

```{.python #rolodex-prev}
def mouse_up():
    prev_card()
```

```{.python #rolodex-next}
def mouse_up():
    next_card()
```

```{.python #rolodex-new}
def mouse_up():
    new_card()
    next_card()
```

```{.python #rolodex-find}
def mouse_up():
    wanted = ask("Find whom?")
    if not wanted:
        return
    for c in cards:
        if wanted.lower() in c.Name.text.lower():
            go(c)
            return
    answer("There is nobody called “%s”." % wanted)
```

Press Cmd+B to leave the background. Browse the stack: you have one card. Type a name and a phone number. Click **New card** and you are on a blank card with the same fields and buttons. Type another person. Make a few more, then try **Find…**.

Look at the **Find** script. `cards` is the list of all cards. `c.Name` is the object named `Name` *as it appears on card `c`*, so `c.Name.text` is the text typed into it on that card. `go(c)` takes a card as well as a name or a number.

## Changing the Background of a Card

Choose **Objects > Card Info…**. There is a **Background** menu listing every background in the stack by number and name. Pick another one and the card now shows that background’s objects. A background with no cards left is discarded automatically.

To make a *new* background, choose **Objects > New Background**. It makes a blank background and a card on it, and takes you there.

## Messages and Backgrounds

Scripts can live on backgrounds, too. In **Objects > Background Info…** click **Script…**. A background’s script handles messages that cards on it do not handle, which is a good place for code shared by every card. Hour 13 shows exactly how messages travel.

## Summary

A background is shared by several cards. Objects you put there appear on all of them, and a background field or check box keeps its own state on each card.

## Workshop

**Quiz**

1. Which command edits the background?
2. If a background field shows *Ada* on card 1, what does it show on a card you have just made?
3. How do you move a card to a different background?

**Exercises**

1. Add a check box `Friend` to the background and watch its state differ from card to card.
2. Make a second background with a different colour and use **Card Info…** to move one card on to it.

# Hour 11: The Paint Layer

::: {.objectives}
**In this hour you will learn:**

* How paint differs from graphics
* How to use the paint tools and their options
* How to move and copy pieces of a painting
* How to paint on the background, and how to clear paint
:::

## Pixels Under Everything

Besides objects, every card and every background has a **paint layer**: a transparent picture the size of the card, made of pixels. The layers stack up, from the back:

1. The background’s colour
2. The background’s paint
3. The background’s objects
4. The card’s paint
5. The card’s objects

So paint is always *behind* buttons, fields and graphics on the same layer, and the card’s paint is in front of the background’s objects.

::: {.note}
**Note.** Paint is saved in the stack as a PNG picture. A card with no painting costs nothing. Paint cannot be clicked: to make a painted shape respond, put a transparent button over it, exactly as in Hour 9.
:::

## The Paint Tools

The lower half of the Tools palette:

| Tool | What it does |
|---|---|
| **Pencil** | Draws a one-pixel line, whatever the brush size |
| **Brush** | Draws with a round brush of the chosen size |
| **Eraser** | Rubs paint out (it is three times as wide as the brush, at least six pixels) |
| **Spray Can** | Scatters dots |
| **Fill** | Pours the colour into the area you click, up to the nearest different colour |
| **Line** | Draws a straight line from where you press to where you let go |
| **Rectangle** | A rectangle outline, or filled if **Fill shapes** is ticked |
| **Oval** | The same, for ovals |
| **Select Pixels** | Selects a box of pixels to move, copy or clear |

Under the tools are the paint options:

* the **colour swatch** and **Colour…** button choose the paint colour;
* the **size** menu picks a brush size from 1 to 16 pixels (it is also the line width for shapes);
* **Fill shapes** makes the Rectangle and Oval tools fill their shapes with the colour.

Hold **Shift** while you drag with the Line tool to keep the line at a multiple of 45 degrees, or with Rectangle and Oval to make a perfect square or circle.

Each stroke, fill or shape is one undo step.

::: {.note}
**Note.** **Fill** looks only at the paint layer you are painting on. It does not see buttons, graphics or the other layer’s paint, so a fill can leak across an area that looks closed because the “wall” is an object or lies on the other layer.
:::

## Select Pixels

Choose **Select Pixels** and drag a box. A dashed outline shows the selection.

* Drag *inside* the box to move the pixels. They leave a hole behind and land where you drop them.
* **Delete** clears the selected pixels.
* **Cmd+C**, **Cmd+X** and **Cmd+V** copy, cut and paste pixels. A pasted piece appears a little down and to the right of the selection and can be moved straight away.
* **Cmd+A** selects the whole layer.
* Click outside the box, or press Escape, to drop the selection.

## Background Paint, Clearing Paint

If you have used **Edit Background** (Cmd+B), the paint tools draw on the *background’s* paint layer. Otherwise they draw on the card’s. **Objects > Clear Paint Layer** wipes whichever layer you are on. A script can do the same with `card.clear_paint()` or `bg.clear_paint()`.

## Project: Doodle Pad

Make a stack `Doodle`. Choose the **Brush** tool, a size of `8`, and a colour. Draw a sun in yellow with the **Oval** tool and **Fill shapes**, and a green hill with a big filled oval partly off the bottom edge. Use the **Pencil** to write your name.

Now make a button named `Clear`, titled `Clear`, with a script:

```{.python #doodle-clear}
def mouse_up():
    if answer("Rub it all out?", "No", "Yes") == "Yes":
        card.clear_paint()
```

Browse and press **Clear**.

::: {.caution}
**Caution.** A script’s `card.clear_paint()` cannot be undone, which is why this one asks first. The menu command **Objects > Clear Paint Layer** *can* be undone with **Cmd+Z**.
:::

## Summary

Every card and background has a paint layer of pixels that sits behind that layer’s objects. The paint tools draw, fill, erase and move pixels, and one script line can clear a layer.

## Workshop

**Quiz**

1. Why can a painted shape not be clicked directly?
2. What does **Fill shapes** do?
3. How do you paint on the background instead of the card?

**Exercises**

1. Paint a button-shaped rectangle, then put a transparent button over it that plays a message when clicked.
2. Copy a piece of painting with **Select Pixels**, **Cmd+C** and **Cmd+V**, then move the copy somewhere else.

# Hour 12: Fonts, Styled Text and Icons

::: {.objectives}
**In this hour you will learn:**

* How to choose fonts, sizes and colours
* How to style *part* of the text in a field
* How to put a picture on a button
:::

## Fonts

Buttons, fields and text objects have a **Font**, a **Text size** and **Bold**, **Italic** and **Underline** switches. In the Info dialog the font row has a **Choose…** button that opens the standard font dialog; **Default** goes back to the theme’s own font. Any font installed on your computer will do, but a stack that is opened on another computer will fall back to a different font if yours is missing there.

The **Text** menu is a faster route for the selected objects. Select a button, field or text object (or several) and use:

| Command | Effect |
|---|---|
| **Font…** | Choose a font, size and style |
| **Size** | A menu of sizes from 9 to 48 |
| **Bigger** / **Smaller** | Two pixels bigger or smaller |
| **Colour…** | The text colour |
| **Bold**, **Italic**, **Underline** | Switch on or off (Cmd+Shift+B, I, U) |
| **Align Left**, **Center**, **Right** | For fields and text objects |
| **Plain Text** | Remove the styling |

## Styling Part of a Field

A *field* can mix styles. Make a field, click **Browse**, click in the field, type a sentence, then **select some words with the mouse** and choose **Text > Bold** (or Cmd+Shift+B), or a different size, or a colour. Only the selected words change.

::: {.note}
**Note.** The menu bar takes the keyboard’s attention away from the field, which ends your editing. MagicDeck remembers the text you had selected, so the command still applies to it. Look at the field afterwards and you will see the words styled.
:::

The field’s own Info settings are the *base* look. Styled stretches override the base wherever they apply. **Plain Text** from the Text menu, with a stretch selected, takes the styling off it.

A script can style a stretch of characters, counting from 0:

```{.python #card-style}
def open_card():
    Message.style_range(0, 5, bold=True, size=30, fore="#c02020")
```

The options are `font`, `size`, `bold`, `italic`, `underline` and `fore` (a colour). A value of `None` goes back to the field’s own setting. `Message.plain()` removes all the styling, and `Message.runs` shows what is there.

## Styled Text on a Background

A field on a background keeps its styling *per card*, just as it keeps its text. Cards that share a field can each have their own bold words.

## Icons on Buttons

A button can show a picture. In the Button Info dialog click **Choose Icon…** and pick a small PNG or GIF. The **Icon position** menu chooses:

| Position | Result |
|---|---|
| **left** | The picture beside the title (title to the right of it) |
| **above** | The picture above the title |
| **only** | The picture alone, with no title |

Pictures bigger than the button are shrunk to fit. **Remove Icon** takes the picture away. From a script, `Button.icon = "/path/to/star.png"` loads a picture from a file, and `Button.icon = ""` removes it.

::: {.tip}
**Tip.** For a picture-only button, you can also set **Icon position** to `only`, or untick **Show title**. If you want clickable regions on a *painting*, use a transparent button, not an icon (Hour 9).
:::

## Project: Birthday Card

Make a stack `Birthday`. Put on the card:

* A **Text** object, Font `Times`, size `48`, bold, colour `#c02020`, saying `Happy Birthday!` (make its box wide enough).
* A locked **Field** named `Message`, style **transparent**, size `18`, with the text `Many happy returns of the day. May all your stacks run first time.`
* A **Button** with an icon of your choice, Icon position `left`, Title `Open me`.

Give the card this script (**Objects > Card Info… > Script…**):

```{.python #birthday-card}
def open_card():
    Message.style_range(0, 4, bold=True, fore="#c02020")
    Message.style_range(5, 10, italic=True, size=24)
```

Browse. The words “Many” and “happy” are styled differently. Try the same in the Message Box with `Message.style_range(11, 18, underline=True)`.

## Summary

Fonts, sizes and styles are settings on buttons, fields and text objects; fields can also style stretches of their text; buttons can carry pictures.

## Workshop

**Quiz**

1. How do you style only some of the words in a field?
2. What are the three icon positions?
3. What does `Message.plain()` do?

**Exercises**

1. Make a field whose first word is big and red and the rest ordinary, using only the mouse and the Text menu.
2. Use `me.font = "Courier"` in a button script to change its own font when it is clicked.
