#!/usr/bin/env python3
"""Writes js/apps/grognard/ from the Python wargames in the grognard folder.

    python3 tools/port_grognard.py [../grognard]

The engine becomes engine.js and each game a file in games/; index.js lists
the games with their names, sides, briefings and icons.  Every module is
written as a function that fills in a fresh module object, so each game opened
gets an engine to itself, as each had a Python to itself: what one game adds
(terrain patterns, counters, sounds) can't leak into another.  py.js, written
by hand, has the pieces of Python the result leans on.

This knows as much Python as those games use, and stops with the line number
at anything else.  tools/check_grognard.py checks the result against Python.
"""
import ast
import base64
import importlib.machinery
import importlib.util
import json
import os
import re
import struct
import sys
import zlib

PWA = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(PWA, "js", "apps", "grognard")
SOURCE = os.path.expanduser("~/lib/src/grognard")

ENGINE = ["hexgrid", "gfx", "font", "textfont", "terrain", "counters", "units", "rules", "ai", "render", "view", "widgets", "sound", "game", "__init__"]
# Parts of the engine that belong to the desktop windows, not the games.
SKIP = {"__init__": {"run", "simulate", "shot", "selftest", "home_dir"},
        "sound": {"write_wav", "ANDROID", "CommandPlayer", "MediaPlayer", "MixerPlayer", "WinsoundPlayer", "find_player", "Sound"}}
# Written by hand in py.js: it needs whole numbers bigger than JavaScript's.
BY_HAND = {("terrain", "hsh"): "$hsh"}

RESERVED = set("""arguments await break case catch class const continue debugger default delete do else enum eval export
extends false finally for function if implements import in instanceof interface let new null package private protected public
return static super switch this throw true try typeof var void while with yield Array Map Math Object String Number Symbol""".split())
# Methods of Python's strings and lists, which JavaScript's haven't got (or do differently).
NATIVE = set("""append extend insert remove pop sort index count reverse copy clear join split rsplit splitlines strip lstrip
rstrip upper lower title capitalize startswith endswith replace isdigit isalpha ljust rjust center zfill find translate""".split())
MODULES = {"math", "random", "heapq", "re", "json", "os", "datetime", "unicodedata", "collections"}
NUMERIC = {"len", "int", "abs", "ord", "float"}
BOOLEAN = {"isinstance", "any", "all", "bool", "hasattr"}
BOOL_METHODS = {"startswith", "endswith", "isdigit", "isalpha"}


def js(value):
    return json.dumps(value, ensure_ascii=False).replace("\u2028", "\\u2028").replace("\u2029", "\\u2029")


def name(n):
    return n + "$" if n in RESERVED else n


def targets(node, out):
    """The plain names an assignment target binds."""
    if isinstance(node, ast.Name):
        out.append(node.id)
    elif isinstance(node, (ast.Tuple, ast.List)):
        for e in node.elts:
            targets(e, out)
    elif isinstance(node, ast.Starred):
        targets(node.value, out)
    return out


def own_nodes(body):
    """Every node of a function's body that is in its own scope."""
    todo = list(body)
    while todo:
        n = todo.pop(0)
        yield n
        if isinstance(n, (ast.FunctionDef, ast.ClassDef)):
            todo.extend(n.decorator_list)
            continue
        if isinstance(n, (ast.Lambda, ast.ListComp, ast.SetComp, ast.DictComp, ast.GeneratorExp)):
            continue
        todo.extend(ast.iter_child_nodes(n))


def bound(body):
    """Names given a value in this scope, in order, and those declared global."""
    out, free = [], set()
    for n in own_nodes(body):
        if isinstance(n, (ast.Assign,)):
            for t in n.targets:
                targets(t, out)
        elif isinstance(n, (ast.AugAssign, ast.For)):
            targets(n.target, out)
        elif isinstance(n, (ast.FunctionDef, ast.ClassDef)):
            out.append(n.name)
        elif isinstance(n, (ast.Import, ast.ImportFrom)):
            out.extend((a.asname or a.name.split(".")[0]) for a in n.names)
        elif isinstance(n, ast.With):
            for i in n.items:
                if i.optional_vars:
                    targets(i.optional_vars, out)
        elif isinstance(n, ast.ExceptHandler) and n.name:
            out.append(n.name)
        elif isinstance(n, (ast.Global, ast.Nonlocal)):
            free.update(n.names)
    return [n for n in dict.fromkeys(out) if n not in free], free


class Scope:
    def __init__(self, parent, names=(), numbers=(), kind="function"):
        self.parent, self.names, self.numbers, self.kind = parent, set(names), set(numbers), kind
        self.temps = 0
        self.self_name = None

    def number(self, n):
        s = self
        while s:
            if n in s.names:
                return n in s.numbers
            s = s.parent
        return False

    def known(self, n):
        s = self
        while s:
            if n in s.names:
                return True
            s = s.parent
        return False


class Porter:
    def __init__(self, module, tree, methods, called):
        self.module, self.tree, self.methods, self.called = module, tree, methods, called
        self.lines, self.depth, self.scope, self.loops, self.counter = [], 1, None, [], 0

    def fail(self, node, why):
        sys.exit("%s, line %s: %s: %s" % (self.module, getattr(node, "lineno", "?"), why, ast.unparse(node)[:100]))

    # ------------------------------------------------------------ writing

    def put(self, text):
        self.lines.append("  " * self.depth + text)

    def temp(self):
        self.counter += 1
        return "$%d" % self.counter

    def block(self, body):
        self.depth += 1
        for s in body:
            self.statement(s)
        self.depth -= 1

    def captured(self, fn):
        """What fn() writes, as text to go inside an expression."""
        old, self.lines = self.lines, []
        fn()
        text, self.lines = "\n".join(self.lines), old
        return text

    # ---------------------------------------------------- what things are

    def number(self, e):
        if isinstance(e, ast.Constant):
            return isinstance(e.value, (int, float)) and not isinstance(e.value, bool)
        if isinstance(e, ast.Name):
            return self.scope.number(e.id)
        if isinstance(e, ast.UnaryOp):
            return isinstance(e.op, (ast.USub, ast.UAdd)) and not isinstance(e.operand, ast.Set)
        if isinstance(e, ast.BinOp):
            if isinstance(e.op, (ast.Div, ast.FloorDiv, ast.Pow, ast.LShift, ast.RShift)):
                return True
            if isinstance(e.op, (ast.Sub, ast.BitAnd)):
                return self.number(e.left) or self.number(e.right)
            if isinstance(e.op, ast.Add):
                return self.number(e.left) or self.number(e.right)
            if isinstance(e.op, ast.Mult):
                return self.number(e.left) and self.number(e.right)
            if isinstance(e.op, ast.Mod):
                return self.number(e.left)
            return False
        if isinstance(e, ast.IfExp):
            return self.number(e.body) and self.number(e.orelse)
        if isinstance(e, ast.Call):
            if isinstance(e.func, ast.Name) and not self.scope.known(e.func.id):
                if e.func.id in NUMERIC or (e.func.id == "round"):
                    return True
                if e.func.id in ("min", "max") and len(e.args) > 1:
                    return all(self.number(a) for a in e.args)
            if isinstance(e.func, ast.Attribute) and isinstance(e.func.value, ast.Name) and e.func.value.id == "math":
                return True
        if isinstance(e, ast.Attribute) and isinstance(e.value, ast.Name) and e.value.id == "math":
            return True
        return False

    def boolean(self, e):
        if isinstance(e, ast.Constant):
            return isinstance(e.value, bool)
        if isinstance(e, ast.Compare):
            return True
        if isinstance(e, ast.UnaryOp):
            return isinstance(e.op, ast.Not)
        if isinstance(e, ast.BoolOp):
            return all(self.boolean(v) for v in e.values)
        if isinstance(e, ast.Call):
            if isinstance(e.func, ast.Name):
                return e.func.id in BOOLEAN and not self.scope.known(e.func.id)
            return isinstance(e.func, ast.Attribute) and e.func.attr in BOOL_METHODS
        return False

    def truth(self, e):
        """e as a condition: Python counts empty things as false."""
        if isinstance(e, ast.UnaryOp) and isinstance(e.op, ast.Not):
            return "!" + self.wrapped(self.truth(e.operand))
        if isinstance(e, ast.BoolOp):
            op = " && " if isinstance(e.op, ast.And) else " || "
            return "(" + op.join(self.truth(v) for v in e.values) + ")"
        if self.boolean(e) or self.number(e):
            return self.expr(e)
        return "$T(%s)" % self.expr(e)

    @staticmethod
    def wrapped(s):
        return s if re.fullmatch(r"[\w$.]+|\$\w+\([^()]*\)", s) else "(%s)" % s

    # -------------------------------------------------------- expressions

    def expr(self, e):
        fn = getattr(self, "x_" + type(e).__name__, None)
        if not fn:
            self.fail(e, "can't port this")
        return fn(e)

    def x_Constant(self, e):
        v = e.value
        if v is None:
            return "null"
        if isinstance(v, bool):
            return "true" if v else "false"
        if isinstance(v, str):
            return js(v)
        if isinstance(v, bytes):
            return "$bytes(%s)" % js(list(v))
        if isinstance(v, int) and abs(v) > 2 ** 53:
            self.fail(e, "too big a number")
        return repr(v)

    def x_Name(self, e):
        n = e.id
        if self.scope.known(n):
            return name(n)
        if n in ("dict", "set", "frozenset", "list", "tuple", "str", "int", "float", "bool", "len", "abs", "min", "max", "sum", "sorted", "repr", "bytes"):
            return "$b.%s" % n
        if n == "__name__":
            return js(self.module)
        self.fail(e, "nobody defines %s" % n)

    def x_Tuple(self, e):
        out = []
        for v in e.elts:
            out.append("..." + self.expr(v.value) if isinstance(v, ast.Starred) else self.expr(v))
        return "[" + ", ".join(out) + "]"

    x_List = x_Tuple

    def x_Set(self, e):
        return "new $S(%s)" % self.x_Tuple(e)

    def x_Dict(self, e):
        if any(k is None for k in e.keys):
            self.fail(e, "** in a dictionary")
        return "$d([%s])" % ", ".join("%s, %s" % (self.expr(k), self.expr(v)) for k, v in zip(e.keys, e.values))

    def x_IfExp(self, e):
        return "(%s ? %s : %s)" % (self.truth(e.test), self.expr(e.body), self.expr(e.orelse))

    def x_BoolOp(self, e):
        if self.boolean(e):
            return self.truth(e)
        out = self.expr(e.values[-1])
        for v in reversed(e.values[:-1]):
            if self.boolean(v) or self.number(v):
                out = "(%s %s %s)" % (self.expr(v), "&&" if isinstance(e.op, ast.And) else "||", out)
            elif isinstance(v, ast.Name):
                x = self.expr(v)
                out = "($T(%s) ? %s : %s)" % ((x, out, x) if isinstance(e.op, ast.And) else (x, x, out))
            else:
                out = "%s(%s, () => %s)" % ("$and" if isinstance(e.op, ast.And) else "$or", self.expr(v), out if out[0] != "{" else "(%s)" % out)
        return out

    def x_UnaryOp(self, e):
        if isinstance(e.op, ast.Not):
            return self.truth(e)
        if isinstance(e.op, ast.USub):
            return "-" + self.wrapped(self.expr(e.operand))
        if isinstance(e.op, ast.UAdd):
            return self.expr(e.operand)
        self.fail(e, "operator")

    def x_BinOp(self, e):
        a, b, op = e.left, e.right, e.op
        if isinstance(op, ast.Mod) and isinstance(a, ast.Constant) and isinstance(a.value, str):
            return self.format(a, b)
        x, y = self.expr(a), self.expr(b)
        return self.binary(op, x, y, self.number(a), self.number(b), any(isinstance(v, ast.Constant) and isinstance(v.value, str) for v in (a, b)), e)

    def format(self, a, b):
        if isinstance(b, ast.Tuple):
            return "$fmt(%s, %s)" % (self.expr(a), self.expr(b))
        return "$fmt1(%s, %s)" % (self.expr(a), self.expr(b))

    def binary(self, op, x, y, nx, ny, text, node):
        k = type(op).__name__
        if k == "Add":
            return "(%s + %s)" % (x, y) if nx or ny or text else "$add(%s, %s)" % (x, y)
        if k == "Sub":
            return "(%s - %s)" % (x, y) if nx or ny else "$sub(%s, %s)" % (x, y)
        if k == "Mult":
            return "(%s * %s)" % (x, y) if nx and ny else "$mul(%s, %s)" % (x, y)
        if k == "Div":
            return "(%s / %s)" % (x, y)
        if k == "FloorDiv":
            return "Math.floor(%s / %s)" % (x, y)
        if k == "Mod":
            return ("$modn" if nx else "$mod") + "(%s, %s)" % (x, y)
        if k == "Pow":
            return "Math.pow(%s, %s)" % (x, y)
        if k in ("LShift", "RShift"):
            return "(%s %s %s)" % (x, "<<" if k == "LShift" else ">>", y)
        if k in ("BitAnd", "BitOr", "BitXor"):
            sign = {"BitAnd": "&", "BitOr": "|", "BitXor": "^"}[k]
            return "(%s %s %s)" % (x, sign, y) if nx or ny else "$bits(%s, %s, %s)" % (js(sign), x, y)
        self.fail(node, "operator")

    def x_Compare(self, e):
        parts, left = [], e.left
        if len(e.ops) > 1 and not all(isinstance(c, (ast.Name, ast.Constant, ast.Attribute)) for c in e.comparators[:-1]):
            # a middle that should be worked out only once
            if len(e.ops) != 2:
                self.fail(e, "long comparison")
            t = self.temp()
            self.scope.names.add(t)
            if self.number(e.comparators[0]):
                self.scope.numbers.add(t)
            mid = ast.Name(id=t, ctx=ast.Load())
            a = self.comparison(e.ops[0], e.left, mid)
            b = self.comparison(e.ops[1], mid, e.comparators[1])
            return "((%s) => %s && %s)(%s)" % (t, a, b, self.expr(e.comparators[0]))
        for op, right in zip(e.ops, e.comparators):
            parts.append(self.comparison(op, left, right))
            left = right
        return parts[0] if len(parts) == 1 else "(" + " && ".join(parts) + ")"

    def comparison(self, op, a, b):
        k = type(op).__name__
        if k in ("In", "NotIn"):
            if isinstance(b, (ast.Tuple, ast.List)) and isinstance(a, ast.Name) and b.elts and all(isinstance(v, ast.Constant) and isinstance(v.value, (str, int)) for v in b.elts):
                x = self.expr(a)
                out = "(" + " || ".join("%s === %s" % (x, self.expr(v)) for v in b.elts) + ")"
            else:
                out = "$in(%s, %s)" % (self.expr(a), self.expr(b))
            return out if k == "In" else "!" + out
        x, y = self.expr(a), self.expr(b)
        if k in ("Is", "IsNot"):
            sign = "==" if k == "Is" else "!="
            if "null" in (x, y):
                return "(%s %s %s)" % (x, sign, y)
            return "(%s %s= %s)" % (x, sign, y)
        plain = self.number(a) or self.number(b)
        if k in ("Eq", "NotEq"):
            if plain or any(isinstance(v, ast.Constant) and isinstance(v.value, str) for v in (a, b)):
                return "(%s %s %s)" % (x, "===" if k == "Eq" else "!==", y)
            return ("" if k == "Eq" else "!") + "$eq(%s, %s)" % (x, y)
        sign = {"Lt": "<", "LtE": "<=", "Gt": ">", "GtE": ">="}[k]
        if plain:
            return "(%s %s %s)" % (x, sign, y)
        return "%s(%s, %s)" % ({"Lt": "$lt", "LtE": "$le", "Gt": "$gt", "GtE": "$ge"}[k], x, y)

    def x_Attribute(self, e):
        v = self.expr(e.value)
        if (e.attr in self.methods or e.attr in ("append", "get", "index") and ast.unparse(e.value) != "self") and not (isinstance(e.value, ast.Name) and e.value.id in self.imported):
            return "$attr(%s, %s)" % (v, js(e.attr))
        return "%s.%s" % (self.object(v), e.attr)

    @staticmethod
    def object(s):
        return "(%s)" % s if re.match(r"-|\d", s) or s.startswith("new ") else s

    def x_Subscript(self, e):
        o = self.expr(e.value)
        if isinstance(e.slice, ast.Slice):
            return "$slice(%s%s)" % (o, self.slice(e.slice))
        return "$get(%s, %s)" % (o, self.expr(e.slice))

    def slice(self, s):
        parts = [self.expr(v) if v else "null" for v in (s.lower, s.upper, s.step)]
        while parts and parts[-1] == "null":
            parts.pop()
        return "".join(", " + p for p in parts)

    def x_Lambda(self, e):
        old, self.scope = self.scope, Scope(self.scope, [a.arg for a in e.args.args])
        body = self.expr(e.body)
        self.scope = old
        params = self.params(e.args)
        fn = "(%s) => %s" % (params, "(%s)" % body if body.startswith("{") else body)
        # defaults are worked out when the lambda is made: lambda k=k: ...
        clash = [a.arg for a, d in zip(e.args.args[len(e.args.args) - len(e.args.defaults):], e.args.defaults)
                 if any(isinstance(n, ast.Name) for n in ast.walk(d))]
        if clash:
            made = ["$%s" % c for c in clash]
            values = [self.expr(d) for a, d in zip(e.args.args[len(e.args.args) - len(e.args.defaults):], e.args.defaults) if a.arg in clash]
            for c, m, v in zip(clash, made, values):
                fn = fn.replace("%s = %s" % (name(c), v), "%s = %s" % (name(c), m), 1)
            return "((%s) => (%s))(%s)" % (", ".join(made), fn, ", ".join(values))
        return "(%s)" % fn

    def params(self, args, skip=0):
        plain = args.args[skip:]
        n = len(plain) - len(args.defaults)
        out = []
        for i, a in enumerate(plain):
            out.append(name(a.arg) + (" = " + self.expr(args.defaults[i - n]) if i >= n else ""))
        if args.vararg:
            out.append("..." + name(args.vararg.arg))
        if args.kwarg and not args.vararg:
            out.append(name(args.kwarg.arg) + " = new $D()")
        return ", ".join(out)

    # Comprehensions: a function with loops in it, called at once.

    def comprehension(self, e, start, add, end):
        """add() gives the statement for each item, once the scope is set."""
        first = self.expr(e.generators[0].iter)
        names = []
        for g in e.generators:
            targets(g.target, names)
        old, loops, self.loops = self.scope, self.loops, []
        self.scope = Scope(old, names, {g.target.id for g in e.generators if isinstance(g.target, ast.Name) and self.is_range(g.iter)}, "comprehension")
        it = self.temp()
        ranged = self.is_range(e.generators[0].iter)

        def write():
            self.depth += 1
            if start:
                self.put(start)
            self.put("let %s;" % ", ".join(name(n) for n in dict.fromkeys(names)))
            self.generators(e.generators, 0, None if ranged else it, add)
            if end:
                self.put(end)
            self.depth -= 1
        # range()'s ends may use a name the loop then hides, so it is only
        # written out as a counting loop when they don't
        if ranged and any(isinstance(n, ast.Name) and n.id in names for a in e.generators[0].iter.args for n in ast.walk(a)):
            ranged = False
        body = self.captured(write)
        self.scope, self.loops = old, loops
        if ranged:
            return "(() => {\n%s\n%s})()" % (body, "  " * self.depth)
        return "((%s) => {\n%s\n%s})(%s)" % (it, body, "  " * self.depth, first)

    def generators(self, gens, i, it, add):
        g = gens[i]
        closes = self.open_loop(g.target, g.iter, it)
        self.depth += 1
        for c in g.ifs:
            self.put("if (!%s) continue;" % self.wrapped(self.truth(c)))
        if i + 1 < len(gens):
            self.generators(gens, i + 1, None, add)
        else:
            self.put(add())
        self.depth -= 1
        self.put(closes)

    def x_ListComp(self, e):
        return self.comprehension(e, "const $r = [];", lambda: "$r.push(%s);" % self.expr(e.elt), "return $r;")

    x_GeneratorExp = x_ListComp

    def x_SetComp(self, e):
        return self.comprehension(e, "const $r = new $S();", lambda: "$r.add(%s);" % self.expr(e.elt), "return $r;")

    def x_DictComp(self, e):
        return self.comprehension(e, "const $r = new $D();", lambda: "$r.set(%s, %s);" % (self.expr(e.key), self.expr(e.value)), "return $r;")

    # Calls.

    def x_Call(self, e):
        f = e.func
        if isinstance(f, ast.Name) and not self.scope.known(f.id):
            return self.builtin(e, f.id)
        if isinstance(f, ast.Attribute):
            if isinstance(f.value, ast.Call) and isinstance(f.value.func, ast.Name) and f.value.func.id == "super":
                s = self.scope
                while s and not s.self_name:
                    s = s.parent
                return "$super(%s, %s).call(%s)" % (name(self.klass), js(f.attr), ", ".join([name(s.self_name)] + self.args(e)))
            if f.attr in NATIVE and not (isinstance(f.value, ast.Name) and f.value.id in self.imported):
                o = self.expr(f.value)
                if f.attr == "sort":
                    return "$n.sort(%s, %s)" % (o, self.sort_args(e))
                if not e.keywords:
                    return "$n.%s(%s)" % (f.attr, ", ".join([o] + self.args(e)))
            if isinstance(f.value, ast.Name) and f.value.id in ("str", "dict") and not self.scope.known(f.value.id):
                return "$b.%s_%s(%s)" % (f.value.id, f.attr, ", ".join(self.args(e)))
            o = self.object(self.expr(f.value))
            if e.keywords:
                if f.attr in ("update",):       # a dictionary's
                    return "%s.update(%s)" % (o, self.dict_call(e))
                t = self.temp()
                return "((%s) => $K(%s.%s, %s, %s))(%s)" % (t, t, f.attr, t, self.kw_args(e), o) if not re.fullmatch(r"[\w$.]+", o) \
                    else "$K(%s.%s, %s, %s)" % (o, f.attr, o, self.kw_args(e))
            return "%s.%s(%s)" % (o, f.attr, ", ".join(self.args(e)))
        fn = self.expr(f)
        if e.keywords:
            return "$K(%s, null, %s)" % (fn, self.kw_args(e))
        return "%s(%s)" % (fn if re.fullmatch(r"[\w$.]+(\(.*\))?", fn, re.S) else "(%s)" % fn, ", ".join(self.args(e)))

    def args(self, e):
        return ["..." + self.expr(a.value) if isinstance(a, ast.Starred) else self.expr(a) for a in e.args]

    def kw_args(self, e):
        plain = ", ".join("%s: %s" % (k.arg, self.expr(k.value)) for k in e.keywords if k.arg)
        rest = [self.expr(k.value) for k in e.keywords if not k.arg]
        return "[%s], {%s}%s" % (", ".join(self.args(e)), plain, "".join(", " + r for r in rest))

    def kw(self, e, *names):
        got = {k.arg: k.value for k in e.keywords}
        for k in got:
            if k not in names:
                self.fail(e, "doesn't know %s=" % k)
        return [self.expr(got[n]) if n in got else "null" for n in names]

    def sort_args(self, e):
        return ", ".join(self.kw(e, "key", "reverse"))

    def dict_call(self, e):
        """dict(base, a=1, **more)."""
        bits = [self.expr(a) for a in e.args]
        plain = []

        def flush():
            if plain:
                bits.append("$d([%s])" % ", ".join(plain))
                plain.clear()
        for k in e.keywords:
            if k.arg:
                plain.append("%s, %s" % (js(k.arg), self.expr(k.value)))
            else:
                flush()
                bits.append(self.expr(k.value))
        flush()
        return ", ".join(bits)

    def scan(self, e, start, add, end):
        """any(), all() and sum() over a comprehension, with no list made."""
        return self.comprehension(e, start, add, end)

    def builtin(self, e, f):
        a = e.args
        gen = len(a) >= 1 and isinstance(a[0], (ast.GeneratorExp, ast.ListComp))
        if f == "dict":
            if not a and len(e.keywords) and all(k.arg for k in e.keywords):
                return self.dict_call(e)
            return "$dict(%s)" % self.dict_call(e)
        if f == "any" and gen:
            return self.scan(a[0], None, lambda: "if (%s) return true;" % self.truth(a[0].elt), "return false;")
        if f == "all" and gen:
            return self.scan(a[0], None, lambda: "if (!%s) return false;" % self.wrapped(self.truth(a[0].elt)), "return true;")
        if f == "next" and gen:
            return self.scan(a[0], None, lambda: "return %s;" % self.expr(a[0].elt), "return %s;" % (self.expr(a[1]) if len(a) > 1 else "$stop()"))
        if f in ("sorted", "min", "max"):
            if f == "sorted":
                return "$b.sorted(%s, %s)" % (self.expr(a[0]), self.sort_args(e))
            if len(a) > 1:
                if all(self.number(v) for v in a):
                    return "Math.%s(%s)" % (f, ", ".join(self.args(e)))
                if e.keywords:
                    self.fail(e, "key= with several values")
                if len(a) == 2 and not any(isinstance(v, ast.Starred) for v in a):
                    return "$%s2(%s)" % (f, ", ".join(self.args(e)))
                return "$b.%s([%s])" % (f, ", ".join(self.args(e)))
            if isinstance(a[0], ast.Starred):
                self.fail(e, "starred")
            args = [self.expr(a[0])] + (self.kw(e, "key", "default") if e.keywords else [])
            return "$b.%s(%s)" % (f, ", ".join(args))
        if f == "isinstance":
            kinds = [n.id if isinstance(n, ast.Name) else n.attr for n in (a[1].elts if isinstance(a[1], ast.Tuple) else [a[1]])]
            tests = []
            x = self.expr(a[0])
            for n in kinds:
                tests.append({"str": 'typeof %s === "string"', "list": "Array.isArray(%s)", "tuple": "Array.isArray(%s)", "dict": "(%s instanceof $D)",
                              "int": "$isint(%s)", "float": 'typeof %s === "number"'}.get(n, "$isa(%%s, %s)" % name(n)) % x)
            return tests[0] if len(tests) == 1 else "(%s)" % " || ".join(dict.fromkeys(tests))
        if f == "getattr":
            return "$getattr(%s)" % ", ".join(self.args(e))
        if f == "setattr":
            return "$setattr(%s)" % ", ".join(self.args(e))
        if f == "int" and len(a) == 1 and self.number(a[0]):
            return "Math.trunc(%s)" % self.expr(a[0])
        if f == "abs" and self.number(a[0]):
            return "Math.abs(%s)" % self.expr(a[0])
        if f == "bool":
            return "$T(%s)" % self.expr(a[0]) if not self.boolean(a[0]) else self.expr(a[0])
        if f in ("set", "frozenset"):
            return "new $S(%s)" % ", ".join(self.args(e))
        if f == "enumerate":
            return "$b.enumerate(%s)" % ", ".join(self.args(e) + [self.expr(k.value) for k in e.keywords])
        if f in ("len", "int", "float", "str", "list", "tuple", "range", "zip", "reversed", "sum", "any", "all", "abs", "round", "repr", "bytes",
                 "bytearray", "id", "hasattr", "ord", "chr", "map", "divmod"):
            if e.keywords:
                self.fail(e, "keywords")
            return "$b.%s(%s)" % (f, ", ".join(self.args(e)))
        if f.endswith("Error"):
            return "$err(%s)" % ", ".join([js(f)] + self.args(e))
        self.fail(e, "doesn't know %s()" % f)

    # --------------------------------------------------------- statements

    def statement(self, s):
        fn = getattr(self, "s_" + type(s).__name__, None)
        if not fn:
            self.fail(s, "can't port this")
        fn(s)

    def s_Expr(self, s):
        if isinstance(s.value, ast.Constant):
            return
        x = self.expr(s.value)
        self.put((";" if x[0] in "([" else "") + x + ";")

    def s_Pass(self, s):
        pass

    def s_Global(self, s):
        pass

    s_Nonlocal = s_Global

    def s_Return(self, s):
        self.put("return %s;" % (self.expr(s.value) if s.value else "null"))

    def s_Raise(self, s):
        self.put("throw %s;" % (self.expr(s.exc) if isinstance(s.exc, ast.Call) else self.expr(ast.Call(s.exc, [], [])) if s.exc else "$e"))

    def s_Continue(self, s):
        self.put("continue;")

    def s_Break(self, s):
        flag = self.loops[-1]
        self.put("{ %s = true; break; }" % flag if flag else "break;")

    def s_If(self, s):
        word = "if"
        while True:
            self.put("%s (%s) {" % (word, self.truth(s.test)))
            self.block(s.body)
            if len(s.orelse) == 1 and isinstance(s.orelse[0], ast.If):
                s, word = s.orelse[0], "} else if"
                continue
            break
        if s.orelse:
            self.put("} else {")
            self.block(s.orelse)
        self.put("}")

    def s_While(self, s):
        if s.orelse:
            self.fail(s, "while ... else")
        self.put("while (%s) {" % self.truth(s.test))
        self.loops.append(None)
        self.block(s.body)
        self.loops.pop()
        self.put("}")

    def is_range(self, it):
        return isinstance(it, ast.Call) and isinstance(it.func, ast.Name) and it.func.id == "range" and not self.scope.known("range") \
            and not any(isinstance(a, ast.Starred) for a in it.args) and (len(it.args) < 3 or self.step(it.args[2]) is not None)

    @staticmethod
    def step(e):
        try:
            return ast.literal_eval(e)
        except ValueError:
            return None

    def open_loop(self, target, it, ready=None):
        """Write a loop's first line; ready is a name that holds what it goes
        over already.  Returns its last line."""
        t = self.temp()
        if self.is_range(it) and ready is None and isinstance(target, ast.Name):
            a = [self.expr(v) for v in it.args]
            lo, hi, st = ("0", a[0], 1) if len(a) == 1 else (a[0], a[1], self.step(it.args[2]) if len(a) == 3 else 1)
            self.put("for (let %s = %s, %se = %s; %s %s %se; %s) {" % (t, lo, t, hi, t, "<" if st > 0 else ">", t, "%s += %d" % (t, st)))
            self.put("  %s = %s;" % (name(target.id), t))
            return "}"
        if ready is None and isinstance(it, ast.Call) and isinstance(it.func, ast.Name) and it.func.id == "enumerate" and isinstance(target, ast.Tuple) \
                and isinstance(target.elts[0], ast.Name) and not it.keywords:
            self.put("{ let %sn = %s; for (const %s of %s) {" % (t, self.expr(it.args[1]) if len(it.args) > 1 else "0", t, self.expr(it.args[0])))
            self.put("  %s = %sn++;" % (name(target.elts[0].id), t))
            self.depth += 1
            self.unpack(target.elts[1], t)
            self.depth -= 1
            return "} }"
        self.put("for (const %s of %s) {" % (t, ready or self.expr(it)))
        self.depth += 1
        self.unpack(target, t)
        self.depth -= 1
        return "}"

    def s_For(self, s):
        flag = self.temp() if s.orelse else None
        if flag:
            self.put("{ let %s = false;" % flag)
        closes = self.open_loop(s.target, s.iter)
        self.loops.append(flag)
        self.block(s.body)
        self.loops.pop()
        self.put(closes)
        if flag:
            self.put("if (!%s) {" % flag)
            self.block(s.orelse)
            self.put("} }")

    def unpack(self, target, value):
        """Assign value (a simple expression) to a target."""
        if isinstance(target, (ast.Tuple, ast.List)):
            t = self.temp()
            self.put("const %s = $u(%s);" % (t, value))
            value = t
            n = len(target.elts)
            for i, e in enumerate(target.elts):
                if isinstance(e, ast.Starred):
                    if i != n - 1:
                        self.fail(target, "a star in the middle")
                    self.unpack(e.value, "%s.slice(%d)" % (value, i))
                else:
                    self.unpack(e, "%s[%d]" % (value, i))
        elif isinstance(target, ast.Name):
            self.put("%s = %s;" % (name(target.id), value))
        elif isinstance(target, ast.Attribute):
            self.put("%s.%s = %s;" % (self.object(self.expr(target.value)), target.attr, value))
        elif isinstance(target, ast.Subscript):
            o = self.expr(target.value)
            if isinstance(target.slice, ast.Slice):
                parts = [self.expr(v) if v else "null" for v in (target.slice.lower, target.slice.upper, target.slice.step)]
                self.put("$put(%s, %s, %s);" % (o, ", ".join(parts), value))
            else:
                self.put("$set(%s, %s, %s);" % (o, self.expr(target.slice), value))
        else:
            self.fail(target, "can't assign to this")

    def s_Assign(self, s):
        v = s.value
        t = s.targets[0]
        if len(s.targets) == 1 and isinstance(t, ast.Tuple) and isinstance(v, ast.Tuple) and len(t.elts) == len(v.elts) \
                and not any(isinstance(x, ast.Starred) for x in t.elts + v.elts):
            names = [self.temp() for _ in v.elts]
            self.put("{ const %s;" % ", ".join("%s = %s" % (n, self.expr(x)) for n, x in zip(names, v.elts)))
            self.depth += 1
            for x, n in zip(t.elts, names):
                self.unpack(x, n)
            self.depth -= 1
            self.put("}")
            return
        # a copy from one picture's bytes to another's: no need of one between
        if isinstance(v, ast.Subscript) and isinstance(v.slice, ast.Slice) and isinstance(t, ast.Subscript) and isinstance(t.slice, ast.Slice) \
                and not v.slice.step and not t.slice.step:
            x = "$view(%s%s)" % (self.expr(v.value), self.slice(v.slice))
        else:
            x = self.expr(v)
        if len(s.targets) == 1 and not isinstance(t, ast.Tuple):
            self.unpack(t, x)
            return
        self.put("{")
        self.depth += 1
        n = self.temp()
        self.put("const %s = %s;" % (n, x))
        for t in s.targets:
            self.unpack(t, n)
        self.depth -= 1
        self.put("}")

    def s_AugAssign(self, s):
        t, x = s.target, self.expr(s.value)
        number = self.number(s.value)

        def combine(old, known):
            if isinstance(s.op, ast.Add) and not number and not known:
                return "$iadd(%s, %s)" % (old, x)
            if isinstance(s.op, (ast.BitAnd, ast.BitOr, ast.BitXor)) and not number:
                return "$bits(%s, %s, %s)" % (js({"BitAnd": "&=", "BitOr": "|=", "BitXor": "^="}[type(s.op).__name__]), old, x)
            return self.binary(s.op, old, x, known, number, False, s)
        if isinstance(t, ast.Name):
            self.put("%s = %s;" % (name(t.id), combine(name(t.id), self.scope.number(t.id))))
        elif isinstance(t, ast.Attribute):
            o = self.expr(t.value)
            if re.fullmatch(r"[\w$.]+", o):
                self.put("%s.%s = %s;" % (o, t.attr, combine("%s.%s" % (o, t.attr), False)))
            else:
                n = self.temp()
                self.put("{ const %s = %s; %s.%s = %s; }" % (n, o, n, t.attr, combine("%s.%s" % (n, t.attr), False)))
        else:
            n, k = self.temp(), self.temp()
            self.put("{ const %s = %s, %s = %s; $set(%s, %s, %s); }" % (n, self.expr(t.value), k, self.expr(t.slice), n, k, combine("$get(%s, %s)" % (n, k), False)))

    def s_Delete(self, s):
        for t in s.targets:
            if not isinstance(t, ast.Subscript):
                self.fail(s, "del")
            if isinstance(t.slice, ast.Slice):
                self.put("$dels(%s%s);" % (self.expr(t.value), self.slice(t.slice)))
            else:
                self.put("$del(%s, %s);" % (self.expr(t.value), self.expr(t.slice)))

    def s_Try(self, s):
        if any("tkinter" in ast.unparse(x) for x in s.body):
            return
        if s.orelse or len(s.handlers) > 1:
            self.fail(s, "try")
        self.put("try {")
        self.block(s.body)
        for h in s.handlers:
            kinds = [ast.unparse(k) for k in (h.type.elts if isinstance(h.type, ast.Tuple) else [h.type])]
            self.put("} catch ($e) {")
            self.depth += 1
            self.put("if (!$caught($e, %s)) throw $e;" % js(kinds))
            if h.name:
                self.put("%s = $e;" % name(h.name))
            self.depth -= 1
            self.block(h.body)
        if s.finalbody:
            self.put("} finally {")
            self.block(s.finalbody)
        self.put("}")

    def s_With(self, s):
        # only files, which say themselves when they're finished with
        i = s.items[0]
        if len(s.items) != 1 or not ast.unparse(i.context_expr).startswith("open("):
            self.fail(s, "with")
        self.put("%s = $open(%s);" % (name(i.optional_vars.id), ", ".join(self.args(i.context_expr))))
        for x in s.body:
            self.statement(x)
        self.put("%s.close();" % name(i.optional_vars.id))

    def s_Import(self, s):
        for a in s.names:
            if a.name in ("sys", "tkinter") or (self.module not in ENGINE and a.name == "os"):
                continue
            self.imported.add(a.asname or a.name)
            if a.name == "grognard" or a.name in MODULES:
                self.put("%s = $req(%s);" % (name(a.asname or a.name), js(a.name)))
            elif self.module != "sound":
                self.fail(s, "import")

    def s_ImportFrom(self, s):
        if s.level == 0 and not s.module.startswith("grognard"):
            self.fail(s, "import")
        package = (s.module or "") if s.level else s.module[len("grognard"):].lstrip(".")
        for a in s.names:
            n = name(a.asname or a.name)
            if not package and a.name in ENGINE:
                self.imported.add(a.asname or a.name)
                self.put("%s = $req(%s);" % (n, js(a.name)))
            else:
                self.put("%s = $req(%s).%s;" % (n, js(package or "grognard"), a.name))

    # ------------------------------------------------ functions, classes

    def numbers_in(self, body, names, params):
        """Which of a function's names only ever hold numbers."""
        found = {n: [] for n in names if n not in params}
        for n in own_nodes(body):
            if isinstance(n, ast.Assign):
                for t in n.targets:
                    if isinstance(t, ast.Name):
                        found.get(t.id, []).append(n.value)
                    elif isinstance(t, ast.Tuple) and isinstance(n.value, ast.Tuple) and len(t.elts) == len(n.value.elts):
                        for a, b in zip(t.elts, n.value.elts):
                            for x in targets(a, []):
                                found.get(x, []).append(b if isinstance(a, ast.Name) else None)
                    else:
                        for x in targets(t, []):
                            found.get(x, []).append(None)
            elif isinstance(n, ast.AugAssign) and isinstance(n.target, ast.Name):
                found.get(n.target.id, []).append(ast.BinOp(n.target, n.op, n.value))
            elif isinstance(n, ast.For):
                it = n.iter.func.id if isinstance(n.iter, ast.Call) and isinstance(n.iter.func, ast.Name) else ""
                for i, t in enumerate(n.target.elts if isinstance(n.target, ast.Tuple) else [n.target]):
                    for x in targets(t, []):
                        ok = it == "range" or (it == "enumerate" and i == 0 and isinstance(n.target, ast.Tuple))
                        found.get(x, []).append(ast.Constant(0) if ok else None)
            elif not isinstance(n, (ast.Name, ast.Constant)):
                for x in bound([n])[0] if isinstance(n, (ast.FunctionDef, ast.ClassDef, ast.Import, ast.ImportFrom, ast.With, ast.ExceptHandler)) else []:
                    found.get(x, []).append(None)
        old = self.scope
        numbers = {n for n, vs in found.items() if vs}
        while True:         # suppose they all are, and strike out those that can't be
            self.scope = Scope(old, list(names) + list(params), numbers)
            bad = {n for n in numbers if not all(v is not None and self.number(v) for v in found[n])}
            if not bad:
                break
            numbers = numbers - bad
        self.scope = old
        return numbers

    def function(self, s, method=False):
        """A def as a JavaScript function expression."""
        args = s.args
        skip = 1 if method else 0
        params = [a.arg for a in args.args] + ([args.vararg.arg] if args.vararg else []) + ([args.kwarg.arg] if args.kwarg else []) + [a.arg for a in args.kwonlyargs]
        names, _ = bound(s.body)
        names = [n for n in names if n not in params]
        heads = self.params(args, skip)
        numbers = self.numbers_in(s.body, names, params)
        old, loops, self.loops = self.scope, self.loops, []
        self.scope = Scope(old, names + params, numbers)
        if method:
            self.scope.self_name = args.args[0].arg

        def write():
            self.depth += 1
            if method:
                self.put("const %s = this;" % name(args.args[0].arg))
            if args.vararg and args.kwarg:      # (the last of them is what came by name)
                self.put("const %s = $rest(%s);" % (name(args.kwarg.arg), name(args.vararg.arg)))
            for a, d in zip(args.kwonlyargs, args.kw_defaults):
                self.put("const %s = %s;" % (name(a.arg), self.expr(d)))
            if names:
                self.put("let %s;" % ", ".join(name(n) for n in names))
            for x in s.body:
                self.statement(x)
            if not isinstance(s.body[-1], (ast.Return, ast.Raise)):
                self.put("return null;")
            self.depth -= 1
        body = self.captured(write)
        self.scope, self.loops = old, loops
        fn = "%s {\n%s\n%s}" % ("function (%s)" % heads if method else "(%s) =>" % heads, body, "  " * self.depth)
        if s.name in self.called or s.name == "__init__" or args.kwarg:
            fn = "$f(%s, %s%s)" % (fn, js([a.arg for a in args.args[skip:]]), ', "last"' if args.kwarg and args.vararg else ", true" if args.kwarg else "")
        return fn

    def decorated(self, s, value):
        for d in reversed(s.decorator_list):
            value = "%s(%s)" % (self.expr(d), value)
        return value

    def s_FunctionDef(self, s):
        hand = BY_HAND.get((self.module, s.name))
        self.put("%s = %s;" % (name(s.name), hand or self.decorated(s, self.function(s))))

    def s_ClassDef(self, s):
        old, self.klass = getattr(self, "klass", None), s.name
        bases = [self.expr(b) if ast.unparse(b) != "dict" else "$D" for b in s.bases]
        self.put("%s = $class(%s, %s, {" % (name(s.name), js(s.name), bases[0] if bases else "null"))
        self.depth += 1
        after = []
        for x in s.body:
            if isinstance(x, ast.FunctionDef):
                kinds = [ast.unparse(d) for d in x.decorator_list]
                if kinds == ["property"]:
                    self.put("get %s() %s," % (x.name, self.function(x, True)[len("function () "):]))
                elif kinds == ["classmethod"]:
                    after.append((x.name, self.function(x, True)))
                elif kinds == ["staticmethod"]:
                    self.put("%s: $static(%s)," % (x.name, self.function(x)))
                elif kinds:
                    self.fail(x, "decorator")
                else:
                    self.put("%s: %s," % (x.name, self.function(x, True)))
            elif isinstance(x, ast.Assign) and isinstance(x.targets[0], ast.Name):
                if x.targets[0].id != "__slots__":
                    self.put("%s: %s," % (x.targets[0].id, self.expr(x.value)))
            elif not isinstance(x, (ast.Expr, ast.Pass)):
                self.fail(x, "in a class")
        self.depth -= 1
        self.put("});")
        for n, fn in after:
            self.put("%s.%s = %s;" % (name(s.name), n, fn))
        if s.decorator_list:
            self.put("%s = %s;" % (name(s.name), self.decorated(s, name(s.name))))
        self.klass = old

    # ------------------------------------------------------- the module

    def run(self):
        skip = SKIP.get(self.module, set())
        body = []
        for s in self.tree.body:
            text = ast.unparse(s)
            if getattr(s, "name", None) in skip or (isinstance(s, ast.Assign) and any(n in skip or n.startswith("__") for t in s.targets for n in targets(t, []))):
                continue
            if isinstance(s, ast.If) and "__main__" in text or text.startswith("sys.path"):
                continue
            body.append(s)
        names, _ = bound(body)
        self.imported = set()
        self.scope = Scope(None, names, kind="module")
        numbers = self.numbers_in(body, names, ())
        # (a function might set one through global)
        for n in ast.walk(self.tree):
            if isinstance(n, ast.Global):
                numbers -= set(n.names)
        self.scope = Scope(None, names, numbers, "module")
        self.put("let %s;" % ", ".join(name(n) for n in names))
        for s in body:
            self.statement(s)
            now = []
            if isinstance(s, ast.Assign):
                for t in s.targets:
                    targets(t, now)
            elif isinstance(s, (ast.FunctionDef, ast.ClassDef)):
                now = [s.name]
            elif isinstance(s, (ast.Import, ast.ImportFrom)):
                now = bound([s])[0]
            for n in now:
                self.put("$M.%s = %s;" % (n, name(n)))
        return "\n".join(self.lines)


HEAD = "// Written by tools/port_grognard.py from the Python game%s: change that instead.\n"
IMPORTS = "import { $D, $K, $S, $T, $add, $and, $attr, $b, $bits, $bytes, $caught, $class, $d, $del, $dels, $dict, $eq, $err, $f, $fmt, $fmt1, $format, $ge, $get, " \
    "$getattr, $gt, $hsh, $iadd, $in, $isa, $isint, $le, $lt, $max2, $min2, $mod, $modn, $mul, $n, $open, $or, $put, $rest, $set, $setattr, $slice, $static, $stop, " \
    "$sub, $super, $u, $view } from \"%s\";\n"


def imports(text, where):
    """Only the helpers the text uses."""
    used = [n for n in re.findall(r"\$\w+", IMPORTS) if re.search(re.escape(n) + r"(?![\w$])", text)]
    return "import { %s } from \"%s\";\n" % (", ".join(used), where)


def survey(trees):
    """The names of every method, and of whatever is called with keywords."""
    methods, called = set(), set()
    for t in trees:
        for n in ast.walk(t):
            if isinstance(n, ast.ClassDef):
                for x in n.body:
                    if isinstance(x, ast.FunctionDef) and "property" not in [ast.unparse(d) for d in x.decorator_list]:
                        methods.add(x.name)
            if isinstance(n, ast.Call) and n.keywords:
                called.add(n.func.attr if isinstance(n.func, ast.Attribute) else getattr(n.func, "id", ""))
    # a dictionary's methods handed about: key=d.get
    return methods | {"get", "append", "add"}, called


def games(src):
    """The games, in the README's order: [(group, id)]."""
    out, group = [], None
    with open(os.path.join(src, "README.md"), encoding="utf-8") as fh:
        text = fh.read()
    heads = {"Historical battles": "Historical Battles", "Hypothetical battles": "Hypothetical Battles", "Science fiction": "Science Fiction", "Fantasy": "Fantasy"}
    where = {}
    for line in text.split("\n"):
        if line.startswith("## "):
            group = heads.get(line[3:].strip())
        elif line.startswith("### ") and group:
            where[re.split(r"[:]", line[4:])[0].strip()] = group
    found = [f for f in sorted(os.listdir(src)) if os.path.isfile(os.path.join(src, f)) and "." not in f and f != "LICENSE"]
    order = re.findall(r"^\./(\w+)$", text, re.M)
    for f in dict.fromkeys(order + found):
        with open(os.path.join(src, f), encoding="utf-8") as fh:
            if "grognard.run(" in fh.read():
                out.append(f)
    return out, where


def load(src, game):
    loader = importlib.machinery.SourceFileLoader(game, os.path.join(src, game))
    mod = importlib.util.module_from_spec(importlib.util.spec_from_loader(game, loader))
    sys.dont_write_bytecode = True
    loader.exec_module(mod)
    return mod


def png(w, h, px):
    """A picture (r, g, b or None for clear) as a data address."""
    raw = b"".join(b"\0" + b"".join(bytes(p) + b"\xff" if p else b"\0\0\0\0" for p in px[y * w:(y + 1) * w]) for y in range(h))

    def chunk(tag, data):
        return struct.pack(">I", len(data)) + tag + data + struct.pack(">I", zlib.crc32(tag + data))
    out = b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", struct.pack(">IIBBBBB", w, h, 8, 6, 0, 0, 0)) + chunk(b"IDAT", zlib.compress(raw, 9)) + chunk(b"IEND", b"")
    return "data:image/png;base64," + base64.b64encode(out).decode()


def main(src):
    src = os.path.abspath(src)
    os.makedirs(os.path.join(OUT, "games"), exist_ok=True)
    names, groups = games(src)
    trees = {}
    for m in ENGINE:
        with open(os.path.join(src, "grognard", m + ".py"), encoding="utf-8") as fh:
            trees[m] = ast.parse(fh.read())
    for g in names:
        with open(os.path.join(src, g), encoding="utf-8") as fh:
            trees[g] = ast.parse(fh.read())
    methods, called = survey(trees.values())
    text = "export const modules = {\n"
    for m in ENGINE:
        text += "%s($req, $M) {\n%s\n},\n" % ("grognard" if m == "__init__" else m, Porter(m, trees[m], methods, called).run())
    text += "};\n"
    write("engine.js", HEAD % "s' engine (grognard/)" + imports(text, "./py.js") + text)
    for g in names:
        text = "export default function ($req, $M) {\n%s\n}\n" % Porter(g, trees[g], methods, called).run()
        write("games/%s.js" % g, HEAD % " %s" % g + imports(text, "../py.js") + text)
    # the list of games
    sys.path.insert(0, src)
    import grognard
    rows, titles = [], {}
    for g in names:
        d = load(src, g)
        img = grognard.icon_image(d, 48)
        titles[g] = d.TITLE
        rows.append({"id": g, "title": d.TITLE, "subtitle": getattr(d, "SUBTITLE", ""), "group": group_of(g, d, groups), "turns": d.TURNS,
                     "sides": [next(s["name"] for s in d.SIDES if s["id"] == i) for i in getattr(d, "ORDER", [s["id"] for s in d.SIDES])],
                     "intro": list(getattr(d, "INTRO", [])), "icon": png(img.w, img.h, img.pixels())})
    order = ["Historical Battles", "Hypothetical Battles", "Science Fiction", "Fantasy"]
    rows.sort(key=lambda r: order.index(r["group"]))
    write("index.js", HEAD % "s" + "export const games = [\n" + "".join("  %s,\n" % js(r) for r in rows) + "];\n")
    for old in os.listdir(os.path.join(OUT, "games")):
        if old[:-3] not in names:
            os.remove(os.path.join(OUT, "games", old))
            print("removed games/" + old)
    print("%d games" % len(names))


def group_of(game, d, groups):
    """Which chapter of the README a game is in, by its title there."""
    def plain(s):
        return re.sub(r"^(the|castle|little|san|wisconsin) |[^a-z ]", "", s.lower().replace("’", "'"))
    for t, g in groups.items():
        if plain(t) == plain(d.TITLE) or plain(t) in plain(d.TITLE) or plain(d.TITLE) in plain(t):
            return g
    sys.exit("The README has no chapter for %s (%s)" % (game, d.TITLE))


def write(path, text):
    with open(os.path.join(OUT, path), "w", encoding="utf-8") as fh:
        fh.write(text)


if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else SOURCE)
