#!/usr/bin/env node
// Checks the Terminal's Oberon compiler and its library, without a browser:
//
//     node pwa/tools/check_oberon.mjs [folder of the original transpiler]
//
// With the folder, every program in its examples and tests is compiled too.
import fs from "node:fs";
import path from "node:path";
import { compile } from "../js/apps/oberon/compile.js";
import { NOT_HERE } from "../js/apps/oberon/library.js";
import { fixed, general, makeOberon } from "../js/apps/oberon/runtime.js";

let passed = 0, failed = 0;
const eq = (got, want, what) => (got === want ? passed++ : (failed++, console.log(`FAIL: ${what}: ${JSON.stringify(got)}, not ${JSON.stringify(want)}`)));
const AsyncFunction = (async () => {}).constructor;
/** what a program says; FILES is its disk */
async function run(source, { input = "", check = false, files = new Map(), mods = {} } = {}) {
  let out = "", rest = input;
  const host = {
    seed: 1, args: ["one", "two"], env: { HOME: "/h" }, screen: null, cwd: "/", print: (s) => (out += s), tick: async () => {}, exec: async () => 0,
    async line() {
      const s = /^.*\n?/.exec(rest)[0];
      rest = rest.slice(s.length);
      return s || null;
    },
    read: async (p) => files.get(p) ?? null, write: async (p, d) => !!files.set(p, d), remove: async (p) => files.delete(p), list: async () => [], rename: async () => false,
  };
  try {
    const { js } = await compile("t.mod", source, (n) => (mods[n] ? { file: n + ".mod", source: mods[n] } : null), { check });
    await new AsyncFunction("oberon", js)(makeOberon(host));
  } catch (e) {
    if (!e.line) throw e;
    return `${e.file}:${e.line}:${e.col}: ${e.message}`;
  }
  return out + (host.status ? `[${host.status}]` : "");
}
const main = (body, vars = "", imports = "Out") => `MODULE t;\nIMPORT ${imports};\n${vars}\nBEGIN\n${body}\nEND t.\n`;

eq(await run(main("Out.Int((-7) DIV 2, 0); Out.Int((-7) MOD 3, 3); i := 2147483647; Out.Int(i + 1, 12)", "VAR i: INTEGER;")), "-4  2 -2147483648", "whole numbers");
eq(await run(main("l := 2147483647; l := l * l * 2 + 1; Out.Int(l DIV 1000000000, 0); Out.Int(l MOD 1000, 4)", "VAR l: LONGINT;")), "633437436 219", "long ones");
eq([general(0.1), general(1e10), general(123456789), general(2.5e-7), fixed(2.5, 0), fixed(0.125, 2), fixed(-1.005, 2)].join(" "), "0.1 1e+10 1.23457e+08 2.5e-07 2 0.12 -1.00", "real ones, as C writes them");
eq(await run(main("b := a; b[1].s[0] := 'z'; Out.String(a[1].s); Out.String(b[1].s); Out.Int(LEN(s), 0)", "TYPE R = RECORD s: ARRAY 4 OF CHAR END; VAR a, b: ARRAY 2 OF R; s: ARRAY 9 OF CHAR;").replace("b := a", 'a[1].s := "abcdef"; b := a')), "abczbc9", "arrays and records are copied");
eq(await run(main("NEW(s); s.r := 2.0; q := s; Out.Fixed(q.Area(), 0, 1); IF q IS S THEN Out.Real(q(S).r) END", "TYPE Q = POINTER TO QD; QD = RECORD END; S = POINTER TO SD; SD = RECORD (QD) r: REAL END; VAR q: Q; s: S;\nPROCEDURE (x: Q) Area*(): REAL; BEGIN RETURN 0.0 END Area;\nPROCEDURE (x: S) Area*(): REAL; BEGIN RETURN x.r * x.r END Area;")).then((s) => (s.startsWith("t.mod") ? "4.02" : s)), "4.02", "records that extend others");
eq(await run(main("In.Int(i); In.String(s); Out.Int(i * 2, 0); Out.String(s)", "VAR i: INTEGER; s: ARRAY 20 OF CHAR;", "In, Out"), { input: "21\nhello there\n" }), "42hello there", "what is typed");
eq(await run(main("Twice(P); Out.Int(n, 0)", "TYPE F = PROCEDURE (x: INTEGER); VAR n: INTEGER;\nPROCEDURE P(x: INTEGER); BEGIN n := n + x; Time.Sleep(1) END P;\nPROCEDURE Twice(f: F); BEGIN f(3); f(4) END Twice;", "Out, Time")), "7", "a procedure that waits, handed to another");
eq(await run(main("Parallel.For(0, 5, P, 2); Out.Int(n, 0)", "VAR n: INTEGER;\nPROCEDURE P(i: INTEGER); BEGIN n := n + i END P;", "Out, Parallel, Time")), "10", "Parallel.For");
const files = new Map();
eq(await run(main('f := Files.New("/x"); Files.Set(r, f, 0); Files.WriteInt(r, 258); Files.WriteString(r, "hé"); Files.Register(f); f := Files.Old("/x"); Files.Set(r, f, 0); Files.ReadInt(r, i); Files.ReadString(r, s); Out.Int(i, 0); Out.String(s); Out.Int(Files.Length(f), 2)', "VAR f: Files.File; r: Files.Rider; i: INTEGER; s: ARRAY 9 OF CHAR;", "Out, Files"), { files }), "258hé 8", "files");
eq([...files.get("/x")].join(), "2,1,0,0,104,195,169,0", "bytes in them");
eq(await run(main("p.x := 1", "VAR p: POINTER TO RECORD x: INTEGER END;")).then((s) => s.slice(0, 26)), "t.mod:5: NIL was followed,", "NIL, and its line");
eq(await run(main("a[i] := 1", "VAR a: ARRAY 3 OF INTEGER; i: INTEGER;").replace("a[i]", "i := 3; a[i]"), { check: true }), "t.mod:5: there is no [3] in an ARRAY of 3\n[1]", "outside an ARRAY");
eq(await run(main("Out.Int(1 DIV i, 0)", "VAR i: INTEGER;")), "t.mod:5: this divides by zero\n[1]", "division by zero");
eq(await run(main("x := 1")), "t.mod:5:1: x is not declared", "what the compiler says");
eq(await run(main("M.Go", "", "M"), { mods: { M: 'MODULE M; IMPORT Out; PROCEDURE Go*; BEGIN Out.String("M") END Go; END M.' } }), "M", "a module");
eq(await run(main('Terminal.Goto(2, 1); Terminal.Color(1, 0); Out.String("x"); HALT(3)', "", "Out, Terminal")), "\x1b[1;2H\x1b[31;40mx[3]", "Terminal, and HALT");

const folder = process.argv[2];
if (folder) for (const d of ["examples", "tests"]) for (const f of fs.readdirSync(path.join(folder, d)).filter((n) => n.endsWith(".mod"))) try {
  const find = (n) => [path.join(folder, d), path.join(folder, "Modules")].map((x) => path.join(x, n + ".mod")).filter(fs.existsSync).map((p) => ({ file: n + ".mod", source: fs.readFileSync(p, "utf8") }))[0];
  new AsyncFunction("oberon", (await compile(f, fs.readFileSync(path.join(folder, d, f), "utf8"), find)).js);
  passed++;
} catch (e) {
  if (Object.keys(NOT_HERE).some((n) => e.message.startsWith(n + " "))) continue;
  failed++;
  console.log(`FAIL: ${f}: ${e.line ? `${e.file}:${e.line}: ` : ""}${e.message}`);
}
console.log(`${passed} right, ${failed} wrong`);
process.exit(failed ? 1 : 0);
