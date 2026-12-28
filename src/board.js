// Board: figures, pets, gate and camera. The landscape itself is built once by tools/scenery.mjs and arrives in scenery.js.
// The camera and every figure move by CSS transforms only, so the browser shifts finished pictures instead of painting the board again.
const Board = (() => {
  const { points, stalls, petSpots, gate } = LAYOUT;   // field positions etc., filled in by the build
  const root = document.getElementById("board"), reducedMotion = matchMedia("(prefers-reduced-motion:reduce)");
  const WORLD = `viewBox="-1500 -1500 4300 3700" class="sheet" aria-hidden="true"`;
  root.innerHTML = `<svg width="0" height="0" aria-hidden="true"><defs>${GRADIENTS}</defs></svg>
    <div id="world"><svg ${WORLD} id="land"></svg><svg ${WORLD}><g id="signs"></g><g transform="${gate.at}"><g id="gate-bars">${gate.bars}</g>${gate.front}</g></svg><svg ${WORLD} id="motion"></svg><div id="pieces"></div></div>`;
  const $ = id => document.getElementById(id), world = $("world"), pieces = $("pieces");
  const r1 = v => Math.round(v * 10) / 10, px = (x, y) => `translate(${r1(x)}px,${r1(y)}px)`;

  let pets = [], positions = [0, 0], figs = [0, 1], missing = [], mapView = false, focus = 0, active = false;
  let size, cam = null, moving = [], walkId = 0;
  const spot = p => { const i = Math.min(GOAL - 1, Math.floor(p)), t = p - i, a = points[i], b = points[i + 1]; return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t - Math.sin(t * Math.PI) * 26]; };

  // Where every figure and pet stands for the given positions: { id: [x, y] }
  const layout = at => {
    const all = {};
    // Figures on the same field stand side by side
    at.forEach((p, i) => { const [x, y] = spot(p), group = at.map((_, k) => k).filter(k => k === i || (!missing[k] && Math.abs(at[k] - p) < 1)); all["pawn" + i] = [x + (group.indexOf(i) - (group.length - 1) / 2) * [54, 54, 54, 46, 40][group.length], y + 7]; });
    pets.forEach((t, n) => {
      if (t.who < 0) return all["pet" + n] = petSpots[t.field];
      const distance = 1.4 + pets.slice(0, n).filter(v => v.who === t.who).length * 1.1, p = at[t.who], [x, y] = spot(Math.max(0, p - distance));
      all["pet" + n] = [p < distance ? x + (t.who % 2 ? 1 : -1) * 50 * distance : x, y + 4];
    });
    return all;
  };
  // Whoever stands further down is in front
  const order = all => Object.keys(all).sort((a, b) => all[a][1] - all[b][1] || (a > b ? 1 : -1)).forEach((id, n) => { $(id).style.zIndex = n; });
  const draw = () => { const all = layout(positions); for (const id in all) $(id).style.transform = px(...all[id]); order(all); };
  // players who are no longer in the game
  const setHidden = w => { missing = w; positions.forEach((_, i) => { $("pawn" + i).style.display = missing[i] ? "none" : ""; }); draw(); };
  const setGate = open => { $("gate-bars").style.display = open ? "none" : ""; };
  // Sign with the food above the shop while the pet is still hungry
  const foodIcon = n => `fill="none" stroke="${PETS[n].food.color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${PETS[n].food.icon}"/>`;
  const drawSigns = () => { $("signs").innerHTML = pets.map((t, n) => { if (t.who >= 0 || t.gone) return ""; const l = SHOPS.findIndex(x => x[0] === t.shop), [x, y] = stalls[l], neighbour = pets.findIndex((v, m) => m !== n && v.who < 0 && !v.gone && v.shop === t.shop), beside = neighbour < 0 ? 0 : neighbour < n ? 21 : -21;
    return `<g transform="translate(${r1(x + beside)} ${r1(y - 92)})"><path d="M-5 14 0 22 5 14H10Q19 14 19 5V-11Q19-20 10-20H-10Q-19-20-19-11V5Q-19 14-10 14Z" fill="#fffaf0" stroke="#e3b75a" stroke-width="2"/><g transform="translate(-12 -15)" ${foodIcon(n)}</g></g>`; }).join(""); };
  const setPets = t => { pets = t; PET_ART.forEach((_, n) => { const g = $("pet" + n); g.style.display = t[n] ? "" : "none"; g.querySelector(".hunger").style.display = t[n]?.who < 0 ? "" : "none"; }); drawSigns(); draw(); };
  const piece = (id, art) => `<svg id="${id}" class="piece" viewBox="-60 -130 120 150">${art}</svg>`;
  const setFigures = f => {
    figs = f; if (positions.length !== f.length) positions = f.map(() => 0);
    pieces.innerHTML = f.map((n, i) => piece("pawn" + i, `<ellipse cx="8" cy="3" rx="32" ry="11" fill="#1c1408" opacity=".4"/><ellipse rx="29" ry="10" fill="${COLORS[i]}" stroke="#e3b75a" stroke-width="3"/><g transform="translate(0 2)scale(.92)">${FIGURES[n].icon}</g>`)).join("")
      + PET_ART.map((t, n) => piece("pet" + n, `<ellipse cx="6" cy="0" rx="32" ry="7" fill="#1c1408" opacity=".35"/>${t.svg}<g class="hunger" transform="translate(${n === 2 ? -18 : 0} ${t.bubble})"><path d="M-4-80 2-88H-8Q-20-88-20-100T-8-112H12Q24-112 24-100T12-88H8Z" fill="#fffaf0" stroke="#e3b75a" stroke-width="2"/><g transform="translate(-10 -112)" ${foodIcon(n)}</g></g>`)).join("");
    setPets(pets);
  };

  // ---------- Camera: [x, y, width] of the visible part of the world ----------
  const measure = () => { size = [root.clientWidth || 1, root.clientHeight || 1]; };
  const isPortrait = () => size[0] / Math.max(1, size[1]) < 1.25;
  const target = (at = spot(positions[focus] ?? positions[0])) => {
    const [w, h] = size, a = w / h;
    if (!active || mapView || !isPortrait()) {
      // With three or four players a whole row of players covers the top, which must not hide the board
      if (active && figs.length > 2) { const q = Math.min(.3, 88 / h), bh = Math.max(1230 / a, 720 / (1 - q)); return [725 - bh * a / 2, -45 - q * bh - (bh * (1 - q) - 720) / 2, bh * a]; }
      const bw = Math.max(1230, 720 * a); return [725 - bw / 2, 315 - bw / a / 2, bw]; }
    const bw = Math.max(430, Math.min(620, 520 * a)), bh = bw / a;
    return [at[0] - bw / 2, at[1] - bh * (figs.length > 2 ? .74 : .55), bw];
  };
  const view = c => { const k = size[0] / c[2]; return `translate(${-c[0] * k}px,${-c[1] * k}px) scale(${k})`; };
  const halt = () => { moving.forEach(m => m.cancel()); moving = []; };
  const setCam = c => { cam = c; world.style.transform = view(c); };
  const panCamera = () => {
    const to = target();
    if (reducedMotion.matches || !cam || document.hidden) { halt(); return setCam(to); }
    const from = getComputedStyle(world).transform; halt(); setCam(to);
    moving = [world.animate([{ transform: from }, { transform: view(to) }], { duration: 450, easing: "cubic-bezier(.5,1,.89,1)" })];
  };
  new ResizeObserver(() => { measure(); halt(); setCam(target()); }).observe(root);

  // The whole walk is worked out in advance and handed to the browser as one animation
  const walk = (i, to, tick) => new Promise(done => {
    const id = ++walkId, from = positions[i], duration = Math.min(2400, 330 * Math.abs(to - from));
    const arrive = () => { halt(); positions[i] = to; draw(); setCam(target()); };
    if (reducedMotion.matches || document.hidden || !duration) { arrive(); return done(); }
    halt();
    const n = Math.round(duration / 1000 * 60), frames = {}, camera = [], follow = isPortrait() && !mapView, z = [];
    let c = cam;
    for (let f = 0; f <= n; f++) {
      const at = [...positions]; at[i] = from + (to - from) * f / n;
      if (follow) { const goal = target(spot(at[focus])); c = c.map((v, k) => v + (goal[k] - v) * .14); }
      if (f % 2 && f < n) continue;   // a point every 33 ms is enough, the browser fills in the rest
      const all = layout(at); z.push(all);
      for (const k in all) (frames[k] ??= []).push({ transform: px(...all[k]), offset: f / n });
      if (follow) camera.push({ transform: view(c), offset: f / n });
    }
    const still = k => frames[k].every(x => x.transform === frames[k][0].transform);
    moving = Object.keys(frames).filter(k => !still(k)).map(k => $(k).animate(frames[k], { duration, fill: "forwards" }));
    if (follow) moving.push(world.animate(camera, { duration, fill: "forwards" }));
    const timers = [], fields = Math.abs(to - from);
    for (let k = 1; k <= fields * 2; k++) timers.push(setTimeout(() => {
      if (id !== walkId) return;
      order(z[Math.min(z.length - 1, Math.round(k / fields / 2 * (z.length - 1)))]); if (to > from && k % 2 === 0) tick?.(from + k / 2);
    }, duration * k / fields / 2));
    // Timers also run in a hidden tab, so the figure always reaches its target
    timers.push(setTimeout(() => { if (id === walkId) { walkId++; arrive(); } else timers.forEach(clearTimeout); done(); }, duration + 20));
  });

  measure(); setFigures(figs); setCam(target());
  return {
    FIGURES, GUNTHER_RESTING, portrait, petArt, setPets, petSpot: i => petSpots[i], setGate, setFigures, walk,
    isPortrait() { measure(); return isPortrait(); },
    setScenery({ land, motion }) { $("land").innerHTML = land; $("motion").innerHTML = motion; },
    setPositions(o, w = []) { walkId++; halt(); positions = [...o]; setHidden(w); },
    setHidden,
    // Short text that rises above a figure, e.g. "+3"
    shout(i, text, color) {
      const [x, y] = spot(positions[i]), t = document.createElement("div");
      t.className = "shout"; t.style.cssText = `left:${x}px;top:${y - 80}px;color:${color}`; t.textContent = text; pieces.after(t);
      if (!reducedMotion.matches) t.animate([{ transform: "translate(-50%,24px)", opacity: 0 }, { transform: "translate(-50%,0)", opacity: 1, offset: .25 }, { transform: "translate(-50%,-26px)", opacity: 0 }], 1500);
      setTimeout(() => t.remove(), 1450);
    },
    setFocus(i) { focus = i; panCamera(); },
    setActive(a) { active = a; mapView = false; panCamera(); },
    toggleMap() { mapView = !mapView; panCamera(); return mapView; },
  };
})();
