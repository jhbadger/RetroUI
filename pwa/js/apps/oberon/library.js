// What the compiler knows of the modules that runtime.js provides: a heading for each
// procedure, as in Oberon.  In front of a name, ! is for one that may have to wait (for a key,
// for the disk), and ? after its heading says how many arguments are enough.
// ANY takes a BYTE or a CHAR.

const files = `!Old(name: ARRAY OF CHAR): File
!New(name: ARRAY OF CHAR): File
!Register(f: File)
!Close(f: File)
Length(f: File): LONGINT
!Delete(name: ARRAY OF CHAR)
!Rename(old, new: ARRAY OF CHAR)
!Exists(name: ARRAY OF CHAR): BOOLEAN
Set(VAR r: Rider; f: File; pos: LONGINT)
Pos(VAR r: Rider): LONGINT
Base(VAR r: Rider): File
Read(VAR r: Rider; VAR x: ANY)
ReadInt(VAR r: Rider; VAR x: INTEGER)
ReadBool(VAR r: Rider; VAR x: BOOLEAN)
ReadReal(VAR r: Rider; VAR x: REAL)
ReadString(VAR r: Rider; VAR s: ARRAY OF CHAR)
ReadLine(VAR r: Rider; VAR s: ARRAY OF CHAR)
ReadNum(VAR r: Rider; VAR x: INTEGER)
Write(VAR r: Rider; x: ANY)
WriteInt(VAR r: Rider; x: INTEGER)
WriteBool(VAR r: Rider; x: BOOLEAN)
WriteReal(VAR r: Rider; x: REAL)
WriteString(VAR r: Rider; s: ARRAY OF CHAR)
WriteLine(VAR r: Rider; s: ARRAY OF CHAR)
WriteNum(VAR r: Rider; x: INTEGER)`;

const terminal = `Init
!Restore
!Shell(command: ARRAY OF CHAR)
MouseOn
MouseOff
MouseX(): INTEGER
MouseY(): INTEGER
MouseBtn(): INTEGER
Modifiers(): INTEGER
AltChar(): CHAR
Goto(x, y: INTEGER)
ShowCursor
HideCursor
Clear
GetTickCount(): LONGINT
Cols(): INTEGER
Rows(): INTEGER
!KeyPressed(): BOOLEAN
!ReadKey(): CHAR
Color(fg, bg: INTEGER)
Color256(fg, bg: INTEGER)
Reset
Fill(x, y, w, h: INTEGER; ch: CHAR)
HLine(x, y, len: INTEGER; ch: CHAR)
VLine(x, y, len: INTEGER; ch: CHAR)
Box(x, y, w, h: INTEGER)
Sprite(x, y: INTEGER; s: ARRAY OF CHAR; color: INTEGER)
InvalidateBuf
ClearBuf
FillBuf(color: INTEGER)
Plot(x, y, color: INTEGER)
!Flush
Circle(x, y, r, color: INTEGER)
FillCircle(x, y, r, color: INTEGER)
Line(x0, y0, x1, y1, color: INTEGER)
RGBColor(r, g, b: INTEGER): INTEGER`;

const editor = `New(): Handle
Free(h: Handle)
!Load(h: Handle; path: ARRAY OF CHAR): INTEGER
!Save(h: Handle; path: ARRAY OF CHAR): INTEGER
Len(h: Handle): INTEGER
LineCount(h: Handle): INTEGER
IsModified(h: Handle): INTEGER
CursorPos(h: Handle): INTEGER
CursorLine(h: Handle): INTEGER
CursorCol(h: Handle): INTEGER
MoveLeft(h: Handle)
MoveRight(h: Handle)
MoveUp(h: Handle)
MoveDown(h: Handle)
MoveLineStart(h: Handle)
MoveLineEnd(h: Handle)
GotoLine(h: Handle; line: INTEGER)
GotoPos(h: Handle; pos: INTEGER)
InsertChar(h: Handle; ch: CHAR)
InsertStr(h: Handle; s: ARRAY OF CHAR)
Backspace(h: Handle)
DeleteChar(h: Handle)
Undo(h: Handle)
GetLine(h: Handle; line, size: INTEGER; VAR buf: ARRAY OF CHAR): INTEGER
Find(h: Handle; pat: ARRAY OF CHAR; caseSensitive, wholeWord: INTEGER): INTEGER
FindAgain(h: Handle): INTEGER
Replace(h: Handle; s: ARRAY OF CHAR): INTEGER`;

export const LIBRARY = {
  Out: `String(s: ARRAY OF CHAR)
Char(ch: CHAR)
Int(x: INTEGER; width: INTEGER) ?1
Real(x: REAL)
Fixed(x: REAL; width, decimals: INTEGER)
Ln
Flush
ErrString(s: ARRAY OF CHAR)
ErrChar(ch: CHAR)
ErrInt(x: INTEGER; width: INTEGER) ?1
ErrLn`,
  In: `!Read(VAR ch: CHAR)
!Char(VAR ch: CHAR)
!Int(VAR x: INTEGER)
!Real(VAR x: REAL)
!String(VAR s: ARRAY OF CHAR)
!Line(VAR s: ARRAY OF CHAR)`,
  Strings: `Length(s: ARRAY OF CHAR): INTEGER
Append(extra: ARRAY OF CHAR; VAR s: ARRAY OF CHAR)
Copy(from: ARRAY OF CHAR; VAR to: ARRAY OF CHAR)
Compare(a, b: ARRAY OF CHAR): INTEGER
Pos(pattern, s: ARRAY OF CHAR; from: INTEGER): INTEGER ?2
Extract(s: ARRAY OF CHAR; pos, len: INTEGER; VAR to: ARRAY OF CHAR)
NextWord(s: ARRAY OF CHAR; VAR pos: INTEGER; VAR word: ARRAY OF CHAR)
Insert(extra: ARRAY OF CHAR; pos: INTEGER; VAR s: ARRAY OF CHAR)
Delete(VAR s: ARRAY OF CHAR; pos, len: INTEGER)
Replace(extra: ARRAY OF CHAR; pos: INTEGER; VAR s: ARRAY OF CHAR)
ToUpper(VAR s: ARRAY OF CHAR)
ToLower(VAR s: ARRAY OF CHAR)
Trim(VAR s: ARRAY OF CHAR)
IntToStr(n: INTEGER; VAR s: ARRAY OF CHAR)
RealToStr(x: REAL; VAR s: ARRAY OF CHAR)
StrToInt(s: ARRAY OF CHAR; VAR n: INTEGER): BOOLEAN
StrToReal(s: ARRAY OF CHAR; VAR x: REAL): BOOLEAN
StartsWith(s, prefix: ARRAY OF CHAR): BOOLEAN
EndsWith(s, suffix: ARRAY OF CHAR): BOOLEAN
Split(s: ARRAY OF CHAR; sep: CHAR; n: INTEGER; VAR part: ARRAY OF CHAR): BOOLEAN`,
  Files: files,
  Terminal: terminal,
  Editor: editor,
  Args: `Count(): INTEGER
Get(n: INTEGER; VAR s: ARRAY OF CHAR)
GetEnv(name: ARRAY OF CHAR; VAR value: ARRAY OF CHAR)
ExeDir(VAR s: ARRAY OF CHAR)`,
  Env: "Get(name: ARRAY OF CHAR; VAR value: ARRAY OF CHAR): BOOLEAN",
  OS: `!Exec(command: ARRAY OF CHAR): INTEGER
Exit(code: INTEGER)
GetCwd(VAR s: ARRAY OF CHAR)
!ChDir(path: ARRAY OF CHAR): BOOLEAN
!DirOpen(path, filter: ARRAY OF CHAR)
DirCount(): INTEGER
DirName(i: INTEGER; VAR name: ARRAY OF CHAR)
DirIsDir(i: INTEGER): BOOLEAN
DirSize(i: INTEGER): LONGINT
DirTime(i: INTEGER): LONGINT
!FreeSpace(path: ARRAY OF CHAR): LONGINT
!ClipWriteFile(path: ARRAY OF CHAR)
!ClipPasteCmd(path: ARRAY OF CHAR)`,
  Time: `Now(): LONGINT
!Sleep(ms: INTEGER)
Format(t: LONGINT; format: ARRAY OF CHAR; VAR s: ARRAY OF CHAR)`,
  Dict: `Init(VAR d: Table)
Put(VAR d: Table; key, value: ARRAY OF CHAR)
Get(VAR d: Table; key: ARRAY OF CHAR; VAR value: ARRAY OF CHAR): BOOLEAN
Has(VAR d: Table; key: ARRAY OF CHAR): BOOLEAN
Remove(VAR d: Table; key: ARRAY OF CHAR)
Clear(VAR d: Table)
First(VAR d: Table; VAR key, value: ARRAY OF CHAR): BOOLEAN
Next(VAR d: Table; VAR key, value: ARRAY OF CHAR): BOOLEAN`,
  Zip: `!Open(path: ARRAY OF CHAR): Archive
Count(z: Archive): INTEGER
EntryName(z: Archive; i: INTEGER; VAR name: ARRAY OF CHAR)
EntrySize(z: Archive; i: INTEGER): INTEGER
Find(z: Archive; name: ARRAY OF CHAR): INTEGER
Extract(z: Archive; i: INTEGER; VAR buf: ARRAY OF CHAR): INTEGER
!ExtractFile(z: Archive; i: INTEGER; path: ARRAY OF CHAR): BOOLEAN
Close(z: Archive)`,
  Random: `Int(n: INTEGER): INTEGER
Real(): REAL
Randomize
Seed(n: INTEGER)`,
  Regex: `FindAt(pattern, s: ARRAY OF CHAR; from: INTEGER): INTEGER
MatchLen(): INTEGER
NumGroups(pattern: ARRAY OF CHAR): INTEGER
GroupStart(n: INTEGER): INTEGER
GroupLen(n: INTEGER): INTEGER
GetGroup(n: INTEGER; VAR s: ARRAY OF CHAR)`,
  History: `!ReadLine(prompt: ARRAY OF CHAR; VAR s: ARRAY OF CHAR)
Add(line: ARRAY OF CHAR)
!Load(path: ARRAY OF CHAR): BOOLEAN
!Save(path: ARRAY OF CHAR): BOOLEAN
Clear
Interrupted(): BOOLEAN`,
  Parallel: `SetMaxCPU(n: INTEGER)
NumCPU(): INTEGER
For(from, to: INTEGER; body: BODY; threads: INTEGER)`,
  ClojCompletion: "Register",
  Math: `sqrt(x: REAL): REAL
exp(x: REAL): REAL
ln(x: REAL): REAL
log(x: REAL): REAL
sin(x: REAL): REAL
cos(x: REAL): REAL
tan(x: REAL): REAL
arcsin(x: REAL): REAL
arccos(x: REAL): REAL
arctan(x: REAL): REAL
floor(x: REAL): REAL
ceil(x: REAL): REAL
round(x: REAL): REAL
entier(x: REAL): INTEGER
abs(x: REAL): REAL
arctan2(y, x: REAL): REAL
power(x, y: REAL): REAL
min(x, y: REAL): REAL
max(x, y: REAL): REAL
clamp(x, lo, hi: REAL): REAL`,
};
/** types of the library: its records have the fields named; the rest are NIL or somebody else's business */
export const LIBRARY_TYPES = { Files: { File: null, Rider: { f: "File", pos: "LONGINT", eof: "BOOLEAN" } }, Zip: { Archive: null }, Editor: { Handle: null }, Dict: { Table: {} } };
/** Math becomes JavaScript's own */
export const MATH = { sqrt: "sqrt", exp: "exp", ln: "log", log: "log10", sin: "sin", cos: "cos", tan: "tan", arcsin: "asin", arccos: "acos", arctan: "atan", floor: "floor", ceil: "ceil", entier: "floor", abs: "abs", arctan2: "atan2", power: "pow", min: "min", max: "max" };
/** modules of the C obc that need what a browser has not got */
export const NOT_HERE = { Raylib: "draws in a window of the computer's own", GLBLoad: "needs Raylib", Tk: "needs Tk", Net: "needs sockets", Sixel: "needs a terminal with sixel graphics" };
