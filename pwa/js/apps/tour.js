// Widget Tour: every control, to see what the current theme does with it.
import { Button, Check, Field, Group, Icon, Label, List, Progress, Radio, Separator, Slider, TextArea, Var, col, h, row, spring } from "../ui.js";
import { Combo } from "../menus.js";
import { alert, askColor, askFont, askString, confirm, openFile } from "../dialogs.js";
import { getTheme, themes } from "../theme.js";
import { themeMenu } from "../app.js";

export default function tour(app) {
  const size = new Var("medium"), progress = Progress({ value: 40 });
  const text = TextArea("This is a text box in the theme's own font.\n\nPick another theme from the Theme menu and everything here is drawn again on the spot.");
  const win = app.window({ title: "Widget Tour", width: 560, height: 400, menus: [
    ["File", [
      { label: "Open…", accel: "Cmd+O", command: () => openFile() },
      { label: "Not Today", disabled: true }, "-",
      { label: "Close", command: () => win.close() }]],
    ["Theme", themeMenu],
    ["Dialogs", [
      { label: "Note…", command: () => alert("This is a note.") },
      { label: "Caution…", command: () => confirm("Shall we go on?") },
      { label: "Stop…", command: () => alert("Something went wrong.  (Not really.)", { icon: "stop" }) },
      { label: "Question…", command: async () => {
        const name = await askString("What is your name?");
        if (name) alert(`Hello, ${name}!`);
      } }, "-",
      { label: "Colour…", command: () => askColor("#3366cc") }, { label: "Font…", command: () => askFont() }]],
    ["Size", [["small", "Small"], ["medium", "Medium"], ["large", "Large"]].map(([v, label]) => ({ label, radio: size, value: v }))],
  ] },
  h("div.row.pad.fill.top.tour", { style: { alignItems: "stretch" } },
    h("div.col", { style: { width: "210px" } },
      Group("Check boxes", col(Check("Sound", true), Check("Colour", false), Check("Unavailable", true, null, { disabled: true }))),
      Group("Size", col(Radio("Small", size, "small"), Radio("Medium", size, "medium"), Radio("Large", size, "large"))),
      Label("Progress"), progress, Slider({ value: 40, onchange: (v) => (progress.value = v) }),
      row(Icon("note"), Icon("caution"), Icon("stop"))),
    h("div.col.fill", row(Label("Name:"), Field("", { size: 14 }), Combo(["Red", "Green", "Blue"], 1)),
      text, Object.assign(List(themes.map((t) => t.title), { onopen: () => 0 }), { style: "height: 90px; flex: none" }), Separator(),
      h("div.row", Button("Disabled", null, { disabled: true }), spring(), Button("Cancel", () => win.close()),
        Button("OK", () => alert(`You are looking at ${getTheme().title}.`), { isDefault: true })))));
}
