#!/usr/bin/env python3
"""Serves RetroUI for the browser, on this computer only.

    python3 serve.py [port] [--open]

Any web server will do, as everything here is a plain file.  This one adds a
way through to two places a web page cannot reach by itself: /teletext passes
what the Teletext program sends on to the CEEFAX service at
teletext.matrixnetwork.co.uk, and /gutenberg/11.epub3.images fetches that book
from Project Gutenberg for the Reader.  Nothing else is passed on.  It also
keeps sw.js (the list of files for use without a network) up to date with the
files as they are now.
"""
import base64
import hashlib
import http.server
import os
import re
import shutil
import socket
import struct
import sys
import threading
import urllib.error
import urllib.parse
import urllib.request
import webbrowser

HERE = os.path.dirname(os.path.abspath(__file__))
CEEFAX = ("teletext.matrixnetwork.co.uk", 48065)
BOOK = re.compile(r"/gutenberg/([1-9]\d{0,6}\.(?:epub3\.images|epub\.images|epub\.noimages))")
sys.path.insert(0, os.path.join(HERE, "tools"))
sys.dont_write_bytecode = True
import make_sw  # noqa: E402

TYPES = {".js": "text/javascript", ".mjs": "text/javascript", ".webmanifest": "application/manifest+json", ".css": "text/css", ".epub": "application/epub+zip", ".wasm": "application/wasm"}



class GutenbergOnly(urllib.request.HTTPRedirectHandler):
    """Goes where Project Gutenberg sends us, as long as that is still theirs."""

    def redirect_request(self, req, fp, code, msg, headers, newurl):
        to = urllib.parse.urlsplit(newurl)
        if to.scheme != "https" or to.hostname not in ("www.gutenberg.org", "gutenberg.org"):
            raise urllib.error.URLError("sent somewhere else")
        return super().redirect_request(req, fp, code, msg, headers, newurl)


class Handler(http.server.SimpleHTTPRequestHandler):
    protocol_version = "HTTP/1.1"
    extensions_map = {**http.server.SimpleHTTPRequestHandler.extensions_map, **TYPES}

    def __init__(self, *args, **kw):
        super().__init__(*args, directory=HERE, **kw)

    def log_message(self, *args):
        pass

    def end_headers(self):
        self.send_header("Cache-Control", "no-cache")
        super().end_headers()

    def local(self):
        """Only this computer's own pages: another site must not get through by name."""
        host = self.headers.get("Host", "").rsplit(":", 1)[0]
        return host in ("localhost", "127.0.0.1", "[::1]")

    def do_GET(self):
        if not self.local():
            return self.send_error(403)
        if self.path.split("?")[0] == "/teletext":
            return self.relay()
        if self.path.split("?")[0] == "/sw.js":
            return self.worker()
        book = BOOK.fullmatch(self.path)
        if book:
            return self.book(book[1])
        super().do_GET()

    def book(self, name):
        if self.headers.get("Sec-Fetch-Site", "same-origin") != "same-origin":
            return self.send_error(403)
        ask = urllib.request.Request("https://www.gutenberg.org/ebooks/" + name, headers={"User-Agent": "RetroUI-Reader"})
        try:
            far = urllib.request.build_opener(GutenbergOnly).open(ask, timeout=30)
        except (OSError, ValueError) as e:
            print(f"Project Gutenberg, {name}: {e}", file=sys.stderr)
            return self.send_error(502)
        with far:
            size = far.headers.get("Content-Length")
            if "epub" not in far.headers.get("Content-Type", ""):
                return self.send_error(502)
            self.send_response(200)
            self.send_header("Content-Type", "application/epub+zip")
            if size:
                self.send_header("Content-Length", size)
            else:
                self.send_header("Connection", "close")
                self.close_connection = True
            self.end_headers()
            try:
                shutil.copyfileobj(far, self.wfile)
            except OSError:
                self.close_connection = True  # one end went away: the page sees a short book

    def worker(self):
        body = make_sw.worker().encode()
        self.send_response(200)
        self.send_header("Content-Type", TYPES[".js"])
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def relay(self):
        key, origin = self.headers.get("Sec-WebSocket-Key"), self.headers.get("Origin", "")
        if not key or origin.split("://")[-1] != self.headers.get("Host"):
            return self.send_error(400)
        try:
            far = socket.create_connection(CEEFAX, timeout=15)
        except OSError:
            return self.send_error(502)
        far.settimeout(None)
        accept = base64.b64encode(hashlib.sha1((key + "258EAFA5-E914-47DA-95CA-C5AB0DC85B11").encode()).digest())
        self.wfile.write(b"HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\n"
                         b"Connection: Upgrade\r\nSec-WebSocket-Accept: " + accept + b"\r\n\r\n")
        self.wfile.flush()
        self.close_connection = True
        threading.Thread(target=self.to_page, args=(far,), daemon=True).start()
        try:
            while True:
                kind, data = self.frame()
                if kind == 8:
                    break
                if kind in (0, 1, 2):
                    far.sendall(data)
        except (OSError, struct.error):
            pass
        finally:
            far.close()

    def to_page(self, far):
        try:
            while data := far.recv(4096):
                n = len(data)
                self.wfile.write((struct.pack("!BB", 0x82, n) if n < 126 else struct.pack("!BBH", 0x82, 126, n)) + data)
                self.wfile.flush()
            self.wfile.write(b"\x88\x00")
        except (OSError, ValueError):
            pass
        try:
            self.connection.shutdown(socket.SHUT_RDWR)
        except OSError:
            pass

    def frame(self):
        """(kind, bytes) of the next message from the page."""
        a, b = struct.unpack("!BB", self.rfile.read(2))
        n = b & 127
        if n == 126:
            n, = struct.unpack("!H", self.rfile.read(2))
        elif n == 127:
            raise OSError("too long")
        mask = self.rfile.read(4) if b & 128 else bytes(4)
        return a & 15, bytes(c ^ mask[i % 4] for i, c in enumerate(self.rfile.read(n)))


def main(args):
    port = next((int(a) for a in args if a.isdigit()), 8000)
    server = http.server.ThreadingHTTPServer(("127.0.0.1", port), Handler)
    url = f"http://localhost:{port}/"
    print(f"RetroUI is at {url}   (Ctrl-C to stop)")
    if "--open" in args:
        webbrowser.open(url)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass


if __name__ == "__main__":
    main(sys.argv[1:])
