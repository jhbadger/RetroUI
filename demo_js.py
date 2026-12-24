"""Basic JavaScript for the RetroUI browser demo, run by QuickJS.

This is a deliberately small, 1990s-sized DOM: enough for pages that use
``document.write``, ``document.getElementById``, ``innerHTML`` /
``textContent`` / ``style``, form field values, ``onclick`` / ``onload`` /
``onchange`` / ``onsubmit`` handlers, ``alert`` / ``confirm`` / ``prompt``,
timers, ``console.log`` and ``location``.  Modern script-heavy sites are out
of scope: their scripts run, fail quietly and are logged to the console.

The DOM lives in Python (the browser's own parsed tree, so the renderer sees
every change); JavaScript element objects are thin wrappers that call back
into Python through one function, ``__dom(op, ...)``.
"""

import html
import json
import re
import time
import urllib.parse

try:
    import quickjs
except Exception:                       # noqa: BLE001
    quickjs = None

AVAILABLE = quickjs is not None
JS_TYPES = {"", "text/javascript", "application/javascript", "application/x-javascript",
            "text/ecmascript", "application/ecmascript", "text/jscript", "javascript"}
VOID = frozenset("area base br col embed hr img input link meta param source track wbr".split())
FIELDS = ("input", "select", "textarea", "button")
LOAD_BUDGET = 6.0                       # seconds of script time while a page loads
# Cloudflare's Rocket Loader rewrites type="text/javascript" to
# type="<hex id>-text/javascript" and runs the scripts itself from
# rocket-loader.min.js, which needs a full modern DOM.  We undo the rename
# and skip Cloudflare's own scripts (the browser decodes its hidden e-mail
# addresses itself).
_ROCKET = re.compile(r"^[0-9a-f]{8,}-")


def script_type(script):
    """The script's type, normalised; None for a script we don't run."""
    src = script.attrs.get("src", "")
    if "/cdn-cgi/scripts/" in src or "nomodule" in script.attrs:
        return None                     # (nomodule: legacy fallback a modern browser skips)
    return _ROCKET.sub("", script.attrs.get("type", "").lower().split(";")[0].strip())

SHIM = r"""
(function () {
var G = globalThis;
var cache = {}, handlers = {}, props = {}, winH = {}, docH = {};
function J(s) { return s == null ? [] : JSON.parse(s); }
function wrap(n) {
  if (n == null || n < 0) return null;
  var e = cache[n];
  if (e) return e;
  var tag = __dom('tag', n);
  e = tag == '#text' ? new Text(n) : new Element(n);
  if (tag == 'form') e = named(e, function (t, k) { return wrap(__dom('field', t.__n, k)); });
  cache[n] = e;
  return e;
}
function list(s) { return J(s).map(wrap); }
function named(obj, look) {
  return new Proxy(obj, {
    get: function (t, k) {
      if (typeof k === 'string' && !(k in t)) { var r = look(t, k); if (r) return r; }
      return Reflect.get(t, k, t);
    },
    set: function (t, k, v) { return Reflect.set(t, k, v, t); }
  });
}
G.__wrap = wrap;

class NodeBase {
  constructor(n) { this.__n = n; }
  get parentNode() { return wrap(__dom('parent', this.__n)); }
  get parentElement() { return this.parentNode; }
  get childNodes() { return list(__dom('childNodes', this.__n)); }
  get firstChild() { return this.childNodes[0] || null; }
  get lastChild() { var c = this.childNodes; return c[c.length - 1] || null; }
  get nextSibling() { return this.__sib(1); }
  get previousSibling() { return this.__sib(-1); }
  __sib(d) {
    var p = this.parentNode; if (!p) return null;
    var c = p.childNodes;
    for (var i = 0; i < c.length; i++) if (c[i] === this) return c[i + d] || null;
    return null;
  }
  get textContent() { return __dom('text', this.__n); }
  set textContent(v) { __dom('settext', this.__n, String(v)); }
  get nodeValue() { return this.textContent; }
  set nodeValue(v) { this.textContent = v; }
  get ownerDocument() { return G.document; }
  appendChild(c) { __dom('append', this.__n, c.__n); return c; }
  removeChild(c) { __dom('remove', this.__n, c.__n); return c; }
  insertBefore(c, ref) { __dom('insert', this.__n, c.__n, ref ? ref.__n : -1); return c; }
  replaceChild(nw, old) { this.insertBefore(nw, old); return this.removeChild(old); }
  remove() { var p = this.parentNode; if (p) p.removeChild(this); }
  cloneNode(deep) { return wrap(__dom('clone', this.__n, !!deep)); }
  contains(o) { for (var x = o; x; x = x.parentNode) if (x === this) return true; return false; }
  hasChildNodes() { return this.childNodes.length > 0; }
}
class Text extends NodeBase {
  get nodeType() { return 3; }
  get nodeName() { return '#text'; }
  get data() { return this.textContent; }
  set data(v) { this.textContent = v; }
}
class Element extends NodeBase {
  get nodeType() { return 1; }
  get tagName() { return __dom('tag', this.__n).toUpperCase(); }
  get nodeName() { return this.tagName; }
  getAttribute(k) { return __dom('attr', this.__n, String(k).toLowerCase()); }
  setAttribute(k, v) { __dom('setattr', this.__n, String(k).toLowerCase(), String(v)); }
  removeAttribute(k) { __dom('rmattr', this.__n, String(k).toLowerCase()); }
  hasAttribute(k) { return this.getAttribute(k) !== null; }
  get id() { return this.getAttribute('id') || ''; }
  set id(v) { this.setAttribute('id', v); }
  get name() { return this.getAttribute('name') || ''; }
  set name(v) { this.setAttribute('name', v); }
  get title() { return this.getAttribute('title') || ''; }
  set title(v) { this.setAttribute('title', v); }
  get type() { return (this.getAttribute('type') || (this.tagName == 'INPUT' ? 'text' : '')).toLowerCase(); }
  get className() { return this.getAttribute('class') || ''; }
  set className(v) { this.setAttribute('class', v); }
  get classList() {
    var el = this;
    var names = function () { return el.className.split(/\s+/).filter(function (x) { return x; }); };
    return {
      contains: function (c) { return names().indexOf(c) >= 0; },
      add: function (c) { var n = names(); if (n.indexOf(c) < 0) { n.push(c); el.className = n.join(' '); } },
      remove: function (c) { el.className = names().filter(function (x) { return x != c; }).join(' '); },
      toggle: function (c) { if (this.contains(c)) { this.remove(c); return false; } this.add(c); return true; }
    };
  }
  get href() { return __dom('absurl', this.getAttribute('href') || ''); }
  set href(v) { this.setAttribute('href', v); }
  get src() { return __dom('absurl', this.getAttribute('src') || ''); }
  set src(v) { this.setAttribute('src', v); }
  get innerHTML() { return __dom('html', this.__n); }
  set innerHTML(v) { __dom('sethtml', this.__n, String(v)); }
  get outerHTML() { return __dom('outer', this.__n); }
  get innerText() { return this.textContent; }
  set innerText(v) { this.textContent = v; }
  get children() { return list(__dom('children', this.__n)); }
  get firstElementChild() { return this.children[0] || null; }
  get value() { return __dom('getvalue', this.__n); }
  set value(v) { __dom('setvalue', this.__n, String(v)); }
  get checked() { return this.hasAttribute('checked'); }
  set checked(v) { __dom('setchecked', this.__n, !!v); }
  get disabled() { return this.hasAttribute('disabled'); }
  set disabled(v) { if (v) this.setAttribute('disabled', ''); else this.removeAttribute('disabled'); }
  get selectedIndex() { return __dom('selindex', this.__n); }
  set selectedIndex(i) { __dom('setselindex', this.__n, i | 0); }
  get options() { return this.getElementsByTagName('option'); }
  get length() { return this.tagName == 'SELECT' ? this.options.length : this.elements.length; }
  get selected() { return this.hasAttribute('selected'); }
  get text() { return this.textContent; }
  get form() {
    for (var p = this.parentNode; p; p = p.parentNode) if (p.tagName == 'FORM') return p;
    return null;
  }
  get elements() {
    var f = list(__dom('fields', this.__n));
    f.forEach(function (x) { if (x.name && !(x.name in f)) f[x.name] = x; });
    return f;
  }
  get style() {
    var el = this;
    function read() {
      var o = {};
      (el.getAttribute('style') || '').split(';').forEach(function (d) {
        var i = d.indexOf(':');
        if (i > 0) o[d.slice(0, i).trim().toLowerCase()] = d.slice(i + 1).trim();
      });
      return o;
    }
    function kebab(k) { return k.replace(/[A-Z]/g, function (m) { return '-' + m.toLowerCase(); }); }
    return new Proxy({}, {
      get: function (t, k) {
        if (k === 'cssText') return el.getAttribute('style') || '';
        return typeof k === 'string' ? (read()[kebab(k)] || '') : undefined;
      },
      set: function (t, k, v) {
        if (k === 'cssText') { el.setAttribute('style', String(v)); return true; }
        var o = read(), kk = kebab(String(k));
        if (v === '' || v == null) delete o[kk]; else o[kk] = String(v);
        el.setAttribute('style', Object.keys(o).map(function (x) { return x + ': ' + o[x]; }).join('; '));
        return true;
      }
    });
  }
  getElementsByTagName(t) { return list(__dom('bytag', this.__n, String(t).toLowerCase())); }
  getElementsByClassName(c) { return list(__dom('byclass', this.__n, String(c))); }
  querySelector(s) { return list(__dom('query', this.__n, String(s), false))[0] || null; }
  querySelectorAll(s) { return list(__dom('query', this.__n, String(s), true)); }
  addEventListener(t, fn) {
    var h = handlers[this.__n] || (handlers[this.__n] = {});
    (h[t] || (h[t] = [])).push(fn);
    __dom('listen', this.__n, t);
  }
  removeEventListener(t, fn) {
    var h = handlers[this.__n];
    if (h && h[t]) h[t] = h[t].filter(function (f) { return f !== fn; });
  }
  click() { G.__dispatch(this.__n, 'click'); }
  submit() { __dom('submit', this.__n); }
  reset() {}
  focus() {}
  blur() {}
  select() {}
  getBoundingClientRect() { return {left: 0, top: 0, right: 0, bottom: 0, width: 0, height: 0}; }
}
['click', 'dblclick', 'change', 'input', 'submit', 'load', 'mouseover', 'mouseout',
 'keydown', 'keyup', 'keypress', 'focus', 'blur', 'reset', 'select'].forEach(function (t) {
  Object.defineProperty(Element.prototype, 'on' + t, {
    get: function () { var p = props[this.__n]; return (p && p[t]) || null; },
    set: function (fn) { (props[this.__n] || (props[this.__n] = {}))[t] = fn; __dom('listen', this.__n, t); }
  });
});

function runAttr(el, code, ev) { return (new Function('event', code)).call(el, ev); }
function makeEvent(type, target) {
  return {type: type, target: target, srcElement: target, currentTarget: target,
          defaultPrevented: false, returnValue: true, cancelBubble: false, _stop: false,
          preventDefault: function () { this.defaultPrevented = true; this.returnValue = false; },
          stopPropagation: function () { this._stop = true; }};
}
G.Event = function (type, init) { Object.assign(this, makeEvent(type, null), init || {}); };
G.MouseEvent = G.KeyboardEvent = G.UIEvent = G.FocusEvent = G.CustomEvent = G.Event;
G.__dispatch = function (n, type) {
  var ev = makeEvent(type, wrap(n));
  G.event = ev;
  for (var cur = n; cur != null && cur >= 0; cur = __dom('parent', cur)) {
    var el = wrap(cur);
    ev.currentTarget = el;
    var code = __dom('attr', cur, 'on' + type);
    if (code && runAttr(el, code, ev) === false) ev.preventDefault();
    var p = props[cur];
    if (p && typeof p[type] === 'function' && p[type].call(el, ev) === false) ev.preventDefault();
    var h = handlers[cur];
    if (h && h[type]) h[type].slice().forEach(function (f) { f.call(el, ev); });
    if (ev._stop || ev.cancelBubble) break;
  }
  return !ev.defaultPrevented;
};
G.__fireLoad = function () {
  var ev = makeEvent('load', G.document);
  (docH['DOMContentLoaded'] || []).forEach(function (f) { f.call(G.document, ev); });
  var body = __dom('body'), code = __dom('attr', body, 'onload');
  if (code) runAttr(wrap(body), code, ev);
  var p = props[body];
  if (p && typeof p.load === 'function') p.load.call(G, ev);
  if (typeof G.onload === 'function') G.onload(ev);
  (winH['load'] || []).forEach(function (f) { f.call(G, ev); });
};

var cookies = '';
var docTarget = {
  nodeType: 9,
  readyState: 'loading',
  getElementById: function (id) { return wrap(__dom('byid', String(id))); },
  getElementsByTagName: function (t) { return list(__dom('bytag', __dom('root'), String(t).toLowerCase())); },
  getElementsByClassName: function (c) { return list(__dom('byclass', __dom('root'), String(c))); },
  getElementsByName: function (nm) { return list(__dom('byname', String(nm))); },
  querySelector: function (s) { return list(__dom('query', __dom('root'), String(s), false))[0] || null; },
  querySelectorAll: function (s) { return list(__dom('query', __dom('root'), String(s), true)); },
  createElement: function (t) { return wrap(__dom('create', String(t).toLowerCase())); },
  createTextNode: function (s) { return wrap(__dom('createtext', String(s))); },
  createDocumentFragment: function () { return wrap(__dom('create', '#fragment')); },
  write: function () { __dom('write', Array.prototype.join.call(arguments, '')); },
  writeln: function () { __dom('write', Array.prototype.join.call(arguments, '') + '\n'); },
  open: function () {}, close: function () {},
  addEventListener: function (t, fn) { (docH[t] || (docH[t] = [])).push(fn); },
  removeEventListener: function () {},
  get body() { return wrap(__dom('body')); },
  get documentElement() { return wrap(__dom('rootel')); },
  get head() { return wrap(__dom('head')); },
  get title() { return __dom('title'); },
  set title(v) { __dom('settitle', String(v)); },
  get cookie() { return cookies; },
  set cookie(v) {
    var kv = String(v).split(';')[0], k = kv.split('=')[0].trim(), out = [];
    cookies.split('; ').forEach(function (c) { if (c && c.split('=')[0] != k) out.push(c); });
    out.push(kv.trim());
    cookies = out.join('; ');
  },
  get forms() { return this.__named('form'); },
  get images() { return this.__named('img'); },
  get links() { return list(__dom('query', __dom('root'), 'a[href]', true)); },
  __named: function (tag) {
    var f = list(__dom('bytag', __dom('root'), tag));
    f.forEach(function (x) { var nm = x.getAttribute('name') || x.id; if (nm && !(nm in f)) f[nm] = x; });
    return f;
  },
  get location() { return G.location; },
  set location(v) { G.location.href = v; },
  get URL() { return __dom('location'); },
  get referrer() { return ''; },
  get lastModified() { return new Date().toString(); },
  get bgColor() { return G.document.body.getAttribute('bgcolor') || ''; },
  set bgColor(v) { G.document.body.setAttribute('bgcolor', v); },
  get fgColor() { return G.document.body.getAttribute('text') || ''; },
  set fgColor(v) { G.document.body.setAttribute('text', v); }
};
G.document = named(docTarget, function (t, k) { return wrap(__dom('named', k)); });

G.Node = NodeBase; G.Element = G.HTMLElement = Element; G.Text = Text;
G.window = G; G.self = G; G.top = G; G.parent = G;
G.__cfRLUnblockHandlers = true;         // Cloudflare Rocket Loader's guard on inline handlers
G.alert = function (m) { __alert(String(m)); };
G.confirm = function (m) { return __confirm(String(m)); };
G.prompt = function (m, d) { return __prompt(String(m), d == null ? '' : String(d)); };
function fmt(args) {
  return Array.prototype.map.call(args, function (a) {
    if (typeof a === 'object' && a !== null && !(a instanceof NodeBase)) {
      try { return JSON.stringify(a); } catch (e) { return String(a); }
    }
    return String(a);
  }).join(' ');
}
G.console = {
  log: function () { __log('log', fmt(arguments)); },
  info: function () { __log('info', fmt(arguments)); },
  warn: function () { __log('warn', fmt(arguments)); },
  error: function () { __log('error', fmt(arguments)); },
  debug: function () { __log('debug', fmt(arguments)); }
};
function timer(repeat) {
  return function (fn, ms) {
    var args = Array.prototype.slice.call(arguments, 2);
    var f = typeof fn === 'function' ? function () { fn.apply(G, args); } : String(fn);
    return __timer(f, Number(ms) || 0, repeat);
  };
}
G.setTimeout = timer(false);
G.setInterval = timer(true);
G.clearTimeout = G.clearInterval = function (id) { if (id) __cleartimer(id); };
G.requestAnimationFrame = function (fn) { return __timer(function () { fn(Date.now()); }, 16, false); };
G.addEventListener = function (t, fn) { (winH[t] || (winH[t] = [])).push(fn); };
G.removeEventListener = function () {};
G.open = function (url) { __dom('open', String(url || 'about:blank')); return null; };
G.close = function () {};
G.focus = G.blur = function () {};
G.scrollTo = G.scrollBy = function () {};
G.print = function () {};
G.getComputedStyle = function (el) { return el.style; };
Object.defineProperty(G, 'status', {get: function () { return ''; },
  set: function (v) { __dom('status', String(v)); }});
Object.defineProperty(G, 'defaultStatus', {get: function () { return ''; },
  set: function (v) { __dom('status', String(v)); }});
G.location = {
  get href() { return __dom('location'); },
  set href(v) { __dom('navigate', String(v)); },
  get protocol() { return __dom('urlpart', 'scheme') + ':'; },
  get host() { return __dom('urlpart', 'netloc'); },
  get hostname() { return __dom('urlpart', 'hostname'); },
  get pathname() { return __dom('urlpart', 'path'); },
  get search() { var q = __dom('urlpart', 'query'); return q ? '?' + q : ''; },
  set search(v) {
    v = String(v).replace(/^\?/, '');
    this.href = this.href.replace(/[?#].*$/, '') + (v ? '?' + v : '');
  },
  get hash() { var f = __dom('urlpart', 'fragment'); return f ? '#' + f : ''; },
  set hash(v) { this.href = this.href.replace(/#.*$/, '') + '#' + String(v).replace(/^#/, ''); },
  assign: function (v) { this.href = v; },
  replace: function (v) { this.href = v; },
  reload: function () { __dom('reload'); },
  toString: function () { return this.href; }
};
G.history = {back: function () { __dom('back'); }, forward: function () { __dom('forward'); },
             go: function (n) { __dom('go', n | 0); }, length: 1};
G.navigator = {userAgent: 'Mozilla/4.0 (compatible; RetroUI Browser)', appName: 'Netscape',
               appCodeName: 'Mozilla', appVersion: '4.0 (RetroUI)', platform: 'RetroUI',
               language: 'en-US', cookieEnabled: true, onLine: true, javaEnabled: function () { return false; }};
G.screen = {width: __dom('screen', 'w'), height: __dom('screen', 'h'), colorDepth: 24,
            availWidth: __dom('screen', 'w'), availHeight: __dom('screen', 'h')};
G.innerWidth = G.screen.width; G.innerHeight = G.screen.height;
G.Image = function () { return G.document.createElement('img'); };
G.Option = function (text, value) {
  var o = G.document.createElement('option');
  o.textContent = text == null ? '' : text;
  if (value != null) o.setAttribute('value', value);
  return o;
};
G.localStorage = G.sessionStorage = (function () {
  var s = {};
  return {getItem: function (k) { return k in s ? s[k] : null; },
          setItem: function (k, v) { s[k] = String(v); },
          removeItem: function (k) { delete s[k]; }, clear: function () { s = {}; }};
})();
G.__setReady = function () { docTarget.readyState = 'complete'; };
})();
"""


# --------------------------------------------------------------------------
# Small CSS-selector engine for querySelector(All)
# --------------------------------------------------------------------------
_COMPOUND = re.compile(r"([a-zA-Z][\w-]*|\*)?((?:#[\w-]+|\.[\w-]+|\[[^\]]+\])*)$")
_PART = re.compile(r"#([\w-]+)|\.([\w-]+)|\[\s*([\w-]+)\s*(?:([~|^$*]?=)\s*[\"']?([^\"'\]]*)[\"']?)?\s*\]")


def _parse_compound(s):
    m = _COMPOUND.match(s)
    if not m:
        return None
    tag = (m.group(1) or "*").lower()
    conds = []
    for p in _PART.finditer(m.group(2) or ""):
        if p.group(1):
            conds.append(("id", p.group(1)))
        elif p.group(2):
            conds.append(("class", p.group(2)))
        else:
            conds.append(("attr", p.group(3).lower(), p.group(4), p.group(5)))
    return tag, conds


def _matches(node, comp):
    tag, conds = comp
    if node.tag is None or (tag != "*" and node.tag != tag):
        return False
    a = node.attrs
    for c in conds:
        if c[0] == "id" and a.get("id") != c[1]:
            return False
        if c[0] == "class" and c[1] not in a.get("class", "").split():
            return False
        if c[0] == "attr":
            v = a.get(c[1])
            if v is None:
                return False
            op, want = c[2], c[3]
            if op == "=" and v != want or op == "~=" and want not in v.split() \
                    or op == "^=" and not v.startswith(want) or op == "$=" and not v.endswith(want) \
                    or op == "*=" and want not in v:
                return False
    return True


def _select(scope, selector):
    """Nodes under ``scope`` matching a simple selector list (descendant and
    child combinators, tags, #ids, .classes and [attributes])."""
    out, seen = [], set()
    for sel in selector.split(","):
        toks = sel.replace(">", " > ").split()
        chain, rel = [], " "
        for tok in toks:
            if tok == ">":
                rel = ">"
                continue
            comp = _parse_compound(tok)
            if comp is None:
                raise ValueError("unsupported selector: " + sel.strip())
            chain.append((rel, comp))
            rel = " "
        if not chain:
            continue
        for n in _iter_elements(scope):
            if id(n) not in seen and _chain_match(n, chain, len(chain) - 1, scope):
                seen.add(id(n))
                out.append(n)
    if len(selector.split(",")) > 1:                 # keep document order
        order = {id(n): i for i, n in enumerate(_iter_elements(scope))}
        out.sort(key=lambda n: order.get(id(n), 0))
    return out


def _chain_match(node, chain, i, scope):
    rel, comp = chain[i]
    if not _matches(node, comp):
        return False
    if i == 0:
        return True
    p = node.parent
    if rel == ">":
        return p is not None and p is not scope.parent and _chain_match(p, chain, i - 1, scope)
    while p is not None:
        if _chain_match(p, chain, i - 1, scope):
            return True
        p = p.parent
    return False


def _iter_elements(root):
    stack = list(reversed(root.children))
    while stack:
        n = stack.pop()
        if n.tag is not None:
            yield n
            stack.extend(reversed(n.children))


def _text(node):
    if node.tag is None:
        return node.text
    out, stack = [], list(reversed(node.children))
    while stack:
        x = stack.pop()
        if x.tag is None:
            out.append(x.text)
        elif x.tag not in ("script", "style"):
            stack.extend(reversed(x.children))
    return "".join(out)


def serialize(node, outer=True):
    if node.tag is None:
        p = node.parent
        if p is not None and p.tag in ("script", "style"):
            return node.text
        return html.escape(node.text, quote=False)
    inner = "".join(serialize(c) for c in node.children)
    if not outer or node.tag.startswith("#"):
        return inner
    attrs = "".join(' %s="%s"' % (k, html.escape(v, quote=True)) if v != "" else " " + k
                    for k, v in node.attrs.items())
    if node.tag in VOID:
        return "<%s%s>" % (node.tag, attrs)
    return "<%s%s>%s</%s>" % (node.tag, attrs, inner, node.tag)


# --------------------------------------------------------------------------
# Runtime: one per page view
# --------------------------------------------------------------------------
class JSRuntime:
    """Runs a page's scripts and handlers against its parsed tree.

    ``host`` is the browser window; it provides ``js_alert``, ``js_confirm``,
    ``js_prompt``, ``js_log``, ``js_navigate``, ``js_changed`` (re-render),
    ``js_submit``, ``js_title``, ``status_msg``, ``go``, ``reload``, ``open_window``
    and ``win`` (for timers).  ``parse(html) -> root node`` parses fragments.
    """

    def __init__(self, host, page, parse, node_cls):
        self.host = host
        self.page = page
        self.parse = parse
        self.Node = node_cls
        self.nodes, self.ids = [], {}
        self.listened = {}                 # node id -> set of event types
        self.timers = {}
        self.next_timer = 1
        self.dirty = False
        self.alive = True
        self.loading = True
        self.write_at = None               # (parent, index) for document.write while loading
        self.depth = 0
        self.root = page.dom
        self.ctx = quickjs.Context()
        self.ctx.set_memory_limit(128 << 20)
        # (no set_time_limit: the binding refuses to call back into Python under one)
        self.ctx.add_callable("__dom", self.dom)
        self.ctx.add_callable("__alert", lambda m: self.host.js_alert(m))
        self.ctx.add_callable("__confirm", lambda m: bool(self.host.js_confirm(m)))
        self.ctx.add_callable("__prompt", lambda m, d: self.host.js_prompt(m, d))
        self.ctx.add_callable("__log", lambda level, s: self.host.js_log(level, s))
        self.ctx.add_callable("__timer", self.add_timer)
        self.ctx.add_callable("__cleartimer", self.clear_timer)
        self.ctx.eval(SHIM)

    # ---- running code --------------------------------------------------------
    def run(self, fn, where=""):
        """Run ``fn()`` (which calls into JS), logging any script error."""
        if not self.alive:
            return None
        if self.depth == 0 and not self.loading:
            sync = getattr(self.host, "sync_fields", None)
            if sync:
                sync()              # pick up whatever was typed since last time
        self.depth += 1
        try:
            return fn()
        except Exception as e:           # noqa: BLE001  (JSException, limits...)
            msg = str(e).strip().splitlines()[0] if str(e).strip() else e.__class__.__name__
            self.host.js_log("error", "%s%s" % (where + ": " if where else "", msg))
            return None
        finally:
            self.depth -= 1
            if self.depth == 0:
                self.flush()

    def flush(self):
        if self.dirty and self.alive and not self.loading:
            self.dirty = False
            self.host.js_changed()

    def eval(self, code, where=""):
        return self.run(lambda: self.ctx.eval(code), where)

    def load(self, external):
        """Run the page's scripts in document order, then fire onload.

        ``external`` maps absolute script URLs to their source text."""
        done = set()
        start = time.time()
        while self.alive:
            script = next((s for s in _iter_elements(self.root)
                           if s.tag == "script" and id(s) not in done), None)
            if script is None:
                break
            done.add(id(script))
            if script_type(script) not in JS_TYPES:
                continue
            src = script.attrs.get("src")
            if src:
                url = urllib.parse.urljoin(self.page.base, src)
                code = external.get(url)
                where = url.rsplit("/", 1)[-1][:40] or url
                if code is None:
                    self.host.js_log("warn", "script not loaded: %s" % url)
                    continue
            else:
                code = _text(script)
                where = "inline script"
            if time.time() - start > LOAD_BUDGET:
                self.host.js_log("warn", "page scripts took too long; the rest were skipped")
                break
            parent = script.parent
            self.write_at = [parent, parent.children.index(script) + 1] if parent else None
            self.eval(code, where)
        self.write_at = None
        self.run(lambda: self.ctx.eval("__setReady(); __fireLoad()"), "onload")
        self.loading = False
        self.dirty = False

    def dispatch(self, node, type_):
        """Fire ``type_`` at ``node`` (bubbling).  Returns False if a handler
        cancelled the default action."""
        f = self.ctx.get("__dispatch")
        r = self.run(lambda: f(self.nid(node), type_), "on" + type_)
        return r is not False

    def run_url(self, code):
        """A ``javascript:`` link."""
        code = urllib.parse.unquote(code)
        r = self.eval(code, "javascript: link")
        if isinstance(r, str) and not self.dirty:
            self.dom("sethtml", self.nid(self.body()), html.escape(r))
            self.flush()

    def handles(self, node, types=("click", "dblclick")):
        a = node.attrs
        if any(("on" + t) in a for t in types):
            return True
        got = self.listened.get(self.ids.get(id(node)), ())
        return any(t in got for t in types)

    def dispose(self):
        self.alive = False
        for tid in list(self.timers):
            self.clear_timer(tid)

    # ---- timers --------------------------------------------------------------
    def add_timer(self, fn, ms, repeat):
        tid = self.next_timer
        self.next_timer += 1
        ms = max(10 if not repeat else 30, int(ms or 0))

        def fire():
            if not self.alive or tid not in self.timers:
                return
            if repeat:
                self.timers[tid] = self.host.win.after(ms, fire)
            else:
                self.timers.pop(tid, None)
            if isinstance(fn, str):
                self.eval(fn, "timer")
            else:
                self.run(fn, "timer")
        self.timers[tid] = self.host.win.after(ms, fire)
        return tid

    def clear_timer(self, tid):
        h = self.timers.pop(int(tid), None)
        if h is not None:
            try:
                self.host.win.after_cancel(h)
            except Exception:            # noqa: BLE001
                pass

    # ---- node ids ---------------------------------------------------------------
    def nid(self, node):
        if node is None:
            return -1
        k = id(node)
        n = self.ids.get(k)
        if n is None:
            n = self.ids[k] = len(self.nodes)
            self.nodes.append(node)
        return n

    def node(self, n):
        try:
            return self.nodes[int(n)] if n is not None and int(n) >= 0 else None
        except (IndexError, ValueError):
            return None

    def find(self, tag):
        return next((n for n in _iter_elements(self.root) if n.tag == tag), None)

    def body(self):
        return self.find("body") or self.root

    def ids_json(self, nodes):
        return json.dumps([self.nid(n) for n in nodes])

    def changed(self):
        self.dirty = True

    # ---- the DOM bridge -----------------------------------------------------------
    def dom(self, op, a=None, b=None, c=None):
        fn = getattr(self, "op_" + op, None)
        if fn is None:
            raise ValueError("DOM operation not supported: " + op)
        return fn(a, b, c)

    def op_root(self, *_):
        return self.nid(self.root)

    def op_rootel(self, *_):
        return self.nid(self.find("html") or self.root)

    def op_body(self, *_):
        return self.nid(self.body())

    def op_head(self, *_):
        return self.nid(self.find("head"))

    def op_tag(self, n, *_):
        node = self.node(n)
        return "#text" if node is None or node.tag is None else node.tag

    def op_parent(self, n, *_):
        node = self.node(n)
        return self.nid(node.parent) if node is not None and node.parent is not None else -1

    def op_children(self, n, *_):
        node = self.node(n)
        return self.ids_json([c for c in node.children if c.tag is not None]) if node else "[]"

    def op_childNodes(self, n, *_):
        node = self.node(n)
        return self.ids_json(node.children) if node else "[]"

    def op_attr(self, n, name, *_):
        node = self.node(n)
        return None if node is None or node.tag is None else node.attrs.get(name)

    def op_setattr(self, n, name, value):
        node = self.node(n)
        if node is not None and node.tag is not None:
            node.attrs[name] = value
            self.changed()

    def op_rmattr(self, n, name, *_):
        node = self.node(n)
        if node is not None and node.tag is not None and name in node.attrs:
            del node.attrs[name]
            self.changed()

    def op_text(self, n, *_):
        node = self.node(n)
        return "" if node is None else _text(node)

    def op_settext(self, n, s, *_):
        node = self.node(n)
        if node is None:
            return
        if node.tag is None:
            node.text = s
        else:
            for ch in node.children:
                ch.parent = None
            node.children = []
            if s:
                node.add(self.Node(None, text=s))
        self.changed()

    def op_html(self, n, *_):
        node = self.node(n)
        return "" if node is None else serialize(node, outer=False)

    def op_outer(self, n, *_):
        node = self.node(n)
        return "" if node is None else serialize(node)

    def op_sethtml(self, n, s, *_):
        node = self.node(n)
        if node is None or node.tag is None:
            return
        for ch in node.children:
            ch.parent = None
        node.children = []
        for ch in list(self.parse(s).children):
            node.add(ch)
        self.changed()

    def op_byid(self, s, *_):
        return self.nid(next((n for n in _iter_elements(self.root) if n.attrs.get("id") == s),
                             None))

    def op_bytag(self, n, tag, *_):
        scope = self.node(n) or self.root
        return self.ids_json([x for x in _iter_elements(scope) if tag == "*" or x.tag == tag])

    def op_byclass(self, n, cls, *_):
        scope = self.node(n) or self.root
        want = cls.split()
        return self.ids_json([x for x in _iter_elements(scope)
                              if all(w in x.attrs.get("class", "").split() for w in want)])

    def op_byname(self, name, *_):
        return self.ids_json([x for x in _iter_elements(self.root) if x.attrs.get("name") == name])

    def op_named(self, name, *_):
        return self.nid(next((x for x in _iter_elements(self.root)
                              if x.tag in ("form", "img", "embed", "object", "iframe")
                              and x.attrs.get("name") == name), None))

    def op_query(self, n, sel, all_):
        scope = self.node(n) or self.root
        found = _select(scope, sel)
        return self.ids_json(found if all_ else found[:1])

    def op_field(self, n, name, *_):
        form = self.node(n)
        if form is None:
            return -1
        return self.nid(next((x for x in _iter_elements(form) if x.tag in FIELDS
                              and (x.attrs.get("name") == name or x.attrs.get("id") == name)),
                             None))

    def op_fields(self, n, *_):
        form = self.node(n)
        return self.ids_json([x for x in _iter_elements(form) if x.tag in FIELDS]) if form else "[]"

    def op_create(self, tag, *_):
        return self.nid(self.Node(tag, {}))

    def op_createtext(self, s, *_):
        return self.nid(self.Node(None, text=s))

    def _detach(self, child):
        p = child.parent
        if p is not None and child in p.children:
            p.children.remove(child)
        child.parent = None

    def _insert(self, parent, child, index):
        kids = list(child.children) if child.tag == "#fragment" else [child]
        for k in kids:
            self._detach(k)
        for k in kids:
            k.parent = parent
            parent.children.insert(index, k)
            index += 1
        self.changed()

    def op_append(self, p, ch, *_):
        parent, child = self.node(p), self.node(ch)
        if parent is not None and child is not None and parent.tag is not None:
            self._detach(child)
            self._insert(parent, child, len(parent.children))

    def op_insert(self, p, ch, ref):
        parent, child, r = self.node(p), self.node(ch), self.node(ref)
        if parent is None or child is None:
            return
        self._detach(child)
        idx = parent.children.index(r) if r is not None and r in parent.children \
            else len(parent.children)
        self._insert(parent, child, idx)

    def op_remove(self, p, ch, *_):
        child = self.node(ch)
        if child is not None:
            self._detach(child)
            self.changed()

    def op_clone(self, n, deep, *_):
        node = self.node(n)
        if node is None:
            return -1

        def copy(x):
            y = self.Node(x.tag, dict(x.attrs), x.text)
            if deep:
                for ch in x.children:
                    y.add(copy(ch))
            return y
        return self.nid(copy(node))

    # form fields --------------------------------------------------------------------
    def op_getvalue(self, n, *_):
        node = self.node(n)
        if node is None or node.tag is None:
            return ""
        live = getattr(self.host, "live_value", lambda x: None)(node)
        if live is not None:
            return live
        if node.tag == "textarea":
            return _text(node)
        if node.tag == "select":
            opts = [o for o in _iter_elements(node) if o.tag == "option"]
            sel = next((o for o in opts if "selected" in o.attrs), opts[0] if opts else None)
            if sel is None:
                return ""
            return sel.attrs.get("value", " ".join(_text(sel).split()))
        if node.tag == "option":
            return node.attrs.get("value", " ".join(_text(node).split()))
        if node.tag == "input" and node.attrs.get("type", "").lower() in ("checkbox", "radio"):
            return node.attrs.get("value", "on")
        return node.attrs.get("value", "")

    def op_setvalue(self, n, v, *_):
        node = self.node(n)
        if node is None or node.tag is None:
            return
        if node.tag == "textarea":
            self.op_settext(n, v)
            return
        if node.tag == "select":
            for o in _iter_elements(node):
                if o.tag == "option":
                    val = o.attrs.get("value", " ".join(_text(o).split()))
                    if val == v:
                        o.attrs["selected"] = ""
                    else:
                        o.attrs.pop("selected", None)
            self.changed()
            return
        node.attrs["value"] = v
        self.changed()

    def op_setchecked(self, n, on, *_):
        node = self.node(n)
        if node is None or node.tag is None:
            return
        if on:
            if node.attrs.get("type", "").lower() == "radio":
                form = node.parent
                while form is not None and form.tag != "form":
                    form = form.parent
                for x in _iter_elements(form or self.root):
                    if x.tag == "input" and x.attrs.get("type", "").lower() == "radio" \
                            and x.attrs.get("name") == node.attrs.get("name"):
                        x.attrs.pop("checked", None)
            node.attrs["checked"] = ""
        else:
            node.attrs.pop("checked", None)
        self.changed()

    def op_selindex(self, n, *_):
        node = self.node(n)
        opts = [o for o in _iter_elements(node) if o.tag == "option"] if node else []
        return next((i for i, o in enumerate(opts) if "selected" in o.attrs), 0 if opts else -1)

    def op_setselindex(self, n, i, *_):
        node = self.node(n)
        opts = [o for o in _iter_elements(node) if o.tag == "option"] if node else []
        for k, o in enumerate(opts):
            if k == i:
                o.attrs["selected"] = ""
            else:
                o.attrs.pop("selected", None)
        self.changed()

    # events ------------------------------------------------------------------------
    def op_listen(self, n, type_, *_):
        self.listened.setdefault(int(n), set()).add(type_)
        if type_ in ("click", "dblclick"):
            self.changed()                 # the renderer has to make it clickable

    def op_submit(self, n, *_):
        node = self.node(n)
        if node is not None:
            self.host.win.after_idle(lambda: self.host.js_submit(node))

    # document --------------------------------------------------------------------------
    def op_write(self, s, *_):
        frag = self.parse(s)
        if self.write_at is not None:
            parent, idx = self.write_at
            kids = list(frag.children)
            for k in kids:
                k.parent = parent
            parent.children[idx:idx] = kids
            self.write_at[1] += len(kids)
        else:
            body = self.body()
            for k in list(frag.children):
                body.add(k)
        self.changed()

    def op_title(self, *_):
        return self.page.title

    def op_settitle(self, s, *_):
        self.page.title = s
        self.host.js_title(s)

    def op_location(self, *_):
        return self.page.url

    def op_urlpart(self, part, *_):
        p = urllib.parse.urlsplit(self.page.url)
        return {"scheme": p.scheme, "netloc": p.netloc, "hostname": p.hostname or "",
                "path": p.path, "query": p.query, "fragment": p.fragment}.get(part, "")

    def op_absurl(self, u, *_):
        return urllib.parse.urljoin(self.page.base, u) if u else ""

    def op_navigate(self, url, *_):
        url = urllib.parse.urljoin(self.page.base, url)
        if url.lower().startswith("javascript:"):
            self.host.win.after_idle(lambda: self.run_url(url[11:]))
        else:
            self.host.win.after_idle(lambda: self.host.js_navigate(url))

    def op_reload(self, *_):
        self.host.win.after_idle(self.host.reload)

    def op_back(self, *_):
        self.host.win.after_idle(lambda: self.host.go(-1))

    def op_forward(self, *_):
        self.host.win.after_idle(lambda: self.host.go(1))

    def op_go(self, n, *_):
        self.host.win.after_idle(lambda: self.host.go(int(n)))

    def op_open(self, url, *_):
        url = urllib.parse.urljoin(self.page.base, url)
        self.host.win.after_idle(lambda: self.host.open_window(url))

    def op_status(self, s, *_):
        self.host.status_msg(s)

    def op_screen(self, which, *_):
        w = self.host.win
        return w.winfo_screenwidth() if which == "w" else w.winfo_screenheight()


def script_sources(root, base, limit=8):
    """Absolute URLs of a page's external JavaScript files (for prefetching)."""
    out = []
    for s in _iter_elements(root):
        if s.tag == "script" and s.attrs.get("src"):
            if script_type(s) in JS_TYPES:
                out.append(urllib.parse.urljoin(base, s.attrs["src"]))
                if len(out) >= limit:
                    break
    return out


DEMO_PAGE = """<html><head><title>JavaScript demo</title>
<script>
var clicks = 0;
function greet() {
  var name = document.forms.hello.who.value || "stranger";
  document.getElementById("greeting").innerHTML = "Hello, <b>" + name + "</b>!";
  return false;
}
function tick() {
  var d = new Date();
  document.getElementById("clock").textContent = d.toLocaleTimeString();
}
function add() {
  var f = document.forms.calc;
  f.sum.value = Number(f.a.value) + Number(f.b.value);
}
</script></head>
<body onload="tick(); setInterval(tick, 1000)">
<h1>JavaScript demo</h1>
<p>This page runs a little 1990s-style JavaScript with QuickJS.</p>

<h3>document.write</h3>
<script>
for (var i = 1; i <= 3; i++) document.write("<li>Item " + i + " written by a script</li>");
document.write("<p>Your browser says it is <i>" + navigator.userAgent + "</i>.</p>");
</script>

<h3>A ticking clock</h3>
<p>The time is <b id="clock">(waiting for onload)</b>.</p>

<h3>Forms</h3>
<form name="hello" onsubmit="return greet()">
Your name: <input name="who" size="16"> <input type="submit" value="Greet me">
</form>
<p id="greeting"></p>

<form name="calc">
<input name="a" size="4" value="2"> + <input name="b" size="4" value="3">
<input type="button" value="=" onclick="add()"> <input name="sum" size="6">
</form>

<h3>Click handlers</h3>
<p><button onclick="clicks++; this.textContent = 'Clicked ' + clicks + ' times'">Click me</button>
&nbsp; <a href="#" onclick="alert('Hello from an alert box!'); return false">Show an alert</a>
&nbsp; <a href="javascript:void(document.getElementById('secret').style.display = '')">Reveal a secret</a></p>
<p id="secret" style="display: none; color: #aa0000">The secret is: there is no secret.</p>
<p onclick="this.style.fontWeight = this.style.fontWeight ? '' : 'bold'">
Click this paragraph to toggle bold.</p>

<p><a href="about:home">Back to the home page</a></p>
</body></html>"""
