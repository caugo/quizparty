// Checks cards, events and walking
const assert = require("node:assert"), { read, load, between } = require("./load.cjs");
const { CARDS, EVENTS, GOAL, GATE, SHOPS, BENNY_LOOT, steal } = load(read("cards.js"), "CARDS", "EVENTS", "GOAL", "GATE", "SHOPS", "BENNY_LOOT", "steal");

const player = (pos = 10, coins = 6, cards = []) => ({ name: "x", pos, coins, cards: [...cards], slowed: false });
const card = name => CARDS.find(c => c.name === name), event = name => EVENTS.find(e => e.name === name);
const positions = players => players.map(p => p.pos), money = players => players.map(p => p.coins);

// ---------- Cards ----------
{
  const me = player(), other = player(20), buff = {};
  ["Doppelschritt", "Halbe-halbe", "Zweite Chance", "Rempler"].forEach(n => card(n).run(me, other, buff));
  assert.deepEqual(buff, { double: true, half: true, chance: true, bump: true });
  card("Langfinger").run(me, other, buff); assert.equal(me.coins, 12);
  card("Klebefalle").run(me, other, buff); assert(other.slowed);
  assert(!card("Kartenklau").canUse(me, other));
  other.cards = [2]; assert(card("Kartenklau").canUse(me, other));
  card("Kartenklau").run(me, other, buff); assert.deepEqual([me.cards, other.cards], [[2], []]);
  assert(card("Rempler").canUse(player(3), player(5)) && !card("Rempler").canUse(player(5), player(5)));
}

// ---------- Single events ----------
{
  const a = player(), b = player(20);
  event("Platztausch").run(a, [b]); assert.deepEqual(positions([a, b]), [20, 10]);
  event("Platztausch").run(a, [b]); assert.equal(a.coins, 14);                       // already in front: coins instead
  event("Piratenbeute").run(a, [b]); assert.equal(b.coins, 3);
  const four = [player(30), player(20), player(25), player(2)];
  event("Riesenwelle").run(four[1], [four[0], four[2], four[3]]); assert.deepEqual(positions(four), [26, 20, 21, 0]);
  const pot = [player(1, 2), player(1, 5), player(1, 4)];
  assert.match(event("Münzduell").run(pot[0], [pot[1], pot[2]], [5, 4]), /9/); assert.deepEqual(money(pot), [11, 0, 0]);
}
EVENTS.forEach(e => assert(!!e.roll !== !!e.run, `${e.name}: either rolls or acts`));

// ---------- Every event that can come up changes something for every winner ----------
const pick = list => list[Math.floor(Math.random() * list.length)];
for (let i = 0; i < 60000; i++) {
  const players = Array.from({ length: pick([2, 3, 4]) }, () => player(pick([0, 2, 4, 9, 21, 48]), pick([0, 1, 5, 9]), pick([[], [1], [1, 2, 3]])));
  for (const e of EVENTS.filter(e => e.run && e.weight)) {
    if (e.canUse && !players.every(p => e.canUse(p, players.filter(o => o !== p)))) continue;
    const after = structuredClone(players), winner = pick([...players.keys()]), text = e.run(after[winner], after.filter((_, k) => k !== winner));
    assert.notDeepEqual(after, players, e.name);
    assert(!/ 0 /.test(text), text);
    assert(after.every(p => p.coins >= 0 && p.pos >= 0 && p.cards.length <= 3), e.name);
  }
}

// ---------- Walking: shops, pets, bumping, barrier ----------
{
  const game = read("game.js"), state = { pets: [{ field: 20, who: 0 }, { field: 30, who: 1 }] };
  const advance = new Function("SHOPS", "GOAL", "GATE", "steal", "BENNY_LOOT", "s", `let hasLeft = [];
    ${between(game, "const activePlayers =", "const nextPlayer =")} ${between(game, "const advance =", "\n};")}\n}; return advance;`)(SHOPS, GOAL, GATE, steal, BENNY_LOOT, state);

  let players = [player(5), player(8)], walk = advance(players, 0, 6, "question", true);
  assert.deepEqual([players[0].pos, walk.rest, walk.stopped, walk.bumped.length], [7, 4, true, 0]);       // stops at the shop
  walk = advance(players, 0, walk.rest, "question", walk.bump);
  assert.deepEqual([positions(players), walk.bumped, walk.rest], [[11, 6], [1], 0]);                       // then bumps the opponent back
  players = [player(48), player(1)]; advance(players, 0, 6, "question"); assert.equal(players[0].pos, GATE); // nobody passes the barrier by rolling
  state.pets[0].who = -1;
  players = [player(18), player(1)]; walk = advance(players, 0, 5, "question");
  assert.deepEqual([players[0].pos, walk.rest, walk.stopped], [20, 3, true]);                              // stops at a hungry pet
  state.pets = [{ field: 20, who: 1 }, { field: 30, who: 0 }];
  players = [player(25), player(26)]; walk = advance(players, 0, 2, "question");
  assert.deepEqual([walk.loot, money(players)], [3, [9, 3]]);                                              // Benny steals when overtaking
  state.pets = [{ field: 20, who: -1 }, { field: 30, who: 0 }];
  players = [player(25, 0), player(26, 2), player(27, 9), player(28, 9)]; walk = advance(players, 0, 3, "question", true);
  assert.deepEqual([positions(players), walk.bumped, walk.loot], [[28, 24, 25, 26], [1, 2, 3], 8]);
}
console.log("rules ok");
