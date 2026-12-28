// Builds the scenery once at build time, so no phone has to compute it: landscape, field positions and pet spots.
// Returns { points, stalls, petSpots, gate, land, motion }. Used by tools/build.mjs only.
export const buildScenery = ({ GOAL, GATE, SHOPS, BLUE_COINS, RED_COINS, fieldKind }) => {
  // Course of the path: from the left island over the bridge to the right one, around the volcano and back into the lagoon
  const PATH = [[462,86],[395,112],[345,165],[326,235],[298,290],[234,318],[204,370],[232,425],[310,436],[382,447],[425,502],[498,542],[560,490],[553,395],[526,315],[520,240],[555,165],[612,120],[680,114],[746,88],[820,58],[895,88],[945,160],[975,235],[1025,295],[1095,290],[1155,258],[1228,280],[1266,360],[1252,450],[1190,512],[1110,508],[1030,505],[985,540],[935,570],[860,546],[802,482],[790,405],[803,330],[772,280],[675,282]];
  const LEFT_ISLAND = [[170,340],[215,215],[300,105],[410,35],[530,38],[610,95],[622,190],[592,280],[620,400],[630,510],[560,605],[440,600],[330,540],[215,500]];
  const RIGHT_ISLAND = [[720,60],[820,2],[930,28],[1000,120],[1046,240],[1036,390],[1036,520],[980,630],[860,622],[760,550],[728,440],[740,330],[712,170]];

  const VOLCANO_ISLAND = [[1112,232],[1200,200],[1290,250],[1322,365],[1304,485],[1212,568],[1118,562],[1080,480],[1092,350]];

  const smooth = (p, closed) => {
  const n = p.length, g = i => closed ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))];
    let d = `M${p[0]}`;
    for (let i = 0; i < (closed ? n : n - 1); i++) {
      const [a, b, c, e] = [g(i - 1), g(i), g(i + 1), g(i + 2)];
      d += `C${b[0] + (c[0] - a[0]) / 6} ${b[1] + (c[1] - a[1]) / 6} ${c[0] - (e[0] - b[0]) / 6} ${c[1] - (e[1] - b[1]) / 6} ${c}`;
    }
    return d + (closed ? "Z" : "");
  };

  // Points on the same curve as smooth(), without the DOM
  const curve = (p, closed, perSegment = 12) => {
  const n = p.length, g = i => closed ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))], out = [];
    for (let i = 0; i < (closed ? n : n - 1); i++) for (let s = 0; s < perSegment; s++) {
      const t = s / perSegment, [a, b, c, e] = [g(i - 1), g(i), g(i + 1), g(i + 2)];
      out.push([0, 1].map(k => b[k] + t * (c[k] - a[k]) / 2 + t * t * (a[k] - 2.5 * b[k] + 2 * c[k] - e[k] / 2) + t ** 3 * (1.5 * b[k] - a[k] / 2 - 1.5 * c[k] + e[k] / 2)));
    }
    return closed ? out : [...out, p[n - 1]];
  };
  // Even steps along a list of points: [x, y, nx, ny]
  const stepsAlong = (p, distance) => {
  const out = []; let rest = 0;
    for (let i = 1; i < p.length; i++) {
      const [a, b] = [p[i - 1], p[i]], l = Math.hypot(b[0] - a[0], b[1] - a[1]), ex = (b[0] - a[0]) / l, ey = (b[1] - a[1]) / l;
      for (; rest <= l; rest += distance) out.push([a[0] + ex * rest, a[1] + ey * rest, -ey, ex]);
      rest -= l;
    }
    return out;
  };
  let seed = 11;
  const seeded = (a = 1, b = 0) => b + (a - b) * ((seed = seed * 16807 % 2147483647) / 2147483647);
  const r1 = v => Math.round(v * 10) / 10;
  const inside = (p, x, y) => { let d = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if (p[i][1] > y !== p[j][1] > y && x < (p[j][0] - p[i][0]) * (y - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) d = !d; return d; };
  const center = p => p.reduce((a, q) => [a[0] + q[0] / p.length, a[1] + q[1] / p.length], [0, 0]);
  const shrink = (p, by, jitter = 0) => { const m = center(p); return p.map(([x, y]) => { const l = Math.hypot(x - m[0], y - m[1]), f = 1 - (by + seeded(jitter, -jitter)) / l; return [r1(m[0] + (x - m[0]) * f), r1(m[1] + (y - m[1]) * f)]; }); };
  const pathSteps = stepsAlong(curve(PATH, false), 5.5), free = (x, y, r) => pathSteps.every(q => Math.hypot(q[0] - x, q[1] - y) > r);

  // Scenery: light comes from the top left. Every sprite exists once in the defs and is placed with <use>, base point (0,0).
  const shadow = (rx, ry, x = rx * .35) => `<ellipse cx="${x}" cy="1" rx="${rx}" ry="${ry}" fill="#10261c" opacity=".28"/>`;
  const place = (x, y, k, content) => ({ y, svg: `<g transform="translate(${x} ${y})scale(${k})">${content}</g>` });
  const conifer = (f, d, h) => `${shadow(17, 5)}<path d="M-2.5 1V-8H2.5V1Z" fill="#4f3523"/><path d="M0-56 7-41 4-42 11-28 7-29 15-14 9.5-15.5 17-3Q8 1 0 1T-17-3L-9.5-15.5-15-14-7-29-11-28-4-42-7-41Z" fill="${f}"/><path d="M0-56 7-41 4-42 11-28 7-29 15-14 9.5-15.5 17-3Q9 1 3 1 6-10 1-15 6-24 0-30 4-38 0-56Z" fill="${d}"/><path d="M-2.5-48-5.5-42.5M-5-36-9.5-29.5M-7.5-23-13.5-15.5M-10-11-15-4.5M-3-26-5-22M-3-9-6-4" stroke="${h}" stroke-width="1.8" stroke-linecap="round"/>`;
  const crown = (f, d, h) => `${shadow(20, 6)}<path d="M-3 1-2-16-7-22M2.5 1 2-15 7-21" stroke="#5f422b" stroke-width="3.5" fill="none"/><path d="M-19-17a9 9 0 0 1 0-14 10 10 0 0 1 10-12 12 12 0 0 1 18-1 10 10 0 0 1 9 12 9 9 0 0 1 1 15 10 10 0 0 1-12 5 11 11 0 0 1-15 0 9 9 0 0 1-11-5Z" fill="${f}"/><path d="M9-44a10 10 0 0 1 9 12 9 9 0 0 1 1 15 10 10 0 0 1-12 5 11 11 0 0 1-15 0q9 1 11-6 9-1 8-10 5-6-2-16Z" fill="${d}"/><path d="M-17-27q1-5 6-5M-9-39q4-5 11-3M-11-20q3-4 8-2M2-31q4-3 7 0" stroke="${h}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  const gabled = (roof, dark) => `${shadow(24, 6, 9)}<path d="M-17 0V-17L-7-29 3-17V0Z" fill="#f3e7cd"/><path d="M3 0V-17H19V0Z" fill="#c9b48d"/><path d="M-7-31 9-31 23-15H4Z" fill="${roof}"/><path d="M-7-31-21-15-18-13.5-7-26 3-13.5 6-15Z" fill="${dark}"/><path d="M-3-28H12M1-24H16M4-20H19" stroke="${dark}" stroke-width="1" opacity=".6"/><path d="M10-31V-39H15V-28Z" fill="#8a6a55"/><path d="M-10 0V-10H-4V0Z" fill="#6f4326"/><path d="M-9.5-20H-4.5V-14.5H-9.5ZM7-12.5H11V-6H7ZM13.5-12.5H17V-6H13.5Z" fill="#ffd977" stroke="#7c5a36" stroke-width="1"/>`;
  const column = (x, h) => `<path d="M${x - 4}-12H${x + 4}V${-h}H${x - 4}Z" fill="#f3ebd8"/><path d="M${x + 1}-12H${x + 4}V${-h}H${x + 1}Z" fill="#ab9d80"/><path d="M${x - 1.5}-13V${-h}" stroke="#d3c6a8" stroke-width="1"/>`;
  const SPRITES = {
    fir: conifer("#2f6b4a", "#1d4a37", "#5f9a6c"), spruce: conifer("#3f7a4a", "#285738", "#7fae6a"),
    leafy: crown("#4f8240", "#35642f", "#8dbb62"), oak: crown("#6b8f3c", "#4c6e2d", "#a9c465"), autumn: crown("#b98a35", "#8f6326", "#e2bd63"),
    bush: `${shadow(12, 3.5)}<path d="M-13-1a6 6 0 0 1 2-10 8 8 0 0 1 13-3 7 7 0 0 1 10 6 5 5 0 0 1 0 8Q0 3-13-1Z" fill="#5c8f45"/><path d="M2-14a7 7 0 0 1 10 6 5 5 0 0 1 0 8Q4 2-3 1.5 9-2 2-14Z" fill="#3d6d36"/><path d="M-10-7q1-3 4-3M-3-11q2-2 4-1" stroke="#9cc470" stroke-width="2" fill="none" stroke-linecap="round"/>`,
    palm: `${shadow(18, 4, 10)}<path d="M-3 1Q-2-20 6-36L9-35Q3-18 4 1Z" fill="#a77b4c"/><path d="M2 1Q2-18 8.5-35L9-35Q3-18 4 1ZM-2.5-6 4-5M-1.5-13 4-12M0-20 5.5-19M2.5-27 7-26" stroke="#6f4d2c" stroke-width="1" fill="#6f4d2c"/><path d="M8-37Q-4-52-15-40-3-44 8-37ZM8-37Q-9-41-14-26-5-36 8-37ZM8-37Q4-54 17-58 11-50 8-37Z" fill="#5f9a4a"/><path d="M8-37Q18-53 30-43 17-45 8-37ZM8-37Q25-40 29-25 20-35 8-37ZM8-37Q0-33 1-21 8-28 8-37Z" fill="#3b7340"/><circle cx="6" cy="-34" r="2.5" fill="#6b4526"/><circle cx="10.5" cy="-33.5" r="2.5" fill="#573519"/>`,
    deadTree: `${shadow(12, 3)}<path d="M-1 1-2-16-11-27M-2-14 1-28-3-38M0-20 9-31 8-37M7-29 14-33M-8-23-14-23" stroke="#3a2c2a" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-2 0-3-15-10-25" stroke="#776059" stroke-width="1" fill="none"/>`,
    stone: `<ellipse cx="3" cy="1" rx="11" ry="3.5" fill="#10261c" opacity=".25"/><path d="M-9 1-8-6-2-10 6-7 10 1Q0 4-9 1Z" fill="#a3a59d"/><path d="M-2-10 6-7 10 1Q5 3 0 3L2-4Z" fill="#6d7473"/><path d="M-8-6-2-10 2-4-5-2Z" fill="#c4c5bb"/>`,
    lavaRock: `<ellipse cx="3" cy="1" rx="12" ry="3.5" fill="#160d0c" opacity=".4"/><path d="M-10 1-8-8-2-13 6-8 11 1Q0 4-10 1Z" fill="#5a4a47"/><path d="M-2-13 6-8 11 1Q5 3 0 3L2-5Z" fill="#2e2525"/><path d="M-6-1-3-5 0-4 2 0" stroke="#ff8a3a" stroke-width="1.3" fill="none"/>`,
    rock: `<ellipse cy="9" rx="42" ry="12" fill="#6cc3bd" opacity=".4"/><path d="M-38 11q8 7 20 5M10 17q16 0 27-7" stroke="#e6f6f0" stroke-width="2" fill="none" stroke-linecap="round" opacity=".8"/><path d="M-28 9-22-9-13-13-4-25 7-19 13-9 21-6 28 9Q0 17-28 9Z" fill="#8f938f"/><path d="M-4-25 7-19 13-9 21-6 28 9Q14 14 2 13.5L5-3-2-8Z" fill="#59636a"/><path d="M-22-9-13-13-8-2-17 4Z" fill="#b3b5ac"/><path d="M7-19 13-9 8-4 5-3Z" fill="#757e80"/><path d="M-26 5q14 5 26 4 15 0 26-5" stroke="#3f5a4c" stroke-width="3" fill="none" opacity=".6"/>`,
    house: gabled("#b4503c", "#8a3a2f"), house2: gabled("#5b7486", "#41576a"), house3: gabled("#c2873c", "#96632a"),
    church: `${shadow(30, 7, 12)}<path d="M-6 0V-20H26V0Z" fill="#c9b48d"/><path d="M-8-19-2-33H22L29-19Z" fill="#5b7486"/><path d="M-4-29H24M-6-24H27" stroke="#41576a" stroke-width="1"/><path d="M-19 0V-42H-4V0Z" fill="#f3e7cd"/><path d="M-8 0V-42H-4V0Z" fill="#c9b48d"/><path d="M-21-41-11.5-66-2-41Z" fill="#6c8799"/><path d="M-11.5-66-2-41H-9Z" fill="#41576a"/><path d="M-11.5-65V-74M-14.5-71H-8.5" stroke="#d9a441" stroke-width="1.8"/><circle cx="-12" cy="-33" r="3.6" fill="#fffaf0" stroke="#7c5a36" stroke-width="1"/><path d="M-12-35.5V-33H-10" stroke="#33251a" stroke-width=".9" fill="none"/><path d="M-15 0V-9Q-12-13-9-9V0Z" fill="#6f4326"/><path d="M1-6V-13Q3.5-16 6-13V-6ZM10-6V-13Q12.5-16 15-13V-6ZM19-6V-13Q21-16 23-13V-6Z" fill="#ffd977"/>`,
    hut: `${shadow(24, 5, 8)}<path d="M-17 0V-14H17V0Z" fill="#b98c55"/><path d="M5 0V-14H17V0Z" fill="#8c6538"/><path d="M-15-9H15M-15-4H15" stroke="#6f4d2c" stroke-width=".8" opacity=".6"/><path d="M-23-11Q-10-18-6-31H6Q11-18 23-11L17-9 13-11 8-8 3-11-3-8-8-11-13-8-17-11Z" fill="#dcb866"/><path d="M1-31H6Q11-18 23-11L17-9 13-11 8-8Q8-20 1-31Z" fill="#b08d43"/><path d="M-6 0V-9H2V0Z" fill="#4c2c18"/>`,
    tent: `${shadow(24, 5, 8)}<path d="M-20 1-4-25 6 1Z" fill="#e0a24a"/><path d="M-4-25 8-27 24-1 6 1Z" fill="#a96a2c"/><path d="M-10 1-4-20 1 1Z" fill="#4c2c18"/><path d="M-4-25V-30M-20 1-26 3M24-1 29 1" stroke="#6f4326" stroke-width="1.5"/>`,
    parasol: `<ellipse cx="9" cy="1" rx="17" ry="5" fill="#5e4a22" opacity=".28"/><path d="M12 3 27-1 31 3 16 8Z" fill="#e9f1ee"/><path d="M15 5.5 29 1M13.5 4 28 .2" stroke="#c4574a" stroke-width="1.3"/><path d="M0 1-4-24" stroke="#f4efe4" stroke-width="2"/><path d="M-22-15Q-19-29-4-31 11-31 16-20-3-22-22-15Z" fill="#c4473d"/><path d="M-10-18Q-11-28-4-31 2-30 4-20.7-3-20.5-10-18ZM10-20.5Q7-29-4-31 11-31 16-20Z" fill="#f4efe4"/>`,
    driftwood: `<path d="M-14 2 6-4 9-2-12 5ZM-3-1-5-6" fill="#a58560" stroke="#7d6242" stroke-width="1.2"/><path d="M20 2q-1-6 4-7 5 1 4 7-4 2-8 0Z" fill="#f6d9c8"/><path d="M24-4V2M22-3 21.5 2M26-3 26.5 2" stroke="#c98f7a" stroke-width=".8"/>`,
    starfish: `<path d="M0-7 2-2 7-2 3 1.5 5 6.5 0 3.5-5 6.5-3 1.5-7-2-2-2Z" fill="#d9683c" stroke="#a9472a" stroke-width=".8" stroke-linejoin="round"/>`,
    ruin: `${shadow(26, 6, 6)}<path d="M-20 2H16V-4H-20Z" fill="#c9bd9f"/><path d="M-18-4H-9V-31L-12-28-15-34-18-30Z" fill="#efe6d0"/><path d="M-12-4H-9V-31L-12-28Z" fill="#ab9d80"/><path d="M3-4H12V-15L8-12 5-17 3-14Z" fill="#efe6d0"/><path d="M9-4H12V-15L9-13Z" fill="#ab9d80"/><path d="M16 1 32-3Q36 0 34 4L18 8Q14 5 16 1Z" fill="#d8ccb0"/><path d="M17 6 34 2 34 4 18 8Z" fill="#9c8f72"/><path d="M-19-10q4 3 3 8M4-9q3 2 1 6" stroke="#5c8f45" stroke-width="2.2" fill="none" stroke-linecap="round"/>`,
    lighthouse: `${shadow(34, 9, 12)}<path d="M-24 1Q0 10 24 1L19-9H-19Z" fill="#8f938f"/><path d="M-14-6-9-78H9L14-6Q0-1-14-6Z" fill="#f4efe4"/><path d="M-12.5-28-11.3-46H11.3L12.5-28Q0-24-12.5-28ZM-10.2-62-9.2-76H9.2L10.2-62Q0-59-10.2-62Z" fill="#a8323a"/><path d="M3-78H9L14-6Q9-4 4-3.5Z" fill="#2b2320" opacity=".28"/><path d="M-3.5-5V-15Q0-19 3.5-15V-5Z" fill="#4c2c18"/><path d="M-2-34V-39H2V-34ZM-2-52V-57H2V-52Z" fill="#33424a"/><path d="M-13-78H13V-82H-13Z" fill="#3c4a50"/><path d="M-12-82V-88H12V-82M-6-88V-82M0-88V-82M6-88V-82" stroke="#3c4a50" stroke-width="1.3" fill="none"/><path d="M-8-83H8V-98H-8Z" fill="#ffdf8a"/><path d="M-3-83V-98M3-83V-98" stroke="#c98f33" stroke-width="1.2"/><path d="M-11-97Q0-116 11-97Z" fill="#a8323a"/><path d="M0-106Q7-104 11-97H3Z" fill="#74202a"/><circle cy="-109" r="2.2" fill="#d9a441"/>`,
    boat: `<path d="M-46 9Q0 22 50 7M-38 15Q-10 23 14 21" stroke="#dff3ee" stroke-width="2.5" fill="none" opacity=".55" stroke-linecap="round"/><path d="M-30-3H32Q26 12 14 12H-18Q-27 9-30-3Z" fill="#7a4b2b"/><path d="M2-3H32Q26 12 14 12H2Z" fill="#4c2c18"/><path d="M-29 1H31" stroke="#e3b75a" stroke-width="1.5"/><path d="M0-4V-64" stroke="#4c2c18" stroke-width="3"/><path d="M-3-58Q-30-34-27-9H-3Z" fill="#f8f3e6"/><path d="M-3-26Q-15-27-25-24L-27-9H-3Z" fill="#c4473d"/><path d="M4-54Q26-32 25-9H4Z" fill="#cfc6b3"/><path d="M0-64 12-60 0-56Z" fill="#c4473d"/>`,
    ship: `<path d="M-70 13Q0 32 74 11M-54 21Q-10 31 30 27" stroke="#dff3ee" stroke-width="3" fill="none" opacity=".55" stroke-linecap="round"/><path d="M-52-14H-30L-26-6H36L56-14Q52 10 36 16H-34Q-50 10-52-14Z" fill="#7a4b2b"/><path d="M10-6H36L56-14Q52 10 36 16H4Z" fill="#4c2c18"/><path d="M-50-7H-27L-23 0H44M-46 7H46" stroke="#e3b75a" stroke-width="1.5" fill="none"/><path d="M-32 1h5v4h-5zM-18 2h5v4h-5zM-4 2h5v4h-5zM10 2h5v4h-5zM24 2h5v4h-5z" fill="#26140a"/><path d="M-30-10V-68M4-6V-86M32-8V-66M54-13 76-26" stroke="#4c2c18" stroke-width="3"/><path d="M-46-62H-16Q-10-52-18-42H-44Q-38-52-46-62ZM-48-39H-14Q-8-27-16-15H-46Q-40-27-48-39ZM-14-78H20Q27-68 19-57H-12Q-6-68-14-78ZM-17-54H22Q30-37 21-17H-14Q-7-36-17-54ZM18-60H44Q50-51 43-41H20Q26-51 18-60ZM17-38H47Q53-26 45-14H19Q25-26 17-38Z" fill="#f6efdf"/><path d="M-16-62Q-10-52-18-42H-26Q-18-52-24-62ZM-14-39Q-8-27-16-15H-26Q-18-27-23-39ZM20-78Q27-68 19-57H9Q17-68 11-78ZM22-54Q30-37 21-17H9Q18-36 12-54ZM44-60Q50-51 43-41H36Q42-51 38-60ZM47-38Q53-26 45-14H37Q44-26 40-38Z" fill="#cbbf9f"/><path d="M4-86 22-91 4-96ZM-30-68-16-72-30-76ZM32-66 46-70 32-74Z" fill="#b9252f"/><path d="M50-19 72-26 50-42Z" fill="#e4dac0"/>`,
    whale: `<path d="M-52 6Q-6 24 56 5M-36 14Q0 22 30 15" stroke="#dff3ee" stroke-width="2.5" fill="none" opacity=".5" stroke-linecap="round"/><path d="M-36 6Q-34-16-6-17 18-17 30 6 0 14-36 6Z" fill="#33566b"/><path d="M-36 6Q-34-16-6-17 4-17 12-13-24-12-30 7Z" fill="#547d92"/><path d="M24 7Q42 4 42-13 32-16 28-26 40-27 45-19 50-28 62-29 60-18 49-13 51 0 44 8Z" fill="#2b4a5d"/><circle cx="-25" cy="-2" r="1.8" fill="#0c1d26"/><path d="M-12-20Q-13-30-20-33M-11-20Q-11-32-10-37M-10-20Q-7-30-1-33" stroke="#dff3ee" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".85"/>`,
    dolphin: `<path d="M-20 6q18 9 38 0" stroke="#dff3ee" stroke-width="2.5" fill="none" opacity=".6" stroke-linecap="round"/><path d="M-22 5Q-20-18 4-20 16-20 22-10L30-6 21-4Q12-9 4-8-8-6-12 6Z" fill="#5f8396"/><path d="M-4-19 0-29 8-20Z" fill="#456575"/><path d="M-14 5Q-10-8 4-9 14-9 21-4 12-6 4-6-6-4-10 6Z" fill="#cfdde0"/><circle cx="17" cy="-11" r="1.3" fill="#0c1d26"/>`,
    buoy: `<path d="M-14 3q14 6 28 0" stroke="#dff3ee" stroke-width="2" fill="none" opacity=".7"/><path d="M-9 1-5-17H5L9 1Q0 5-9 1Z" fill="#c4473d"/><path d="M-7.5-6-6-12H6L7.5-6Q0-3-7.5-6Z" fill="#f4efe4"/><path d="M2-17H5L9 1Q6 3 3 3Z" fill="#26140a" opacity=".3"/><path d="M0-17V-24" stroke="#3c4a50" stroke-width="2"/><circle cy="-25" r="3" fill="#ffd977"/>`,
    reef: `<ellipse rx="58" ry="26" fill="#2f9aa3" opacity=".4"/><ellipse cx="-6" cy="-2" rx="38" ry="16" fill="#6cc3bd" opacity=".35"/><path d="M-34 4q-2-9 0-13m0 7q5-1 6-6M-14 9q-3-10 1-16m-1 9q6-1 7-8M18-2q-2-8 2-13m-1 8q5-2 6-6" stroke="#d98a7a" stroke-width="3" fill="none" stroke-linecap="round" opacity=".75"/><path d="M2 7q3-6 8-5 5 0 6 6ZM28 7q3-5 7-4 4 0 5 5Z" fill="#c9b27a" opacity=".6"/>`,
    islet: `<ellipse cy="4" rx="70" ry="30" fill="#2f9aa3" opacity=".45"/><ellipse cy="4" rx="54" ry="22" fill="#6cc3bd" opacity=".55"/><path d="M-41 2Q-34-14-6-15 30-18 41 0 38 16 4 18-34 18-41 2Z" fill="#a98953"/><path d="M-41-1Q-34-17-6-18 30-21 41-3 38 11 4 13-34 13-41-1Z" fill="#ecd7a4"/><path d="M-28-3Q-22-14-4-14 22-16 29-5 24 4 2 5-24 5-28-3Z" fill="#739a4d"/>`,
    gull: `<path d="M-15-4Q-7-9 0 0 7-9 15-4 7-5 1 4H-1Q-7-5-15-4Z" fill="#fbfaf4"/><path d="M-15-4Q-12-6-9.5-6M15-4Q12-6 9.5-6" stroke="#4a565c" stroke-width="1.8" fill="none"/>`,
    cloud: `<path d="M-62 12Q-76 0-60-10-58-26-38-24-26-42-4-34 14-46 30-28 50-32 54-14 74-8 64 10 40 16 0 16T-62 12Z" fill="#fff"/><path d="M-62 12Q-50 6-36 8-14 0 2 6 22-2 38 4 56-2 65-3 66 11 40 14 0 17-62 12Z" fill="#b9d3da"/>`,
    lantern: `<ellipse cx="4" cy="1" rx="8" ry="2.5" fill="#10261c" opacity=".3"/><circle cx="0" cy="-23" r="11" fill="#ffd977" opacity=".2"/><path d="M-3 1H3L1.2-3V-18H-1.2V-3Z" fill="#2b3a40"/><path d="M-4-19H4L5-28H-5Z" fill="#ffdf8a"/><path d="M-6-28 0-33 6-28ZM-4.5-20H4.5V-18H-4.5Z" fill="#2b3a40"/><path d="M0-20V-28" stroke="#c98f33" stroke-width="1"/>`,
    flag: `<ellipse cx="4" cy="1" rx="8" ry="2.5" fill="#10261c" opacity=".3"/><path d="M0 1V-35" stroke="#6f4326" stroke-width="2.4"/><circle cy="-36" r="2.2" fill="#e3b75a"/><path d="M1-34Q8-37 13-33 18-30 23-32L20-26 24-19Q17-17 12-21 7-24 1-21Z" fill="#b9252f"/><path d="M1-28Q8-31 13-27 17-24 21-26L20-26 24-19Q17-17 12-21 7-24 1-21Z" fill="#8c1a24"/>`,
    signpost: `<ellipse cx="4" cy="1" rx="9" ry="2.5" fill="#10261c" opacity=".3"/><path d="M-1.5 1V-24H1.5V1Z" fill="#6f4326"/><path d="M-11-23H9L14-19 9-15H-11Z" fill="#c69a63"/><path d="M11-13H-7L-12-9.5-7-6H11Z" fill="#a87a48"/><path d="M-7-19H6M-4-9.5H7" stroke="#5b3c25" stroke-width="1.3"/>`,
    sheaf: `<ellipse cx="2" cy="1" rx="7" ry="2.5" fill="#10261c" opacity=".25"/><path d="M-6 1Q-2-6-6-13L0-11 6-13Q2-6 6 1Q0 3-6 1Z" fill="#e2bd63"/><path d="M1-11 6-13Q2-6 6 1L1 2Z" fill="#b98a35"/><path d="M-3.5-5.5H3.5" stroke="#8f6326" stroke-width="1.5"/>`,
    chest: `<ellipse cx="3" cy="1" rx="15" ry="4" fill="#5e4a22" opacity=".35"/><path d="M-12 0V-10H12V0Z" fill="#7a4b2b"/><path d="M-12-10Q-12-19-6-20H7Q13-19 12-10Z" fill="#8f5a33"/><path d="M-10-10Q0-16 10-10Z" fill="#ffd34d"/><path d="M-12-10H12M-7 0V-19M7 0V-19" stroke="#e3b75a" stroke-width="2"/><path d="M-2-11H2V-6H-2Z" fill="#f6dc93"/><path d="M15 1a3 1.5 0 1 0 .1 0M-17 2a3 1.5 0 1 0 .1 0" fill="#ffd34d" stroke="#a8741d" stroke-width=".8"/>`,
  };
  const { fir, spruce, leafy, oak, autumn, bush, palm, deadTree, stone, lavaRock, rock, house, house2, house3, church, hut, tent, parasol, driftwood, starfish, ruin, lighthouse, boat, ship, whale, dolphin, buoy, reef, islet: islet, gull, cloud, lantern, flag, signpost, sheaf, chest } =
    Object.fromEntries(Object.keys(SPRITES).map(n => [n, (x, y, k = 1, s = 1) => ({ y, depth: n === "islet" ? y - 40 : y, svg: `<use href="#b-${n}" transform="translate(${x} ${y})scale(${k * s} ${k})"/>` })]));

  const smoke = (x, y, k, f) => `<g transform="translate(${x} ${y})scale(${k})">${[0, 1, 2].map(i => `<circle class="b-smoke" style="animation-delay:-${i * 2}s" cx="${i * 3}" cy="${-6 * i}" r="${6 + i * 2}" fill="${f}" opacity="${.55 - i * .15}"/>`).join("")}</g>`;
  const mountain = (x, y, k = 1) => place(x, y, k, `${shadow(74, 13, 14)}<path d="M-68 0-52-26-44-30-34-54-24-46-20-42-8-76 4-98 12-82 18-78 30-56 40-64 52-38 60-30 74 0Q0 14-68 0Z" fill="#9c9d97"/><path d="M4-98 12-82 18-78 30-56 40-64 52-38 60-30 74 0Q40 8 12 7L22-20 10-36 14-56 6-66Z" fill="#666c70"/><path d="M30-56 40-64 52-38 60-30 74 0Q60 4 44 6L42-20 34-34Z" fill="#535a60"/><path d="M-34-54-24-46-20-42-28-14-46-20-52-26-44-30Z" fill="#b5b5ac"/><path d="M-20-42-8-76-2-62-10-40-6-26-18-12-28-14ZM14-56 22-44 20-30 10-36Z" fill="#7e8482"/><path d="M4-98-8-76-13-62-8-66-4-60 1-67 6-58 11-65 17-57 20-66 25-65 18-78 12-82Z" fill="#fbfaf4"/><path d="M4-98 6-66 8-61 11-65 17-57 20-66 25-65 18-78 12-82Z" fill="#c9d5dc"/><path d="M-34-54-40-41-35-44-31-39-24-46ZM40-64 36-54 41-56 45-51 47-50Z" fill="#eef0ea"/>
  <path d="M-58-6-50-20M-40-4-44-14M30-6 34-22M52-8 46-24M12-4 16-16" stroke="#3f474b" stroke-width="1.5" opacity=".45"/><path d="M-64 1q6-9 14-6 6-7 13 0 5-4 9 2 3 5-4 7Q-52 7-64 1ZM26 6q2-9 11-7 6-8 14-1 9-3 13 5 3 4-3 5-18 4-35-2Z" fill="#4f7f42"/><path d="M-60 0q3-5 8-4M31 2q2-4 6-3M46-2q2-3 6-2" stroke="#8dbb62" stroke-width="2" fill="none" stroke-linecap="round"/>
  <path d="M-24-34Q-17-38-10-34L-7 6H-26Z" fill="#4a5357"/><path d="M-22-33Q-17-36-12-33L-10 6H-23Z" fill="#8fd0dc"/><g clip-path="url(#b-fall)"><path class="b-fall" d="M-20-60V-40M-16.5-52V-36M-13-60V-42M-20-32V-20M-16.5-28V-12M-13-34V-22M-20-10V4M-16.5-4V12M-13-14V2M-20 12V24M-13 10V24" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".9"/></g><path d="M-28 6q3-6 6-3 3-4 6 0 3-4 6 0 5-2 5 3-11 6-23 0Z" fill="#eef9f7" opacity=".95"/>`);
  const mill = (x, y, k = 1) => place(x, y, k, `${shadow(24, 6, 10)}<path d="M-16 1-10-46H10L16 1Q0 6-16 1Z" fill="#f3e7cd"/><path d="M2-46H10L16 1Q9 4 4 3.5Z" fill="#c4b18b"/><path d="M-15-5Q0 0 15-5L16 1Q0 6-16 1Z" fill="#8f938f"/><path d="M-13-45Q-10-62 0-63 11-61 13-45 0-41-13-45Z" fill="#8a3a2f"/><path d="M0-63Q11-61 13-45 9-43 4-42.5 7-54 0-63Z" fill="#63261f"/><path d="M-5 2V-10Q-1-15 3-10V3Z" fill="#6f4326"/><path d="M-4-24V-31H2V-24Z" fill="#ffd977" stroke="#7c5a36"/><g transform="translate(-1 -50)"><g class="b-spin">${[0, 90, 180, 270].map(r => `<g transform="rotate(${r + 20})"><path d="M0 0V-35" stroke="#5b3c25" stroke-width="2"/><path d="M1-9H9V-35H1Z" fill="#fbf5e6" stroke="#8a6a55" stroke-width=".9"/><path d="M1-16H9M1-22H9M1-28H9M5-9V-35" stroke="#a8906c" stroke-width=".7"/></g>`).join("")}</g><circle r="3" fill="#5b3c25"/></g>`);
  const campfire = (x, y, k = 1) => place(x, y, k, `<ellipse rx="13" ry="5" fill="#33251a" opacity=".45"/><circle cy="-6" r="17" fill="#ffb648" opacity=".2"/><path d="M-9 2 8-3M9 2-8-3" stroke="#6f4326" stroke-width="3.5" stroke-linecap="round"/><path class="b-glow" d="M-6-1Q-9-9-2-15-1-11 2-18 8-9 6-1 0 3-6-1Z" fill="#f0782e"/><path d="M-3-1Q-4-6 0-10 4-5 3-1Z" fill="#ffe08a"/>`);
  const temple = (x, y, k = 1) => place(x, y, k, `${shadow(52, 10, 10)}<path d="M-48 6H48V1H-48ZM-44 1H44V-5H-44ZM-39-5H39V-12H-39Z" fill="#d8ccb0"/><path d="M12 6H48V1H12ZM12 1H44V-5H12ZM12-5H39V-12H12Z" fill="#ab9d80"/><path d="M-48 1H48M-44-5H44" stroke="#f6efdc" stroke-width="1"/><path d="M-33-12H33V-50H-33Z" fill="#6d6048"/><path d="M-6-12V-34Q0-40 6-34V-12Z" fill="#2e271b"/><path class="b-glow" d="M-3-12Q-4-20 0-25 4-20 3-12Z" fill="#ffb648"/>${[-34, -20, -11, 11, 20, 34].map(c => column(c, 50)).join("")}<path d="M-41-50H41V-57H-41Z" fill="#e2d7bd"/><path d="M12-50H41V-57H12Z" fill="#b8ab8d"/><path d="M-36-53.5H36" stroke="#a8323a" stroke-width="2" stroke-dasharray="3 3"/><path d="M-45-57 0-78 45-57Z" fill="#f3ebd8"/><path d="M0-78 45-57H8Z" fill="#c2b595"/><path d="M-30-59.5 0-73.5 30-59.5Z" fill="#cbbf9f"/><circle cy="-64" r="4" fill="url(#gold)"/><path d="M-37-12q5-6 2-16M35-50q4 6 0 14" stroke="#5c8f45" stroke-width="2.5" fill="none" stroke-linecap="round"/>`);
  const volcano = (x, y, k = 1) => place(x, y, k, `${shadow(66, 13, 10)}<path d="M-62 0-44-22-40-34-30-52-20-92-10-87-2-93 8-87 19-92 28-56 37-40 41-24 60 0Q0 15-62 0Z" fill="#7b6258"/><path d="M8-87 19-92 28-56 37-40 41-24 60 0Q34 8 8 8L20-22 14-46Z" fill="#46363a"/><path d="M-30-52-20-92-15-89.5-20-56-30-24-46-6-62 0-44-22-40-34Z" fill="#967a6c"/><path d="M-34-30-28-10M-22-44-24-26M30-46 28-26M38-26 42-8M24-14 30 2" stroke="#2e2325" stroke-width="2" opacity=".5" stroke-linecap="round"/><path d="M-20-92-10-87-2-93 8-87 19-92Q0-104-20-92Z" fill="#ffb648"/>
  <path d="M-12-88-2-93 9-87Q10-68 17-52 12-46 9-55 4-62 5-42 14-24 10-8L16 7Q0 11-14 7-4-10-8-26-3-38-5-46T-14-62Z" fill="#d8431f"/><path class="b-glow" d="M-6-89-1-91 4-88Q6-72 2-60 2-42 0-34 6-20 2-6L5 7H-5Q2-12-3-28 2-42-1-56-6-74-6-89Z" fill="#ffb648"/><path d="M-26-36q4 10-2 20M22-52q-2 10 4 18" stroke="#ff8a3a" stroke-width="2" fill="none" stroke-linecap="round"/>`);
  const TREES = {
    fir: [[262, 160], [238, 198, .9], [283, 212, .85], [391, 196, .8], [962, 96, .85], [1016, 404, .9], [850, 352, .8], [846, 470, .8], [604, 500, .8], [955, 372, .85]],
    spruce: [[243, 168, .9], [276, 182, .95], [221, 238, .8], [416, 188, .8], [362, 268, .85], [980, 128, .9], [1006, 436, .85], [838, 330, .75], [866, 482, .9], [769, 545, .75], [990, 352, .75]],
    leafy: [[288, 158, .8], [252, 226, .85], [440, 172, .8], [945, 68, .75], [1022, 372, .8], [972, 400, .85], [880, 508, .7], [757, 508, .7], [560, 72, .8], [838, 142, .7], [605, 470, .7], [518, 448, .6]],
    oak: [[250, 262, .7], [462, 156, .75], [1003, 466, .8], [954, 436, .8], [936, 335, .75], [873, 140, .7], [588, 82, .7], [738, 474, .6], [336, 402, .55], [484, 498, .6]],
    autumn: [[232, 270, .7], [425, 190, .65], [966, 350, .7], [832, 452, .65], [577, 270, .55], [782, 566, .65]],
    bush: [[300, 142, .8], [352, 306, .8], [384, 226, .8], [580, 300, .8], [585, 232, .7], [846, 116, .8], [742, 350, .7], [738, 400, .8], [742, 436, .7], [850, 30, .7], [905, 32, .8], [1020, 236, .7], [866, 440, .8], [925, 440, .9], [452, 432, .8], [508, 418, .7], [250, 484, .8], [292, 478, .8], [815, 588, .7], [588, 545, .8], [972, 330, .7], [730, 150, .7], [905, 166, .6]],
    palm: [[224, 506, .75], [297, 532, .7], [600, 566, .85], [1012, 600, .85], [990, 612, .65], [345, 88, .8], [1018, 208, .75], [840, 610, .55], [608, 436, .6]],
    deadTree: [[1116, 342, .9], [1204, 338, .8], [1218, 460, .55], [1180, 224, .85], [1311, 432, .6], [1106, 438, .75]],
    lavaRock: [[1140, 330, .7], [1102, 380, .8], [1212, 342, .7], [1308, 356, .6], [1120, 472, .8], [1196, 556, .7], [1290, 505, .9], [1140, 226, .7], [1305, 300, .7], [1220, 420, .6], [1110, 560, .6]],
    stone: [[330, 325, .7], [386, 290, .7], [428, 318, .6], [420, 395, .5], [1000, 160, .8], [908, 300, .7], [868, 305, .6], [750, 380, .6], [425, 560, .7], [370, 520, .6], [832, 268, .7], [1027, 458, .6], [775, 512, .6], [640, 318, .7]],
  };
  const DECORATION = [...Object.entries(TREES).flatMap(([n, l]) => l.map(p => ({ fir, spruce, leafy, oak, autumn, bush, palm, deadTree, lavaRock, stone })[n](...p))),
    // Left island: mountain with waterfall, village by the stream, camp and beach
    mountain(427, 288, .95), church(450, 350, .8), house(491, 354, .7), house2(478, 390, .8), house3(437, 382, .7), house(338, 340, .75), house3(298, 360, .8), house2(312, 396, .7), house(358, 384, .75), sheaf(470, 462), sheaf(488, 470), sheaf(505, 482),
    tent(322, 506, .8), campfire(352, 512, .8), hut(258, 520, .85), parasol(440, 580, .8), parasol(505, 590, .75), driftwood(560, 588, .8), driftwood(388, 72, .7), starfish(478, 594, .8), starfish(236, 498, .7), signpost(532, 82, .9), flag(498, 66, .9), flag(404, 64, .9),
    // Right island: mill and fields, temple with ruins, lake
    mill(776, 214, .9), house(822, 184, .8), sheaf(742, 226), sheaf(758, 238), sheaf(812, 232), temple(884, 246, .95), ruin(860, 312, .8), ruin(930, 292, .7), parasol(966, 622, .8), driftwood(905, 618, .8), starfish(940, 620, .8),
    // Volcano island
    volcano(1168, 440), { y: 441, svg: smoke(1164, 334, 1, "#d9d2cb") }, { y: 581, svg: `<path d="M1132 583q18-9 36 0-18 9-36 0Z" fill="#ffb648" opacity=".55"/>${smoke(1146, 582, .9, "#fff")}${smoke(1156, 584, .7, "#fff")}` },
    // Finish
    chest(678, 326, .8), palm(632, 326, .55),
    // Lanterns along the path
    ...[[284, 250], [177, 347], [372, 412], [474, 476], [487, 308], [554, 252], [767, 137], [870, 130], [756, 366], [826, 396], [760, 452], [889, 527], [1150, 323], [1226, 402], [1204, 462], [650, 262]].map(p => lantern(...p, .85)),
    // Sea
    rock(655, 625, .75), rock(1195, 652, .9), rock(1100, 132, .8), rock(665, 440, .55), rock(1322, 590, .5), rock(148, 292, .5), ...[boat(676, 545, .75), boat(186, 610, .8), ship(1190, 92, .95), whale(735, 662, .8), dolphin(1262, 652, .8), dolphin(1302, 668, .65), dolphin(1060, 676, .65)], buoy(1062, 168, .8), buoy(320, 622, .8), buoy(676, -28, .8), islet(168, 86), lighthouse(162, 84, .75), palm(190, 88, .6), bush(140, 86, .7), stone(182, 92, .6),
    // Far out, only visible on tall screens
    islet(360, -260, 1.5), palm(340, -262, 1.2), palm(385, -256, .9), hut(362, -250), ship(830, -210, 1.1), whale(1150, -340), dolphin(560, -400), rock(1080, -120), rock(200, -480), islet(980, -560, 1.7), leafy(960, -566, 1.1), fir(1000, -560, 1.1), ruin(985, -545, .9), boat(420, -620, 1.1), islet(1080, 900, 1.6), palm(1060, 900, 1.3), tent(1095, 905), ship(400, 880, 1.2), whale(860, 1180), dolphin(560, 1080), dolphin(610, 1100, .8), rock(260, 1120, 1.2), islet(420, 1330, 1.5), lighthouse(415, 1328), boat(1050, 1380, 1.2), buoy(900, 800), buoy(560, 780), rock(180, 800)].sort((a, b) => (a.depth ?? a.y) - (b.depth ?? b.y)).map(o => o.svg).join("");

  // Island ground: shallows, cliff edge, sand, meadow with patches
  const islandLayers = (p, sand, edge, grass, fringe, distance, groove = "#2c4a26") => {
  const d = smooth(p, true), rim = curve(p, true, 6), meadow = smooth(shrink(curve(p, true, 3), distance, 4), true), m = center(p);
  const halo = (w, f, o) => `<path d="${d}" fill="none" stroke="${f}" stroke-width="${w}" stroke-linejoin="round" opacity="${o}"/>`;
  const foam = (w, s, stroke, o) => `<path d="${smooth(shrink(rim, -w, 2.5), true)}" fill="none" stroke="#eefaf5" stroke-width="${s}" stroke-dasharray="${stroke}" stroke-linecap="round" opacity="${o}"/>`;
    // Notches in the cliff where the coast faces south
  const notches = stepsAlong([...rim, rim[0]], 7).filter(q => inside(p, q[0], q[1] - 6) && seeded() < .7).map(q => `M${r1(q[0] + seeded(3, -3))} ${r1(q[1] + seeded(7, 2))}l${r1(seeded(1.5, -1.5))} ${r1(seeded(6, 2))}`).join("");
    return {
      shore: halo(150, "#1f7d90", .35) + halo(100, "#2b919c", .4) + halo(62, "#48aeb0", .5) + halo(34, "#7fcfc6", .6) + foam(26, 1.8, "26 30 12 44", .45) + foam(15, 2.4, "44 16 20 26", .7) + halo(15, "#e4f5ec", .7),
      land: `<path d="${d}" transform="translate(5 17)" fill="#0b3440" opacity=".5"/><path d="${d}" transform="translate(0 12)" fill="${edge[1]}"/><path d="${d}" transform="translate(0 6)" fill="${edge[0]}"/><path d="${notches}" stroke="#2e2114" stroke-width="1.4" opacity=".35"/><path d="${d}" fill="url(#${sand})"/><path d="${smooth(shrink(rim, 7, 1.5), true)}" fill="none" stroke="#fff6da" stroke-width="2" opacity=".35"/><path d="${meadow}" fill="none" stroke="${fringe}" stroke-width="7" stroke-linejoin="round"/><path d="${meadow}" transform="translate(1 2)" fill="${groove}"/><path d="${meadow}" fill="url(#${grass})"/>`, m,
    };
  };
  const L = islandLayers(LEFT_ISLAND, "sand", ["#b08d55", "#7d6039"], "grass", "#a3b566", 26), R = islandLayers(RIGHT_ISLAND, "sand", ["#b08d55", "#7d6039"], "grass", "#a3b566", 25), V = islandLayers(VOLCANO_ISLAND, "ash", ["#6e5b50", "#453833"], "ember-ground", "#8d7d70", 20, "#231b1c"), pathD = smooth(PATH);
  // Color patches, tufts of grass, flowers and pebbles, all in a few combined paths
  const blob = (x, y, r) => smooth(Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4, l = r * seeded(1.15, .7); return [r1(x + Math.cos(a) * l), r1(y + Math.sin(a) * l * .7)]; }), true);
  const scatter = (p, n, gap, pathGap, fn) => { const x = p.map(q => q[0]), y = p.map(q => q[1]), inner = shrink(p, gap); let d = ""; for (let i = 0; i < n; i++) { const a = seeded(Math.max(...x), Math.min(...x)), b = seeded(Math.max(...y), Math.min(...y)); if (inside(inner, a, b) && free(a, b, pathGap)) d += fn(r1(a), r1(b)); } return d; };
  const dot = r => (x, y) => `M${x} ${y}h${r}`;
  const patches = [[LEFT_ISLAND, 40], [RIGHT_ISLAND, 40]].map(([p, n]) => `<path d="${scatter(p, n, 55, 0, (x, y) => blob(x, y, seeded(42, 18)))}" fill="#a5bd62" opacity=".22"/><path d="${scatter(p, n, 50, 0, (x, y) => blob(x, y, seeded(38, 16)))}" fill="#2f6238" opacity=".17"/>`).join("");
  const meadow = [LEFT_ISLAND, RIGHT_ISLAND].map(p => `<path d="${scatter(p, 520, 34, 33, (x, y) => `M${x - 3} ${y - 4}l1.5 4 1-6 1 6 2-4.5`)}" fill="none" stroke="#3b6b34" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" opacity=".75"/><path d="${scatter(p, 420, 34, 33, (x, y) => `M${x - 2} ${y - 3}l1 3 1.2-4.5.8 4.5`)}" fill="none" stroke="#b4cf74" stroke-width="1.1" stroke-linecap="round" opacity=".7"/>${["#fffaf0", "#f3cf5b", "#d9727a", "#a79be0"].map(f => `<path d="${scatter(p, 26, 40, 36, (x, y) => [0, 1, 2, 3].map(() => dot(.01)(r1(x + seeded(9, -9)), r1(y + seeded(6, -6)))).join(""))}" stroke="${f}" stroke-width="3" stroke-linecap="round"/>`).join("")}`).join("")
    + `<path d="${[LEFT_ISLAND, RIGHT_ISLAND].map(p => scatter(p, 700, 6, 31, (x, y) => inside(shrink(p, 22), x, y) ? "" : dot(.01)(x, y))).join("")}" stroke="#b3935a" stroke-width="2.4" stroke-linecap="round" opacity=".7"/>`;
  const cracks = (x, y, l, a) => { let d = `M${x} ${y}`; for (let i = 0; i < l; i++) { const b = a + seeded(1.1, -1.1), w = seeded(8, 4); x += Math.cos(b) * w; y += Math.sin(b) * w * .7; d += `L${r1(x)} ${r1(y)}`; if (seeded() < .5) d += `l${r1(seeded(5, -5))} ${r1(seeded(6, 2))}M${r1(x)} ${r1(y)}`; } return d; };
  const embers = [[1118, 448, 6, 2.6], [1212, 440, 5, .2], [1124, 400, 6, 3.4], [1206, 372, 5, -.6], [1138, 478, 5, 2.8], [1192, 474, 6, .3], [1140, 356, 5, -2.4], [1216, 550, 6, -.2], [1096, 536, 5, -.5], [1290, 330, 5, 1.4]].map(q => cracks(...q)).join("");
  const ash = `<path d="${scatter(VOLCANO_ISLAND, 34, 35, 0, (x, y) => blob(x, y, seeded(30, 12)))}" fill="#1f1718" opacity=".2"/><path d="${scatter(VOLCANO_ISLAND, 260, 24, 31, dot(.01))}" stroke="#8f7f74" stroke-width="2.6" stroke-linecap="round" opacity=".6"/><path d="${embers}" fill="none" stroke="#ff6a2a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" opacity=".22"/><path d="${embers}" fill="none" stroke="#ffad4d" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>`;
  // The glow of the lava is clipped where the path crosses it, because it lies above the finished picture
  const river = (d, w, f) => `<path d="${d}" fill="none" stroke="${f}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const STREAM = "M414 297Q396 312 398 330T412 372 398 420Q386 446 392 478T392 530 397 582", LAVA = "M1168 446Q1160 470 1166 490T1158 535 1150 580";
  const water = river(STREAM, 17, "#4a6b35") + river(STREAM, 13, "#2f8f9b") + river(STREAM, 7, "#5bb5ba") + `<path d="${STREAM}" fill="none" stroke="#dff3ee" stroke-width="1.6" stroke-dasharray="9 15 5 20" stroke-linecap="round" opacity=".8"/><ellipse cx="412" cy="300" rx="25" ry="10" fill="#4a6b35"/><ellipse cx="412" cy="299" rx="22" ry="8" fill="#2f8f9b"/><path d="M396 299q8-4 14-2M414 303q8 1 14-2" stroke="#dff3ee" stroke-width="1.6" fill="none" stroke-linecap="round"/>
  <path d="M392 577v14M397 578v14M402 578v13" stroke="#dff3ee" stroke-width="2.4" stroke-linecap="round"/><path d="M384 594q4-5 8-2 4-5 8-1 6-4 11 3-13 6-27 0Z" fill="#eef9f7"/><path d="M394 366Q411 350 428 362L430 371Q412 360 396 375Z" fill="#94683f"/><path d="M394 366Q411 350 428 362M396 375Q412 360 430 371" stroke="#4c2c18" stroke-width="2" fill="none"/><path d="M400 361 403 369M407 357.5 409 365.5M414 356.5 415 365M421 358.5 422 366.5" stroke="#4c2c18" stroke-width="1"/>`;
  const lava = river(LAVA, 17, "#2b1d1d") + river(LAVA, 11, "#d8431f") + `<g opacity=".55">${river(LAVA, 5, "#ffb648")}</g><g clip-path="url(#b-dry)"><g class="b-glow">${river(LAVA, 5, "#ffb648")}</g></g>`;
  const lake = `<path d="M838 392Q842 366 880 362 914 356 934 374 948 392 932 412 908 428 876 423 842 420 838 392Z" fill="#c9b27a"/><path d="M842 391Q846 369 880 365 912 360 930 376 943 392 928 409 906 424 878 419 846 416 842 391Z" fill="#2f8f9b"/><path d="M856 394Q860 378 884 375 908 372 918 384 924 396 912 404 896 412 880 409 858 408 856 394Z" fill="#1f7283"/><path d="M858 377q10-6 22-6M900 412q12-2 20-9M866 401h14M898 384h12" stroke="#cdeae6" stroke-width="1.8" fill="none" stroke-linecap="round"/><path d="M850 408l-1-13M854 411l0-15M858 413l2-13M924 377l0-13M928 380l2-13M921 374l-3-11" stroke="#4a6b35" stroke-width="1.8" stroke-linecap="round"/><path d="M849 395v-4M854 396v-4M860 400v-4M924 364v-4M930 367v-4" stroke="#6f4326" stroke-width="3" stroke-linecap="round"/><path d="M868 384a5 2.5 0 1 0 5 2l-4 0ZM880 392a4 2 0 1 0 4 1.5l-3 0Z" fill="#7fb35c"/><path d="M904 420 899 402" stroke="#4c2c18" stroke-width="11"/><path d="M904 420 899 402" stroke="#b98c55" stroke-width="9" stroke-dasharray="3 1"/><path d="M880 400Q891 405 903 396 901 389 893 389 883 391 880 400Z" fill="#8f5a33" stroke="#4c2c18"/><path d="M885 399Q892 400 898 394 893 391 885 399Z" fill="#4c2c18"/>`;
  // Farmland: rows in a slanted quadrangle
  const farmland = ([a, b, c, d], n, f, g) => `<path d="M${a}L${b}L${c}L${d}Z" fill="${f}" stroke="#6b5a2e" stroke-width="2" stroke-linejoin="round"/><path d="${Array.from({ length: n }, (_, i) => { const t = (i + .5) / n, z = (p, q) => [r1(p[0] + (q[0] - p[0]) * t), r1(p[1] + (q[1] - p[1]) * t)]; return `M${z(a, b)}L${z(d, c)}`; }).join("")}" stroke="${g}" stroke-width="2.2" stroke-dasharray="3 1.5"/>`;
  const farms = farmland([[450, 446], [506, 438], [520, 482], [474, 488]], 8, "#cfa94c", "#a87f30") + farmland([[252, 370], [288, 366], [292, 398], [252, 398]], 6, "#7a5a38", "#6fa04a") + farmland([[728, 208], [764, 200], [772, 244], [732, 248]], 6, "#cfa94c", "#a87f30") + farmland([[790, 222], [828, 214], [832, 246], [794, 252]], 6, "#7a5a38", "#6fa04a");

  // Sea: depth patches, waves, compass rose for the tall map
  const depths = Array.from({ length: 26 }, (_, i) => blob(seeded(2000, -600), i % 2 ? seeded(-90, -900) : seeded(1500, 660), seeded(230, 90))).join("");
  const waves = n => Array.from({ length: 90 }, (_, i) => i % 3 === n ? `M${(i * 397) % 2500 - 600} ${(i * 211) % 2500 - 900}q8-7 16 0t16 0m-22 6q6-5 12 0` : "").join("");
  const glitter = Array.from({ length: 160 }, () => `M${r1(seeded(1900, -500))} ${r1(seeded(1500, -900))}h${r1(seeded(16, 5))}`).join("");
  const compass = `<g transform="translate(730 1010)" opacity=".32" fill="none" stroke="#e3b75a"><circle r="70" stroke-width="2"/><circle r="62" stroke-dasharray="2 6" stroke-width="5"/>${[45, 135, 225, 315].map(r => `<path transform="rotate(${r})" d="M0-56 7-9 0 0-7-9Z" stroke-width="1.5"/>`).join("")}${[0, 90, 180, 270].map(r => `<path transform="rotate(${r})" d="M0-92 12-12 0 0Z" fill="#e3b75a"/><path transform="rotate(${r})" d="M0-92-12-12 0 0Z"/>`).join("")}</g>`;

  // Path: curb stones and paving
  const rows = pathSteps.filter((_, i) => i % 2 === 0), offsetPoint = (q, o) => `${r1(q[0] + q[2] * o)} ${r1(q[1] + q[3] * o)}`;
  let joints = "", light = "", dark = "";
  rows.forEach((q, i) => {
  const w = rows[i + 1], o = i % 2 ? [-20.5, -13, 0, 13, 20.5] : [-20.5, -7, 7, 20.5]; joints += `M${offsetPoint(q, -20.5)}L${offsetPoint(q, 20.5)}`; if (!w) return;
    for (let j = 1; j < o.length; j++) { if (j < o.length - 1) joints += `M${offsetPoint(q, o[j])}L${offsetPoint(w, o[j])}`; const z = seeded(), s = `M${offsetPoint(q, o[j - 1])}L${offsetPoint(q, o[j])}L${offsetPoint(w, o[j])}L${offsetPoint(w, o[j - 1])}Z`; if (z < .16) light += s; else if (z > .82) dark += s; }
  });
  // Wooden bridges that follow the path (from field, to field)
  const bridges = [[20.9, 22.65], [29.35, 31], [39.05, 40.6]].map(([a, b]) => {
  const st = pathSteps.slice(Math.round(a * pathSteps.length / GOAL), Math.round(b * pathSteps.length / GOAL)), d = "M" + st.map(q => offsetPoint(q, 0)).join("L"), stroke = (w, f, x = "") => `<path d="${d}" fill="none" stroke="${f}" stroke-width="${w}" ${x}/>`;
  const side = s => {
      const posts = st.filter((_, i) => i % 4 === 1).map(q => { const sy = Math.sign(q[3]) * s; return [r1(q[0] + q[2] * sy * (s > 0 ? 35 : 30)), r1(q[1] + q[3] * sy * (s > 0 ? 35 : 30))]; }).reduce((a, p) => a.length && Math.hypot(p[0] - a.at(-1)[0], p[1] - a.at(-1)[1]) < 15 ? a : [...a, p], []);
      return `${s > 0 ? `<path d="${posts.map(p => `M${p[0]} ${p[1] - 2}v13`).join("")}" stroke="#3a2415" stroke-width="5"/>` : ""}<path d="${posts.map(p => `M${p[0]} ${p[1] + 2}v-14`).join("")}" stroke="#5b3c25" stroke-width="4.5" stroke-linecap="round"/><path d="${posts.map(p => `M${p[0] - 1} ${p[1] + 1}v-12`).join("")}" stroke="#a87a48" stroke-width="1.4" stroke-linecap="round"/>${[10, 4].map(h => `<path d="M${posts[0][0]} ${posts[0][1] - h}${posts.slice(1).map((p, i) => `Q${r1((p[0] + posts[i][0]) / 2)} ${r1((p[1] + posts[i][1]) / 2 - h + 5)} ${p[0]} ${p[1] - h}`).join("")}" fill="none" stroke="#e0c48c" stroke-width="1.6"/>`).join("")}`;
    };
    return `<path d="${d}" fill="none" stroke="#08262f" stroke-width="66" opacity=".4" transform="translate(6 14)"/>${stroke(66, "#4a2f1c")}${stroke(62, "#a5784a")}${stroke(62, "#8a5f38", `stroke-dasharray="8 24"`)}${stroke(62, "#ba8d5b", `stroke-dasharray="8 32" stroke-dashoffset="-16"`)}${stroke(62, "#4a2f1c", `stroke-dasharray="1.2 6.8"`)}${side(-1)}${side(1)}`;
  }).join("");

  // Ground plates of the fields, one per kind in the defs
  const tile = (f, d, h, r, rim, rd, symbol) => `<ellipse cx="2.5" cy="6.5" rx="${r + 2.5}" ry="${r + .5}" fill="#3a2c18" opacity=".38"/><circle cy="3.5" r="${r + 1}" fill="${rd}"/><circle r="${r + 1}" fill="${rim}"/><path d="M${-r + 1}-4A${r - .5} ${r - .5} 0 0 1 4${-r + .8}" stroke="#fff" stroke-width="1.3" fill="none" stroke-linecap="round" opacity=".9"/><circle r="${r - 2.3}" fill="${d}"/><circle cy="1.2" r="${r - 3.4}" fill="${f}"/><path d="M${-r + 5} 3A${r - 5} ${r - 5} 0 0 0 ${r - 5} 3 ${r - 4.5} ${r - 7} 0 0 1${-r + 5} 3Z" fill="${h}" opacity=".55"/>${symbol}`;
  // Rules with #board do not reach into <use>, so the font is set directly on the text
  const FONT = `fill="#fff" text-anchor="middle" font-weight="800" font-family="Outfit,Segoe UI,sans-serif"`;
  const label = t => `<text y="5.3" font-size="15" ${FONT}>${t}</text>`;
  const TILES = {
    blue: tile("#1f5fae", "#123c74", "#4d8bd6", 16.5, "#fffaf0", "#a8946c", label("+" + BLUE_COINS)),
    red: tile("#a8242f", "#6d121b", "#d9565c", 19.5, "#e8c06a", "#8a5c17", label("−" + RED_COINS)),
    green: tile("#1f7a4d", "#0f4a2d", "#4bab78", 19.5, "#e8c06a", "#8a5c17", `<text y="9" font-size="25" ${FONT}>!</text>`),
  };
  const gradient = (id, a, b, y1 = 1, x1 = 1) => `<linearGradient id="${id}" x1="0" y1="0" x2="${x1}" y2="${y1}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
  const clouds = [[1296, -34, .8], [128, -36, .7], [1330, 196, .5], [700, 730, .7], [900, -420, 1.4], [260, -140, 1.2], [1250, 760, 1.2], [300, 720, 1.1], [760, 1330, 1.5]];

  // Position on the path by length, measured on the same Bezier curve that smooth() draws
  const measured = (() => {
    const g = i => PATH[Math.max(0, Math.min(PATH.length - 1, i))], at = [], STEPS = 4000; let length = 0, last = null;
    for (let i = 0; i < PATH.length - 1; i++) {
      const [a, b, c, e] = [g(i - 1), g(i), g(i + 1), g(i + 2)], q = [0, 1].map(k => [b[k], b[k] + (c[k] - a[k]) / 6, c[k] - (e[k] - b[k]) / 6, c[k]]);
      for (let s = i ? 1 : 0; s <= STEPS; s++) {
        const t = s / STEPS, u = 1 - t, [x, y] = q.map(v => u ** 3 * v[0] + 3 * u * u * t * v[1] + 3 * u * t * t * v[2] + t ** 3 * v[3]);
        if (last) length += Math.hypot(x - last[0], y - last[1]);
        at.push([length, x, y]); last = [x, y];
      }
    }
    return at;
  })();
  const pathLength = measured.at(-1)[0];
  const pointAt = l => { let a = 0, b = measured.length - 1; while (a < b) { const m = (a + b) >> 1; if (measured[m][0] < l) a = m + 1; else b = m; } return { x: measured[a][1], y: measured[a][2] }; };
  const points = Array.from({ length: GOAL + 1 }, (_, i) => { const p = pointAt(pathLength * i / GOAL); return [p.x, p.y]; });
  const fields = points.map(([x, y], i) => i === 0
    ? `<g transform="translate(${x} ${y})"><circle cx="2" cy="7" r="31" fill="#3a2c18" opacity=".38"/><circle cy="4" r="30" fill="#8a5c17"/><circle r="30" fill="#e8c06a"/><path d="M-27-8A28 28 0 0 1 6-27.5" stroke="#fff" stroke-width="1.6" fill="none" stroke-linecap="round" opacity=".9"/><circle r="26" fill="#0b212a"/><circle cy="1.2" r="24.8" fill="#12303c"/><circle r="22" fill="none" stroke="#e3b75a" stroke-width="1" stroke-dasharray="2 3"/><text y="5.5" font-size="15.5" fill="#fff" text-anchor="middle">Start</text></g>`
    : i === GOAL ? "" : `<use href="#b-${fieldKind(i)}" x="${r1(x)}" y="${r1(y)}"/>`).join("");
  // Market stalls beside the path on a wooden platform
  const shops = SHOPS.map(([k, side]) => {
    const [x, y] = points[k], l = pathLength * k / GOAL, a = pointAt(l - 4), b = pointAt(l + 4), t = Math.hypot(b.x - a.x, b.y - a.y);
    const nx = -(b.y - a.y) / t * side, ny = (b.x - a.x) / t * side, X = x + nx * 66, Y = y + ny * 60 + 20, plank = `M${x + nx * 25} ${y + ny * 25}L${X} ${Y - 8}`;
    return { Y, svg: `<g transform="translate(${X} ${Y})"><path d="M-36 6V17M-18 8V19M18 8V19M36 6V17" stroke="#3a2415" stroke-width="4"/><path d="M-41 9V4H43V9Z" fill="#4a2f1c"/><path d="M-41 5-34-10H37L43 5Z" fill="#a5784a"/><path d="M-39 1H41M-37-3H40M-35.5-7H38" stroke="#6f4a2a" stroke-width="1"/></g><path d="${plank}" stroke="#4a2f1c" stroke-width="20"/><path d="${plank}" stroke="#a5784a" stroke-width="16.5"/><path d="${plank}" stroke="#6f4a2a" stroke-width="16.5" stroke-dasharray="1 4"/>
      <g transform="translate(${X} ${Y})"><ellipse cx="7" cy="1" rx="33" ry="5" fill="#26140a" opacity=".35"/><path d="M-27 0V-40H27V0Z" fill="#5b3c25"/><path d="M8 0V-40H27V0Z" fill="#3f2817"/><path d="M-22-14V-36H22V-14Z" fill="#ffe2a0"/><path d="M-22-36H22V-32H-22Z" fill="#d9a441" opacity=".5"/><path d="M-30 0V-15H30V0Z" fill="#94683f"/><path d="M12 0V-15H30V0Z" fill="#754e2d"/><path d="M-18 0V-11M-6 0V-11M6 0V-11M18 0V-11" stroke="#5b3c25" stroke-width="1"/><path d="M-31-15.5H31V-11H-31Z" fill="#d3a86f"/>
      <rect x="-15" y="-31" width="11" height="15" rx="2" fill="#0369a1" transform="rotate(-8 -10 -24)"/><rect x="-3" y="-32" width="11" height="15" rx="2" fill="#c2410c"/><rect x="8" y="-31" width="11" height="15" rx="2" fill="#15803d" transform="rotate(8 14 -24)"/>
      ${[0, 1, 2, 3, 4, 5].map(i => `<path d="M${-33 + i * 11}-40H${-22 + i * 11}L${-19 + i * 9.5}-58H${-28.5 + i * 9.5}Z" fill="${i % 2 ? "#f4efe4" : "#7d3f98"}"/><path d="M${-33 + i * 11}-40a5.5 5.5 0 0 0 11 0z" fill="${i % 2 ? "#d9cfba" : "#5f2d76"}"/>`).join("")}<path d="M12-40 10-58H28.5L33-40Z" fill="#26140a" opacity=".18"/><path d="M-29-58H29V-61H-29Z" fill="#5b3c25"/>
      <path d="M-39 4V-7Q-34-10-29-7V4Q-34 7-39 4Z" fill="#8f5a33"/><path d="M-39-4Q-34-1-29-4M-39 1Q-34 4-29 1" stroke="#3c4a50" stroke-width="1.3" fill="none"/><path d="M29 4V-6H39V4Z" fill="#c69a63" stroke="#6f4a2a"/><path d="M29 4 39-6" stroke="#6f4a2a"/><path d="M30-7q2-4 4-1 3-4 5 1Z" fill="#c4473d"/>
      <circle cy="-67" r="10" fill="url(#gold)" stroke="#8a5c17" stroke-width="1.5"/><circle cy="-67" r="7" fill="none" stroke="#8a5c17" opacity=".6"/><path d="M0-71V-63" stroke="#8a5c17" stroke-width="3" stroke-linecap="round"/></g>` };
  }).sort((a, b) => a.Y - b.Y).map(l => l.svg).join("");
  const [zx, zy] = points[GOAL];
  const arch = `<g transform="translate(${zx - 12} ${zy})"><ellipse cx="-36" cy="11" rx="20" ry="5" fill="#10261c" opacity=".3"/><ellipse cx="50" cy="11" rx="20" ry="5" fill="#10261c" opacity=".3"/><path d="M-52 8H-32V-70H-52ZM32 8H52V-70H32Z" fill="#efe6d0"/><path d="M-39 8H-32V-70H-39ZM44 8H52V-70H44Z" fill="#b3a585"/><path d="M-52-6H-32M-52-20H-32M-52-34H-32M-52-48H-32M32-6H52M32-20H52M32-34H52M32-48H52M-44-6V8M-40-20V-6M-45-34V-20M-40-48V-34M40-6V8M44-20V-6M39-34V-20M44-48V-34" stroke="#8f8263" stroke-width="1" opacity=".7"/><path d="M-56 11H-28V4H-56ZM28 11H56V4H28ZM-55-60H-29V-66H-55ZM29-60H55V-66H29Z" fill="#cbbf9f"/><path d="M-50-60H-34V-26L-42-32-50-26ZM34-60H50V-26L42-32 34-26Z" fill="#b9252f"/><path d="M-42-60H-34V-26L-42-32ZM42-60H50V-26L42-32Z" fill="#8c1a24"/>
  <path d="M-60-70H60L54-100H-54Z" fill="#12303c"/><path d="M-60-70H60L58.5-76H-58.5Z" fill="#0b212a"/><path d="M-60-70H60V-64H-60ZM-54-100H54V-106H-54Z" fill="url(#gold)"/><circle cx="-43" cy="-85" r="3.5" fill="url(#gold)"/><circle cx="43" cy="-85" r="3.5" fill="url(#gold)"/><text y="-77" font-size="25" fill="#f8efd9" text-anchor="middle">Ziel</text><path d="M-16-108H16Q16-134 28-140L20-146 10-137 0-154-10-137-20-146-28-140Q-16-134-16-108Z" fill="url(#gold)"/><path d="M-16-113H16" stroke="#8a5c17" stroke-width="1.5"/><circle cy="-122" r="4" fill="#b9252f"/><circle cx="-10" cy="-120" r="2.5" fill="#1f5fae"/><circle cx="10" cy="-120" r="2.5" fill="#1f7a4d"/></g>`;
  // Gate across the path between field GATE and the next one. Bars and front post are drawn by the game, which opens the gate.
  const post = q => `<path d="M-9 ${q + 6}V${q - 24}H9V${q + 6}Z" fill="#cbbf9f"/><path d="M3 ${q + 6}V${q - 24}H9V${q + 6}Z" fill="#8f8263"/><path d="M-12 ${q - 24}H12L0 ${q - 36}Z" fill="#8c1a24"/><circle cy="${q - 36}" r="3" fill="url(#gold)"/>`;
  const gate = { at: `translate(${points[GATE].map((v, i) => r1((v + points[GATE + 1][i]) / 2)).join(" ")})`, front: post(32), bars: `<path d="M-6-32V22M0-32V24M6-32V22" stroke="#2b3a40" stroke-width="3.5"/><path d="M-9-20H9M-9-6H9M-9 8H9" stroke="#4a5a61" stroke-width="3.5"/><path d="M-8-12H8V3H-8Z" fill="url(#gold)" stroke="#8a5c17"/><path d="M-4.5-12V-16a4.5 4.5 0 0 1 9 0V-12" stroke="#8a5c17" stroke-width="2.5" fill="none"/><circle cy="-6" r="2" fill="#3f2817"/><path d="M0-6V-1" stroke="#3f2817" stroke-width="2"/>` };
  // Best spot next to every field: on land, hiding as little as possible of path, fields, shops and finish arch
  const stalls = SHOPS.map(([k, side]) => { const l = pathLength * k / GOAL, a = pointAt(l - 4), b = pointAt(l + 4), t = Math.hypot(b.x - a.x, b.y - a.y); return [points[k][0] - (b.y - a.y) / t * side * 66, points[k][1] + (b.x - a.x) / t * side * 60 + 20]; });
  const petSpots = points.map(([x, y], i) => {
    let best = null, bestScore = 30;
    for (let r = 44; r <= 74; r += 6) for (let w = 0; w < 24; w++) {
      const a = x + Math.cos(w * Math.PI / 12) * r, b = y + Math.sin(w * Math.PI / 12) * r + 18;
      if (![LEFT_ISLAND, RIGHT_ISLAND, VOLCANO_ISLAND].some(p => [[-26, 0], [26, 0], [0, 6], [0, -20]].every(([q, z]) => inside(p, a + q, b + z)))) continue;
      const near = ([px, py], rim) => Math.hypot(Math.max(0, Math.abs(px - a) - 30), Math.max(0, py > b ? py - b : b - 58 - py)) < rim;
      const dot = points.reduce((s, p) => s + (near(p, 17) ? 12 : 0), 0) + pathSteps.reduce((s, p) => s + (near(p, 8) ? 1.2 : 0), 0) + (stalls.some(s => Math.abs(s[0] - a) < 62 && Math.abs(s[1] - b) < 62) ? 40 : 0) + (Math.abs(points[GOAL][0] - 12 - a) < 90 && b - 60 < points[GOAL][1] + 10 && b > points[GOAL][1] - 150 ? 40 : 0) + (r - 44) / 12;
      if (dot < bestScore) { bestScore = dot; best = [r1(a), r1(b)]; }
    }
    return best;
  });
  const picture = `<defs>${gradient("sea", "#0f4a66", "#17677a", 1, 0)}${gradient("sand", "#f5e5bb", "#d9bc84")}${gradient("grass", "#86aa56", "#4a7a45")}${gradient("ash", "#a8998a", "#6f6058")}${gradient("ember-ground", "#73655e", "#463a3a")}<radialGradient id="b-haze"><stop offset="0" stop-color="#0d2a2a" stop-opacity=".22"/><stop offset=".6" stop-color="#0d2a2a" stop-opacity=".13"/><stop offset="1" stop-color="#0d2a2a" stop-opacity="0"/></radialGradient><clipPath id="b-dry"><path d="M1100 430h100v54h-100ZM1100 542h100v60h-100Z"/></clipPath><clipPath id="b-fall"><path d="M-22-33Q-17-36-12-33L-10 6H-23Z"/></clipPath>${Object.entries(SPRITES).map(([n, i]) => `<g id="b-${n}">${i}</g>`).join("")}${Object.entries(TILES).map(([n, i]) => `<g id="b-${n}">${i}</g>`).join("")}</defs>
  <rect x="-1500" y="-1500" width="4300" height="3700" fill="url(#sea)"/><path d="${depths}" fill="#0a3a54" opacity=".28"/>${compass}
  <g fill="none" stroke="#8fd0d0" stroke-width="2.2" stroke-linecap="round" opacity=".35"><path d="${waves(0)}"/><path d="${waves(1)}"/><path d="${waves(2)}"/><path d="${glitter}" stroke-width="1.4" opacity=".7"/></g>
  ${[reef(300, 668, .9), reef(960, 690, 1), reef(1270, 20, .7), reef(1322, 640, .6), reef(700, -600, 1.6), reef(900, 1020, 1.5)].map(o => o.svg).join("")}
  ${L.shore}${R.shore}${V.shore}<ellipse cx="664" cy="294" rx="92" ry="74" fill="#48aeb0" opacity=".45"/><ellipse cx="664" cy="294" rx="76" ry="60" fill="#8fd6cc" opacity=".6"/><ellipse cx="663" cy="294" rx="68" ry="54" fill="none" stroke="#eefaf5" stroke-width="2.4" stroke-dasharray="40 14 18 22" stroke-linecap="round" opacity=".75"/>
  ${L.land}${R.land}${V.land}${patches}${meadow}${ash}${farms}${water}${lava}${lake}
  <ellipse cx="662" cy="301" rx="60" ry="46" fill="#7d6039"/><ellipse cx="662" cy="295" rx="60" ry="46" fill="#b08d55"/><ellipse cx="662" cy="288" rx="60" ry="46" fill="url(#sand)"/><ellipse cx="662" cy="286" rx="50" ry="37" fill="#a3b566"/><ellipse cx="662" cy="286" rx="47" ry="34" fill="url(#grass)"/>
  <g>${[[470, 250, 120, 60], [300, 470, 90, 46], [830, 470, 110, 56], [880, 130, 100, 50], [1200, 330, 80, 44]].map(e => `<ellipse cx="${e[0]}" cy="${e[1]}" rx="${e[2]}" ry="${e[3]}" fill="url(#b-haze)"/>`).join("")}</g>
  <path d="${pathD}" fill="none" stroke="#1c2c20" stroke-width="54" stroke-linecap="round" stroke-linejoin="round" transform="translate(3 8)" opacity=".35"/><path d="${pathD}" fill="none" stroke="#6b5a40" stroke-width="53" stroke-linecap="round" stroke-linejoin="round" transform="translate(0 2)"/><path d="${pathD}" fill="none" stroke="#6b5a40" stroke-width="53" stroke-linecap="round"/><path d="${pathD}" fill="none" stroke="#b9a987" stroke-width="51" stroke-dasharray="10 1.6"/>
  <path d="${pathD}" fill="none" stroke="#7f6d50" stroke-width="43.5" stroke-linecap="round"/><path d="${pathD}" fill="none" stroke="#e6d8ba" stroke-width="41" stroke-linecap="round" stroke-linejoin="round"/><path d="${light}" fill="#f4ead2"/><path d="${dark}" fill="#d6c5a1"/><path d="${joints}" fill="none" stroke="#b7a47e" stroke-width="1" opacity=".75"/>
  ${bridges}${fields}${DECORATION}${shops}
  <g>${clouds.map(([x, y, k]) => `<g opacity=".9">${cloud(x, y, k).svg}</g>`).join("")}${[[640, 20, .8], [610, 2, .6], [1075, 40, .7], [120, 190, .7], [1310, 130, .7], [690, 590, .6], [500, 660, .8], [530, 676, .6], [1090, 622, .6], [500, -160], [1000, 780]].map(p => gull(...p).svg).join("")}</g>
  <g transform="${gate.at}">${post(-26)}</g>${arch}`;

  // Everything that moves goes into a picture of its own, so the large landscape never has to be painted again because of it
  const { still, motion } = split(picture);
  return { points: points.map(p => p.map(r2)), stalls: stalls.map(p => p.map(r2)), petSpots, gate, land: still, motion };
};

const r2 = v => Math.round(v * 100) / 100;

// Cuts every animated element out of the picture and keeps the groups around it, because they carry its position
const split = picture => {
  const open = []; let still = "", motion = "", taking = null;
  for (const [tag, close, name, rest, self] of picture.matchAll(/<(\/?)(\w+)((?:[^>"]|"[^"]*")*?)(\/?)>|[^<]+/g)) {
    const put = t => { if (taking) taking.text += t; else still += t; };
    if (!name) { put(tag); continue; }
    if (close) {
      open.pop(); put(tag);
      if (taking && open.length === taking.depth) { motion += taking.text + "</g>".repeat(taking.depth); taking = null; }
      continue;
    }
    if (!taking && /class="b-|clip-path=/.test(rest)) taking = { depth: open.length, text: open.map(g => g.replace(/ id="[^"]*"/, "")).join("") };
    put(tag);
    if (!self) open.push(tag); else if (taking && open.length === taking.depth) { motion += taking.text + "</g>".repeat(taking.depth); taking = null; }
  }
  return { still, motion };
};
