// The faces of the clock, from the Python program's drawing code.
import { enumerate, fmt, has, mod, range, round } from "../pyish.js";
import { make_font } from "../tkcanvas.js";

// A Date as the faces want it.
export const moment = (d) => ({ date: d, hour: d.getHours(), minute: d.getMinutes(), second: d.getSeconds(), microsecond: d.getMilliseconds() * 1000, day: d.getDate(),
  hm: `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}` });
export const date_text = (now) => now.date.toLocaleDateString("en-GB", { weekday: "long" }) + ", " + now.date.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
export function oval(c, cx, cy, rx, ry, opts) {
  if (typeof ry === "object") [ry, opts] = [rx, ry];
  c.create_oval(cx - rx, cy - ry, cx + rx, cy + ry, opts);
}
class Style {}


// The hour as shown: 0-23, or 1-12 on a 12-hour clock.
export function display_hour(now, h24) {
  if (h24) {
    return now.hour;
  }
  return mod(now.hour, 12) || 12;
}

export function am_pm(now) {
  return now.hour < 12 ? "AM" : "PM";
}

// The digits to show, as a list of characters for hh mm (and ss); the
// first hour digit is a space on a 12-hour clock for hours 1-9.
export function clock_digits(now, h24, seconds) {
  let h, hh, out;
  h = display_hour(now, h24);
  hh = h24 ? fmt("%02d", [h]) : fmt("%2d", [h]);
  out = [hh[0], hh[1], String(Math.floor(now.minute / 10)), String(mod(now.minute, 10))];
  if (seconds) {
    out.push(String(Math.floor(now.second / 10)), String(mod(now.second, 10)));
  }
  return out;
}

// Degrees clockwise from 12 for the hour, minute and second hands, moving
// smoothly (the minute hand creeps with the seconds).
export function hand_angles(now) {
  let s, m, h;
  s = now.second + now.microsecond / 1000000.0;
  m = now.minute + s / 60.0;
  h = mod(now.hour, 12) + m / 60.0;
  return [h * 30.0, m * 6.0, s * 6.0];
}

// The time in words as two lines: ("It's quarter past", "three"),
// ("It's", "noon"), ("It's", "six o'clock").
export function time_in_words_lines(now) {
  let nums, m, h, near, hour, phrase;
  nums = ["twelve", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven"];
  m = now.minute; h = now.hour;
  if (m >= 58 || m <= 2) {
    if (m >= 58) {
      h = mod(h + 1, 24);
    }
    if (h === 0) {
      return ["It's", "midnight"];
    }
    if (h === 12) {
      return ["It's", "noon"];
    }
    return ["It's", fmt("%s o'clock", [nums[mod(h, 12)]])];
  }
  near = Math.trunc(round(m / 5.0)) * 5;
  hour = near > 30 ? mod(h + 1, 24) : h;
  phrase = {
    5: "five past",
    10: "ten past",
    15: "quarter past",
    20: "twenty past",
    25: "twenty-five past",
    30: "half past",
    35: "twenty-five to",
    40: "twenty to",
    45: "quarter to",
    50: "ten to",
    55: "five to",
  }[near];
  return ["It's " + phrase, nums[mod(hour, 12)]];
}

// Binary-coded decimal: [(digit, [bits 8,4,2,1 as booleans])...] for h h m m s s.
export function bcd_columns(now, h24 = true) {
  let digits;
  digits = fmt("%02d%02d%02d", [display_hour(now, h24), now.minute, now.second]);
  return [...digits].map((ch) => [Math.trunc(ch), [...[8, 4, 2, 1]].map((b) => !!((Math.trunc(ch) & b)))]);
}

// Degrees from the vertical of a pendulum at time ``t`` seconds.
export function pendulum_angle(t, amplitude = 9.0, period = 2.0) {
  return amplitude * Math.sin(2 * Math.PI * t / period);
}

// Where the alarm hand points on a 12-hour dial for a datetime.
export function alarm_hand_angle(when) {
  return (mod(when.hour, 12) + when.minute / 60.0) * 30.0;
}

// '19:30' -> '7:30 PM' (or unchanged on a 24-hour clock).
export function format_alarm_time(time_text, h24) {
  let h, m;
  h = Math.trunc(time_text.slice(0, 2)); m = Math.trunc(time_text.slice(3));
  if (h24) {
    return fmt("%02d:%02d", [h, m]);
  }
  return fmt("%d:%02d %s", [mod(h, 12) || 12, m, h < 12 ? "AM" : "PM"]);
}

export function sin_cos(angle) {
  let a;
  a = ((angle) * Math.PI / 180);
  return [Math.sin(a), Math.cos(a)];
}

// The point ``r`` from (cx, cy) at ``angle`` degrees clockwise from 12.
export function polar(cx, cy, r, angle) {
  let s, c;
  [s, c] = sin_cos(angle);
  return [cx + r * s, cy - r * c];
}

// A tapered hand: wide at the hub, narrowing to ``tip`` (width) at the end.
export function hand(c, cx, cy, angle, length, width, tail = 0.0, fill = "#111", outline = "", tip = null) {
  let s, co, px, py, ex, ey, pts;
  [s, co] = sin_cos(angle);
  px = co; py = s;
  tip = tip == null ? 0.0 : tip;
  ex = cx + s * length; ey = cy - co * length;
  pts = [ex + px * tip / 2, ey + py * tip / 2, cx + px * width / 2, cy + py * width / 2, cx - s * tail, cy + co * tail, cx - px * width / 2, cy - py * width / 2, ex - px * tip / 2, ey - py * tip / 2];
  return c.create_polygon(pts, {fill: fill, outline: outline});
}

export function tick_marks(c, cx, cy, r_out, r_in_minor, r_in_major, minor_w, major_w, fill, major_fill = null) {
  let i, major, x1, y1, x2, y2;
  for (i = 0; i < 60; i++) {
    major = mod(i, 5) === 0;
    [x1, y1] = polar(cx, cy, r_out, i * 6);
    [x2, y2] = polar(cx, cy, major ? r_in_major : r_in_minor, i * 6);
    c.create_line(x1, y1, x2, y2, {width: major ? major_w : minor_w, fill: major ? major_fill || fill : fill});
  }
}

// A flashing red frame round the clock while an alarm rings.
export function ring_border(c, ctx, w, h) {
  if (ctx.flash) {
    c.create_rectangle(2, 2, w - 2, h - 2, {outline: "#ff2a1a", width: 4, fill: ""});
  }
}
export const SEGS = {
    "0": "abcdef",
    "1": "bc",
    "2": "abdeg",
    "3": "abcdg",
    "4": "bcfg",
    "5": "acdfg",
    "6": "acdefg",
    "7": "abc",
    "8": "abcdefg",
    "9": "abcdfg",
    " ": "",
  };

// The seven segments of a digit as polygons {name: [x1, y1, x2, y2...]}.
export function seg_polys(x, y, w, h, t, skew = 0.0) {
  let g, half, xl, xr, yt, ym, yb, raw, bottom, horiz, vert;
  g = 1.6; half = t / 2.0;
  xl = x + half; xr = x + w - half;
  yt = y + half; ym = y + h / 2.0; yb = y + h - half;
  horiz = (yc) => {
    let x0, x1;
    x0 = xl + half + g; x1 = xr - half - g;
    return [[x0 - half, yc], [x0, yc - half], [x1, yc - half], [x1 + half, yc], [x1, yc + half], [x0, yc + half]];
  };
  vert = (xc, ya, yb_) => {
    let y0, y1;
    y0 = ya + half + g; y1 = yb_ - half - g;
    return [[xc, y0 - half], [xc + half, y0], [xc + half, y1], [xc, y1 + half], [xc - half, y1], [xc - half, y0]];
  };
  raw = {
    a: horiz(yt),
    g: horiz(ym),
    d: horiz(yb),
    f: vert(xl, yt, ym),
    b: vert(xr, yt, ym),
    e: vert(xl, ym, yb),
    c: vert(xr, ym, yb),
  };
  bottom = y + h;
  return Object.fromEntries([...Object.entries(raw)].map(([k, pts]) => [k, [...pts].flatMap(([px, py]) => [...[px + skew * (bottom - py), py]].map((v) => v))]));
}

export function draw_segment_digit(c, x, y, w, h, t, ch, pal) {
  let lit, polys, name, pts;
  lit = (SEGS[ch] ?? "");
  polys = seg_polys(x, y, w, h, t, pal.skew);
  for ([name, pts] of Object.entries(polys)) {
    if (!has(lit, name)) {
      c.create_polygon(pts, {fill: pal.off, outline: ""});
    }
  }
  for ([name, pts] of Object.entries(polys)) {
    if (has(lit, name)) {
      c.create_polygon(pts, {fill: pal.on, outline: pal.glow || pal.on, width: pal.glow ? 2 : 1});
    }
  }
}

export function draw_colon(c, x, y, h, t, lit, pal, skew = 0.0) {
  let bottom, yy, xx;
  bottom = y + h;
  for (yy of [y + h * 0.32, y + h * 0.68]) {
    xx = x + skew * (bottom - yy);
    c.create_rectangle(xx - t / 2, yy - t / 2, xx + t / 2, yy + t / 2, {fill: lit ? pal.on : pal.off, outline: lit && pal.glow ? pal.glow : "", width: lit && pal.glow ? 2 : 1});
  }
}

export class SegmentStyle extends Style {
  group = "digital";
  size = [560, 260];
  constructor(key, title, pal) {
    super();
    [this.key, this.title, this.pal] = [key, title, pal];
  }

  draw(c, ctx) {
    let w, h, pal, digits, dw, dh, t, sw, sh, st, gap, colon_w, parts, total, x, y, skew, di, kind, width, big, top, height, small, lamp;
    [w, h] = this.size;
    pal = this.pal;
    c.create_rectangle(0, 0, w, h, {fill: pal.bezel, outline: ""});
    c.create_rectangle(10, 10, w - 10, h - 10, {fill: pal.bg, outline: pal.off, width: 2});
    digits = clock_digits(ctx.now, ctx.h24, ctx.seconds);
    dw = 74; dh = 132; t = 15;
    sw = 44; sh = 78; st = 9;
    gap = 9; colon_w = 26;
    parts = [["d", dw], ["d", dw], ["colon", colon_w], ["d", dw], ["d", dw]];
    if (ctx.seconds) {
      parts.push(["scolon", 16], ["s", sw], ["s", sw]);
    }
    total = [...parts].map(([_, width]) => width).reduce((a, b) => a + b, 0) + gap * (parts.length - 1);
    x = (w - total) / 2.0;
    y = ctx.date ? 58 : 52;
    skew = pal.skew;
    di = 0;
    for ([kind, width] of parts) {
      if (has(["d", "s"], kind)) {
        big = kind === "d";
        top = big ? y : y + dh - sh;
        draw_segment_digit(c, x, top, width, big ? dh : sh, big ? t : st, digits[di], pal);
        di += 1;
      } else {
        big = kind === "colon";
        [top, height] = big ? [y, dh] : [y + dh - sh, sh];
        draw_colon(c, x + width / 2.0, top, height, big ? t - 2 : st - 1, ctx.colon, pal, skew);
      }
      x += width + gap;
    }
    small = ["Helvetica", -13, "bold"];
    lamp = pal.text;
    if (!ctx.h24) {
      c.create_text(26, 34, {text: am_pm(ctx.now), anchor: "w", fill: lamp, font: small});
    }
    if (ctx.ringing) {
      if (ctx.flash) {
        c.create_text(w - 26, 34, {text: "RING!", anchor: "e", fill: lamp, font: small});
      }
    } else if (ctx.next_alarm != null) {
      c.create_text(w - 26, 34, {text: fmt("ALARM %s", [format_alarm_time(ctx.next_alarm.hm, ctx.h24)]), anchor: "e", fill: lamp, font: small});
    } else if (ctx.any_alarm) {
      c.create_text(w - 26, 34, {text: "ALARM", anchor: "e", fill: lamp, font: small});
    }
    if (ctx.date) {
      c.create_text(Math.floor(w / 2), h - 34, {text: date_text(ctx.now).toUpperCase(), fill: lamp, font: ["Helvetica", -15, "bold"]});
    }
    ring_border(c, ctx, w, h);
  }
}

export class BinaryStyle extends Style {
  key = "binary";
  title = "Binary (BCD)";
  group = "digital";
  size = [560, 330];
  draw(c, ctx) {
    let w, h, cols, n, spacing, left, groups, total, x0, valid, xs, x, i, rows_y, r, label, digit, bits, lit, cx, cy, a, b, name, pm;
    [w, h] = this.size;
    c.create_rectangle(0, 0, w, h, {fill: "#1c1517", outline: ""});
    c.create_rectangle(10, 10, w - 10, h - 10, {fill: "#0b0506", outline: "#3a2a2c", width: 2});
    cols = bcd_columns(ctx.now, ctx.h24);
    if (!ctx.seconds) {
      cols = cols.slice(0, 4);
    }
    n = cols.length;
    spacing = 64; left = 0;
    groups = [[0, 2, "HOURS"], [2, 4, "MINUTES"], [4, 6, "SECONDS"]].slice(0, ctx.seconds ? 3 : 2);
    total = n * spacing + (groups.length - 1) * 24;
    x0 = Math.floor((w - total) / 2) + Math.floor(70 / 2) + 8;
    valid = [2, 4, 3, 4, 3, 4];
    xs = [];
    x = x0;
    for (i = 0; i < n; i++) {
      xs.push(x);
      x += spacing + (has([1, 3], i) ? 24 : 0);
    }
    rows_y = [70, 120, 170, 220];
    for ([r, label] of enumerate(["8", "4", "2", "1"])) {
      c.create_text(xs[0] - 52, rows_y[r], {text: label, fill: "#c98a82", font: ["Helvetica", -15, "bold"]});
    }
    for ([i, [digit, bits]] of enumerate(cols)) {
      for (r = 0; r < 4; r++) {
        if (r < 4 - valid[i]) {
          continue;
        }
        lit = bits[r];
        cx = xs[i]; cy = rows_y[r];
        if (lit) {
          oval(c, cx, cy, 19, {fill: "#ff3b2a", outline: "#a31a10", width: 4});
          oval(c, cx - 6, cy - 7, 5, {fill: "#ff9a8c", outline: ""});
        } else {
          oval(c, cx, cy, 19, {fill: "#2b0b0b", outline: "#451212", width: 2});
        }
      }
      c.create_text(xs[i], 262, {text: String(digit), fill: "#ff6a58", font: ["Helvetica", -26, "bold"]});
    }
    for ([a, b, name] of groups) {
      c.create_text(Math.floor((xs[a] + xs[b - 1]) / 2), 38, {text: name, fill: "#c98a82", font: ["Helvetica", -13, "bold"]});
    }
    pm = ctx.h24 ? "" : am_pm(ctx.now);
    c.create_text(26, 306, {text: pm, anchor: "w", fill: "#ff6a58", font: ["Helvetica", -13, "bold"]});
    if (ctx.date) {
      c.create_text(Math.floor(w / 2), 306, {text: date_text(ctx.now).toUpperCase(), fill: "#ff6a58", font: ["Helvetica", -13, "bold"]});
    }
    if (ctx.any_alarm || ctx.ringing) {
      c.create_text(w - 26, 306, {text: ctx.ringing && ctx.flash ? "RING!" : !ctx.ringing ? "ALARM" : "", anchor: "e", fill: "#ff6a58", font: ["Helvetica", -13, "bold"]});
    }
    ring_border(c, ctx, w, h);
  }
}

export class WordsStyle extends Style {
  key = "words";
  title = "Word Clock";
  group = "digital";
  size = [560, 250];
  draw(c, ctx) {
    let w, h, line1, line2;
    [w, h] = this.size;
    c.create_rectangle(0, 0, w, h, {fill: "#14202b", outline: ""});
    c.create_rectangle(10, 10, w - 10, h - 10, {fill: "#0d1620", outline: "#2a3d50", width: 2});
    [line1, line2] = time_in_words_lines(ctx.now);
    c.create_text(Math.floor(w / 2), 92, {text: line1, fill: "#f3e9c6", font: ["Times", -44, "bold"]});
    c.create_text(Math.floor(w / 2), 150, {text: line2, fill: "#f3e9c6", font: ["Times", -44, "bold"]});
    c.create_text(Math.floor(w / 2), 206, {text: ctx.date ? date_text(ctx.now) : "", fill: "#8fa4b8", font: ["Times", -17, "italic"]});
    if (ctx.ringing && ctx.flash) {
      c.create_text(Math.floor(w / 2), 36, {text: "— ALARM —", fill: "#ff6a58", font: ["Helvetica", -16, "bold"]});
    } else if (ctx.any_alarm && ctx.next_alarm != null) {
      c.create_text(w - 24, 30, {text: fmt("alarm %s", [format_alarm_time(ctx.next_alarm.hm, ctx.h24)]), anchor: "e", fill: "#8fa4b8", font: ["Times", -14, "italic"]});
    }
    ring_border(c, ctx, w, h);
  }
}
export const ROMAN = ["XII", "I", "II", "III", "IIII", "V", "VI", "VII", "VIII", "IX", "X", "XI"];

export function draw_numerals(c, cx, cy, r, labels, font, fill, upright = true) {
  let i, text, x, y;
  for ([i, text] of enumerate(labels)) {
    [x, y] = polar(cx, cy, r, i * 30);
    c.create_text(x, y, {text: text, font: font, fill: fill});
  }
}

export class AlarmClockStyle extends Style {
  key = "alarm";
  title = "Alarm Clock (twin bells)";
  group = "analog";
  size = [420, 450];
  draw(c, ctx) {
    let w, h, cx, cy, R, sx, shake, bx, by, k, grow, hx0, hy0, swing, hx1, hy1, hrs, mins, secs;
    [w, h] = this.size;
    cx = 210; cy = 262; R = 120;
    c.create_rectangle(0, 0, w, h, {fill: "#e8dfc8", outline: ""});
    oval(c, cx, cy + R + 30, R + 34, 12, {fill: "#d3c8aa", outline: ""});
    for (sx of [-1, 1]) {
      c.create_polygon(cx + sx * 58, cy + R - 6, cx + sx * 92, cy + R - 18, cx + sx * 112, cy + R + 26, cx + sx * 96, cy + R + 28, {fill: "#7a5a1c", outline: "#3d2c08", width: 2});
    }
    c.create_arc(cx - 86, cy - R - 120, cx + 86, cy - R - 2, {start: 0, extent: 180, style: "arc", outline: "#b9bdc4", width: 7});
    shake = ctx.ringing ? Math.sin(ctx.t * 55.0) * 4.0 : 0.0;
    for (sx of [-1, 1]) {
      bx = cx + sx * 70 + sx * shake; by = cy - R - 38;
      c.create_line(bx, by + 26, cx + sx * 56, cy - R + 6, {fill: "#6a6f78", width: 6});
      c.create_arc(bx - 48, by - 26, bx + 48, by + 78, {start: 0, extent: 180, style: "chord", fill: "#d4ac2d", outline: "#6b5310", width: 2});
      c.create_arc(bx - 36, by - 15, bx + 12, by + 40, {start: 65, extent: 60, style: "arc", outline: "#f4dd8a", width: 3});
      oval(c, bx, by - 26, 5, {fill: "#8a6d1c", outline: "#4b3a10"});
      if (ctx.ringing) {
        for ([k, grow] of enumerate([10, 18])) {
          c.create_arc(bx - 48 - grow, by - 26 - grow, bx + 48 + grow, by + 78 + grow, {start: sx > 0 ? 20 : 140, extent: 40, style: "arc", outline: "#a08a40", width: 2});
        }
      }
    }
    hx0 = cx; hy0 = cy - R + 4;
    swing = ctx.ringing ? Math.sin(ctx.t * 55.0) * 38.0 : 0.0;
    [hx1, hy1] = polar(hx0, hy0, 56, swing);
    c.create_line(hx0, hy0, hx1, hy1, {fill: "#4a4e56", width: 4});
    oval(c, hx1, hy1, 8, {fill: "#8a8f98", outline: "#30343a", width: 2});
    oval(c, cx, cy, R + 18, {fill: "#c3c7cd", outline: "#5d626a", width: 3});
    oval(c, cx, cy, R + 9, {fill: "#9aa0a8", outline: "#6f747c", width: 2});
    oval(c, cx - 6, cy - 6, R + 2, {fill: "", outline: "#e5e8ec", width: 2});
    oval(c, cx, cy, R, {fill: "#f8f3e3", outline: "#44474d", width: 2});
    tick_marks(c, cx, cy, R - 4, R - 11, R - 17, 1, 3, "#33363c");
    draw_numerals(c, cx, cy, R * 0.76, [...range(12)].map((i) => String(i || 12)), ["Helvetica", -25, "bold"], "#202226");
    c.create_text(cx, cy + R * 0.34, {text: "ALARM", fill: "#9a1c12", font: ["Helvetica", -10, "bold"]});
    [hrs, mins, secs] = hand_angles(ctx.now);
    if (ctx.next_alarm != null) {
      hand(c, cx, cy, alarm_hand_angle(ctx.next_alarm), R * 0.5, 9, 0, "#e0a020", "#7a5200", 0);
    }
    hand(c, cx, cy, hrs, R * 0.52, 13, 10, "#1b1c20", "#000", 6);
    hand(c, cx, cy, mins, R * 0.8, 9, 12, "#1b1c20", "#000", 3);
    hand(c, cx, cy, secs, R * 0.86, 3, 22, "#c0281c", "");
    oval(c, cx, cy, 8, {fill: "#1b1c20", outline: "#000"});
    oval(c, cx, cy, 3, {fill: "#c3c7cd", outline: ""});
    ring_border(c, ctx, w, h);
  }
}

export class GrandfatherStyle extends Style {
  key = "grandfather";
  title = "Grandfather Clock";
  group = "analog";
  size = [330, 540];
  draw(c, ctx) {
    let w, h, cx, wood, dark, light, brass, brass_d, px, py, ang, wx, wy, wh, bx, by, dx, dy, dr, sx, sy, i, a, b, hrs, mins, secs;
    [w, h] = this.size;
    cx = Math.floor(w / 2);
    wood = "#6c3d1c"; dark = "#472510"; light = "#8d5629"; brass = "#d4ac2d"; brass_d = "#6b5310";
    c.create_rectangle(0, 0, w, h, {fill: "#d8ccb0", outline: ""});
    oval(c, cx, 516, 104, 10, {fill: "#bfb293", outline: ""});
    c.create_rectangle(60, 424, w - 60, 496, {fill: wood, outline: dark, width: 2});
    c.create_rectangle(76, 438, w - 76, 482, {fill: dark, outline: "#2c150a", width: 2});
    c.create_rectangle(84, 444, w - 84, 476, {fill: light, outline: dark});
    c.create_rectangle(64, 496, 96, 510, {fill: dark, outline: "#2c150a"});
    c.create_rectangle(w - 96, 496, w - 64, 510, {fill: dark, outline: "#2c150a"});
    c.create_rectangle(88, 240, w - 88, 424, {fill: wood, outline: dark, width: 2});
    c.create_rectangle(w - 108, 240, w - 88, 424, {fill: dark, outline: ""});
    c.create_rectangle(104, 256, w - 112, 408, {fill: "#1d130b", outline: brass, width: 3});
    px = cx - 4; py = 268;
    ang = pendulum_angle(ctx.t, 7.0, 2.0);
    for ([wx, wy, wh] of [[cx - 34, 292, 54], [cx + 26, 316, 54]]) {
      c.create_line(wx + 8, py - 4, wx + 8, wy, {fill: "#8a7a50", width: 1});
      c.create_rectangle(wx, wy, wx + 16, wy + wh, {fill: "#b8922a", outline: brass_d, width: 2});
      c.create_line(wx + 3, wy + 3, wx + 3, wy + wh - 3, {fill: "#efd37a"});
    }
    [bx, by] = polar(px, py, 106, 180 + ang);
    c.create_line(px, py, bx, by, {fill: "#c9a227", width: 3});
    oval(c, bx, by, 19, {fill: brass, outline: brass_d, width: 2});
    oval(c, bx, by, 12, {fill: "#e8c84a", outline: "#a8841a"});
    oval(c, bx - 5, by - 5, 4, {fill: "#fff3b0", outline: ""});
    oval(c, px, py, 4, {fill: brass_d, outline: ""});
    c.create_polygon(104, 256, 104, 408, 122, 392, 122, 272, {fill: "#2a1b10", outline: ""});
    c.create_rectangle(70, 100, w - 70, 242, {fill: wood, outline: dark, width: 2});
    c.create_arc(70, 34, w - 70, 166, {start: 0, extent: 180, style: "pieslice", fill: wood, outline: dark, width: 2});
    c.create_rectangle(62, 234, w - 62, 248, {fill: light, outline: dark, width: 2});
    c.create_rectangle(62, 92, w - 62, 102, {fill: light, outline: dark, width: 2});
    c.create_arc(86, 50, w - 86, 150, {start: 0, extent: 180, style: "pieslice", fill: dark, outline: ""});
    dx = cx; dy = 148; dr = 70;
    oval(c, dx, dy, dr + 6, {fill: brass, outline: brass_d, width: 3});
    oval(c, dx, dy, dr, {fill: "#f6efd9", outline: "#5b4a1c", width: 2});
    tick_marks(c, dx, dy, dr - 3, dr - 8, dr - 14, 1, 2, "#2a2418");
    draw_numerals(c, dx, dy, dr * 0.7, ROMAN, ["Times", -14, "bold"], "#1f1a10");
    sx = dx; sy = dy + 24;
    oval(c, sx, sy, 14, {fill: "#efe5c8", outline: "#5b4a1c"});
    for (i = 0; i < 12; i++) {
      a = polar(sx, sy, 13, i * 30); b = polar(sx, sy, 10, i * 30);
      c.create_line(a[0], a[1], b[0], b[1], {fill: "#2a2418"});
    }
    [hrs, mins, secs] = hand_angles(ctx.now);
    hand(c, sx, sy, secs, 11, 2, 3, "#9a1c12", "");
    spade(c, dx, dy, hrs, dr * 0.52, "#1b150c");
    spade(c, dx, dy, mins, dr * 0.8, "#1b150c", 0.18, 9);
    oval(c, dx, dy, 5, {fill: brass, outline: "#1b150c"});
    ring_border(c, ctx, w, h);
  }
}

// A fancy clock hand: a thin shaft ending in a spade.
export function spade(c, cx, cy, angle, length, fill, head = 0.28, width = 14) {
  let s, co, px, py, a0, shaft, d1, d2, mid, spade_pts, pt;
  [s, co] = sin_cos(angle);
  px = co; py = s;
  pt = (along, across) => {
    return [cx + s * along + px * across, cy - co * along + py * across];
  };
  a0 = length * (head > 0.2 ? 0.6 : 0.66);
  shaft = [pt(-length * 0.16, -2), pt(a0, -2), pt(a0, 2), pt(-length * 0.16, 2)];
  c.create_polygon([...shaft].flatMap((p) => [...p].map((v) => v)), {fill: fill, outline: ""});
  d1 = length * 0.62; d2 = length * (0.62 + head);
  mid = (d1 + d2) / 2.0;
  spade_pts = [pt(d1, 0), pt(mid, -width / 2.0), pt(d2, 0), pt(length, 0), pt(d2, 0), pt(mid, width / 2.0)];
  c.create_polygon([...[pt(d1 - 2, 0), pt(mid, -width / 2.0), pt(length, 0), pt(mid, width / 2.0)]].flatMap((p) => [...p].map((v) => v)), {fill: fill, outline: ""});
}

export class StationStyle extends Style {
  key = "station";
  title = "Railway Station";
  group = "analog";
  size = [400, 400];
  draw(c, ctx) {
    let w, h, cx, cy, R, i, major, x1, y1, x2, y2, hrs, mins, secs, s_angle, dx, dy;
    [w, h] = this.size;
    cx = Math.floor(w / 2); cy = Math.floor(h / 2); R = 176;
    c.create_rectangle(0, 0, w, h, {fill: "#dedcd6", outline: ""});
    oval(c, cx + 4, cy + 6, R + 10, {fill: "#c4c2bc", outline: ""});
    oval(c, cx, cy, R + 10, {fill: "#161616", outline: ""});
    oval(c, cx, cy, R, {fill: "#fbfbf8", outline: ""});
    for (i = 0; i < 60; i++) {
      major = mod(i, 5) === 0;
      [x1, y1] = polar(cx, cy, R - 6, i * 6);
      [x2, y2] = polar(cx, cy, R - (major ? 46 : 22), i * 6);
      c.create_line(x1, y1, x2, y2, {width: major ? 11 : 3, fill: "#161616", capstyle: "butt"});
    }
    [hrs, mins, secs] = hand_angles(ctx.now);
    s_angle = secs < 351.0 ? Math.min(secs, 351.0) / 351.0 * 360.0 : 360.0;
    hand(c, cx, cy, hrs, R * 0.55, 19, 26, "#161616", "", 19);
    hand(c, cx, cy, mins, R * 0.9, 13, 30, "#161616", "", 13);
    hand(c, cx, cy, s_angle, R * 0.72, 4, 44, "#d3261c", "");
    [dx, dy] = polar(cx, cy, R * 0.72, s_angle);
    oval(c, dx, dy, 17, {fill: "#d3261c", outline: ""});
    oval(c, cx, cy, 10, {fill: "#d3261c", outline: ""});
    ring_border(c, ctx, w, h);
  }
}

export class RomanStyle extends Style {
  key = "roman";
  title = "Roman Wall Clock";
  group = "analog";
  size = [400, 400];
  draw(c, ctx) {
    let w, h, cx, cy, R, i, x, y, hrs, mins, secs;
    [w, h] = this.size;
    cx = Math.floor(w / 2); cy = Math.floor(h / 2); R = 166;
    c.create_rectangle(0, 0, w, h, {fill: "#d4c7a8", outline: ""});
    oval(c, cx + 4, cy + 6, R + 28, {fill: "#b9ab8a", outline: ""});
    oval(c, cx, cy, R + 26, {fill: "#4e2c12", outline: "#2a1606", width: 3});
    oval(c, cx, cy, R + 14, {fill: "#6e4020", outline: "#3a2008", width: 2});
    oval(c, cx, cy, R + 6, {fill: "#c9a227", outline: "#6b5310", width: 2});
    oval(c, cx, cy, R, {fill: "#f4ecd4", outline: "#5b4a1c", width: 2});
    oval(c, cx, cy, R - 40, {fill: "", outline: "#b9ab8a", width: 1});
    for (i = 0; i < 60; i++) {
      if (mod(i, 5)) {
        [x, y] = polar(cx, cy, R - 10, i * 6);
        oval(c, x, y, 1.6, {fill: "#3a3220", outline: ""});
      }
    }
    draw_numerals(c, cx, cy, R * 0.78, ROMAN, ["Times", -34, "bold"], "#231c0e");
    [hrs, mins, secs] = hand_angles(ctx.now);
    spade(c, cx, cy, hrs, R * 0.56, "#1d160a", 0.28, 24);
    spade(c, cx, cy, mins, R * 0.86, "#1d160a", 0.18, 16);
    hand(c, cx, cy, secs, R * 0.88, 3, 30, "#7a1a10", "");
    oval(c, cx, cy, 9, {fill: "#c9a227", outline: "#3a2008", width: 2});
    oval(c, cx, cy, 3, {fill: "#1d160a", outline: ""});
    ring_border(c, ctx, w, h);
  }
}

export class ModernStyle extends Style {
  key = "modern";
  title = "Modern Minimal";
  group = "analog";
  size = [400, 400];
  draw(c, ctx) {
    let w, h, cx, cy, R, i, x, y, long_, x1, y1, x2, y2, hrs, mins, secs;
    [w, h] = this.size;
    cx = Math.floor(w / 2); cy = Math.floor(h / 2); R = 172;
    c.create_rectangle(0, 0, w, h, {fill: "#2b2e34", outline: ""});
    oval(c, cx, cy, R + 8, {fill: "#a7adb6", outline: "#6a7078", width: 2});
    oval(c, cx, cy, R, {fill: "#1a1c20", outline: "#0c0d0f", width: 2});
    for (i = 0; i < 60; i++) {
      if (mod(i, 5)) {
        [x, y] = polar(cx, cy, R - 10, i * 6);
        oval(c, x, y, 1.3, {fill: "#6b7179", outline: ""});
      }
    }
    for (i = 0; i < 12; i++) {
      long_ = mod(i, 3) === 0;
      [x1, y1] = polar(cx, cy, R - 10, i * 30);
      [x2, y2] = polar(cx, cy, R - (long_ ? 44 : 30), i * 30);
      c.create_line(x1, y1, x2, y2, {width: long_ ? 7 : 4, fill: "#f2f2f2", capstyle: "butt"});
    }
    if (ctx.date) {
      c.create_rectangle(cx + 66, cy - 14, cx + 112, cy + 14, {fill: "#f2f2f2", outline: "#7b8088", width: 2});
      c.create_text(cx + 89, cy, {text: String(ctx.now.day), fill: "#111", font: ["Helvetica", -20, "bold"]});
    }
    if (ctx.any_alarm) {
      c.create_polygon(cx - 7, cy + 120, cx + 7, cy + 120, cx, cy + 108, {fill: "#ff7a1a", outline: ""});
    }
    [hrs, mins, secs] = hand_angles(ctx.now);
    hand(c, cx, cy, hrs, R * 0.5, 13, 14, "#f2f2f2", "", 9);
    hand(c, cx, cy, mins, R * 0.8, 9, 14, "#f2f2f2", "", 5);
    hand(c, cx, cy, secs, R * 0.88, 2.5, 36, "#ff7a1a", "");
    oval(c, cx, cy, 8, {fill: "#ff7a1a", outline: ""});
    oval(c, cx, cy, 3, {fill: "#1a1c20", outline: ""});
    ring_border(c, ctx, w, h);
  }
}
export const PALETTES = {
    led: {
      bg: "#0b0505",
      bezel: "#2a2020",
      on: "#ff3b2a",
      glow: "#9c1a10",
      off: "#2c0c0c",
      text: "#ff5a48",
      skew: 0.0,
    },
    lcd: {
      bg: "#b3c2a0",
      bezel: "#59624e",
      on: "#1f2619",
      glow: "",
      off: "#a6b593",
      text: "#1f2619",
      skew: 0.14,
    },
    vfd: {
      bg: "#071312",
      bezel: "#1d2b2a",
      on: "#76f9e6",
      glow: "#1e8f84",
      off: "#0f2e2b",
      text: "#76f9e6",
      skew: 0.0,
    },
  };

// The mechanical flip clock: four cards, each folding at the hinge.
const FLIP = 0.3, CARD = "#252525", FLAP = "#3c3c3c", EDGE = "#0a0a0a", INK = "#f1efe6", CW = 104, CH = 168, HALF = CH / 2;
export class FlipStyle extends Style {
  key = "flip";
  title = "Mechanical Flip Clock";
  group = "digital";
  size = [600, 300];
  cards = [0, 1, 2, 3].map(() => ({ cur: null, prev: null, t0: null }));
  get moving() {
    return this.cards.some((k) => k.t0 !== null);
  }
  reset() {
    for (const k of this.cards) k.cur = k.prev = k.t0 = null;
  }
  draw(c, ctx) {
    const [w, h] = this.size, small = ["Helvetica", -15, "bold"];
    c.create_rectangle(0, 0, w, h, { fill: ctx.flash ? "#ff2a1a" : "#111111" });
    c.create_rectangle(6, 6, w - 6, h - 6, { fill: "#111111" });
    const xs = [48, 48 + CW + 14, 48 + 2 * CW + 28 + 36, 48 + 3 * CW + 42 + 36];
    clock_digits(ctx.now, ctx.h24, false).forEach((ch, i) => {
      const k = this.cards[i];
      if (k.cur === null) k.cur = k.prev = ch;
      else if (ch !== k.cur) Object.assign(k, { prev: k.cur, cur: ch, t0: ctx.t });
      const f = k.t0 === null ? 1 : (ctx.t - k.t0) / FLIP;
      if (f >= 1) Object.assign(k, { t0: null, prev: k.cur });
      this.card(c, xs[i], 34, k.cur, k.prev, f);
    });
    for (const y of [0.36, 0.64]) c.create_rectangle(xs[1] + CW + 17, 34 + CH * y - 7, xs[1] + CW + 33, 34 + CH * y + 7, { fill: "#e8e0c8" });
    const right = ctx.ringing ? (ctx.flash ? "RING!" : "") : ctx.next_alarm ? "ALARM " + format_alarm_time(ctx.next_alarm.hm, ctx.h24) : ctx.any_alarm ? "ALARM" : "";
    if (!ctx.h24) c.create_text(30, 250, { text: am_pm(ctx.now), anchor: "w", fill: "#e8e0c8", font: small });
    if (ctx.date) c.create_text(w / 2, 250, { text: date_text(ctx.now).toUpperCase(), fill: "#e8e0c8", font: small });
    c.create_text(w - 30, 250, { text: right, anchor: "e", fill: "#ff6a58", font: small });
  }
  card(c, x, y, top, bottom, f) {
    const g = c.ctx, font = make_font(["Helvetica", "Arial"], Math.trunc(CH * 0.8), "bold");
    [[top, y], [bottom, y + HALF]].forEach(([ch, y0], i) => {
      const edge = i ? y0 : y0 + HALF - 1;
      g.save();
      g.beginPath();
      g.rect(x, y0, CW, HALF);
      g.clip();
      c.create_rectangle(x, y0, x + CW, y0 + HALF, { fill: CARD });
      if (ch.trim()) c.create_text(x + CW / 2, y + HALF, { text: ch, fill: INK, font });
      c.create_rectangle(x, y0, x + CW, y0 + HALF, { outline: EDGE, width: 2 });
      c.create_line(x, edge, x + CW, edge, { fill: "#000000", width: 3 });
      for (const sx of [x + 4, x + CW - 4]) c.create_oval(sx - 2, edge - 2, sx + 2, edge + 2, { fill: "#555555", outline: "" });
      g.restore();
    });
    if (f < 0.5) { // the old top half folds down
      const fh = Math.trunc(HALF * (1 - f * 2));
      if (fh > 1) {
        c.create_rectangle(x + 2, y + HALF - fh, x + CW - 2, y + HALF - 2, { fill: FLAP, outline: EDGE });
        c.create_line(x + 2, y + HALF - fh + 1, x + CW - 2, y + HALF - fh + 1, { fill: "#6a6a6a" });
      }
    } else if (f < 1) { // the new bottom half drops
      const fh = Math.trunc(HALF * (f - 0.5) * 2);
      if (fh > 1) {
        c.create_rectangle(x + 2, y + HALF + 2, x + CW - 2, y + HALF + fh, { fill: FLAP, outline: EDGE });
        c.create_line(x + 2, y + HALF + fh - 1, x + CW - 2, y + HALF + fh - 1, { fill: "#6a6a6a" });
      }
    }
  }
}

export const STYLES = [new SegmentStyle("led", "LED (red seven-segment)", PALETTES.led), new SegmentStyle("lcd", "LCD", PALETTES.lcd), new SegmentStyle("vfd", "Vacuum Fluorescent (VFD)", PALETTES.vfd),
  new FlipStyle(), new BinaryStyle(), new WordsStyle(), new AlarmClockStyle(), new GrandfatherStyle(), new StationStyle(), new RomanStyle(), new ModernStyle()];
