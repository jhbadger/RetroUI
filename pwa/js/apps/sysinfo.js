// About This Computer.  After demo_sysinfo.py, with what a browser may know.
import * as fs from "../fs.js";
import { iconImage, running } from "../app.js";
import { getTheme } from "../theme.js";
import { Button, Label, Progress, h, row, spring } from "../ui.js";
import { windows } from "../windows.js";
import { copyText, helpWindow } from "./common.js";

const born = Date.now() - performance.now();
export const ago = (ms) => {
  const m = Math.floor(ms / 60000), d = Math.floor(m / 1440), hr = Math.floor(m / 60) % 24, s = (n, w) => `${n} ${w}${n === 1 ? "" : "s"}`;
  return m < 1 ? "less than a minute" : [d && s(d, "day"), hr && s(hr, "hour"), !d && s(m % 60, "minute")].filter(Boolean).join(", ");
};
const system = () => {
  const ua = navigator.userAgent, os = [[/iPhone|iPad/, "iOS"], [/Android/, "Android"], [/Mac/, navigator.maxTouchPoints > 1 ? "iPadOS" : "macOS"], [/Windows/, "Windows"], [/CrOS/, "ChromeOS"], [/Linux/, "Linux"]].find(([r]) => r.test(ua))?.[1] || "An unknown system";
  const b = [["Edge", /Edg\/(\d+)/], ["Opera", /OPR\/(\d+)/], ["Firefox", /(?:Firefox|FxiOS)\/(\d+)/], ["Chrome", /(?:Chrome|CriOS)\/(\d+)/], ["Safari", /Version\/([\d.]+).*Safari/]].map(([n, r]) => [n, r.exec(ua)?.[1]]).find((x) => x[1]);
  return [os, b ? b.join(" ") : "An unknown browser"];
};
function graphics() {
  try {
    const gl = document.createElement("canvas").getContext("webgl"), ext = gl.getExtension("WEBGL_debug_renderer_info"), s = gl.getParameter(ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER);
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return s;
  } catch {
    return "Unknown";
  }
}
export async function facts() {
  const [os, browser] = system(), s = await navigator.storage?.estimate?.().catch(() => null), installed = matchMedia("(display-mode: standalone)").matches || navigator.standalone;
  const files = (dir) => fs.list(dir).reduce((n, e) => n + (e.dir ? files(e.path) : 1), 0), off = await navigator.serviceWorker?.getRegistration?.().catch(() => null);
  return { storage: s, list: [["Browser", browser], ["System", os], ["Processor", navigator.hardwareConcurrency ? `${navigator.hardwareConcurrency} cores` : "Unknown"], navigator.deviceMemory && ["Memory", `${navigator.deviceMemory} GB or more`], ["Graphics", graphics()], ["Display", `${screen.width} × ${screen.height}, ${Math.round((window.devicePixelRatio || 1) * 100) / 100}×`],
    ["Files", `${files("/")} on the disk` + (s ? `, ${fs.sizeText(s.usage)} in use` : "")], ["Programs", `${running.size} running, ${windows.length} windows`], ["Network", navigator.onLine ? "Connected" : "Not connected"], ["Works offline", off?.active ? "Yes" : "Not yet"], ["Installed", installed ? "Yes" : "No, open in a browser tab"], ["Theme", getTheme().title], ["Running for", ago(Date.now() - born)]].filter(Boolean) };
}
export default async function sysinfo(app) {
  const pic = iconImage("sysinfo"), art = h("canvas", { width: pic.width, height: pic.height, style: "width: 64px; height: 64px; flex: none" }), rows = h("div.form.small"), bar = Progress({ max: 100 }), used = Label("", { className: "label small" }), under = Label("", { className: "label small" });
  art.getContext("2d").drawImage(pic, 0, 0);
  const text = async () => (await facts()).list.map(([k, v]) => `${(k + ":").padEnd(16)}${v}`).join("\n");
  async function refresh() {
    const { list, storage: s } = await facts();
    if (app.ended) return;
    rows.replaceChildren(...list.flatMap(([k, v]) => [Label(k + ":"), Label(v, { style: "max-width: 260px; white-space: normal" })]));
    under.textContent = `${list[0][1]} on ${list[1][1]}`;
    const pc = s?.quota ? (100 * s.usage) / s.quota : 0;
    bar.value = pc;
    used.textContent = s?.quota ? `${pc < 1 ? "less than 1" : Math.round(pc)}% of ${fs.sizeText(s.quota)}` : "unknown";
  }
  const report = async () => helpWindow(app, "System Report", `RetroUI, the JavaScript edition\n${new Date().toLocaleString()}\n\n${await text()}\n\n${navigator.userAgent}\n`, win), copy = async () => copyText(await text());
  const win = app.window({ title: "About This Computer", resizable: false, menus: [["File", [{ label: "Refresh", command: refresh }, { label: "More Info…", command: report, accel: "Cmd+I" }, { label: "Copy Info", command: copy, accel: "Cmd+C" }, "-", { label: "Close", command: () => win.close(), accel: "Cmd+W" }]]] },
    h("div.col.pad", { style: "gap: 12px; min-width: 340px" }, row(art, h("div.col.tight", Label("RetroUI", { className: "label title-font" }), Label("The JavaScript edition"), under)), rows, row(Label("Storage used:"), h("div", { style: "width: 120px" }, bar), used), h("div.row.buttons", spring(), Button("More Info…", report), Button("Copy", copy), Button("OK", () => win.close(), { isDefault: true }))));
  app.every(5000, refresh);
  app.onTheme(refresh);
  await refresh();
}
