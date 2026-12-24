// The user's desktop pattern, colour and font choices, on top of the theme.
import * as config from "./config.js";
import { parseColor } from "./tkcanvas.js";

// tiled patterns: name -> [title, rows]; "#" is the ink, "." the base
export const PATTERNS = {
  bubbles: ["Bubbles", [
    "................",
    "...#####....##..",
    "..#.....#..#..#.",
    ".#.##....#.#..#.",
    ".#.......#..##..",
    ".#.......#......",
    ".#.......#......",
    ".#.......#......",
    "..#.....#.......",
    "...#####...####.",
    "..........##..##",
    "..##......#....#",
    ".#..#.....#....#",
    ".#..#.....##..##",
    "..##.......####.",
    "................"]],
  dots: ["Dots", [
    "#...",
    "....",
    "..#.",
    "...."]],
  checker: ["Checkerboard", [
    "#.",
    ".#"]],
  blocks: ["Blocks", [
    "####....",
    "####....",
    "####....",
    "####....",
    "....####",
    "....####",
    "....####",
    "....####"]],
  diagonal: ["Diagonal stripes", [
    "#...",
    ".#..",
    "..#.",
    "...#"]],
  bricks: ["Bricks", [
    "########",
    "#.......",
    "#.......",
    "#.......",
    "########",
    "....#...",
    "....#...",
    "....#..."]],
  grid: ["Grid", [
    "########",
    "#.......",
    "#.......",
    "#.......",
    "#.......",
    "#.......",
    "#.......",
    "#......."]],
  weave: ["Weave", [
    "##..",
    "#..#",
    "..##",
    ".##."]],
};
export const DESKTOP_PATTERNS = [["theme", "Theme default"], ["solid", "Solid colour"],
  ...Object.entries(PATTERNS).map(([k, v]) => [k, v[0]])];
export const FONT_SCALES = [[0.9, "Small"], [1, "Normal"], [1.2, "Large"], [1.4, "Extra large"]];

export const hex = (r, g, b) =>
  "#" + [r, g, b].map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0")).join("");
export const blend = (a, b, t) => {
  const x = parseColor(a), y = parseColor(b);
  return hex(...x.map((v, i) => v + (y[i] - v) * t));
};
export const luminance = (c) => {
  const [r, g, b] = parseColor(c);
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255;
};
const inkFor = (base) => (luminance(base) > 0.45 ? blend(base, "#000000", 0.28) : blend(base, "#ffffff", 0.3));

export function paint_desktop(c, w, h, theme, settings = null) {
  const [pattern, color] = settings || [config.get("desktop_pattern", "theme"), config.get("desktop_color")];
  if (pattern === "theme" && !color) return theme.paint_desktop(c, w, h);
  const base = color || theme.colors.desktop;
  c.clear();
  c.create_rectangle(0, 0, w, h, { fill: base });
  if (PATTERNS[pattern]) c.tile(0, 0, w, h, PATTERNS[pattern][1], inkFor(base), base);
}

// Theme.font asks this for each role: [families, px, weight].
export function adjust_font(key, families, px, weight) {
  const scale = +config.get("font_scale", 1) || 1;
  if (["ui", "small", "text"].includes(key) && scale !== 1) px = Math.max(7, Math.round(px * scale));
  const fam = key === "text" ? config.get("font_text") : ["ui", "small"].includes(key) ? config.get("font_ui") : null;
  if (typeof families === "string") families = [families];
  return [fam ? [fam, ...families] : families, px, weight];
}

// Black-and-white and greyscale themes (System 6, NeXTSTEP...).
export const isMono = (theme) => Object.values(theme.colors).every((v) =>
  typeof v !== "string" || v.length !== 7 || (v.slice(1, 3) === v.slice(3, 5) && v.slice(3, 5) === v.slice(5, 7)));
