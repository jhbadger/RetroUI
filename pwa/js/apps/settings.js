// Control Panels: theme, desktop and fonts, applied as you choose.
import * as config from "../config.js";
import { DESKTOP_PATTERNS, FONT_SCALES, paint_desktop } from "../appearance.js";
import { getTheme, restyle, setTheme, themes, themeNamed } from "../theme.js";
import { Button, Group, Label, List, col, h, painted, row, soon, spring } from "../ui.js";
import { Combo } from "../menus.js";
import { ColorWell, confirm, installedFamilies } from "../dialogs.js";
import * as fs from "../fs.js";

export default function settings(app) {
  const names = themes.map((t) => t.name);
  const preview = painted("div.preview", {
    paint: (c, w, ht) => {
      const t = themeNamed(names[list.index] || getTheme().name);
      paint_desktop(c, w, ht, t);
      const sub = (x, y, ww, hh, fn) => {
        c.ctx.save();
        c.ctx.translate(x, y);
        fn(Object.create(c, { clear: { value: () => {} }, configure: { value: (o) => o.bg && !c.busy && 0 } }), ww, hh);
        c.ctx.restore();
      };
      const m = t.window_metrics("document"), W = w - 40, H = ht - 40;
      sub(20, 18, W, H, (p) => t.paint_window(p, W, H, "document", t.title, true, null, true, true, true));
      const bx = 20 + m.left, by = 18 + m.top, bw = W - m.left - m.right;
      c.create_rectangle(bx, by, bx + bw, 18 + H - m.bottom, { fill: t.colors.window });
      const mh = t.menubar_height(), labels = ["File", "Edit", "View"];
      if (!t.popup_menus) sub(bx, by, bw, mh, (p) => t.paint_menubar(p, bw, mh, labels, t.menubar_layout(labels), 1));
      let y = by + mh + 12;
      const [tw, th] = t.toggle_size("Sound", "check");
      sub(bx + 12, y, tw, th, (p) => t.paint_toggle(p, tw, th, "Sound", "check", true, false, false));
      const [rw, rh] = t.toggle_size("Large", "radio");
      sub(bx + 30 + tw, y, rw, rh, (p) => t.paint_toggle(p, rw, rh, "Large", "radio", true, false, false));
      y += th + 12;
      sub(bx + 12, y, bw - 24, t.progress_height, (p) => t.paint_progress(p, bw - 24, t.progress_height, 0.6, false, 0));
      const [ow, oh] = t.button_size("OK", 60);
      sub(bx + bw - ow - 12, 18 + H - m.bottom - oh - 10, ow, oh, (p) => t.paint_button(p, ow, oh, "OK", false, false, true, false));
    },
  });
  Object.assign(preview.style, { width: "300px", height: "220px" });
  const list = List(themes.map((t) => t.title), { onselect: () => soon(preview), onopen: (t, i) => setTheme(names[i]) });
  Object.assign(list.style, { width: "230px", height: "220px", flex: "none" });
  list.select(names.indexOf(getTheme().name), false);

  const apply = (c) => {
    config.set(c);
    restyle();
  };
  const patterns = Combo(DESKTOP_PATTERNS.map((p) => p[1]), DESKTOP_PATTERNS.findIndex((p) => p[0] === config.get("desktop_pattern", "theme")),
    (i) => apply({ desktop_pattern: DESKTOP_PATTERNS[i][0] }));
  const colour = ColorWell(config.get("desktop_color", ""), (v) => apply({ desktop_color: v || null }), true);
  const scale = Combo(FONT_SCALES.map((s) => s[1]), Math.max(0, FONT_SCALES.findIndex((s) => s[0] === config.get("font_scale", 1))),
    (i) => apply({ font_scale: FONT_SCALES[i][0] }));
  const fams = ["Theme's own", ...installedFamilies()];
  const font = (key) => Combo(fams, Math.max(0, fams.indexOf(config.get(key))), (i) => apply({ [key]: i ? fams[i] : null }));

  const win = app.window({ title: "Control Panels", pad: 10 },
    col(
      Group("Theme", row(list, col(preview, h("div.row", spring(), Button("Use This Theme", () => setTheme(names[list.index]), { isDefault: true }))))),
      row(
        Group("Desktop", h("div.form", Label("Pattern:"), patterns, Label("Colour:"), colour)),
        Group("Fonts", h("div.form", Label("Size:"), scale, Label("Interface:"), font("font_ui"), Label("Text:"), font("font_text"))),
        col(Button("Reset", () => {
          apply({ desktop_pattern: null, desktop_color: null, font_scale: null, font_ui: null, font_text: null });
          win.close();
        }), Button("Erase Disk…", async () => {
          if (!(await confirm("Erase every file and setting RetroUI keeps in this browser?  This can't be undone.", { yes: "Erase" }))) return;
          for (const m of fs.list("/")) await fs.trash(m.path);
          await fs.emptyTrash();
          localStorage.removeItem("retroui.config");
          location.reload();
        })))));
  app.onTheme(() => list.select(names.indexOf(getTheme().name), false));
}
