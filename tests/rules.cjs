// Checks cards, events and walking
const assert = require("node:assert"), { read, load, between } = require("./load.cjs");
const { CARDS, EVENTS, GOAL, GATE, SHOPS, BENNY_LOOT, steal } = load(read("cards.js"), "CARDS", "EVENTS", "GOAL", "GATE", "SHOPS", "BENNY_LOOT", "steal");

const player = (pos = 10, coins = 6, cards = []) => ({ name: "x", pos, coins, cards: [...cards], slowed: false });
const card = name => CARDS.find(c => c.name.replaceAll("\u00AD", "") === name), event = name => EVENTS.find(e => e.name === name);
const positions = players => players.map(p => p.pos), money = players => players.map(p => p.coins);

// ---------- Cards ----------
{
  const me = player(), other = player(20), buff = {};
  ["Doppel-Wumms", "Laminierter Zettel", "Hätte, hätte, Fahrradkette", "Passat, linke Spur"].forEach(n => card(n).run(me, other, buff));
  assert.deepEqual(buff, { double: true, half: true, chance: true, bump: true });
  card("Rundfunkbeitrag").run(me, other, buff); assert.equal(me.coins, 12);
  card("Schienenersatzverkehr").run(me, other, buff); assert(other.slowed);
  assert(!card("Handtuch drauf").canUse(me, other));
  other.cards = [2]; assert(card("Handtuch drauf").canUse(me, other));
  card("Handtuch drauf").run(me, other, buff); assert.deepEqual([me.cards, other.cards], [[2], []]);
  assert(card("Passat, linke Spur").canUse(player(3), player(5)) && !card("Passat, linke Spur").canUse(player(5), player(5)));
}

// ---------- Rolling with cards ----------
{
  const code = between(read("game.js"), "const rollDie =", "\n};") + "\n};";
  const roll = (name, dice, { cow = false, slowed = false } = {}) => {
    const buff = {}, me = { ...player(1), slowed }; card(name).run(me, player(20), buff);
    const state = { phase: "ready-to-roll", move: { who: 0, kind: "question" }, buff, pets: [{ who: cow ? 0 : -1 }, { who: -1 }], players: [me, player(20)] };
    let steps; const rolls = [...dice], random = n => { const r = rolls.shift() ?? 0; assert(r < n); return r; };
    new Function("s", "random", "advance", "commit", "turnTimer", `${read("cards.js")}\n${code}\nrollDie();`)(state, random, (_, who, n) => { steps = n; return {}; }, () => {}, 0);
    return steps;
  };
  assert.equal(roll("Doppel-Wumms", [4]), 10);
  assert.equal(roll("Kong Strong", [5, 3]), 10);
  assert.equal(roll("Kong Strong", [5, 3, 0], { cow: true }), 12);
  assert.deepEqual([0, 1, 2].map(r => roll("Nougat Crossong", [r])), [4, 5, 6]);
  assert.deepEqual([0, 1, 2, 3, 4, 5].map(r => roll("Pudding mit Gabel", [r])), [1, 1, 1, 12, 15, 18]);
  assert.equal(roll("Pudding mit Gabel", [2, 0], { cow: true }), 1);
  assert.equal(roll("Pudding mit Gabel", [5, 0], { cow: true }), 20);   // the bonus of the cow is not tripled
  assert.equal(roll("Pudding mit Gabel", [3], { slowed: true }), 6);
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
// ---------- Pets: three places, every shop before its pet, no more than two foods in one shop ----------
(async () => {
  const { buildScenery } = await import("../tools/scenery.mjs");
  const { petSpots } = buildScenery(load(read("cards.js"), "GOAL", "GATE", "SHOPS", "BLUE_COINS", "RED_COINS", "fieldKind"));
  const random = n => Math.floor(Math.random() * n), shuffle = list => list.map(v => [Math.random(), v]).sort((a, b) => a[0] - b[0]).map(v => v[1]);
  const place = new Function("random", "shuffle", "Board", `${read("cards.js")} ${between(read("game.js"), "const placePets =", "const newGame =")} return placePets;`)(random, shuffle, { petSpot: i => petSpots[i] });
  for (let i = 0; i < 20000; i++) {
    const pets = place();
    assert.equal(pets.length, 3);
    pets.forEach(p => assert(p.shop < p.field && p.field >= 11 && p.field <= 40 && pets.filter(o => o.shop === p.shop).length <= 2));
  }
  console.log("rules ok");
})();
