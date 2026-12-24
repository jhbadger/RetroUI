#!/usr/bin/env python3
"""Turn RetroUI's Python themes into JavaScript modules for the PWA.

The themes are plain drawing code (rectangles, text, a little arithmetic), so
they translate line by line, and the web version stays pixel for pixel the same
look.  Run this again after changing a theme in ``retroui/themes``:

    python3 pwa/tools/port_themes.py

It writes ``pwa/js/draw.js``, ``pwa/js/theme-base.js`` and ``pwa/js/themes/*.js``.
Those files are generated: change the Python and re-run rather than editing them.
Only the Python the themes actually use is supported; anything else stops with
an error that names the line.
"""

import ast
import json
import os
import re

HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(HERE, "..", "..", "retroui")
OUT = os.path.join(HERE, "..", "js")

RESERVED = {"default": "isDefault", "in": "in_", "new": "new_", "function": "fn_", "var": "var_",
            "delete": "delete_", "switch": "switch_", "case": "case_", "null": "null_"}
RUNTIME = ["range", "enumerate", "zip", "round", "mod", "fmt", "reversed", "has"]
SIGS = {}            # function name -> parameter names, from every ported module
VARARGS = set()
PROPS = set()        # names of @property methods


def js_name(n):
    return RESERVED.get(n, n)


class Porter:
    def __init__(self, tree, path):
        self.path, self.tree = path, tree
        self.cls = None
        self.base = None
        self.locals = [set()]
        self.used = set()
        self.lists = set()
        self.method = None

    def fail(self, node, why):
        raise SystemExit("%s:%d: cannot port %s: %s" % (
            self.path, getattr(node, "lineno", 0), why, ast.unparse(node)[:100]))

    # ---- expressions ------------------------------------------------------
    def x(self, n):
        fn = getattr(self, "x_" + type(n).__name__, None)
        if fn is None:
            self.fail(n, type(n).__name__)
        return fn(n)

    def rt(self, name):
        self.used.add(name)
        return name

    def x_Constant(self, n):
        v = n.value
        if v is None:
            return "null"
        if v is True or v is False:
            return str(v).lower()
        if isinstance(v, str):
            return json.dumps(v, ensure_ascii=False)
        return repr(v)

    def x_Name(self, n):
        return "this" if n.id == "self" else js_name(n.id)

    def x_Attribute(self, n):
        if isinstance(n.value, ast.Name) and n.value.id == "math":
            return {"pi": "Math.PI"}.get(n.attr, "Math." + n.attr)
        if isinstance(n.value, ast.Name) and n.value.id[0].isupper() and n.value.id in CLASSES:
            return "%s.prototype.%s" % (n.value.id, n.attr)
        return self.wrap(n.value) + "." + n.attr

    def wrap(self, n):
        s = self.x(n)
        if isinstance(n, (ast.BinOp, ast.BoolOp, ast.IfExp, ast.Compare, ast.UnaryOp, ast.Lambda)) \
                and not re.match(r"^[\w.]+\([^()]*\)$", s):
            return "(" + s + ")"
        return s

    def x_Tuple(self, n):
        return "[" + ", ".join(self.x(e) for e in n.elts) + "]"

    x_List = x_Tuple

    def x_Starred(self, n):
        return "..." + self.x(n.value)

    def key(self, k):
        if isinstance(k, ast.Constant) and isinstance(k.value, str) and re.match(r"^[A-Za-z_]\w*$", k.value):
            return k.value
        return self.x(k) if isinstance(k, ast.Constant) else "[" + self.x(k) + "]"

    def x_Dict(self, n):
        items = []
        for k, v in zip(n.keys, n.values):
            items.append("..." + self.x(v) if k is None else self.key(k) + ": " + self.x(v))
        return self.obj(items)

    @staticmethod
    def obj(items):
        s = "{" + ", ".join(items) + "}"
        if len(s) < 96:
            return s
        return "{\n" + "".join("    %s,\n" % i.replace("\n", "\n  ") for i in items) + "  }"

    def is_stringy(self, n):
        return (isinstance(n, ast.Constant) and isinstance(n.value, str)) or isinstance(n, ast.JoinedStr) \
            or (isinstance(n, ast.Call) and ast.unparse(n.func).endswith((".join", ".replace", ".upper")))

    def x_BinOp(self, n):
        op = type(n.op)
        if op is ast.FloorDiv:
            return "Math.floor(%s / %s)" % (self.wrap(n.left), self.wrap(n.right))
        if op is ast.Mod:
            if self.is_stringy(n.left):
                args = self.x(n.right) if isinstance(n.right, ast.Tuple) else "[" + self.x(n.right) + "]"
                return "%s(%s, %s)" % (self.rt("fmt"), self.x(n.left), args)
            return "%s(%s, %s)" % (self.rt("mod"), self.x(n.left), self.x(n.right))
        if op is ast.Mult and self.is_stringy(n.left):
            return "%s.repeat(Math.max(0, %s))" % (self.x(n.left), self.x(n.right))
        if op is ast.Add and (isinstance(n.left, (ast.Tuple, ast.List))
                              or isinstance(n.right, (ast.Tuple, ast.List))):
            return "[...%s, ...%s]" % (self.x(n.left), self.x(n.right))
        sym = {ast.Add: "+", ast.Sub: "-", ast.Mult: "*", ast.Div: "/", ast.Pow: "**",
               ast.RShift: ">>", ast.LShift: "<<", ast.BitAnd: "&", ast.BitOr: "|"}.get(op)
        if sym is None:
            self.fail(n, "operator")
        left, right = self.x(n.left), self.x(n.right)
        prec = {"+": 1, "-": 1, "*": 2, "/": 2, "**": 3, ">>": 0, "<<": 0, "&": 0, "|": 0}

        def paren(sub, text, side):
            if isinstance(sub, (ast.BoolOp, ast.IfExp, ast.Compare)):
                return "(" + text + ")"
            if isinstance(sub, ast.UnaryOp) and sym == "**":
                return "(" + text + ")"
            if isinstance(sub, ast.BinOp) and type(sub.op) in (ast.Add, ast.Sub, ast.Mult, ast.Div,
                                                               ast.Pow, ast.RShift):
                p = {ast.Add: 1, ast.Sub: 1, ast.Mult: 2, ast.Div: 2, ast.Pow: 3, ast.RShift: 0}[type(sub.op)]
                if p < prec[sym] or (p == prec[sym] and (side or sym == "**")):
                    return "(" + text + ")"
            return text
        return "%s %s %s" % (paren(n.left, left, 0), sym, paren(n.right, right, 1))

    def x_UnaryOp(self, n):
        if isinstance(n.op, ast.Not):
            return "!" + self.wrap(n.operand)
        return ("-" if isinstance(n.op, ast.USub) else "+") + self.wrap(n.operand)

    def x_BoolOp(self, n):
        sym = " && " if isinstance(n.op, ast.And) else " || "
        return sym.join("(" + self.x(v) + ")" if isinstance(v, (ast.BoolOp, ast.IfExp, ast.Lambda))
                        else self.x(v) for v in n.values)

    def x_IfExp(self, n):
        t = self.x(n.body)
        if isinstance(n.body, ast.IfExp):
            t = "(" + t + ")"
        return "%s ? %s : %s" % (self.x(n.test), t, self.x(n.orelse))

    def x_Compare(self, n):
        out, left = [], n.left
        for op, right in zip(n.ops, n.comparators):
            out.append(self.compare(left, op, right))
            left = right
        return " && ".join(out)

    def compare(self, a, op, b):
        if isinstance(op, (ast.In, ast.NotIn)):
            s = "%s(%s, %s)" % (self.rt("has"), self.x(b), self.x(a))
            return ("!" if isinstance(op, ast.NotIn) else "") + s
        none = isinstance(b, ast.Constant) and b.value is None
        sym = {ast.Eq: "===", ast.NotEq: "!==", ast.Is: "==" if none else "===",
               ast.IsNot: "!=" if none else "!==", ast.Lt: "<", ast.LtE: "<=",
               ast.Gt: ">", ast.GtE: ">="}[type(op)]

        def side(s):
            return "(" + self.x(s) + ")" if isinstance(s, (ast.IfExp, ast.BoolOp, ast.Compare)) else self.x(s)
        return "%s %s %s" % (side(a), sym, side(b))

    def x_Subscript(self, n):
        v, s = self.wrap(n.value), n.slice
        if isinstance(s, ast.Slice):
            if s.step is not None:
                return "%s(%s)" % (self.rt("reversed"), self.x(n.value))
            lo = self.x(s.lower) if s.lower else "0"
            return "%s.slice(%s%s)" % (v, lo, ", " + self.x(s.upper) if s.upper else "")
        if isinstance(s, ast.UnaryOp):
            return "%s.at(%s)" % (v, self.x(s))
        if isinstance(s, ast.Constant) and isinstance(s.value, str) and re.match(r"^[A-Za-z_]\w*$", s.value):
            return "%s.%s" % (v, s.value)
        return "%s[%s]" % (v, self.x(s))

    def x_Lambda(self, n):
        body = self.x(n.body)
        if body.startswith("{"):
            body = "(" + body + ")"
        return "(%s) => %s" % (", ".join(js_name(a.arg) for a in n.args.args), body)

    def comp(self, n):
        g = n.generators[0]
        if len(n.generators) != 1:
            self.fail(n, "nested comprehension")
        it = self.x(g.iter)
        src = "[..." + it + "]"
        tgt = self.x(g.target)
        for c in g.ifs:
            src += ".filter((%s) => %s)" % (tgt, self.x(c))
        body = self.x(n.elt)
        return src if body == tgt else "%s.map((%s) => %s)" % (src, tgt, body)

    x_ListComp = x_GeneratorExp = comp

    def x_JoinedStr(self, n):
        self.fail(n, "f-string")

    def x_Call(self, n):
        f = n.func
        name = ast.unparse(f)
        if name.startswith("__import__('math')."):
            return "Math.%s(%s)" % (f.attr, ", ".join(self.x(a) for a in n.args))
        kw = {k.arg: k.value for k in n.keywords}
        args = [self.x(a) for a in n.args]
        if isinstance(f, ast.Name):
            if name == "dict":
                items = ["..." + a for a in args] + [
                    (k if k is not None else "") + ": " + self.x(v) if k else "..." + self.x(v)
                    for k, v in kw.items()]
                return self.obj(items)
            if name in ("max", "min"):
                if len(args) == 1:
                    return "Math.%s(...%s)" % (name, args[0])
                return "Math.%s(%s)" % (name, ", ".join(args))
            if name == "int":
                return "parseInt(%s, %s)" % tuple(args) if len(args) == 2 else "Math.trunc(%s)" % args[0]
            if name == "abs":
                return "Math.abs(%s)" % args[0]
            if name == "len":
                return self.wrap(n.args[0]) + ".length"
            if name in ("list", "tuple"):
                return "[...%s]" % args[0] if args else "[]"
            if name == "float":
                return args[0]
            if name == "isinstance" and ast.unparse(n.args[1]) == "str":
                return "typeof %s === \"string\"" % args[0]
            if name == "getattr":
                return "(%s[%s] ?? %s)" % (args[0], args[1], args[2])
            if name in RUNTIME:
                self.rt(name)
        if isinstance(f, ast.Attribute):
            if isinstance(f.value, ast.Call) and ast.unparse(f.value) == "super()":
                return "super.%s(%s)" % (f.attr, ", ".join(self.fit(f.attr, args, kw, n)))
            if isinstance(f.value, ast.Name) and f.value.id in CLASSES and f.attr in SIGS:
                rest = self.fit(f.attr, args[1:], kw, n)
                return "%s.prototype.%s.call(%s)" % (f.value.id, f.attr, ", ".join(["this"] + rest))
            obj = self.wrap(f.value)
            if f.attr == "join":
                return "%s.join(%s)" % (args[0], obj)
            if f.attr == "replace":
                return "%s.replaceAll(%s)" % (obj, ", ".join(args))
            if f.attr == "append":
                return "%s.push(%s)" % (obj, args[0])
            if f.attr == "upper":
                return obj + ".toUpperCase()"
            if f.attr == "lower":
                return obj + ".toLowerCase()"
            if f.attr == "startswith":
                return "%s.startsWith(%s)" % (obj, args[0])
            if f.attr == "ljust":
                return "%s.padEnd(%s)" % (obj, ", ".join(args))
            if f.attr == "get":
                return "(%s[%s] ?? %s)" % (obj, args[0], args[1] if len(args) > 1 else "null")
            if f.attr == "update":
                return "Object.assign(%s, {%s})" % (
                    obj, ", ".join(["..." + a for a in args] +
                                   ["%s: %s" % (k, self.x(v)) for k, v in kw.items()]))
            if ast.unparse(f) == "math.hypot":
                return "Math.hypot(%s)" % ", ".join(args)
            if f.attr.startswith("create_") or f.attr in ("configure", "actual"):
                if kw:
                    args.append("{" + ", ".join("%s: %s" % (k, self.x(v)) for k, v in kw.items()) + "}")
                return "%s.%s(%s)" % (obj, f.attr, ", ".join(args))
        last = f.attr if isinstance(f, ast.Attribute) else name
        if isinstance(f, ast.IfExp):              # (self.sunken if x else self.raised)(...)
            pick = [self.x(e) for e in (f.body, f.orelse)]
            rest = self.fit(f.body.attr, args, kw, n)
            return "(%s ? %s : %s).call(%s)" % (self.x(f.test), pick[0], pick[1], ", ".join(["this"] + rest))
        rest = self.fit(last, args, kw, n)
        return "%s(%s)" % (self.x(f) if not isinstance(f, ast.Lambda) else "(" + self.x(f) + ")", ", ".join(rest))

    def fit(self, name, args, kw, node):
        """Turn keyword arguments into positional ones."""
        if not kw:
            return args
        sig = SIGS.get(name)
        if sig is None:
            self.fail(node, "keywords for unknown function " + name)
        args = list(args)
        count = len(args)
        if any(a.startswith("...") for a in args):     # *box is always a 4-tuple
            count += 3 * sum(a.startswith("...") for a in args)
        for p in sig[count:]:
            if not kw:
                break
            args.append(self.x(kw.pop(p)) if p in kw else "undefined")
        if kw:
            self.fail(node, "keywords")
        return args

    # ---- statements ---------------------------------------------------------
    def block(self, body, ind):
        return "".join(self.s(b, ind) for b in body)

    def comments(self, doc, ind):
        lines = doc.strip().split("\n")
        return "".join((ind + "// " + ln.strip()).rstrip() + "\n" for ln in lines)

    def s(self, n, ind):
        fn = getattr(self, "s_" + type(n).__name__, None)
        if fn is None:
            self.fail(n, type(n).__name__)
        return fn(n, ind)

    def s_Expr(self, n, ind):
        if isinstance(n.value, ast.Constant) and isinstance(n.value.value, str):
            return self.comments(n.value.value, ind)
        return ind + self.x(n.value) + ";\n"

    def s_Import(self, n, ind):
        return ""

    def s_Pass(self, n, ind):
        return ""

    def s_Return(self, n, ind):
        return ind + ("return %s;\n" % self.x(n.value) if n.value else "return;\n")

    def s_Continue(self, n, ind):
        return ind + "continue;\n"

    def s_Break(self, n, ind):
        return ind + "break;\n"

    def s_Assign(self, n, ind):
        val = self.x(n.value)
        if len(n.targets) > 1:
            return "".join(ind + "%s = %s;\n" % (self.x(t), val) for t in n.targets)
        t = n.targets[0]
        if isinstance(t, ast.Tuple) and isinstance(n.value, ast.Tuple) and len(t.elts) == len(n.value.elts):
            names = {e.id for e in t.elts if isinstance(e, ast.Name)}
            reads = {m.id for m in ast.walk(n.value) if isinstance(m, ast.Name)}
            if not names & reads and all(isinstance(e, ast.Name) for e in t.elts):
                return ind + "; ".join("%s = %s" % (self.x(a), self.x(b))
                                       for a, b in zip(t.elts, n.value.elts)) + ";\n"
        return ind + "%s = %s;\n" % (self.x(t), val)

    def s_AugAssign(self, n, ind):
        if isinstance(n.value, (ast.List, ast.Tuple)):
            return ind + "%s.push(%s);\n" % (self.x(n.target), ", ".join(self.x(e) for e in n.value.elts))
        sym = {ast.Add: "+=", ast.Sub: "-=", ast.Mult: "*="}[type(n.op)]
        return ind + "%s %s %s;\n" % (self.x(n.target), sym, self.x(n.value))

    def s_If(self, n, ind):
        out = ind + "if (%s) {\n%s%s}" % (self.x(n.test), self.block(n.body, ind + "  "), ind)
        while len(n.orelse) == 1 and isinstance(n.orelse[0], ast.If):
            n = n.orelse[0]
            out += " else if (%s) {\n%s%s}" % (self.x(n.test), self.block(n.body, ind + "  "), ind)
        if n.orelse:
            out += " else {\n%s%s}" % (self.block(n.orelse, ind + "  "), ind)
        return out + "\n"

    def s_For(self, n, ind):
        tgt = self.x(n.target)
        body = self.block(n.body, ind + "  ")
        r = n.iter
        if isinstance(r, ast.Call) and ast.unparse(r.func) == "range" and isinstance(n.target, ast.Name) \
                and len(r.args) < 3 and not self.assigned(n.body, n.target.id) \
                and not self.captured(n.body) and all(self.simple(a) for a in r.args):
            lo, hi = ("0", self.x(r.args[0])) if len(r.args) == 1 else (self.x(r.args[0]), self.x(r.args[1]))
            return ind + "for (%s = %s; %s < %s; %s++) {\n%s%s}\n" % (tgt, lo, tgt, hi, tgt, body, ind)
        return ind + "for (%s of %s) {\n%s%s}\n" % (tgt, self.x(r), body, ind)

    @staticmethod
    def simple(n):
        return not any(isinstance(m, ast.Call) for m in ast.walk(n))

    @staticmethod
    def captured(body):
        return any(isinstance(m, (ast.Lambda, ast.FunctionDef)) for b in body for m in ast.walk(b))

    @staticmethod
    def assigned(body, name):
        return any(isinstance(m, ast.Name) and m.id == name and isinstance(m.ctx, ast.Store)
                   for b in body for m in ast.walk(b))

    def s_While(self, n, ind):
        return ind + "while (%s) {\n%s%s}\n" % (self.x(n.test), self.block(n.body, ind + "  "), ind)

    def s_Try(self, n, ind):
        out = ind + "try {\n%s%s}" % (self.block(n.body, ind + "  "), ind)
        if n.handlers:
            out += " catch (err) {\n%s%s}" % (self.block(n.handlers[0].body, ind + "  "), ind)
        if n.finalbody:
            out += " finally {\n%s%s}" % (self.block(n.finalbody, ind + "  "), ind)
        return out + "\n"

    def params(self, a, skip_self):
        names = [p.arg for p in a.args]
        defs = [None] * (len(names) - len(a.defaults)) + a.defaults
        out = []
        for p, dv in zip(names, defs):
            if skip_self and p == "self":
                continue
            out.append(js_name(p) + (" = " + self.x(dv) if dv is not None else ""))
        return ", ".join(out)

    def func(self, n, ind, method=False):
        assigned, inner = [], []

        def scan(nodes):
            for m in nodes:
                if isinstance(m, ast.FunctionDef):
                    inner.append(m.name)
                    continue
                if isinstance(m, (ast.ListComp, ast.GeneratorExp, ast.DictComp, ast.Lambda)):
                    continue
                if isinstance(m, ast.Name) and isinstance(m.ctx, ast.Store) and js_name(m.id) not in assigned:
                    assigned.append(js_name(m.id))
                scan(ast.iter_child_nodes(m))
        scan(n.body)
        pars = {js_name(p.arg) for p in n.args.args}
        names = [a for a in dict.fromkeys(assigned + inner) if a not in pars]
        head = ind + ("" if method else "function ") + "%s(%s) {\n" % (
            js_name(n.name), self.params(n.args, method))
        body = list(n.body)
        out = ""
        if body and isinstance(body[0], ast.Expr) and isinstance(body[0].value, ast.Constant):
            out += self.comments(body[0].value.value, ind)
            body = body[1:]
        if method and any(isinstance(d, ast.Name) and d.id == "property" for d in n.decorator_list):
            head = ind + "get %s() {\n" % n.name
        out += head
        if names:
            line = ind + "  let " + ", ".join(names) + ";\n"
            out += line
        return out + self.block(body, ind + "  ") + ind + "}\n"

    def s_FunctionDef(self, n, ind):
        # nested helpers may use `this`, so make them arrows
        text = self.func(n, ind)
        return re.sub(r"^(\s*)function (\w+)(\(.*\)) \{", r"\1\2 = \3 => {", text, count=1,
                      flags=re.M).rstrip("\n") + ";\n"

    # ---- module -------------------------------------------------------------
    def klass(self, n):
        self.cls = n.name
        base = ast.unparse(n.bases[0]) if n.bases else None
        out = "\n"
        body = list(n.body)
        if body and isinstance(body[0], ast.Expr) and isinstance(body[0].value, ast.Constant):
            out += self.comments(body[0].value.value, "")
            body = body[1:]
        out += "export class %s%s {\n" % (n.name, " extends " + base if base else "")
        attrs = []
        seen = {}
        for b in body:
            if isinstance(b, ast.FunctionDef):
                if b.name == "__init__":
                    out += "  constructor() {\n    this._fonts = {};\n  }\n\n" if not base else ""
                    continue
                if n.name == "Theme" and b.name == "font":
                    out += FONT_METHOD
                    continue
                if n.name == "Theme" and b.name == "paint_icon":
                    b.body = b.body[:-1] + ast.parse(
                        "c.create_text(16, 16, text=glyph, fill='white', font=self.big_font())").body
                out += self.func(b, "  ", True) + "\n"
            elif isinstance(b, ast.Assign):
                t = b.targets[0]
                val = self.x(b.value)
                for k, v in seen.items():          # an attribute using an earlier one
                    val = re.sub(r"(?<![\w.\"])%s(?![\w:\"])" % re.escape(k), lambda m, v=v: v, val)
                if isinstance(t, ast.Tuple):
                    for a, v in zip(t.elts, b.value.elts):
                        attrs.append((a.id, self.x(v)))
                else:
                    attrs.append((t.id, val))
                    seen[t.id] = val if len(val) < 40 else "%s.prototype.%s" % (n.name, t.id)
        out = out.rstrip("\n") + "\n}\n"
        block = ""
        for k, v in attrs:
            if block and n.name + ".prototype." in v:      # uses an earlier one: assign those first
                out += "Object.assign(%s.prototype, {\n%s});\n" % (n.name, block)
                block = ""
            block += "  %s: %s,\n" % (k, v)
        if block:
            out += "Object.assign(%s.prototype, {\n%s});\n" % (n.name, block)
        for dec in n.decorator_list:
            if ast.unparse(dec) == "register_theme":
                out += "register_theme(%s);\n" % n.name
        self.cls = None
        return out

    def module(self, skip=()):
        out, imports = "", ""
        for n in self.tree.body:
            if isinstance(n, ast.Expr) and isinstance(n.value, ast.Constant):
                out += self.comments(n.value.value, "")
            elif isinstance(n, ast.ImportFrom):
                mod = n.module or ""
                names = [a.name for a in n.names]
                if names == ["draw"]:
                    imports += 'import * as d from "%s";\n' % ("./draw.js" if n.level == 1 else "../draw.js")
                elif mod == "theme":
                    imports += 'import { %s } from "../theme-base.js";\n' % ", ".join(names)
                elif n.level == 1 and mod and self.path.startswith("themes"):
                    imports += 'import { %s } from "./%s.js";\n' % (", ".join(names), mod)
            elif isinstance(n, ast.Import):
                pass
            elif isinstance(n, ast.FunctionDef):
                if n.name not in skip:
                    out += "\nexport " + self.func(n, "").replace("\nfunction", "\nexport function") \
                        if not ast.get_docstring(n) else \
                        "\n" + re.sub(r"^function", "export function", self.func(n, ""), count=1, flags=re.M)
            elif isinstance(n, ast.ClassDef):
                out += self.klass(n)
            elif isinstance(n, ast.Assign):
                t = n.targets[0]
                if isinstance(t, ast.Name) and t.id in skip:
                    continue
                val = self.x(n.value)
                if isinstance(t, ast.Subscript):
                    out += "%s = %s;\n" % (self.x(t), val)
                elif isinstance(t, ast.Tuple) and isinstance(n.value, ast.Tuple):
                    out += "".join("export const %s = %s;\n" % (self.x(a), self.x(v))
                                   for a, v in zip(t.elts, n.value.elts))
                else:
                    out += "export const %s = %s;\n" % (self.x(t), val)
            else:
                self.fail(n, "module statement")
        if self.used:
            up = "../" if self.path.startswith("themes") else "./"
            imports += 'import { %s } from "%spyish.js";\n' % (", ".join(sorted(self.used)), up)
        return "// Generated by tools/port_themes.py from retroui/%s. Do not edit.\n" % self.path \
            + imports + "\n" + out


FONT_METHOD = '''  font(key = "ui") {
    return (this._fonts[key] ??= make_font(...adjust_font(key, ...this.fonts[key])));
  }

  big_font() {
    return make_font(this.fonts.title[0], 22, "bold");
  }

'''
CLASSES = set()

THEME_HEAD = '''export const WinMetrics = (left, top, right, bottom, min_w, min_h) => ({ left, top, right, bottom, min_w, min_h });
export const registry = new Map();
export function register_theme(cls) {
  registry.set(cls.prototype.name, cls);
  return cls;
}
'''


def main():
    files = ["draw.py", "theme.py"] + sorted(
        "themes/" + f for f in os.listdir(os.path.join(SRC, "themes"))
        if f.endswith(".py") and f != "__init__.py")
    trees = {}
    for f in files:
        with open(os.path.join(SRC, f), encoding="utf-8") as fh:
            trees[f] = ast.parse(fh.read())
    for f, tree in trees.items():
        for n in ast.walk(tree):
            if isinstance(n, ast.FunctionDef):
                SIGS.setdefault(n.name, [a.arg for a in n.args.args if a.arg != "self"])
            elif isinstance(n, ast.ClassDef):
                CLASSES.add(n.name)
    os.makedirs(os.path.join(OUT, "themes"), exist_ok=True)
    for f, tree in trees.items():
        if f == "draw.py":
            js = Porter(tree, f).module(skip=("tile", "clear", "text", "ellipsize", "_PATTERNS"))
            js += DRAW_TAIL
        elif f == "theme.py":
            keep = [n for n in tree.body if isinstance(n, ast.ClassDef) or
                    (isinstance(n, ast.Expr) and isinstance(n.value, ast.Constant))
                    or isinstance(n, ast.ImportFrom)
                    or (isinstance(n, ast.Assign) and ast.unparse(n.targets[0]) == "APPLE")]
            tree.body = keep
            js = Porter(tree, f).module()
            js = js.replace('import * as d', 'import { make_font } from "./tkcanvas.js";\n'
                            'import { adjust_font } from "./appearance.js";\nimport * as d', 1)
            js = js.replace("\n// A *theme*", "\n// A *theme*", 1)
            js = js.replace("export const APPLE", THEME_HEAD + "export const APPLE", 1)
            js += "register_theme(Theme);\n"
        else:
            js = Porter(tree, f).module()
        name = {"draw.py": "draw.js", "theme.py": "theme-base.js"}.get(f, f[:-3] + ".js")
        with open(os.path.join(OUT, name), "w", encoding="utf-8") as fh:
            fh.write(js)
    with open(os.path.join(OUT, "themes", "index.js"), "w", encoding="utf-8") as fh:
        fh.write("// Generated by tools/port_themes.py. Do not edit.\n")
        for f in files[2:]:
            fh.write('import "./%s.js";\n' % f[7:-3])
    print("wrote", len(files) + 1, "modules")


DRAW_TAIL = '''
// Tile a bit pattern of "#" (fg) and "." (bg) rows over a w*h area.
export function tile(c, x, y, w, h, pattern, fg, bg) {
  if (w > 0 && h > 0) c.tile(x, y, w, h, pattern, fg, bg);
}

export function clear(c) {
  c.clear();
}

export function text(c, x, y, s, font, color, anchor = "w") {
  c.create_text(x, y, { text: s, font, fill: color, anchor });
}

// Shorten `s` with an ellipsis so it fits in `width` pixels.
export function ellipsize(s, font, width) {
  if (font.measure(s) <= width) return s;
  while (s && font.measure(s + "…") > width) s = s.slice(0, -1);
  return s + "…";
}
'''

if __name__ == "__main__":
    main()
