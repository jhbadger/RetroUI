// Changeling's pictures of creatures and things, as letters.  art.js colours them in.
//
// Rows of eight are half a picture, and the other half is its mirror image.  Pictures with fewer than
// sixteen rows stand on the ground.  a, b, c and d are colours of the creature's own; the rest are:
export const INK = { k: "#1c1622", w: "#f8f4ec", r: "#e03838", y: "#f8d048", g: "#a8acb8", G: "#686c7c", n: "#8a5a34", N: "#5c3a24", s: "#f0c098", S: "#c88c68", o: "#f08830", p: "#f090a8", l: "#80c850", u: "#5888e0" };

export const SHAPE = {
  human: ["......hh", ".....hhh", "....hhhh", "....hsss", "....hsks", ".....sss", "....aass", "...aaaaa", "..aaaaaa", "..bbaaaa", "..bbayyy", "..ssaaaa", "....aaaa", "....bbbb", "....NN..", "...NNN.."],
  rat: ["..aa............", ".apa...aaaa.....", ".aaaaaaaaaaa....", "akaaaaaaaaaaa...", "paaaaaaaaaaaab..", ".waabaaaabaaab..", "...bb...bb..bbb.", "..p.p..p.p....pp", "..............p."],
  newt: [".aaa............", "akaaa...........", "aaaaaaaaaa......", ".cccaaaaaaaa....", "...a.ccccaaaaa..", "..aa....aa..aaaa", ".............aa."],
  bat: [".....a..", "a....aaa", "aa...aka", "aaa..aaa", "aaaaaawa", "baaaaaaa", "b.bbaaaa", "...b.baa", "......bb", "......b."],
  magpie: ["...aaa..........", "..akaaa.........", "yyaaaaaa........", "...aaaaaaa......", "...wwwaaaaaa....", "...wwwwuuaaaaa..", "....wwwwwuuuaaaa", ".....wwwww...aaa", "......y.y.......", ".....yy.yy......"],
  canine: ["..a..a..........", "..aa.aa.........", "..aaaaa.......a.", ".akaaaa......aa.", "caaaaaaa.....aa.", "kaaaaaaaaaaaaaa.", ".ccaaaaaaaaaaa..", "...ccaaaaaaaaa..", "....caaaaaaaba..", "....aab...aabb..", "....aa.b..aa.b..", "....aa.b..aa.b..", "...aaabb.aaabb.."],
  puppy: ["..bb..bb........", "..baaaab........", ".bbkaakbb.....a.", ".b.aaaa.b....aa.", "...akka......a..", "...aaaaaaaaaaa..", "....caaaaaaaa...", "....cccaaaaaa...", "....aab..aab....", "...aaab.aaab...."],
  feline: ["..a..a..........", "..aaaaa.......a.", ".aakaka........a", ".aaapaa........a", "..aaaaaaaaaaa.aa", "...ccaaaaaaaaaa.", "....caaaaaaaaa..", "....caaaaaaaab..", "....aab...aabb..", "....aa.b..aa.b..", "...aaabb.aaabb.."],
  kitten: ["..a...a.........", "..aa.aa.......a.", "..aaaaa........a", "..akaka........a", "..aapaa.......aa", "...aaaaaaaaaaa..", "....caaaaaaaa...", "....caaaaaaab...", "....aa.b.aa.b..."],
  goblin: ["......aa", "a....aaa", "aa..aaaa", ".aaaaaya", "..baaaaa", "....akww", ".....aaa", "...ddddd", "..addddd", "..a.dddd", "..aa.ddd", ".....dkk", "....aa..", "...aaa.."],
  puffball: [".....aaa", "...aaaaa", "..aacaaa", ".aaaaaac", ".acaaaaa", "aaaaacaa", "aaaaaaaa", ".bbbbbbb", "...cckcc", "...ccccc", "...ccckk", "....cccc"],
  snake: ["....aaa.........", "...akaaa........", "r.aaaaaaa.......", ".rr...baa.......", ".....bbaa..aaa..", "....bbaa..aaaaa.", "...baaa..baabaa.", "...baaaaabaabaa.", "....baaaaaab.baa", ".....cccccc...ca"],
  frog: ["...aaa..", "...aka..", "..aaaaaa", ".aaaaaaa", ".abbbbbb", "aaaccccc", "aaaacccc", "a.aaaccc", "aa.a.aa.", ".aaaa.aa"],
  sheep: ["......wwwwwww...", "....wwwwwwwwww..", ".kkkwwwwwwwwwww.", "kkkkkwwwgwwwwgw.", "kwkkkwwwwwwwwww.", "kkkkwwwgwwwwwww.", ".kkwwwwwwwwgwww.", "...wwwwwwwwwww..", "....wwwwwwwww...", ".....k.k..k.k...", ".....k.k..k.k...", ".....k.k..k.k..."],
  imp: ["..a.....", "..aa..aa", "...aaaaa", "....aaya", "c...aaaa", "cc...www", "ccc.aaaa", "cccaaaaa", "c.caabba", "..aaabba", "...a.aaa", "....aaaa", "....aa..", "...bb..."],
  slime: ["......aa", "....aaaa", "...aacca", "..aacaaa", "..aaawwa", ".aaaawka", ".aaaaaaa", "aaaaaaab", "aaaaaaaa", "bbaaaaaa", ".bbbbbbb"],
  horse: ["...a.a..........", "...aaaad........", "..aakaadd.......", ".aaaaaaadd......", ".aaa.aaaadd...d.", ".....aaaaaaaaadd", ".....aaaaaaaaadd", "......aaaaaaaadd", "......aaaaaaaa.d", "......aab..aab.d", "......aa.b.aa.b.", "......aa.b.aa.b.", "......aa.b.aa.b.", "......dd.d.dd.d."],
  zombie: ["......dd", ".....ddd", ".....aaa", ".....aka", ".....aaa", "aa...akk", "aaaa..aa", "..aabbbb", "....bbbb", "....bbbb", "....bnbb", "....bbbb", "....cccc", "....cc.c", "....cc..", "...aaa.."],
  orc: ["...g..aa", "...ggaaa", "....aaaa", "...aaaka", "...aaaaa", "....waaa", ".....akk", ".aaggggg", ".aaggGgg", ".aa.gggg", ".aa.GyyG", ".aa.nnnn", "....nnnn", "....aa..", "....aa..", "...nnn.."],
  skeleton: [".....www", "....wwww", "....wkkw", "....wwww", ".....wkw", ".......w", "..wwwwww", "..w...ww", "..w.wwww", "..w...ww", "..w..www", "....wwww", "....w...", "....w...", "....w...", "...ww..."],
  spider: ["a...a...", ".a.aa..a", ".a.a.aaa", "a.aa.aaa", "a.a.aaab", ".aaaaaba", "...aaaaa", "aaaaaara", "a..aaraa", "a.aa.aaa", "..a...aa", ".a....w.", ".a......"],
  bear: ["...aa...", "...aaaaa", "...aaaaa", "...aakaa", "..aaaacc", "..aaaack", ".aaaaacc", ".aaaaaaa", "aaaaaacc", "aaaaaccc", "aabaaccc", "bbbaaccc", ".aaaaaaa", ".aaaaa.a", ".aaaa...", "wawaw..."],
  witch: [".......a", "......aa", "......aa", ".....aaa", ".....ddd", "..aaaaaa", "....hlll", "....hlkl", "....hlll", "....hhll", "...aaaaa", "..aaaaaa", "..llaaaa", "...aaaaa", "...aaaaa", "..aaaaaa"],
  ghost: ["......aa", "....aaaa", "...aaaaa", "...aakka", "...aakka", "...aaaaa", "...aaakk", "a.aaaaak", "aaaaaaaa", ".aaaaaaa", "..aaaaaa", "..baaaaa", "..bbaaaa", "...bbaab", "...b.bb.", "......b."],
  doppelganger: ["......aa", ".....aaa", "....aaaa", "....aaaa", "....aaaa", ".....aaa", "......aa", "...bbbbb", "..bbbbbb", "..bbbbbb", "..aabbbb", "..aabbbb", "..a.bbbb", "....bbbb", "....bb..", "...bbb.."],
  centaur: ["..nnn...........", "..nss...........", "..sks...........", "..sss...........", ".ddddd..........", "s.ddds..........", "s.sssaaaaaaaa.b.", "ys.ssaaaaaaaaabb", ".y..aaaaaaaaaabb", "....aaaaaaaaaa.b", "....aab...aab..b", "....aa.b..aa.b..", "....aa.b..aa.b..", "....bb.b..bb.b.."],
  ogre: ["......aa", ".....aaa", "....aaaa", "...aaaka", "....aaaa", "....awkk", "..aaaaaa", ".aaaaaaa", "aaaaaaaa", "aaaaaaaa", "aa.aaccc", "aa.ddddd", "aa.ddddd", "...ddddd", "...aaa..", "..aaaa.."],
  troll: ["....d.dd", "....dddd", "....aaaa", "...aaaya", "...aaaaa", "....aaaa", "....wakk", ".aaaaaaa", "aaaaaaaa", "aabaaaac", "aa.aaacc", "aa.aaacc", "aa.ddddd", "aa.aaaaa", ".a.aaa..", "..aaaa.."],
  golem: ["....aaaa", "....aaaa", "....ayya", "....aaaa", ".aaabbbb", "aaaaaaaa", "aaaaaaca", "aabaaaac", "aa.aaaaa", "aa.aacaa", "aaabbbbb", "aaaaaaaa", "...aaaa.", "...aaab.", "...aaab.", "..aaaab."],
  minotaur: ["w.......", "ww..aaaa", ".wwwaaaa", "...aaaaa", "....aaka", ".....aaa", ".....acc", ".aaaaack", "aaaaaaaa", "aaaaaaaa", "aa.aaaaa", "aa.aaaaa", ".s.ddddd", "...ddddd", "...aa...", "..kkk..."],
  lizard: ["....d.d.........", ".aaaadadd.......", "aayaaaaaadd.....", "aaaaaaaaaaaad...", "w.waaaaaaaaaaa..", "...ccaaaaaaaaaa.", "....cccccccaaaaa", "....aa....aa.aaa", "...aa....aa...aa", "..www...www.aaa."],
  wyvern: ["a......a", "aa.....a", "aaa...aa", "bbaa..aa", "bbbaa.ay", "bbbbaaaa", "b.bbbaaa", "..b.baaw", "....baac", ".....acc", ".....acc", ".....aac", "......aa", ".....aa.", "....ww..", "........"],
  vampire: [".....kkk", "....kkkk", "....akka", "....aaaa", "....arka", "....aaaa", "..d..aww", ".ddr..aa", ".dddrkkw", ".dddrkkw", "dddddkkw", "ddddkkkk", "dddakkkk", "ddd.kkkk", "dd..kk..", "d..kkk.."],
  dragon: ["......bb.....bb.", ".d...bbbb...bbb.", ".aad.bbbbb.bbbb.", "aayaa.bbbbbbbb..", "aaaaaa.bbbbbb...", "w.waaaaabbbbb..a", ".....aaaaaaaa..a", ".....caaaaaaaa.a", ".....ccaaaaaaaaa", "......ccaaaaaaa.", "......aac..aaa..", ".....aaa..aaaa..", "....www...www..."],
};
/** which picture a creature has, and its colours: a, b (darker), c (lighter), d, h */
export const LOOK = {
  human: ["human", { h: "#8a4c28" }], rat: ["rat", { a: "#988878" }], newt: ["newt", { a: "#e08038", c: "#f8d070" }], bat: ["bat", { a: "#7860a0" }],
  magpie: ["magpie", { a: "#2c2c40" }], jackal: ["canine", { a: "#c89858", c: "#f0d8a8" }], goblin: ["goblin", { a: "#70a848", d: "#8a5a34" }], puffball: ["puffball", { a: "#c85888", c: "#f8e0d0" }],
  snake: ["snake", { a: "#48a850", c: "#d8e080" }], kitten: ["kitten", { a: "#f0a048", c: "#fff0d8" }], puppy: ["puppy", { a: "#d8a868", c: "#f8ead0", b: "#8a5a34" }], frog: ["frog", { a: "#58b048", c: "#e8e8a0" }],
  sheep: ["sheep", {}], imp: ["imp", { a: "#d84848", c: "#883048" }], slime: ["slime", { a: "#58c878", c: "#c8f8d0" }], cat: ["feline", { a: "#e09040", c: "#fff0d8" }],
  dog: ["canine", { a: "#c08848", c: "#f0dcb8" }], pony: ["horse", { a: "#c08858", d: "#f0dca8" }], zombie: ["zombie", { a: "#90a878", b: "#685878", c: "#484058", d: "#483830" }], orc: ["orc", { a: "#88986c" }],
  wolf: ["canine", { a: "#80889c", c: "#d0d4dc" }], skeleton: ["skeleton", {}], spider: ["spider", { a: "#584868", b: "#c04858" }], bear: ["bear", { a: "#805030", c: "#c89868" }],
  witch: ["witch", { a: "#583888", d: "#e8b840", h: "#d86830" }], ghost: ["ghost", { a: "#c8e0f0", b: "#88a8c8" }, 0.8], doppelganger: ["doppelganger", { a: "#e8dce0", b: "#8890a0" }], centaur: ["centaur", { a: "#a87048", b: "#60381c", d: "#488858" }],
  ogre: ["ogre", { a: "#c89868", c: "#e0b888", d: "#705038" }], panther: ["feline", { a: "#403c58", c: "#5c5878" }], warhound: ["canine", { a: "#584038", c: "#a87850" }], warhorse: ["horse", { a: "#686878", d: "#282430" }],
  winterwolf: ["canine", { a: "#b8dcf0", c: "#f8ffff" }], basilisk: ["lizard", { a: "#589050", c: "#d0d088", d: "#e04848" }], troll: ["troll", { a: "#589078", c: "#90c0a0", d: "#a84848" }], golem: ["golem", { a: "#a08c78", c: "#605040" }],
  minotaur: ["minotaur", { a: "#985838", c: "#e0b090", d: "#b83838" }], salamander: ["lizard", { a: "#e85028", c: "#f8c040", d: "#f8e060" }], wyvern: ["wyvern", { a: "#5878a8", b: "#384c78", c: "#b8d0e0" }], vampire: ["vampire", { a: "#e8dce8", d: "#a82038" }],
  whelp: ["dragon", { a: "#e87850", b: "#b04838", c: "#f8d898", d: "#f8d048" }], dragon: ["dragon", { a: "#c02830", b: "#801c30", c: "#f0b050", d: "#f8d048" }], wyrm: ["dragon", { a: "#90e0e8", b: "#5898c8", c: "#f0ffff", d: "#f8f8ff" }],
};

export const THING = {
  potion: ["......nn", "......nn", ".....www", "......wa", "......wa", ".....waa", "....waaa", "...waaaa", "...wcaaa", "...wcaaa", "...waaaa", "....wwww"],
  scroll: ["..wwwwwwwwwwww..", ".gwwwwwwwwwwwwg.", ".ggwwwwwwwwwwgg.", "...wGGwGGGwGw...", "...wwwwwwwwww...", "...wGGGwGwGGw...", "...wwwwwwwwww...", "...wGwGGGwwww...", "...wwwwwwwwww...", "..wwwwwwwwrrww..", ".gwwwwwwwwrrwwg.", ".ggggggggggggg.."],
  wand: ["............yy..", "...........yccy.", "...........yccy.", "..........aayy..", ".........aa.....", "........aa......", ".......aa.......", "......aa........", ".....aa.........", "....aa..........", "...aa...........", "..aa............"],
  ring: ["......aa", ".....aac", "......aa", "....yyyy", "...yy...", "..yy....", "..yy....", "..yy....", "...yy...", "....yyyy"],
  dagger: ["...........ww...", "..........wwg...", ".........wwg....", "........wwg.....", ".......wwg......", "....y.wwg.......", "....yywg........", ".....yy.........", "....nyyy........", "...nn...........", "..nn............"],
  dart: ["..........w.....", ".........ww.....", "........gw......", ".......n........", "......n.........", ".....n..........", "..r.n...........", "..rr............", "..rrr..........."],
  mace: ["..........gg....", ".........gwgg...", "........ggwggg..", "........gggggg..", ".........gggg...", "........nngg....", ".......nn.......", "......nn........", ".....nn.........", "....nn..........", "...nn..........."],
  spear: ["............ww..", "...........wwg..", "..........wwg...", "..........gg....", ".........n......", "........n.......", ".......n........", "......n.........", ".....n..........", "....n...........", "...n............", "..n............."],
  sword: ["............www.", "...........wwwg.", "..........wwwg..", ".........wwwg...", "........wwwg....", ".......wwwg.....", "..y...wwwg......", "..yy.wwwg.......", "...yywwg........", "....yyg.........", "...nnyyy........", "..nn..yy........", ".nn............."],
  axe: [".......gg.......", "......gwwg.n....", ".....gwwwgnn....", ".....gwwwnn.....", ".....gwwnnwgg...", "......gnnwwwg...", "......nngwwwg...", ".....nn..gwg....", "....nn....g.....", "...nn...........", "..nn............"],
  greatsword: [".............www", "............wwug", "...........wwug.", "..........wwug..", ".........wwug...", "........wwug....", ".......wwug.....", ".yy...wwug......", "..yy.wwug.......", "...yywug........", "....yyg.........", "...rryyy........", "..rr..yyy.......", ".yy............."],
  leather: ["..aa....", ".aaaaa..", "aaaaaaaa", "aaaaaaaa", "aa.aaaaa", "...aaaaa", "...aaaaa", "...bbbyy", "...aaaaa", "...aaaaa"],
  buckler: ["......aa", "....aaaa", "...aaaaa", "..aaaaaa", "..aaaacc", "..aaaacc", "..aaaaaa", "...aaaaa", "....aaaa", "......aa"],
  shield: ["..aaaaaa", "..abbbbb", "..abbbyy", "..abbbyy", "..abyyyy", "..abyyyy", "..abbbyy", "..abbbyy", "...abbyy", "...abbbb", "....abbb", ".....aab", "......aa"],
  ration: ["....nn..", "...nnNNN", "..nnnnnn", ".nnwwwww", ".nnnnnnn", ".nnnrrrr", ".nnnnnnn", ".nnnnnnn", "..NNNNNN"],
  meat: [".....rrrrr......", "...rrrrrrrrr....", "..rrppprrrrrr...", "..rppprrrrrrrw..", "..rrrrrrrrrrrww.", "..NrrrrrrrrrNww.", "...NNrrrrrNNw...", ".....NNNNN......"],
  apple: ["........nll.....", "........nll.....", "....rrr.n.rr....", "...rrrrrrrrrr...", "..rrwrrrrrrrrr..", "..rwwrrrrrrrrr..", "..rrrrrrrrrrrr..", "..rrrrrrrrrrrr..", "...rrrrrrrrrr...", "....rrrrrrrr....", ".....rrr.rr....."],
  gold: ["......yy........", ".....yyyy...yy..", ".....yooy..yyyy.", "..yy..yy...yooy.", ".yyyy...yy..yy..", ".yooy.yyyyy.....", "..yy..yooyy..yy.", "....yyyyyy..yyyy", "...yyyyoyyy.yooy", "....yooyy....yy."],
  heart: ["...aaaa.........", "..aaccaaa..aaaa.", ".aaccaaaaaaaaaaa", ".aacaaaaaacaaaab", ".aaaaaaaacaaaabb", ".aaaaaaacaaaaabb", "..aaaaacaaaaabb.", "...aaaacaaaabb..", "....aaaacaabb...", ".....aaaabbb....", "......aabbb.....", ".......abb......", "........b......."],
};
export const THINGLOOK = { leather: { a: "#a87040", b: "#6c4428" }, scale: { a: "#7c98a8", b: "#4c6474" }, plate: { a: "#d0d8e4", b: "#8890a8" }, buckler: { a: "#a06c3c", c: "#d8dce4" }, shield: { a: "#c8ccd8", b: "#3c60a8" }, heart: { a: "#a8f0f8", b: "#68b0d8", c: "#ffffff" } };
