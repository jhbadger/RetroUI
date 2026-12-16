#!/usr/bin/env python3
"""RetroUI demo: a Viewdata / Teletext client for the CEEFAX service.

Port of the Oberon ceefax example (itself modelled on MatrixBrandy's telstar
client), standard library only.  Connects to the Matrix Network CEEFAX
service (teletext.matrixnetwork.co.uk:48065) and draws its 40x24 Mode 7 pages
in a window with large text, real block mosaics (contiguous and separated),
flashing, concealed text, held graphics and double height.

    python3 demo_teletext.py [theme] [host [port]]
    python3 demo_teletext.py --build-app [DIR]     # macOS "RetroUI Teletext.app"

Keys:
  0-9           type a page number (e.g. 101)
  Up / Down     next / previous page (also PgUp / PgDn, + / -)
  Enter or #    send '#' (Viewdata "send" key)
  Ctrl-R        toggle reveal (concealed text)
  Ctrl-L        redraw
  Ctrl-D        disconnect      R  reconnect (when disconnected)
  Ctrl-X, Ctrl-C, Esc   quit

The bottom line has buttons for touch screens (or the mouse): previous and
next page, the index (page 100), reveal and quit - or reconnect and quit
when disconnected.  The Page and File menus do the same, and File > Connect
to Server... picks another host.

The window can be resized; the text scales with it.
"""

import queue
import socket
import sys
import threading
import tkinter as tk
import tkinter.font as tkfont

import retroui as ru

# app icon: the teletext colour bars
ICON = ru.Icon.pixel_art([
    "................",
    ".KKKKKKKKKKKKKK.",
    ".KRRRGGGYYYBBBK.",
    ".KRRRGGGYYYBBBK.",
    ".KRRRGGGYYYBBBK.",
    ".KRRRGGGYYYBBBK.",
    ".KKKKKKKKKKKKKK.",
    ".KMMMCCCWWWKKKK.",
    ".KMMMCCCWWWKKKK.",
    ".KKKKKKKKKKKKKK.",
    ".KWKWWKKWKWWKWK.",
    ".KKKKKKKKKKKKKK.",
    "................",
    "................",
    "................",
    "................",
], {"K": (0, 0, 0), "R": (255, 0, 0), "G": (0, 255, 0), "Y": (255, 255, 0), "B": (0, 0, 255),
    "M": (255, 0, 255), "C": (0, 255, 255), "W": (255, 255, 255)},
    plate=((60, 60, 70), (20, 20, 28)))
APP_OPTIONS = dict(name="RetroUI Teletext", icon=ICON)


DEF_HOST = "teletext.matrixnetwork.co.uk"
DEF_PORT = 48065
W, H = 40, 24          # Mode 7 page size
FLASH_MS = 600         # half-period of flashing text
POLL_MS = 40
ASPECT = 0.62          # cell width / height
STATUS_ROWS = 2

# Touch buttons on the bottom line: (label, action)
BUTTONS = (("< Prev", "prev"), ("Next >", "next"), ("Index", "index"),
           ("Reveal", "reveal"), ("Quit", "quit"))
OFFLINE_BUTTONS = (("Reconnect", "reconnect"), ("Quit", "quit"))

# Teletext colours: black, red, green, yellow, blue, magenta, cyan, white
PAL = ("#000000", "#ff0000", "#00ff00", "#ffff00",
       "#0000ff", "#ff00ff", "#00ffff", "#ffffff")

MONO_FONTS = ("Menlo", "DejaVu Sans Mono", "Consolas", "Liberation Mono",
              "Courier New", "Courier")
TALL_FONTS = ("DIN Condensed", "Arial Narrow", "Avenir Next Condensed",
              "PT Sans Narrow", "Liberation Sans Narrow",
              "DejaVu Sans Condensed")

# UK G0 character set (SAA5050) differences from ASCII
G0 = {0x23: "£", 0x5B: "←", 0x5C: "½", 0x5D: "→", 0x5E: "↑", 0x5F: "#",
      0x60: "─", 0x7B: "¼", 0x7C: "‖", 0x7D: "¾", 0x7E: "÷"}


def sextant_of(c):
    """Sextant pattern of a mosaic character code.
    Bits: 0 TL, 1 TR, 2 ML, 3 MR, 4 BL, 5 BR."""
    s = c % 32
    if (c // 64) % 2 == 1:
        s += 32
    return s


def stretch_sextant(s, bottom):
    """Stretch one half of a mosaic to fill a double-height cell."""
    r0, r1, r2 = s % 4, (s // 4) % 4, (s // 16) % 4
    if bottom:
        return r1 + r2 * 4 + r2 * 16
    return r0 + r0 * 4 + r1 * 16


class Page:
    """40x24 page memory plus the Viewdata byte-stream interpreter."""

    def __init__(self):
        self.clear()
        self.esc_pending = False
        self.iac_skip = 0

    def clear(self):
        self.scr = [[32] * W for _ in range(H)]
        self.cur_x = self.cur_y = 0

    def put_code(self, code):
        """Write one cell at the cursor and advance, wrapping like the BBC
        Micro text window telstar uses."""
        self.scr[self.cur_y][self.cur_x] = code
        self.cur_x += 1
        if self.cur_x >= W:
            self.cur_x = 0
            self.cur_y = (self.cur_y + 1) % H

    def recv(self, b):
        if self.iac_skip > 0:
            self.iac_skip -= 1
        elif b == 255:
            self.iac_skip = 2                 # telnet IAC <cmd> <opt>
        elif self.esc_pending:
            self.esc_pending = False
            self.put_code(b % 32)
        elif b >= 128:
            self.put_code(b - 128)            # 8-bit form of codes/chars
        elif b >= 32:
            self.put_code(b)
        elif b == 27:
            self.esc_pending = True
        elif b == 8:
            if self.cur_x > 0:
                self.cur_x -= 1
            else:
                self.cur_x = W - 1
                self.cur_y = (self.cur_y - 1) % H
        elif b == 9:
            self.cur_x += 1
            if self.cur_x >= W:
                self.cur_x = 0
                self.cur_y = (self.cur_y + 1) % H
        elif b == 10:
            self.cur_y = (self.cur_y + 1) % H
        elif b == 11:
            self.cur_y = (self.cur_y - 1) % H
        elif b == 12:
            self.clear()
        elif b == 13:
            self.cur_x = 0
        elif b == 30:
            self.cur_x = self.cur_y = 0
        # 17/20 (cursor on/off) and anything else are ignored

    def current_page(self):
        """Page number shown in the header ("  P101"), or -1."""
        row = self.scr[0]
        if row[2] != ord("P"):
            return -1
        n = 0
        for i in range(3, 6):
            if not ord("0") <= row[i] <= ord("9"):
                return -1
            n = n * 10 + row[i] - ord("0")
        return n


def render_row(scr, y, src, part, bgs, fgs, reveal=False, flash_phase=True):
    """Decode page row src onto screen row y with the Level 1 serial
    attribute rules.  part 0 is a normal row (and the top halves of
    double-height characters); part 1 is the bottom halves of row src
    drawn on the row below it.  Background colours go to bgs and
    glyphs/mosaics to fgs.  Returns (uses double height, uses flashing)."""
    row = scr[src]
    fg, bg, held = 7, 0, 32
    has_flash = False
    gfx = flash = conceal = dbl = hold = has_dbl = sep = False
    last_row = y == H - 1
    for x in range(W):
        c = row[x]
        # "Set-at" attributes take effect on the control cell itself
        if c < 32:
            if c == 0x09:
                flash = False
            elif c == 0x0C:
                if dbl:
                    held = 32
                dbl = False
            elif c == 0x18:
                conceal = True
            elif c == 0x19:
                sep = False
            elif c == 0x1A:
                sep = True
            elif c == 0x1C:
                bg = 0
            elif c == 0x1D:
                bg = fg
            elif c == 0x1E:
                hold = True
        if flash:
            has_flash = True
        hide = (flash and not flash_phase) or (conceal
                                                    and not reveal)
        bgs.append((x, y, bg))

        if part == 1 and not dbl:
            pass
        elif c < 32:
            # Control cells show as space, or the held mosaic
            if hold and gfx and held != 32 and not hide:
                s = sextant_of(held)
                if dbl:
                    s = stretch_sextant(s, part == 1)
                fgs.append(("mosaic", x, y, s, fg, sep))
        elif gfx and (c // 32) % 2 == 1:
            held = c
            if not hide:
                s = sextant_of(c)
                if dbl:
                    s = stretch_sextant(s, part == 1)
                fgs.append(("mosaic", x, y, s, fg, sep))
        elif not hide and part == 0:
            fgs.append(("text", x, y, c, fg, dbl and not last_row))

        # "Set-after" attributes take effect from the next cell
        if c < 32:
            if 0x01 <= c <= 0x07:
                fg, conceal = c, False
                if gfx:
                    held = 32
                gfx = False
            elif 0x11 <= c <= 0x17:
                fg, conceal = c - 0x10, False
                if not gfx:
                    held = 32
                gfx = True
            elif c == 0x08:
                flash = True
            elif c == 0x0D:
                if not dbl:
                    held = 32
                dbl = has_dbl = True
            elif c == 0x1F:
                hold = False
    return has_dbl, has_flash

def layout_page(scr, reveal=False, flash_phase=True):
    """Decode a whole page: (backgrounds, glyph/mosaic operations, uses flashing).
    Each background is (x, y, colour); each operation is ("mosaic", x, y, sextants,
    colour, separated) or ("text", x, y, code, colour, double_height)."""
    bgs, fgs = [], []
    has_flash = False
    r = 0
    while r < H:
        dbl, fl = render_row(scr, r, r, 0, bgs, fgs, reveal, flash_phase)
        has_flash = has_flash or fl
        if dbl and r < H - 1:
            _, fl = render_row(scr, r + 1, r, 1, bgs, fgs, reveal, flash_phase)
            has_flash = has_flash or fl
            r += 2
        else:
            r += 1
    return bgs, fgs, has_flash


def parse_host_port(text, default_host=DEF_HOST, default_port=DEF_PORT):
    """(host, port) from "host", "host port" or "host:port" (blank parts keep the
    defaults); None if the port isn't a number."""
    text = text.strip().replace(":", " ")
    parts = text.split()
    host = parts[0] if parts else default_host
    port = default_port
    if len(parts) > 1:
        try:
            port = int(parts[1])
        except ValueError:
            return None
        if not 0 < port < 65536:
            return None
    return host, port


def next_page_number(n):
    """The page number after ``n`` (wrapping 899 -> 100 and 100 -> 899)."""
    if n > 899:
        return 100
    if n < 100:
        return 899
    return n


class TeletextWindow:
    def __init__(self, app, host=DEF_HOST, port=DEF_PORT):
        self.app = app
        self.host, self.port = host, port
        self.page = Page()
        self.reveal = False
        self.flash_phase = True
        self.has_flash = False
        self.sock = None
        self.connected = False
        self.closed = False
        self.status = ""
        self.inbox = queue.Queue()
        self.conn_id = 0             # ignore data from superseded connections
        self.dirty = True
        self.resize_job = None
        self.buttons = []            # (x0, x1, action) of the drawn buttons
        self.pressed = None          # action of the button being touched

        sh = app.root.winfo_screenheight()
        self.ch = max(16, min(30, (sh - 200) // (H + STATUS_ROWS)))
        self.cw = round(self.ch * ASPECT)
        self.win = win = ru.RWindow(app, "Teletext", size=(W * self.cw, (H + STATUS_ROWS) * self.ch + 4),
                                    menubar=True, on_close=self.quit)
        self.build_menus()
        self.canvas = tk.Canvas(win.body, bg="black", highlightthickness=0, bd=0,
                                width=W * self.cw, height=(H + STATUS_ROWS) * self.ch,
                                takefocus=1)
        self.canvas.pack(fill="both", expand=True)
        families = set(tkfont.families(win))
        self.mono = next((f for f in MONO_FONTS if f in families), "Courier")
        self.tall = next((f for f in TALL_FONTS if f in families), self.mono)
        self.make_fonts()

        win.bind("<Key>", self.on_key)
        self.canvas.bind("<ButtonPress-1>", self.on_press)
        self.canvas.bind("<B1-Motion>", self.on_drag)
        self.canvas.bind("<ButtonRelease-1>", self.on_release)
        self.canvas.bind("<Configure>", self.on_configure)
        self.canvas.focus_set()
        self.menubar.bind_accelerators(win)

        self.connect()
        win.after(POLL_MS, self.poll)
        win.after(FLASH_MS, self.flash)

    @property
    def menubar(self):
        return self.win.menubar

    def build_menus(self):
        bar = self.menubar
        apple = bar.add_menu(ru.APPLE)
        apple.add_command("About RetroUI Teletext…", command=lambda: ru.about(
            "RetroUI Teletext", version=ru.__version__, icon=ICON, parent=self.win,
            text="A Viewdata / Teletext client: Mode 7 pages with mosaics, flashing, "
                 "concealed text and double height, from the Matrix Network CEEFAX service."))
        f = bar.add_menu("File")
        f.add_command("Connect to Server…", command=self.connect_dialog)
        f.add_command("Reconnect", command=self.connect)
        f.add_command("Disconnect   (Ctrl-D)", command=self.disconnect)
        f.add_separator()
        f.add_command("Close Window", accelerator="Cmd+W", command=self.quit)
        f.add_command("Quit", accelerator="Cmd+Q", command=self.quit)
        p = bar.add_menu("Page")
        p.add_command("Go to Page…", accelerator="Cmd+G", command=self.go_to_page)
        p.add_command("Index (100)", command=lambda: self.send_page(100))
        p.add_command("Next Page   (Up)", command=lambda: self.step_page(1))
        p.add_command("Previous Page   (Down)", command=lambda: self.step_page(-1))
        p.add_separator()
        p.add_command("Reveal Concealed Text   (Ctrl-R)", command=self.toggle_reveal)
        p.add_command("Redraw   (Ctrl-L)", command=self.redraw)
        theme_var = tk.StringVar(value=ru.get_theme().name)
        ru.on_theme_change(lambda th: theme_var.set(th.name))
        th = bar.add_menu("Theme")
        for name, title in ru.available_themes():
            th.add_radiobutton(title, theme_var, name,
                               command=lambda n=name: ru.set_theme(n, save=True))

    # ── Fonts and geometry ──

    def make_fonts(self):
        """Largest monospace font whose glyphs fit a cell, plus the largest
        condensed font whose typical letters fit a cell, for double height
        (Tk can't stretch glyphs, so a tall narrow face stands in)."""
        cw, ch = self.cw, self.ch
        size = ch
        while size > 6:
            f = tkfont.Font(root=self.win, family=self.mono, size=-size, weight="bold")
            if f.measure("M") <= cw + 1 and f.metrics("linespace") <= ch * 1.15:
                break
            size -= 1
        self.font = f
        for size in range(int(ch * 2.1), ch - 1, -1):
            t = tkfont.Font(root=self.win, family=self.tall, size=-size, weight="bold")
            if t.measure("O") <= cw * 1.1:
                break
        self.tall_font = t

    def on_configure(self, ev):
        if self.resize_job:
            self.win.after_cancel(self.resize_job)
        self.resize_job = self.win.after(100, self.resize, ev.width, ev.height)

    def resize(self, w, h):
        self.resize_job = None
        if self.closed:
            return
        ch = max(10, min(h // (H + STATUS_ROWS), int(w / W / ASPECT)))
        if ch != self.ch:
            self.ch, self.cw = ch, round(ch * ASPECT)
            self.make_fonts()
        self.redraw()

    # ── Connection ──

    def set_status(self, s):
        self.status = s
        self.dirty = True

    def connect_dialog(self):
        ans = ru.ask_string("Server (host or host:port):", title="Connect",
                            initial="%s:%d" % (self.host, self.port), parent=self.win)
        if ans is None:
            return
        hp = parse_host_port(ans, self.host, self.port)
        if hp is None:
            ru.alert("That isn't a valid port number.", title="Connect", icon="stop",
                     parent=self.win)
            return
        self.disconnect(quiet=True)
        self.host, self.port = hp
        self.connect()

    def connect(self):
        self.disconnect(quiet=True)
        self.page = Page()
        self.conn_id += 1
        self.set_status("Connecting...")
        self.redraw()
        threading.Thread(target=self.reader, args=(self.conn_id, self.host, self.port),
                         daemon=True).start()

    def reader(self, cid, host, port):
        """Connect and pump received bytes into the inbox queue."""
        try:
            sock = socket.create_connection((host, port), timeout=15)
            sock.settimeout(None)
            # Telnet IAC DO SUPPRESS-GO-AHEAD, as telstar sends
            sock.sendall(bytes((255, 253, 3)))
        except OSError as e:
            self.inbox.put((cid, "failed", str(e)))
            return
        self.inbox.put((cid, "connected", sock))
        while True:
            try:
                data = sock.recv(4096)
            except OSError:
                data = b""
            if not data:
                self.inbox.put((cid, "closed", None))
                return
            self.inbox.put((cid, "data", data))

    def poll(self):
        if self.closed:
            return
        try:
            while True:
                cid, kind, val = self.inbox.get_nowait()
                if cid != self.conn_id:
                    if kind == "connected":
                        val.close()
                    continue
                if kind == "connected":
                    self.sock, self.connected = val, True
                    self.set_status("CEEFAX  %s" % self.host)
                elif kind == "failed":
                    self.set_status("Connection failed - R retry, ^X quit")
                elif kind == "closed":
                    self.disconnect()
                elif kind == "data":
                    for b in val:
                        self.page.recv(b)
                    self.dirty = True
        except queue.Empty:
            pass
        if self.dirty:
            self.redraw()
        self.win.after(POLL_MS, self.poll)

    def disconnect(self, quiet=False):
        if self.sock:
            try:
                self.sock.close()
            except OSError:
                pass
        self.sock, self.connected = None, False
        self.conn_id += 1
        if not quiet:
            self.set_status("Disconnected - R reconnect, ^X quit")

    def send(self, data):
        if not self.connected:
            return
        try:
            self.sock.sendall(bytes(data))
        except OSError:
            self.disconnect()

    def send_page(self, n):
        self.send(str(next_page_number(n)).encode())

    def go_to_page(self):
        ans = ru.ask_string("Page number (100–899):", title="Go to Page", parent=self.win)
        if ans and ans.strip().isdigit() and 100 <= int(ans) <= 899:
            self.send(ans.strip().encode())

    def toggle_reveal(self):
        self.reveal = not self.reveal
        self.dirty = True

    # ── Input ──

    def on_key(self, ev):
        ks, char = ev.keysym, ev.char
        ctrl = ev.state & 0x4
        if (ctrl and ks.lower() in ("x", "c")) or ks == "Escape":
            self.quit()
        elif ctrl and ks.lower() == "r":
            self.toggle_reveal()
        elif ctrl and ks.lower() == "l":
            self.redraw()
        elif ctrl and ks.lower() == "d":
            self.disconnect()
        elif not self.connected:
            if ks.lower() == "r":
                self.connect()
            elif ks.lower() == "q":
                self.quit()
        elif ks in ("Up", "Prior") or char == "+":
            self.step_page(1)
        elif ks in ("Down", "Next") or char == "-":
            self.step_page(-1)
        elif ks in ("Return", "KP_Enter") or char == "#":
            self.send([0x5F])                   # Viewdata '#'
        elif ks == "BackSpace":
            self.send([8])
        elif char and 32 <= ord(char) <= 126 and not ctrl:
            self.send([ord(char)])
        return "break"

    def step_page(self, d):
        n = self.page.current_page()
        if n >= 0:
            self.send_page(n + d)

    def button_at(self, x, y):
        y0 = (H + 1) * self.ch
        if not y0 <= y < y0 + self.ch:
            return None
        return next((a for x0, x1, a in self.buttons if x0 <= x < x1), None)

    def on_press(self, ev):
        self.canvas.focus_set()
        self.pressed = self.button_at(ev.x, ev.y)
        if self.pressed:
            self.dirty = True

    def on_drag(self, ev):
        # sliding a finger off a button cancels it, as on a phone
        if self.pressed and self.button_at(ev.x, ev.y) != self.pressed:
            self.pressed = None
            self.dirty = True

    def on_release(self, ev):
        action, self.pressed = self.pressed, None
        if not action:
            return
        self.dirty = True
        if self.button_at(ev.x, ev.y) != action:
            return
        if action == "prev":
            self.step_page(-1)
        elif action == "next":
            self.step_page(1)
        elif action == "index":
            self.send_page(100)
        elif action == "reveal":
            self.toggle_reveal()
        elif action == "reconnect":
            self.connect()
        elif action == "quit":
            self.quit()

    def flash(self):
        if self.closed:
            return
        self.flash_phase = not self.flash_phase
        if self.has_flash:
            self.dirty = True
        self.win.after(FLASH_MS, self.flash)

    def quit(self):
        if self.closed:
            return True
        self.closed = True
        self.disconnect(quiet=True)
        self.win.destroy()
        self.app.quit()
        return True

    # ── Drawing ──

    def draw_mosaic(self, x, y, s, color, separated):
        cw, ch = self.cw, self.ch
        x0, y0 = x * cw, y * ch
        xs = (x0, x0 + cw // 2, x0 + cw)
        # Mosaic rows split the cell 3:4:3, as on the SAA5050
        ys = (y0, y0 + round(ch * 0.3), y0 + round(ch * 0.7), y0 + ch)
        gap = max(1, round(cw / 6)) if separated else 0
        rect = self.canvas.create_rectangle
        for bit in range(6):
            if s & (1 << bit):
                col, r = bit % 2, bit // 2
                rect(xs[col] + gap, ys[r], xs[col + 1], ys[r + 1] - gap, fill=color, outline="")

    def draw_text(self, x, y, c, color, tall):
        cw, ch = self.cw, self.ch
        x0, y0 = x * cw, y * ch
        if c == 0x7F:                  # solid block
            self.canvas.create_rectangle(x0, y0, x0 + cw, y0 + (2 * ch if tall else ch),
                                         fill=color, outline="")
            return
        char = G0.get(c, chr(c))
        if char == " ":
            return
        if tall:
            self.canvas.create_text(x0 + cw / 2, y0 + ch, text=char, fill=color,
                                    font=self.tall_font)
        else:
            self.canvas.create_text(x0 + cw / 2, y0 + ch / 2, text=char, fill=color,
                                    font=self.font)

    def redraw(self):
        c = self.canvas
        c.delete("all")
        bgs, fgs, self.has_flash = layout_page(self.page.scr, self.reveal, self.flash_phase)
        cw, ch = self.cw, self.ch
        c.create_rectangle(0, 0, W * cw, H * ch, fill=PAL[0], outline="")
        # Backgrounds first, merged into runs, so double-height glyphs
        # drawn from the upper row aren't covered by the lower row's cells
        i = 0
        while i < len(bgs):
            x, y, bg = bgs[i]
            j = i + 1
            while j < len(bgs) and bgs[j][1] == y and bgs[j][2] == bg:
                j += 1
            if bg:
                c.create_rectangle(x * cw, y * ch, (x + j - i) * cw, (y + 1) * ch,
                                   fill=PAL[bg], outline="")
            i = j
        for op in fgs:
            if op[0] == "mosaic":
                _, x, y, s, fg, sep = op
                self.draw_mosaic(x, y, s, PAL[fg], sep)
            else:
                _, x, y, code, fg, tall = op
                self.draw_text(x, y, code, PAL[fg], tall)
        self.draw_status()
        self.dirty = False

    def draw_status(self):
        c, cw, ch = self.canvas, self.cw, self.ch
        y = H * ch
        bg = PAL[4] if self.connected else PAL[1]
        c.create_rectangle(0, y, W * cw, y + ch, fill=bg, outline="")
        c.create_text(cw, y + ch / 2, text=self.status, anchor="w", fill=PAL[7], font=self.font)
        if self.reveal:
            c.create_text((W - 1) * cw, y + ch / 2, text="REVEAL", anchor="e", fill=PAL[3],
                          font=self.font)
        buttons = BUTTONS if self.connected else OFFLINE_BUTTONS
        bw = W * cw / len(buttons)
        pad = max(1, ch // 10)
        self.buttons = []
        for i, (label, action) in enumerate(buttons):
            x0, x1 = i * bw, (i + 1) * bw
            self.buttons.append((x0, x1, action))
            on = action == self.pressed or (action == "reveal" and self.reveal)
            c.create_rectangle(x0 + pad, y + ch + pad, x1 - pad, y + 2 * ch - pad,
                               outline=PAL[6], width=max(1, pad // 2),
                               fill=PAL[6] if on else PAL[0])
            c.create_text((x0 + x1) / 2, y + ch * 1.5, text=label,
                          fill=PAL[0] if on else PAL[6], font=self.font)


def main(theme=None, host=DEF_HOST, port=DEF_PORT):
    app = ru.RetroApp(theme=theme or ru.saved_theme("platinum"), icon=ICON)
    TeletextWindow(app, host, port)
    app.mainloop()


if __name__ == "__main__":
    args = sys.argv[1:]
    if ru.handle_app_args(args, __file__, **APP_OPTIONS):
        sys.exit()
    themes = {n for n, _ in ru.available_themes()}
    th = args.pop(0) if args and args[0] in themes else None
    hp = parse_host_port(" ".join(args[:2])) if args else (DEF_HOST, DEF_PORT)
    main(th, *(hp or (DEF_HOST, DEF_PORT)))
