#!/usr/bin/env node
// Checks Euchre's rules and its computer players, without a browser:
//
//     node pwa/tools/check_euchre.mjs [games]
import { Euchre, SUITS, RANKS, choose, imagined, power, sorted, suitOf, thumb } from "../js/apps/euchre-rules.js";

let passed = 0, failed = 0;
const ok = (v, what) => (v ? passed++ : (failed++, console.log("FAIL:", what)));
const eq = (got, want, what) => ok(JSON.stringify(got) === JSON.stringify(want), `${what}: ${JSON.stringify(got)}, not ${JSON.stringify(want)}`);
const card = (s) => SUITS.indexOf(s.at(-1)) * 6 + RANKS.indexOf(s.slice(0, -1)), cards = (s) => s.split(" ").map(card);
let seed = 1;
const random = () => { // the same numbers every time
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

// ---- the order of the cards
const H = 1, D = 2;
eq(cards("9♥ A♥ J♦ J♥ 10♥ K♥ Q♥").sort((a, b) => power(b, H, H) - power(a, H, H)), cards("J♥ J♦ A♥ K♥ Q♥ 10♥ 9♥"), "trumps in order");
ok(suitOf(card("J♦"), H) === H && suitOf(card("J♦"), 0) === D, "the left bower is a trump");
ok(power(card("A♣"), H, 0) === 0 && power(card("9♥"), H, 0) > power(card("A♠"), H, 0), "a trump beats the suit led, another suit doesn't");
eq(sorted(cards("9♠ J♦ A♥ J♥ K♦"), H), cards("J♥ J♦ A♥ 9♠ K♦"), "a hand in order");

// A hand set up by hand: everybody's cards, the card turned up, and who deals.
function set(hands, up, dealer, more = {}) {
  const g = new Euchre({ random });
  return Object.assign(g, { hands: hands.map(cards), up: card(up), dealer, turn: (dealer + 1) % 4 }, more);
}
const EVEN = ["J♥ J♦ A♥ A♠ A♣", "9♠ 10♠ 9♣ 10♣ 9♦", "Q♠ K♠ Q♣ K♣ 10♦", "J♠ J♣ Q♦ K♦ A♦"];
const passes = (g, n) => { for (let i = 0; i < n; i++) g.do({ type: "pass" }); };
const playOut = (g) => { while (!["hand", "over"].includes(g.phase)) g.do(thumb(g)); return g; };

// ---- bidding
let g = set(EVEN, "9♥", 3);
g.do({ type: "call", suit: H, alone: false });
eq([g.phase, g.turn, g.hands[3].length, g.maker], ["discard", 3, 6, 0], "ordered up, the dealer picks up");
g.do({ type: "discard", card: card("Q♦") });
eq([g.phase, g.turn, g.hands[3].length], ["play", 0, 5], "then the one after the dealer leads");
g = set(EVEN, "9♥", 3);
passes(g, 4);
eq([g.phase, g.turn, g.can({ type: "call", suit: H, alone: false }), g.can({ type: "pass" })], ["bid2", 0, false, true], "the suit turned down can't be named");
passes(g, 4);
eq([g.phase, g.result.kind, g.scores], ["hand", "passed", [0, 0]], "all passed twice: thrown in");
g.do({ type: "next" });
eq([g.phase, g.dealer, g.turn], ["bid1", 0, 1], "and the deal moves on");
g = set(EVEN, "9♥", 3, { stick: true });
passes(g, 7);
ok(!g.can({ type: "pass" }) && thumb(g).type === "call", "a stuck dealer has to call");

// ---- following suit
g = set(["J♦ 9♠ 10♠ A♣ K♦", "A♥ 9♦ 9♣ 10♣ Q♣", "Q♠ K♠ K♣ J♣ 10♦", "J♠ A♠ Q♦ K♥ A♦"], "9♥", 0, { phase: "play", trump: H, maker: 1, turn: 1 });
g.do({ type: "play", card: card("A♥") });
g.do({ type: "play", card: card("Q♠") });
ok(g.voids[2][H], "not following is remembered");
g.do({ type: "play", card: card("K♥") });
eq(g.legal(), [card("J♦")], "the left bower has to follow trumps");
g.do({ type: "play", card: card("J♦") });
eq([g.phase, g.winner, g.tricks], ["trick", 0, [1, 0]], "and takes the ace");
g.do({ type: "next" });
eq([g.phase, g.turn], ["play", 0], "the winner leads");

// ---- alone, and the score
g = set(EVEN, "9♥", 3);
g.do({ type: "call", suit: H, alone: true });
g.do({ type: "discard", card: card("9♥") });
playOut(g);
eq([g.scores, g.result.kind, g.hands[2].length], [[4, 0], "march", 5], "all five alone: four points, and the partner sat out");
g = set(EVEN, "9♥", 2);
g.turn = 0;
g.do({ type: "call", suit: H, alone: true });
eq([g.phase, g.turn, g.hands[2].length], ["play", 3, 5], "a dealer who sits out doesn't pick up");
for (const [won, side, points, alone] of [[5, 0, 2, false], [4, 0, 1, false], [3, 0, 1, true], [2, 1, 2, false], [0, 1, 2, true]]) {
  g = set(EVEN, "9♥", 3, { phase: "trick", trump: H, maker: 0, alone, tricks: [won, 5 - won] });
  g.do({ type: "next" });
  eq([g.result.side, g.result.points], [side, points], `${won} tricks${alone ? " alone" : ""}`);
}
g = set(EVEN, "9♥", 3, { phase: "trick", trump: H, maker: 0, tricks: [3, 2], scores: [9, 8] });
g.do({ type: "next" });
eq([g.phase, g.actions()], ["over", []], "ten points end the game");

// ---- many games: nothing illegal, nothing lost, nobody peeks
const games = Number(process.argv[2]) || 40, wins = [0, 0], kinds = {};
let hands = 0, slow = 0;
for (let n = 0; n < games; n++) {
  g = new Euchre({ stick: n % 2 === 1, random });
  const good = Math.floor(n / 2) % 2; // the side that thinks ahead
  while (g.phase !== "over") {
    const all = [...g.hands.flat(), ...g.played, ...(g.down === null ? [] : [g.down])];
    if (new Set(all).size !== all.length) ok(false, "a card is there twice");
    let a = { type: "next" };
    if (!["trick", "hand"].includes(g.phase)) {
      const im = imagined(g, random), me = g.turn;
      if (JSON.stringify(im.hands[me]) !== JSON.stringify(g.hands[me]) || im.hands.some((h, i) => h.length !== g.hands[i].length)
        || im.hands.some((h, i) => i !== me && h.some((c) => g.trump !== null && g.voids[i][suitOf(c, g.trump)]))) ok(false, "an imagined deal doesn't fit");
      const at = [...im.hands.flat(), ...im.played];
      if (new Set(at).size !== at.length) ok(false, "an imagined deal has a card twice");
      const t0 = performance.now();
      a = choose(g, me % 2 === good ? "good" : "easy", { tries: 60, ms: 1e9, random });
      slow = Math.max(slow, performance.now() - t0);
      if (!g.can(a)) ok(false, `not allowed: ${JSON.stringify(a)}`);
    }
    if (g.phase === "hand") {
      hands++;
      kinds[g.result.kind + (g.alone ? " alone" : "")] = (kinds[g.result.kind + (g.alone ? " alone" : "")] || 0) + 1;
    }
    const back = Euchre.from(JSON.parse(JSON.stringify(g)));
    if (JSON.stringify(back) !== JSON.stringify(g)) ok(false, "a saved game comes back different");
    g.do(a);
  }
  wins[g.scores[good] >= g.target ? 0 : 1]++;
}
ok(wins[0] > wins[1], `thinking ahead wins more often: ${wins}`);
console.log(`${passed} passed, ${failed} failed.  ${games} games, ${hands} hands: Good won ${wins[0]}, Easy ${wins[1]}; slowest choice ${slow.toFixed(0)} ms; ${JSON.stringify(kinds)}`);
process.exit(failed ? 1 : 0);
