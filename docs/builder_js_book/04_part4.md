# PART IV: Polish and Ship {.part}

Your program works. Now you will learn to find what’s wrong when it doesn’t, to make it look the way you want, to understand what Builder does for you, to share your work, and to put everything together in one final project.

# Hour 19: Finding Bugs with Breakpoints

::: objectives
**In this hour you will learn:**

- What a bug is, and what the debugger is for
- How to set a breakpoint
- How to read the Debug window
- How to continue
:::

## The Word “Bug”

Every program has bugs; the skill is in finding them. You’ve already used one tool: `print()` and the Output window. It is simple and often enough. But sometimes you want to *stop the program in the middle* and look around. That is what the **debugger** does.

::: term
**New Term.** A **breakpoint** is a mark on a line of code that says “stop here, before running this line.” The program freezes and hands control to you.
:::

## A Buggy Program

Make a form with a text box `Num`, a button `Go`, and a label `Out`. Type this code:

```{.javascript #average}
function average(numbers) {
  let total = 0
  for (const n of numbers) {
    total += n
  }
  return total / numbers.length
}

function Go_click() {
  const nums = Num.text.split(",").map(Number)
  Out.text = "Average: " + average(nums).toFixed(1)
}
```

`split(",")` cuts the text at the commas, and `map(Number)` makes a new list by turning each piece into a number.

Run it, type `4, 8, 15` and press **Go**. It works: `Average: 9.0`. Now type `4, 8, fifteen` and press **Go**. The label says `Average: NaN`. There is no error in the Output window, because as far as JavaScript is concerned nothing went wrong. The worst bugs are like this one: the answer is nonsense, and nobody says why.

## Setting a Breakpoint

In the Code window, click on the number of line 11, `Out.text = …`, or put the cursor on that line and press **F9**. A mark appears in the margin. (Do it again to remove it. **Run \> Clear All Breakpoints** removes them all.) You can set breakpoints before you run the program or while it is running.

Press **Go** in the running program, and:

- the program stops *before* that line runs,
- the **Debug window** opens,
- the line is highlighted in the Code window.

::: note
**Note.** Breakpoints work in named functions: event procedures, and helpers such as `average`. A line inside a little unnamed function, such as you might hand to `map`, can’t be stopped at, and nor can one in a function that you hand over by its name. Let such a function call a helper of yours, and set the breakpoint in the helper.
:::

## The Debug Window

The Debug window has three parts:

**The status line** at the top says where you are stopped and shows the call stack: how you got here. Here it reads:

    Stopped in Go_click, line 11.   Call stack: Go_click (11)

If you were inside `average`, you would see `average` first, then `Go_click`, the procedure that called it.

**Variables** lists the names in this procedure and their values, then the variables made outside the procedures, marked `global`.

**Immediate** lets you type JavaScript, press Return, and run it *in the stopped program*. We use it in Hour 20.

Look at Variables now. It says:

    nums = [4, 8, NaN]

There is the culprit. `Number(" fifteen")` is `NaN`, and `NaN` spoils any sum it joins.

## Continuing

The commands are in the **Run** menu:

| Command | Key | Does |
|------------------------|------------------------|------------------------|
| **Continue** | F5 | Run until the next breakpoint (or the end) |
| **Step Into** | F8 | Run one line, going *into* any function of yours it calls |
| **Step Over** | Shift+F8 | Run one line, treating a call as a single step |
| **Step Out** | Cmd+Shift+F8 | Run until the current function returns |
| **Break** |  | Stop a running program at the next line it runs |

Press **F5** (or the **Continue** button, which is what **Run** turns into). The program goes on. Fix it:

```{.javascript #average-fixed}
function Go_click() {
  const nums = Num.text.split(",").map(Number)
  if (nums.some(Number.isNaN)) {
    msgbox("Type numbers separated by commas.")
    return
  }
  Out.text = "Average: " + average(nums).toFixed(1)
}
```

`some` asks whether any item of a list passes a test.

::: tip
**Tip.** **Run \> Step Into** (F8 with nothing running) starts the program and stops it at the first line of your code that runs, which is perfect when you are not sure where to put the first breakpoint.
:::

## Summary

Click a line number or press **F9** to set a breakpoint; run; when the program stops, look at the Debug window; press **F5** to go on.

## Workshop

**Quiz**

1.  What key toggles a breakpoint?
2.  What happens when a running program hits one?
3.  What does *Break* do?

**Exercises**

1.  Set a breakpoint inside `average`. Run with `4, 8, 15` and read the call stack on the status line.
2.  Set two breakpoints and press **F5** to hop between them.

# Hour 20: Stepping and the Immediate Pane

::: objectives
**In this hour you will learn:**

- Step Into, Step Over and Step Out
- Watching variables change
- Trying out code in the Immediate pane
:::

## Walking Through Code

Go back to the first version of the program from Hour 19, and put a breakpoint on line 10, `const nums = …`. Type `4, 8, 15` and press **Go**. The program is stopped before that line. Press **F8** (*Step Into*) once. The highlight moves to the next line, and the **Variables** pane shows `nums = [4, 8, 15]`.

At the line `Out.text = "Average: " + average(nums).toFixed(1)`, choose your step:

- **Step Over** (Shift+F8) runs the whole line, including the call to `average`, in one go.
- **Step Into** (F8) dives into `average`. The status line now lists `average` in the call stack, and `numbers` appears in Variables. Press F8 again and again, and watch `total` grow: 0, 4, 12, 27.
- **Step Out** (Cmd+Shift+F8) runs until `average` returns, and stops back in `Go_click`, or wherever your code runs next.

::: dodont
**DO** step *over* things you trust, and *into* things you don’t.\
**DON’T** step through a loop of ten thousand rounds. Put a breakpoint after it and press F5.
:::

## The Immediate Pane

While stopped, click in the entry line of the **Immediate** pane, type JavaScript and press Return. It runs *in the context of the stopped program*. With the program stopped at line 11, typing these lines, one at a time, gives answers like these:

    > nums
    [4, 8, 15]
    > nums.length
    3
    > average(nums)
    9
    > Out.text
    ""
    > Out.text = "Hello from the debugger"

The **Up** and **Down** arrow keys recall earlier lines.

You can read variables, call functions, even change controls and variables, to test a theory before you edit the code. If you think “what if `total` started at 100?” you can stop inside `average`, set `total = 100` and press F5.

Immediate works while the program is running, too, not only when it is stopped. Then it sees the controls, your functions, and the variables made outside them.

::: note
**Note.** What you do in Immediate affects only the program that is running now. Your code is unchanged until you edit it in the Code window.
:::

## Breakpoints Are Remembered Per Form

If your program has several forms, each keeps its own breakpoints. Builder remembers them as you switch forms, and forgets them when you open another program.

## A Debugging Method

1.  **Reproduce** the problem the same way every time.
2.  **Guess** which line is first wrong.
3.  **Break** just before it and look at the variables.
4.  **Step** until what you see differs from what you expected.
5.  **Fix**, and run again.

## Summary

Stepping runs your code one line at a time while Variables shows what changes; Immediate lets you experiment in the paused program.

## Workshop

**Quiz**

1.  Which step command skips over a function call?
2.  How do you leave a function you stepped into too far?
3.  What is Immediate for?

**Exercises**

1.  Deliberately write a bug (use `<` where you meant `>`) in a small program. Find it with the debugger.
2.  In Immediate, change a variable and press F5 to see if the program behaves differently.

# Hour 21: Themes, Fonts, Colours and Icons

::: objectives
**In this hour you will learn:**

- Where a program’s look comes from
- How to set colours and fonts
- How to give your program its own icon
:::

## Theme: The Look Is Not in Your Program

Your program doesn’t contain a Mac look or a Windows look. It asks RetroUI to draw windows and controls in the *current theme*, so the whole appearance can change without touching your design. There are more than twenty themes, among them Macintosh System 6, Mac OS 8/9 Platinum, Mac OS X Tiger, Windows 3.1, Windows 95, Windows XP, Motif, NeXTSTEP, OPEN LOOK, Amiga Workbench, BeOS, OS/2 Warp 4, Atari GEM, GEOS and Xerox Star.

The theme belongs to the desktop, and to the person using it. Choose one from **Theme** in the Programs menu, or in the **Control Panels**, and every window changes at once, those of a running Builder program included. A program can’t choose a theme for itself, so design for all of them.

With your form on the screen, try several. Which controls become hard to read? Which captions no longer fit? Fix those; a form that looks right in three very different themes will look right in all.

::: tip
**Tip.** Leave a little room. Buttons, frames and letters are wider in some themes than in others, and a caption that just fits in one will be cut short in the next.
:::

## Colours

`back` and `fore` take a colour name or `#rrggbb`. An empty string means “the theme’s own”:

```{.javascript #colours}
Label1.fore = "#cc0000"
Memo1.back = "lightyellow"
Label1.fore = ""            // back to the theme
```

In Properties, the **…** button beside a colour lets you pick one by eye. And your program can offer its user the same window:

```{.javascript #choose-colour}
function Paint_click() {
  const colour = chooseColor("#ff8800")
  if (colour) Label1.fore = colour
}
```

Setting colours loses some of the theme’s charm: on a black and white theme such as System 6, only black and white make sense. Use colour sparingly, for *meaning* (red for errors) and not decoration.

## Fonts

A label’s **Font** is one of four theme fonts: `ui` (the default), `title`, `small` and `text`. **Font Size**, **Bold** and **Italic** then adjust it, for labels and for text boxes, text areas and list boxes too. A size of `0` means the theme’s own size.

## Program Icons

Every program has an **icon**; if you don’t pick one it gets Builder’s own. Select the first form, find **Icon** in Properties, and press **Choose…**. Any picture will do. Builder shrinks it to fit in 64×64 pixels and keeps it inside the program. **Default** goes back to the ordinary one. The icon is what people see when your program is on the desktop (Hour 23).

::: note
**Note.** Draw the icon big and simple. It will be shown at half that size on the desktop. RetroUI has a program for drawing them: **Icon Editor**, under Art in the Programs menu.
:::

## Summary

Themes change the look without touching your program. Use colour with restraint, pick one of the four fonts, and give the program an icon.

## Workshop

**Quiz**

1.  Who decides which theme a program is drawn in?
2.  What does setting `fore = ""` do?
3.  How large are stored icons at most?

**Exercises**

1.  Run your Tip Calculator in the System 6, Windows 95 and NeXTSTEP themes. Does everything fit?
2.  Make a 64×64 picture of your own and make it your program’s icon.

# Hour 22: Under the Hood

::: objectives
**In this hour you will learn:**

- What is in a saved program
- How forms, controls and code are connected
- How a program can wait without stopping the world
- How to reach beyond Builder
:::

## Open the File

A saved program is a text file. To see one, open the **Terminal** from the Programs menu and type:

    cat /Programs/Greeter.rbp

What scrolls past is JSON, the same notation you used for settings in Hour 18. Shortened, it looks like this:

    {
     "format": "retroui-builder",
     "version": 1,
     "name": "Greeter",
     "icon": "",
     "desktop": false,
     "forms": [
      {
       "form": { "name": "Greeter", "title": "Greeter", "w": 304, "h": 160, … },
       "controls": [
        { "kind": "Label", "name": "Label1", "x": 16, "y": 16, … },
        { "kind": "Button", "name": "Button1", "text": "Greet", … }
       ],
       "code": "function Button1_click() {\n  const name = …"
      }
     ]
    }

**`forms`** is a list, one entry for each form, the startup form first. **`form`** holds the form’s own properties, **`controls`** one entry for each control with everything you set in Properties, and **`code`** the text from the Code window. Pictures and the icon are there too, as long runs of letters. That is the whole program. There is no hidden part.

## Wiring

When you press Run, Builder:

1.  makes a window for the first form and an object for every control of every form,
2.  gives your code all of those objects under their names, which is why `Label1` simply works,
3.  runs your code from top to bottom, all the forms’ pages one after the other. That makes your variables and functions, but calls none of them,
4.  looks at the names of the functions. If there is a `Button1_click`, clicks on the button are sent to it,
5.  starts the timers that are enabled, and calls `Form_load`.

That is *all* of the magic. It is why renaming a control also renames its procedures.

## How a Program Can Wait

A web page must never sit still. If a program really stopped to wait for an answer, nothing on the desktop could move, not even the message box with the question. JavaScript’s own way round this is to mark such functions `async` and to write `await` before each call that takes time, and before each call to a function that contains such a call, and so on up.

Builder does that for you. Before running your code it reads it through, finds the calls that wait, and puts the words in. Your code in the Code window stays as you wrote it. At the same time it makes your loops pause now and then for the rest of the desktop, and prepares the places where the debugger may stop.

There is one thing to remember. While a procedure waits, *other events go on happening*. A timer may tick, and the user may press the same button again. If that would do harm, disable the button first, as the launch countdown did in Hour 11.

## Beyond Builder’s Properties

`Text1` is a friendly wrapper around a real element of the web page, and `Text1.widget` is that element. Everything a browser can do with one is open to you:

```{.javascript #widget}
function Form_load() {
  Text1.widget.placeholder = "Type here"
  Label1.widget.style.textDecoration = "underline"
}
```

Most of what comes with JavaScript is there as well: `Math`, `Date`, `JSON`, `Map`, `setTimeout`, and `fetch` for the network. With `fetch` and its relatives, which Builder doesn’t know about, you do have to write `await` yourself, and `async` before `function`:

```{.javascript #fetch}
async function Fetch_click() {
  const reply = await fetch("https://example.com/news.json")
  const news = await reply.json()
  Label1.text = news.headline
}
```

(The address is made up. Many sites refuse to answer other web pages, too, so try the ones that say they are meant for it.)

::: caution
**Caution.** All this power belongs to every program you run, not only to your own. A Builder program can read and change everything on the desktop’s disk, and use the network. Look through the code of a program from a stranger before you run it.
:::

## What You May Change

| You may | But |
|------------------------------------|------------------------------------|
| Edit the program in Builder as often as you like | Save it, or the copy on the desktop stays as it was |
| Edit the `.rbp` file as text | A slip in the JSON, and Builder can’t open it. Work on a copy |
| Open a program from the Python Builder | Saving makes a new `.rbp` file, which Python can’t open |

## Summary

A saved program is one JSON file with forms, controls and code. Builder connects events by name, and puts in the waiting that a web page needs.

## Workshop

**Quiz**

1.  How can your code use the name `Text1` without making it first?
2.  How do you reach the element of the web page behind a control?
3.  What can happen while your procedure waits for a `msgbox`?

**Exercises**

1.  Look at a saved program in the Terminal, and find the caption of a button of yours.
2.  Give a text box a `placeholder` in one of your programs.

# Hour 23: Putting It on the Desktop and Handing It Out

::: objectives
**In this hour you will learn:**

- How to add your program to the RetroUI desktop
- How to give a program to somebody else
- A pre-flight checklist
:::

## The RetroUI Desktop

Everything you save in the Programs folder is listed under **My Programs** in the Programs menu. A program you use often deserves a place of its own on the desktop.

With your project open, choose **File \> Add to Desktop**. Builder saves the program first, then puts its icon on the desktop. Double-click it and your program starts.

To take it off again, open it in Builder and use **File \> Remove from Desktop**.

::: tip
**Tip.** This is where the program’s icon (Hour 21) pays off.
:::

::: note
**Note.** Only programs saved in the Programs folder itself show on the desktop. If you saved yours somewhere else, Builder says so; use **Save As…** to put it there.
:::

## Giving It to Someone Else

All the other person needs is the RetroUI desktop in a browser, and your `.rbp` file.

1.  In Files, open Programs, select your program, and choose **File \> Save a Copy to This Device**. The browser downloads it.
2.  Send that file, any way you like.
3.  The other person opens the Programs folder on their own desktop, drags the file into its window, and finds the program under **My Programs**.

Pictures and icons are inside the file, so there is nothing else to include. If your program reads other files, such as a data file, either create them on first run or send them along.

::: caution
**Caution.** Files your program has written, such as its settings, are on *your* desktop’s disk and don’t travel with it. Every program should cope with not finding them, as in Hour 18.
:::

## A Pre-Flight Checklist

Before you hand a program out:

- [ ] Run it from **My Programs**, *not* from Builder. Does it still work?
- [ ] Try it in three different themes.
- [ ] Press every button and menu item at least once.
- [ ] Type nonsense into every text box.
- [ ] Close it with the window’s close box and with a menu **Quit**.
- [ ] Resize it, if it’s resizable. Does anything look silly?
- [ ] Give it a title that says what it is, and an icon.
- [ ] Add an About box.

## Summary

**Add to Desktop** puts your program among the others. To share it, share the one file.

## Workshop

**Quiz**

1.  What does *Add to Desktop* do first?
2.  What does somebody need to run your program?
3.  Which files don’t go along with it?

**Exercises**

1.  Put Greeter on the desktop and start it from there.
2.  Run through the checklist with a program of your own and fix what you find.

# Hour 24: The Capstone: Bullseye

::: objectives
**In this hour you will:**

- Combine controls, timers, mouse events, menus and files
- Build a complete game
:::

## The Game

**Bullseye.** A target pops up at random on a canvas. Click it before it moves. Each hit scores a point. You have thirty seconds. The best score is remembered between runs.

## Step 1: Design

Create a new project and set the form’s **(Name)** `Bullseye`, **Title** `Bullseye`, width `336`, height `328`, and **Centered**.

Draw:

| Control     | Name       | Properties                      |
|-------------|------------|---------------------------------|
| Label       | `ScoreLbl` | Text `Score: 0`, Bold           |
| Label       | `BestLbl`  | Text `Best: 0`, Alignment `e`   |
| Canvas      | `Field`    | 320 × 240, Pointer `cross`      |
| ProgressBar | `TimeBar`  | Maximum `30`, Value `30`        |
| Button      | `NewGame`  | Text `New Game`, Default        |
| Timer       | `Mover`    | Interval `900`, Enabled off     |
| Timer       | `Clock`    | Interval `1000`, Enabled off    |

Arrange the controls with the **Layout** menu: the two labels along the top, the canvas below, the progress bar below that, the button at the bottom. Use **Align** and **Make Same Width** to tidy.

## Step 2: Menu

Open **Project \> Menu Editor…** and make:

    Game
        New Game      mnuNew    F2
        -             mnuSep
        Quit          mnuQuit
    Help
        About…        mnuAbout

(Builder will suggest names of its own. Change them to these.)

## Step 3: Code

```{.javascript #bullseye}
const RADIUS = 22
const SAVED = "/Documents/bullseye.json"

let score = 0
let best = 0
let secs = 30
let tx = 0                // centre of the target
let ty = 0
let playing = false

// a whole number from low to high
function random(low, high) {
  return low + Math.floor(Math.random() * (high - low + 1))
}

function drawTarget() {
  Field.clear()
  if (!playing) {
    Field.write(160, 120, "Press New Game", "gray", 16, true, "center")
    return
  }
  Field.circle(tx, ty, RADIUS, "black", "red")
  Field.circle(tx, ty, RADIUS * 2 / 3, "black", "white")
  Field.circle(tx, ty, RADIUS / 3, "black", "red")
}

function moveTarget() {
  tx = random(RADIUS, 320 - RADIUS)
  ty = random(RADIUS, 240 - RADIUS)
  drawTarget()
}

function newGame() {
  score = 0
  secs = 30
  playing = true
  ScoreLbl.text = "Score: 0"
  TimeBar.value = 30
  Mover.enabled = true
  Clock.enabled = true
  moveTarget()
}

function gameOver() {
  playing = false
  Mover.enabled = false
  Clock.enabled = false
  drawTarget()
  if (score > best) {
    best = score
    BestLbl.text = `Best: ${best}`
    writeFile(SAVED, JSON.stringify({best: best}))
    msgbox(`New best score: ${score}!`, {title: "Bullseye"})
  } else {
    msgbox(`Time's up. You scored ${score}.`, {title: "Bullseye"})
  }
}

function Form_load() {
  try {
    best = JSON.parse(readFile(SAVED)).best
  } catch (error) {
    best = 0              // never played before
  }
  BestLbl.text = `Best: ${best}`
  drawTarget()
}

function Field_mouseDown(button, x, y) {
  if (!playing) return
  if ((x - tx) ** 2 + (y - ty) ** 2 <= RADIUS ** 2) {
    score += 1
    ScoreLbl.text = `Score: ${score}`
    moveTarget()
  }
}

function Mover_timer() {
  moveTarget()
}

function Clock_timer() {
  secs -= 1
  TimeBar.value = secs
  if (secs <= 0) gameOver()
}

function NewGame_click() {
  newGame()
}

function mnuNew_click() {
  newGame()
}

function mnuQuit_click() {
  Form.close()
}

function mnuAbout_click() {
  msgbox("Bullseye 1.0\nClick the target. Be quick!", {title: "About Bullseye"})
}
```

`Math.random()` gives a number from 0 up to, but not including, 1. The `random` helper stretches that to the range you ask for and drops the fraction. The line that decides a hit is Pythagoras: it asks whether the click is no farther from the centre than the radius. (`**` is “to the power of.”)

## Step 4: Run and Test

Run it. Press **New Game**. Click the target as it hops. Let the clock run out and see the message. Close and run again: the best score is still there.

## Step 5: Trouble?

- Nothing happens when you click? Check the procedure is called `Field_mouseDown`, with a capital D and *three* arguments.
- Something moves before you press New Game? A timer was left **Enabled** in the designer.
- The score never gets past 1? You wrote `let score` inside a procedure: see the caution in Hour 11.
- Put a breakpoint (F9) on the `if ((x - tx)…` line, click the canvas, and use the Variables pane to see where the target really is. The timers wait while the program is stopped.

## Step 6: Make It Yours

- Make the target shrink as the score goes up, so that the game gets harder.
- Add a difficulty set of option buttons (*Easy*, *Medium*, *Hard*) that change `Mover.interval`.
- Make a noise: `beep()` is the simplest, and `play("c5e e g")` plays a little tune. The letters are notes; the number is the octave, and the letter after it the length (`w`, `h`, `q`, `e`, `s` for whole, half, quarter, eighth, sixteenth).
- Add a second form with a “How to play” message.
- Give it an icon and put it on the desktop.

## Goodbye (For Now)

You started this book knowing nothing about Builder. You can now draw a form, attach code to anything on it, handle the keyboard and mouse, build menus, open more windows, keep data on disk, find bugs with a debugger, and give your program a home on the desktop. You’ve built a greeter, a tip calculator, a stopwatch, a sketch pad, a text editor and a game.

And you have been writing JavaScript all along, the language of every page on the web. Everything else it can do, and there is a great deal, is at your disposal. Go and make something.

# Appendix A: Answers to the Quizzes {.unnumbered}

**Hour 1.** (1) Design a form, place controls, write event procedures, run. (2) An event procedure. (3) Cmd+R.

**Hour 2.** (1) The Output window. (2) **View \> Toolbox**. (3) What is selected: a control, or the form when nothing is.

**Hour 3.** (1) `Label2`. (2) `Text1.text`. (3) When the form first appears.

**Hour 4.** (1) That procedure is cut short and the mistake is shown in Output; the program carries on. (2) A `.rbp` file, in Programs. (3) Select it in Files and choose **File \> Save a Copy to This Device**.

**Hour 5.** (1) It opens the window in the middle of the desktop. (2) Drag a box round them, or Shift-click. (3) **Make Same Size** (or Make Same Width and Make Same Height).

**Hour 6.** (1) `Text1.text`. (2) `Button1.visible = false`. (3) It is renamed to match the control’s new name.

**Hour 7.** (1) **Default**. (2) It aligns the text to the right (east). (3) The label of the button that was pressed, such as `"OK"` or `"Yes"`.

**Hour 8.** (1) No limit. (2) `change`. (3) A TextBox is one line, a TextArea many lines with scroll bars.

**Hour 9.** (1) **Group**. (2) `click`. (3) `true` or `false`, the same as `checked`.

**Hour 10.** (1) `-1`. (2) `doubleClick`. (3) `List1.items = []`.

**Hour 11.** (1) A quarter of a second. (2) So that they last from one event to the next. (3) No; it is invisible while the program runs.

**Hour 12.** (1) The top-left corner. (2) They move with it. (3) It is scaled down to fit.

**Hour 13.** (1) `Names_doubleClick`. (2) By returning `false`. (3) At the top level of the Code window, outside every procedure.

**Hour 14.** (1) Return `false` from `keyPress`. (2) The top-left corner of the control. (3) `lostFocus`.

**Hour 15.** (1) Select the control and choose **Edit \> Add to Control Array**. (2) `index`. (3) Group boxes and timers.

**Hour 16.** (1) Give an item the caption `-`. (2) `mnuPrint_click`. (3) `caption`, `enabled` and `checked`.

**Hour 17.** (1) It waits until the form is closed. (2) `null`. (3) When no form is left on the screen.

**Hour 18.** (1) `null`. (2) It throws an error, which you can `catch`. (3) `writeFile` writes strings, and the settings are an object.

**Hour 19.** (1) F9. (2) It stops before that line and the Debug window shows the situation. (3) It stops a running program at the next line of your code that runs.

**Hour 20.** (1) Step Over. (2) Step Out. (3) Running JavaScript in the program while it is stopped (or running): to look at variables and to try changes.

**Hour 21.** (1) The person using the desktop. (2) It returns the colour to the theme’s own. (3) 64 × 64 pixels.

**Hour 22.** (1) Builder makes an object for every control and gives them to your code by name. (2) With `.widget`. (3) Other events: a timer may tick, a button may be pressed.

**Hour 23.** (1) It saves the program. (2) The RetroUI desktop in a browser, and your `.rbp` file. (3) Files it has written, such as settings.

**Hour 24.** (Project: no quiz.)

# Appendix B: Controls at a Glance {.unnumbered}

| Control | Names start | Main events | Notable properties |
|------------------|------------------|------------------|------------------|
| Label | `Label` | `click` | `text`; in the designer, Font and Alignment |
| Button | `Button` | `click` | `text`; in the designer, Default |
| TextBox | `Text` | `change`, `enter` | `text`, `value`, `password`, `maxlength`, `locked` |
| TextArea | `Memo` | `change` | `text`; in the designer, Word Wrap |
| CheckBox | `Check` | `click` | `checked`, `text` |
| RadioButton | `Option` | `click` | `checked`, `text`; in the designer, Group |
| ListBox | `List` | `select`, `doubleClick` | `items`, `index`, `text` |
| ComboBox | `Combo` | `select` | `items`, `index`, `text` |
| Slider | `Slider` | `change` | `value`, `minimum`, `maximum`; in the designer, Vertical |
| Image | `Image` | `click` | `picture`, `stretch` |
| Canvas | `Canvas` | `click` | `line()`, `rect()`, `oval()`, `circle()`, `polygon()`, `write()`, `pset()`, `clear()` |
| GroupBox | `Group` | none | `text`, `back` |
| ProgressBar | `Progress` | none | `value`, `maximum` |
| Timer | `Timer` | `timer` | `interval`, `enabled` |

**Extra events.** Every control but the Timer: `mouseDown(button, x, y)`, `mouseMove(x, y)`, `mouseUp(button, x, y)`. Text boxes, text areas and list boxes: `keyPress(key)`, `keyDown(key)`, `keyUp(key)`, `gotFocus()`, `lostFocus()`. The form: `Form_load`, `Form_unload`, `Form_resize`, and key and mouse events.

**Shared properties.** `enabled`, `visible`, `left`, `top`, `width`, `height`, `back`, `fore`, `fontsize`, `bold`, `italic`, `tip`, `pointer`, `focus()`, `widget`. (Not every control has all of them.)

**The form.** `Form.title`, `.width`, `.height`, `.left`, `.top`, `.back`, `.center()`, `.show()`, `.show({modal: true})`, `.hide()`, `.close()`.

**Functions.** These wait for their answer by themselves where they need to:

| Function | Gives |
|------------------------------------|------------------------------------|
| `msgbox(message, {title, buttons, icon, default})` | the label of the button pressed |
| `inputbox(prompt, {title, default})` | the text, or `null` |
| `wait(seconds)` | nothing; it pauses the procedure |
| `chooseFile([".txt"])`, `chooseSaveFile("name.txt")` | a path, or `null` |
| `readFile(path)` | the text in a file |
| `writeFile(path, text)` | nothing you need |
| `chooseColor("#ff0000")` | a colour, or `null` |
| `print(…)` | nothing; it writes to Output |
| `beep()`, `play("c4q d e f")` | nothing; they make a noise |

# Appendix C: Keyboard Shortcuts {.unnumbered}

On non-Mac systems read **Cmd** as **Ctrl**. In a browser tab, the browser may take some of these for itself; the menus always work.

| Command | Keys |
|------------------------------------|------------------------------------|
| New Project / Open / Save / Save As | Cmd+N / Cmd+O / Cmd+S / Cmd+Shift+S |
| Quit | Cmd+Q |
| Undo / Redo | Cmd+Z / Cmd+Shift+Z |
| Cut / Copy / Paste | Cmd+X / Cmd+C / Cmd+V |
| Duplicate / Select All | Cmd+D / Cmd+A |
| Find / Find Next | Cmd+Shift+F / Cmd+G |
| Code window / Form window / Properties | Cmd+E / Cmd+Shift+E / Cmd+I |
| Menu Editor | Cmd+Shift+M |
| Run / End | Cmd+R / Cmd+. |
| Toggle Breakpoint | F9 |
| Continue | F5 |
| Step Into / Step Over / Step Out | F8 / Shift+F8 / Cmd+Shift+F8 |
| Delete selected control | Delete |
| Nudge selected control (1 pixel / 8 pixels) | Arrow keys / Shift+arrow keys |
| Drag without the grid | Hold Option (Alt) |

# Appendix D: From Python to JavaScript {.unnumbered}

If you have used the Python version of Builder, or its book, this is what changes in your code. (Builder does most of it for you when you open a `.py` program.)

| In Python | In JavaScript |
|------------------------------------|------------------------------------|
| `def Button1_click():` | `function Button1_click() { … }` |
| `Text1_key_press`, `List1_double_click` | `Text1_keyPress`, `List1_doubleClick` |
| `"Hello, %s!" % name` | `` `Hello, ${name}!` `` |
| `"%.2f" % total` | `total.toFixed(2)` |
| `True`, `False`, `None` | `true`, `false`, `null` |
| `and`, `or`, `not` | `&&`, `||`, `!` |
| `global score` | not needed; make it once with `let score = 0` |
| `len(List1.items)` | `List1.items.length` |
| `List1.items.append("x")` | `List1.items.push("x")` |
| `del List1.items[2]` | `List1.items.splice(2, 1)` |
| `msgbox("Sure?", buttons="yesno")` | `msgbox("Sure?", {buttons: "yesno"})` |
| `Form2.show(modal=True)` | `Form2.show({modal: true})` |
| `"Return"`, `"Up"` | `"Enter"`, `"ArrowUp"` |
| `try` / `except` | `try` / `catch` |

# Appendix E: Glossary {.unnumbered}

**Array.** A list of values, numbered from 0. JavaScript writes one in square brackets.

**Array (control array).** Several controls with one name and shared procedures, told apart by `index`.

**Breakpoint.** A line where a running program stops so you can inspect it.

**Caption.** The text a control shows; in code, its `text`.

**Control.** Any item on a form: label, button, list and so on.

**Disk.** The desktop’s own store of files, kept by the browser.

**Event.** Something that happens to a control or form: click, key, tick.

**Event procedure.** A function named `Control_event` that runs when the event happens.

**Form.** A window you design. The first is the startup form, `Form` in code.

**Immediate pane.** Part of the Debug window for running JavaScript in the program.

**Modal.** Blocking the other windows until it is closed.

**`NaN`.** “Not a number”: what arithmetic gives when it makes no sense.

**Project.** The forms, controls and code of one program.

**Property.** A named fact about a control or form that you can read and set.

**Theme.** The set of drawing rules that give RetroUI windows and controls a particular system’s look.

**Toolbox.** The window of tools for drawing controls.

**Variable.** A named value. Made inside a procedure, it lasts until the procedure ends; made outside, as long as the program runs.
