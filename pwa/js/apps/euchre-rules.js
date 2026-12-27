// The rules of Euchre, and the computer's players.  Nothing here draws, so
// tools/check_euchre.mjs can play it without a browser.
//
// A card is a number: suit * 6 + rank, the ranks being 9 10 J Q K A and the suits
// ♠♥♦♣.  Seats go clockwise: 0 is the person, 1 West, 2 the partner, 3 East.
export const SUITS = "♠♥♦♣", RANKS = ["9", "10", "J", "Q", "K", "A"], NAMES = ["Spades", "Hearts", "Diamonds", "Clubs"];
const JACK = 2, ACE = 5;
export const suit = (c) => Math.floor(c / 6), rank = (c) => c % 6;
export const twin = (s) => 3 - s; // the other suit of the same colour
export const name = (c) => RANKS[rank(c)] + SUITS[suit(c)];
const right = (t) => t * 6 + JACK, left = (t) => twin(t) * 6 + JACK;
// The suit a card counts as: the left bower is a trump.
export const suitOf = (c, trump) => (trump !== null && c === left(trump) ? trump : suit(c));
// How high a card is in a trick that was led in the suit `led`; 0 cannot win.
export function power(c, trump, led) {
  if (c === right(trump)) return 30;
  if (c === left(trump)) return 29;
  if (suit(c) === trump) return 20 + rank(c);
  return suit(c) === led ? 1 + rank(c) : 0;
}
// In the order they are held: trumps first, then the colours alternating.
export function sorted(hand, trump = null) {
  const first = trump ?? 0, order = [first, trump === null ? 1 : [1, 0, 0, 1][first], twin(first)];
  order.push([0, 1, 2, 3].find((s) => !order.includes(s)));
  const key = (c) => order.indexOf(suitOf(c, trump)) * 100 - (trump === null ? rank(c) : power(c, trump, suit(c)));
  return [...hand].sort((a, b) => key(a) - key(b));
}
function shuffled(a, random) {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Phases: bid1 (order up or pass), discard (the dealer has six cards), bid2 (name
// another suit), play, trick (a trick lies finished), hand (the hand is scored), over.
export class Euchre {
  constructor({ stick = false, target = 10, random = Math.random } = {}) {
    Object.defineProperty(this, "random", { value: random, writable: true });
    Object.assign(this, { stick, target, scores: [0, 0], dealer: Math.floor(random() * 4) });
    this.deal();
  }
  deal() {
    const deck = shuffled([...Array(24).keys()], this.random);
    this.hands = [0, 1, 2, 3].map((i) => deck.slice(i * 5, i * 5 + 5));
    this.up = deck[20]; // the card turned up
    this.down = null; // what the dealer threw away, which only the dealer may know
    this.took = false; // whether the dealer picked the card up
    this.phase = "bid1";
    this.turn = (this.dealer + 1) % 4;
    this.trump = this.maker = null;
    this.alone = false;
    this.said = [null, null, null, null];
    this.trick = [];
    this.leader = this.winner = null;
    this.tricks = [0, 0];
    this.played = [];
    this.voids = [0, 1, 2, 3].map(() => [false, false, false, false]); // seen not to follow
    this.result = null;
  }
  get out() { // the partner of somebody playing alone
    return this.alone ? (this.maker + 2) % 4 : -1;
  }
  after(seat) {
    const s = (seat + 1) % 4;
    return s === this.out ? (s + 1) % 4 : s;
  }
  legal(seat = this.turn) {
    const hand = this.hands[seat];
    if (!this.trick.length) return hand;
    const led = suitOf(this.trick[0].card, this.trump), same = hand.filter((c) => suitOf(c, this.trump) === led);
    return same.length ? same : hand;
  }
  // Everything the one whose turn it is may do.
  actions() {
    if (this.phase === "play") return this.legal().map((card) => ({ type: "play", card }));
    if (this.phase === "discard") return this.hands[this.dealer].map((card) => ({ type: "discard", card }));
    if (this.phase === "bid1") return [{ type: "pass" }, { type: "call", suit: suit(this.up), alone: false }, { type: "call", suit: suit(this.up), alone: true }];
    if (this.phase === "bid2") {
      const calls = [0, 1, 2, 3].filter((s) => s !== suit(this.up)).flatMap((s) => [{ type: "call", suit: s, alone: false }, { type: "call", suit: s, alone: true }]);
      return this.stuck ? calls : [{ type: "pass" }, ...calls];
    }
    return this.phase === "over" ? [] : [{ type: "next" }];
  }
  get stuck() {
    return this.phase === "bid2" && this.stick && this.turn === this.dealer;
  }
  can(a) {
    return this.actions().some((b) => b.type === a.type && b.card === a.card && b.suit === a.suit && b.alone === a.alone);
  }
  do(a) {
    if (a.type === "pass") {
      this.said[this.turn] = "Pass";
      if (this.turn !== this.dealer) this.turn = (this.turn + 1) % 4;
      else if (this.phase === "bid1") {
        this.phase = "bid2";
        this.turn = (this.dealer + 1) % 4;
        this.said = [null, null, null, null];
      } else this._finish({ side: null, points: 0, kind: "passed" });
    } else if (a.type === "call") {
      const first = this.phase === "bid1";
      Object.assign(this, { trump: a.suit, maker: this.turn, alone: a.alone });
      this.said = [null, null, null, null];
      this.said[this.turn] = (!first ? NAMES[a.suit] : this.turn === this.dealer ? "I pick it up" : "Order it up") + (a.alone ? ", alone!" : "!");
      // (a dealer who sits out has no use for the card)
      if (first && this.dealer !== this.out) {
        this.hands[this.dealer].push(this.up);
        this.took = true;
        this.phase = "discard";
        this.turn = this.dealer;
      } else this._play();
    } else if (a.type === "discard") {
      this.hands[this.dealer] = this.hands[this.dealer].filter((c) => c !== a.card);
      this.down = a.card;
      this._play();
    } else if (a.type === "play") {
      const seat = this.turn;
      if (this.trick.length) {
        const led = suitOf(this.trick[0].card, this.trump);
        if (suitOf(a.card, this.trump) !== led) this.voids[seat][led] = true;
      }
      this.hands[seat] = this.hands[seat].filter((c) => c !== a.card);
      this.trick.push({ seat, card: a.card });
      this.played.push(a.card);
      this.turn = this.after(seat);
      if (this.trick.length === (this.alone ? 3 : 4)) {
        this.winner = this.best().seat;
        this.tricks[this.winner % 2]++;
        this.phase = "trick";
      }
    } else if (a.type === "next") {
      if (this.phase === "hand") {
        this.dealer = (this.dealer + 1) % 4;
        this.deal();
      } else if (this.tricks[0] + this.tricks[1] === 5) this._score();
      else {
        this.turn = this.leader = this.winner;
        this.trick = [];
        this.phase = "play";
      }
    }
  }
  best() {
    const led = suitOf(this.trick[0].card, this.trump);
    return this.trick.reduce((a, b) => (power(b.card, this.trump, led) > power(a.card, this.trump, led) ? b : a));
  }
  _play() {
    this.phase = "play";
    this.turn = this.leader = this.after(this.dealer);
  }
  _score() {
    const side = this.maker % 2, won = this.tricks[side];
    if (won < 3) this._finish({ side: 1 - side, points: 2, kind: "euchre" });
    else if (won < 5) this._finish({ side, points: 1, kind: "made" });
    else this._finish({ side, points: this.alone ? 4 : 2, kind: "march" });
  }
  _finish(result) {
    this.result = result;
    if (result.side !== null) this.scores[result.side] += result.points;
    this.phase = this.scores.some((s) => s >= this.target) ? "over" : "hand";
  }
  copy(random = this.random) {
    const g = Object.create(Euchre.prototype);
    Object.defineProperty(g, "random", { value: random, writable: true });
    return Object.assign(g, this, { hands: this.hands.map((h) => [...h]), said: [...this.said], trick: [...this.trick], tricks: [...this.tricks], played: [...this.played], voids: this.voids.map((v) => [...v]), scores: [...this.scores] });
  }
  // A game kept as JSON; null if it is not one.
  static from(saved) {
    if (!saved || !Array.isArray(saved.hands) || saved.hands.length !== 4 || !saved.phase) return null;
    return Object.assign(new Euchre(), saved);
  }
}

// --------------------------------------------------------------------------
// The computer's players
// --------------------------------------------------------------------------
// About how many tricks a hand is worth with this trump.
export function strength(hand, trump) {
  const trumps = hand.filter((c) => suitOf(c, trump) === trump), suits = new Set(hand.map((c) => suitOf(c, trump)));
  let n = 0;
  for (const c of trumps) n += c === right(trump) ? 1.1 : c === left(trump) ? 0.9 : [0.4, 0.42, 0, 0.5, 0.6, 0.75][rank(c)];
  for (const c of hand) if (suitOf(c, trump) !== trump && rank(c) === ACE) n += 0.55;
  if (trumps.length > 1) n += 0.2 * (4 - suits.size);
  return n;
}
// The card a dealer can best spare: a lone low one, if there is one.
function spare(hand, trump) {
  const cost = (c) => {
    const s = suitOf(c, trump);
    if (s === trump) return 50 + power(c, trump, trump);
    const lone = hand.filter((o) => suitOf(o, trump) === s).length === 1;
    return rank(c) + (rank(c) === ACE ? 10 : 0) - (lone ? 4 : 0);
  };
  return hand.reduce((a, b) => (cost(b) < cost(a) ? b : a));
}
// Rules of thumb.  Looks only at the hand of the one whose turn it is.
export function thumb(g) {
  const seat = g.turn, hand = g.hands[seat];
  if (g.phase === "discard") return { type: "discard", card: spare(hand, g.trump) };
  if (g.phase === "bid1") {
    const s = suit(g.up), mine = seat === g.dealer;
    let held = hand;
    if (mine) {
      held = [...hand, g.up];
      const gone = spare(held, s);
      held = held.filter((c) => c !== gone);
    }
    const n = strength(held, s) + (mine ? 0 : seat % 2 === g.dealer % 2 ? 0.4 : -0.5);
    return n >= 2.1 ? { type: "call", suit: s, alone: n >= 3.9 } : { type: "pass" };
  }
  if (g.phase === "bid2") {
    let best = null, most = -1;
    for (const s of [0, 1, 2, 3]) if (s !== suit(g.up)) {
      const n = strength(hand, s) + (s === twin(suit(g.up)) ? 0.05 : 0);
      if (n > most) [best, most] = [s, n];
    }
    return most >= 2.1 || g.stuck ? { type: "call", suit: best, alone: most >= 3.9 } : { type: "pass" };
  }
  if (g.phase !== "play") return { type: "next" };
  const cards = g.legal(), t = g.trump, play = (card) => ({ type: "play", card });
  if (cards.length === 1) return play(cards[0]);
  const worth = (c) => (suitOf(c, t) === t ? power(c, t, t) : rank(c)); // to lose
  const low = cards.reduce((a, b) => (worth(b) < worth(a) ? b : a)), high = cards.reduce((a, b) => (worth(b) > worth(a) ? b : a));
  if (!g.trick.length) {
    const trumps = cards.filter((c) => suitOf(c, t) === t);
    if (trumps.length && seat % 2 === g.maker % 2 && (trumps.length > 1 || worth(high) > 28)) return play(high);
    const ace = cards.find((c) => rank(c) === ACE && suitOf(c, t) !== t);
    return play(ace ?? low);
  }
  const led = suitOf(g.trick[0].card, t), now = g.best(), last = g.trick.length === (g.alone ? 2 : 3), beat = power(now.card, t, led);
  const winners = cards.filter((c) => power(c, t, led) > beat).sort((a, b) => power(a, t, led) - power(b, t, led));
  if (!winners.length || (now.seat % 2 === seat % 2 && (last || beat >= 6))) return play(low);
  return play(last || power(winners[0], t, led) >= 20 ? winners[0] : winners.at(-1));
}

// The game as it might be, for all that the one whose turn it is can tell: the
// cards out of sight are dealt again, in keeping with who has failed to follow suit.
export function imagined(g, random = Math.random) {
  const me = g.turn, seen = new Set([...g.hands[me], ...g.played, g.up]);
  if (me === g.dealer && g.down !== null) seen.add(g.down);
  const unseen = [...Array(24).keys()].filter((c) => !seen.has(c));
  const holds = g.took && me !== g.dealer && !g.played.includes(g.up) && !g.voids[g.dealer][g.trump]; // (or the dealer threw it away)
  for (let go = 0; ; go++) {
    const deck = shuffled([...unseen], random), out = g.copy(random);
    if (holds && random() < 0.95) deck.splice(0, 0, g.up);
    let good = true;
    const seats = [0, 1, 2, 3].filter((s) => s !== me).sort((a, b) => g.voids[b].filter(Boolean).length - g.voids[a].filter(Boolean).length);
    if (deck[0] === g.up && g.phase !== "discard") seats.sort((a, b) => (b === g.dealer) - (a === g.dealer));
    for (const s of seats) {
      const hand = [];
      while (hand.length < g.hands[s].length) {
        const i = deck.findIndex((c) => go > 60 || !(g.trump !== null && g.voids[s][suitOf(c, g.trump)]));
        if (i < 0) {
          good = false;
          break;
        }
        hand.push(...deck.splice(i, 1));
      }
      out.hands[s] = hand;
    }
    if (good || go > 60) {
      if (good) return out;
      return g.copy(random); // (never seen to happen)
    }
  }
}

const worthTo = (g, side, before) => {
  // points past the end of the game are worth nothing, and winning it a little more
  const gain = [0, 1].map((i) => Math.min(g.scores[i], g.target) - before[i] + (g.scores[i] >= g.target ? 1 : 0));
  return gain[side] - gain[1 - side];
};
// What each choice is worth, on average, played out from many imagined deals.
export function weigh(g, { tries = 120, ms = 150, random = Math.random } = {}) {
  const choices = g.actions(), side = g.turn % 2, sums = choices.map(() => 0), end = Date.now() + ms;
  let n = 0;
  for (; n < tries && (n < 10 || Date.now() < end); n++) {
    const deal = imagined(g, random);
    choices.forEach((a, i) => {
      const x = deal.copy(random);
      x.do(a);
      while (x.phase !== "hand" && x.phase !== "over") x.do(thumb(x));
      sums[i] += worthTo(x, side, g.scores);
    });
  }
  return choices.map((action, i) => ({ action, value: sums[i] / n }));
}
// A computer player's choice.  skill: "easy" goes by the rules of thumb, "good" thinks ahead.
export function choose(g, skill = "good", options = {}) {
  if (skill === "easy" || g.actions().length === 1) return thumb(g);
  const rule = thumb(g), same = (a) => a.type === rule.type && a.card === rule.card && a.suit === rule.suit && a.alone === rule.alone;
  // where it makes no difference, do the usual thing
  return weigh(g, options).reduce((a, b) => (b.value + (same(b.action) ? 0.03 : 0) > a.value + (same(a.action) ? 0.03 : 0) ? b : a)).action;
}
