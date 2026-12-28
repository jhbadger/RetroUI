// An example to take apart: File > Example Presentation.
import { Deck, newId, newSlide, textBox } from "./slides-model.js";

const box = (o) => textBox({ id: newId(), ...o });
export function example() {
  const d = new Deck("wide", "boardroom"), slides = [];
  const add = (layout, texts, more = {}, objs = []) => {
    const s = Object.assign(newSlide(layout, d.W), more);
    texts.forEach((t, i) => s.objs[i] && (s.objs[i].text = t));
    s.objs.push(...objs);
    slides.push(s);
    return s;
  };
  add("title", ["Welcome to Slides", "A presentation about presentations"], { notes: "Press T during the show to see these notes, with the next slide beside them." });
  const s2 = add("bullets", ["Say it a line at a time", "Each click brings the next line\nLines can be set in under others\n\tTab sets a line in\n\tShift and Tab bring it back\nWords can be bold, or in any colour"], { trans: "push", notes: "Show > Build, with Line by Line." });
  s2.objs[1].build = { fx: "left", n: 1, by: "line" };
  const t = s2.objs[1].text, bold = t.indexOf("bold"), any = t.indexOf("any colour");
  s2.objs[1].runs = [[bold, {}], [4, { b: true }], [any - bold - 4, {}], [10, { color: "@2" }]];
  const s3 = add("only", ["Draw it"], { trans: "wipe", notes: "Every shape can hold words: click it again and type." });
  const shape = (more) => box({ align: "center", valign: "middle", fit: true, size: 24, fill: "@1", line: "@tx", color: "@on", shadow: true, ...more });
  s3.objs.push(shape({ shape: "round", x: 90, y: 190, w: 200, h: 110, text: "An idea" }), shape({ shape: "arrow", x: 320, y: 195, w: 150, h: 100, fill: "@2", text: "" }), shape({ shape: "burst", x: 500, y: 140, w: 330, h: 230, fill: "@3", text: "Applause!", size: 30, b: true, build: { fx: "grow", n: 1 } }),
    { id: newId(), k: "line", x: 190, y: 440, x2: 770, y2: 440, line: "@ti", lw: 5, arrow: 3 }, box({ x: 330, y: 455, w: 300, h: 40, text: "All of it can be moved", size: 22, align: "center" }));
  const s4 = add("only", ["Show the numbers"], { trans: "split", notes: "Double-click the chart to change its numbers." });
  s4.objs.push({ id: newId(), k: "chart", type: "Column", x: 60, y: 135, w: 480, h: 350, color: "@tx", data: ",1984,1987,1990\nOverheads,90,70,40\nSlides,20,45,60\nNaps,10,15,25" },
    { id: newId(), k: "table", x: 580, y: 170, w: 320, h: 240, size: 22, color: "@tx", head: true, data: "Room,Seats\nMain hall,240\nLibrary,35\nBoiler room,4" });
  add("quote", ["If you can't say it on one slide, use the next one.", "Every speaker, sooner or later"], { trans: "dissolve" });
  add("section", ["Now make your own", "File > New, or Slide > Design… to see this one in other colours"], { trans: "iris" });
  d.slides = slides;
  d.footer = { text: "Slides", numbers: true };
  return d;
}
