// Spielbrett: Weg, Inseln, Figuren und Kamera.
const FARBEN = ["#b9252f", "#4a3fb5"];
const Brett = (() => {
  const svg = document.getElementById("board");
  const ruhig = matchMedia("(prefers-reduced-motion:reduce)");
  // Verlauf des Weges, von der linken Insel über die Brücke zur rechten, um den Vulkan und zurück in die Lagune
  const WEG = [[462,86],[395,112],[345,165],[326,235],[298,290],[234,318],[204,370],[232,425],[310,436],[382,447],[425,502],[498,542],[560,490],[553,395],[526,315],[520,240],[555,165],[612,120],[680,114],[746,88],[820,58],[895,88],[945,160],[975,235],[1025,295],[1095,290],[1155,258],[1228,280],[1266,360],[1252,450],[1190,512],[1110,508],[1030,505],[985,540],[935,570],[860,546],[802,482],[790,405],[803,330],[772,280],[675,282]];
  const LINKS = [[170,340],[215,215],[300,105],[410,35],[530,38],[610,95],[622,190],[592,280],[620,400],[630,510],[560,605],[440,600],[330,540],[215,500]];
  const RECHTS = [[720,60],[820,2],[930,28],[1000,120],[1046,240],[1036,390],[1036,520],[980,630],[860,622],[760,550],[728,440],[740,330],[712,170]];

  const VULKAN = [[1112,232],[1200,200],[1290,250],[1322,365],[1304,485],[1212,568],[1118,562],[1080,480],[1092,350]];

  const glatt = (p, zu) => {
    const n = p.length, g = i => zu ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))];
    let d = `M${p[0]}`;
    for (let i = 0; i < (zu ? n : n - 1); i++) {
      const [a, b, c, e] = [g(i - 1), g(i), g(i + 1), g(i + 2)];
      d += `C${b[0] + (c[0] - a[0]) / 6} ${b[1] + (c[1] - a[1]) / 6} ${c[0] - (e[0] - b[0]) / 6} ${c[1] - (e[1] - b[1]) / 6} ${c}`;
    }
    return d + (zu ? "Z" : "");
  };

  // Vier Spielsteine, Fuß bei (0,0), rund 88 hoch. Farbe über Verlauf fN (N = Spieler), Beschläge in Gold.
  const FUSS = `<path d="M-25 0Q-25-9-18-12H18Q25-9 25 0 0 9-25 0Z" fill="url(#gold)"/><path d="M-17-12Q-7-26-8-48H8Q7-26 17-12 0-6-17-12Z" fill="url(#F)"/><path d="M-10-14Q-3-28-4-48H-1Q-1-28-5-13Z" fill="#fff" opacity=".35"/>`;
  const KRAGEN = `<path d="M-14-46Q0-40 14-46L12-53Q0-48-12-53Z" fill="url(#gold)"/>`;
  const FIGUREN = [
    { name: "König", bild: `${FUSS}<path d="M-9-52-17-74Q0-82 17-74L9-52Q0-48-9-52Z" fill="url(#F)"/><path d="M-6-54-12-73-7-75-3-54Z" fill="#fff" opacity=".35"/><path d="M-17-74Q0-82 17-74 0-67-17-74Z" fill="url(#gold)"/><path d="M-2.5-77V-84H-8V-89H-2.5V-95H2.5V-89H8V-84H2.5V-77Z" fill="url(#gold)"/>${KRAGEN}` },
    { name: "Dame", bild: `${FUSS}<path d="M-9-52-19-78-9-70-6-84 0-71 6-84 9-70 19-78 9-52Q0-48-9-52Z" fill="url(#F)"/><path d="M-6-54-15-74-8-68-3-54Z" fill="#fff" opacity=".35"/><g fill="url(#gold)"><circle cx="-19" cy="-80" r="3.5"/><circle cx="-6" cy="-86" r="3.5"/><circle cx="6" cy="-86" r="3.5"/><circle cx="19" cy="-80" r="3.5"/></g>${KRAGEN}` },
    { name: "Läufer", bild: `${FUSS}<path d="M0-90C16-76 16-60 8-51Q0-48-8-51C-16-60-16-76 0-90Z" fill="url(#F)"/><path d="M-3-83C-12-72-11-62-7-55-7-66-6-74-3-83Z" fill="#fff" opacity=".4"/><path d="M3-80 9-66" stroke="#0005" stroke-width="3.5" stroke-linecap="round"/><circle cy="-92" r="4.5" fill="url(#gold)"/>${KRAGEN}` },
    { name: "Turm", bild: `${FUSS}<path d="M-11-52V-68H-17V-86H-9V-79H-4V-86H4V-79H9V-86H17V-68H11V-52Q0-47-11-52Z" fill="url(#F)"/><path d="M-13-70V-83H-10V-70ZM-8-54V-67H-4V-52Z" fill="#fff" opacity=".35"/><path d="M-17-70Q0-65 17-70V-66Q0-61-17-66Z" fill="url(#gold)"/>${KRAGEN}` },
  ];
  const figur = (n, i) => FIGUREN[n].bild.replaceAll("#F)", `#f${i})`);
  const VERLAUF = `<linearGradient id="gold" x1="0" x2="1"><stop offset="0" stop-color="#f6dc93"/><stop offset=".45" stop-color="#d9a441"/><stop offset="1" stop-color="#8a5c17"/></linearGradient><linearGradient id="f0" x1="0" x2="1"><stop offset="0" stop-color="#ec6a5e"/><stop offset=".5" stop-color="#b9252f"/><stop offset="1" stop-color="#6d0f1c"/></linearGradient><linearGradient id="f1" x1="0" x2="1"><stop offset="0" stop-color="#8f8cf0"/><stop offset=".5" stop-color="#4a3fb5"/><stop offset="1" stop-color="#241c66"/></linearGradient>`;
  const portrait = (n, i = 0) => `<svg viewBox="-48 -99 96 104" aria-hidden="true">${figur(n, i)}</svg>`;

  // Landschaft: Licht kommt von links oben
  const schatten = (rx, ry, x = rx * .3) => `<ellipse cx="${x}" cy="1" rx="${rx}" ry="${ry}" fill="#10261c" opacity=".28"/>`;
  const an = (x, y, k, inhalt) => ({ y, svg: `<g transform="translate(${x} ${y})scale(${k})">${inhalt}</g>` });
  const tanne = (x, y, k = 1) => an(x, y, k, `${schatten(17, 5)}<path d="M-2.5 0V-8H2.5V0Z" fill="#5a3d28"/><path d="M0-54 9-36H5L13-20H8L16-5Q0 1-16-5L-8-20H-13L-5-36H-9Z" fill="#2f6b4a"/><path d="M0-54 9-36H5L13-20H8L16-5Q9-2 2-1.5 5-28 0-54Z" fill="#1d4a37"/>`);
  const laub = (x, y, k = 1) => an(x, y, k, `${schatten(19, 6)}<path d="M-3 0-2-16H2L3 0Z" fill="#6a4a30"/><circle cx="-8" cy="-22" r="12" fill="#5d8f45"/><circle cx="9" cy="-21" r="12" fill="#3f6f38"/><circle cy="-32" r="14" fill="#4f8240"/><path d="M-11-38A14 14 0 0 1 6-45Q-4-40-11-38ZM-19-24A12 12 0 0 1-12-33Q-14-27-19-24Z" fill="#8dbb62"/>`);
  const berg = (x, y, k = 1) => an(x, y, k, `${schatten(72, 13, 14)}<path d="M-66 0-34-52-20-40 4-96 30-54 40-62 72 0Q0 14-66 0Z" fill="#9a9c98"/><path d="M4-96 30-54 40-62 72 0Q40 7 12 7L20-30 6-52Z" fill="#666c70"/><path d="M-34-52-20-40-27-14-44-22Z" fill="#7e8482"/><path d="M4-96-10-63-3-67 2-58 8-66 14-56 20-62 24-64Z" fill="#fbfaf4"/><path d="M4-96 8-66 14-56 20-62 24-64Z" fill="#cfd8dc"/>`);
  const fels = (x, y, k = 1) => an(x, y, k, `<ellipse cy="9" rx="40" ry="11" fill="#8fd0cd" opacity=".45"/><path d="M-28 9-21-11-4-23 16-14 28 9Q0 16-28 9Z" fill="#8f938f"/><path d="M-4-23 16-14 28 9Q14 13 2 13L5-7Z" fill="#5f686b"/>`);
  const turm = (x, y, k = 1) => an(x, y, k, `${schatten(34, 9, 12)}<path d="M-24 1Q0 10 24 1L19-9H-19Z" fill="#8f938f"/><path d="M-14-6-9-78H9L14-6Q0-1-14-6Z" fill="#f4efe4"/><path d="M3-78H9L14-6Q9-4 4-3.5Z" fill="#c4bba9"/><path d="M-12.5-28-11.3-46H11.3L12.5-28Q0-24-12.5-28Z" fill="#a8323a"/><path d="M3.5-46H11.3L12.5-28 4-26Z" fill="#74202a"/><path d="M-13-78H13V-83H-13Z" fill="#3c4a50"/><path d="M-8-83H8V-97H-8Z" fill="#ffdf8a"/><path d="M-11-97Q0-116 11-97Z" fill="#a8323a"/>`);
  const vulkan = (x, y) => an(x, y, 1, `${schatten(64, 13, 10)}<path d="M-58 0Q-30-26-20-92L-10-87-2-93 8-87 19-92Q28-28 58 0 0 15-58 0Z" fill="#7b6258"/><path d="M8-87 19-92Q28-28 58 0 34 8 8 8 17-40 8-87Z" fill="#4c3a37"/><path d="M-20-92-10-87-2-93 8-87 19-92Q0-104-20-92Z" fill="#ffb648"/><path d="M-10-87-2-93 8-87Q9-64 16-50 11-44 9-54 2-68 2-40-2-28-5-44T-13-62Z" fill="#e8552b"/><path d="M-6-104q-16-10-3-20 2-18 18-14 18-8 20 8 13 10-2 17-5 12-17 7-8 9-16 2z" fill="#e9e4dc" opacity=".55"/>`);
  const tempel = (x, y, k = 1) => an(x, y, k, `${schatten(50, 10, 10)}<path d="M-44 2H44V-6H-44ZM-39-6H39V-12H-39Z" fill="#d8ccb0"/><path d="M12 2H44V-6H12ZM12-6H39V-12H12Z" fill="#ab9d80"/>${[-32, -16, 0, 16, 28].map(c => `<path d="M${c - 4}-12H${c + 4}V-50H${c - 4}Z" fill="#efe6d0"/><path d="M${c + 1}-12H${c + 4}V-50H${c + 1}Z" fill="#ab9d80"/>`).join("")}<path d="M-41-50H39V-57H-41Z" fill="#d8ccb0"/><path d="M-43-57-1-76 41-57Z" fill="#efe6d0"/><path d="M-1-76 41-57H8Z" fill="#c2b595"/>`);
  const boot = (x, y, k = 1) => an(x, y, k, `<path d="M-46 9Q0 22 50 7" stroke="#bfe6e2" stroke-width="4" fill="none" opacity=".6"/><path d="M-30-3H32Q26 12 14 12H-18Q-27 9-30-3Z" fill="#6f4326"/><path d="M2-3H32Q26 12 14 12H2Z" fill="#4c2c18"/><path d="M0-4V-62" stroke="#4c2c18" stroke-width="3"/><path d="M-3-58Q-30-34-27-9H-3Z" fill="#f4efe4"/><path d="M4-54Q26-32 25-9H4Z" fill="#cfc6b3"/>`);
  const see = `<ellipse cx="888" cy="392" rx="47" ry="31" fill="#4d7b43"/><ellipse cx="888" cy="394" rx="42" ry="26" fill="#2f8f9b"/><path d="M858 386q10-8 26-9M880 404q14 3 26-2" stroke="#a9dcd8" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  const DEKO = [berg(425, 292, 1.05), tanne(365, 262), tanne(385, 238, .85), laub(485, 185, .9), tanne(462, 176, .85), laub(438, 164, .75), tanne(350, 355), tanne(375, 372, .9), laub(410, 348), tanne(478, 330, .9), laub(500, 372), tanne(468, 392), laub(438, 398, .85), tanne(505, 440, .9), laub(280, 385, .8), tanne(320, 392, .85), laub(478, 476, .8),
    tempel(885, 245, 1), tanne(838, 190), tanne(893, 158, .8), laub(872, 170, .7), tanne(842, 330), laub(930, 320), tanne(955, 355, .9), tanne(948, 430), laub(930, 470), tanne(900, 482, .9), laub(868, 492, .85), tanne(846, 440, .9),
    tanne(255, 165), laub(280, 142, .9), tanne(232, 205, .85), turm(262, 530, .62), laub(345, 535, .8), tanne(370, 562, .9), laub(590, 545, .9), tanne(615, 470, .8), tanne(1003, 195, .85), laub(1012, 455, .85), tanne(1005, 610, .9), laub(1030, 385, .75), vulkan(1178, 442), tanne(1290, 500, .9), laub(1262, 535, .85), tanne(1130, 395, .75), laub(580, 72, .75),
    fels(655, 612, .9), fels(118, 268), fels(1195, 642, 1.1), fels(1112, 128, .9), fels(662, 432, .7), boot(664, 520, .8), boot(128, 470, .9)].sort((a, b) => a.y - b.y).map(o => o.svg).join("");

  const insel = p => {
    const d = glatt(p, true), m = p.reduce((a, q) => [a[0] + q[0] / p.length, a[1] + q[1] / p.length], [0, 0]);
const k = (f, farbe) => `<path d="${d}" transform="translate(${m})scale(${f})translate(${-m[0]} ${-m[1]})" fill="${farbe}"/>`, tief = (w, f, o) => `<path d="${d}" fill="none" stroke="${f}" stroke-width="${w}" stroke-linejoin="round" opacity="${o}"/>`;
    return { ufer: tief(150, "#1f7d90", .35) + tief(96, "#2f9aa3", .45) + tief(48, "#6cc3bd", .55) + tief(14, "#d8f0e6", .55), land: `<path d="${d}" transform="translate(4 11)" fill="#0d3b48" opacity=".55"/><path d="${d}" transform="translate(0 6)" fill="#a98953"/><path d="${d}" fill="url(#sand)"/>${k(.9, "#87a457")}${k(.87, "url(#gras)")}${k(.56, "#fff1")}` };
  };
  const wellen = Array.from({ length: 70 }, (_, i) => { const x = (i * 397) % 2500 - 600, y = (i * 211) % 1900 - 600; return `M${x} ${y}q14-9 28 0t28 0`; }).join("");
  const L = insel(LINKS), R = insel(RECHTS), V = insel(VULKAN), wegD = glatt(WEG);

  svg.innerHTML = `<defs><linearGradient id="see" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0f4a66"/><stop offset="1" stop-color="#17677a"/></linearGradient><linearGradient id="sand" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f3e2b6"/><stop offset="1" stop-color="#d8bb83"/></linearGradient><linearGradient id="gras" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7fa552"/><stop offset="1" stop-color="#4c7d45"/></linearGradient><linearGradient id="glanz" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".42"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".25"/></linearGradient>${VERLAUF}</defs>
  <rect x="-1500" y="-1500" width="4300" height="3700" fill="url(#see)"/><path d="${wellen}" fill="none" stroke="#7fc4c8" stroke-width="2.5" stroke-linecap="round" opacity=".28"/>
  ${L.ufer}${R.ufer}${V.ufer}<ellipse cx="664" cy="292" rx="84" ry="66" fill="#6cc3bd" opacity=".55"/>${L.land}${R.land}${V.land}
  ${[["M596 124 742 92", 74], ["M1006 292 1106 288", 74], ["M1104 507 1022 508", 74]].map(([p, w]) => `<path d="${p}" stroke="#0a2f3b" stroke-width="${w}" opacity=".45" transform="translate(5 10)"/><path d="${p}" stroke="#5b3c25" stroke-width="${w}"/><path d="${p}" stroke="#94683f" stroke-width="${w - 7}" stroke-dasharray="9 2.5"/>`).join("")}
  <ellipse cx="662" cy="296" rx="60" ry="46" fill="#a98953"/><ellipse cx="662" cy="288" rx="60" ry="46" fill="url(#sand)"/>
  <path d="${wegD}" fill="none" stroke="#1c2c20" stroke-width="53" stroke-linecap="round" stroke-linejoin="round" transform="translate(3 7)" opacity=".35"/><path d="${wegD}" fill="none" stroke="#8d7a5c" stroke-width="52" stroke-linecap="round" stroke-linejoin="round"/>
  <path id="weg" d="${wegD}" fill="none" stroke="#e9dcc0" stroke-width="45" stroke-linecap="round" stroke-linejoin="round"/><path d="${wegD}" fill="none" stroke="#fffaf0" stroke-width="2.5" stroke-dasharray="1 11" stroke-linecap="round" opacity=".9"/>
  <g id="felder"></g>
  ${see}${DEKO}
  <g id="zielBogen"></g><g id="pawns"></g>`;

  const weg = svg.querySelector("#weg"), len = weg.getTotalLength();
  const punkte = Array.from({ length: ZIEL + 1 }, (_, i) => { const p = weg.getPointAtLength(len * i / ZIEL); return [p.x, p.y]; });
  const FELD = {
    blau: ["#1f5fae", (x, y) => `<text x="${x}" y="${y + 5}" font-size="15" fill="#fff" text-anchor="middle">+${BLAU}</text>`],
    rot: ["#a8242f", (x, y) => `<text x="${x}" y="${y + 5}" font-size="15" fill="#fff" text-anchor="middle">−${ROT}</text>`],
    gruen: ["#1f7a4d", (x, y) => `<text x="${x}" y="${y + 9}" font-size="25" fill="#fff" text-anchor="middle">!</text>`],
    pink: ["#b8387e", (x, y) => `<rect x="${x - 10}" y="${y - 8}" width="12" height="16" rx="2.5" fill="#f0bcd8" transform="rotate(-14 ${x} ${y})"/><rect x="${x - 3}" y="${y - 8}" width="12" height="16" rx="2.5" fill="#fff" transform="rotate(10 ${x} ${y})"/>`],
  };
  svg.querySelector("#felder").innerHTML = punkte.map(([x, y], i) => i === 0
    ? `<circle cx="${x}" cy="${y}" r="28" fill="#12303c" stroke="#e3b75a" stroke-width="3.5"/><text x="${x}" y="${y + 6}" font-size="16" fill="#fff" text-anchor="middle">Start</text>`
    : i === ZIEL ? "" : (([f, zeichen], r) => `<circle cx="${x + 1}" cy="${y + 3.5}" r="${r + 1}" fill="#3a2c18" opacity=".4"/><circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/><circle cx="${x}" cy="${y}" r="${r}" fill="url(#glanz)" stroke="${r > 16 ? "#e3b75a" : "#fffaf0"}" stroke-width="2.5"/>${zeichen(x, y)}`)(FELD[feldArt(i)], feldArt(i) === "blau" ? 16 : 19)).join("");
  const [zx, zy] = punkte[ZIEL];
  svg.querySelector("#zielBogen").innerHTML = `<g transform="translate(${zx - 12} ${zy})"><path d="M-52 10H-32V-70H-52ZM32 10H52V-70H32Z" fill="#efe6d0"/><path d="M-39 10H-32V-70H-39ZM44 10H52V-70H44Z" fill="#b3a585"/><path d="M-60-70H60L54-100H-54Z" fill="#12303c"/><path d="M-60-70H60V-64H-60ZM-54-100H54V-106H-54Z" fill="url(#gold)"/><text y="-77" font-size="25" fill="#f8efd9" text-anchor="middle">Ziel</text><path d="M-16-112H16Q16-134 28-140L20-146 10-137 0-154-10-137-20-146-28-140Q-16-134-16-112Z" fill="url(#gold)"/></g>`;

  // Figuren und Kamera
  const pawns = svg.querySelector("#pawns");
  let orte = [0, 0], figs = [0, 1], cam = null, karte = false, fokus = 0, lauf = 0, aktiv = false;
  const ort = p => { const i = Math.min(ZIEL - 1, Math.floor(p)), t = p - i, a = punkte[i], b = punkte[i + 1]; return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t - Math.sin(t * Math.PI) * 26]; };
  const zeichne = () => {
    const nah = Math.abs(orte[0] - orte[1]) < 1;
    const teile = orte.map((p, i) => { const [x, y] = ort(p); return { i, x: x + (nah ? (i ? 17 : -17) : 0), y: y + 7 }; }).sort((a, b) => a.y - b.y || a.i - b.i);
    for (const t of teile) { const g = pawns.querySelector(`#pawn${t.i}`); if (g) { g.setAttribute("transform", `translate(${t.x} ${t.y})`); if (teile[1] === t && pawns.lastChild !== g) pawns.append(g); } }
  };
  const setFiguren = f => { figs = f; pawns.innerHTML = f.map((n, i) => `<g id="pawn${i}"><ellipse cx="7" cy="2" rx="27" ry="10" fill="#1c1408" opacity=".4"/><g transform="scale(.92)">${figur(n, i)}</g></g>`).join(""); zeichne(); };
  const hochkant = () => svg.clientWidth / Math.max(1, svg.clientHeight) < 1.25;
  const ziel = () => {
    const w = svg.clientWidth || 1, h = svg.clientHeight || 1, a = w / h;
    if (!aktiv || karte || !hochkant()) { const bw = Math.max(1230, 720 * a); return [725 - bw / 2, 315 - bw / a / 2, bw, bw / a]; }
    const bw = Math.max(430, Math.min(620, 520 * a)), bh = bw / a, [x, y] = ort(orte[fokus]);
    return [x - bw / 2, y - bh * .55, bw, bh];
  };
  const setCam = c => { cam = c; svg.setAttribute("viewBox", c.join(" ")); };
  const schwenk = () => {
    const id = ++lauf, von = cam, zu = ziel(), t0 = performance.now();
    if (ruhig.matches || !von) return setCam(zu);
    const step = t => { if (id !== lauf) return; const k = Math.min(1, Math.max(0, (t - t0) / 450)), e = k * (2 - k); setCam(von.map((v, i) => v + (zu[i] - v) * e)); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  };
  const groesse = new ResizeObserver(() => { lauf++; setCam(ziel()); });
  groesse.observe(svg);
  let gang = 0;
  const laufe = (i, bis, tick) => new Promise(fertig => {
    const id = ++gang, von = orte[i], t0 = performance.now(), dauer = Math.min(2400, 330 * Math.abs(bis - von)); let letzt = von;
    if (ruhig.matches || document.hidden || !dauer) { orte[i] = bis; zeichne(); setCam(ziel()); return fertig(); }
    // Falls der Tab mitten im Lauf verdeckt wird, bringt der Timer die Figur ans Ziel
    const ende = () => { if (id === gang) { gang++; orte[i] = bis; zeichne(); setCam(ziel()); } clearTimeout(not); fertig(); };
    const not = setTimeout(ende, dauer + 700);
    const step = t => {
      if (id !== gang) return ende();
      const k = Math.min(1, Math.max(0, (t - t0) / dauer)); orte[i] = von + (bis - von) * k;
      if (Math.floor(orte[i]) > letzt) { letzt = Math.floor(orte[i]); tick?.(letzt); }
      zeichne(); if (hochkant() && !karte) { lauf++; const z = ziel(); setCam(cam.map((v, n) => v + (z[n] - v) * .14)); }
      k < 1 ? requestAnimationFrame(step) : ende();
    };
    requestAnimationFrame(step);
  });
  setFiguren(figs); setCam(ziel());
  return {
    FIGUREN, portrait, setFiguren, laufe, hochkant,
    setOrte(o) { gang++; orte = [...o]; zeichne(); },
    // Kleiner Text, der über einer Figur aufsteigt, z. B. "+3"
    ruf(i, text, farbe) {
      const [x, y] = ort(orte[i]), t = document.createElementNS("http://www.w3.org/2000/svg", "text");
      Object.entries({ x, y: y - 80, "font-size": 44, "text-anchor": "middle", fill: farbe, stroke: "#fff", "stroke-width": 8, "paint-order": "stroke", "stroke-linejoin": "round" }).forEach(([k, v]) => t.setAttribute(k, v));
      t.textContent = text; pawns.after(t);
      if (!ruhig.matches) t.animate([{ transform: "translateY(24px)", opacity: 0 }, { transform: "none", opacity: 1, offset: .25 }, { transform: "translateY(-26px)", opacity: 0 }], 1500);
      setTimeout(() => t.remove(), 1450);
    },
    setFokus(i) { fokus = i; schwenk(); },
    setAktiv(a) { aktiv = a; karte = false; schwenk(); },
    karteUm() { karte = !karte; schwenk(); return karte; },
  };
})();
