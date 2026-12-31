// The programs on the desktop.  `group` is the submenu of the Programs menu.
import { apps } from "../app.js";

const add = (group, id, name, icon, load, more = {}) => apps.push({ group, id, name, icon, load, ...more });
// The Fitting Room's icon: three mirrors, and a red dress in the middle one.
const MIRRORS = { plate: [[122, 60, 116], [70, 28, 74]], palette: { G: [236, 190, 92], g: [186, 132, 52], w: [216, 232, 240], s: [184, 206, 220], R: [222, 40, 66], r: [150, 16, 48], o: [246, 130, 146], p: [250, 214, 190] }, rows: [
  "......GGGGGGGG......", "GG...GGwwwwwwGG...GG", "GGGG.GwwwwwwwwG.GGGG", "GssGGGwwwppwwwGGGssG", "GsssGgwwwppwwwgGsssG", "GsssGgwwRwwRwwgGsssG", "GsRsGgwwRRRRwwgGsRsG", "GRRsGgwwRoRRwwgGsRRG", "GsRsGgwwRoRRwwgGsRsG", "GsRsGgwwrrrrwwgGsRsG",
  "GsRRGgwwRoRRwwgGRRsG", "GRRRGgwRRoRRRwgGRRRG", "GRRRGgwRoRRoRwgGRRRG", "GsssGgRRoRRoRRgGsssG", "GsssGgRRRRRRRRgGsssG", "GsssGgwwwppwwwgGsssG", "GssGGgwwwppwwwgGGssG", "GGGG.Gwwwrrwwww.GGGG", "GG...GGGGGGGGGG...GG", "......gggggggg......"] };
// Grognard's: an infantry counter on a map.
const COUNTER = { plate: [[150, 178, 104], [98, 130, 70]], palette: { k: [28, 32, 40], b: [92, 132, 186], l: [150, 184, 224], w: [240, 238, 226], d: [48, 72, 112], s: [58, 76, 44, 150] }, rows: [
  "lllllllllllllllll.", "lbbbbbbbbbbbbbbbds", "lbbbbbbwbwbbbbbbds", "lbbbbbbbwbbbbbbbds", "lbbbbbbwbwbbbbbbds", "lbbkkkkkkkkkkkbbds", "lbbkwwwwwwwwwkbbds", "lbbkwkwwwwwkwkbbds", "lbbkwwkwwwkwwkbbds",
  "lbbkwwwkkkwwwkbbds", "lbbkwwkwwwkwwkbbds", "lbbkwkwwwwwkwkbbds", "lbbkkkkkkkkkkkbbds", "lbbbbbbbbbbbbbbbds", "lbbwbwbbbbbwwwbbds", "lbbwwwbbwbbwbbbbds", "lbbbbwbbbbbwwwbbds", "lddddddddddddddds.", ".sssssssssssssss.."] };
// Penultimate's: Castle Canadian at dusk.
const CASTLE = { plate: [[24, 32, 84], [140, 70, 120]], palette: { s: [168, 166, 176], d: [120, 118, 130], k: [34, 26, 20], r: [214, 40, 50], b: [60, 50, 40], g: [46, 122, 52] }, rows: [
  "...........rrrr.......", "...........rrr........", "...........b..........", "...........b..........", "..s.s.s....b...s.s.s..", "..sssss....b...sssss..",
  "..ssssd....b...ssssd..", "..skssd.ss.b.ssskssd..", "..skssdssssssssskssd..", "..ssssdssssssssssssd..", "..ssssdssssssssssssd..", "..ssssdssskkkssssssd..",
  "..ssssdsskkkkksssssd..", "..ssssdsskkkkksssssd..", "..ssssdsskkkkksssssd..", "gggggggggkkkkkgggggggg", "gggggggggggggggggggggg"] };
// TileRPG's: four tiles, a tree, the sea, a hero and a house.
const TILES = { plate: [[88, 70, 150], [44, 34, 92]], palette: { g: [96, 158, 74], G: [38, 98, 50], t: [112, 74, 42], w: [58, 110, 190], W: [150, 196, 236], p: [214, 190, 140], h: [84, 50, 30], f: [240, 200, 164], r: [200, 50, 56], c: [240, 228, 200], b: [58, 62, 120], k: [34, 30, 40] }, rows: [
  "kkkkkkkkkkkkkkkkkkkk", "kggggGggggkwwwwWwwwk", "kgggGGGgggkwwWwwwwwk", "kggGGGGGggkwwwwwwWwk", "kgGGGGGGGgkwWwwwwwwk", "kgggGGGgggkwwwwWwwwk", "kggGGGGGggkwwwwwwwwk", "kgGGGGGGGgkwwWwwwWwk", "kggggtggggkwwwwwwwwk", "kggggtggggkwwwwWwwwk",
  "kkkkkkkkkkkkkkkkkkkk", "kpppphhpppkggggrgggk", "kppphhhhppkgggrrrggk", "kppphffhppkggrrrrrgk", "kppppffpppkgrrrrrrrk", "kppprrrrppkgccccccck", "kppfrrrrfpkgcbbcttck", "kppprrrrppkgcbbcttck", "kpppbppbppkgccccttck", "kkkkkkkkkkkkkkkkkkkk",
] };
// Blobber's: a way down into the dark, between two torches.
const PASSAGE = { plate: [[96, 90, 84], [44, 40, 40]], palette: { s: [150, 142, 130], S: [116, 108, 100], d: [82, 76, 72], D: [54, 50, 50], k: [16, 14, 18], f: [255, 190, 60], y: [255, 240, 150], r: [220, 90, 30], w: [110, 70, 36], p: [92, 84, 76], P: [66, 60, 56], e: [230, 60, 50] }, rows: [
  "DDDDDDDDDDDDDDDDDDDD", "sDDDDDDDDDDDDDDDDDDs", "ssdDDDDDDDDDDDDDDdss", "SssdDDDDDDDDDDDDdssS", "sSssddddddddddddssSs", "ssfsdSSSdSSSdSSddfss", "sryrsSSSdSSSdSSsryrs", "ssfssddddddddddssfss", "sSwSsSkkkkkkkkSsSwSs", "sswssSkkkkkkkkSsswss",
  "SSwSsdkkkkkkkkdsSwSS", "sssssSkekkekkkSsssss", "sSssdSkkkkkkkkSdssSs", "ssSsdSkkkkkkkkSdsSss", "SSssdPkkkkkkkkPdssSS", "sssdPPPkkkkkkPPPdsss", "sSdPPpppppppppppPdSs", "sdPPPPPPPPPPPPPPPPds", "dppppppppppppppppppd", "PPPPPPPPPPPPPPPPPPPP",
] };
// The Drawing School's: a girl's face on a sheet of paper, and a pencil.
const SKETCH = { plate: [[126, 188, 214], [72, 112, 170]], palette: { w: [255, 253, 246], h: [214, 104, 140], H: [168, 64, 104], s: [255, 226, 210], e: [52, 40, 70], b: [250, 176, 170], y: [246, 196, 70], Y: [208, 150, 40], t: [240, 214, 176], k: [52, 40, 50], r: [230, 110, 120] }, rows: [
  "wwwwwwwwwwwwwww...rr", "wwwwwhhhhhwwwww..yyr", "wwwhhhhhhhhhwww.yyYr", "wwhhhhhhhhhhhw.yyYy.", "wwhhhhhhhhhhh.yyYy..", "whhhhshhhshh.yyYyw..", "whhhsshhsshhyyYyww..", "whhsssssssstyYyhww..", "whhseesssettYyhhww..", "whhseessskttyhhhww..",
  "whhseesssektshhhww..", "whhbsssssssbshhhww..", "whhssssrrsssshhhww..", "whhhsssssssshhhw....", "whhwwsssssswwhhw....", "wHhwwwssswwwwhHw....", "wHwwwssssswwwwHw....", "wwwwhhhhhhhwwwww....", "wwwhhhhhhhhhwwww....", "wwwwwwwwwwwwwwww...."] };
// Right-Hand Piano's: a hand over the keys.
const KEYHAND = { plate: [[150, 176, 120], [74, 104, 84]], palette: { w: [255, 253, 246], k: [38, 32, 44], g: [196, 190, 200], s: [250, 214, 186], S: [214, 160, 130], b: [70, 100, 170], B: [48, 70, 130] }, rows: [
  "....................", "............bbbbb...", "............bbbbbb..", "............BBBBBB..", "............ssssss..", "..........ssssssss..", ".........sssssssss..", "........ssssssssss..", ".......ssssssssss...", "......ssSssSssSss...",
  ".....ss.Sss.ss.ss...", "....ss..ss..ss.ss...", "wkkwkkwwkkwkkwkkwwkk", "wkkwkkwwkkwkkwkkwwkk", "wkkwkkwwkkwkkwkkwwkk", "wkkwkkwwkkwkkwkkwwkk", "wwgwwgwwgwwgwwgwwgww", "wwgwwgwwgwwgwwgwwgww", "wwgwwgwwgwwgwwgwwgww", "gggggggggggggggggggg"] };
// Euchre's: the two bowers.
const BOWERS = { plate: [[40, 150, 80], [20, 100, 50]], palette: { K: [0, 0, 0], W: [255, 255, 255], R: [200, 30, 40] }, rows: [
  "KKKKKKKKKK.......", "KWWWRRRWWK.......", "KWWWWRWWWK.......", "KWWWWRWWWK.......", "KWRWWRWKKKKKKKKKK", "KWWRRWWKWWWRRRWWK", "KWWWWWWKWWWWRWWWK", "KWRRWRRKWWWWRWWWK", "KWRRRRRKWRWWRWWWK",
  "KWWRRRWKWWRRWWWWK", "KWWWRWWKWWWWWWWWK", "KWWWWWWKWWWWRWWWK", "KKKKKKKKWWWRRRWWK", ".......KWWRRRRRWK", ".......KWWWRRRWWK", ".......KWWWWRWWWK", ".......KKKKKKKKKK"] };
// Apple Blossom Village's: a blossom, on its stalk.
const BLOSSOM = { plate: [[150, 206, 236], [96, 160, 206]], palette: { p: [236, 130, 170], P: [255, 222, 234], r: [232, 96, 140], g: [250, 196, 70], y: [255, 236, 140], d: [104, 74, 44], l: [110, 176, 84], L: [66, 128, 60] }, rows: [
  "....................", "......ppp..ppp......", ".....pPPPppPPPp.....", ".....pPPPPPPPPp.....", "..ppppPPPrrPPPpppp..", ".pPPPPpPPrrPPpPPPPp.", ".pPPPPPprggrpPPPPPp.", ".pPPPPPrgyygrPPPPPp.", "..pPPrrgyyyygrrPPp..", "...pppprgyygrpppp...",
  "...pPPPprggrpPPPp...", "..pPPPPPrPPrPPPPPp..", "..pPPPPrPppPrPPPPp..", "..pPPPPPPpdpPPPPPp..", "...pPPPPp.d.pPPPp.l.", "....pppp..d..pppllL.", "..........d...lllL..", "..........dd.lLLL...", "...........dddd.....", "...................."] };
// The Address Book's: a card with a face on it, in front of others.
const CARDS = { plate: [[232, 150, 74], [176, 84, 40]], palette: { k: [52, 44, 52], w: [255, 253, 246], c: [236, 226, 204], r: [208, 72, 72], b: [70, 104, 168], s: [250, 214, 186], h: [96, 60, 40], g: [168, 164, 172] }, rows: [
  "......kkkkkkkkkkkkkk", "......kcccccccccccck", "......kcccccccccccck", "...kkkkkkkkkkkkkkcck", "...kccccccccccccckck", "...kccccccccccccckck", "kkkkkkkkkkkkkkkkkkck", "kwwwwwwwwwwwwwwwkckk", "kwkkkkkkkkkwwwwwkck.", "krrrrrrrrrrrrrrrkck.", "kwwwwwwwwwwwwwwwkck.",
  "kwwhhhhwwwggggwwkck.", "kwwhsshwwwwwwwwwkck.", "kwwsssswwwggggwwkkk.", "kwwwsswwwwwwwwwwk...", "kwbbbbbbwwggggwwk...", "kwbbbbbbwwwwwwwwk...", "kwwwwwwwwwwwwwwwk...", "kkkkkkkkkkkkkkkkk..."] };
// The Calendar's: a leaf of it.
const LEAF = { plate: [[120, 150, 196], [62, 84, 140]], palette: { r: [206, 48, 52], R: [150, 26, 36], w: [255, 253, 246], g: [206, 204, 200], k: [40, 40, 52], s: [226, 228, 234] }, rows: [
  "...ss......ss...", "...ss......ss...", "rrrssrrrrrrssrrr", "rrrssrrrrrrssrrr", "RRRRRRRRRRRRRRRR", "wwwwwwwwwwwwwwww", "wwwkkkwwwkkkkwww", "wwkwwwkwwwwwkwww", "wwwwwwkwwwwkwwww",
  "wwwwkkwwwwwkwwww", "wwwwwwkwwwkwwwww", "wwkwwwkwwwkwwwww", "wwwkkkwwwwkwwwww", "wwwwwwwwwwwwwwww", "wwwwwwwwwwwwwwgg", "wwwwwwwwwwwwwgg."] };
// Slides': a slide on its screen, with a chart on it.
const SCREEN = { plate: [[214, 96, 66], [140, 40, 60]], palette: { k: [44, 38, 52], w: [255, 253, 246], b: [38, 62, 150], y: [255, 214, 74], c: [96, 200, 236], g: [120, 212, 120], s: [190, 186, 196], d: [120, 116, 130] }, rows: [
  "ssssssssssssssssssss", "dddddddddddddddddddd", ".kbbbbbbbbbbbbbbbbk.", ".kbbbbbbbbbbbbbbbbk.", ".kbbyyyyyyyyyybbbbk.", ".kbbbbbbbbbbbbbbbbk.", ".kbbbbbbbbbbbbbbbbk.", ".kbwwwwbbbbbbbbggbk.", ".kbbbbbbbbbbbbbggbk.", ".kbwwwwwbbbccbbggbk.",
  ".kbbbbbbbbbccbbggbk.", ".kbwwwbbyybccbbggbk.", ".kbbbbbbyybccbbggbk.", ".kbbbbbbbbbbbbbbbbk.", ".kkkkkkkkkkkkkkkkkk.", ".........dd.........", ".........dd.........", "........dddd........", ".......dd..dd.......", "......dd....dd......"] };
const IMAGES = [".png", ".gif", ".jpg", ".jpeg", ".webp", ".bmp", ".svg"];

add("Office", "writer", "Writer", "writer", () => import("./writer.js"), { opens: [".html", ".htm", ".txt", ".md"], about: "A word processor with rulers, styles and pictures." });
add("Office", "sheet", "Sheet", "spreadsheet", () => import("./sheet.js"), { opens: [".sheet", ".csv"], about: "A spreadsheet with charts.  Formulas start with =, as in =SUM(A1:A5)." });
add("Office", "slides", "Slides", SCREEN, () => import("./slides.js"), { opens: [".slides"], about: "Makes presentations, and shows them on the whole screen." });
add("Office", "addressbook", "Address Book", CARDS, () => import("./addressbook.js"), { opens: [".cards", ".vcf"], single: true, about: "Names and addresses on cards, in alphabetical order." });
add("Office", "calendar", "Calendar", LEAF, () => import("./calendar.js"), { opens: [".ics"], single: true, about: "Appointments by the day, week and month, with reminders." });
add("Office", "calculator", "Calculator", "calculator", () => import("./calculator.js"), { about: "Basic, scientific and RPN." });
add("Office", "sliderule", "Slide Rule", "sliderule", () => import("./sliderule.js"), { about: "Multiply and divide the way engineers did until 1972." });
add("Office", "abacus", "Abacus", "abacus", () => import("./abacus.js"), { about: "A soroban and a suanpan to use and to learn on." });
add("Art", "paint", "Paint", "paint", () => import("./paint.js"), { opens: [], about: "A simple paint program in colour." });
add("Art", "easel", "Easel", "easel", () => import("./easel.js"), { opens: [".pntg", ".mac", ".macp"], about: "Black-and-white painting in the manner of 1984." });
add("Art", "drawschool", "Drawing School", SKETCH, () => import("./drawschool.js"), { single: true, about: "Learn to draw, from straight lines to anime girls." });
add("Art", "drafting", "Drafting", "drafting", () => import("./drafting.js"), { opens: [".draft"], about: "Drawing with shapes, in the manner of 1984." });
add("Art", "iconedit", "Icon Editor", "iconedit", () => import("./iconedit.js"), { about: "Draw icons pixel by pixel." });
add("Art", "viewer", "Viewer", "viewer", () => import("./viewer.js"), { opens: [...IMAGES, ".pdf"], about: "Looks at pictures and PDF documents." });
add("Making Programs", "builder", "Builder", "builder", () => import("./builder.js"), { opens: [".rbp"], about: "Draw a window, then write the JavaScript behind it." });
add("Making Programs", "magicdeck", "MagicDeck", "magicdeck", () => import("./magicdeck.js"), { opens: [".deck"], about: "Stacks of cards, with scripts in JavaScript." });
add("Making Programs", "terminal", "Terminal", "terminal", () => import("./terminal.js"), { opens: [".js", ".json", ".mod"], about: "A command line for the desktop's own disk, and for programs in JavaScript and Oberon." });
// NeoGenera's: a lambda.
const LAMBDA = { plate: [[92, 44, 120], [40, 18, 70]], palette: { w: [250, 240, 214], o: [240, 170, 60] }, rows: [
  "...www..........", "..wwwww.........", "..w..www........", ".....www........", "......www.......", "......www.......", ".....wwwww......", ".....wwwww......", "....www.www.....", "....www.www.....",
  "...www...www....", "...www...www....", "..www.....www.w.", "..www.....wwwww.", ".www.......www..", "................", "oooooooooooooooo"] };
add("Making Programs", "neogenera", "NeoGenera", LAMBDA, () => import("./neogenera.js"), { opens: [".lisp"], single: true, about: "A Lisp system in the manner of the Lisp Machines, with windows of its own, on a kernel in JavaScript." });
// Smalltalk's: the balloon from the cover of Byte, August 1981 (or one much like it).
const BALLOON = { plate: [[120, 176, 226], [206, 226, 240]], palette: { r: [206, 48, 52], o: [240, 150, 52], y: [250, 214, 80], w: [255, 253, 246], b: [54, 84, 164], k: [60, 44, 40], n: [150, 100, 56], N: [112, 72, 40] }, rows: [
  ".......rryywwr......", ".....rrroyywwbbb....", "....rrrooyywwwbbb...", "...rrrroyyyywwwbbb..", "...rrrooyyyywwwbbb..", "..rrrrooyyyywwwwbbb.", "..rrrrooyyyywwwwbbb.", "..rrrrooyyyywwwwbbb.", "...rrrooyyyywwwbbb..", "...rrrroyyyywwwbbb..",
  "....rrrooyywwwbbb...", ".....rrrooyywwbb....", "......rrooyywbb.....", ".......kroyywk......", ".......k.k.k.k......", "........k.k.k.......", "........nnnnn.......", "........nNNNn.......", "........nnnnn......."] };
add("Making Programs", "smalltalk", "Smalltalk", BALLOON, () => import("./smalltalk.js"), { single: true, opens: [".st"], about: "Smalltalk-80, with its System Browser, Workspaces, Inspectors and Notebooks, and packages for Prolog, Forth, Scheme, APL and more." });
add("Reading & Listening", "browser", "Browser", "browser", () => import("./browser.js"), { about: "Shows web pages that allow themselves to be shown inside others, and pages from the disk." });
add("Reading & Listening", "reader", "Reader", "reader", () => import("./reader.js"), { opens: [".epub"], about: "Reads EPUB books." });
// Magazine Rack's: three covers standing in a rack.
const RACK = { plate: [[196, 214, 206], [104, 140, 136]], palette: { r: [206, 52, 48], y: [250, 214, 84], w: [255, 253, 246], b: [48, 88, 168], c: [120, 200, 226], g: [58, 134, 84], l: [170, 214, 130], t: [150, 98, 52], T: [104, 64, 32], k: [44, 38, 44] }, rows: [
  "....................", ".rrrrr.bbbbbb.ggggg.", ".ryyyr.bwwwwb.glllg.", ".rrrrr.bbbbbb.ggggg.", ".rwwwr.bbccbb.glglg.", ".rwkwr.bccccb.ggllg.", ".rwwwr.bccccb.gllgg.", ".rrwrr.bbccbb.glglg.", ".rwwwr.bbbbbb.ggggg.", "tttttttttttttttttttt",
  "TTTTTTTTTTTTTTTTTTTT", ".bbbbb.rrrrrr.yyyyy.", ".bcccb.rwwwwr.ykkky.", ".bbbbb.rrrrrr.yyyyy.", ".bwwbb.ryyyyr.yrryy.", ".bwwwb.ryrryr.yrrry.", ".bbwwb.ryyyyr.yyrry.", "tttttttttttttttttttt", "TTTTTTTTTTTTTTTTTTTT", "T..................T"] };
add("Reading & Listening", "magazines", "Magazine Rack", RACK, () => import("./magazines.js"), { single: true, about: "Magazines from the Internet Archive, to browse by category and by year, and to read." });
// The Comic Shop's: a page of a comic, with a bang, somebody talking, and a girl from a manga.
const PANELS = { plate: [[236, 120, 84], [168, 48, 70]], palette: { k: [34, 28, 42], y: [255, 222, 80], r: [226, 52, 44], b: [84, 160, 220], w: [255, 253, 246], s: [250, 214, 190], h: [92, 58, 130], e: [34, 28, 42], g: [120, 190, 120] }, rows: [
  "....................", ".kkkkkkkkkkkkkkkkkk.", ".kyyyyyyykbbbbbbbbk.", ".kyyyryyykbwwwwwbbk.", ".kyrrrrryykwkwkwwbk.", ".kyyrrryyykwwwwwwbk.", ".kyrrrrryykbwwwwbbk.", ".kyyyryyykbwbbbbbbk.", ".kyyyyyyykbbbsssbbk.", ".kyyyyyyykbbsssssbk.", ".kkkkkkkkkkkkkkkkkk.", ".kwwwwwwwwwwwkggggk.", ".kwwhhhhhwwwwkgwwgk.", ".kwhhhhhhhwwwkgwwgk.", ".kwhsesehhwwwkgwwgk.", ".kwhssssshwwwkggggg.", ".kwhhsrshhwwwkgwwgk.", ".kwwwsssswwwwkggggk.", ".kkkkkkkkkkkkkkkkkk.", "...................."] };
add("Reading & Listening", "comics", "Comic Shop", PANELS, () => import("./comics.js"), { single: true, about: "Comics, manga, graphic novels, light novels and novelizations from the Internet Archive, to browse and to read." });
// Rulebook Shelf's: a twenty-sided die on two rulebooks.
const DIE = { plate: [[206, 196, 226], [112, 98, 150]], palette: { L: [92, 14, 24], R: [226, 78, 70], r: [198, 40, 44], d: [146, 24, 34], w: [255, 250, 236], b: [44, 74, 140], g: [40, 104, 70], y: [240, 200, 90] }, rows: [
  "....................", ".........LL.........", ".......LLRRLL.......", ".....LLRRRRRRLL.....", "....LRRRRLLRRRRL....", "....LRRRLrrLRRRL....", "....LRRLwwwwLRRL....", "....LRLrwrrwrLRL....", "....LRLrrwwrrLRL....", "....LLrrwrrrrrLL....", "....LLrrwwwwrrLL....",
  "....LLLLLLLLLLLL....", ".....LddddddddL.....", ".......LLddLL.......", "..bbbbbbbLLbbbbbbb..", ".bbyybbbbbbbbbbyybb.", ".bwwwwwwwwwwwwwwwwb.", "..bbbbbbbbbbbbbbbbb.", ".gggggggggggggggggg.", ".gyygggggggggggyygg.", ".gwwwwwwwwwwwwwwwwg.", ".gggggggggggggggggg."] };
add("Reading & Listening", "rulebooks", "Rulebook Shelf", DIE, () => import("./rulebooks.js"), { single: true, about: "Role-playing and wargame rulebooks from the Internet Archive, to browse by kind and by year, and to read." });
// Radio Theatre's: a wooden wireless with its dial lit.
const WIRELESS = { plate: [[60, 74, 96], [26, 32, 48]], palette: { k: [58, 30, 16], b: [158, 92, 46], d: [96, 52, 26], g: [212, 176, 112], y: [186, 146, 84], w: [255, 238, 176], o: [150, 110, 60], r: [208, 48, 36] }, rows: [
  "....................", ".....kkkkkkkkkk.....", "...kkbbbbbbbbbbkk...", "..kbbbbbbbbbbbbbbk..", ".kbbbddddddddddbbbk.", ".kbbdggygyygygygdbbk", "kbbbdggygyygygygdbbk", "kbbbdggygyygygygdbbk", "kbbbdggygyygygygdbbk", "kbbbdggygyygygygdbbk", "kbbbbddddddddddbbbbk", "kbbbbbbbbbbbbbbbbbbk", "kbbwwwwwwwwwwwwwwbbk", "kbbwowwowrwowwowwbbk", "kbbwwwwwwrwwwwwwwbbk", "kbbbbbbbbbbbbbbbbbbk", "kbbbkkbbbkkbbbkkbbbk", "kbbbkkbbbkkbbbkkbbbk", "kbbbbbbbbbbbbbbbbbbk", "kkkkkkkkkkkkkkkkkkkk"] };
add("Reading & Listening", "radio", "Radio Theatre", WIRELESS, () => import("./radio.js"), { single: true, about: "Radio dramas and comedies from the Internet Archive, to find by kind, series and year, and to hear." });
add("Reading & Listening", "music", "Music", "music", () => import("./music.js"), { opens: [".mp3", ".m4a", ".aac", ".flac", ".ogg", ".opus", ".wav", ".m3u", ".pls"], about: "Plays your files, internet radio and the Internet Archive." });
add("Reading & Listening", "righthand", "Right-Hand Piano", KEYHAND, () => import("./righthand.js"), { single: true, about: "Learn to play the piano with the right hand alone." });
// Tracker's: notes running down its columns, and the row that is playing.
const COLUMNS = { plate: [[40, 48, 92], [14, 16, 40]], palette: { w: [242, 244, 255], c: [108, 208, 232], o: [240, 176, 80], d: [78, 90, 136], b: [70, 100, 200], k: [14, 16, 40], g: [88, 216, 120] }, rows: [
  "...........ggggggg", "...........ggggggg", "...........g.....g", "www.cc.....g.....g", "...........g.....g", "ddd.dd...ggg...ggg", ".........ggg...ggg", "www.cc.oo.........", "..................", "bbbbbbbbbbbbbbbbbb", "bwwwbccboobwwwbccb", "bbbbbbbbbbbbbbbbbb",
  "..................", "ddd.dd.dd.www.cc.o", "..................", "www.cc.oo.ddd.dd.d", "..................", "ddd.dd.dd.www.cc.o"] };
add("Reading & Listening", "tracker", "Tracker", COLUMNS, () => import("./tracker.js"), { claims: { ".mod": async (p) => (await import("./tracker-engine.js")).looksLikeModule(await (await import("../fs.js")).bytes(p)) }, about: "Write music in patterns, in the manner of the Amiga's trackers." });
add("Reading & Listening", "teletext", "Teletext", "teletext", () => import("./teletext.js"), { about: "Pages of 40 by 24 blocky characters." });
add("Reading & Listening", "genome", "Genome", "genome", () => import("./genome.js"), { opens: [".gb", ".gbk", ".gbff", ".genbank"], about: "Shows a genome from a GenBank file." });
add("Games", "solitaire", "Solitaire", "solitaire", () => import("./solitaire.js"), { about: "Klondike." });
add("Games", "euchre", "Euchre", BOWERS, () => import("./euchre.js"), { single: true, about: "The card game for four, with a partner and two opponents." });
add("Games", "mines", "Mines", "mines", () => import("./mines.js"), { about: "Clear the field without stepping on a mine." });
add("Games", "jigsaw", "Jigsaw", "jigsaw", () => import("./jigsaw.js"), { opens: [".jigsaw"], about: "Turns a picture, or a page of a PDF, into a jigsaw puzzle." });
// Text Adventures': a prompt, and under it three rooms of a map.
const ROOMS = { plate: [[62, 84, 66], [24, 36, 30]], palette: { g: [150, 240, 150], w: [250, 246, 226], k: [36, 40, 36], y: [250, 206, 90], l: [214, 210, 184] }, rows: [
  "g...................", ".g..gg.ggg.g.gg.g...", "..g.................", ".g..ggg.gg.g........", "g...................", "....................", "wwwwwww......wwwwwww", "wkkkkkw......wkkkkkw", "wwwwwwwllllllwwwwwww", "wkkkwww......wkkkwww",
  "wwwwwww......wwwwwww", "...l............l...", "...l...........l....", "...l..........l.....", "yyyyyyy......l......", "ykkkkky.....l.......", "yyyyyyyllllll.......", "ykkkyyy.............", "yyyyyyy............."] };
add("Games", "adventure", "Text Adventures", ROOMS, () => import("./adventure.js"), { opens: [".z3", ".z4", ".z5", ".z8", ".zblorb", ".zlb"], about: "Plays Zork, and other stories you type your way through, and draws a map as you go." });
// Game Boy's: one, with something falling on its screen.
const HANDHELD = { plate: [[116, 96, 168], [58, 44, 104]], palette: { w: [226, 224, 216], s: [176, 172, 168], d: [84, 84, 100], G: [155, 188, 15], g: [48, 98, 48], k: [40, 40, 48], r: [168, 32, 88] }, rows: [
  ".wwwwwwwwwwwwww.", "wwwwwwwwwwwwwwws", "wdddddddddddddds", "wdGGGGGGGGGGGGds", "wdGGGGGggGGGGGds", "wdGGGGGggGGGGGds", "wdGGGGGGGGGGGGds", "wdGGGGGGGGGgGGds", "wdGGgGGGGGggGGds", "wdGgggGggGgGGGds", "wdGggggggGggGGds",
  "wdddddddddddddds", "wwwwwwwwwwwwwwws", "wwwkwwwwwwwwwwws", "wwwkwwwwwwwwrrws", "wkkkkkwwwwwwrrws", "wwwkwwwwwrrwwwws", "wwwkwwwwwrrwwwws", "wwwwwwwwwwwwwwws", "wwwwwkkwkkwwwwws", ".wwwwwwwwwwwwss."] };
add("Games", "gbemu", "Game Boy", HANDHELD, () => import("./gbemu.js"), { opens: [".gbc"], claims: { ".gb": async (p) => (await import("./gbemu/disk.js")).isCartridge(p) }, about: "Plays the cartridges of the Game Boy and the Game Boy Color." });
// Toy Theatre's: its front, with the curtains drawn aside and somebody declaiming.
const PLAYHOUSE = { plate: [[92, 62, 44], [48, 30, 24]], palette: { r: [194, 32, 63], R: [138, 18, 44], g: [239, 178, 30], G: [176, 120, 20], s: [156, 198, 220], t: [91, 138, 52], b: [31, 74, 134], h: [74, 58, 48], f: [246, 207, 174], w: [247, 240, 221], o: [122, 69, 38], y: [255, 226, 120], k: [29, 24, 21] }, rows: [
  "........gggg........", ".gggggggwwwwggggggg.", ".rrrrrrrrrrrrrrrrrr.", ".rRrrRrrRrrRrrRrrRr.", ".gRggRggRggRggRggRg.", ".grrRssssssssssRrrg.", ".grrRsssshhsssfRrrg.", ".grRssssshfssbsRrrg.", ".grRsssssffsbsssRrg.", ".grRssssbbbbssssRrg.",
  ".gggssfbbbbsssssggg.", ".grssssgggsssstssRg.", ".gRsststwwwttttttRg.", ".gRtttttwtwtttttttg.", ".gtttttwwtwwttttttg.", ".goooohhoohhoooooog.", ".oyooyooyooyooyooyo.", ".kkkkkkkkkkkkkkkkkk.", ".ggggggggggggggggggg", "...................."] };
add("Games", "toytheatre", "Toy Theatre", PLAYHOUSE, () => import("./toytheatre.js"), { opens: [".play"], about: "Plays in paper, a penny plain and twopence coloured, to colour, perform and write." });
// Changeling's: somebody whose other half is a dragon.
const HALVES = { plate: [[70, 52, 100], [28, 20, 48]], palette: { k: [18, 12, 24], h: [138, 76, 40], s: [240, 192, 152], b: [122, 72, 184], B: [84, 46, 134], y: [248, 208, 72], r: [208, 48, 56], R: [138, 28, 48], o: [240, 176, 80], w: [255, 255, 250] }, rows: [
  "................w...", "......kkkkk..kkww...", ".....khhhhkrkkww....", "....khhhhhkrrrwk....", "....khhhhhkrrrrrk...", "....khssshkrrrrrrk..", "....khsksskryyrrrk..", "....khsksskrykrrrrk.", "....kssssskrrrrrrrk.", ".....ksssskrrwrwrrk.",
  "......kssskrrkkkkk..", "....kkbbbbkrrrk.....", "...kbbbbbbkrrrrkk...", "..kbbbbbbbkoorrrrk..", "..kbbBbbbbkooorrrrk.", "..kbbBbbbbkoorrRrrk.", "..kssByyyykooorRrrk.", "..kssBbbbbkoorrRwwk.", "...kkBbbbbkooorrkk..", "....kBBBBBkoorrRk..."] };
add("Games", "changeling", "Changeling", HALVES, () => import("./changeling.js"), { single: true, about: "Ten levels of dungeon in tiles, with potions, scrolls and wands, monsters to tame, and a shape that seldom stays the same." });
add("Games", "grognard", "Grognard", COUNTER, () => import("./grognard.js"), { single: true, about: "Wargames with hexagons and counters: thirty-six scenarios to choose from." });
add("Games", "penultimate", "Penultimate", CASTLE, () => import("./penultimate.js"), { single: true, about: "Wander the realm of Lord Canadian, and win back what Moosedain the Wicked stole." });
add("Games", "appleblossom", "Apple Blossom Village", BLOSSOM, () => import("./appleblossom.js"), { single: true, about: "Farm, fish and fall in love in a village by the sea." });
add("Games", "tilerpg", "TileRPG", TILES, () => import("./tilerpg.js"), { single: true, about: "Role-playing games of tiles: seventeen to choose from, from Arkham in 1925 to a summer in Greece." });
add("Games", "blobber", "BlobberRPG", PASSAGE, () => import("./blobber.js"), { single: true, about: "Dungeons seen through the eyes of a party of six: seven games to choose from, from a haunted crypt to Port Valencia, Florida." });
add("Games", "fittingroom", "Fitting Room", MIRRORS, () => import("./fittingroom.js"), { about: "A paper doll in the round: dress her, turn her, and take her somewhere." });
add("Games", "buddy", "Desktop Buddy", "buddy", () => import("./buddy.js"), { single: true, about: "A little friend who lives on the desktop." });
add("System", "files", "Files", "folder", () => import("./files.js"), { hidden: true, about: "Shows what is on the disk." });
add("System", "clock", "Clock", "clock", () => import("./clock.js"), { about: "Eleven clocks, with alarms." });
add("System", "sysinfo", "About This Computer", "sysinfo", () => import("./sysinfo.js"), { single: true, about: "What RetroUI can tell about the machine it is running on." });
add("System", "taskmgr", "Task Manager", "taskmgr", () => import("./taskmgr.js"), { single: true, about: "What is running on the desktop." });
add("System", "settings", "Control Panels", "settings", () => import("./settings.js"), { single: true, about: "Theme, desktop and fonts." });
add("System", "tour", "Widget Tour", "desktop", () => import("./tour.js"), { about: "Every control, in the current theme." });
