#!/usr/bin/env -S uv run --script
# /// script
# requires-python = ">=3.13"
# dependencies = [
#     "pymupdf<2",   # PDFs (1.x: 2.x adds ~100 MB of layout-AI extras)
#     "quickjs",     # JavaScript
#     "pillow",      # JPEG / WebP images
#     "curl_cffi",   # fetch pages the way Chrome does (fewer bot-filter refusals)
# ]
# ///
"""RetroUI demo: a simple graphical web browser.

The networking and HTML parsing come from *webby*, a dependency-free terminal
browser; here the page is laid out in a themed Tk text widget instead of a
terminal.  It shows styled text, headings, lists, quotes, preformatted text,
simple tables, PNG/GIF images (JPEG and others too when Pillow is installed),
forms with themed fields, check boxes, pop-up menus and buttons, and PDF
documents (page by page, with page and zoom controls), and simple
1990s-style JavaScript (QuickJS with a small DOM; see demo_js.py).  What a
page's stylesheets hide (menus, screen-reader text) is left out.  It has
back / forward, history, bookmarks, find, view source, text zoom and Save.

    uv run demo_browser.py [theme] [url | file | search words]
    uv run demo_browser.py --build-app [DIR]   # macOS "RetroUI Browser.app"

``uv run`` reads the script header above and installs PyMuPDF, which draws
PDF pages, QuickJS, which runs JavaScript, Pillow, which decodes JPEGs, and
curl_cffi, which fetches pages with Chrome's TLS and HTTP/2 fingerprint so
that sites which turn away unknown clients ("Remote end closed connection
without response", 403s) answer as they would a real browser.
Plain ``python3 demo_browser.py`` works too, using only the standard
library: PDFs then just offer to be saved, scripts are ignored
(``<noscript>`` is shown instead), only PNG and GIF images appear and pages
are fetched with urllib (still with browser-like headers).
"""

import base64
import codecs
import concurrent.futures
import html
import html.parser
import http.client
import http.cookiejar
import mimetypes
import os
import pathlib
import queue
import re
import ssl
import sys
import threading
import tkinter as tk
import tkinter.font as tkfont
import urllib.error
import urllib.parse
import urllib.request
import zlib

import retroui as ru
import demo_js

try:                                    # optional: JPEG / WebP images
    from PIL import Image as _PILImage, ImageTk as _PILImageTk
except Exception:                       # noqa: BLE001
    _PILImage = None

try:                                    # optional: Chrome-like fetching
    from curl_cffi import requests as _curl
except Exception:                       # noqa: BLE001
    _curl = None

try:                                    # optional: PDF documents
    import pymupdf as fitz
except Exception:                       # noqa: BLE001
    try:
        import fitz
        fitz.open                       # not the unrelated "fitz" package
    except Exception:                   # noqa: BLE001
        fitz = None

sys.setrecursionlimit(10000)

# Many sites drop or refuse requests that don't look like a browser, so we
# send what desktop Chrome sends (curl_cffi, when present, matches its TLS and
# HTTP/2 fingerprint too, and sets these same headers itself).
UA = ("Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 "
      "(KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36")
BROWSER_HEADERS = {
    "User-Agent": UA,
    "Accept-Language": "en-US,en;q=0.9",
    "Accept-Encoding": "gzip, deflate",
    "Upgrade-Insecure-Requests": "1",
    "Sec-Ch-Ua": '"Google Chrome";v="131", "Chromium";v="131", "Not_A Brand";v="24"',
    "Sec-Ch-Ua-Mobile": "?0",
    "Sec-Ch-Ua-Platform": '"macOS"',
}
JS_ENABLED = [True]                     # View > Enable JavaScript (read by workers)
MAX_PAGE = 40 << 20                     # big enough for most PDFs
MAX_IMG = 10 << 20
MAX_IMAGES = 150
SEARCH_URL = "https://html.duckduckgo.com/html/?q="
HOME = "about:home"

# app icon: a globe
ICON = ru.Icon.pixel_art([
    ".....KKKKK.....",
    "...KKBBBBBKK...",
    "..KBBGGBBBBBK..",
    ".KBGGGGBBBBLBK.",
    ".KBGGGGGBBGGBK.",
    "KBBBGGGBBBGGGBK",
    "KBBBBGGBBBBGBBK",
    "KBBBBBGBBBBBBBK",
    "KBBBBBGGBBGGBBK",
    "KBBBBBBGBGGGGBK",
    ".KBBBBBBGGGGBK.",
    ".KBBBBBBBGGBBK.",
    "..KBBBBBBBBBK..",
    "...KKBBBBBKK...",
    ".....KKKKK.....",
], {"K": (0, 0, 0), "B": (40, 100, 200), "G": (60, 170, 80), "L": (150, 200, 255)},
    plate=((90, 90, 105), (40, 40, 52)))
APP_OPTIONS = dict(name="RetroUI Browser", icon=ICON,
                   documents=[("Web page", ["html", "htm"]), ("PDF document", ["pdf"])])
CTRL = dict.fromkeys(list(range(0, 9)) + list(range(11, 32)) + list(range(127, 160)))

SERIF = ("Times New Roman", "Times", "New York", "Georgia", "Liberation Serif", "DejaVu Serif")
MONO = ("Monaco", "Menlo", "Courier New", "Courier", "DejaVu Sans Mono")


# ==========================================================================
# HTML -> tree   (from webby)
# ==========================================================================
VOID = frozenset("area base br col embed hr img input link meta param source track wbr".split())
INLINE = frozenset("a abbr b bdi bdo big cite code data dfn em font i kbd label mark nobr q s "
                   "samp small span strike strong sub sup time tt u var".split())
PCLOSE = frozenset("address article aside blockquote center details dir div dl fieldset "
                   "figcaption figure footer form h1 h2 h3 h4 h5 h6 header hr main menu nav "
                   "ol p pre section table ul li dd dt".split())
HEADTAGS = frozenset("title meta link script style base noscript template head html".split())
IMPLIED = {
    "li": (frozenset(["li"]), frozenset(["ul", "ol", "menu", "dir"])),
    "dt": (frozenset(["dt", "dd"]), frozenset(["dl"])),
    "dd": (frozenset(["dt", "dd"]), frozenset(["dl"])),
    "tr": (frozenset(["tr"]), frozenset(["table", "thead", "tbody", "tfoot"])),
    "td": (frozenset(["td", "th"]), frozenset(["tr", "table"])),
    "th": (frozenset(["td", "th"]), frozenset(["tr", "table"])),
    "thead": (frozenset(["thead", "tbody", "tfoot"]), frozenset(["table"])),
    "tbody": (frozenset(["thead", "tbody", "tfoot"]), frozenset(["table"])),
    "tfoot": (frozenset(["thead", "tbody", "tfoot"]), frozenset(["table"])),
    "option": (frozenset(["option"]), frozenset(["select", "datalist"])),
    "optgroup": (frozenset(["option", "optgroup"]), frozenset(["select"])),
}
TABLEISH = frozenset("table tr td th thead tbody tfoot caption".split())
BARRIERS = frozenset(["table", "td", "th", "caption"])


class Node:
    __slots__ = ("tag", "attrs", "children", "parent", "text", "css_hidden")

    def __init__(self, tag, attrs=None, text=None):
        self.css_hidden = False         # hidden by a page stylesheet rule
        self.tag = tag
        self.attrs = attrs or {}
        self.children = []
        self.parent = None
        self.text = text

    def add(self, c):
        c.parent = self
        self.children.append(c)

    def text_content(self):
        if self.tag is None:
            return self.text
        out, stack = [], list(reversed(self.children))
        while stack:
            x = stack.pop()
            if x.tag is None:
                out.append(x.text)
            elif x.tag not in SKIP:
                stack.extend(reversed(x.children))
        return "".join(out)


class Builder(html.parser.HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.root = Node("#root")
        self.stack = [self.root]
        self.title = ""
        self.base = None
        self.refresh = None

    def close_p(self):
        st = self.stack
        for i in range(len(st) - 1, 0, -1):
            t = st[i].tag
            if t == "p":
                del st[i:]
                return
            if t not in INLINE:
                return

    def implied(self, closes, barriers):
        st = self.stack
        for i in range(len(st) - 1, 0, -1):
            t = st[i].tag
            if t in closes:
                del st[i:]
                return
            if t in barriers:
                return

    def handle_starttag(self, tag, attrs):
        a = {}
        for k, v in attrs:
            a.setdefault(k, v or "")
        st = self.stack
        if tag not in HEADTAGS:
            while len(st) > 1 and st[-1].tag == "head":
                st.pop()
        if tag == "body":
            while len(st) > 1 and st[-1].tag not in ("html",):
                st.pop()
        if tag in ("html", "body") and any(n.tag == tag for n in st):
            return
        if tag in PCLOSE:
            self.close_p()
        imp = IMPLIED.get(tag)
        if imp:
            self.implied(*imp)
        if tag == "base" and a.get("href") and not self.base:
            self.base = a["href"]
        elif tag == "meta" and a.get("http-equiv", "").lower() == "refresh":
            m = re.match(r"\s*(\d+(?:\.\d+)?)\s*(?:[;,]\s*(?:url\s*=\s*)?['\"]?(.*?)['\"]?\s*)?$",
                         a.get("content", ""), re.I)
            if m and m.group(2):
                self.refresh = (float(m.group(1)), m.group(2))
        n = Node(tag, a)
        self.stack[-1].add(n)
        if tag not in VOID:
            self.stack.append(n)

    def handle_endtag(self, tag):
        if tag in VOID or tag in ("html", "body"):
            return
        st = self.stack
        if tag == "table":
            barrier = ()
        elif tag in TABLEISH:
            barrier = ("table",)
        else:
            barrier = BARRIERS
        for i in range(len(st) - 1, 0, -1):
            t = st[i].tag
            if t == tag:
                del st[i:]
                return
            if t in barrier:
                return

    def handle_data(self, data):
        top = self.stack[-1]
        if top.tag == "title":
            self.title += data
        elif top.tag == "style":
            return
        elif data:
            top.add(Node(None, text=data))     # script text too, for JavaScript


def parse_html(text):
    b = Builder()
    try:
        b.feed(text)
        b.close()
    except Exception:                    # noqa: BLE001  (never fail on bad HTML)
        pass
    return b


# ==========================================================================
# Networking   (from webby)
# ==========================================================================
class Resp:
    def __init__(self, url, status, ctype, headers, body, hdrs=None):
        self.url, self.status, self.ctype, self.headers, self.body = url, status, ctype, headers, body
        self.hdrs = hdrs or {}           # all response headers, lower-case names


def make_opener():
    ctx = ssl.create_default_context()
    ctx.verify_flags &= ~getattr(ssl, "VERIFY_X509_STRICT", 0)
    if not ctx.cert_store_stats().get("x509_ca"):
        for f in ("/etc/ssl/cert.pem", "/etc/ssl/certs/ca-certificates.crt",
                  "/opt/homebrew/etc/openssl@3/cert.pem", "/usr/local/etc/openssl/cert.pem"):
            if os.path.exists(f):
                try:
                    ctx.load_verify_locations(f)
                    break
                except (OSError, ssl.SSLError):
                    pass
    return urllib.request.build_opener(urllib.request.HTTPCookieProcessor(COOKIES),
                                       urllib.request.HTTPSHandler(context=ctx))


COOKIES = http.cookiejar.CookieJar()     # shared by both fetchers, for this run
OPENER = None
CURL = None                              # curl_cffi session (thread-safe: per-thread handles)
_opener_lock = threading.Lock()
# A server that hangs up without answering is usually a bot filter, or a
# kept-alive connection it closed under us; one more try is cheap.
RETRY_ERRORS = (http.client.RemoteDisconnected, ConnectionResetError, ConnectionAbortedError)


def safe_url(url):
    """Percent-encode non-ASCII characters (and IDN hosts) so urllib accepts the URL."""
    url = url.strip()
    p = urllib.parse.urlsplit(url)
    host = p.hostname or ""
    netloc = p.netloc
    try:
        host.encode("ascii")
    except UnicodeEncodeError:
        try:
            netloc = netloc.replace(host, host.encode("idna").decode("ascii"))
        except UnicodeError:
            pass
    q = lambda s, safe: urllib.parse.quote(s, safe=safe)  # noqa: E731
    return urllib.parse.urlunsplit((p.scheme, netloc, q(p.path, "/%:@!$&'()*+,;=~-._"),
                                    q(p.query, "=&%+/?:@!$'()*,;~-._"), ""))


def _fetch_urllib(url, post, h, timeout, limit):
    global OPENER
    with _opener_lock:
        if OPENER is None:
            OPENER = make_opener()
    req = urllib.request.Request(safe_url(url), data=post, headers=h)
    try:
        r = OPENER.open(req, timeout=timeout)
    except urllib.error.HTTPError as e:
        r = e
    with r:
        body = r.read(limit + 1)
        hd = r.headers
        final = r.geturl()
        status = getattr(r, "status", None) or r.getcode()
    body = decompress(body[:limit], hd.get("Content-Encoding"))
    ctype = (hd.get("Content-Type") or "").split(";")[0].strip().lower()
    return Resp(final, status, ctype, hd.get("Content-Type") or "", body,
                {k.lower(): v for k, v in hd.items()})


def _fetch_curl(url, post, h, timeout, limit):
    """Fetch with curl_cffi pretending to be Chrome: same TLS handshake, HTTP/2
    settings and header order, so fingerprinting bot filters let it through."""
    global CURL
    with _opener_lock:
        if CURL is None:
            CURL = _curl.Session(impersonate="chrome", cookies=COOKIES)
    # curl_cffi supplies Chrome's own User-Agent, sec-ch-ua and encodings
    # (and decodes brotli/zstd); we only add what depends on the request.
    hh = {k: v for k, v in h.items()
          if k in ("Accept", "Referer", "Content-Type", "Accept-Language")}
    chunks, size = [], 0
    r = CURL.request("POST" if post is not None else "GET", safe_url(url), data=post,
                     headers=hh, timeout=timeout, allow_redirects=True,
                     max_redirects=20, stream=True)
    try:
        for chunk in r.iter_content():
            chunks.append(chunk)
            size += len(chunk)
            if size > limit:
                break
        hd = r.headers
        final, status = str(r.url), r.status_code
    finally:
        r.close()
    body = b"".join(chunks)[:limit]
    ct = hd.get("Content-Type") or ""
    return Resp(final, status, ct.split(";")[0].strip().lower(), ct, body,
                {k.lower(): v for k, v in hd.items()})


def _curl_retryable(e):
    """A dropped connection (curl 52 "empty reply", 55/56 send/receive errors),
    not a bad host name, refused connection, certificate problem or timeout."""
    code = getattr(e, "code", None)
    msg = str(e)
    return code in (52, 55, 56) or "Empty reply" in msg or "Connection reset" in msg \
        or "(52)" in msg or "(56)" in msg


def decompress(body, enc):
    enc = (enc or "").lower()
    try:
        if enc == "gzip" or body[:2] == b"\x1f\x8b":
            return zlib.decompress(body, 16 + zlib.MAX_WBITS)
        if enc == "deflate":
            try:
                return zlib.decompress(body)
            except zlib.error:
                return zlib.decompress(body, -zlib.MAX_WBITS)
    except zlib.error:
        pass
    return body


def fetch(url, post=None, referer=None, timeout=20, limit=MAX_PAGE,
          accept="text/html,application/xhtml+xml,application/xml;q=0.9,"
                 "image/avif,image/webp,*/*;q=0.8"):
    p = urllib.parse.urlsplit(url)
    if p.scheme in ("http", "https"):
        h = dict(BROWSER_HEADERS, Accept=accept)
        if referer and urllib.parse.urlsplit(referer).scheme in ("http", "https"):
            h["Referer"] = referer
        if post is not None:
            h["Content-Type"] = "application/x-www-form-urlencoded"
        # Only a GET is retried: a form POST might have gone through.
        for attempt in ((0, 1) if post is None else (1,)):
            try:
                if _curl is not None:
                    return _fetch_curl(url, post, h, timeout, limit)
                return _fetch_urllib(url, post, h, timeout, limit)
            except RETRY_ERRORS:
                if attempt:
                    raise
            except urllib.error.URLError as e:
                if attempt or not isinstance(e.reason, RETRY_ERRORS):
                    raise
            except Exception as e:           # noqa: BLE001  (curl_cffi's errors)
                if attempt or not _curl_retryable(e):
                    raise
    if p.scheme == "file":
        path = urllib.request.url2pathname(p.path)
        if os.path.isdir(path):
            return Resp(url, 200, "text/html", "", dir_listing(path).encode())
        with open(path, "rb") as f:
            body = f.read(limit)
        ctype = mimetypes.guess_type(path)[0] or ""
        if not ctype and path.lower().endswith((".md", ".txt", ".py", ".c", ".h")):
            ctype = "text/plain"
        return Resp(url, 200, ctype, ctype, body)
    if p.scheme == "data":
        head, _, payload = url[5:].partition(",")
        if head.endswith(";base64"):
            body = base64.b64decode(urllib.parse.unquote(payload) + "===")
            head = head[:-7]
        else:
            body = urllib.parse.unquote_to_bytes(payload)
        return Resp(url, 200, head.split(";")[0] or "text/plain", head, body)
    raise ValueError("unsupported URL scheme: %s" % (p.scheme or url))


def dir_listing(path):
    rows = ["<html><head><title>%s</title></head><body><h1>Index of %s</h1><ul>"
            % (html.escape(path), html.escape(path))]
    if path != "/":
        rows.append('<li><a href="..">..</a></li>')
    for name in sorted(os.listdir(path), key=str.lower):
        if name.startswith("."):
            continue
        suffix = "/" if os.path.isdir(os.path.join(path, name)) else ""
        rows.append('<li><a href="%s">%s</a></li>' % (
            html.escape(urllib.parse.quote(name) + suffix, True), html.escape(name + suffix)))
    rows.append("</ul></body></html>")
    return "".join(rows)


def decode_body(body, ctype_header):
    enc = None
    m = re.search(r"charset=[\"']?([\w\-]+)", ctype_header or "", re.I)
    if m:
        enc = m.group(1)
    if body.startswith(b"\xef\xbb\xbf"):
        enc = "utf-8-sig"
    elif not enc:
        m = re.search(rb"<meta[^>]+charset=[\"']?\s*([\w\-]+)", body[:4096], re.I)
        if m:
            enc = m.group(1).decode("ascii", "replace")
    if enc:
        try:
            codecs.lookup(enc)
            return body.decode(enc, "replace").translate(CTRL)
        except (LookupError, UnicodeError):
            pass
    try:
        return body.decode("utf-8").translate(CTRL)
    except UnicodeDecodeError:
        return body.decode("cp1252", "replace").translate(CTRL)


def normalize_url(s):
    s = s.strip()
    if not s:
        return None
    if re.match(r"^[a-zA-Z][a-zA-Z0-9+.\-]*://", s) or s.startswith(("about:", "data:", "file:")):
        return s
    p = os.path.expanduser(s)
    if os.path.exists(p):
        return pathlib.Path(os.path.abspath(p)).as_uri()
    if " " in s or ("." not in s and ":" not in s and s != "localhost"):
        return SEARCH_URL + urllib.parse.quote_plus(s)
    host = s.split("/")[0].split(":")[0]
    local = host == "localhost" or re.match(r"^[\d.]+$", host) or host.endswith(".local")
    return ("http://" if local else "https://") + s


# ==========================================================================
# Pages
# ==========================================================================
ABOUT_HOME = """<html><head><title>RetroUI Browser</title></head><body>
<center><h1>RetroUI Browser</h1>
<p><i>A small web browser for every era of desktop.</i></p>
<form action="https://html.duckduckgo.com/html/" method="get">
<input name="q" size="36"> <input type="submit" value="Search">
</form></center>
<h3>Try</h3>
<ul>
<li><a href="https://en.wikipedia.org/wiki/Graphical_user_interface">Wikipedia: Graphical user interface</a></li>
<li><a href="https://text.npr.org/">NPR (text edition)</a></li>
<li><a href="https://lite.cnn.com/">CNN Lite</a></li>
<li><a href="https://news.ycombinator.com/">Hacker News</a></li>
<li><a href="https://www.python.org/">Python</a></li>
<li><a href="https://info.cern.ch/hypertext/WWW/TheProject.html">The first web page</a></li>
<li><a href="about:jsdemo">JavaScript demo page</a></li>
</ul>
<p>Type an address or some search words in the box at the top and press Return.
Pick another look from the <b>Theme</b> menu at any time.</p>
<hr><p><small>Built on the networking and HTML parsing of <i>webby</i>.</small></p>
</body></html>"""


class Page:
    def __init__(self, url, dom=None, title="", raw=b"", ctype="text/html", base=None,
                 refresh=None, source=""):
        self.url = url
        self.dom = dom
        self.title = (title or "").strip()
        self.raw = raw
        self.ctype = ctype
        self.base = urllib.parse.urljoin(url, base) if base else url
        self.refresh = refresh
        self.source = source
        self.image = None           # bytes, for a page that is just an image
        self.pdf = None             # bytes, for a PDF document
        self.scripts = {}           # external script URL -> source
        self.js_used = False        # scripts have changed self.dom
        self.error = False


def html_page(url, src, raw=None, ctype="text/html"):
    b = parse_html(src)
    return Page(url, b.root, b.title, raw if raw is not None else src.encode(), ctype,
                b.base, b.refresh, src)


def text_page(url, text, raw, ctype):
    root = Node("#root")
    pre = Node("pre")
    root.add(pre)
    pre.add(Node(None, text=text))
    return Page(url, root, os.path.basename(urllib.parse.urlsplit(url).path) or url,
                raw, ctype, source=text)


# "Checking your browser…" pages put in front of a site by bot-protection
# services.  Getting past one takes a modern browser's JavaScript, script-set
# cookies and fingerprint checks, which this browser can't do, so rather than
# show a blank or endlessly reloading page we say what happened.
# (name, markers: any one of these in the page means it is that service's wall)
BOT_WALLS = [
    ("Cloudflare", (b"cf-browser-verification", b"cf_chl_opt", b"cf-chl-",
                    b"<title>just a moment...</title>", b"attention required! | cloudflare",
                    b"challenges.cloudflare.com/turnstile")),
    ("DDoS-Guard", (b"ddos-guard", b"check.ddos-guard.net", b"__ddg")),
    ("Sucuri", (b"sucuri website firewall", b"sucuri_cloudproxy_js")),
    ("Imperva Incapsula", (b"_incapsula_resource", b"incapsula incident id")),
    ("DataDome", (b"captcha-delivery.com",)),
    ("PerimeterX (HUMAN)", (b"px-captcha", b"_pxcaptcha", b"perimeterx")),
    ("Akamai", (b"errors.edgesuite.net", b"_abck", b"bm-verify=", b"/_sec/verify?")),
    ("AWS WAF", (b"awswafintegration", b"aws-waf-token", b"window.gokuprops")),
    ("Reddit", (b'name="js_challenge"',)),
    ("Vercel", (b"vercel security checkpoint",)),
    ("Anubis", (b"anubis_challenge", b"making sure you&#39;re not a bot",
                b"making sure you're not a bot")),
    ("a bot filter", (b"enable javascript and cookies to continue",
                      b"checking your browser before accessing",
                      b"checking if the site connection is secure",
                      b"verify you are human", b"please verify you are a human")),
]


def bot_wall(resp):
    """The name of the bot-protection service whose challenge or block page
    this response is, or None for an ordinary page."""
    hd = resp.hdrs
    if hd.get("cf-mitigated", "").lower() == "challenge":
        return "Cloudflare"
    if hd.get("x-amzn-waf-action", "").lower() in ("challenge", "captcha"):
        return "AWS WAF"
    # Real pages can mention these services (Cloudflare adds a script to every
    # page it serves), so only look at refusals and at small pages.
    if resp.status not in (202, 403, 405, 429, 503) and len(resp.body) > 60000:
        return None
    server = hd.get("server", "").lower()
    if resp.status in (403, 429, 503):
        if "ddos-guard" in server:
            return "DDoS-Guard"
        if "akamaighost" in server:
            return "Akamai"
    low = resp.body[:60000].lower()
    for name, marks in BOT_WALLS:
        if any(m in low for m in marks):
            return name
    return None


def wall_page(url, name, resp):
    host = urllib.parse.urlsplit(url).netloc or url
    p = html_page(url, (
        "<html><head><title>%(host)s needs a modern browser</title></head><body>"
        "<h1>This site needs a modern browser</h1>"
        "<p><tt>%(url)s</tt></p>"
        "<p><b>%(host)s</b> is behind %(name)s bot protection, which answered "
        "with a &ldquo;checking your browser&rdquo; or &ldquo;access denied&rdquo; "
        "page (HTTP %(status)s) instead of the site.  Getting past it takes a "
        "current browser's JavaScript, cookies set by script and fingerprint "
        "checks, which RetroUI Browser can't do.</p>"
        "<p>Open the page in a regular browser instead, or try again later: "
        "some sites only challenge visitors when they're busy or under attack.</p>"
        "<p><a href=\"%(href)s\">Try again</a> &nbsp; <a href=\"about:home\">Home</a></p>"
        "</body></html>") % {"host": html.escape(host), "url": html.escape(url),
                             "name": html.escape(name), "status": resp.status,
                             "href": html.escape(url, True)}, resp.body, resp.ctype)
    p.error = True
    return p


def error_message(err):
    """A readable reason for a failed fetch."""
    msg = str(err) or err.__class__.__name__
    if isinstance(err, urllib.error.URLError) and not isinstance(err, urllib.error.HTTPError):
        err = err.reason if isinstance(err.reason, BaseException) else err
        msg = str(err) or msg
    code = getattr(err, "code", None)
    if isinstance(err, RETRY_ERRORS) or (_curl is not None and code in (52, 56)):
        return ("The server closed the connection without answering (%s). Sites "
                "behind bot filters do this to clients they don't recognize; it can "
                "also mean the site is down or is blocked on your network." % msg.split(
                    ". See https://curl.se")[0].replace("Failed to perform, ", ""))
    return msg.split(" See https://curl.se")[0].replace("Failed to perform, ", "")


def error_page(url, err):
    msg = error_message(err)
    p = html_page(url, "<html><head><title>Can't load page</title></head><body>"
                       "<h1>Can't load page</h1><p><tt>%s</tt></p><p>%s</p>"
                       "<p><a href=\"about:home\">Home</a></p></body></html>"
                  % (html.escape(url), html.escape(msg)))
    p.error = True
    return p


# ==========================================================================
# Page stylesheets: only what hides things
# ==========================================================================
# The renderer has no CSS layout, but a page's stylesheets often hide parts
# of it (desktop or mobile menus, "skip to content" links, screen-reader
# text, pop-ups that scripts open).  Without those rules the hidden bits show
# up as clutter, so we run a tiny cascade over <style> and <link
# rel=stylesheet> for just four things: display:none, visibility:hidden,
# opacity:0 and the clip:rect(0 0 0 0) "visually hidden" trick, with later or more specific
# rules that show the element again.  @media blocks count when they would
# match a desktop screen CSS_WIDTH pixels wide.  Rules with pseudo-classes or
# sibling combinators are ignored.
MAX_SHEETS = 4
CSS_WIDTH = 1024
_sheet_cache = {}                       # url -> css text
RE_CSS_COMMENT = re.compile(r"/\*.*?\*/", re.S)
RE_CSS_DECL = re.compile(r"(display|visibility|clip|opacity)\s*:\s*([^;]+)", re.I)
RE_CSS_CLIPPED = re.compile(r"rect\(\s*0(px)?[\s,]+0(px)?[\s,]+0(px)?[\s,]+0", re.I)
RE_MEDIA_FEAT = re.compile(r"\(\s*(min|max)-width\s*:\s*([\d.]+)\s*(px|em|rem)?\s*\)", re.I)


def css_blocks(css):
    """(prelude, body) for each top-level rule or at-rule block of ``css``."""
    out, i, n = [], 0, len(css)
    while i < n:
        j = css.find("{", i)
        if j < 0:
            break
        sel = css[i:j].strip()
        if sel.startswith("@") and ";" in sel:          # @import ...; @charset ...;
            sel = sel[sel.rfind(";") + 1:].strip()
        depth, k = 1, j + 1
        while k < n and depth:
            depth += {"{": 1, "}": -1}.get(css[k], 0)
            k += 1
        out.append((sel, css[j + 1:k - 1]))
        i = k
    return out


def media_matches(query):
    """Whether an @media query list would match a desktop screen."""
    for part in query.lower().split(","):
        words = part.replace("(", " (").split()
        neg = bool(words) and words[0] == "not"
        types = [w for w in words if w[0].isalpha() and w not in ("not", "only", "and")]
        ok = all(t in ("screen", "all") for t in types)
        feats = re.findall(r"\([^)]*\)", part)
        for f in feats:
            m = RE_MEDIA_FEAT.match(f)
            if m:
                px = float(m.group(2)) * (16 if (m.group(3) or "px") != "px" else 1)
                ok = ok and (CSS_WIDTH >= px if m.group(1) == "min" else CSS_WIDTH <= px)
            elif not re.match(r"\(\s*(hover\s*:\s*hover|pointer\s*:\s*fine|orientation\s*:"
                              r"\s*landscape|prefers-color-scheme\s*:\s*light)\s*\)", f):
                ok = False
        if ok != neg:
            return True
    return False


def css_rules(css):
    """(selector, declarations) for the rules of a stylesheet that apply to a
    desktop screen, in order, looking inside matching @media blocks."""
    out = []
    for sel, body in css_blocks(RE_CSS_COMMENT.sub("", css)):
        if sel.lower().startswith("@media"):
            if media_matches(sel[6:]):
                out += css_rules(body)
        elif not sel.startswith("@"):
            out.append((sel, body))
    return out


def _split_selectors(sel):
    """A selector list split at its top-level commas (not those in :is(...))."""
    out, depth, cur = [], 0, []
    for ch in sel:
        if ch in "([":
            depth += 1
        elif ch in ")]":
            depth -= 1
        elif ch == "," and depth == 0:
            out.append("".join(cur).strip())
            cur = []
            continue
        cur.append(ch)
    out.append("".join(cur).strip())
    return out


def _chain(sel):
    """A selector as demo_js's (combinator, compound) chain, or None."""
    if not sel or ":" in sel or "+" in sel or "~" in sel:
        return None
    chain, rel = [], " "
    for tok in sel.replace(">", " > ").split():
        if tok == ">":
            rel = ">"
            continue
        comp = demo_js._parse_compound(tok)
        if comp is None:
            return None
        chain.append((rel, comp))
        rel = " "
    return chain or None


def hide_by_stylesheets(page, sheets):
    """Mark the nodes of ``page.dom`` that ``sheets`` (CSS texts) hide."""
    rules = []          # (chain, specificity, property, hides)
    for css in sheets:
        for sel, decl in css_rules(css):
            props = {}
            for m in RE_CSS_DECL.finditer(decl):
                prop, v = m.group(1).lower(), m.group(2).strip().lower()
                imp = "!important" in v
                v = v.replace("!important", "").strip()
                if prop == "display":
                    props["display"] = (v == "none", imp)
                elif prop == "visibility":
                    props["visibility"] = (v == "hidden", imp)
                elif prop == "opacity":
                    props["opacity"] = (v in ("0", "0.0", "0%"), imp)
                elif RE_CSS_CLIPPED.match(v):
                    props["clip"] = (True, imp)
            if not props:
                continue
            for one in _split_selectors(sel):
                chain = _chain(one)
                if chain is None:
                    continue
                spec = [0, 0, 0]
                for _, (tag, conds) in chain:
                    for c in conds:
                        spec[0 if c[0] == "id" else 1] += 1
                    spec[2] += tag != "*"
                for prop, (hides, imp) in props.items():
                    rules.append((chain, (imp,) + tuple(spec), prop, hides))
    if not any(r[3] for r in rules):
        return
    by_id, by_class, by_tag = {}, {}, {}
    for el in demo_js._iter_elements(page.dom):
        a = el.attrs
        if "id" in a:
            by_id.setdefault(a["id"], []).append(el)
        for c in a.get("class", "").split():
            by_class.setdefault(c, []).append(el)
        by_tag.setdefault(el.tag, []).append(el)
    everything = [el for els in by_tag.values() for el in els]
    won = {}            # (id(node), property) -> (specificity, order, hides, node)
    for order, (chain, spec, prop, hides) in enumerate(rules):
        tag, conds = chain[-1][1]
        key = next((c for c in conds if c[0] in ("id", "class")), None)
        if key is not None:
            cands = (by_id if key[0] == "id" else by_class).get(key[1], ())
        else:
            cands = by_tag.get(tag, ()) if tag != "*" else everything
        for el in cands:
            k = (id(el), prop)
            if (k not in won or won[k][0] <= spec) and \
                    demo_js._chain_match(el, chain, len(chain) - 1, page.dom):
                won[k] = (spec, order, hides, el)
    for spec, order, hides, el in won.values():
        if hides and el.tag not in ("html", "body"):
            el.css_hidden = True


def load_stylesheets(page):
    """The texts of a page's stylesheets (fetched on a worker thread)."""
    out, fetched = [], 0
    for el in demo_js._iter_elements(page.dom):
        media = el.attrs.get("media", "").strip()
        if media and not media_matches(media):
            continue
        if el.tag == "style":
            out.append(el.text_content())
        elif el.tag == "link" and el.attrs.get("href") \
                and el.attrs.get("rel", "").lower().split() == ["stylesheet"]:
            url = urllib.parse.urljoin(page.base, el.attrs["href"])
            if url not in _sheet_cache:
                if fetched >= MAX_SHEETS:
                    continue
                fetched += 1
                try:
                    r = fetch(url, referer=page.url, limit=1 << 20, timeout=8,
                              accept="text/css,*/*;q=0.1")
                    _sheet_cache[url] = decode_body(r.body, r.headers) if r.status == 200 else ""
                except Exception:        # noqa: BLE001
                    _sheet_cache[url] = ""
                if len(_sheet_cache) > 50:
                    _sheet_cache.pop(next(iter(_sheet_cache)))
            out.append(_sheet_cache.get(url, ""))
    return [x for x in out if x]


def _cf_decode(hexs):
    """Undo Cloudflare's e-mail obfuscation: hex bytes XORed with the first."""
    try:
        b = bytes.fromhex(hexs)
        return bytes(x ^ b[0] for x in b[1:]).decode("utf-8")
    except (ValueError, IndexError, UnicodeError):
        return None


def cf_emails(root):
    """Cloudflare hides e-mail addresses behind /cdn-cgi/l/email-protection
    links and data-cfemail spans that its email-decode.min.js fills in."""
    for el in demo_js._iter_elements(root):
        href = el.attrs.get("href", "")
        if el.tag == "a" and "/cdn-cgi/l/email-protection#" in href:
            addr = _cf_decode(href.rsplit("#", 1)[1])
            if addr:
                el.attrs["href"] = "mailto:" + addr
        if "data-cfemail" in el.attrs:
            addr = _cf_decode(el.attrs.pop("data-cfemail"))
            if addr:
                el.children = []
                el.add(Node(None, text=addr))


def load_page(url, post=None, referer=None):
    """Fetch and parse a page (runs on a worker thread)."""
    if url.startswith("about:"):
        name = url[6:].split("#")[0].split("?")[0] or "home"
        if name == "home":
            return html_page(url, ABOUT_HOME)
        if name == "blank":
            return html_page(url, "")
        if name == "jsdemo":
            return html_page(url, demo_js.DEMO_PAGE)
        raise ValueError("unknown page " + url)
    resp = fetch(url, post, referer)
    url, ctype, body = resp.url, resp.ctype, resp.body
    head = body[:512].lstrip().lower()
    if ctype in ("", "text/plain", "application/octet-stream") and (
            head.startswith(b"<!doctype html") or head.startswith(b"<html")):
        ctype = "text/html"
    if ctype == "application/pdf" or body[:5] == b"%PDF-":
        p = html_page(url, "")
        p.title = os.path.basename(urllib.parse.unquote(urllib.parse.urlsplit(url).path)) \
            or "document.pdf"
        p.raw, p.ctype, p.pdf = body, "application/pdf", body
        return p
    if ctype in ("text/html", "application/xhtml+xml"):
        wall = bot_wall(resp)
        if wall:
            return wall_page(url, wall, resp)
        page = html_page(url, decode_body(body, resp.headers), body, ctype)
        cf_emails(page.dom)
        try:
            hide_by_stylesheets(page, load_stylesheets(page))
        except Exception:                # noqa: BLE001  (a bad stylesheet never stops a page)
            pass
        if demo_js.AVAILABLE and JS_ENABLED[0]:
            for src in demo_js.script_sources(page.dom, page.base):
                try:
                    r = fetch(src, referer=url, limit=1 << 20, timeout=10,
                              accept="application/javascript,*/*;q=0.5")
                    if r.status == 200:
                        page.scripts[src] = decode_body(r.body, r.headers)
                except Exception:        # noqa: BLE001
                    pass
        return page
    if ctype.startswith("image/") and ctype != "image/svg+xml":
        p = html_page(url, "")
        p.title = os.path.basename(urllib.parse.urlsplit(url).path) or "image"
        p.raw, p.ctype, p.image = body, ctype, body
        return p
    if ctype.startswith("text/") or ctype in (
            "application/json", "application/xml", "application/javascript", "image/svg+xml",
            "application/rss+xml", "application/atom+xml"):
        return text_page(url, decode_body(body, resp.headers), body, ctype)
    name = os.path.basename(urllib.parse.unquote(urllib.parse.urlsplit(url).path)) or "download"
    p = html_page(url, "<html><head><title>%s</title></head><body><h1>Download</h1>"
                       "<p><b>%s</b></p><p>Type: %s, %d bytes.</p><p>Use <b>File ▸ Save Page "
                       "As…</b> to keep it.</p></body></html>" % (
                           html.escape(name), html.escape(name),
                           html.escape(ctype or "unknown"), len(body)), body, ctype)
    return p


def fetch_image(url, referer):
    r = fetch(url, referer=referer, limit=MAX_IMG, timeout=15,
              accept="image/png,image/gif,image/*;q=0.8")
    return r.body


def make_photo(data, max_w):
    """Tk image from bytes, scaled to at most ``max_w`` pixels wide (or None)."""
    img = None
    if data[:8] == b"\x89PNG\r\n\x1a\n" or data[:6] in (b"GIF87a", b"GIF89a"):
        try:
            img = tk.PhotoImage(data=data)
        except tk.TclError:
            img = None
        if img is not None and img.width() > max_w > 0:
            k = -(-img.width() // max_w)
            img = img.subsample(k, k)
    if img is None and _PILImage is not None:
        import io
        try:
            im = _PILImage.open(io.BytesIO(data))
            im.load()
            if im.width > max_w > 0:
                im = im.resize((max_w, max(1, im.height * max_w // im.width)))
            img = _PILImageTk.PhotoImage(im)
        except Exception:                # noqa: BLE001
            img = None
    return img


# ==========================================================================
# Rendering a tree into a Tk text widget
# ==========================================================================
SKIP = frozenset("head script style template svg noframes datalist canvas map area meta link "
                 "base title source track param option iframe object embed video audio "
                 "noscript".split())
BLOCK1 = frozenset("address article aside body caption details dir div fieldset figcaption "
                   "figure footer form header hgroup html legend main nav section summary "
                   "tbody thead tfoot center dt".split())
BLOCK2 = frozenset("p ul ol dl blockquote pre table h1 h2 h3 h4 h5 h6".split())
HEAD_SIZE = {"h1": 1.7, "h2": 1.4, "h3": 1.2, "h4": 1.05, "h5": 0.95, "h6": 0.85}
RE_HIDDEN = re.compile(r"display\s*:\s*none|visibility\s*:\s*hidden", re.I)
RE_DISPLAY = re.compile(r"display\s*:", re.I)
RE_CENTER = re.compile(r"text-align\s*:\s*center", re.I)
TEXT_TYPES = frozenset(["text", "search", "email", "url", "tel", "password", "number", "date",
                        "datetime-local", "time", "month", "week", ""])


class Form:
    def __init__(self, attrs):
        self.action = attrs.get("action", "")
        self.method = (attrs.get("method") or "get").lower()
        self.fields = []            # (name, kind, getter, widget)


class Renderer:
    """Lays a parsed page out into a ``tk.Text``.

    Style flags (bold, italic, mono, size...) become font tags created on
    demand; links become ``link:N`` tags; form controls become embedded
    RetroUI widgets.
    """

    def __init__(self, view, page):
        self.view = view
        self.t = view.text
        self.page = page
        self.buf = []
        self.trail = 2             # trailing newlines so far (2 = at document start)
        self.space = False
        self.empty = True
        self.emitted = 0           # chunks emitted so far
        self.link_end = -1         # self.emitted just after the last link
        self.links = []
        self.images = []           # (url, placeholder tag, alt)
        self.forms = []
        self.lists = []
        self.form = None
        self.js = view.js
        self.skip = SKIP if self.js else SKIP - {"noscript"}
        self.link_nodes = []       # node of each link (for onclick)
        self.form_by_node = {}     # id(form node) -> Form
        self.widgets = {}          # id(node) -> embedded widget
        self.wnodes = {}           # id(node) -> node, for those widgets

    # ---- output -------------------------------------------------------
    def tags(self, st):
        tags = [self.view.font_tag(st["size"], st["b"], st["i"], st["mono"])]
        for k in ("u", "s", "mark", "center"):
            if st.get(k):
                tags.append(k)
        if st.get("link") is not None:
            tags += ["a", "link:%d" % st["link"]]
        if st.get("ind"):
            tags.append(self.view.indent_tag(st["ind"]))
        if st.get("off"):
            tags.append(st["off"])
        if st.get("quote"):
            tags.append("quote")
        if st.get("fg"):
            tags.append(self.view.color_tag("fg", st["fg"]))
        if st.get("bg"):
            tags.append(self.view.color_tag("bg", st["bg"]))
        if st.get("js"):
            tags.append("jsclick")
            tags += ["jsnode:%d" % n for n in st["js"]]
        return tuple(tags)

    def emit(self, s, st):
        if not s:
            return
        self.emitted += 1
        self.buf += [s, self.tags(st)]
        self.empty = False
        n = len(s) - len(s.rstrip("\n"))
        self.trail = n if n < len(s) else self.trail + n

    def flush(self):
        if self.buf:
            self.t.insert("end", *self.buf)
            self.buf = []

    def text(self, s, st):
        if st.get("pre"):
            self.space = False
            self.emit(s, st)
            return
        if not s:
            return
        lead, trail = s[0].isspace(), s[-1].isspace()
        core = " ".join(s.split())
        if lead:
            self.space = True
        if core:
            if self.space and self.trail == 0:
                self.emit(" ", dict(st, link=None, u=False))
            self.emit(core, st)
            self.space = False
        if trail:
            self.space = True

    def block(self, n, st=None):
        self.space = False
        if self.empty:
            return
        if self.trail < n:
            self.emit("\n" * (n - self.trail), st or self.base)

    # ---- tree walk -------------------------------------------------------
    def render(self):
        fs = self.view.base_style()
        self.base = fs
        self.walk(self.page.dom, fs)
        self.flush()

    def hidden(self, n):
        a = n.attrs
        if "hidden" in a or a.get("aria-hidden") == "true" and n.tag not in ("a", "p"):
            return True
        style = a.get("style", "")
        if RE_HIDDEN.search(style):
            return True
        return n.css_hidden and not RE_DISPLAY.search(style)   # a script may have shown it

    def walk(self, node, st):
        for c in node.children:
            if c.tag is None:
                self.text(c.text, st)
            elif c.tag not in self.skip and not self.hidden(c):
                self.element(c, st)

    def element(self, n, st):
        tag, a = n.tag, n.attrs
        fn = getattr(self, "t_" + tag, None)
        st = dict(st)
        if RE_CENTER.search(a.get("style", "")) or a.get("align", "").lower() == "center":
            st["center"] = True
        if "style" in a or tag == "font":
            self.css(a, st)
        if self.js is not None and self.js.handles(n):
            st["js"] = st.get("js", ()) + (self.js.nid(n),)
        ident = a.get("id") or (a.get("name") if tag == "a" else None)
        if ident:
            self.flush()
            self.t.mark_set("anchor:" + ident, "end-1c")
            self.t.mark_gravity("anchor:" + ident, "left")
        if fn is not None:
            fn(n, st)
            return
        if tag in ("b", "strong"):
            st["b"] = True
        elif tag in ("i", "em", "cite", "var", "dfn", "address"):
            st["i"] = True
        elif tag in ("u", "ins"):
            st["u"] = True
        elif tag in ("s", "strike", "del"):
            st["s"] = True
        elif tag in ("code", "kbd", "samp", "tt"):
            st["mono"] = True
        elif tag == "small":
            st["size"] = st["size"] * 0.85
        elif tag == "big":
            st["size"] = st["size"] * 1.15
        elif tag == "mark":
            st["mark"] = True
        elif tag in ("sup", "sub"):
            st["size"] = st["size"] * 0.8
            st["off"] = tag
        elif tag in HEAD_SIZE:
            st["size"] = self.base["size"] * HEAD_SIZE[tag]
            st["b"] = True
        elif tag == "center":
            st["center"] = True
        if tag in BLOCK2:
            self.block(2, st)
        elif tag in BLOCK1:
            self.block(1, st)
        self.walk(n, st)
        if tag in BLOCK2:
            self.block(2, st)
        elif tag in BLOCK1:
            self.block(1, st)

    def css(self, a, st):
        """The few inline-style properties the renderer understands."""
        decl = {}
        for part in a.get("style", "").split(";"):
            k, _, v = part.partition(":")
            if v.strip():
                decl[k.strip().lower()] = v.strip().lower()
        color = decl.get("color") or a.get("color")
        bg = decl.get("background-color") or decl.get("background")
        if color:
            st["fg"] = color
        if bg and not bg.startswith(("url", "none", "transparent")):
            st["bg"] = bg.split()[0]
        w = decl.get("font-weight")
        if w:
            st["b"] = w in ("bold", "bolder") or (w.isdigit() and int(w) >= 600)
        fs = decl.get("font-style")
        if fs:
            st["i"] = fs in ("italic", "oblique")
        td = decl.get("text-decoration", "")
        if "underline" in td:
            st["u"] = True
        if "line-through" in td:
            st["s"] = True

    # ---- particular elements ------------------------------------------------
    def t_br(self, n, st):
        self.space = False
        self.emit("\n", st)

    def t_hr(self, n, st):
        self.block(1, st)
        self.emit(" \n", dict(st, size=st["size"] * 0.5, center=False, rule=True))
        self.buf[-1] = self.buf[-1] + ("hr",)
        self.block(1, st)

    def t_a(self, n, st):
        href = n.attrs.get("href")
        if href and (self.js is not None or not href.lower().startswith("javascript:")):
            st["link"] = len(self.links)
            self.links.append(href if href.lower().startswith("javascript:")
                              else urllib.parse.urljoin(self.page.base, href))
            self.link_nodes.append(n)
            st.pop("js", None)                 # the link click dispatches onclick itself
            if self.emitted == self.link_end and self.trail == 0:
                self.space = True              # <a>1</a><a>2</a>: keep links apart
        self.walk(n, st)
        if st.get("link") is not None:
            self.link_end = self.emitted

    def t_q(self, n, st):
        self.text("“", st)
        self.walk(n, st)
        self.text("”", st)

    def t_pre(self, n, st):
        self.block(2, st)
        self.walk(n, dict(st, pre=True, mono=True))
        self.block(2, st)

    def t_blockquote(self, n, st):
        self.block(2, st)
        self.walk(n, dict(st, ind=st.get("ind", 0) + 1, quote=True))
        self.block(2, st)

    def t_ul(self, n, st):
        self.block(1 if self.lists else 2, st)
        self.lists.append([n.tag, 0])
        self.walk(n, dict(st, ind=st.get("ind", 0) + 1))
        self.lists.pop()
        self.block(1 if self.lists else 2, st)

    t_ol = t_menu = t_dir = t_ul

    def t_li(self, n, st):
        self.block(1, st)
        if self.lists:
            kind = self.lists[-1]
            kind[1] += 1
            marker = "%d. " % kind[1] if kind[0] == "ol" else "• "
        else:
            marker = "• "
        self.emit(marker, dict(st, link=None, u=False))
        self.space = False
        self.walk(n, st)
        self.block(1, st)

    def t_dd(self, n, st):
        self.block(1, st)
        self.walk(n, dict(st, ind=st.get("ind", 0) + 1))
        self.block(1, st)

    def t_dt(self, n, st):
        self.block(1, st)
        self.walk(n, dict(st, b=True))
        self.block(1, st)

    def t_table(self, n, st):
        self.block(2, st)
        self.walk(n, st)
        self.block(2, st)

    def t_tr(self, n, st):
        self.block(1, st)
        first = True
        for c in n.children:
            if c.tag in ("td", "th") and not self.hidden(c):
                if not first:
                    self.space = False
                    self.emit("   ", dict(st, link=None, u=False))
                first = False
                self.walk(c, dict(st, b=st["b"] or c.tag == "th"))
        self.block(1, st)

    def t_caption(self, n, st):
        self.block(1, st)
        self.walk(n, dict(st, i=True))
        self.block(1, st)

    def t_img(self, n, st):
        a = n.attrs
        src = a.get("src") or a.get("data-src")
        alt = " ".join(a.get("alt", "").split())
        if len(alt) > 40:                     # some sites put every tag in the alt text
            alt = alt[:38].rsplit(" ", 1)[0] + "…"
        for k in ("width", "height"):
            v = a.get(k, "").strip().rstrip("px")
            if v.isdigit() and int(v) <= 2:
                return
        if src and self.view.images_on.get() and len(self.images) < MAX_IMAGES:
            tag = "img:%d" % len(self.images)
            self.images.append((urllib.parse.urljoin(self.page.base, src), tag))
            self.emit("[%s]" % (alt or "image"), dict(st, imgph=True))
            self.buf[-1] = self.buf[-1] + ("imgph", tag)
        elif alt:
            self.emit("[%s]" % alt, st)
            self.buf[-1] = self.buf[-1] + ("imgph",)

    # ---- forms ---------------------------------------------------------------
    def t_form(self, n, st):
        self.block(1, st)
        prev, self.form = self.form, Form(n.attrs)
        self.form.node = n
        self.form_by_node[id(n)] = self.form
        self.forms.append(self.form)
        self.walk(n, st)
        self.form = prev
        self.block(1, st)

    def embed(self, widget, st):
        if self.space and self.trail == 0:
            self.emit(" ", st)
        self.space = False
        self.flush()
        self.t.window_create("end-1c", window=widget, padx=2, pady=1, align="center")
        for tag in self.tags(dict(st, link=None)):
            self.t.tag_add(tag, "end-2c")
        self.trail = 0
        self.empty = False

    def submit_cb(self, form, name=None, value=None):
        return lambda *_: self.view.form_submit(self.page, form, (name, value) if name else None)

    def button_cb(self, n, form, submits, name=None, value=None):
        """A button: fire its onclick, then submit the form if it's a submit button."""
        def press(*_):
            if self.js is not None and not self.js.dispatch(n, "click"):
                return
            if submits:
                self.view.form_submit(self.page, form, (name, value) if name else None)
        return press

    def changed_cb(self, n, *types):
        def fire(*_):
            if self.js is not None:
                for t in types:
                    self.js.dispatch(n, t)
        return fire

    def form_of(self, n):
        p = n.parent
        while p is not None and p.tag != "form":
            p = p.parent
        return p

    def t_input(self, n, st):
        a, form = n.attrs, self.form or Form({})
        typ = a.get("type", "text").lower()
        name, value = a.get("name", ""), a.get("value", "")
        if typ == "hidden":
            form.fields.append((name, "hidden", lambda v=value: v))
        elif typ in ("submit", "image", "button", "reset"):
            label = value or a.get("alt") or ("Submit" if typ != "reset" else "Reset")
            w = ru.RButton(self.t, text=label, command=self.button_cb(
                n, form, typ in ("submit", "image") and self.form is not None, name, value))
            self.widgets[id(n)] = w
            self.wnodes[id(n)] = n
            self.embed(w, st)
        elif typ in ("checkbox", "radio"):
            fire = self.changed_cb(n, "click", "change")
            if typ == "checkbox":
                var = tk.StringVar(value=(value or "on") if "checked" in a else "")

                def toggled(var=var):
                    if var.get():
                        n.attrs["checked"] = ""
                    else:
                        n.attrs.pop("checked", None)
                    fire()
                w = ru.RCheckbutton(self.t, text="", variable=var, onvalue=value or "on",
                                    offvalue="", command=toggled)
                form.fields.append((name, "check", var.get))
            else:
                key = (id(form), name)
                var = self.view.radio_vars.get(key)
                if var is None:
                    var = self.view.radio_vars[key] = tk.StringVar(value="")
                    form.fields.append((name, "radio", var.get))
                if "checked" in a:
                    var.set(value or "on")

                def picked():
                    scope = self.form_of(n) or self.page.dom
                    for x in _iter(scope):
                        if x.tag == "input" and x.attrs.get("type", "").lower() == "radio" \
                                and x.attrs.get("name") == name:
                            x.attrs.pop("checked", None)
                    n.attrs["checked"] = ""
                    fire()
                w = ru.RRadiobutton(self.t, text="", variable=var, value=value or "on",
                                    command=picked)
            w.configure(bg=self.view.colors["field"])
            self.widgets[id(n)] = w
            self.wnodes[id(n)] = n
            self.embed(w, st)
        elif typ in TEXT_TYPES:
            try:
                size = max(4, min(60, int(a.get("size", "20"))))
            except ValueError:
                size = 20
            e = ru.REntry(self.t, width=size, show="•" if typ == "password" else "")
            e.insert(0, value)
            seen = {"v": value}

            def sync(*_):
                n.attrs["value"] = e.get()

            def commit(*_):
                sync()
                if e.get() != seen["v"]:
                    seen["v"] = e.get()
                    self.changed_cb(n, "change")()
            e.bind("<KeyRelease>", sync, add="+")
            e.bind("<FocusOut>", commit, add="+")
            submit = self.submit_cb(form)
            e.bind("<Return>", lambda ev: (commit(), submit()))
            form.fields.append((name, "text", e.get))
            self.widgets[id(n)] = e
            self.wnodes[id(n)] = n
            self.embed(e, st)

    def t_button(self, n, st):
        form = self.form or Form({})
        typ = n.attrs.get("type", "submit").lower()
        label = " ".join(n.text_content().split()) or "Submit"
        w = ru.RButton(self.t, text=label[:40], command=self.button_cb(
            n, form, typ == "submit" and self.form is not None, n.attrs.get("name"),
            n.attrs.get("value", "")))
        self.widgets[id(n)] = w
        self.wnodes[id(n)] = n
        self.embed(w, st)

    def t_select(self, n, st):
        form = self.form or Form({})
        opts, onodes = [], []
        for o in _iter(n):
            if o.tag == "option":
                label = " ".join(o.text_content().split())
                opts.append((o.attrs.get("value", label), label, "selected" in o.attrs))
                onodes.append(o)
        if not opts:
            return
        cur = next((i for i, o in enumerate(opts) if o[2]), 0)
        var = tk.IntVar(value=cur)
        width = max(len(o[1]) for o in opts)
        b = ru.RButton(self.t, text=(opts[cur][1] + " ▾").ljust(width + 2))
        menu = ru.RMenu()

        def choose(i):
            var.set(i)
            b.configure(text=(opts[i][1] + " ▾").ljust(width + 2))
            for k, o in enumerate(onodes):
                if k == i:
                    o.attrs["selected"] = ""
                else:
                    o.attrs.pop("selected", None)
            self.changed_cb(n, "change")()
        for i, (_, label, _) in enumerate(opts):
            menu.add_radiobutton(label or " ", var, i, command=lambda i=i: choose(i))
        b.configure(command=lambda: menu.popup(b, x=b.winfo_rootx(),
                                              y=b.winfo_rooty() + b.winfo_height()))
        form.fields.append((n.attrs.get("name", ""), "select", lambda: opts[var.get()][0]))
        self.widgets[id(n)] = b
        self.wnodes[id(n)] = n
        self.embed(b, st)

    def t_textarea(self, n, st):
        form = self.form or Form({})
        try:
            rows = max(2, min(12, int(n.attrs.get("rows", "4"))))
            cols = max(10, min(80, int(n.attrs.get("cols", "40"))))
        except ValueError:
            rows, cols = 4, 40
        t = ru.RText(self.t, width=cols, height=rows, wrap="word")
        t.insert("1.0", n.text_content())

        def sync(*_):
            n.children = []
            n.add(Node(None, text=t.get("1.0", "end-1c")))
        t.bind("<KeyRelease>", sync, add="+")
        t.bind("<FocusOut>", lambda e: (sync(), self.changed_cb(n, "change")()), add="+")
        form.fields.append((n.attrs.get("name", ""), "textarea",
                            lambda: t.get("1.0", "end-1c")))
        self.widgets[id(n)] = t
        self.wnodes[id(n)] = n
        self.embed(t, st)

    def t_label(self, n, st):
        self.walk(n, st)


def _iter(n):
    stack = list(reversed(n.children))
    while stack:
        x = stack.pop()
        if x.tag is not None:
            yield x
            stack.extend(reversed(x.children))


# ==========================================================================
# PDF documents
# ==========================================================================
class PdfView:
    """Shows a PDF in the browser's text widget, one page per line.

    Each page is an embedded frame of the page's size; only the pages near
    the visible part are drawn (by PyMuPDF), so long documents stay light.
    """

    ZOOMS = (0.5, 0.67, 0.8, 1.0, 1.25, 1.5, 2.0, 3.0)     # relative to fit-width

    def __init__(self, browser, data):
        self.b = browser
        self.t = browser.text
        self.doc = fitz.open(stream=data, filetype="pdf")
        if self.doc.needs_pass:
            raise ValueError("this PDF is password-protected")
        self.sizes = [(pg.rect.width, pg.rect.height) for pg in self.doc]
        if not self.sizes:
            raise ValueError("this PDF has no pages")
        self.zi = self.ZOOMS.index(1.0)
        self.frames, self.photos = [], {}
        self.scale = 1.0
        self._pending = None
        self._width = 0
        self._pan = None
        self.presentation = None

    @property
    def count(self):
        return len(self.sizes)

    def fit_scale(self):
        avail = max(200, self.t.winfo_width() - 60)
        return avail / max(w for w, _ in self.sizes)

    # ---- layout ----------------------------------------------------------
    def layout(self, keep_page=None):
        """(Re)build the page frames at the current zoom."""
        t = self.t
        self.scale = self.fit_scale() * self.ZOOMS[self.zi]
        self._width = t.winfo_width()
        t.configure(state="normal")
        for child in t.winfo_children():
            child.destroy()
        t.delete("1.0", "end")
        self.frames, self.photos = [], {}
        border = self.b.colors.get("fg", "#000000")
        for w, h in self.sizes:
            f = tk.Frame(t, width=int(w * self.scale), height=int(h * self.scale),
                         bg="#ffffff", highlightthickness=1, highlightbackground=border, bd=0)
            self.hook(f)
            t.window_create("end-1c", window=f, align="center")
            t.insert("end-1c", "\n")
            self.frames.append(f)
        t.tag_add("pdfpage", "1.0", "end")
        t.configure(state="disabled")
        if keep_page:
            self.goto(keep_page)
        self.update_soon()

    def hook(self, w):
        """Mouse wheel, trackpad and hand-panning over a page act on the view."""
        t = self.t
        for seq in ("<MouseWheel>", "<Shift-MouseWheel>", "<Option-MouseWheel>",
                    "<TouchpadScroll>", "<Button-4>", "<Button-5>"):
            script = t.tk.call("bind", "Text", seq)
            if script:
                w.bind(seq, lambda e, s=str(script): t.tk.eval(
                    s.replace("%W", str(t)).replace("%D", str(e.delta))))
        w.bind("<ButtonPress-1>", self.pan_start)
        w.bind("<B1-Motion>", self.pan_move)
        w.configure(cursor=_hand())

    def pan_start(self, e):
        self.t.focus_set()
        self._pan = (e.x_root, e.y_root)

    def pan_move(self, e):
        if self._pan is None:
            return
        dx, dy = e.x_root - self._pan[0], e.y_root - self._pan[1]
        self._pan = (e.x_root, e.y_root)
        if dy:
            self.t.yview_scroll(-dy, "pixels")
        if dx:
            self.t.xview_scroll(-dx, "pixels")

    # ---- drawing -----------------------------------------------------------
    def visible(self):
        t = self.t
        top = int(t.index("@0,0").split(".")[0]) - 1
        bottom = int(t.index("@0,%d" % t.winfo_height()).split(".")[0]) - 1
        return max(0, top), min(self.count - 1, bottom)

    def current(self):
        line = int(self.t.index("@0,%d" % (self.t.winfo_height() // 3)).split(".")[0])
        return max(1, min(self.count, line))

    def update_soon(self):
        if self._pending is None:
            self._pending = self.t.after(30, self.update)

    def update(self):
        self._pending = None
        try:
            first, last = self.visible()
        except tk.TclError:
            return
        keep = range(max(0, first - 1), min(self.count, last + 2))
        for i in list(self.photos):
            if i not in keep:
                for child in self.frames[i].winfo_children():
                    child.destroy()
                del self.photos[i]
        for i in keep:
            if i not in self.photos:
                self.draw(i)
        self.b.pdf_status(self.current(), self.count, self.scale)

    def draw(self, i):
        try:
            pix = self.doc[i].get_pixmap(matrix=fitz.Matrix(self.scale, self.scale), alpha=False)
            photo = tk.PhotoImage(data=pix.tobytes("ppm"))
        except Exception as e:           # noqa: BLE001
            photo = None
            msg = tk.Label(self.frames[i], text="Page %d can't be drawn:\n%s" % (i + 1, e),
                           bg="#ffffff", fg="#000000")
            msg.place(relx=0.5, rely=0.5, anchor="center")
            self.hook(msg)
        if photo is not None:
            lab = tk.Label(self.frames[i], image=photo, bd=0, highlightthickness=0)
            lab.place(x=0, y=0)
            self.hook(lab)
        self.photos[i] = photo

    # ---- commands -----------------------------------------------------------
    def goto(self, n):
        n = max(1, min(self.count, n))
        self.t.yview("%d.0" % n)
        self.update_soon()

    def step(self, d):
        self.goto(self.current() + d)

    def set_zoom(self, d):
        page = self.current()
        self.zi = self.ZOOMS.index(1.0) if d is None else max(
            0, min(len(self.ZOOMS) - 1, self.zi + d))
        self.layout(keep_page=page)

    def resized(self):
        if abs(self.t.winfo_width() - self._width) > 4:
            self.layout(keep_page=self.current())

    def present(self):
        if self.presentation is None:
            self.presentation = Presentation(self, self.current())

    def find(self, s, start_page):
        """1-based number of the next page from ``start_page`` containing ``s``."""
        s = s.lower()
        for k in range(self.count):
            i = (start_page - 1 + k) % self.count
            if s in self.doc[i].get_text().lower():
                return i + 1
        return None

    def close(self):
        if self.presentation is not None:
            self.presentation.close()
        try:
            self.doc.close()
        except Exception:                # noqa: BLE001
            pass


class Presentation:
    """Full-screen slide show of a PDF: one page at a time, or two facing pages.

    Next page: Right, Down, Space, Page Down, Return or a click.
    Previous:  Left, Up, Backspace, Page Up or a right-click.
    Home / End jump to the first / last page, 2 toggles facing pages, Escape leaves.
    Moving the mouse shows a themed control bar along the bottom.
    """

    GAP = 16

    def __init__(self, view, page):
        self.v = view
        self.doc = view.doc
        self.two = False
        self.page = page                  # 1-based, first page shown
        self.cache = {}
        self._hide = None
        self._wheel = 0
        root = view.t.winfo_toplevel()
        self.top = top = tk.Toplevel(root, bg="#000000")
        top.withdraw()
        sw, sh = top.winfo_screenwidth(), top.winfo_screenheight()
        try:
            top.attributes("-fullscreen", True)
        except tk.TclError:
            ru.windows.make_borderless(top)
            top.geometry("%dx%d+0+0" % (sw, sh))
        self.c = c = tk.Canvas(top, bg="#000000", highlightthickness=0, bd=0,
                               width=sw, height=sh)
        c.pack(fill="both", expand=True)

        # control bar (themed), shown while the mouse moves
        self.bar = bar = ru.RFrame(top)
        inner = ru.RFrame(bar)
        inner.pack(padx=10, pady=6)
        ru.RButton(inner, text="◀", min_width=36, command=lambda: self.step(-1)).pack(
            side="left")
        self.label = tk.StringVar()
        ru.RLabel(inner, textvariable=self.label, width=18).pack(side="left", padx=8)
        ru.RButton(inner, text="▶", min_width=36, command=lambda: self.step(1)).pack(
            side="left", padx=(0, 16))
        self.mode_b = ru.RButton(inner, text="Two Pages", min_width=96,
                                 command=self.toggle_two)
        self.mode_b.pack(side="left", padx=(0, 8))
        ru.RButton(inner, text="Exit", min_width=60, command=self.close).pack(side="left")

        for keys, fn in ((("<Right>", "<Down>", "<space>", "<Next>", "<Return>"),
                          lambda e: self.step(1)),
                         (("<Left>", "<Up>", "<BackSpace>", "<Prior>"),
                          lambda e: self.step(-1)),
                         (("<Home>",), lambda e: self.goto(1)),
                         (("<End>",), lambda e: self.goto(self.doc.page_count)),
                         (("<Key-2>",), lambda e: self.toggle_two()),
                         (("<Escape>", "<q>"), lambda e: self.close())):
            for k in keys:
                top.bind(k, fn)
        c.bind("<ButtonRelease-1>", lambda e: self.step(1))
        for b in ("<ButtonRelease-2>", "<ButtonRelease-3>"):
            c.bind(b, lambda e: self.step(-1))
        c.bind("<MouseWheel>", self.wheel)
        top.bind("<Motion>", self.show_bar)
        c.bind("<Configure>", lambda e: self.draw())
        top.protocol("WM_DELETE_WINDOW", self.close)
        top.deiconify()
        top.lift()
        top.focus_force()
        self.draw()

    # ---- pages ------------------------------------------------------------
    def spread(self, n):
        """Pages shown together with page ``n``: n alone, or n and n+1."""
        n = max(1, min(self.doc.page_count, n))
        if self.two:
            n -= (n - 1) % 2                  # spreads are 1-2, 3-4, 5-6...
            return [p for p in (n, n + 1) if p <= self.doc.page_count]
        return [n]

    def photo(self, n, scale):
        key = (n, round(scale, 4))
        if key not in self.cache:
            pix = self.doc[n - 1].get_pixmap(matrix=fitz.Matrix(scale, scale), alpha=False)
            self.cache[key] = tk.PhotoImage(data=pix.tobytes("ppm"))
            while len(self.cache) > 8:
                del self.cache[next(iter(self.cache))]
        return self.cache[key]

    def layout(self, pages):
        """Scale and x positions for ``pages`` centred on the screen."""
        W, H = max(1, self.c.winfo_width()), max(1, self.c.winfo_height())
        sizes = [self.doc[p - 1].rect for p in pages]
        gap = self.GAP if len(pages) > 1 else 0
        total_w = sum(r.width for r in sizes)
        scale = min((W - gap - 2 * self.GAP) / total_w,
                    (H - 2 * self.GAP) / max(r.height for r in sizes))
        x = (W - (total_w * scale + gap)) / 2
        out = []
        for p, r in zip(pages, sizes):
            out.append((p, scale, x, (H - r.height * scale) / 2))
            x += r.width * scale + gap
        return out

    def draw(self):
        pages = self.spread(self.page)
        self.page = pages[0]
        self.c.delete("all")
        try:
            for p, scale, x, y in self.layout(pages):
                self.c.create_image(int(x), int(y), image=self.photo(p, scale), anchor="nw")
        except Exception as e:           # noqa: BLE001
            self.c.create_text(self.c.winfo_width() // 2, self.c.winfo_height() // 2,
                               text="Can't draw this page: %s" % e, fill="#ffffff")
        n = self.doc.page_count
        self.label.set(("Pages %d–%d of %d" % (pages[0], pages[-1], n)) if len(pages) > 1
                       else "Page %d of %d" % (pages[0], n))
        self.mode_b.configure(text="One Page" if self.two else "Two Pages")
        self.top.after_idle(self.prefetch)

    def prefetch(self):
        """Draw the next spread ahead of time so turning the page is instant."""
        try:
            nxt = self.spread(self.page + (2 if self.two else 1))
            for p, scale, _, _ in self.layout(nxt):
                self.photo(p, scale)
        except Exception:                # noqa: BLE001
            pass

    def goto(self, n):
        self.page = max(1, min(self.doc.page_count, n))
        self.draw()

    def step(self, d):
        size = 2 if self.two else 1
        target = self.page + d * size
        if 1 <= target <= self.doc.page_count:
            self.goto(target)

    def toggle_two(self):
        self.two = not self.two
        self.draw()

    def wheel(self, e):
        self._wheel += e.delta
        if abs(self._wheel) >= 120:
            self.step(-1 if self._wheel > 0 else 1)
            self._wheel = 0

    # ---- control bar ------------------------------------------------------
    def show_bar(self, e=None):
        self.bar.place(relx=0.5, rely=1.0, y=-24, anchor="s")
        tk.Misc.lift(self.bar)
        self.c.configure(cursor="")
        if self._hide:
            self.top.after_cancel(self._hide)
        self._hide = self.top.after(2500, self.hide_bar)

    def hide_bar(self):
        self._hide = None
        try:
            x, y = self.top.winfo_pointerxy()
            if self.top.winfo_containing(x, y) not in (None, self.c, self.top):
                self._hide = self.top.after(1500, self.hide_bar)  # mouse is on the bar
                return
            self.bar.place_forget()
            self.c.configure(cursor="none")
        except tk.TclError:
            pass

    def close(self):
        page = self.page
        try:
            self.top.destroy()
        except tk.TclError:
            pass
        self.v.presentation = None
        self.v.goto(page)


def is_mono(theme):
    for v in theme.colors.values():
        if isinstance(v, str) and v.startswith("#") and len(v) == 7:
            if not (v[1:3] == v[3:5] == v[5:7]):
                return False
    return True


# ==========================================================================
# Bookmarks, kept in ~/.config/retroui/browser-bookmarks.json
# ==========================================================================
BOOKMARKS_FILE = "browser-bookmarks.json"
DEFAULT_BOOKMARKS = [("RetroUI Browser home", HOME),
                     ("Wikipedia", "https://en.wikipedia.org/wiki/Main_Page"),
                     ("NPR (text)", "https://text.npr.org/"),
                     ("Hacker News", "https://news.ycombinator.com/")]


def bookmarks_path():
    return ru.data_path(BOOKMARKS_FILE)


def load_bookmarks():
    """The saved bookmarks as (title, url) pairs.  With no file yet, the
    defaults; a file that cannot be read or parsed also gives the defaults
    (with a warning), and malformed entries in a good file are skipped."""
    path = bookmarks_path()
    if not os.path.exists(path):
        return list(DEFAULT_BOOKMARKS)
    data = ru.read_json(path)
    if not isinstance(data, list):
        print("retroui browser: ignoring unreadable bookmarks file %s" % path,
              file=sys.stderr)
        return list(DEFAULT_BOOKMARKS)
    out = []
    for item in data:
        if isinstance(item, dict):
            title, url = item.get("title"), item.get("url")
            if isinstance(title, str) and isinstance(url, str) and url:
                out.append((title or url, url))
    return out


def save_bookmarks(bookmarks):
    """Write (title, url) pairs to the bookmarks file.  True on success."""
    return ru.write_json(bookmarks_path(),
                         [{"title": t, "url": u} for t, u in bookmarks])


# ==========================================================================
# Browser window
# ==========================================================================
class Browser:
    windows = []
    bookmarks = None          # loaded from disk when the first window opens
    visited = set()

    def __init__(self, app, url=HOME):
        if Browser.bookmarks is None:
            Browser.bookmarks = load_bookmarks()
        self.app = app
        self.hist, self.hpos = [], -1
        self.page = None
        self.links = []
        self.gen = 0
        self.render_id = 0
        self.img_cache = {}
        self.js = None
        self.js_lines = []
        self.console = None
        self.forms_by_node, self.link_nodes, self.widgets, self.wnodes = {}, [], {}, {}
        self._js_pending = False
        self._colors_made = set()
        self.zoom = 0
        self.source_mode = False
        self.radio_vars = {}
        self.photos = []
        self.q = queue.Queue()
        self.pool = concurrent.futures.ThreadPoolExecutor(4)
        self.images_on = tk.IntVar(value=1)
        self._fonts = {}
        self._indents = set()
        n = len(Browser.windows)
        self.win = win = ru.RWindow(app, "RetroUI Browser", size=(760, 560), menubar=True,
                                    pos=(60 + 28 * n, 50 + 28 * n), on_close=self.close)
        Browser.windows.append(self)
        self.build_menus()

        # tool bar ------------------------------------------------------------
        tb = ru.RFrame(win.body)
        tb.pack(fill="x", padx=6, pady=(6, 4))
        self.back_b = ru.RButton(tb, text="◀ Back", command=lambda: self.go(-1))
        self.fwd_b = ru.RButton(tb, text="Forward ▶", command=lambda: self.go(1))
        self.reload_b = ru.RButton(tb, text="Reload", command=self.reload)
        for b in (self.back_b, self.fwd_b, self.reload_b):
            b.pack(side="left", padx=(0, 4))
        ru.RButton(tb, text="Home", command=lambda: self.navigate(HOME)).pack(
            side="left", padx=(0, 8))
        ru.RButton(tb, text="Go", default=True, command=self.go_entry).pack(side="right")
        self.url = ru.REntry(tb)
        self.url.pack(side="left", fill="x", expand=True, padx=(0, 6), ipady=2)
        self.url.bind("<Return>", lambda e: self.go_entry())
        ru.RSeparator(win.body).pack(fill="x")

        # page ------------------------------------------------------------------
        st = ru.ScrolledText(win.body, wrap="word", cursor="arrow", padx=16, pady=10,
                             spacing1=1, spacing3=1, width=80, height=30)
        st.pack(fill="both", expand=True)
        self.page_area = st
        self.text = t = st.text
        self.pdfview = None
        self.build_pdf_bar()
        st.vbar.configure(command=self.yview_cmd)
        t.configure(yscrollcommand=self.yscroll)
        t.bind("<Configure>", lambda e: self.pdfview and self.pdfview.resized(), add="+")
        t.configure(state="disabled")
        self.colors = {}
        ru.attach(self)
        self.apply_theme(ru.get_theme())
        t.tag_configure("u", underline=True)
        t.tag_configure("s", overstrike=True)
        t.tag_configure("center", justify="center")
        t.tag_configure("sup", offset=5)
        t.tag_configure("sub", offset=-3)
        t.tag_configure("mark", background="#ffff66")
        t.tag_configure("found", background="#ffcc33")
        t.tag_configure("pdfpage", justify="center", spacing1=6, spacing3=6)
        t.tag_bind("a", "<Enter>", lambda e: t.configure(cursor=_hand()))
        t.tag_bind("a", "<Leave>", lambda e: (t.configure(cursor="arrow"), self.status_msg("")))
        t.tag_bind("a", "<ButtonRelease-1>", self.click_link)
        t.tag_bind("jsclick", "<ButtonRelease-1>", self.click_js)
        t.bind("<Motion>", self.hover)
        for seq, amount in (("<space>", (1, "pages")), ("<Next>", (1, "pages")),
                            ("<Prior>", (-1, "pages")), ("<Down>", (3, "units")),
                            ("<Up>", (-3, "units"))):
            t.bind(seq, lambda e, a=amount: (self.scroll(*a), "break")[1])
        t.bind("<Left>", lambda e: (t.xview_scroll(-40, "pixels"), "break")[1])
        t.bind("<Right>", lambda e: (t.xview_scroll(40, "pixels"), "break")[1])
        t.bind("<Home>", lambda e: (t.yview_moveto(0), "break")[1])
        t.bind("<End>", lambda e: (t.yview_moveto(1), "break")[1])
        t.bind("<ButtonPress-1>", lambda e: t.focus_set(), add="+")

        # status line ------------------------------------------------------------
        sb = ru.RFrame(win.body)
        sb.pack(fill="x", padx=6, pady=(3, 3))
        self.progress = ru.RProgressbar(sb, length=90, indeterminate=True)
        self.status = tk.StringVar(value="")
        self.status_label = ru.RLabel(sb, textvariable=self.status, font_key="small",
                                      anchor="w", width=1)
        self.status_label.pack(side="left", fill="x", expand=True)

        self.menubar.bind_accelerators(win)
        win.bind(ru.accel_sequence("Cmd+minus"), lambda e: self.set_zoom(-1))
        self.update_buttons()
        self.win.after(50, self.poll)
        self.navigate(url)

    # ---- PDF support ------------------------------------------------------
    def build_pdf_bar(self):
        bar = self.pdf_bar = ru.RFrame(self.win.body)
        ru.RButton(bar, text="◀ Previous", command=lambda: self.pdfview and self.pdfview.step(-1)
                   ).pack(side="left", padx=(0, 4))
        ru.RButton(bar, text="Next ▶", command=lambda: self.pdfview and self.pdfview.step(1)
                   ).pack(side="left", padx=(0, 8))
        ru.RLabel(bar, text="Page").pack(side="left")
        self.page_entry = ru.REntry(bar, width=4, justify="right")
        self.page_entry.pack(side="left", padx=4, ipady=1)
        self.page_entry.bind("<Return>", self.page_typed)
        self.page_count = tk.StringVar()
        ru.RLabel(bar, textvariable=self.page_count).pack(side="left")
        ru.RButton(bar, text="Present", command=self.present).pack(side="right")
        ru.RButton(bar, text="Fit Width", command=lambda: self.set_zoom(None)).pack(
            side="right", padx=(0, 8))
        ru.RButton(bar, text="+", min_width=28, command=lambda: self.set_zoom(1)).pack(
            side="right", padx=(0, 8))
        self.zoom_label = tk.StringVar()
        ru.RLabel(bar, textvariable=self.zoom_label, width=5).pack(side="right")
        ru.RButton(bar, text="−", min_width=28, command=lambda: self.set_zoom(-1)).pack(
            side="right")

    def present(self):
        if self.pdfview:
            self.pdfview.present()
        else:
            self.status_msg("Presentation mode is for PDF documents.")

    def page_typed(self, e=None):
        try:
            n = int(self.page_entry.get())
        except ValueError:
            return
        if self.pdfview:
            self.pdfview.goto(n)
            self.text.focus_set()

    def pdf_status(self, page, count, scale):
        if self.win.focus_get() is not self.page_entry:
            self.page_entry.delete(0, "end")
            self.page_entry.insert(0, str(page))
        self.page_count.set("of %d" % count)
        self.zoom_label.set("%d%%" % round(scale * 100))

    def yscroll(self, first, last):
        self.page_area.vbar.set(first, last)
        if self.pdfview:
            self.pdfview.update_soon()

    def yview_cmd(self, *args):
        if self.pdfview and args and args[0] == "scroll" and args[2].startswith("unit"):
            self.text.yview_scroll(int(args[1]) * 40, "pixels")   # pages are tall lines
        else:
            self.text.yview(*args)

    def scroll(self, n, what):
        if self.pdfview and what == "units":
            self.text.yview_scroll(n * 20, "pixels")
        else:
            self.text.yview_scroll(n, what)

    def show_pdf(self, page):
        """Lay out a PDF page; returns False (and explains) if it can't be shown."""
        t = self.text
        font = (self.font_tag(self.base_size(), False, False, False),)
        if fitz is None:
            t.insert("1.0", "This is a PDF document (%d KB).\n\nTo read PDFs here, run the "
                            "browser with uv:\n\n    uv run demo_browser.py\n\nwhich "
                            "installs PyMuPDF for it (or pip install pymupdf).  You can also "
                            "save it with File ▸ Save Page As…" % (len(page.pdf) // 1024), font)
            return False
        try:
            self.pdfview = PdfView(self, page.pdf)
        except Exception as e:           # noqa: BLE001
            self.pdfview = None
            t.insert("1.0", "This PDF can't be shown: %s" % e, font)
            return False
        self.pdf_bar.pack(fill="x", padx=6, pady=(4, 4), before=self.page_area)
        t.configure(state="disabled")
        t.update_idletasks()
        self.pdfview.layout()
        return True

    def end_pdf(self):
        if self.pdfview:
            self.pdfview.close()
            self.pdfview = None
        self.pdf_bar.pack_forget()

    # ---- theme ------------------------------------------------------------
    def apply_theme(self, theme):
        c = theme.colors
        mono = is_mono(theme)
        self.colors = dict(field=c["field"], fg=c["field_fg"], shade=c["shade"],
                           link=c["field_fg"] if mono else "#0000ee",
                           visited=c["field_fg"] if mono else "#551a8b")
        t = self.text
        t.tag_configure("a", foreground=self.colors["link"], underline=True)
        t.tag_configure("visited", foreground=self.colors["visited"])
        t.tag_configure("imgph", foreground=self.colors["shade"])
        t.tag_configure("quote", foreground=c["field_fg"] if mono else "#333355")
        t.tag_configure("hr", background=c["shade"], font=("Helvetica", -2))
        t.tag_configure("mark", background=c["select"] if mono else "#ffff66",
                        foreground=c["select_fg"] if mono else c["field_fg"])
        t.tag_raise("visited")
        for child in t.winfo_children():          # check boxes sit on the page colour
            if isinstance(child, (ru.RCheckbutton, ru.RRadiobutton)):
                child.configure(bg=c["field"])

    # ---- fonts / tags -----------------------------------------------------
    def base_size(self):
        return 15 * (1.12 ** self.zoom)

    def base_style(self):
        return dict(size=self.base_size(), b=False, i=False, mono=False)

    def font_tag(self, size, b, i, mono):
        px = max(7, int(round(size * (0.88 if mono else 1.0))))
        key = "f:%d:%d:%d:%d" % (px, b, i, mono)
        if key not in self._fonts:
            fams = MONO if mono else SERIF
            have = _families()
            fam = next((f for f in fams if f.lower() in have), "Times")
            self._fonts[key] = tkfont.Font(family=fam, size=-px,
                                           weight="bold" if b else "normal",
                                           slant="italic" if i else "roman")
            self.text.tag_configure(key, font=self._fonts[key])
            self.text.tag_lower(key)
        return key

    def indent_tag(self, n):
        key = "ind:%d" % n
        if key not in self._indents:
            self._indents.add(key)
            self.text.tag_configure(key, lmargin1=28 * n, lmargin2=28 * n + 14)
        return key

    # ---- menus ------------------------------------------------------------------
    def build_menus(self):
        bar = self.menubar = self.win.menubar
        apple = bar.add_menu(ru.APPLE)
        apple.add_command("About RetroUI Browser…", command=lambda: ru.about(
            "RetroUI Browser", version=ru.__version__,
            text="A simple web browser built with RetroUI and the standard library, "
                 "on the networking and HTML parsing of webby.", parent=self.win))
        f = bar.add_menu("File")
        f.add_command("New Window", accelerator="Cmd+N", command=lambda: Browser(self.app))
        f.add_command("Open Location…", accelerator="Cmd+L", command=self.focus_url)
        f.add_command("Open File…", accelerator="Cmd+O", command=self.open_file)
        f.add_separator()
        f.add_command("Save Page As…", accelerator="Cmd+S", command=self.save_page)
        f.add_command("Close Window", accelerator="Cmd+W", command=self.close)
        f.add_separator()
        f.add_command("Quit", accelerator="Cmd+Q", command=self.app.quit)

        e = bar.add_menu("Edit")
        e.add_command("Copy", accelerator="Cmd+C", command=self.copy)
        e.add_command("Select All", accelerator="Cmd+A",
                      command=lambda: self.text.tag_add("sel", "1.0", "end-1c"))
        e.add_separator()
        e.add_command("Find…", accelerator="Cmd+F", command=self.find)
        e.add_command("Find Again", accelerator="Cmd+G", command=lambda: self.find(again=True))

        v = bar.add_menu("View")
        v.add_command("Reload", accelerator="Cmd+R", command=self.reload)
        v.add_command("Stop", accelerator="Cmd+.", command=self.stop)
        v.add_separator()
        v.add_checkbutton("Show Images", variable=self.images_on, command=self.rerender)
        self.js_on = tk.IntVar(value=1 if demo_js.AVAILABLE else 0)
        v.add_checkbutton("Enable JavaScript", variable=self.js_on, command=self.toggle_js,
                          state="normal" if demo_js.AVAILABLE else "disabled")
        v.add_command("JavaScript Console…", accelerator="Cmd+Shift+J",
                      command=self.show_console)
        self.src_var = tk.IntVar()
        v.add_checkbutton("View Source", variable=self.src_var, accelerator="Cmd+U",
                          command=self.toggle_source)
        v.add_separator()
        v.add_command("Larger Text", accelerator="Cmd+=", command=lambda: self.set_zoom(1))
        v.add_command("Smaller Text", accelerator="Cmd+-", command=lambda: self.set_zoom(-1))
        v.add_command("Actual Size", accelerator="Cmd+0", command=lambda: self.set_zoom(None))
        v.add_separator()
        v.add_command("Present PDF", accelerator="Cmd+Shift+P", command=self.present)

        self.go_menu = bar.add_menu("Go")
        self.bm_menu = bar.add_menu("Bookmarks")
        self.rebuild_go()
        self.rebuild_bookmarks()

        theme_var = tk.StringVar(value=ru.get_theme().name)
        ru.on_theme_change(lambda th: theme_var.set(th.name))
        th = bar.add_menu("Theme")
        for name, title in ru.available_themes():
            th.add_radiobutton(title, theme_var, name, command=lambda n=name: ru.set_theme(n, save=True))

    def rebuild_go(self):
        m = self.go_menu
        m.clear()
        m.add_command("Back", accelerator="Cmd+[", command=lambda: self.go(-1),
                      state="normal" if self.hpos > 0 else "disabled")
        m.add_command("Forward", accelerator="Cmd+]", command=lambda: self.go(1),
                      state="normal" if self.hpos < len(self.hist) - 1 else "disabled")
        m.add_command("Home", accelerator="Cmd+Shift+H", command=lambda: self.navigate(HOME))
        if self.hist:
            m.add_separator()
            for i in range(len(self.hist) - 1, max(-1, len(self.hist) - 16), -1):
                h = self.hist[i]
                label = (h["title"] or h["url"])[:50]
                m.add_radiobutton(label, self._hpos_var(), i,
                                  command=lambda i=i: self.go(i - self.hpos))

    def _hpos_var(self):
        if not hasattr(self, "_hvar"):
            self._hvar = tk.IntVar()
        self._hvar.set(self.hpos)
        return self._hvar

    def rebuild_bookmarks(self):
        for b in Browser.windows:
            m = b.bm_menu
            m.clear()
            m.add_command("Add Bookmark", accelerator="Cmd+D", command=b.add_bookmark)
            rm = ru.RMenu("Remove Bookmark")
            for i, (title, url) in enumerate(Browser.bookmarks):
                rm.add_command(title[:50], command=lambda i=i, b=b: b.remove_bookmark(i))
            m.add_cascade("Remove Bookmark", rm,
                          state="normal" if Browser.bookmarks else "disabled")
            m.add_separator()
            for title, url in Browser.bookmarks:
                m.add_command(title[:50], command=lambda u=url, b=b: b.navigate(u))

    # ---- navigation ---------------------------------------------------------
    def status_msg(self, s):
        self.status.set(s)

    def go_entry(self):
        url = normalize_url(self.url.get())
        if url:
            self.navigate(url)
            self.text.focus_set()

    def focus_url(self):
        self.url.focus_set()
        self.url.select_range(0, "end")

    def navigate(self, url, post=None, referer=None, mode="push"):
        if url.startswith("#") and self.page:
            url = urllib.parse.urljoin(self.page.url, url)
        if self.page and mode == "push" and post is None:
            a, b = urllib.parse.urldefrag(url), urllib.parse.urldefrag(self.page.url)
            if a[0] == b[0] and a[1]:
                self.save_scroll()
                self.push(self.page, url)
                self.jump(a[1])
                return
        self.gen += 1
        gen = self.gen
        self.save_scroll()
        self.url.delete(0, "end")
        self.url.insert(0, url)
        self.status_msg("Loading %s…" % url)
        self.progress.pack(side="right", padx=(6, 0), before=self.status_label)
        self.progress.start()

        def work():
            try:
                page = load_page(url, post, referer)
            except Exception as e:           # noqa: BLE001
                page = error_page(url, e)
            self.q.put(("page", gen, page, url, mode))
        threading.Thread(target=work, daemon=True).start()

    def stop(self):
        self.gen += 1
        self.loading_done()
        self.status_msg("Stopped.")

    def loading_done(self):
        self.progress.stop()
        self.progress.pack_forget()

    def poll(self):
        try:
            while True:
                msg = self.q.get_nowait()
                if msg[0] == "page" and msg[1] == self.gen:
                    self.show(msg[2], msg[3], msg[4])
                elif msg[0] == "img" and msg[1] == self.render_id:
                    self.place_image(msg[2], msg[3])
        except queue.Empty:
            pass
        except tk.TclError:
            return
        try:
            self.win.after(40, self.poll)
        except tk.TclError:
            pass

    def save_scroll(self):
        if 0 <= self.hpos < len(self.hist):
            self.hist[self.hpos]["top"] = self.text.yview()[0]

    def push(self, page, url):
        del self.hist[self.hpos + 1:]
        self.hist.append(dict(url=url, title=page.title, page=page, top=0.0))
        self.hpos = len(self.hist) - 1

    def show(self, page, requested, mode):
        self.loading_done()
        if mode == "push":
            self.push(page, page.url)
        elif mode == "replace" and self.hist:
            self.hist[self.hpos].update(url=page.url, title=page.title, page=page)
        Browser.visited.add(page.url)
        self.page = page
        self.source_mode = False
        self.src_var.set(0)
        self.start_js(page)
        self.render()
        frag = urllib.parse.urldefrag(requested)[1]
        top = self.hist[self.hpos].get("top", 0.0) if mode == "history" else 0.0
        if frag:
            self.jump(frag)
        else:
            self.text.yview_moveto(top)
        if page.refresh and page.refresh[0] <= 5 and not page.error:
            target = urllib.parse.urljoin(page.base, page.refresh[1])
            gen = self.gen
            self.win.after(int(page.refresh[0] * 1000) + 10,
                           lambda: gen == self.gen and self.navigate(target, mode="replace"))

    def render(self):
        page, t = self.page, self.text
        self.render_id += 1                   # drop images still loading for the old view
        t.configure(state="normal")
        for child in t.winfo_children():
            child.destroy()
        t.delete("1.0", "end")
        for m in t.mark_names():
            if m.startswith("anchor:"):
                t.mark_unset(m)
        self.radio_vars = {}
        self.photos = []
        self.links = []
        self.end_pdf()
        if self.source_mode and page.pdf is not None:
            t.insert("1.0", "(A PDF document has no HTML source.)",
                     (self.font_tag(self.base_size(), 0, 1, 0),))
        elif page.pdf is not None:
            self.show_pdf(page)
        elif self.source_mode:
            src = page.source or decode_body(page.raw or b"", "")
            t.insert("1.0", src, (self.font_tag(self.base_size(), False, False, True),))
        elif page.image is not None:
            photo = make_photo(page.image, max(200, t.winfo_width() - 40))
            if photo:
                self.photos.append(photo)
                t.image_create("1.0", image=photo)
            else:
                t.insert("1.0", "This image format can't be shown (install Pillow for "
                                "JPEG and WebP).", (self.font_tag(self.base_size(), 0, 1, 0),))
        else:
            r = Renderer(self, page)
            try:
                r.render()
            except Exception as e:           # noqa: BLE001
                r.flush()
                t.insert("end", "\n\n[rendering stopped: %s]" % e)
            self.links = r.links
            self.link_nodes, self.forms_by_node, self.widgets, self.wnodes = (
                r.link_nodes, r.form_by_node, r.widgets, r.wnodes)
            for i, url in enumerate(self.links):
                if url in Browser.visited:
                    t.tag_add("visited", *t.tag_ranges("link:%d" % i))
            self.load_images(r.images)
        t.configure(state="disabled")
        title = page.title or urllib.parse.urlsplit(page.url).netloc or page.url
        self.win.title(title[:80])
        self.url.delete(0, "end")
        self.url.insert(0, page.url)
        self.status_msg("" if not page.error else "Couldn't load the page.")
        self.update_buttons()
        self.rebuild_go()

    def rerender(self):
        if self.page:
            top = self.text.yview()[0]
            self.render()
            self.text.yview_moveto(top)

    def load_images(self, images):
        gen, ref = self.render_id, self.page.url
        for url, tag in images:
            if url in self.img_cache:
                self.q.put(("img", gen, tag, self.img_cache[url]))
                continue

            def job(url=url, tag=tag):
                try:
                    data = fetch_image(url, ref)
                except Exception:            # noqa: BLE001
                    return
                if len(self.img_cache) > MAX_IMAGES + 40:
                    self.img_cache.clear()
                self.img_cache[url] = data
                self.q.put(("img", gen, tag, data))
            self.pool.submit(job)

    def place_image(self, tag, data):
        t = self.text
        rng = t.tag_ranges(tag)
        if not rng:
            return
        photo = make_photo(data, max(100, t.winfo_width() - 60))
        if photo is None or photo.width() <= 2:
            return
        self.photos.append(photo)
        start = str(rng[0])
        tags = [x for x in t.tag_names(start) if x not in ("imgph", tag)]
        t.configure(state="normal")
        t.delete(*rng)
        t.image_create(start, image=photo, padx=2)
        for x in tags:
            t.tag_add(x, start)
        t.configure(state="disabled")

    def jump(self, frag):
        mark = "anchor:" + urllib.parse.unquote(frag)
        if mark in self.text.mark_names():
            self.text.yview(mark)
        self.url.delete(0, "end")
        self.url.insert(0, self.hist[self.hpos]["url"] if self.hist else "")
        self.update_buttons()

    def go(self, delta):
        i = self.hpos + delta
        if not (0 <= i < len(self.hist)) or delta == 0:
            return
        self.save_scroll()
        self.hpos = i
        h = self.hist[i]
        page = h["page"]
        self.gen += 1
        self.loading_done()
        self.page = page
        self.source_mode = False
        self.src_var.set(0)
        self.start_js(page)
        self.render()
        frag = urllib.parse.urldefrag(h["url"])[1]
        if frag and urllib.parse.urldefrag(h["url"])[0] == urllib.parse.urldefrag(page.url)[0] \
                and h["url"] != page.url:
            self.jump(frag)
        else:
            self.text.yview_moveto(h.get("top", 0.0))

    def reload(self):
        if self.page:
            self.navigate(self.page.url, mode="replace")

    def update_buttons(self):
        self.back_b.configure(state="normal" if self.hpos > 0 else "disabled")
        self.fwd_b.configure(state="normal" if self.hpos < len(self.hist) - 1 else "disabled")

    def link_index(self, index):
        for tag in self.text.tag_names(index):
            if tag.startswith("link:"):
                return int(tag[5:])
        return None

    def link_at(self, index):
        i = self.link_index(index)
        return None if i is None else self.links[i]

    def hover(self, e):
        idx = "@%d,%d" % (e.x, e.y)
        url = self.link_at(idx)
        if url:
            self.status_msg(url)
        elif "jsclick" in self.text.tag_names(idx):
            self.text.configure(cursor=_hand())
        elif self.text.cget("cursor") != "arrow":
            self.text.configure(cursor="arrow")

    def click_link(self, e):
        if self.text.tag_ranges("sel"):
            return                              # the user was selecting text
        i = self.link_index("@%d,%d" % (e.x, e.y))
        if i is None:
            return
        url = self.links[i]
        if self.js is not None and i < len(self.link_nodes):
            if not self.js.dispatch(self.link_nodes[i], "click"):
                return                          # onclick returned false
        if url.lower().startswith("javascript:"):
            if self.js is not None:
                self.js.run_url(url[11:])
            return
        if e.state & 0x0C:                      # Cmd- or Ctrl-click: new window
            Browser(self.app, url)
        else:
            self.navigate(url, referer=self.page.url if self.page else None)

    def click_js(self, e):
        """A click on text inside an element with an onclick handler."""
        if self.js is None or self.text.tag_ranges("sel"):
            return
        tags = self.text.tag_names("@%d,%d" % (e.x, e.y))
        if "a" in tags:
            return                              # click_link handles links
        nodes = [self.js.node(int(t[7:])) for t in tags if t.startswith("jsnode:")]
        nodes = [n for n in nodes if n is not None]
        if nodes:
            self.js.dispatch(max(nodes, key=_depth), "click")

    # ---- JavaScript ---------------------------------------------------------------
    def start_js(self, page):
        """Run a newly shown HTML page's scripts (a fresh copy of the page each time)."""
        self.end_js()
        if not (demo_js.AVAILABLE and self.js_on.get() and page.pdf is None
                and page.image is None and page.ctype in ("text/html", "application/xhtml+xml")
                and page.source):
            return
        if page.js_used:
            page.dom = parse_html(page.source).root
            page.title = parse_html(page.source).title.strip() or page.title
        page.js_used = True
        try:
            self.js = demo_js.JSRuntime(self, page, lambda s: parse_html(s).root, Node)
            self.js.load(page.scripts)
        except Exception as e:           # noqa: BLE001
            self.js_log("error", "JavaScript failed to start: %s" % e)
            self.js = None

    def end_js(self):
        if self.js is not None:
            self.js.dispose()
            self.js = None

    def toggle_js(self):
        JS_ENABLED[0] = bool(self.js_on.get())
        page = self.page
        if page is None:
            return
        if self.js_on.get():
            self.start_js(page)
        else:
            self.end_js()
            if page.js_used:
                page.dom = parse_html(page.source).root
                page.js_used = False
        self.rerender()

    def js_changed(self):
        """Scripts changed the page: lay it out again (once, when idle)."""
        if not self._js_pending:
            self._js_pending = True
            self.win.after_idle(self._js_rerender)

    def _js_rerender(self):
        self._js_pending = False
        if self.page is None or self.pdfview:
            return
        focus = self.win.focus_get()
        node_key = next((k for k, w in self.widgets.items() if w is focus), None)
        cursor = None
        if isinstance(focus, tk.Entry):
            cursor = focus.index("insert")
        top = self.text.yview()[0]
        self.render()
        self.text.yview_moveto(top)
        w = self.widgets.get(node_key) if node_key is not None else None
        if w is not None:
            w.focus_set()
            if cursor is not None and isinstance(w, tk.Entry):
                w.icursor(cursor)

    def js_alert(self, msg):
        ru.alert(msg, title="JavaScript", icon="note", parent=self.win)

    def js_confirm(self, msg):
        return ru.confirm(msg, title="JavaScript", icon="caution", parent=self.win)

    def js_prompt(self, msg, default):
        return ru.ask_string(msg, "JavaScript", default, parent=self.win)

    def js_log(self, level, text):
        line = "%s  %s" % (level.upper().ljust(5), text)
        self.js_lines.append(line)
        del self.js_lines[:-500]
        if level == "error":
            self.status_msg("JavaScript error: %s" % text[:120])
        if self.console is not None:
            try:
                self.console_add(line)
            except tk.TclError:
                self.console = None

    def sync_fields(self):
        """Copy what's typed in the page's text fields back into the page tree."""
        for k, node in self.wnodes.items():
            v = self.live_value(node)
            if v is None:
                continue
            if node.tag == "textarea":
                node.children = []
                node.add(Node(None, text=v))
            else:
                node.attrs["value"] = v

    def live_value(self, node):
        """What the user has typed into the field for ``node`` (None if no widget)."""
        w = self.widgets.get(id(node))
        try:
            if isinstance(w, tk.Entry):
                return w.get()
            if isinstance(w, tk.Text):
                return w.get("1.0", "end-1c")
        except tk.TclError:
            pass
        return None

    def js_navigate(self, url):
        self.navigate(url, referer=self.page.url if self.page else None)

    def js_submit(self, form_node):
        form = self.forms_by_node.get(id(form_node))
        if form is not None and self.page is not None:
            self.submit(self.page, form)

    def js_title(self, title):
        self.win.title(title[:80])

    def open_window(self, url):
        Browser(self.app, url)

    def form_submit(self, page, form, button=None):
        """Submit a form, unless its onsubmit handler says no."""
        node = getattr(form, "node", None)
        if self.js is not None and node is not None and not self.js.dispatch(node, "submit"):
            return
        self.submit(page, form, button)

    def color_tag(self, kind, color):
        key = "%s:%s" % (kind, color)
        if key not in self._colors_made:
            self._colors_made.add(key)
            try:
                self.text.winfo_rgb(color)
                self.text.tag_configure(key, **{"foreground" if kind == "fg" else
                                                "background": color})
            except tk.TclError:
                pass                            # a colour Tk doesn't know
        return key

    def show_console(self):
        if self.console is not None:
            try:
                self.console.activate()
                return
            except tk.TclError:
                self.console = None
        win = ru.RWindow(self.app, "JavaScript Console", size=(560, 260),
                         on_close=lambda: (setattr(self, "console", None), win.destroy()))
        st = ru.ScrolledText(win.body, wrap="word", height=12, width=70)
        st.pack(fill="both", expand=True)
        row = ru.RFrame(win.body)
        row.pack(fill="x", padx=6, pady=4)
        ru.RButton(row, text="Clear", command=lambda: (self.js_lines.clear(),
                                                       self._console_text.configure(state="normal"),
                                                       self._console_text.delete("1.0", "end"),
                                                       self._console_text.configure(state="disabled"))
                   ).pack(side="right")
        ru.RLabel(row, text="" if demo_js.AVAILABLE else
                  "JavaScript needs QuickJS: run the browser with uv run.",
                  font_key="small").pack(side="left")
        self._console_text = st.text
        st.text.insert("1.0", "\n".join(self.js_lines) + ("\n" if self.js_lines else ""))
        st.text.configure(state="disabled")
        st.text.see("end")
        self.console = win

    def console_add(self, line):
        t = self._console_text
        t.configure(state="normal")
        t.insert("end", line + "\n")
        t.configure(state="disabled")
        t.see("end")

    def submit(self, page, form, button=None):
        pairs = []
        for name, kind, get in form.fields:
            if not name:
                continue
            v = get()
            if kind in ("check", "radio") and not v:
                continue
            pairs.append((name, v))
        if button and button[0]:
            pairs.append(button)
        action = urllib.parse.urljoin(page.base, form.action) if form.action else page.url
        action = urllib.parse.urldefrag(action)[0]
        data = urllib.parse.urlencode(pairs)
        if form.method == "post":
            self.navigate(action, post=data.encode(), referer=page.url)
        else:
            self.navigate(action.split("?")[0] + "?" + data, referer=page.url)

    # ---- commands -------------------------------------------------------------
    def toggle_source(self):
        if not self.page:
            return
        self.source_mode = bool(self.src_var.get())
        self.rerender()

    def set_zoom(self, d):
        if self.pdfview:
            self.pdfview.set_zoom(d)
            return
        self.zoom = 0 if d is None else max(-4, min(6, self.zoom + d))
        self.rerender()

    def copy(self):
        w = self.win.focus_get()
        if isinstance(w, (tk.Entry, tk.Text)):
            w.event_generate("<<Copy>>")

    def find(self, again=False):
        t = self.text
        if self.pdfview:
            if not again or not getattr(self, "_find", ""):
                s = ru.ask_string("Find text in this PDF:", "Find",
                                  getattr(self, "_find", ""), parent=self.win)
                if not s:
                    return
                self._find = s
                start = self.pdfview.current()
            else:
                start = self.pdfview.current() % self.pdfview.count + 1
            n = self.pdfview.find(self._find, start)
            if n is None:
                self.status_msg("“%s” not found." % self._find)
            else:
                self.pdfview.goto(n)
                self.status_msg("“%s” is on page %d." % (self._find, n))
            return
        if not again or not getattr(self, "_find", ""):
            s = ru.ask_string("Find text on this page:", "Find",
                              getattr(self, "_find", ""), parent=self.win)
            if not s:
                return
            self._find = s
            start = "1.0"
        else:
            r = t.tag_ranges("found")
            start = str(r[1]) if r else "1.0"
        pos = t.search(self._find, start, "end", nocase=True)
        if not pos and start != "1.0":
            pos = t.search(self._find, "1.0", "end", nocase=True)
        t.tag_remove("found", "1.0", "end")
        if not pos:
            self.status_msg("“%s” not found." % self._find)
            return
        end = "%s + %d c" % (pos, len(self._find))
        t.tag_add("found", pos, end)
        t.see(pos)
        self.status_msg("")

    def add_bookmark(self):
        if not self.page:
            return
        title = ru.ask_string("Name for this bookmark:", "Add Bookmark",
                              self.page.title or self.page.url, parent=self.win)
        if title:
            Browser.bookmarks.append((title, self.page.url))
            save_bookmarks(Browser.bookmarks)
            self.rebuild_bookmarks()

    def remove_bookmark(self, i):
        if 0 <= i < len(Browser.bookmarks):
            title, _ = Browser.bookmarks[i]
            if ru.confirm('Remove the bookmark "%s"?' % title[:60],
                          "Remove Bookmark", parent=self.win, yes="Remove"):
                del Browser.bookmarks[i]
                save_bookmarks(Browser.bookmarks)
                self.rebuild_bookmarks()

    def open_file(self):
        path = ru.ask_open_filename(self.win, "Open File", filetypes=[
            ("Web pages", ".html .htm"), ("Text files", ".txt"), ("PDF documents", ".pdf"),
            ("Pictures", ".png .gif .jpg .jpeg .webp"), ("All files", "*")])
        if path:
            self.navigate(pathlib.Path(path).as_uri())

    def save_page(self):
        if not self.page or not self.page.raw:
            return
        p = urllib.parse.urlsplit(self.page.url).path
        name = os.path.basename(urllib.parse.unquote(p)) or "page.html"
        if "." not in name:
            name += ".html"
        path = ru.ask_save_filename(self.win, "Save Page As",
                                    initial=os.path.join(os.path.expanduser("~/Downloads"), name))
        if not path:
            return
        try:
            with open(path, "wb") as f:
                f.write(self.page.raw)
            self.status_msg("Saved %s" % path)
        except OSError as e:
            ru.alert("Couldn't save the page.\n\n%s" % (e.strerror or e), title="Save",
                     icon="stop", parent=self.win)

    def close(self):
        self.end_pdf()
        self.end_js()
        self.gen += 1
        if self in Browser.windows:
            Browser.windows.remove(self)
        self.pool.shutdown(wait=False, cancel_futures=True)
        self.win.destroy()


_FAMS = None


def _families():
    global _FAMS
    if _FAMS is None:
        _FAMS = {f.lower() for f in tkfont.families()}
    return _FAMS


def _depth(n):
    d = 0
    while n is not None:
        d += 1
        n = n.parent
    return d


def _hand():
    return "pointinghand" if sys.platform == "darwin" else "hand2"


def main(theme=None, start=HOME):
    app = ru.RetroApp(theme=theme or ru.saved_theme("win95"), icon=ICON)
    browser = Browser(app, normalize_url(start) or HOME)
    app.on_open_files(lambda paths: browser.navigate(normalize_url(paths[0])))
    app.mainloop()


if __name__ == "__main__":
    args = sys.argv[1:]
    if ru.handle_app_args(args, __file__, **APP_OPTIONS):
        sys.exit()
    themes = {n for n, _ in ru.available_themes()}
    th = args.pop(0) if args and args[0] in themes else None
    main(th, " ".join(args) if args else HOME)
