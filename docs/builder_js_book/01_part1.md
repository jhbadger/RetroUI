---
title: "Learn RetroUI Builder in 24 Hours: The JavaScript Edition"
subtitle: "Draw windows and write the JavaScript behind them, in your browser — no experience necessary"
author: "Retro Press"
rights: "Unofficial tutorial for the RetroUI project"
lang: en-US
date: 2026-12-25
identifier: retroui-builder-24h-javascript
---

# Introduction {.unnumbered}

Welcome to *Learn RetroUI Builder in 24 Hours: The JavaScript Edition*.

If you have ever wanted to make a program with a real window, real buttons and a real menu bar, but you were put off by the thick manuals and the mountain of setup, this book is for you. You do not need to be a programmer. You do not need to know what an “event loop” is. You need a browser, about twenty-four hours (spread over as many days or as few weekends as you like), and a willingness to click on things and see what happens.

## What Is Builder?

**RetroUI** draws windows, menus, buttons and scroll bars in the style of classic computer systems: the Macintosh System 6, Windows 3.1 and 95, Motif, NeXTSTEP, the Amiga Workbench, OS/2 Warp, BeOS and more. The browser version, which this book is about, is a whole desktop of small programs in that style, and it runs in a web page. **Builder** is the visual programming environment that comes with it. You draw your program’s window the way you would draw a picture, drop controls onto it from a Toolbox, and then write short pieces of JavaScript that say what each control does when somebody clicks it, types in it or drags it.

There is nothing to install and nothing to set up. If you are reading this in the desktop’s Reader, you already have everything you need.

## Who Should Read This Book

This book assumes:

- You can use a mouse, open and save files, and run a program on your computer.
- You have the RetroUI desktop open in a current browser.
- You have never written a program, *or* you have written a few and want a fast way to put windows on them.

If you already know JavaScript, you will fly through the early hours. Skim the asides about the language, and slow down for the parts about how Builder wires things together.

::: note
**Note.** There is also a Builder for the Python version of RetroUI, with a book of its own. The two look alike, but their programs are written in different languages. This book is about the one in the browser.
:::

## How This Book Is Organized

The book is divided into four parts of six hours each.

**Part I, “Getting Started,”** introduces Builder, its windows, and the whole cycle of designing, coding, running and saving a program.

**Part II, “The Controls,”** takes the Toolbox one tool at a time. By the end you will have built a tip calculator, a stopwatch and a small drawing pad.

**Part III, “Making It Respond,”** is about code: event procedures, the keyboard and mouse, control arrays, menus, extra forms and dialogs, and saving things on disk.

**Part IV, “Polish and Ship,”** covers debugging, themes and icons, what Builder does behind your back, putting your program on the RetroUI desktop, and a final project that uses everything.

## Conventions Used in This Book

Each hour begins with a list of what you will learn and ends with a Workshop: a short quiz, some exercises, and a few things to try. The answers to the quizzes are in Appendix A.

Menu commands are written like this: **File \> Save As…**. Keyboard shortcuts use **Cmd** for the Command key on a Mac; on other systems read it as **Ctrl**. Things you type, and all code, appear in a `monospaced font`:

```{.javascript #intro}
function Button1_click() {
  Label1.text = "Hello!"
}
```

Special boxes call out extra information:

::: note
**Note.** A Note is a side remark that is interesting but not essential.
:::

::: tip
**Tip.** A Tip is a shortcut or a better way to do something.
:::

::: caution
**Caution.** A Caution warns you about a mistake that people make so often that it deserves its own box.
:::

::: term
**New Term.** The first time an important word appears, it is set in *italics* and explained in a box like this one.
:::

::: dodont
**DO** save your work often.\
**DON’T** keep the only copy of something precious in the browser: clearing the site’s data erases the desktop’s disk (Hour 4 shows how to save a copy to your computer).
:::

A Word About the Examples
: Every program in this book was designed to be typed in, so the listings are short. If you would rather not type, you can copy a listing here in the Reader and paste it into Builder’s Code window. Or choose **File \> Open Tour Example** in Builder to see a ready-made program that uses many of the ideas here.

Ready? Turn the page and start the clock.

# PART I: Getting Started {.part}

Six hours to get comfortable. By the end of Part I you will have designed, coded, run and saved a program, and you will know your way around every window Builder puts on the screen.

# Hour 1: Meet Builder

::: objectives
**In this hour you will learn:**

- What a visual programming environment is
- How Builder turns a drawing into a program
- How to start Builder and run the example program
- The vocabulary used throughout the book
:::

## Programs Used to Be Typed

Long ago, to put a button on a screen you had to write dozens of lines of code that described the button: where it sat, how wide it was, what it said, what happened when you pressed it. Change your mind about the position and you were back in the text, adding 10 to a number and running it again to see how it looked.

*Visual programming* turned this around. You draw the button. You grab its edge and drag it wider. You type its caption into a box. The environment does the dull parts for you, and you write only the part that is yours: *what the program does*.

::: term
**New Term.** A **visual programming environment** is a program for making programs in which you build the user interface by drawing it, and attach code to the things you drew.
:::

Builder is such an environment. Its model is simple, and you can hold the whole thing in your head:

1.  You design a **form**, which is the program’s window.
2.  You place **controls** on it: labels, buttons, text boxes and so on.
3.  You write **event procedures**: small JavaScript functions that run when something happens to a control.
4.  You press **Run**.

That’s it. Everything else in this book is detail.

## Starting Builder

On the RetroUI desktop, open the folder **Making Programs** and double-click **Builder**. Or press the **Programs** button in the bar at the bottom of the desktop and choose **Making Programs \> Builder**.

Several windows appear at once. Don’t panic. We will meet them properly in Hour 2. For now, notice that Builder starts with a small program already loaded, called **Hello**.

::: tip
**Tip.** Builder likes room. Make the browser window as large as you can, or choose **Full Screen** from the Programs menu. On a small screen Builder keeps the Output window out of the way until it is needed.
:::

## Your First Run

Press **Cmd+R** (or click the **Run** button on the toolbar). A new window appears. This is the program, running as it would for anyone who used it.

1.  Click in the text box and type your name.
2.  Click **Greet** (or press Return, because the button is the *default* button).
3.  Watch the label underneath change to a greeting, and the progress bar creep forward.
4.  Tick **Shout** and greet again. The greeting is now in capitals.

To stop the program, close its window or press **Cmd+.** (the **End** command on the Run menu). Anything the program prints appears in Builder’s **Output** window.

You have just run a program made with Builder. The rest of the book is about making your own.

::: caution
**Caution.** In an ordinary browser tab, a few shortcuts belong to the browser. **Cmd+R** may reload the page and **Cmd+N** may open a browser window instead of reaching Builder. If that happens, use the toolbar buttons and the menus, or install the desktop as an app (**Install RetroUI…** in the Programs menu, or your browser’s own Install command), after which most shortcuts come through.
:::

## The Vocabulary

Here are the words you will meet again and again.

| Word | What it means |
|------------------------------------|------------------------------------|
| **Form** | The window you are designing. Your program starts by showing its first form. |
| **Control** | Anything on a form: a label, a button, a list. Also called a *widget* in other books. |
| **Property** | A fact about a control or form: its text, size, colour, position. |
| **Event** | Something that happens: a click, a key press, a tick of a timer. |
| **Event procedure** | A JavaScript function whose name says which control and which event it answers, such as `Button1_click`. |
| **Toolbox** | The window of tools you draw controls with. |
| **Project** | Your program as Builder knows it: forms, controls and code. |

::: note
**Note.** There is no “main loop” for you to write and no wiring to do. Builder names your controls and calls your event procedures. You only ever write the procedures.
:::

## Summary

You learned what Builder is, started it, and ran its example program. You met the cast: forms, controls, properties, events and event procedures.

## Workshop

**Quiz**

1.  What are the four steps that every Builder program goes through?
2.  What do you call a function that runs when you click a button?
3.  What key combination runs the program?

**Exercises**

1.  Run the Hello program and try greeting an empty name. What does it call you?
2.  Choose **Theme** from the Programs menu and pick another theme while Hello is running. What happens to its window? Which theme do you like better?

# Hour 2: A Tour of Builder’s Windows

::: objectives
**In this hour you will learn:**

- What each of Builder’s windows is for
- How to show and hide them
- How the Tour Example fits the pieces together
:::

## Seven Windows, One Program

Builder spreads itself across the desktop as a handful of small windows, in the manner of the visual programming tools of the 1990s. Every window can be dragged, and you can bring any of them back from the **View** menu.

**The Builder window** is the thin one at the top with the menu bar and a row of buttons: **New**, **Open…**, **Save**, **Run**, **End**, **Code** and **Form**. A status line below the buttons tells you what is selected.

**The Toolbox** (its title bar says *Tools*) lists the tools you draw with: Pointer, Label, Button, TextBox, TextArea, CheckBox, RadioButton, ListBox, ComboBox, Slider, Image, Canvas, GroupBox, ProgressBar and Timer.

**The Form window** is the design surface: the window you are building. Its title bar shows the title you gave the form.

**The Properties window** edits whatever is selected on the form (or the form itself, when nothing is selected).

**The Code window** holds the event procedures, with line numbers down the side.

**The Output window** shows what a running program prints, and any error messages.

**The Debug window** shows the variables and call stack when a running program is stopped at a breakpoint. We will meet it in Hour 19.

| Window     | Open from View menu | Shortcut    |
|------------|---------------------|-------------|
| Code       | Code                | Cmd+E       |
| Form       | Form                | Cmd+Shift+E |
| Toolbox    | Toolbox             |             |
| Properties | Properties          | Cmd+I       |
| Output     | Output              |             |
| Debug      | Debug               |             |

::: tip
**Tip.** Closing any of these windows, except the Builder window itself, only hides it. Choose it again from **View** and it comes back where you left it. Closing the Builder window quits Builder.
:::

## The Menu Bar

Builder’s menus are the map of this book:

- **File** — New Project, Open…, **Open Tour Example**, Save, Save As…, Add to Desktop, Remove from Desktop, Quit.
- **Edit** — Undo, Redo, Cut, Copy, Paste, Delete, Duplicate, Select All, **Add to Control Array**, Bring to Front, Send to Back, Find… and Find Next.
- **Layout** — aligning, sizing, centring and spacing groups of controls.
- **View** — the windows listed above.
- **Project** — **Menu Editor…**, Add Form, Remove Form, Set as Startup Form. Below these, the forms in your program are listed, the one you are working on ticked.
- **Run** — Start, End, and the debugger’s commands: Continue, Step Into, Step Over, Step Out, Break, Toggle Breakpoint, Clear All Breakpoints.
- **Help** — **Builder Help**, two screens of notes on everything in this book.

The look of it all, the theme, is not Builder’s business: it belongs to the desktop, and you change it from **Theme** in the Programs menu (Hour 21).

## Open the Tour

Choose **File \> Open Tour Example**. Builder loads a program called *Tour of Builder*. Run it. It has:

- a **Pen** group with a colour combo box, a size slider, a *Filled* check box, and three buttons: Small, Medium and Large;
- a canvas you can draw circles on;
- a text box that refuses digits;
- a **File** menu with *Clear Canvas* and *Quit*, and a **Help** menu with *About…*;
- a second form, opened by **About…**.

Click on the canvas and a circle appears. Change the pen colour and size and click again. Type `abc123` into the text box and watch the digits fail to appear.

Now stop it, press **Cmd+E** to look at the Code window, and read the code. You may not understand all of it yet, but you will by Hour 18, and you will be surprised at how short it is.

::: caution
**Caution.** Opening the Tour replaces the project you are working on. If you have unsaved changes, Builder asks first.
:::

## Selecting Things

Click the empty part of the form. Properties shows the form. Click a control, and Properties shows the control. Click on the empty part of the form, and you are back to the form. This “selection decides what Properties shows” rule is the one you will use most. (The list at the top of the Properties window picks things by name, which is handy when one control hides another.)

## Summary

You know the windows, the menus and how they relate to each other, and you have seen the Tour.

## Workshop

**Quiz**

1.  Which window would you look in to see what a program printed?
2.  How do you bring back the Toolbox if you close it?
3.  What decides what the Properties window shows?

**Exercises**

1.  Open the Tour. Without changing the code, change the pen colour options by editing the combo box’s **Items** property. (Hint: select it, look in Properties.)
2.  Go through every entry of the **Theme** menu with the Tour’s form on the screen. Which theme gives you the clearest idea of where each control’s edges are?

# Hour 3: Your First Program

::: objectives
**In this hour you will learn:**

- How to start a project and set up the form
- How to draw controls and name them
- How to write and run your first event procedure
:::

## The Plan

We will build a program called **Greeter**. It has a text box for a name, a button, and a label. Click the button, and the label says hello.

## Step 1: New Project

Choose **File \> New Project**, or press the **New** button. Builder offers you a fresh project. Click on the empty form to select it. In the Properties window, find the form’s **(Name)** and change it to `Greeter`, and change its **Title** to `Greeter` as well. Set **Width** to `304` and **Height** to `160`.

::: note
**Note.** The *title* is what the user sees in the title bar. The *name* is how the form is known to Builder, and Builder suggests it as the name of the file (`Greeter.rbp`). In your code the first form is always just `Form`, whatever its name.
:::

## Step 2: Draw the Controls

1.  Click **Label** in the Toolbox, then **drag** a rectangle on the form near the top. Release the mouse. You have a label.
2.  Click **TextBox**, drag out a box beneath the label.
3.  Click **Button**, drag out a button to the right of the text box.
4.  Click **Label** again and drag a second label below.

If you would rather not drag, **double-click** a tool in the Toolbox and Builder drops one in the middle of the form with a sensible default size. You can then drag it where you want it.

::: tip
**Tip.** Controls snap to an 8-pixel grid, so things line up without any effort. (Hold **Option**, or **Alt**, while you drag to ignore the grid.) Hold a control with the Pointer tool and drag it about. Drag the black handles at its corners and sides to resize it. The arrow keys nudge a selected control by one pixel, or by a whole grid step with **Shift**; **Delete** removes it.
:::

## Step 3: Set Properties

Select each control and set its properties:

| Control | Property | Value               |
|---------|----------|---------------------|
| Label1  | Text     | `What's your name?` |
| Text1   | Text     | (empty)             |
| Button1 | Text     | `Greet`             |
| Button1 | Default  | checked             |
| Label2  | Text     | (empty)             |

Builder named the controls for you: **Label1**, **Text1**, **Button1**, **Label2**. These names are what you will use in code. Notice that each is the kind of control followed by a number.

::: term
**New Term.** A control’s **(Name)** is the word your code uses for it. Names are made of letters, digits and underscores, and don’t start with a digit. Capitals matter: `Text1` and `text1` are different names. Names are shared by the whole program, so two forms can’t both have a `Text1`.
:::

## Step 4: Write the Code

Double-click the button. The Code window opens, and Builder has written the first lines for you:

```{.javascript #greeter-stub}
function Button1_click() {
  
}
```

That is an *event procedure*. Its name says which control (`Button1`) and which event (`click`). What it does goes between the curly brackets, `{` and `}`. Fill it in:

```{.javascript #greeter-click}
function Button1_click() {
  const name = Text1.text.trim() || "stranger"
  Label2.text = `Hello, ${name}!`
}
```

Read it aloud: *Take the text from the text box, trim off stray spaces, and if nothing is left call the person “stranger.” Put “Hello, so-and-so!” in the second label.*

`Text1.text` is a **property** being read. `Label2.text = ...` is a property being set. Nearly everything you do in Builder is one of those two things.

Two bits of JavaScript are worth a word:

- `const name = …` gives a value a name, so that you can use it on the next line. Use `const` for a name that keeps its value and `let` for one that will change.
- A string in *backquotes*, `` `Hello, ${name}!` ``, may have holes in it. Whatever is inside `${ }` is worked out and put in its place. Ordinary strings, in `"double"` or `'single'` quotes, are taken as they stand.

::: note
**Note.** You may have seen JavaScript with a semicolon at the end of every line. They are allowed, and optional. This book, like Builder’s own examples, leaves them out.
:::

## Step 5: Run It

Press **Run**. Type a name. Press the button. Hello!

::: caution
**Caution.** If a mistake is reported in the Output window, read what it says: it gives the line number, and the Code window marks the line. `There is nothing called “Lable2”.` means a name is misspelled. `Unexpected token` usually means that a bracket or a quote is missing, on that line or a little before it. Builder checks for the second kind before it starts the program.
:::

## Two Small Improvements

Pressing Return in the text box should greet, even if the button weren’t the default one. Double-clicking `Text1`, you will find that its main event is `change`; the **Object** and **Event** menus at the top of the Code window let you pick `Text1` and `enter` instead. (If Builder wrote an empty `Text1_change` for you, delete it.) Add:

```{.javascript #greeter-enter}
function Text1_enter() {
  Button1_click()
}
```

And put the cursor in the text box when the program starts:

```{.javascript #greeter-load}
function Form_load() {
  Text1.focus()
}
```

`Form_load` runs when the form first appears. Run again. Your program now behaves like a grown-up one.

## Summary

You built a program from nothing: a form, four controls, three event procedures. The pattern, *draw, name, code, run*, will not change for the rest of the book.

## Workshop

**Quiz**

1.  What is the default name of the second Label you add?
2.  How do you reach the text a user typed in `Text1`?
3.  When does `Form_load` run?

**Exercises**

1.  Add a **CheckBox** called `Check1` captioned *Shout*. Make the greeting upper case when it is ticked. (Hint: `.toUpperCase()` and `Check1.checked`.)
2.  Add a **ProgressBar**, set its **Value** to 0, and make it advance by 10 on each click (`Progress1.value += 10`).

# Hour 4: Running, Saving and Sharing

::: objectives
**In this hour you will learn:**

- How the **Run** command works
- How to save a project, and where the saved file goes
- How to open a saved program again, and run it on its own
- How to keep a copy outside the browser
:::

## What Happens When You Press Run

When you choose **Run \> Start** (**Cmd+R**), Builder:

1.  checks the code of every form for mistakes in its structure, such as a missing bracket, and stops at the first one it finds,
2.  puts the design of your form away and opens the real window in its place,
3.  connects your event procedures to the controls, and
4.  collects anything the program prints into the Output window.

If a procedure makes a mistake while the program is running, the message appears in Output with the line number, the line is marked in the Code window, and *the program carries on*. Only that one procedure was cut short. Choose **Run \> End** (**Cmd+.**) to stop a program that misbehaves, or close its window.

A program that gets stuck going round in circles can be stopped in the same way. Builder makes sure that your loops give the desktop a turn now and then, so **End** always works.

::: tip
**Tip.** `print()` is the programmer’s friend. When you want to know “did this procedure run?” or “what is in this variable?”, print it and look at the Output window. (`console.log()` does the same, if that is what your fingers are used to.)
:::

## Saving

**File \> Save** (**Cmd+S**) writes your project to the desktop’s disk. The first time, Builder asks for a name, suggesting that of your form: a form called `Greeter` gives you `Greeter.rbp`. It goes in the **Programs** folder. **Save As…** (**Cmd+Shift+S**) saves under another name.

The file holds the whole project: forms, controls, pictures and code. There is nothing else to keep with it.

::: term
**New Term.** The **disk** of the RetroUI desktop is a private one, kept by your browser on this computer. It has folders for Documents, Pictures, Programs and Stacks, and you can look around it with **Files** in the Programs menu. It is not the same as your computer’s own disk.
:::

::: dodont
**DO** leave your programs in the Programs folder, where the desktop looks for them.\
**DO** save a copy to your computer now and then. In Files, open Programs, select the file, and choose **File \> Save a Copy to This Device**.\
**DON’T** clear the browser’s data for this site without doing that first: the desktop’s disk goes with it.
:::

## Running a Saved Program on Its Own

A saved program does not need Builder. Open the Programs menu on the desktop’s bar, and there is a new entry, **My Programs**, listing everything in the Programs folder. Choose **Greeter** and it runs.

In Files, double-clicking a program runs it as well. To change it instead, right-click it and choose **Edit in Builder**.

## Opening Programs

**File \> Open…** (**Cmd+O**) reads a saved program back in to Builder. It can also open a `.py` program made with the Python version of Builder. The window comes over as it is, and the code is translated into JavaScript as far as that can be done by rule; the Output window lists anything that needs your attention.

## Undo and Redo

**Edit \> Undo** (**Cmd+Z**) and **Redo** (**Cmd+Shift+Z**) work on design changes: moving, sizing, deleting, changing properties. While you are typing in the Code window they work on your typing. Use them boldly.

## Summary

Run checks your code and opens your program in a window of its own; Save writes a single `.rbp` file to the Programs folder; and a saved program runs by itself from **My Programs**.

## Workshop

**Quiz**

1.  What happens to a running program when one of its procedures makes a mistake?
2.  What kind of file do you save, and in which folder?
3.  How do you get a copy of a program out of the browser?

**Exercises**

1.  Save Greeter, quit Builder, and run Greeter from **My Programs**. Then right-click it in Files and open it in Builder again.
2.  Add a `print("clicked")` line to `Button1_click` and watch the Output window.

# Hour 5: The Form and Its Properties

::: objectives
**In this hour you will learn:**

- The properties of a form
- How to set a window’s size, title, colour and position
- How to select, move, copy and align controls
:::

## Selecting the Form

Click the empty part of the form. Properties now lists the form’s own properties:

| Property | What it does |
|------------------------------------|------------------------------------|
| **(Name)** | How the program is named, and how forms refer to each other. |
| **Title** | The text in the title bar. |
| **Width, Height** | The size of the *client area*: the part inside the borders. |
| **Resizable** | Whether the user may resize the window. |
| **Centered** | Whether the window opens in the middle of the desktop. |
| **Back Color** | The background colour of the form. |
| **Icon** | The program’s icon (see Hour 21). Only the first form has one. |
| **Menu** | The menu bar (see Hour 16). |

You can also change these from code while the program runs:

```{.javascript #form-load}
function Form_load() {
  Form.title = "Now with a new title"
  Form.center()
}
```

`Form` is the first form, always. Others are called by their names (Hour 17).

## Selecting Several Controls

Drag a box around some controls with the Pointer tool, or **Shift-click** them one at a time. They now move, copy and delete as a group. **Cmd+A** selects everything. The one you clicked last is the main one, drawn with a stronger outline: it is the one Properties shows, and the one the others follow when you align them.

## Copy, Paste, Duplicate

**Cmd+C**, **Cmd+X** and **Cmd+V** work as you expect. **Cmd+D** (**Edit \> Duplicate**) makes a copy at once, a little offset from the original. Pasted controls get fresh names so that nothing collides.

## The Layout Menu

With two or more controls selected, **Layout** will:

- **Align** their left, right, top or bottom edges, or their horizontal or vertical centres,
- make them the **same width, height or size**,
- **centre** them horizontally or vertically in the form (one control is enough for this),
- **space them evenly** across or down (this needs three or more).

::: tip
**Tip.** Neat forms are quick forms. Draw roughly, select the column of text boxes, choose **Align Left** and **Make Same Width**, then **Space Evenly Down**. Three commands, perfect column.
:::

## Stacking Order

If controls overlap, **Edit \> Bring to Front** and **Send to Back** decide which is on top.

## Right-Click

Right-click any control for a context menu with the commonest commands.

## Summary

The form has its own properties; controls can be moved, resized, copied and tidied as groups.

## Workshop

**Quiz**

1.  What does the *Centered* property do?
2.  How do you select several controls?
3.  Which Layout command makes a row of buttons all the same size?

**Exercises**

1.  Make a form with four buttons placed carelessly. Use only the Layout menu to turn them into a neat 2×2 block.
2.  In `Form_load`, set `Form.title` to something that includes today’s date. (Hint: `new Date().toLocaleDateString()`.)

# Hour 6: Names, Properties and the Dot

::: objectives
**In this hour you will learn:**

- Naming conventions that keep programs readable
- The properties that nearly every control shares
- How properties behave in code
:::

## Why Names Matter

`Button1_click` tells you nothing about what the button does. `Button1` is fine when you have two controls and a nightmare when you have forty. Rename controls to describe their *job*:

| Instead of | Try                           |
|------------|-------------------------------|
| `Text1`    | `Price` or `txtPrice`         |
| `Button1`  | `Calculate` or `cmdCalculate` |
| `Label3`   | `Total` or `lblTotal`         |

Select the control, change **(Name)** in Properties. **Builder updates your code for you:** the control’s name, and event procedures named for it, such as `Button1_click`, are renamed to match.

::: caution
**Caution.** Names are shared by the *whole* program, even across forms, and cannot clash with JavaScript’s words (`let`, `function`, `new`, `Date`…) or with Builder’s own (`Form`, `msgbox`, `inputbox`, `print`, `wait`…). Builder won’t let you choose a reserved name.
:::

## The Common Properties

Most controls have these:

| Property | Type | Meaning |
|------------------------|------------------------|------------------------|
| `text` | string | What the control says |
| `value` | varies | Its “main” value: number, checked, position |
| `enabled` | true/false | `false` makes it ignore the user |
| `visible` | true/false | `false` hides it |
| `left`, `top`, `width`, `height` | numbers | Position and size, in pixels |
| `back`, `fore` | colour | Background and text colour (`"red"`, `"#336699"`) |
| `fontsize`, `bold`, `italic` |  | Font settings |
| `tip` | string | Tool tip shown on hover |
| `pointer` | string | `"default"`, `"hand"`, `"cross"`, `"text"`, `"wait"`, `"help"` |
| `focus()` | method | Give it the keyboard focus |

Not every control has every property. When you select a control, the notes at the foot of the Properties window list the ones your code can use. Ask for one a control doesn’t have, or misspell it, and the Output window tells you: `TypeError: Label1 has no “txet”.`

## Everything Is a Property

Make the habit now: if you want to *change* something about your program on the screen, you set a property. If you want to *know* something, you read one.

```{.javascript #props}
Button1.enabled = false        // it no longer answers
Label1.fore = "red"            // red text
Label1.bold = true
Text1.width += 20              // make it wider
Button2.visible = !Button2.visible
```

`!` means *not*, so the last line shows a hidden button and hides a visible one. Anything after `//` is a comment: a note to yourself, which the computer skips.

## text and value

`text` is always a string. `value` is cleverer: for a text box it gives you the text *as a number if it looks like one*. That matters, because in JavaScript `+` means two things. Between numbers it adds; if either side is a string, it joins:

```{.javascript #text-value}
Text1.text = "5"
print(Text1.text + 1)     // 51: "5" and "1", joined
print(Text1.value + 1)    // 6
Text1.value += 1          // Text1 now says 6
```

An empty text box has the value 0, so arithmetic on blank boxes works.

::: caution
**Caution.** `"5" + 1` is not reported as a mistake. JavaScript quietly gives you `"51"`. When a total comes out absurdly large, look for a `.text` that should have been a `.value`.
:::

::: note
**Note.** If a text box holds something that isn’t a number, `.value` gives you the string back, and your arithmetic will come out wrong. Hour 7 shows how to check.
:::

## Summary

Name things well. Properties are how you look at, and change, every control from code. Prefer `value` for numbers.

## Workshop

**Quiz**

1.  Which is always a string: `Text1.text` or `Text1.value`?
2.  How do you hide a button?
3.  What happens to `Button1_click` when you rename `Button1`?

**Exercises**

1.  Rename the controls in Greeter to `Who`, `Greet`, `Reply`. Check that your code followed.
2.  Add a button that toggles `Reply.bold`.
