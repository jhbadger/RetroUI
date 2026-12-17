---
title: "Learn MagicDeck in 24 Hours"
subtitle: "Build stacks of cards with buttons, pictures and Python scripts — no experience necessary"
author: "Retro Press"
rights: "Unofficial tutorial for the RetroUI project"
lang: en-US
date: 2026-12-17
identifier: retroui-magicdeck-24h
---

# Introduction {.unnumbered}

Welcome to *Learn MagicDeck in 24 Hours*.

If you remember HyperCard, you already know what this book is about: a deck of cards on which you can put buttons, text fields and pictures, and then make them *do* things. If you have never heard of HyperCard, here is the short version. You make a little window that looks like a card. You paint on it, or drop a button on it, or type some text into it. You make a second card, and you give the first card’s button a few lines of script that say “go to the next card when somebody clicks me.” A handful of cards like that is a *stack*, and a stack can be a slide show, a quiz, an address book, a game or a tiny encyclopedia.

You do not need to be a programmer. You need a computer, about twenty-four hours (spread over as many days or as few weekends as you like), and a willingness to click on things and see what happens.

## What Is MagicDeck?

**RetroUI** is a Python framework that draws windows, menus, buttons and scroll bars in the style of classic computer systems: the Macintosh System 6, Windows 3.1 and 95, Motif, NeXTSTEP, the Amiga Workbench and more. **MagicDeck** is one of the programs that ships with it: a HyperCard-style stack builder. Everything you make with it lives in a single file with the extension `.deck`.

A MagicDeck stack is made of a few simple things:

* **Cards.** The pages of the stack. You look at one card at a time.
* **Backgrounds.** A card’s background is shared with the other cards that use it, so a button or a picture you put on the background appears on all of them.
* **Objects.** The things you put on cards and backgrounds: *buttons* (nine styles, including invisible ones), *fields* for text, and *graphics* such as rectangles, ovals, polygons, text and pictures.
* **Paint.** Every card and every background also has a bitmap layer you can draw on with a pencil, brush, spray can and the rest.
* **Scripts.** Short pieces of Python attached to an object, a card, a background or the stack itself. They say what happens when somebody clicks, types, arrives on a card, or when a timer goes off.

Scripts in MagicDeck are ordinary Python, but they are written so that you rarely need the harder parts of the language. There are no classes and no `self`. A script is a few plain functions, and the other objects on the card are simply names you can use:

```{.python #intro-script}
def mouse_up():
    Count.value += 1
    if Count.value >= 10:
        answer("That's plenty!")
        go("Home")
```

Read that aloud: *when the button is clicked, add one to the field called Count; if it has reached ten, say “That’s plenty!” and go to the card called Home.* That is the whole idea. The rest of the book is about what you can put in the blanks.

## Who Should Read This Book

This book assumes:

* You can use a mouse, open and save files, and run a program on your computer.
* You have RetroUI installed, with Python 3 and Tkinter (Tk 8.6 or later, so that pictures in PNG and GIF format work).
* You have never written a program, *or* you have written a few and want a quick way to give them a friendly face.

If you already know Python, skim the first few hours and slow down at Part III, which covers how messages travel from object to card to background to stack, and Part IV, which covers the debugger.

## How This Book Is Organized

The book is divided into four parts of six hours each.

**Part I, “Getting Started,”** introduces MagicDeck, its windows, and the cycle of making a stack, scripting it, browsing it and saving it. You will also learn to select, move, resize and describe objects.

**Part II, “The Objects,”** goes through the things you put on cards one kind at a time: buttons, fields, graphics, backgrounds, paint, and styled text. By the end you will have built a pizza order form, a temperature converter, a night sky with a clickable moon, an address book, a doodle pad and a greeting card.

**Part III, “Making It Respond,”** is about scripts: how messages travel, how to read and change objects, how to move between cards, how to react to the mouse and the keyboard, how to use timers and remember things, and how to talk to the user.

**Part IV, “Polish and Ship,”** covers finding bugs with the debugger, visual effects, sounds, tidying with the Layout menu, managing big stacks with the Card Sorter and Find, what a `.deck` file really contains, and a final project that uses everything: a small adventure game.

## Conventions Used in This Book

Each hour begins with a list of what you will learn and ends with a Workshop: a short quiz and some exercises. The answers to the quizzes are in Appendix A.

Menu commands are written like this: **File > Save As**. Keyboard shortcuts use **Cmd** for the Command key on a Mac; on other systems read it as **Ctrl**. Things you type, and all code, appear in a `monospaced font`. Longer scripts are set apart:

```python
def mouse_up():
    Greeting.text = "Hello!"
```

Special boxes call out extra information:

::: {.note}
**Note.** A Note is a side remark that is interesting but not essential.
:::

::: {.tip}
**Tip.** A Tip is a shortcut or a better way to do something.
:::

::: {.caution}
**Caution.** A Caution warns you about a mistake that people make so often that it deserves its own box.
:::

::: {.term}
**New Term.** The first time an important word appears, it is set in *italics* and explained in a box like this one.
:::

::: {.dodont}
**DO** save your work often.\
**DON’T** run stacks from people you do not trust. Their scripts can do anything you can.
:::

Finally, the book uses the word **click** to mean press and release the mouse button, and **drag** to mean press, move and release.

## What You Need

Start MagicDeck from the RetroUI folder with:

```
python3 demo_magicdeck.py
```

You can add the name of a theme to change its look (`python3 demo_magicdeck.py system6`), and the name of a stack file to open it (`python3 demo_magicdeck.py Hello.deck`). MagicDeck also appears in the RetroUI desktop’s list of programs. Everything in this book works in every theme; the theme changes how windows, menus and a few kinds of button are drawn, not what they do.

When MagicDeck starts you are looking at a ready-made stack called **Welcome**. Hour 1 takes you through it.

::: {.tip}
**Tip.** Every script in this book is short enough to type in. If you would rather not, the Welcome stack contains working examples of most of the ideas here, and you can open any of its scripts to see how it is done (Hour 6 shows how).
:::

Ready? Turn the page and start the clock.

# PART I: Getting Started {.part}

Six hours to get comfortable. By the end of Part I you will have made a stack from nothing, given it a script, saved it, linked several cards together and learned how to arrange the objects on a card.

# Hour 1: Meet MagicDeck

::: {.objectives}
**In this hour you will learn:**

* What a stack, a card and an object are
* How to browse a stack with the Browse tool
* How to move around with buttons and the Go menu
:::

## Stacks of Cards

Think of a box of index cards. Each card has something written or drawn on it. You can look at one card at a time, flip to the next, or jump to one by name. A **stack** is that box. MagicDeck keeps a whole stack in one `.deck` file.

::: {.term}
**New Term.** A **stack** is a file containing cards. A **card** is one screenful. A **background** is a layer shared by several cards. An **object** is a button, field or graphic placed on a card or background.
:::

The window you see when MagicDeck starts *is* the current card. Look at its title bar:

```
MagicDeck - Welcome (card 1 of 6)
```

It names the stack, and tells you where you are in it. If the title ends with a small dot (•), the stack has changes you have not saved yet.

## The Welcome Tour

The first card is called **Home**. It has a title, a list of buttons, and a small box that counts how many times you have been here.

Make sure the pointer is the ordinary arrow and click the button labelled **Counter**. The card changes with a push effect to a second card. This is **browsing**: using a stack the way its author meant you to.

Visit each card in turn using the buttons on the Home card, and play with what you find:

| Card | What to try |
|---|---|
| **Counter** | Click **Count up** a few times. Click **Reset**. After ten clicks a dialog asks whether you want to go back to the start. |
| **Moon** | Click the moon. A chime plays, a message appears, and the little star blinks on and off. There is no button *drawn* on the moon; you will see how it works in Hour 9. |
| **Choices** | Tick **Bold** and **Shout**. Pick **Red**, **Green** or **Blue**. Click inside the big text field and type: you can edit text in a field that is not locked. |
| **Scribbles** | A gallery of graphics: rectangle, rounded rectangle, oval, polygon, arrow, and a wiggly line. |
| **Paint** | A picture drawn on the card’s paint layer, with a button that clears *your* painting. (You will be painting in Hour 11.) |

On every card except Home you will find a strip of three buttons along the bottom: **◀ Back**, **Home** and **Next ▶**. Use **Next** to flip through all the cards. After the last card, **Next** wraps round to the first.

::: {.note}
**Note.** The strip along the bottom is not copied onto each card. It lives on the *background* that those five cards share. Hour 10 is all about backgrounds.
:::

## Moving Around

The buttons are not the only way to move. The **Go** menu has everything:

| Menu item | Keys | Where it takes you |
|---|---|---|
| Back | Cmd+Left | The card you were on before this one |
| First | Cmd+1 | The first card |
| Previous | Cmd+2 | The card before this one |
| Next | Cmd+3 | The card after this one |
| Last | Cmd+4 | The last card |
| Go to Card… | Cmd+G | Any card, by name or by number |

Try **Go > Go to Card…**, type `Moon` and press Return. Then try the number `2`, which is the same card, since the Home card is number 1.

::: {.tip}
**Tip.** **Back** remembers where you have really been, not where the cards are in order. If you jump from Home to Paint and press **Back**, you return to Home.
:::

## Other Themes

MagicDeck draws windows and menus with whatever RetroUI theme is current. Open the **Theme** menu at the right of the menu bar and pick one. The window changes at once. Notice that the **Next ▶** and **Back** buttons change their look too, because their *style* is “system,” which means “draw me the way the current theme draws buttons.” The round and shadowed buttons on the Home card stay as they are, because their styles describe their own look. You will meet all nine button styles in Hour 7.

## Summary

You have met stacks, cards, backgrounds and objects, and browsed a ready-made stack with buttons and the **Go** menu. You know the title bar tells you where you are.

## Workshop

**Quiz**

1. What do you call a file full of cards?
2. How do you jump to a card called `Paint`?
3. What does **Back** do?

**Exercises**

1. Visit every card in the Welcome stack, then watch the little counter on the Home card. What makes it go up?
2. Switch themes three times. Which objects change their look, and which stay the same?

# Hour 2: A Tour of the MagicDeck Windows

::: {.objectives}
**In this hour you will learn:**

* What the menu bar offers
* What the Tools palette is for
* What the other windows are, and when to open them
:::

## The Card Window

The main window is exactly the size of the card, and it cannot be resized. (You can change the card’s size for the whole stack: that is in Hour 5.) Its menu bar has these menus:

| Menu | What it is for |
|---|---|
| **File** | New, open and save stacks; Stack Info; Sounds |
| **Edit** | Undo and redo; cut, copy and paste objects; Find; making, copying and deleting cards |
| **Go** | Moving between cards |
| **Tools** | Choosing a tool |
| **Objects** | Info and scripts for the selected object, card and background; making new objects; Edit Background |
| **Debug** | Breakpoints and error handling for scripts |
| **Text** | Fonts, sizes, colours and styles for text |
| **Layout** | Lining up and spacing out several objects |
| **View** | Showing the other windows; hidden buttons; the grid |
| **Theme** | Changing the look of the whole program |

You will use every one of these before you finish the book. Today we only name them.

## The Tools Palette

Choose **View > Tools** if you cannot see a narrow window titled **Tools**. It is a grid of small pictures in two columns, in two sections.

The upper section holds the **object tools**:

| Tool | Use it to |
|---|---|
| **Browse** (the hand) | Use the stack: click buttons, type in fields |
| **Select** (the arrow) | Pick up, move, resize and describe objects |
| **Button** | Make a button |
| **Field** | Make a text field |
| **Rectangle**, **Rounded Rectangle**, **Oval**, **Line**, **Polygon** | Draw shapes |
| **Text** | Put a line or two of text on the card |
| **Picture** | Put a PNG or GIF picture on the card |

The lower section holds the **paint tools**, which draw pixels instead of objects: **Pencil**, **Brush**, **Eraser**, **Spray Can**, **Fill**, **Line**, **Rectangle**, **Oval** and **Select Pixels**. Under them are the paint options: a colour swatch and **Colour…** button, a brush size menu, and a **Fill shapes** box.

::: {.term}
**New Term.** A **tool** decides what the mouse does on the card. With **Browse** the mouse *uses* the stack. With any other tool it *changes* the stack.
:::

Whenever the pointer is not the Browse hand, you are editing. A good habit is to finish an editing session by clicking the **Browse** tool to see how your stack really behaves.

## The Message Box

Press **Cmd+M** (or choose **View > Message Box**). A small window opens with a place to type at the bottom. This is the **Message Box**, and it runs Python *as if it were a script on the current card*. Try:

```
1 + 1
```

and press Return. The answer appears above. Try these too:

```
card.name
stack.name
card.number
stack.count
go("Moon")
```

The last one goes to the Moon card, just as if a script had done it. The Message Box is the quickest way to try out an idea and the first place to look when something is not working. The up and down arrows recall what you typed earlier. When a script calls `print()`, the text appears here too.

## The Other Windows

Four more windows appear only when you ask for them. You will use each one later:

| Window | How to open it | What it is |
|---|---|---|
| **Card Sorter** | View > Card Sorter, or Cmd+K | Small pictures of every card, for reordering and copying (Hour 22) |
| **Find** | Edit > Find, or Cmd+F | Search every card, field and script (Hour 22) |
| **Sounds** | File > Sounds… | The sounds kept in the stack (Hour 21) |
| **Debugger** | Appears when a script stops | Variables, call stack and stepping (Hours 19 and 20) |

There is also a window for each script you edit. We will meet it in Hour 3.

## Summary

You can now name the parts of the screen: the card window and its menus, the Tools palette with its object and paint tools, and the Message Box for trying things out.

## Workshop

**Quiz**

1. Which tool do you choose to use a stack, rather than change it?
2. What does the Message Box do?
3. Where do you find the paint tools?

**Exercises**

1. Open the Message Box and ask for `card.name`. Move to another card (with the Go menu), and ask again.
2. Try each of the tools on the Welcome stack’s Paint card. Then press **Cmd+Z** until the card is as it was. (You will be told in Hour 5 how many steps you can undo.)

# Hour 3: Your First Stack

::: {.objectives}
**In this hour you will learn:**

* How to start a new stack
* How to put a button and a field on a card
* How to write and run your first script
:::

## The Plan

We will build a stack called **Hello**. It has one card with a button and a text field. Click the button and the field says hello.

## Step 1: A New Stack

Choose **File > New Stack** (**Cmd+Shift+N**). You get a blank white card, 640 by 400 pixels, with the Browse tool selected. The title bar says `MagicDeck - Untitled (card 1 of 1)`.

Choose **File > Stack Info…** and change **Name** to `Hello`. Leave the card size alone. Click **OK**.

## Step 2: Make a Button

Click the **Button** tool in the Tools palette, then **drag** a rectangle on the card, near the middle. Let go. You have a button, with the Select tool chosen for you and the new button selected (little black squares, called *handles*, are around it).

If you would rather not drag, **double-click** the Button tool in the palette and MagicDeck drops one in the middle of the card. Or drag the tool *off the palette and onto the card*: the button lands where you let go.

Now double-click the button, or choose **Objects > Object Info…** (**Cmd+I**). The **Button Info** dialog lists everything about the button. Change:

| Setting | Value |
|---|---|
| Name | `Hello` |
| Title | `Say hello` |

Leave the rest alone and click **OK**.

::: {.term}
**New Term.** An object’s **name** is the word your scripts use for it. A name is made of letters, digits and underscores, and cannot start with a digit. The **title** of a button is just the words printed on it.
:::

## Step 3: Make a Field

Choose the **Field** tool and drag out a wide, short box under the button. Open its Info (double-click it). Set:

| Setting | Value |
|---|---|
| Name | `Greeting` |
| Locked (can’t be typed in) | ticked |
| Text size | `24` |
| Align | `center` |

Click **OK**. A *locked* field cannot be typed into. We want it only to display what the script puts there.

## Step 4: Write the Script

Select the button, then choose **Objects > Edit Script…** (**Cmd+E**). A script editor window opens. It is empty. Type:

```{.python #hello-button}
def mouse_up():
    Greeting.text = "Hello, world!"
```

Press **Cmd+S**, or click **OK**, to save the script.

Read it aloud: *when the mouse button is released on this button (that is `mouse_up`), put “Hello, world!” into the text of the field called Greeting.*

::: {.note}
**Note.** In MagicDeck a **script** is a list of *handlers*. A handler is a function named for a *message*. When somebody clicks a button, MagicDeck sends the button the message `mouse_up`, and if the button’s script has a handler called `mouse_up`, it runs. There is much more about messages in Hour 13.
:::

## Step 5: Try It

Click the **Browse** tool (the hand). Click **Say hello**. The field fills with greeting. You have made your first script.

::: {.caution}
**Caution.** If a dialog titled **Script Error** appears with a message such as `NameError: name 'Greting' is not defined`, you have a typo in a name. Read the message, click **Edit Script**, and fix the spelling. The script editor puts the cursor on the line where the problem is.
:::

## Step 6: Ask a Question

Instead of a fixed greeting, let’s ask for the user’s name. Open the button’s script again (**Cmd+E** with the button selected, or right-click the button and choose **Script…**) and change it to:

```{.python #hello-ask}
def mouse_up():
    name = ask("What is your name?")
    if name:
        Greeting.text = "Hello, %s!" % name
    else:
        Greeting.text = "Hello, stranger!"
```

`ask()` shows a box with a place to type and returns what was typed, or `None` if the person cancelled. In Python an empty answer and `None` both count as false, so the `else` branch covers them.

Press **Cmd+S**, choose Browse, and click again.

## Step 7: Save It

Choose **File > Save As…**, call it `Hello.deck` and save it somewhere you will find it. The dot in the title bar disappears. You can quit and open it again later with **File > Open Stack…**.

## Summary

You made a stack, put two objects on a card, gave one of them a name and a script, and ran it. The pattern *make, name, script, browse* will not change for the rest of the book.

## Workshop

**Quiz**

1. What message is sent to a button when it is clicked?
2. Why did we lock the field?
3. What does `ask()` return if the person clicks Cancel?

**Exercises**

1. Add a second button called `Clear` that sets `Greeting.text` to an empty string (`""`).
2. Change the script so the greeting is in capitals: `("Hello, %s!" % name).upper()`.

# Hour 4: Cards and Navigation

::: {.objectives}
**In this hour you will learn:**

* How to make, name, copy and delete cards
* How to write buttons that move between cards
* How card numbers and names work
:::

## The Plan

We will make a three-page stack called **Pages**, with buttons that move among the cards.

## Step 1: Three Cards

Choose **File > New Stack**. Choose the **Text** tool and drag a wide, short box near the top of the card. A box asks what the text should say: type `Page one`. Open the text object’s Info and set **Text size** to `32`.

Now choose **Edit > New Card** (**Cmd+N**). A new, empty card appears *after* the current one, and you are taken to it. The title bar now says *card 2 of 2*. Put `Page two` on it in the same way (drag a box, then type the words), then make a third card with `Page three`.

## Step 2: Name the Cards

Go to the first card (**Cmd+1**). Choose **Objects > Card Info…**. Type `First` as the **Name** and click **OK**. Name the second card `Second` and the third card `Third`.

::: {.note}
**Note.** A card’s name is what `go("Second")` finds. A card can also be found by its number, which counts from 1. Names ignore capitals: `go("second")` works too. Cards may be unnamed; they still have numbers.
:::

## Step 3: Buttons That Go Somewhere

On the first card make a button with the Info settings Name `Next`, Title `Next ▶`. Edit its script:

```{.python #pages-next}
def mouse_up():
    go("Second")
```

The function `go()` takes a card name or number, and also `"next"`, `"prev"`, `"first"` and `"last"`. These next buttons do the same job, and they do not break if you rename or reorder cards:

```{.python #pages-next-relative}
def mouse_up():
    go("next")
```

or, shorter still, the command made for the job:

```python
def mouse_up():
    next_card()
```

Use whichever you like. Make a **Next ▶** button on the second card too, and a **◀ Prev** button on the second and third cards with:

```{.python #pages-prev}
def mouse_up():
    prev_card()
```

On the last card make a button **Start over** with:

```{.python #pages-start}
def mouse_up():
    go("First")
```

Choose Browse and click your way through the pages.

::: {.tip}
**Tip.** Rather than making three sets of buttons, make the buttons once on the *background*. Hour 10 shows how, and it saves a lot of work.
:::

## Step 4: Copying and Deleting Cards

If you want another card like the one you are on, choose **Edit > Duplicate Card**. It copies everything: the objects, the paint and the script, and puts the copy after the current card with `copy` added to its name. **Edit > Delete Card** asks first, then removes the current card. You cannot delete the only card in a stack. **Edit > Undo** brings a deleted card back.

## Step 5: Back

Go to the third card, then press **Cmd+1** to jump to the first, then **Cmd+Left** (**Go > Back**). You return to the third. MagicDeck keeps a trail of the last fifty cards you visited. A script can use that trail too:

```{.python #pages-back}
def mouse_up():
    back()
```

## Step 6: Going to a Card by Hand

Choose **Go > Go to Card…** and type a name or a number. If there is no such card you are told so. In a script, asking for a card that does not exist is an error, not a silent failure, so you will find typos quickly.

## Summary

You can make, name, copy and delete cards, and move among them with `go()`, `next_card()`, `prev_card()` and `back()`.

## Workshop

**Quiz**

1. What number does the first card have?
2. What is the difference between `go("next")` and `go(2)`?
3. What happens if you press **Next** on the last card?

**Exercises**

1. Add a fourth card and wire it into the chain of buttons.
2. Make a button on the last card that jumps to a *random* card. (Hint: `go(random.randint(1, stack.count))`. The modules `random`, `math` and `time` are already available in every script.)

# Hour 5: Saving, Opening and Sharing

::: {.objectives}
**In this hour you will learn:**

* How stacks are saved, and what the dot in the title means
* How undo works
* What happens when you open a stack that contains scripts
* How to change the size of the cards
:::

## What Gets Saved

A stack is saved as one file with the extension `.deck`. Everything is in it: the cards, backgrounds and objects; the text typed into fields; every script; the paint layers; pictures and sounds. There is nothing else to keep track of. If you email the file to a friend, they have the whole stack.

The file is plain text (in a format called JSON), so it is safe to keep in a version-control system, and Hour 23 shows you what is inside.

**File > Save** (**Cmd+S**) saves to the file the stack came from. A brand-new stack has no file yet, so **Save** asks you to choose one. **File > Save As…** (**Cmd+Shift+S**) always asks. When the stack has unsaved changes, a dot (•) follows the title in the window’s title bar, and quitting or opening another stack asks whether to save.

::: {.note}
**Note.** Typing into a field counts as a change, because the text is part of the stack. So does anything a script changes in a stack that has been saved. A stack that keeps a visit counter or a score in a field will ask to be saved every time.
:::

## Undo

**Edit > Undo** (**Cmd+Z**) and **Redo** (**Cmd+Shift+Z**) go back and forward through your *edits*: moving and resizing objects, making and deleting objects and cards, changing Info, painting strokes, editing scripts, replacing text. They keep the last forty steps. Undo does not undo browsing: clicking a button that changes a field is the stack doing its job, not an edit.

::: {.caution}
**Caution.** Undo restores a snapshot of the whole stack, so it also brings back the text in fields and paint as they were. If you typed in a field and then undo an edit made earlier, the text you typed may go too.
:::

## Opening Stacks, and Trusting Them

A script is a Python program, and Python programs can do anything you can do. They can read your files, change them and delete them. For that reason MagicDeck is careful with stacks it has not seen before.

When you open a stack that contains scripts, a dialog appears:

> “Mystack” contains scripts. Scripts are Python programs: they can do anything you can, such as read or delete your files. Only run them if you trust where this stack came from.

You get three choices:

* **Cancel.** Don’t open the stack.
* **Browse Without Scripts.** Open it with scripts switched off. You can look at all the cards and edit them, but no script runs.
* **Run Scripts.** Open it normally. MagicDeck remembers that you trusted *these exact scripts*; the question is not asked again unless a script changes.

Stacks you save yourself are trusted automatically, since you wrote them. You can switch scripts off and on at any time with **View > Scripts Enabled**. The title bar says *scripts off* when they are off.

::: {.dodont}
**DO** open stacks from strangers with **Browse Without Scripts** first, and read their scripts (Hour 6 shows how) before running them.\
**DON’T** click **Run Scripts** on a stack just because it looks friendly.
:::

## Stack Info and Card Size

Choose **File > Stack Info…**. You can change:

| Setting | Meaning |
|---|---|
| **Name** | The stack’s name, shown in the title bar |
| **Card width** and **Card height** | The size of every card, from 160 × 120 up to 1600 × 1200 pixels |
| **Script…** | The stack’s own script (Hour 13) |

Some classic sizes: 512 × 342 (the original Macintosh screen), 640 × 400, 640 × 480, 800 × 600 and 1024 × 768. If you make cards smaller, objects that fall outside the new edge are cut off, not deleted: make the cards big enough again and they come back. Paint is different. Paint layers are trimmed to match, and the pixels beyond the new edge are lost, so undo (**Cmd+Z**) if you shrink the cards by mistake.

## Opening and Sharing

Choose **File > Open Stack…**, or start MagicDeck with the file name:

```
python3 demo_magicdeck.py Hello.deck
```

On a Mac, a MagicDeck application made with `--build-app` opens `.deck` files that you drop on its icon. The RetroUI desktop opens `.deck` files with MagicDeck when you double-click them.

To share a stack, send the `.deck` file. Anything it uses (pictures, sounds) is already inside.

## Summary

Stacks are single files. The title bar shows unsaved changes. Undo keeps forty edit steps. Stacks with scripts ask before running them.

## Workshop

**Quiz**

1. What does the dot in the title bar mean?
2. What do you get if you choose **Browse Without Scripts**?
3. What is the smallest card size you can choose?

**Exercises**

1. Save your **Pages** stack. Quit MagicDeck. Start it again with the file name on the command line.
2. In **Hello**, make the card 512 × 342 and see where the objects land.

# Hour 6: Selecting, Moving and Describing Objects

::: {.objectives}
**In this hour you will learn:**

* How to select, move, resize, copy and delete objects
* How the Info dialog describes an object
* How to read and edit scripts of what is already there
:::

## The Select Tool

Choose the **Select** tool (the arrow). Now the mouse changes things instead of using them.

| To… | Do this |
|---|---|
| Select an object | Click it |
| Select several | Shift-click each, or drag a box round them |
| Move | Drag the object |
| Resize | Drag one of the eight black handles |
| Nudge | Arrow keys (one pixel; hold Shift for eight) |
| Delete | Press Delete or Backspace |
| See what it is | Double-click, or **Objects > Object Info…** (Cmd+I) |
| Open the script | **Objects > Edit Script…** (Cmd+E) |
| Cut, copy, paste | **Edit** menu (Cmd+X, Cmd+C, Cmd+V) |
| Make a twin | **Edit > Duplicate** (Cmd+D) |

Objects *snap to an eight-pixel grid* as you move and resize them, so things line up without any effort. If you want to place something exactly, choose **View > Snap to Grid** to switch snapping off, or use the arrow keys.

Pasting puts a copy sixteen pixels down and to the right of the original, and the next paste steps further, so you can see them.

::: {.tip}
**Tip.** **Duplicate** is the quickest way to make a row of similar buttons: make one, set it up, press Cmd+D, drag the copy into place, and repeat.
:::

## In Front and Behind

Objects overlap in the order they were made: the newest is on top. **Objects > Bring to Front** and **Send to Back** change that. This matters when objects overlap, and especially for invisible buttons laid over pictures (Hour 9): the button must be in front to receive the click.

## The Right-Click Menu

Right-click an object for a menu with **Info…**, **Script…**, **Cut**, **Copy**, **Duplicate**, **Delete**, **Bring to Front** and **Send to Back**. Right-click an empty part of the card for **Paste**, **Card Info…** and **Card Script…**.

## What the Info Dialog Says

Double-click a button and read the dialog from top to bottom: its name, its title, its style, whether it shows its title and is enabled, whether it is ticked, a font and colours, and finally its **Left**, **Top**, **Width** and **Height** in pixels. A field’s dialog has its text and whether it is locked. A graphic’s has colours and a line width. Everything that the dialog shows can also be read and set from scripts, as you will see in Hour 14.

The buttons along the bottom depend on the object. A button or field has **Script…**; a button has **Choose Icon…**; a picture has **Change Picture…**.

### Names

A name must be a valid Python name that nothing else uses on the card, so `Count`, `Total2` and `Pay_button` are fine, while `2nd`, `my button` and `go` are not. MagicDeck tells you when a name will not do. Two objects on the same card (including its background) cannot share a name. Some words are *reserved* because scripts already use them: `me`, `target`, `card`, `bg`, `stack`, `cards`, `store`, `g`, and the names of every command such as `go`, `play`, `answer` and `effect`.

## Seeing the Invisible

Objects can be hidden (clear **Visible** in Info, or `me.hide()` in a script). With any tool except Browse, hidden objects show as grey dashed boxes, and *transparent buttons*, which are invisible even when visible, show as blue dashed boxes. To see those boxes while browsing, turn on **View > Show Buttons**.

## Looking at a Script You Did Not Write

Go to the Welcome stack’s **Counter** card. Choose the Select tool and double-click the **Count up** button, then click **Script…**. You will see:

```{.python #counter-script}
def mouse_up():
    play("click")
    Count.value += 1
    if Count.value == 10:
        answer("Ten already!  Time for a break?", "Not yet", "Go home")
        if answer("Back to the start?", "No", "Yes") == "Yes":
            go("Home")
```

Reading other people’s scripts is the best way to learn. Do it all the time. Close the script window with **Cancel** if you have not changed anything.

## Summary

You can select, move, resize, copy and delete objects; the Info dialog describes each one; names follow Python’s rules; and every script can be opened and read.

## Workshop

**Quiz**

1. How do you select three objects at once?
2. Why would you send an object to the back?
3. What does **View > Show Buttons** do?

**Exercises**

1. In **Hello**, make the greeting field wider with the handles, then use the arrow keys to nudge it one pixel at a time.
2. Open the scripts of three different objects in the Welcome stack, and in each one find the name of the message it handles.
