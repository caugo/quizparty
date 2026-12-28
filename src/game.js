// Game flow. Every game state is a small JSON object; online games exchange exactly this object.
{
const $ = id => document.getElementById(id);
const esc = t => String(t).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const random = n => Math.floor(Math.random() * n);
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = random(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const readStore = (s, k) => { try { return JSON.parse(s.getItem(k)); } catch { return null; } };
const writeStore = (s, k, v) => { try { v === null ? s.removeItem(k) : s.setItem(k, JSON.stringify(v)); } catch {} };
const ANSWER_TIME = 20;   // seconds per question
const ICONS = {
  science: "M9 3h6M10 3v6L4 19q0 2 2 2h12q2 0 2-2L14 9V3M7 15h10",
  technology: "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2",
  computer: "M3 4h18v12H3zM8 21h8M12 16v5M7 8l2 2-2 2M12 12h4",
  art: "M12 3a9 9 0 1 0 0 18c3 0 1-3 3-4s6 1 6-5-4-9-9-9M8 9h.01M13 7h.01M17 10h.01M7 14h.01",
  history: "M3 9 12 3l9 6zM5 9v9M10 9v9M14 9v9M19 9v9M3 21h18",
  biology: "M5 19C3 9 9 4 20 4c0 11-5 17-15 15M5 19 14 10",
  geography: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M3 12h18M12 3c6 6 6 12 0 18M12 3c-6 6-6 12 0 18",
  music: "M9 18V5l11-2v13M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0M20 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0",
  film: "M3 10h18v10H3zM3 10l1-5 17-2 0 4zM9 4l2 5M15 3.5l2 5",
  sport: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M12 8l4 3-1.5 5h-5L8 11zM12 8V3M16 11l5-1M14.5 16l3 4M9.5 16l-3 4M8 11l-5-1",
  literature: "M12 6C9 4 6 4 3 5v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1M12 6v14",
  food: "M6 3v6q0 2 2 2t2-2V3M8 3v18M17 21V3c-3 2-4 6-3 10h3",
  space: "M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10M7.5 14C2 18 2 20 5 19c5-1 13-8 14-12 1-3-2-2-5 0",
  games: "M7 8h10q4 0 5 7t-4 4l-3-4H9l-3 4q-5 3-4-4t5-7M7 10v4M5 12h4M16 11h.01M18 13h.01", erotica: "M12 20Q2 13 3 8q1-4 5-4 3 0 4 3 1-3 4-3 4 0 5 4 1 5-9 12",
  economy: "M3 20h18M6 20v-5M11 20v-8M16 20v-11M4 10l5-4 4 2 7-5M16 3h4v4",
};
const iconSvg = d => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`, icon = k => iconSvg(ICONS[k.id]);
const COIN = `<svg class="mz" viewBox="0 0 20 20" aria-label="Münzen"><circle cx="10" cy="10" r="9" fill="#ffc91f" stroke="#c98a00" stroke-width="2"/><path d="M10 6v8" stroke="#c98a00" stroke-width="3" stroke-linecap="round"/></svg>`;

// The questions load in the background while the menu is already usable. A game waits for them.
const questionsReady = new Promise(done => { $("questions").addEventListener("load", done); $("questions").addEventListener("error", () => toast("Die Fragen konnten nicht geladen werden. Bitte lade die Seite neu.")); });

// ---------- Sound ----------
let soundOn = readStore(localStorage, "qp-sound") ?? true, ac;
const beep = (...tones) => { if (!soundOn) return; try { ac ??= new AudioContext(); ac.resume(); tones.forEach((f, i) => { const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + i * .1; o.type = "triangle"; o.frequency.value = f; g.gain.setValueAtTime(.13, t); g.gain.exponentialRampToValueAtTime(.001, t + .22); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + .24); }); } catch {} };
const showSound = () => { $("btn-sound").textContent = soundOn ? "Ton an" : "Ton aus"; $("btn-sound").setAttribute("aria-pressed", soundOn); };
$("btn-sound").onclick = () => { soundOn = !soundOn; writeStore(localStorage, "qp-sound", soundOn); showSound(); beep(660); };
showSound();

// ---------- State ----------
let session = readStore(sessionStorage, "qp-game");           // {mode:"local"|"bot"|"online", me, id, s}
let menu = Object.assign({ mode: "local", names: ["Spieler 1", "Spieler 2"], figs: [0, 2] }, readStore(localStorage, "qp-menu"));
let s = null, generation = 0, pending = null, running = false, turnTimer = 0, lastChange = 0;
let seen = readStore(localStorage, "qp-seen") || [];

const category = k => k === CATEGORIES.length ? BARRIER : CATEGORIES[k];
const offerCategories = () => shuffle(CATEGORIES.map((_, i) => i)).slice(0, 3);
// Every pet gets its own field, some distance from the others, and a shop that comes before it. No shop sells more than two foods.
const placePets = () => {
  const fields = shuffle(Array.from({ length: PET_TO - PET_FROM + 1 }, (_, i) => PET_FROM + i).filter(i => Board.petSpot(i) && !SHOPS.some(l => l[0] === i))), placed = [];
  const tooClose = (a, b) => Math.abs(a - b) <= 2 || Math.hypot(Board.petSpot(a)[0] - Board.petSpot(b)[0], Board.petSpot(a)[1] - Board.petSpot(b)[1]) <= 90;
  for (const field of fields) {
    if (placed.length === PETS.length) break;
    const shops = SHOPS.map(l => l[0]).filter(l => l < field && placed.filter(p => p.shop === l).length < 2);
    if (shops.length && !placed.some(p => tooClose(p.field, field))) placed.push({ field, shop: shops[random(shops.length)], who: -1 });
  }
  return placed;
};
const newGame = (people, turn, seq = 0) => ({ seq: seq + 1, n: Math.random(), phase: "choose", turn, offer: offerCategories(), gone: [], buff: {}, used: false, since: 0, pets: placePets(), estimate: null, between: false, stakes: people.map(() => 0), duelists: people.map((_, i) => i), players: people.map(p => ({ name: p.name, fig: p.fig, out: !!p.out, pos: 0, ok: 0, total: 0, coins: START_COINS, cards: [], slowed: false, food: PETS.map(() => false) })) });
// Who has to act: when rolling, in a shop or at a pet this can also be the other player after a duel
const actor = z => ["ready-to-roll", "shop", "pet", "fed"].includes(z.phase) ? z.move.who : z.turn;
// Two to four people play online. hasLeft: has left the game, awaySince: when the connection was lost (0 = connected)
let hasLeft = [], awaySince = [];
const activePlayers = sp => sp.map((_, i) => i).filter(i => !sp[i].out && !hasLeft[i]);
const others = (sp, who) => activePlayers(sp).filter(i => i !== who);
const nextPlayer = (sp, i) => { const a = activePlayers(sp); return a.find(k => k > i) ?? a[0] ?? i; };
const isCrowd = z => activePlayers(z.players).length > 2;
const GRACE_PERIOD = 20000;   // how long the game waits for somebody without a connection before it goes on, as long as two others are there
const isAbsent = i => !!hasLeft[i] || (!!awaySince[i] && Date.now() - awaySince[i] > GRACE_PERIOD && !!s && activePlayers(s.players).filter(k => !awaySince[k]).length > 1);
// The host's browser acts for whoever is absent
const controls = z => session.mode !== "online" || actor(z) === session.me || (session.me === 0 && isAbsent(actor(z)));
const isMe = z => session.mode === "local" || (session.mode === "bot" ? actor(z) === 0 : actor(z) === session.me);

// Accept data from other players only in the expected form
const validate = z => {
  try {
    const isInt = (v, max) => Number.isInteger(v) && v >= 0 && v <= max, number = z?.players?.length;
    if (!z || !isInt(z.seq, 1e9) || !["choose", "question", "result", "ready-to-roll", "roll", "move", "field", "shop", "pet", "fed", "card", "duel", "duel-end", "play-card", "end"].includes(z.phase) || !(number >= 2 && number <= 4) || !isInt(z.turn, number - 1)) return null;
    if (!z.players.every(p => typeof p.name === "string" && isInt(p.fig, Board.FIGURES.length - 1) && isInt(p.pos, GOAL) && isInt(p.ok, 999) && isInt(p.total, 999) && isInt(p.coins, 9999) && Array.isArray(p.cards) && p.cards.length <= MAX_CARDS && p.cards.every(k => isInt(k, CARDS.length - 1)))) return null;
    if (!isInt(z.since, 9999) || z.stakes.length !== number || !(Array.isArray(z.duelists) && z.duelists.length && z.duelists.every((i, n) => isInt(i, number - 1) && z.duelists.indexOf(i) === n)) || !z.stakes.every(n => isInt(n, STAKE)) || z.pets.length !== PETS.length || !z.pets.every(b => Board.petSpot(b.field) && SHOPS.some(l => l[0] === b.shop) && (b.who === -1 || isInt(b.who, number - 1))) || !z.players.every(p => p.food.length === PETS.length) || !(z.estimate === null || isInt(z.estimate, ESTIMATES.length - 1))) return null;
    if (!z.buff || typeof z.buff !== "object") return null;
    if (z.offer?.length !== 3 || !z.offer.every(k => isInt(k, CATEGORIES.length - 1)) || !Array.isArray(z.gone)) return null;
    if ((["question", "result"].includes(z.phase) || (["duel", "duel-end"].includes(z.phase) && z.estimate === null)) && !(z.f?.length === 2 && category(z.f[0])?.questions[z.f[1]] && [...z.ord].sort().join() === "0,1,2,3")) return null;
    if (["roll", "move", "duel-end", "play-card"].includes(z.phase) && !(z.before?.length === number && z.before.every(p => isInt(p, GOAL)))) return null;
    if (z.phase === "result" && !Number.isInteger(z.guess)) return null;
    if ((["ready-to-roll", "roll", "move", "shop", "pet", "fed"].includes(z.phase) || (z.phase === "play-card" && z.move)) && !(z.move && isInt(z.move.who, number - 1) && isInt(z.move.rest, GOAL) && ["question", "duel", "card", "gate"].includes(z.move.kind))) return null;
    if (z.phase === "roll" && !(isInt(z.number, 6) && z.number > 0 && isInt(z.second ?? 0, 6) && typeof z.info === "string")) return null;
    if (["ready-to-roll", "roll"].includes(z.phase) && z.move.kind === "duel" && !isInt(z.ev, EVENTS.length - 1)) return null;
    if (z.phase === "question" && !(Array.isArray(z.removed) && z.removed.every(i => isInt(i, 3)) && (z.blocked === -1 || isInt(z.blocked, 3)))) return null;
    if (z.phase === "field" && !(Number.isInteger(z.delta) && ["blue", "red"].includes(z.kind))) return null;
    if (z.phase === "shop" && !(Array.isArray(z.foods) && z.foods.every(b => isInt(b, PETS.length - 1)) && z.goods?.length === 3 - z.foods.length && z.goods.every(k => isInt(k, CARDS.length - 1)))) return null;
    if (["card", "duel", "duel-end"].includes(z.phase) && !isInt(z.ev, EVENTS.length - 1)) return null;
    if (z.phase === "duel-end" && !(Number.isInteger(z.winner) && z.winner >= -1 && z.winner < number && typeof z.info === "string")) return null;
    if (z.phase === "duel-end" && z.estimate !== null && !(z.guesses?.length === number && z.guesses.every(t => Number.isInteger(t) && t >= -1 && t < 1e9))) return null;
    if (["pet", "fed"].includes(z.phase) && !isInt(z.pet, PETS.length - 1)) return null;
    if (z.phase === "play-card" && !isInt(z.card, CARDS.length - 1)) return null;
    if (z.phase === "end" && !isInt(z.winner, number - 1)) return null;
    return z;
  } catch { return null; }
};

const publish = z => Net.state(z);
const commit = changes => {
  const z = { ...structuredClone(s), ...changes, seq: s.seq + 1, n: Math.random() };
  // Whoever has left is out. Their food and pets become available again.
  z.players.forEach((p, i) => { if (!hasLeft[i] || p.out) return; p.out = true; p.food = p.food.map(() => false); z.pets.forEach(b => { if (b.who === i) b.who = -1; }); });
  if (session.mode === "online") publish(z);
  receive(z);
};
const receive = z => {
  s = z; lastChange = Date.now(); session.s = z; writeStore(sessionStorage, "qp-game", session);
  pending = z; if (!running) loop();
};
const loop = async () => {
  running = true; const g = generation;
  while (pending && g === generation) { const z = pending; pending = null; await show(z, g); }
  if (g === generation) running = false;
};
const pause = ms => new Promise(r => setTimeout(r, ms));

// ---------- Turns ----------
const drawQuestion = k => {   // a question from category k that has not been asked yet
  const all = category(k).questions.map((_, i) => i), key = i => category(k).id + i;
  let free = all.filter(i => !s.gone.includes(key(i)));
  if (!free.length) free = all;
  const fresh = free.filter(i => !seen.includes(key(i)));   // prefer questions this device has not seen yet
  if (!fresh.length) seen = seen.filter(x => !all.some(i => key(i) === x));
  const pool = fresh.length ? fresh : free, q = pool[random(pool.length)];
  seen.push(key(q)); writeStore(localStorage, "qp-seen", seen);
  return { f: [k, q], ord: shuffle([0, 1, 2, 3]), gone: [...s.gone, key(q)], since: s.since + 1 };
};
const estimateDue = () => s.since >= ESTIMATE_EVERY - 1;
const drawEstimate = () => {
  const all = ESTIMATES.map((_, i) => i), free = all.filter(i => !s.gone.includes("estimate" + i)), fresh = free.filter(i => !seen.includes("estimate" + i));
  if (!fresh.length) seen = seen.filter(x => !x.startsWith("estimate"));
  const pool = fresh.length ? fresh : free.length ? free : all, q = pool[random(pool.length)];
  seen.push("estimate" + q); writeStore(localStorage, "qp-seen", seen);
  return { estimate: q, gone: [...s.gone, "estimate" + q], since: 0 };
};
const choose = k => {
  if (s.phase !== "choose") return;
  beep(520, 700);
  // Gunther rests on a wrong answer now and then, but not at the gate and not when the card has already removed two
  const blocked = s.pets[2].who === s.turn && k < CATEGORIES.length && !s.buff.half && Math.random() < GUNTHER_CHANCE ? 1 + random(3) : -1;
  commit({ phase: "question", ...drawQuestion(k), removed: s.buff.half ? shuffle([1, 2, 3]).slice(0, 2) : [], blocked });
};
const answer = guess => {   // guess: index of the original answer, 0 is correct, -1 = time is up
  if (s.phase !== "question" || (guess > 0 && guess === s.blocked)) return;
  clearTimeout(turnTimer);
  if (guess !== 0 && s.buff.chance) return commit({ phase: "question", removed: guess > 0 ? [...s.removed, guess] : s.removed, buff: { ...s.buff, chance: false }, second: true });
  const sp = structuredClone(s.players), p = sp[s.turn];
  p.total++; if (guess === 0) p.ok++;
  commit({ phase: "result", guess, players: sp, buff: guess === 0 ? s.buff : {}, second: false });
};
// Walks n fields but stops at the next shop and at hungry pets. rest = steps still to go afterwards.
// With the bump card every rival that is hit or overtaken flies back 2 fields.
const advance = (sp, who, n, kind, bump = false) => {
  const p = sp[who], from = p.pos, target = Math.min(GATE, p.pos + n), stop = [...SHOPS.map(l => l[0]), ...s.pets.filter(b => b.who < 0).map(b => b.field)].sort((a, b) => a - b).find(k => k > p.pos && k <= target);
  p.pos = stop ?? target;
  const bumped = []; let loot = 0;
  for (const i of others(sp, who)) {
    const rival = sp[i], crash = bump && from < rival.pos && p.pos >= rival.pos;
    if (s.pets[1].who === who && from <= rival.pos && (crash || p.pos > rival.pos)) loot += steal(rival, p, BENNY_LOOT);   // Benny steals when overtaking
    if (crash) { rival.pos = Math.max(0, rival.pos - 2); bumped.push(i); }
  }
  return { who, kind, rest: target - p.pos, stopped: stop !== undefined, bump, bumped, loot };
};
const rollDie = () => {
  if (s.phase !== "ready-to-roll") return;
  clearTimeout(turnTimer);
  const { who, kind } = s.move, buff = kind === "question" ? s.buff : {}, sp = structuredClone(s.players), before = sp.map(p => p.pos), me = sp[who];
  const number = buff.atLeast ? GOOD_ROLL + random(7 - GOOD_ROLL) : 1 + random(6), second = buff.twoDice ? 1 + random(6) : 0, flop = !!buff.gamble && number < GOOD_ROLL;
  const moo = !flop && s.pets[0].who === who && random(2) === 0, factor = kind === "duel" ? EVENTS[s.ev].multiplier : buff.double ? 2 : 1;
  const triple = !!buff.gamble && !flop, sum = [triple ? number * 3 : number, second, moo && COW_BONUS].filter(Boolean);   // the pudding card triples the die only, not the bonus of the cow
  let n = flop ? 1 : sum.reduce((a, b) => a + b) * factor, extras = [(triple || sum.length > 1) && [triple ? `3 × ${number}` : number, ...sum.slice(1)].join(" + "), flop && "der Pudding fällt von der Gabel", factor > 1 && "doppelt", me.slowed && "halbiert"].filter(Boolean).join(", ");
  if (me.slowed) { n = Math.ceil(n / 2); me.slowed = false; }
  const found = s.pets[1].who === who && random(2) === 0;
  if (found) me.coins += BENNY_FIND;
  const info = `${me.name} läuft ${n} ${n === 1 ? "Feld" : "Felder"} vor`, move = advance(sp, who, n, kind, !!buff.bump);
  commit({ phase: "roll", number, second, moo, found, info: (moo ? `Die Kuh gibt +${COW_BONUS}! ` : "") + (found ? `Benny findet ${BENNY_FIND} Münzen! ` : "") + info + (extras ? ` (${extras})` : ""), before, players: sp, move, buff: {} });
};
// Each food exists only once per game. Whoever carries it has bought it before the others.
const foodOwner = (z, b) => z.players.findIndex(p => p.food[b]);
// A blue field always pays its coins first. Shop, pet or coin duel come after that.
const coinField = () => {
  const l = s.move, sp = structuredClone(s.players), p = sp[l.who];
  if (l.kind !== "question" || l.rest || l.paid || p.pos >= GOAL || fieldKind(p.pos) !== "blue") return false;
  p.coins += BLUE_COINS; commit({ phase: "field", kind: "blue", delta: BLUE_COINS, players: sp, move: { ...l, paid: true } });
  return true;
};
const afterField = () => s.kind === "blue" ? afterMove() : nextTurn();
const afterMove = () => {
  if (coinField()) return;
  const p = s.players[s.move.who], pet = s.pets.findIndex(b => b.who < 0 && b.field === p.pos);
  if (p.pos >= GOAL || !s.move.stopped) arrived();
  else if (pet >= 0) commit({ phase: "pet", pet });
  else {
    const foods = [...PETS.keys()].filter(b => s.pets[b].who < 0 && s.pets[b].shop === p.pos && foodOwner(s, b) < 0);
    const all = CARDS.map((_, i) => i), goods = shuffle(all.filter(i => !CARDS[i].rare)).slice(0, 3 - foods.length);
    if (Math.random() < CHEESE_CHANCE) goods[random(goods.length)] = all.find(i => CARDS[i].rare);
    commit({ phase: "shop", foods, goods });
  }
};
const feed = yes => {
  if (s.phase !== "pet") return;
  clearTimeout(turnTimer);
  const sp = structuredClone(s.players), pets = structuredClone(s.pets), t = s.pet, who = s.move.who, p = sp[who];
  if (!yes) return afterShop(sp);
  if (!p.food[t]) return;
  p.food[t] = false; pets[t].who = who;
  commit({ phase: "fed", pets, players: sp });
};
const afterShop = sp => {   // walk the remaining steps after shopping
  const { who, kind, rest, bump } = s.move, before = sp.map(p => p.pos);
  if (!rest) return arrived(sp);
  const move = advance(sp, who, rest, kind, bump);
  commit({ phase: "move", before, players: sp, move });
};
const arrived = (next = s.players) => {   // effect of the field after a category question
  const sp = structuredClone(next), p = sp[s.turn], fieldType = fieldKind(p.pos);
  if (sp.some(p => p.pos >= GOAL) || s.move.kind === "duel") return nextTurn(sp);
  if (s.move.kind === "card") return p.pos >= GATE ? nextTurn(sp) : commit({ phase: "choose", players: sp });   // the hard question only comes with the next turn
  const meeting = activePlayers(sp).filter(i => sp[i].pos === p.pos && sp[i].coins > 0);   // coin duel as soon as at least two on the field have coins
  if (p.pos && meeting.length > 1 && meeting.includes(s.turn)) return commit({ phase: "card", ev: COIN_DUEL, duelists: meeting, stakes: sp.map((p, i) => meeting.includes(i) ? Math.min(STAKE, p.coins) : 0), estimate: null, players: sp });
  if (fieldType === "green") { const deck = EVENTS.flatMap((e, i) => !e.canUse || activePlayers(sp).every(w => e.canUse(sp[w], others(sp, w).map(i => sp[i]))) ? Array(e.weight).fill(i) : []); return commit({ phase: "card", duelists: activePlayers(sp), ev: deck[random(deck.length)], players: sp, ...(estimateDue() ? drawEstimate() : { estimate: null }) }); }
  if (fieldType === "blue") return nextTurn(sp);   // coinField has already paid the coins
  const delta = -Math.min(RED_COINS, p.coins);
  p.coins += delta; commit({ phase: "field", kind: fieldType, delta, players: sp });
};
const cheeseMove = () => {   // cheese: fixed steps instead of a roll
  const sp = structuredClone(s.players), before = sp.map(p => p.pos);
  commit({ phase: "move", before, players: sp, move: advance(sp, s.turn, CHEESE_STEPS, "question"), buff: {} });
};
const passGate = () => {
  const sp = structuredClone(s.players), before = sp.map(p => p.pos);
  sp[s.turn].pos = GOAL;
  commit({ phase: "move", before, players: sp, move: { who: s.turn, kind: "gate", rest: 0, stopped: false } });
};
const buy = k => {   // k = null: buy nothing
  if (s.phase !== "shop") return;
  clearTimeout(turnTimer);
  const sp = structuredClone(s.players), p = sp[s.move.who];
  if (k === null) return afterShop(sp);
  if (typeof k === "string") {   // "f0", "f1", "f2": food for a pet
    const b = +k[1], f = PETS[b].food;
    if (!s.foods.includes(b) || p.coins < f.price) return;
    p.coins -= f.price; p.food[b] = true; beep(880, 1175);
    return afterShop(sp);
  }
  if (p.coins < CARDS[k].price || p.cards.length >= MAX_CARDS) return;
  p.coins -= CARDS[k].price; p.cards.push(k); beep(880, 1175);
  afterShop(sp);
};
// Rivals the card would affect right now, the frontmost first
const victimsFor = (z, k) => others(z.players, z.turn).filter(i => !CARDS[k].canUse || CARDS[k].canUse(z.players[z.turn], z.players[i])).sort((a, b) => z.players[b].pos - z.players[a].pos);
const usable = (z, slot) => { const k = z.players[z.turn].cards[slot]; return k !== undefined && victimsFor(z, k).length > 0; };
const playCard = (slot, victim) => {
  if (s.phase !== "choose" || s.used || !usable(s, slot)) return;
  clearTimeout(turnTimer);
  const sp = structuredClone(s.players), before = sp.map(p => p.pos), buff = { ...s.buff }, [k] = sp[s.turn].cards.splice(slot, 1);
  if (k === undefined) return;
  if (CARDS[k].whom && !sp[victim]) victim = victimsFor(s, k)[0];
  CARDS[k].run(sp[s.turn], sp[victim], buff);
  commit({ phase: "play-card", card: k, victim: CARDS[k].whom ? victim : -1, move: CARDS[k].move ? advance(sp, s.turn, CARDS[k].move, "card") : null, players: sp, before, buff, used: true });
};
const nextTurn = (sp = s.players) => {
  const w = sp.findIndex(p => p.pos >= GOAL);
  if (w >= 0) commit({ phase: "end", winner: w, players: sp });
  // The estimate round comes between two turns, afterwards the next player continues as usual
  else if (!s.between && estimateDue()) commit({ phase: "card", ev: ESTIMATE_ROUND, duelists: activePlayers(sp), turn: nextPlayer(sp, s.turn), between: true, buff: {}, used: false, players: sp, ...drawEstimate() });
  else commit({ phase: "choose", turn: s.between && activePlayers(sp).includes(s.turn) ? s.turn : nextPlayer(sp, s.turn), between: false, estimate: null, offer: offerCategories(), buff: {}, used: false, players: sp });
};

// ---------- Duel on green fields: everybody answers at the same time ----------
// Everybody measures their own answer time from the moment the question appears. The player whose turn it is evaluates.
// z.duelists = who takes part. In a coin duel only the players on the shared field, otherwise everybody.
let duel = null, answers = [], duelTimers = [];
const stopDuel = () => { duelTimers.forEach(clearTimeout); duelTimers = []; duel = null; };
const duelLater = (f, ms) => { const d = duel; duelTimers.push(setTimeout(() => d && d === duel && s === d.z && f(), ms)); };
const mayAnswer = i => session.mode === "local" || (session.mode === "bot" ? i === 0 : i === session.me);
const allDone = () => duel.z.duelists.every(i => duel.a[i] || isAbsent(i));
const duelGuess = (i, guess, ms) => {
  if (!duel || !duel.active || duel.a[i]) return;
  duel.a[i] = { guess, ms: ms ?? performance.now() - duel.t0 };
  const field = document.querySelector(`.side[data-i="${i}"]`);
  if (field && mayAnswer(i)) { field.querySelectorAll("[data-a]").forEach(b => { b.disabled = true; if (+b.dataset.a === guess) b.classList.add(guess ? "no" : "ok"); }); field.querySelector(".status").textContent = guess ? "Falsch, 0 Punkte" : "Richtig!"; guess ? beep(300, 220) : beep(660, 880); }
  if (mayAnswer(i)) { const before = readStore(sessionStorage, "qp-guesses"); writeStore(sessionStorage, "qp-guesses", { n: duel.z.n, a: { ...(before?.n === duel.z.n ? before.a : {}), [i]: duel.a[i] } }); }   // stays valid after a reload
  if (session.mode === "online" && i === session.me) Net.answer({ n: duel.z.n, guess, ms: duel.a[i].ms });
  if (!controls(duel.z)) return;
  if (allDone()) evaluate();
  else if (guess === 0) session.mode === "online" ? duelLater(evaluate, 1300) : evaluate();   // online, wait a moment in case somebody else was faster
};
const checkRivals = () => {   // take over answers that have arrived from the others
  for (const i of duel ? others(duel.z.players, session.me) : []) {
    const g = answers[i];
    if (!duel || !duel.z.duelists.includes(i) || duel.a[i] || !g || g.n !== duel.z.n || !Number.isInteger(g.guess) || !Number.isFinite(g.ms)) continue;
    if (duel.estimate) { if (g.guess >= -1 && g.guess < 1e9) estimateGuess(i, g.guess, g.ms); }
    else if (duel.active && g.guess >= 0 && g.guess < 4) duelGuess(i, g.guess, g.ms);
  }
};
// Whoever may walk after the duel rolls. That is impossible at the gate, where they get coins instead.
const duelRolls = (z, w) => w >= 0 && !!EVENTS[z.ev].roll && z.players[w].pos < GATE;
const duelReward = (z, w, sp) => {
  const e = EVENTS[z.ev];
  if (duelRolls(z, w)) return "darf würfeln";
  if (e.roll) { sp[w].coins += CONSOLATION; return `steht an der Barriere und bekommt ${CONSOLATION} Münzen`; }
  const l = z.duelists.filter(i => i !== w && !sp[i].out && !hasLeft[i]);
  if (!l.length) return "gewinnt";
  let info = e.run(sp[w], l.map(i => sp[i]), l.map(i => z.stakes[i]));
  // After swapping places a pet can lie behind a player. Then the money for its food is paid back.
  sp.forEach(p => p.food.forEach((has, b) => { if (has && p.pos >= z.pets[b].field) { p.food[b] = false; p.coins += PETS[b].food.price; info += ` und bekommt ${PETS[b].food.price} Münzen für das Futter zurück`; } }));
  return info;
};
const evaluate = () => {
  const a = duel.a, z = duel.z, correct = z.duelists.filter(i => a[i]?.guess === 0).sort((x, y) => a[x].ms - a[y].ms);
  const w = correct[0] ?? -1, sp = structuredClone(z.players), before = sp.map(p => p.pos);
  const info = w < 0 ? "" : duelReward(z, w, sp);
  stopDuel();
  commit({ phase: "duel-end", winner: w, info, before, players: sp });
};

// ---------- Estimates: everybody enters a number, the closest one wins ----------
const ESTIMATE_TIME = 30;
const numberText = (n, q) => `${q.unit === "Jahr" ? n : n.toLocaleString("de-DE")}${q.unit === "Jahr" ? "" : " " + q.unit}`;
const estimateGuess = (i, guess, ms) => {   // guess -1: nothing entered
  if (!duel?.estimate || duel.a[i]) return;
  duel.a[i] = { guess, ms: ms ?? performance.now() - duel.t0 };
  if (session.mode === "online" && i === session.me) Net.answer({ n: duel.z.n, guess, ms: duel.a[i].ms });
  if (mayAnswer(i)) { beep(660, 880); duel.pad = null; clearTimeout(duel.timer); }
  if (controls(duel.z) && allDone()) return evaluateEstimates();
  if (!mayAnswer(i)) return;
  if (session.mode === "local") askReady(1 - i);
  else modal(`<h2>${esc(ESTIMATES[duel.z.estimate].f)}</h2><p class="big">Deine Schätzung: ${guess < 0 ? "keine" : numberText(guess, ESTIMATES[duel.z.estimate])}</p><p class="waiting">${duel.z.duelists.length > 2 ? "Die anderen schätzen noch" : `${esc(duel.z.players[duel.z.duelists.find(k => k !== i)].name)} schätzt noch`}</p>`, "win");
};
const evaluateEstimates = () => {
  const { z, a } = duel, truth = ESTIMATES[z.estimate].number, guesses = z.players.map((_, i) => a[i]?.guess ?? -1), distance = i => Math.abs(guesses[i] - truth);
  const w = z.duelists.filter(i => guesses[i] >= 0).sort((x, y) => distance(x) - distance(y) || a[x].ms - a[y].ms)[0] ?? -1, sp = structuredClone(z.players), before = sp.map(p => p.pos);
  const info = w < 0 ? "" : duelReward(z, w, sp);
  stopDuel();
  commit({ phase: "duel-end", winner: w, info, before, players: sp, guesses });
};
// On a shared device both estimate one after the other so nobody can peek
const askReady = i => {
  const d = duel, z = d.z;
  modal(`<p class="big">${esc(z.players[i].name)} schätzt</p><p>${esc(z.players[1 - i].name)}, bitte kurz wegschauen.</p><button type="button" class="go" id="ready">Ich bin bereit</button>`, "win");
  $("ready").onclick = () => d === duel && showNumberPad(i); $("ready").focus({ preventScroll: true });
};
const showNumberPad = i => {
  const d = duel, z = d.z, q = ESTIMATES[z.estimate];
  let typed = "";
  const render = () => { $("guess").textContent = typed ? numberText(+typed, q) : q.unit === "Jahr" ? "Jahr eingeben" : `… ${q.unit}`; $("guess").classList.toggle("empty", !typed); $("estimate-ok").disabled = !typed; };
  const m = modal(`<div class="qhead" style="--c:${COLORS[i]};--k:#1f7a4d"><span class="tag">Schätzfrage</span><span class="who">${esc(z.players[i].name)}</span></div><h2>${esc(q.f)}</h2><output id="guess"></output>
    <div class="pad">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => `<button type="button" data-z="${n}">${n}</button>`).join("")}<button type="button" data-z="back" aria-label="Letzte Ziffer löschen">←</button><button type="button" data-z="0">0</button><button type="button" class="go" id="estimate-ok">OK</button></div><div class="time" aria-hidden="true"><i id="time-bar"></i></div>`, "estimate");
  const press = t => { if (d !== duel || d.a[i]) return; if (t === "ok") { if (typed) estimateGuess(i, +typed); return; } typed = t === "back" ? typed.slice(0, -1) : typed.length < 7 ? String(+(typed + t)) : typed; if (typed === "0" && t === "back") typed = ""; render(); };
  m.querySelectorAll("[data-z]").forEach(b => b.onclick = () => press(b.dataset.z)); $("estimate-ok").onclick = () => press("ok");
  $("time-bar").animate([{ transform: "scaleX(1)" }, { transform: "scaleX(0)" }], { duration: ESTIMATE_TIME * 1000, fill: "forwards" });
  d.pad = press; d.t0 = performance.now(); render();
  d.timer = setTimeout(() => d === duel && !d.a[i] && estimateGuess(i, typed ? +typed : -1), ESTIMATE_TIME * 1000); duelTimers.push(d.timer);
};
const showEstimate = z => {
  stopDuel(); duel = { z, a: z.players.map(() => null), active: false, t0: 0, estimate: true };
  if (session.mode === "local") return askReady(z.turn);
  const me = session.mode === "bot" ? 0 : session.me, q = ESTIMATES[z.estimate];
  showNumberPad(me);
  if (session.mode === "bot") duelLater(() => { const spread = Math.random() + Math.random() + Math.random() - 1.5; estimateGuess(1, Math.max(0, Math.round(q.unit === "Jahr" ? q.number + spread * 60 : q.number * Math.exp(spread * .7))), 9000); }, 4000 + random(6000));
  else { if (controls(z)) duelLater(evaluateEstimates, ESTIMATE_TIME * 1000 + 2500); checkRivals(); }
};
addEventListener("keydown", e => {
  if (!duel?.pad || e.ctrlKey || e.metaKey) return;
  const t = /^\d$/.test(e.key) ? e.key : { Backspace: "back", Enter: "ok" }[e.key];
  if (t) { e.preventDefault(); duel.pad(t); }
});
const KEYS = [["q", "w", "a", "s"], ["o", "p", "k", "l"]];
addEventListener("keydown", e => {
  if (!duel?.active || session.mode !== "local" || e.repeat || e.ctrlKey || e.metaKey) return;
  KEYS.forEach((t, i) => { const n = t.indexOf(e.key.toLowerCase()); if (n >= 0) duelGuess(i, duel.z.ord[n]); });
});
const side = (z, i) => {
  const q = category(z.f[0]).questions[z.f[1]];
  return `<section class="side" data-i="${i}" style="--c:${COLORS[i]}"><div class="qhead"><b class="who">${esc(z.players[i].name)}</b><span class="status" role="status"></span></div><h2>${esc(q.f)}</h2>
    <div class="ans">${z.ord.map((o, n) => `<button type="button" data-a="${o}">${session.mode === "local" ? `<kbd>${KEYS[i][n].toUpperCase()}</kbd>` : ""}${esc(q.a[o])}</button>`).join("")}</div></section>`;
};
// Players who are not part of a coin duel watch
const spectatorHtml = (z, pair) => { const q = category(z.f[0]).questions[z.f[1]]; return `<div class="qhead"><b class="who">${pair}</b><span>Du siehst zu</span></div><h2>${esc(q.f)}</h2><div class="ans">${z.ord.map(o => `<button type="button" disabled>${esc(q.a[o])}</button>`).join("")}</div>`; };
const showDuel = z => {
  stopDuel(); duel = { z, a: z.players.map(() => null), active: false, t0: 0 };
  const who = z.duelists.filter(mayAnswer), e = EVENTS[z.ev], pair = z.duelists.map(i => esc(z.players[i].name)).join(" gegen ");
  const number = n => { modal(`<p class="big">${e.name}</p><p class="count">${n}</p><p>${who.length > 1 ? "Beide antworten gleichzeitig!" : !who.length ? pair : z.duelists.length > 2 ? "Sei schneller als die anderen!" : isCrowd(z) ? `Sei schneller als ${esc(z.players[z.duelists.find(i => i !== who[0])].name)}!` : "Sei schneller als dein Gegner!"}</p>`, "win"); beep(440); };
  number(3); duelLater(() => number(2), 1000); duelLater(() => number(1), 2000);
  duelLater(() => {
    beep(880);
    const m = modal(`${who.length ? who.map(i => side(z, i)).join("") : spectatorHtml(z, pair)}<div class="time" aria-hidden="true"><i id="time-bar"></i></div>`, who.length > 1 ? "duo" : "");
    $("modal").classList.toggle("full", who.length > 1);
    $("time-bar").animate([{ transform: "scaleX(1)" }, { transform: "scaleX(0)" }], { duration: ANSWER_TIME * 1000, fill: "forwards" });
    m.querySelectorAll(".side").forEach(f => f.querySelectorAll("[data-a]").forEach(b => b.onpointerdown = b.onclick = () => duelGuess(+f.dataset.i, +b.dataset.a)));
    duel.active = true; duel.t0 = performance.now();
    if (session.mode === "bot") duelLater(() => duelGuess(1, Math.random() < .55 ? 0 : 1 + random(3)), 3500 + random(6000));
    if (controls(z)) duelLater(evaluate, ANSWER_TIME * 1000 + (session.mode === "online" ? 1800 : 0));
    const before = readStore(sessionStorage, "qp-guesses"); if (before?.n === z.n) who.forEach(i => before.a[i] && duelGuess(i, before.a[i].guess, before.a[i].ms));
    checkRivals();
  }, 3000);
};

// ---------- Display ----------
let toastTimer;
const toast = t => { $("toast").textContent = t; $("toast").classList.add("show"); clearTimeout(toastTimer); toastTimer = setTimeout(() => $("toast").classList.remove("show"), 2600); };
const hud = (z, before) => {
  $("hud").classList.toggle("crowd", isCrowd(z));
  $("hud").innerHTML = z.players.map((p, i) => { if (p.out || hasLeft[i]) return ""; const rest = GOAL - (before ? before[i] : p.pos); return `<div class="pl ${actor(z) === i && z.phase !== "end" ? "on" : ""} ${awaySince[i] ? "away" : ""}" style="--c:${COLORS[i]}">${Board.portrait(p.fig, i)}<div><b>${esc(p.name)}</b><span>${COIN}<strong>${p.coins}</strong> ${awaySince[i] ? `<span class="offline">offline</span>` : rest ? `noch ${rest}<span class="long"> Felder</span>` : "im Ziel"}</span>${p.cards.length || p.slowed || p.food.some(Boolean) || z.pets.some(b => b.who === i) ? `<div class="minis">${PETS.map((b, n) => (z.pets[n].who === i ? `<i class="pet" title="${b.who} folgt ${esc(p.name)}">${Board.petArt[n]}</i>` : "") + (p.food[n] ? `<i style="--k:${b.food.color}" title="${b.food.name}">${iconSvg(b.food.icon)}</i>` : "")).join("")}${p.cards.map(k => `<i style="--k:${CARDS[k].color}" title="${CARDS[k].name}">${iconSvg(CARDS[k].icon)}</i>`).join("")}${p.slowed ? "<em>im Ersatzbus</em>" : ""}</div>` : ""}</div></div>`; }).join("");
};
const dieSvg = n => { const p = { 1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] }[n]; return `<svg viewBox="0 0 100 100" role="img" aria-label="Würfel zeigt ${n}"><defs><linearGradient id="wf" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fffaf0"/><stop offset="1" stop-color="#d9caa4"/></linearGradient></defs><rect x="5" y="8" width="90" height="90" rx="20" fill="#7d6a42"/><rect x="5" y="3" width="90" height="90" rx="20" fill="url(#wf)"/>${p.map(i => `<circle cx="${26 + (i % 3) * 24}" cy="${24 + Math.floor(i / 3) * 24}" r="8.5" fill="${n === 1 ? "#b9252f" : "#12303c"}"/>`).join("")}</svg>`; };
const rollHint = b => {
  const hint = b.double ? "Doppel-Wumms: Der Wurf zählt doppelt!" : b.twoDice ? "Kong Strong: Beide Würfel zählen!" : b.atLeast ? `Nougat Crossong: Es wird mindestens eine ${GOOD_ROLL}!` : b.gamble ? `Pudding mit Gabel: Ab einer ${GOOD_ROLL} zählt der Würfel dreifach, darunter läufst du nur 1 Feld.` : "";
  return hint && `<p>${hint}</p>`;
};
const cardHtml = (k, extra = "") => `<div class="play-card ${k.rare ? "rare" : ""}" style="--k:${k.color || "#1f5a43"}">${k.art || iconSvg(k.icon)}<b>${k.name}</b><p>${k.text}</p>${extra}</div>`;
const modal = (html, className = "") => { const m = $("modal"); m.classList.remove("full"); m.hidden = !html; m.innerHTML = html ? `<div class="card ${className}" role="dialog" aria-modal="true">${html}</div>` : ""; return m; };
const turnName = z => esc(z.players[z.turn].name);

// "Zuerst richtig" does not fit estimates
const eventText = z => { const e = EVENTS[z.ev], v = isCrowd(z), t = (v && e.many || e.text) + (e.roll && activePlayers(z.players).some(i => z.players[i].pos >= GATE) ? ` Wer an der Barriere steht, bekommt stattdessen ${CONSOLATION} Münzen.` : ""); return z.estimate === null ? t : t.replace("Wer zuerst richtig antwortet", v ? "Alle schätzen. Wer am nächsten dran ist" : "Beide schätzen. Wer näher dran ist").replace("Antwortet der Hintere zuerst richtig", "Beide schätzen. Liegt der Hintere näher dran"); };
const estimateHtml = z => {
  const q = ESTIMATES[z.estimate];
  return `<div class="qhead" style="--k:#1f7a4d"><span class="tag">Schätzfrage</span><span class="who">${EVENTS[z.ev].name}</span></div><h2>${esc(q.f)}</h2><p class="truth">${numberText(q.number, q)}</p>
    <div class="guesses">${z.duelists.map(i => [z.players[i], i]).map(([p, i]) => `<div class="${z.winner === i ? "won" : ""}" style="--c:${COLORS[i]}"><b>${esc(p.name)}</b><strong>${z.guesses[i] < 0 ? "keine Schätzung" : numberText(z.guesses[i], q)}</strong><span>${z.guesses[i] < 0 ? "" : z.guesses[i] === q.number ? "genau richtig!" : `${numberText(Math.abs(z.guesses[i] - q.number), q.unit === "Jahr" ? { unit: "Jahre" } : q)} daneben`}</span></div>`).join("")}</div>
    <p class="res">${z.winner < 0 ? "Niemand hat geschätzt" : `${esc(z.players[z.winner].name)} liegt ${z.duelists.length > 2 ? "am nächsten" : "näher"} dran und ${esc(z.info)}`}</p>`;
};
const questionHtml = z => {
  const k = category(z.f[0]), q = k.questions[z.f[1]], done = z.phase !== "question";
  return `<div class="qhead" style="--c:${COLORS[z.turn]};--k:${k.color}"><span class="tag">${esc(k.name)}</span><span class="who">${z.phase === "duel-end" ? EVENTS[z.ev].name : z.second ? "Fahrradkette: noch ein Versuch!" : `${turnName(z)} antwortet`}</span></div>
  <h2 id="question-text">${esc(q.f)}</h2>
  ${done ? `<p class="big res" style="color:var(--${(z.phase === "duel-end" ? z.winner >= 0 : z.guess === 0) ? "ok" : "bad"})">${z.phase === "duel-end" ? (z.winner < 0 ? "Niemand hatte recht" : `${esc(z.players[z.winner].name)} ${esc(z.info.slice(0, 110))}`) : z.guess === 0 ? (z.f[0] === CATEGORIES.length ? "Richtig! Der Weg ins Ziel ist frei" : z.buff.cheese ? `Richtig! ${CHEESE_STEPS} Felder vor` : "Richtig! Du darfst würfeln") : z.guess < 0 ? "Zeit abgelaufen" : "Leider falsch"}</p>`
    : `<div class="time" aria-hidden="true"><i id="time-bar"></i></div>`}
  <div class="ans">${z.ord.map(i => {
    const blocked = i > 0 && i === z.blocked && ["question", "result"].includes(z.phase), gone = z.removed.includes(i);
    const look = done ? (i === 0 ? "ok" : z.phase === "result" && i === z.guess ? "no" : "") : "";
    return `<button type="button" data-a="${i}" class="${look} ${blocked ? "blocked" : ""}" ${done || !isMe(z) || gone || blocked ? "disabled" : ""} ${!done && gone ? `style="visibility:hidden"` : ""}><span>${esc(q.a[i])}</span>${blocked ? `<em>gesperrt</em>${Board.GUNTHER_RESTING}` : ""}</button>`;
  }).join("")}</div>`;
};

let shownId = 0;   // n of the state this browser itself continues
const show = async (z, g) => {
  clearTimeout(turnTimer); stopDuel(); shownId = controls(z) ? z.n : 0;
  const me = isMe(z), name = esc(z.players[["roll", "move"].includes(z.phase) ? z.move.who : actor(z)].name), moving = ["roll", "move", "duel-end", "play-card"].includes(z.phase), before = moving ? z.before : z.players.map(p => p.pos);
  const bot = session.mode === "bot" && !me, standIn = session.mode === "online" && !me && controls(z), later = (f, ms) => { turnTimer = setTimeout(() => g === generation && s === z && f(), ms); };
  const moveAll = async () => {   // move figures from the old to the new position
    for (const i of z.players.map((_, i) => i).sort((a, b) => (b === z.move?.who) - (a === z.move?.who) || a - b)) if (z.before[i] !== z.players[i].pos) { Board.setFocus(i); await pause(450); if (g !== generation) return; await Board.walk(i, z.players[i].pos, () => beep(700)); if (g !== generation) return; }
    if (z.move?.loot && ["roll", "move", "play-card"].includes(z.phase)) { Board.shout(z.move.who, `Benny klaut ${z.move.loot}`, "#8a5c17"); beep(523, 392, 784); await pause(900); if (g !== generation) return; }
    if (z.move?.bumped?.length && ["roll", "move"].includes(z.phase)) { z.move.bumped.forEach(i => z.players[i] && Board.shout(i, "Rums! −2", "#a8242f")); beep(300, 180); await pause(900); if (g !== generation) return; }
    hud(z);
  };
  $("hud").hidden = $("dock").hidden = $("btn-menu").hidden = false;
  Board.setPositions(before, z.players.map((p, i) => p.out || !!hasLeft[i])); Board.setPets(z.pets.map((b, i) => ({ ...b, gone: foodOwner(z, i) >= 0 }))); Board.setGate(z.move?.kind === "gate" || z.phase === "end");
  hud(z, before);
  if (z.phase === "choose") {
    const atGate = z.players[z.turn].pos >= GATE;
    modal(""); Board.setFocus(z.turn);
    $("dock").innerHTML = `<p class="big">${session.mode === "local" || !me ? atGate ? `${name} steht vor der Barriere. Richtig heißt Sieg!` : `${name} wählt eine Kategorie` : atGate ? "Du stehst vor der Barriere. Richtig heißt Sieg!" : "Wähle deine Kategorie"}</p><div class="cats ${atGate ? "single" : ""}">${atGate ? `<button type="button" class="cat" data-k="${CATEGORIES.length}" style="--k:${BARRIER.color}" ${me ? "" : "disabled"}>${iconSvg("M5 10h14v10H5zM8 10V7a4 4 0 0 1 8 0v3M12 14v3")}<span>Schwere Frage beantworten</span></button>` : z.offer.map(k => `<button type="button" class="cat" data-k="${k}" style="--k:${CATEGORIES[k].color}" ${me ? "" : "disabled"}>${icon(CATEGORIES[k])}<span>${esc(CATEGORIES[k].name)}</span></button>`).join("")}</div>${z.players[z.turn].cards.length && !z.used ? `<div class="hand"><span>Karte vorher einsetzen:</span>${z.players[z.turn].cards.map((k, i) => `<button type="button" data-h="${i}" style="--k:${CARDS[k].color}" ${me ? "" : "disabled"}>${iconSvg(CARDS[k].icon)}${CARDS[k].name}</button>`).join("")}</div>` : ""}`;
    $("dock").querySelectorAll("[data-h]").forEach(b => b.onclick = () => {
      if (!me || s !== z) return;
      const k = CARDS[z.players[z.turn].cards[+b.dataset.h]], works = usable(z, +b.dataset.h), choices = k.whom ? victimsFor(z, CARDS.indexOf(k)) : [];
      const m = modal(`${cardHtml(k)}${works ? "" : `<p>${k.otherwise}</p>`}${choices.length > 1 ? `<p>Wen soll es treffen?</p>` : ""}<div class="acts">${choices.length > 1 ? choices.map((i, n) => `<button type="button" class="go" ${n ? "" : `id="use-card"`} data-o="${i}" style="background:${COLORS[i]};color:#fff">${esc(z.players[i].name)}</button>`).join("") : `<button type="button" class="go" id="use-card" data-o="${choices[0] ?? -1}" ${works ? "" : "disabled"}>Einsetzen</button>`}<button type="button" class="secondary" id="put-back">Aufheben</button></div>`, "win");
      m.querySelectorAll("[data-o]").forEach(o => o.onclick = () => s === z && playCard(+b.dataset.h, +o.dataset.o)); m.querySelector("#put-back").onclick = () => modal("");
    });
    $("dock").querySelectorAll(".cat").forEach(b => b.onclick = () => me && s === z && choose(+b.dataset.k));
    const cards = z.players[z.turn].cards.map((_, i) => i).filter(i => usable(z, i));
    if (bot) later(() => cards.length && !z.used && Math.random() < .7 ? playCard(cards[0]) : choose(atGate ? CATEGORIES.length : z.offer[random(3)]), 1500);
    if (standIn) { $("dock").querySelector(".big").innerHTML = `${name} ist nicht da, der Zug wird übersprungen`; later(nextTurn, 2000); }
  } else if (z.phase === "question") {
    $("dock").innerHTML = `<p class="big">${z.blocked > 0 ? "Gunther ruht sich auf einer falschen Antwort aus" : z.f[0] === CATEGORIES.length ? "Richtig öffnet die Barriere zum Ziel" : z.buff.cheese ? `Richtig heißt ${CHEESE_STEPS} Felder vor` : z.buff.bump ? "Richtig heißt würfeln und rempeln" : z.buff.double ? "Bei richtiger Antwort zählt dein Wurf doppelt" : z.buff.twoDice ? "Richtig heißt mit zwei Würfeln würfeln" : z.buff.atLeast ? `Richtig heißt mindestens eine ${GOOD_ROLL} würfeln` : z.buff.gamble ? `Richtig heißt würfeln, und ab einer ${GOOD_ROLL} zählt es dreifach` : "Richtige Antwort heißt würfeln"}</p>`;
    const m = modal(questionHtml(z));
    $("time-bar").animate([{ transform: "scaleX(1)" }, { transform: "scaleX(0)" }], { duration: ANSWER_TIME * 1000, fill: "forwards" });
    m.querySelectorAll("[data-a]").forEach(b => b.onclick = () => me && s === z && answer(+b.dataset.a));
    if (bot) later(() => { const wrong = [1, 2, 3].filter(i => !z.removed.includes(i) && i !== z.blocked); answer(Math.random() < (z.f[0] === CATEGORIES.length ? .45 : .62) + (3 - wrong.length) * .1 ? 0 : wrong[random(wrong.length)]); }, 2500 + random(6500));
    else if (controls(z)) later(() => answer(-1), standIn ? 2000 : ANSWER_TIME * 1000);
  } else if (z.phase === "result") {
    modal(questionHtml(z)); z.guess === 0 ? beep(523, 659, 784) : beep(300, 220);
    $("dock").innerHTML = `<p class="big">${z.f[0] === CATEGORIES.length ? (z.guess === 0 ? "Die Barriere öffnet sich!" : "Die Barriere bleibt zu") : z.guess === 0 && z.buff.cheese ? `Der Handkäse wirkt: ${name} läuft ${CHEESE_STEPS} Felder vor` : z.guess === 0 ? `${name} darf würfeln` : `${name} bleibt stehen`}</p>`;
    await pause(z.guess === 0 ? 1400 : 2800); if (g !== generation) return;
    modal("");
    if (controls(z) && s === z) z.guess === 0 && z.f[0] === CATEGORIES.length ? passGate() : z.guess === 0 && z.buff.cheese ? cheeseMove() : z.guess === 0 ? commit({ phase: "ready-to-roll", move: { who: z.turn, kind: "question", rest: 0, stopped: false } }) : nextTurn();
  } else if (z.phase === "ready-to-roll") {
    const e = z.move.kind === "duel" && EVENTS[z.ev];
    Board.setFocus(z.move.who);
    $("dock").innerHTML = `<p class="big">${name} ist mit Würfeln dran</p>`;
    modal(`${e ? `<p class="big">${e.name}</p><p>${eventText(z)}</p>` : rollHint(z.buff)}<div class="roll-row">${`<div class="die">${dieSvg(6)}</div>`.repeat(z.buff.twoDice ? 2 : 1)}${z.pets[0].who === z.move.who ? `<div class="pet-roll">${Board.petArt[0]}<b>50 % für +${COW_BONUS}</b></div>` : ""}${z.pets[1].who === z.move.who ? `<div class="pet-roll">${Board.petArt[1]}<b>50 % für ${BENNY_FIND} Münzen</b></div>` : ""}</div><button type="button" class="go" id="roll" ${me ? "" : "disabled"}>${me ? (session.mode === "local" ? `${name}, würfeln!` : "Würfeln") : `${name} würfelt …`}</button>`, "win");
    $("roll").onclick = () => me && s === z && rollDie(); if (me) $("roll").focus({ preventScroll: true });
    if (bot) later(rollDie, 1200); else if (controls(z)) later(rollDie, standIn ? 1500 : 15000);
  } else if (z.phase === "roll") {
    $("dock").innerHTML = `<p class="big">${name} würfelt</p>`;
    const dice = [z.number, z.second].filter(Boolean);
    modal(`<div class="roll-row">${dice.map(() => `<div class="die rolling">${dieSvg(1 + random(6))}</div>`).join("")}${z.pets[0].who === z.move.who ? `<div class="pet-roll" id="cow-roll">${Board.petArt[0]}<b>…</b></div>` : ""}${z.pets[1].who === z.move.who ? `<div class="pet-roll" id="benny-roll">${Board.petArt[1]}<b>…</b></div>` : ""}</div><p class="big" id="roll-text">&nbsp;</p>`, "win");
    for (let i = 0; i < 9; i++) { await pause(95); if (g !== generation) return; document.querySelectorAll(".die").forEach((w, k) => { w.innerHTML = dieSvg(i === 8 ? dice[k] : 1 + (dice[k] + i * 2 + random(2)) % 6); }); beep(260 + i * 25); }
    document.querySelectorAll(".die").forEach(w => w.classList.remove("rolling")); beep(784, 1047);
    if ($("roll-text")) $("roll-text").textContent = z.info.slice(0, 160);
    if ($("benny-roll")) { $("benny-roll").querySelector("b").textContent = z.found ? `+${BENNY_FIND} Münzen` : "diesmal nichts"; $("benny-roll").classList.toggle("hit", !!z.found); }
    if ($("cow-roll")) { $("cow-roll").querySelector("b").textContent = z.moo ? "+" + COW_BONUS : "diesmal nichts"; $("cow-roll").classList.toggle("hit", !!z.moo); }
    await pause(1500); if (g !== generation) return;
    modal(""); await moveAll(); if (g !== generation) return;
    if (controls(z) && s === z) afterMove();
  } else if (z.phase === "move") {
    modal(""); $("dock").innerHTML = `<p class="big">${z.move.kind === "gate" ? `${name} läuft ins Ziel!` : `${name} läuft weiter`}</p>`;
    await moveAll(); if (g !== generation) return;
    if (controls(z) && s === z) afterMove();
  } else if (z.phase === "field") {
    const n = Math.abs(z.delta), red = z.kind === "red";
    modal(""); Board.setFocus(z.turn); Board.shout(z.turn, (red ? "−" : "+") + n, red ? "#a8242f" : "#1f5fae"); red ? beep(330, 247) : beep(988, 1319);
    $("dock").innerHTML = `<p class="big">${red ? (n ? `Rotes Feld: ${name} verliert ${n} Münzen` : `Rotes Feld, aber ${name} hat keine Münzen`) : `Blaues Feld: ${name} bekommt ${n} Münzen`}</p>`;
    await pause(1500); if (g === generation && controls(z) && s === z) afterField();
  } else if (z.phase === "shop") {
    const p = z.players[z.move.who], full = p.cards.length >= MAX_CARDS, broke = !z.foods.some(b => PETS[b].food.price <= p.coins) && !full && z.goods.every(k => CARDS[k].price > p.coins);
    Board.setFocus(z.move.who);
    beep(784, 988);
    $("dock").innerHTML = `<p class="big">${name} ist im Kartenladen</p>`;
    const m = modal(`<div class="qhead"><h2>Kartenladen</h2><span class="money">${COIN}${p.coins}</span></div><p>${!me ? `${name} sieht sich um.` : full ? `Du hast schon ${MAX_CARDS} Karten, mehr passen nicht auf die Hand.${z.foods.length ? " Futter kannst du trotzdem kaufen." : ""}` : broke ? `Dafür reichen deine Münzen gerade nicht.${p.pos < SHOPS.at(-1)[0] ? " Komm beim nächsten Laden wieder." : ""}` : "Kauf eine Karte. Einsetzen kannst du sie, wenn du wieder dran bist."}${PETS.map((b, i) => z.pets[i].who < 0 && z.pets[i].shop === p.pos && foodOwner(z, i) >= 0 ? ` ${b.food.feminine ? "Die" : "Der"} ${b.food.name} ist ausverkauft.` : "").join("")}</p>
      <div class="goods">${z.foods.map(b => [b, PETS[b].food]).map(([b, f]) => cardHtml(f, `<button type="button" data-w="f${b}" ${!me || p.coins < f.price ? "disabled" : ""}>${COIN}${f.price}</button>`)).join("")}${z.goods.map(k => cardHtml(CARDS[k], `<button type="button" data-w="${k}" ${!me || full || p.coins < CARDS[k].price ? "disabled" : ""}>${COIN}${CARDS[k].price}</button>`)).join("")}</div>
      <button type="button" class="secondary" id="pass" ${me ? "" : "disabled"}>${me ? (z.move.rest ? "Weiterlaufen, ohne zu kaufen" : "Schließen, ohne zu kaufen") : `${name} überlegt …`}</button>`, "shop");
    m.querySelectorAll("[data-w]").forEach(b => b.onclick = () => me && s === z && buy(b.dataset.w[0] === "f" ? b.dataset.w : +b.dataset.w));
    $("pass").onclick = () => me && s === z && buy(null);
    if (bot) later(() => { const f = z.foods.find(b => p.coins >= PETS[b].food.price); if (f !== undefined) return buy("f" + f); const k = full ? [] : z.goods.filter(k => CARDS[k].price <= p.coins).sort((a, b) => CARDS[b].price - CARDS[a].price); buy(k[0] ?? null); }, 2600);
    if (standIn) later(() => buy(null), 1500);
  } else if (z.phase === "pet") {
    const p = z.players[z.move.who], b = PETS[z.pet], has = p.food[z.pet]; Board.setFocus(z.move.who); beep(...b.tones);
    $("dock").innerHTML = `<p class="big">${name} trifft ${b.whom}</p>`;
    modal(`<div class="big-pet">${Board.petArt[z.pet]}</div><h2>${b.line}</h2><p>${has ? `Fütterst du ${b.whom}, folgt ${z.pet ? "er" : "sie"} dir und ${b.ability}.` : foodOwner(z, z.pet) >= 0 ? `${b.food.feminine ? "Die einzige" : "Den einzigen"} ${b.food.name} hat schon ${esc(z.players[foodOwner(z, z.pet)].name)} gekauft.` : `Dafür brauchst du ${b.food.feminine ? "eine" : "einen"} ${b.food.name}. ${b.food.feminine ? "Die" : "Den"} gab es im ${1 + SHOPS.findIndex(l => l[0] === z.pets[z.pet].shop)}. Laden für ${b.food.price} Münzen. Auf der Karte hängt dort ein Schild mit dem Futter.`}</p>
      <div class="acts">${has ? `<button type="button" class="go" id="feed" ${me ? "" : "disabled"}>${b.food.name} füttern</button>` : ""}<button type="button" class="secondary" id="pass" ${me ? "" : "disabled"}>${me ? (z.move.rest ? "Weiterlaufen" : "Schließen") : `${name} überlegt …`}</button></div>`, "win");
    if ($("feed")) $("feed").onclick = () => me && s === z && feed(true);
    $("pass").onclick = () => me && s === z && feed(false);
    if (bot || standIn) later(() => feed(has), 2200);
  } else if (z.phase === "fed") {
    modal(""); Board.setFocus(z.move.who); Board.shout(z.move.who, PETS[z.pet].shout, "#6f4326"); beep(...PETS[z.pet].tones);
    $("dock").innerHTML = `<p class="big">${PETS[z.pet].who} folgt jetzt ${name}</p>`;
    await pause(1900); if (g === generation && controls(z) && s === z) afterShop(structuredClone(z.players));
  } else if (z.phase === "card") {
    beep(523, 698, 880);
    $("dock").innerHTML = `<p class="big">${z.between ? `Jede ${ESTIMATE_EVERY}. Frage ist eine Schätzfrage für alle` : z.ev === COIN_DUEL ? z.duelists.map(i => `${esc(z.players[i].name)} setzt ${z.stakes[i]}`).join(", ") : `Grünes Feld: ${name} zieht eine Ereigniskarte`}</p>`;
    modal(cardHtml({ ...EVENTS[z.ev], text: eventText(z) }), "win draw");
    await pause(3800); if (g === generation && controls(z) && s === z) commit({ phase: "duel", ...(z.estimate === null ? drawQuestion(random(CATEGORIES.length)) : {}) });
  } else if (z.phase === "duel") {
    $("dock").innerHTML = `<p class="big">${z.estimate === null ? "Wer zuerst richtig antwortet, gewinnt" : z.duelists.length > 2 ? "Wer am nächsten dran ist, gewinnt" : "Wer näher dran ist, gewinnt"}</p>`;
    z.estimate === null ? showDuel(z) : showEstimate(z);
  } else if (z.phase === "duel-end") {
    modal(z.estimate === null ? questionHtml(z) : estimateHtml(z)); z.winner >= 0 ? beep(523, 659, 784) : beep(300, 220);
    $("dock").innerHTML = `<p class="big">${z.winner < 0 ? z.ev === COIN_DUEL ? `${z.duelists.length > 2 ? "Alle" : "Beide"} behalten ihren Einsatz` : "Niemand gewinnt diese Runde" : `${esc(z.players[z.winner].name)} gewinnt das Duell`}</p>`;
    await pause(z.estimate === null ? 3000 : 5000); if (g !== generation) return;
    modal(""); await moveAll(); await pause(300); if (g !== generation) return;
    if (controls(z) && s === z) duelRolls(z, z.winner) ? commit({ phase: "ready-to-roll", move: { who: z.winner, kind: "duel", rest: 0, stopped: false } }) : nextTurn();
  } else if (z.phase === "play-card") {
    beep(659, 880, 1047);
    $("dock").innerHTML = `<p class="big">${name} setzt eine Karte ${z.players[z.victim] && isCrowd(z) ? `gegen ${esc(z.players[z.victim].name)} ` : ""}ein</p>`;
    modal(cardHtml(CARDS[z.card]), "win draw");
    await pause(1900); if (g !== generation) return;
    modal(""); await moveAll(); if (g !== generation) return;
    if (controls(z) && s === z) z.move ? afterMove() : commit({ phase: "choose" });
  } else {
    const w = z.winner, quitters = z.players.filter(p => p.out), standings = z.players.map((_, i) => i).sort((a, b) => (b === w) - (a === w) || z.players[a].out - z.players[b].out || z.players[b].pos - z.players[a].pos).map(i => z.players[i]);
    beep(523, 659, 784, 1047);
    $("dock").innerHTML = `<p class="big">Partie beendet</p>`;
    const m = modal(`<div style="--c:${COLORS[w]}">${Board.portrait(z.players[w].fig, w)}</div><h2>${esc(z.players[w].name)} gewinnt!</h2>
      ${z.out ? `<p>${z.players.length === 2 ? `${esc(z.players[1 - w].name)} hat das Spiel verlassen.` : quitters.length >= z.players.length - 1 ? "Alle anderen haben das Spiel verlassen." : `${esc(z.players[0].name)} hat die Partie für alle beendet. ${esc(z.players[w].name)} lag vorne.`}</p>` : `<p>${standings.map(p => `${esc(p.name)}: ${p.out ? "ausgestiegen, " : ""}${p.ok} von ${p.total} richtig, ${p.coins} Münzen, Feld ${p.pos}`).join("<br>")}</p>`}
      <div class="acts">${z.out || activePlayers(z.players).length < 2 || (session.mode === "online" && !Net.connected()) ? "" : `<button type="button" class="go" id="rematch">Revanche</button>`}<button type="button" class="secondary" id="to-menu">Zum Menü</button></div>`, "win");
    m.insertAdjacentHTML("afterbegin", Array.from({ length: 36 }, (_, i) => `<i class="conf" style="left:${i * 2.8}%;background:${["#e3b75a", "#f6dc93", "#b98427"][i % 3]};animation-delay:-${(i * .73) % 3.4}s"></i>`).join(""));
    // In a rematch the last player starts
    if ($("rematch")) $("rematch").onclick = () => { if (s !== z) return; const last = others(z.players, w).sort((a, b) => z.players[a].pos - z.players[b].pos)[0], next = newGame(z.players, last, z.seq); if (session.mode === "online") publish(next); receive(next); };
    $("to-menu").onclick = toMenu;
  }
};

// Online: whoever loses the connection is represented after the grace period. If somebody is there but does nothing for long, others may end that turn.
setInterval(() => {
  if (s && session?.mode === "online" && s.phase !== "end" && !running && controls(s) && shownId !== s.n) return receive(s);
  if (s && session?.mode === "online" && !Net.connected()) return;   // without the host the game rests
  if (!s || session?.mode !== "online" || s.phase === "end" || controls(s) || Date.now() - lastChange < 45000 || $("skip")) return;
  modal(`<h2>${esc(s.players[actor(s)].name)} reagiert nicht</h2><p>Du kannst weiter warten oder den Zug überspringen.</p><button type="button" class="go" id="skip">Zug überspringen</button>`);
  $("skip").onclick = () => { if (!controls(s)) { modal(""); nextTurn(); } };
}, 2000);

// ---------- Start, menu ----------
const begin = (slot, z) => {
  generation++; running = false; pending = null; session = slot;
  Board.setPets([]); Board.setFigures(z.players.map(p => p.fig)); Board.setActive(true);
  $("btn-map").hidden = !Board.isPortrait(); $("btn-map").textContent = "Ganze Karte";
  receive(z);
};
const toMenu = () => {
  const inGame = session?.mode === "online" && !session.waiting && s && s.phase !== "end";
  // The game lives at the host. If the host leaves it is over for everybody. If a guest leaves the others play on.
  if (inGame && session.me === 0) {
    const z = structuredClone(s), winner = others(z.players, session.me).sort((a, b) => z.players[b].pos - z.players[a].pos)[0] ?? session.me;
    z.players[session.me].out = true; publish({ ...z, seq: s.seq + 1, n: Math.random(), phase: "end", winner, out: true });
  }
  if (Net) { if (session?.mode === "online") Net.leave(); else Net.abandon(); setAddress(null); }
  hasLeft = []; awaySince = []; answers = [];
  generation++; running = false; pending = null; clearTimeout(turnTimer); stopDuel(); s = null; session = null; writeStore(sessionStorage, "qp-game", null);
  Board.setActive(false); Board.setPets([]); Board.setPositions([0, 0]);
  $("hud").hidden = $("dock").hidden = $("btn-menu").hidden = $("btn-map").hidden = true;
  showMenu();
};
$("btn-menu").onclick = () => {
  if ($("confirm-leave")) return $("confirm-leave").remove();
  const b = document.createElement("button"); b.id = "confirm-leave"; b.type = "button"; b.textContent = s && isCrowd(s) && session?.mode === "online" ? session.me === 0 ? "Partie für alle beenden" : "Partie wirklich verlassen" : "Partie wirklich beenden"; b.onclick = () => { b.remove(); toMenu(); };
  $("btn-menu").after(b); setTimeout(() => b.remove(), 4000);
};
$("btn-map").onclick = () => $("btn-map").textContent = Board.toggleMap() ? "Näher ran" : "Ganze Karte";
addEventListener("resize", () => { $("btn-map").hidden = !s || !Board.isPortrait(); });

const MODES = [["local", "Zu zweit am Gerät"], ["bot", "Gegen Computer"], ["online", "Freunde einladen"]];
const playerFrom = i => ({ name: (menu.names[i] || "").trim().slice(0, 16) || `Spieler ${i + 1}`, fig: menu.figs[i] });
const rulesHtml = () => `<details id="rules"><summary>Spielregeln und Felder</summary><ul>
      <li>Wähle eine Kategorie. Bei einer richtigen Antwort würfelst du und läufst so viele Felder vor. Bei einer falschen bleibst du stehen.</li>
      <li><i style="background:#1f5fae">+${BLUE_COINS}</i>Blau: Du bekommst ${BLUE_COINS} Münzen, immer bevor dort etwas anderes passiert.</li>
      <li><i style="background:#a8242f">−${RED_COINS}</i>Rot: Du verlierst ${RED_COINS} Münzen.</li>
      <li><i style="background:#1f7a4d">!</i>Grün: Ereigniskarte. Alle bekommen dieselbe Frage, die schnellste richtige Antwort gewinnt.</li>
      <li><i style="background:#7d3f98">L</i>Läden am Wegrand: Läufst du vorbei, kannst du mit deinen Münzen eine Karte kaufen und sie später einsetzen.</li>
      <li>Schätzfragen: Jede ${ESTIMATE_EVERY}. Frage schätzen alle eine Zahl. Wer am nächsten dran ist, gewinnt. Bei Gleichstand zählt die schnellere Antwort.</li>
      <li>Heiliger Hessischer Handkäse: liegt selten im Laden und bringt dich bei einer richtigen Antwort ${CHEESE_STEPS} Felder vor.</li>
      <li>Begleiter: Die Kuh, der Hund Benny und die alte Bartagame Gunther stehen in jeder Partie auf anderen Feldern. Maiskolben, Hunderiegel und Steppengrille gibt es in einem Laden davor, dort hängt ein Schild mit dem Futter. Jedes Futter gibt es nur einmal pro Partie. Wer einen Begleiter füttert, dem folgt er. ${PETS.map(b => `${b.who} ${b.ability}.`).join(" ")}</li>
      <li>Münzduell: Landest du nach deinem Wurf auf dem Feld eines Gegners, setzt jeder dort ${STAKE} Münzen. Wer weniger hat, setzt alles. Die schnellste richtige Antwort bekommt die Einsätze der anderen. Wer keine Münzen hat, macht nicht mit.</li>
      <li>Zu dritt oder zu viert: Karten wie Rundfunkbeitrag und Schienenersatzverkehr setzt du gegen einen Mitspieler deiner Wahl ein. „Passat, linke Spur“ und Benny treffen jeden, den du überholst.</li>
      <li>Barriere: Kurz vor dem Ziel bleibt jeder stehen. Ab dem nächsten Zug bekommst du dort eine schwere Frage. Richtig heißt Sieg, falsch heißt warten bis zum nächsten Zug.</li>
      <li>Felder wirken nur nach einer Kategorie-Frage, nicht wenn dich eine Karte oder ein Duell bewegt. Läden öffnen immer.</li></ul></details>`;
// Can picker below the name. taken() = figures that are locked because somebody else has them
const figurePicker = (i, taken, next) => {
  $("fig" + i).innerHTML = Board.portrait(menu.figs[i]);
  $("cans" + i).innerHTML = Board.FIGURES.map((f, n) => `<button type="button" data-n="${n}" aria-pressed="${n === menu.figs[i]}" aria-label="${f.name}" title="${f.name}" ${taken().includes(n) ? "disabled" : ""}>${Board.portrait(n)}</button>`).join("");
  $("cans" + i).querySelectorAll("button").forEach(b => b.onclick = () => { menu.figs[i] = +b.dataset.n; beep(600); next(); figurePicker(i, taken, next); });
};
const showMenu = () => {
  if (menu.figs[0] === menu.figs[1]) menu.figs[1] = (menu.figs[0] + 1) % Board.FIGURES.length;
  const row = i => `<div class="row" style="--c:${COLORS[i]}"><div class="fig" id="fig${i}"></div><label for="name${i}">${menu.mode === "local" ? `Spieler ${i + 1}` : "Dein Name"}<input id="name${i}" maxlength="16" autocomplete="off" value="${esc(menu.names[i])}"></label></div><div class="cans" id="cans${i}" style="--c:${COLORS[i]}"></div>`;
  modal(`<h1>Quizparty</h1><p>Richtig antworten, Münzen sammeln und als Erster ins Ziel kommen.</p>
    <div class="modes">${MODES.map(([m, t]) => `<button type="button" data-m="${m}" aria-pressed="${m === menu.mode}">${t}</button>`).join("")}</div>
    ${row(0)}${menu.mode === "local" ? row(1) : ""}
    ${rulesHtml()}
    ${menu.mode === "online" ? `<div id="online"></div>` : `<button type="button" class="go" id="start-game">Los geht’s</button>`}`, "menu");
  const save = () => writeStore(localStorage, "qp-menu", menu);
  $("modal").querySelectorAll("[data-m]").forEach(b => b.onclick = () => { menu.mode = b.dataset.m; save(); showMenu(); });
  [0, 1].forEach(i => {
    if (!$("name" + i)) return;
    $("name" + i).oninput = e => { menu.names[i] = e.target.value; save(); };
    figurePicker(i, () => menu.mode === "local" ? [menu.figs[1 - i]] : [], () => { save(); Board.setFigures(menu.figs); if (menu.mode === "local") $("cans" + (1 - i)).querySelectorAll("button").forEach(b => b.disabled = +b.dataset.n === menu.figs[i]); });
  });
  Board.setFigures(menu.figs);
  if ($("start-game")) $("start-game").onclick = async () => {
    $("start-game").disabled = true; await questionsReady;
    const a = playerFrom(0), b = menu.mode === "bot" ? { name: "Robo", fig: (a.fig + 1 + random(Board.FIGURES.length - 1)) % Board.FIGURES.length } : playerFrom(1);
    begin({ mode: menu.mode, me: 0 }, newGame([a, b], menu.mode === "bot" ? 0 : random(2)));
  };
  if (menu.mode === "online") showOnline();
};

// ---------- Lobby with invitation link ----------
const setAddress = code => { try { history.replaceState(null, "", location.pathname + (code ? "?lobby=" + code : "")); } catch {} };
const distinctFigs = figs => figs.reduce((a, f) => { while (a.includes(f)) f = (f + 1) % Board.FIGURES.length; return [...a, f]; }, []);
const adoptSeats = l => { hasLeft = l.map(p => !!p?.gone); awaySince = l.map((p, i) => !p || p.online || p.gone ? 0 : awaySince[i] || Date.now()); };
const FULL = `Es spielen bereits ${Net?.SEATS ?? 2} Leute. Eröffne einfach eine eigene Lobby.`;
const taken = m => showNotice(m.running ? "Diese Partie läuft schon" : "Diese Lobby ist schon voll", m.running ? "Ihr könnt nach dieser Partie zusammen eine neue Lobby eröffnen." : FULL);
const lobbyHandlers = code => ({
  door: m => m.full ? taken(m) : showInvitation(code, m.seats.filter(Boolean)),   // no seat yet: show the invitation
  full: taken,
  room: m => {
    adoptSeats(m.seats);
    if (session?.id !== code) session = { mode: "online", waiting: true, me: m.me, id: code };
    session.me = m.me; answers = m.answers ?? [];
    const z = m.s && validate(m.s);
    if (session.waiting) return z ? begin({ mode: "online", me: m.me, id: code }, z) : showWaitingRoom(code, m.seats);
    // after a lost connection the newer state counts
    if (z && (z.seq > s.seq || (z.seq === s.seq && z.n !== s.n))) receive(z); else if (!z || s.seq > z.seq) Net.state(s);
    if (s) hud(s); if (duel?.active && duel.a[m.me]) Net.answer({ n: duel.z.n, ...duel.a[m.me] });
    checkRivals();
  },
  seats: m => {
    const wasAway = awaySince, hadLeft = hasLeft; adoptSeats(m.seats);
    if (session?.waiting) return showLobbySeats(m.seats);
    if (!s || !session) return;
    s.players.forEach((p, i) => {
      if (i === session.me || p.out) return;
      if (hasLeft[i] && !hadLeft[i]) toast(`${p.name} hat das Spiel verlassen`);
      else if (!awaySince[i] !== !wasAway[i] && s.phase !== "end") toast(awaySince[i] ? `${p.name} hat gerade keine Verbindung` : `${p.name} ist wieder da`);
    });
    if (s.phase === "end") { if (activePlayers(s.players).length < 2) $("rematch")?.remove(); return; }
    if (session.me === 0 && activePlayers(s.players).length < 2) return commit({ phase: "end", winner: activePlayers(s.players)[0] ?? 0, out: true });
    hud(s); Board.setHidden(hasLeft);
    if (duel && controls(duel.z) && (duel.active || duel.estimate) && allDone()) duel.estimate ? evaluateEstimates() : evaluate();
  },
  state: m => {
    const z = validate(m.s); if (!z || !session) return;
    if (session.waiting) return begin({ mode: "online", me: session.me, id: code }, z);
    if (z.seq > s.seq || (z.seq === s.seq && z.n !== s.n)) receive(z);
  },
  answer: m => { answers[m.i] = m.d; checkRivals(); },
  connected: (yes, n) => {
    if (yes) return;
    if (session && !session.waiting) {
      if (session.me > 0 && s) { awaySince[0] ||= Date.now(); if (s.phase !== "end") { hud(s); if (n === 1) toast("Verbindung verloren, wird neu aufgebaut …"); } }
      return;
    }
    const w = document.querySelector(".waiting"); if (!w) return;
    w.textContent = session ? "Verbindung wird aufgebaut" : "Warte auf den Gastgeber";
    if (n >= 3 && !$("trouble")) w.insertAdjacentHTML("afterend", `<p class="note" id="trouble">${session?.me === 0 ? "Das dauert länger als sonst. Prüfe deine Internetverbindung." : "Wer die Lobby eröffnet hat, muss das Spiel geöffnet haben. Klappt es trotzdem nicht, ladet beide die Seite neu und schaltet VPN und Werbeblocker kurz aus."}</p>`);
  },
  ready: () => { if (session?.waiting && session.me === 0) { $("trouble")?.remove(); document.querySelector(".waiting")?.replaceChildren("Warte auf deine Freunde"); showLobbySeats(lobbySeats); } },
  end: reason => {
    if (reason === "gone" && s) { $("rematch")?.remove(); if (s.phase === "end") return; }   // the host has left, the result stays on screen
    const w = reason === "replaced"; session = null; s = null; toMenu(); showNotice(w ? "In einem anderen Fenster geöffnet" : "Diese Lobby gibt es nicht mehr", w ? "Dein Spiel läuft jetzt in einem anderen Tab oder Fenster weiter." : "Eröffne einfach eine neue.");
  },
});
const showNotice = (title, text) => { modal(`<h2>${esc(title)}</h2><p>${esc(text)}</p><button type="button" class="go" id="okay">Zum Menü</button>`, "win"); $("okay").onclick = toMenu; };
// Who is in the waiting room. The host starts as soon as at least two are there.
let lobbySeats = [];
const showLobbySeats = seats => {
  const earlier = lobbySeats.filter(Boolean).length; lobbySeats = seats; if (!$("lobby-seats")) return;
  const figs = distinctFigs(seats.filter(Boolean).map(p => p.fig)); let n = 0;
  $("lobby-seats").innerHTML = Array.from({ length: Net.SEATS }, (_, i) => seats[i]).map((p, i) => p ? `<div class="${p.online ? "" : "away"}" style="--c:${COLORS[i]}">${Board.portrait(figs[n++], i)}<b>${esc(p.name)}</b>${i === session.me ? "<span>du</span>" : p.online ? "" : "<span>offline</span>"}</div>` : `<div class="free"><b>frei</b></div>`).join("");
  const online = seats.filter(p => p?.online).length;
  if (seats.filter(Boolean).length > earlier && earlier) beep(660, 880);
  if (session.me === 0) {
    $("start-lobby").hidden = online < 2; $("start-lobby").textContent = `Zu ${["zweit", "dritt", "viert"][online - 2]} starten`; $("share-link")?.classList.replace(online < 2 ? "secondary" : "go", online < 2 ? "go" : "secondary");
    if (!$("trouble")) document.querySelector(".waiting").textContent = online < 2 ? "Warte auf deine Freunde" : online < Net.SEATS ? "Es können noch mehr mitspielen" : "Alle Plätze sind besetzt";
  } else { $("trouble")?.remove(); document.querySelector(".waiting").textContent = seats[0]?.online ? `Gleich geht es los. ${seats[0].name} startet die Partie` : "Verbindung wird aufgebaut"; }
};
const showWaitingRoom = (code, seats) => {
  const link = Net.link(code), host = session.me === 0; lobbySeats = [];
  modal(`<h2>${host ? "Lade deine Freunde ein" : "Du bist dabei"}</h2>${host ? `<p>Schick ihnen diesen Link. Ihr könnt zu zweit, zu dritt oder zu viert spielen, ohne Anmeldung.</p>
    <div class="link"><input id="link-field" readonly value="${esc(link)}" aria-label="Einladungslink"><button type="button" class="secondary" id="copy-link">Kopieren</button></div>
    ${navigator.share ? `<button type="button" class="go" id="share-link">Link teilen</button>` : ""}` : ""}
    <div class="lobby-seats" id="lobby-seats"></div>
    <p class="waiting" role="status">Lobby wird geöffnet</p>${host ? `<button type="button" class="go" id="start-lobby" hidden></button><p class="note">Lass das Spiel geöffnet, bis ihr fertig seid, denn die Partie läuft über dein Gerät. Wenn du kurz in eine andere App wechselst, komm danach hierher zurück.</p>` : ""}<button type="button" class="secondary" id="cancel">Abbrechen</button>`, "win");
  $("cancel").onclick = toMenu;
  if (host) {
    $("link-field").onclick = e => e.target.select();
    $("copy-link").onclick = async () => { try { await navigator.clipboard.writeText(link); } catch { $("link-field").select(); document.execCommand("copy"); } $("copy-link").textContent = "Kopiert"; };
    if ($("share-link")) $("share-link").onclick = () => navigator.share({ title: "Quizparty", text: "Spiel mit mir Quizparty!", url: link }).catch(() => {});
    $("start-lobby").onclick = () => Net.begin(seats => {
      const figs = distinctFigs(seats.map(p => p.fig)), names = seats.map((p, i) => { const n = seats.slice(0, i).filter(v => v.name === p.name).length; return n ? `${p.name.slice(0, 14)} ${n + 1}` : p.name; });
      return newGame(seats.map((_, i) => ({ name: names[i], fig: figs[i] })), random(seats.length));
    }) || toast("Gerade ist sonst niemand verbunden.");
  }
  // The host keeps seeing "Lobby wird geöffnet" until the link can really be reached
  if (host && seats.filter(Boolean).length < 2) { const w = document.querySelector(".waiting").textContent; showLobbySeats(seats); document.querySelector(".waiting").textContent = w; } else showLobbySeats(seats);
};
const showInvitation = (code, present) => {
  session = null;
  const usedFigs = present.map(p => p.fig), free = Board.FIGURES.map((_, n) => n).filter(n => !usedFigs.includes(n));
  if (usedFigs.includes(menu.figs[0])) menu.figs[0] = free[0];
  modal(`<h1>Quizparty</h1><p>${present.length ? `${esc(present[0].name)} fordert dich heraus!` : "Du bist eingeladen!"}${present.length > 1 ? ` Schon dabei: ${present.slice(1).map(p => esc(p.name)).join(", ")}.` : ""} Kein Konto nötig.</p>
    <div class="row" style="--c:${COLORS[1]}"><div class="fig" id="fig0"></div><label for="name0">Dein Name<input id="name0" maxlength="16" autocomplete="off" value="${esc(menu.names[0] === "Spieler 1" ? "" : menu.names[0])}" placeholder="Wie heißt du?"></label></div><div class="cans" id="cans0" style="--c:${COLORS[1]}"></div>
    ${rulesHtml()}<button type="button" class="go" id="join">Mitspielen</button>`, "menu");
  const save = () => writeStore(localStorage, "qp-menu", menu);
  $("name0").oninput = e => { menu.names[0] = e.target.value; save(); };
  $("name0").onkeydown = e => { if (e.key === "Enter") $("join").click(); };
  figurePicker(0, () => usedFigs, save);
  $("join").onclick = () => { $("join").disabled = true; Net.takeSeat({ name: (menu.names[0] || "").trim() === "Spieler 1" ? "Gast" : (menu.names[0] || "").trim() || "Gast", fig: menu.figs[0] }); };
};
const showOnline = () => {
  const o = $("online");
  if (!Net) return void (o.innerHTML = `<p class="note">Dein Browser unterstützt keine direkten Verbindungen. Öffne die Seite in einem anderen Browser, um mit Freunden zu spielen.</p>`);
  o.innerHTML = `<div class="menu" style="display:grid;gap:12px"><button type="button" class="go" id="create-lobby">Einladungslink erstellen</button><p class="note">Ihr könnt zu zweit, zu dritt oder zu viert spielen. Deine Freunde brauchen kein Konto, sie öffnen nur den Link, auch am Handy.</p></div>`;
  $("create-lobby").onclick = async () => {
    $("create-lobby").disabled = true;
    try {
      const code = Net.create(), p = playerFrom(0);
      setAddress(code); await questionsReady; await Net.enter(code, lobbyHandlers(code)); Net.takeSeat(p);
    } catch { if ($("create-lobby")) $("create-lobby").disabled = false; toast("Die Lobby konnte nicht eröffnet werden. Versuch es noch einmal."); }
  };
};

// After a reload the running game continues
const before = session; session = null;
$("scenery").addEventListener("load", () => Board.setScenery(SCENERY));
const lobby = Net && new URLSearchParams(location.search).get("lobby")?.toUpperCase();
const saved = !lobby && before && before.mode !== "online" && !before.waiting;
if (saved) questionsReady.then(() => validate(before.s) ? begin(before, before.s) : showMenu()); else showMenu();
if (lobby) {
  if (!/^[A-Z0-9]{8}$/.test(lobby)) { setAddress(null); showNotice("Der Link ist unvollständig", "Bitte deine Freunde, dir den Link noch einmal zu schicken."); }
  else { modal(`<p class="waiting">Lobby wird geöffnet</p>`, "win"); questionsReady.then(() => Net.enter(lobby, lobbyHandlers(lobby))).then(online => online && Net.takeSeat({ name: playerFrom(0).name, fig: menu.figs[0] })); }
}
}
