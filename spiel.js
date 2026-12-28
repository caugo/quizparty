// Spielablauf. Jeder Spielzustand ist ein kleines JSON-Objekt; Online-Duelle tauschen genau dieses Objekt aus.
{
const $ = id => document.getElementById(id);
const esc = t => String(t).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const zufall = n => Math.floor(Math.random() * n);
const mische = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = zufall(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const lies = (s, k) => { try { return JSON.parse(s.getItem(k)); } catch { return null; } };
const merke = (s, k, v) => { try { v === null ? s.removeItem(k) : s.setItem(k, JSON.stringify(v)); } catch {} };
const ZEIT = 20;   // Sekunden pro Frage
const ICONS = {
  wissenschaft: "M9 3h6M10 3v6L4 19q0 2 2 2h12q2 0 2-2L14 9V3M7 15h10",
  technik: "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2",
  computer: "M3 4h18v12H3zM8 21h8M12 16v5M7 8l2 2-2 2M12 12h4",
  kunst: "M12 3a9 9 0 1 0 0 18c3 0 1-3 3-4s6 1 6-5-4-9-9-9M8 9h.01M13 7h.01M17 10h.01M7 14h.01",
  geschichte: "M3 9 12 3l9 6zM5 9v9M10 9v9M14 9v9M19 9v9M3 21h18",
  biologie: "M5 19C3 9 9 4 20 4c0 11-5 17-15 15M5 19 14 10",
  geografie: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M3 12h18M12 3c6 6 6 12 0 18M12 3c-6 6-6 12 0 18",
  musik: "M9 18V5l11-2v13M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0M20 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0",
  film: "M3 10h18v10H3zM3 10l1-5 17-2 0 4zM9 4l2 5M15 3.5l2 5",
  sport: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M12 8l4 3-1.5 5h-5L8 11zM12 8V3M16 11l5-1M14.5 16l3 4M9.5 16l-3 4M8 11l-5-1",
  literatur: "M12 6C9 4 6 4 3 5v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1M12 6v14",
  essen: "M6 3v6q0 2 2 2t2-2V3M8 3v18M17 21V3c-3 2-4 6-3 10h3",
  weltraum: "M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10M7.5 14C2 18 2 20 5 19c5-1 13-8 14-12 1-3-2-2-5 0",
  spiele: "M7 8h10q4 0 5 7t-4 4l-3-4H9l-3 4q-5 3-4-4t5-7M7 10v4M5 12h4M16 11h.01M18 13h.01", erotik: "M12 20Q2 13 3 8q1-4 5-4 3 0 4 3 1-3 4-3 4 0 5 4 1 5-9 12",
  wirtschaft: "M3 20h18M6 20v-5M11 20v-8M16 20v-11M4 10l5-4 4 2 7-5M16 3h4v4",
};
const bild = d => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`, icon = k => bild(ICONS[k.id]);
const MUENZE = `<svg class="mz" viewBox="0 0 20 20" aria-label="Münzen"><circle cx="10" cy="10" r="9" fill="#ffc91f" stroke="#c98a00" stroke-width="2"/><path d="M10 6v8" stroke="#c98a00" stroke-width="3" stroke-linecap="round"/></svg>`;

// ---------- Ton ----------
let ton = lies(localStorage, "qp-ton") ?? true, ac;
const piep = (...toene) => { if (!ton) return; try { ac ??= new AudioContext(); ac.resume(); toene.forEach((f, i) => { const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + i * .1; o.type = "triangle"; o.frequency.value = f; g.gain.setValueAtTime(.13, t); g.gain.exponentialRampToValueAtTime(.001, t + .22); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + .24); }); } catch {} };
const zeigTon = () => { $("btnSound").textContent = ton ? "Ton an" : "Ton aus"; $("btnSound").setAttribute("aria-pressed", ton); };
$("btnSound").onclick = () => { ton = !ton; merke(localStorage, "qp-ton", ton); zeigTon(); piep(660); };
zeigTon();

// ---------- Zustand ----------
let sitz = lies(sessionStorage, "qp-spiel");           // {modus:"lokal"|"bot"|"online", ich, id, s}
let menue = Object.assign({ modus: "lokal", namen: ["Spieler 1", "Spieler 2"], figs: [0, 2] }, lies(localStorage, "qp-menue"));
let s = null, gen = 0, wartend = null, laeuft = false, schluss = 0, still = 0, abo = null;
let db = null, dbStand = "laden", gesehen = lies(localStorage, "qp-fragen2") || [];

const kategorie = k => k === KATEGORIEN.length ? BARRIERE : KATEGORIEN[k];
const angebot = () => mische(KATEGORIEN.map((_, i) => i)).slice(0, 3);
// Zwei verschiedene Felder mit etwas Abstand, dazu je ein Laden, an dem man vorher vorbeikommt
const setzeBegleiter = () => {
  const felder = mische(Array.from({ length: BEGLEITER_BIS - BEGLEITER_AB + 1 }, (_, i) => BEGLEITER_AB + i).filter(i => Brett.platz(i) && !LAEDEN.some(l => l[0] === i)));
  const a = felder[0], b = felder.find(f => Math.abs(f - a) > 2 && Math.hypot(Brett.platz(f)[0] - Brett.platz(a)[0], Brett.platz(f)[1] - Brett.platz(a)[1]) > 90);
  return [a, b].map(feld => { const davor = LAEDEN.map(l => l[0]).filter(l => l < feld); return { feld, laden: davor[zufall(davor.length)], wer: -1 }; });
};
const neuesSpiel = (spieler, dran, seq = 0) => ({ seq: seq + 1, n: Math.random(), phase: "wahl", dran, kat: angebot(), weg: [], buff: {}, genutzt: false, seit: 0, begl: setzeBegleiter(), schaetz: null, zwischen: false, einsatz: spieler.map(() => 0), mit: spieler.map((_, i) => i), sp: spieler.map(p => ({ name: p.name, fig: p.fig, raus: !!p.raus, pos: 0, ok: 0, alle: 0, muenzen: STARTMUENZEN, karten: [], bremse: false, futter: [false, false] })) });
// Wer gerade handeln muss: beim Würfeln, im Laden und bei einem Begleiter kann das nach einem Duell auch der andere Spieler sein
const akteur = z => ["wuerfeln", "laden", "tier", "gefuettert"].includes(z.phase) ? z.lauf.wer : z.dran;
// Online sind zwei bis vier Leute dabei. gegangen: hat die Partie verlassen, fort: seit wann die Verbindung fehlt (0 = da)
let gegangen = [], fort = [];
const aktiv = sp => sp.map((_, i) => i).filter(i => !sp[i].raus && !gegangen[i]);
const andere = (sp, wer) => aktiv(sp).filter(i => i !== wer);
const naechster = (sp, i) => { const a = aktiv(sp); return a.find(k => k > i) ?? a[0] ?? i; };
const viele = z => aktiv(z.sp).length > 2;
const FRIST = 20000;   // so lange wartet das Spiel auf jemanden ohne Verbindung, dann geht es ohne ihn weiter, solange noch zwei andere da sind
const fehlt = i => !!gegangen[i] || (!!fort[i] && Date.now() - fort[i] > FRIST && !!s && aktiv(s.sp).filter(k => !fort[k]).length > 1);
// Wer fehlt, wird vom Browser des Gastgebers vertreten
const steuere = z => sitz.modus !== "online" || akteur(z) === sitz.ich || (!!Netz && sitz.ich === 0 && fehlt(akteur(z)));
const binIch = z => sitz.modus === "lokal" || (sitz.modus === "bot" ? akteur(z) === 0 : akteur(z) === sitz.ich);

// Daten anderer Spieler nur in erwarteter Form übernehmen
const pruefe = z => {
  try {
    if (z?.sp) { z.seit ??= 0; z.begl ??= [{ feld: 20, laden: 16, wer: z.kuh ?? -1 }, { feld: 30, laden: 24, wer: -1 }]; z.schaetz ??= null; z.einsatz ??= [0, 0]; z.mit ??= z.sp.map((_, i) => i); z.sp.forEach(p => p.futter ??= [!!p.mais, false]); }   // Partien aus älteren Versionen
    const ganz = (v, max) => Number.isInteger(v) && v >= 0 && v <= max, zahl = z?.sp?.length;
    if (!z || !ganz(z.seq, 1e9) || !["wahl", "frage", "ergebnis", "wuerfeln", "wurf", "lauf", "feld", "laden", "tier", "gefuettert", "karte", "duell", "duellende", "aktion", "ende"].includes(z.phase) || !(zahl >= 2 && zahl <= 4) || !ganz(z.dran, zahl - 1)) return null;
    if (!z.sp.every(p => typeof p.name === "string" && ganz(p.fig, Brett.FIGUREN.length - 1) && ganz(p.pos, ZIEL) && ganz(p.ok, 999) && ganz(p.alle, 999) && ganz(p.muenzen, 9999) && Array.isArray(p.karten) && p.karten.length <= MAXKARTEN && p.karten.every(k => ganz(k, KARTEN.length - 1)))) return null;
    if (!ganz(z.seit, 9999) || z.einsatz.length !== zahl || !(Array.isArray(z.mit) && z.mit.length && z.mit.every((i, n) => ganz(i, zahl - 1) && z.mit.indexOf(i) === n)) || !z.einsatz.every(n => ganz(n, EINSATZ)) || z.begl.length !== BEGLEITER.length || !z.begl.every(b => Brett.platz(b.feld) && LAEDEN.some(l => l[0] === b.laden) && (b.wer === -1 || ganz(b.wer, zahl - 1))) || !z.sp.every(p => p.futter.length === BEGLEITER.length) || !(z.schaetz === null || ganz(z.schaetz, SCHAETZFRAGEN.length - 1))) return null;
    if (!z.buff || typeof z.buff !== "object") return null;
    if (z.kat?.length !== 3 || !z.kat.every(k => ganz(k, KATEGORIEN.length - 1)) || !Array.isArray(z.weg)) return null;
    if ((["frage", "ergebnis"].includes(z.phase) || (["duell", "duellende"].includes(z.phase) && z.schaetz === null)) && !(z.f?.length === 2 && kategorie(z.f[0])?.fragen[z.f[1]] && [...z.ord].sort().join() === "0,1,2,3")) return null;
    if (["wurf", "lauf", "duellende", "aktion"].includes(z.phase) && !(z.alt?.length === zahl && z.alt.every(p => ganz(p, ZIEL)))) return null;
    if (z.phase === "ergebnis" && !Number.isInteger(z.tipp)) return null;
    if ((["wuerfeln", "wurf", "lauf", "laden", "tier", "gefuettert"].includes(z.phase) || (z.phase === "aktion" && z.lauf)) && !(z.lauf && ganz(z.lauf.wer, zahl - 1) && ganz(z.lauf.rest, ZIEL) && ["frage", "duell", "karte", "tor"].includes(z.lauf.art))) return null;
    if (z.phase === "wurf" && !(ganz(z.zahl, 6) && z.zahl > 0 && typeof z.info === "string")) return null;
    if (["wuerfeln", "wurf"].includes(z.phase) && z.lauf.art === "duell" && !ganz(z.ev, EREIGNISSE.length - 1)) return null;
    if (z.phase === "frage" && !(Array.isArray(z.zu) && z.zu.every(i => ganz(i, 3)))) return null;
    if (z.phase === "feld" && !(Number.isInteger(z.delta) && ["blau", "rot"].includes(z.art))) return null;
    if (z.phase === "laden" && !(Array.isArray(z.essen) && z.essen.every(b => ganz(b, BEGLEITER.length - 1)) && z.ware?.length === 3 - z.essen.length && z.ware.every(k => ganz(k, KARTEN.length - 1)))) return null;
    if (["karte", "duell", "duellende"].includes(z.phase) && !ganz(z.ev, EREIGNISSE.length - 1)) return null;
    if (z.phase === "duellende" && !(Number.isInteger(z.sieger) && z.sieger >= -1 && z.sieger < zahl && typeof z.info === "string")) return null;
    if (z.phase === "duellende" && z.schaetz !== null && !(z.tipps?.length === zahl && z.tipps.every(t => Number.isInteger(t) && t >= -1 && t < 1e9))) return null;
    if (["tier", "gefuettert"].includes(z.phase) && !ganz(z.tier, BEGLEITER.length - 1)) return null;
    if (z.phase === "aktion" && !ganz(z.karte, KARTEN.length - 1)) return null;
    if (z.phase === "ende" && !ganz(z.sieger, zahl - 1)) return null;
    return z;
  } catch { return null; }
};

let schreibKette = Promise.resolve();
const sende = z => {
  if (Netz) return Netz.zug(z);
  const id = sitz.id;
  schreibKette = schreibKette.then(async () => {
    const doc = db.doc("duelle/" + id), daten = { status: "voll", at: Date.now(), s: z };
    try { await doc.set(daten); } catch { await new Promise(r => setTimeout(r, 700 + zufall(500))); try { await doc.set(daten); } catch { toast("Zug konnte nicht gesendet werden. Prüfe deine Verbindung."); } }
  });
};
const setze = aend => {
  const z = { ...structuredClone(s), ...aend, seq: s.seq + 1, n: Math.random() };
  // Wer gegangen ist, scheidet aus. Sein Futter und seine Begleiter werden wieder frei.
  z.sp.forEach((p, i) => { if (!gegangen[i] || p.raus) return; p.raus = true; p.futter = p.futter.map(() => false); z.begl.forEach(b => { if (b.wer === i) b.wer = -1; }); });
  if (sitz.modus === "online") sende(z);
  empfange(z);
};
const empfange = z => {
  s = z; still = Date.now(); sitz.s = z; merke(sessionStorage, "qp-spiel", sitz);
  wartend = z; if (!laeuft) schleife();
};
const schleife = async () => {
  laeuft = true; const g = gen;
  while (wartend && g === gen) { const z = wartend; wartend = null; await zeige(z, g); }
  if (g === gen) laeuft = false;
};
const pause = ms => new Promise(r => setTimeout(r, ms));

// ---------- Züge ----------
const ziehe = k => {   // eine noch nicht gestellte Frage aus Kategorie k
  const alle = kategorie(k).fragen.map((_, i) => i), key = i => kategorie(k).id + i;
  let frei = alle.filter(i => !s.weg.includes(key(i)));
  if (!frei.length) frei = alle;
  const frisch = frei.filter(i => !gesehen.includes(key(i)));   // lieber Fragen, die auf diesem Gerät noch nicht dran waren
  if (!frisch.length) gesehen = gesehen.filter(x => !alle.some(i => key(i) === x));
  const pool = frisch.length ? frisch : frei, q = pool[zufall(pool.length)];
  gesehen.push(key(q)); merke(localStorage, "qp-fragen2", gesehen);
  return { f: [k, q], ord: mische([0, 1, 2, 3]), weg: [...s.weg, key(q)], seit: s.seit + 1 };
};
const schaetzDran = () => s.seit >= SCHAETZ_ALLE - 1;
const zieheSchaetz = () => {
  const alle = SCHAETZFRAGEN.map((_, i) => i), frei = alle.filter(i => !s.weg.includes("schaetz" + i)), frisch = frei.filter(i => !gesehen.includes("schaetz" + i));
  if (!frisch.length) gesehen = gesehen.filter(x => !x.startsWith("schaetz"));
  const pool = frisch.length ? frisch : frei.length ? frei : alle, q = pool[zufall(pool.length)];
  gesehen.push("schaetz" + q); merke(localStorage, "qp-fragen2", gesehen);
  return { schaetz: q, weg: [...s.weg, "schaetz" + q], seit: 0 };
};
const waehle = k => {
  if (s.phase !== "wahl") return;
  piep(520, 700);
  setze({ phase: "frage", ...ziehe(k), zu: s.buff.halb ? mische([1, 2, 3]).slice(0, 2) : [] });
};
const antworte = tipp => {   // tipp: Index der Originalantwort, 0 ist richtig, -1 = Zeit abgelaufen
  if (s.phase !== "frage") return;
  clearTimeout(schluss);
  if (tipp !== 0 && s.buff.chance) return setze({ phase: "frage", zu: tipp > 0 ? [...s.zu, tipp] : s.zu, buff: { ...s.buff, chance: false }, zweite: true });
  const sp = structuredClone(s.sp), p = sp[s.dran];
  p.alle++; if (tipp === 0) p.ok++;
  setze({ phase: "ergebnis", tipp, sp, buff: tipp === 0 ? s.buff : {}, zweite: false });
};
// Läuft n Felder, hält aber am nächsten Laden und bei hungrigen Begleitern an. rest = Schritte, die danach noch fehlen.
// Mit der Karte Rempler fliegt jeder Gegner 2 Felder zurück, den man trifft oder überholt.
const schritt = (sp, wer, n, art, rempler = false) => {
  const p = sp[wer], von = p.pos, ziel = Math.min(TOR, p.pos + n), halt = [...LAEDEN.map(l => l[0]), ...s.begl.filter(b => b.wer < 0).map(b => b.feld)].sort((a, b) => a - b).find(k => k > p.pos && k <= ziel);
  p.pos = halt ?? ziel;
  const erwischt = []; let beute = 0;
  for (const i of andere(sp, wer)) {
    const er = sp[i], rums = rempler && von < er.pos && p.pos >= er.pos;
    if (s.begl[1].wer === wer && von <= er.pos && (rums || p.pos > er.pos)) beute += klau(er, p, BENNYBEUTE);   // Benny klaut beim Überholen
    if (rums) { er.pos = Math.max(0, er.pos - 2); erwischt.push(i); }
  }
  return { wer, art, rest: ziel - p.pos, halt: halt !== undefined, rempler, erwischt, beute };
};
const wuerfle = () => {
  if (s.phase !== "wuerfeln") return;
  clearTimeout(schluss);
  const zahl = 1 + zufall(6), muh = s.begl[0].wer === s.lauf.wer && zufall(2) === 0, { wer, art } = s.lauf, sp = structuredClone(s.sp), alt = sp.map(p => p.pos), ich = sp[wer];
  const e = art === "duell" ? EREIGNISSE[s.ev] : { mal: s.buff.doppel ? 2 : 1 };
  let n = (zahl + (muh ? KUHPLUS : 0)) * e.mal, zusatz = [muh && `${zahl} + ${KUHPLUS}`, e.mal > 1 && "doppelt", ich.bremse && "halbiert"].filter(Boolean).join(", ");
  if (ich.bremse) { n = Math.ceil(n / 2); ich.bremse = false; }
  const fund = s.begl[1].wer === wer && zufall(2) === 0;
  if (fund) ich.muenzen += BENNYFUND;
  const info = `${ich.name} läuft ${n} ${n === 1 ? "Feld" : "Felder"} vor`, lauf = schritt(sp, wer, n, art, art === "frage" && !!s.buff.rempler);
  setze({ phase: "wurf", zahl, muh, fund, info: (muh ? `Die Kuh gibt +${KUHPLUS}! ` : "") + (fund ? `Benny findet ${BENNYFUND} Münzen! ` : "") + info + (zusatz ? ` (${zusatz})` : ""), alt, sp, lauf, buff: {} });
};
// Jedes Futter gibt es pro Partie nur einmal. Wer es trägt, hat es den anderen weggekauft.
const futterBei = (z, b) => z.sp.findIndex(p => p.futter[b]);
// Auf einem blauen Feld gibt es immer zuerst die Münzen. Erst danach kommen Laden, Begleiter oder Münzduell.
const muenzfeld = () => {
  const l = s.lauf, sp = structuredClone(s.sp), p = sp[l.wer];
  if (l.art !== "frage" || l.rest || l.bezahlt || p.pos >= ZIEL || feldArt(p.pos) !== "blau") return false;
  p.muenzen += BLAU; setze({ phase: "feld", art: "blau", delta: BLAU, sp, lauf: { ...l, bezahlt: true } });
  return true;
};
const nachFeld = () => s.art === "blau" ? nachLauf() : weiter();
const nachLauf = () => {
  if (muenzfeld()) return;
  const p = s.sp[s.lauf.wer], tier = s.begl.findIndex(b => b.wer < 0 && b.feld === p.pos);
  if (p.pos >= ZIEL || !s.lauf.halt) angekommen();
  else if (tier >= 0) setze({ phase: "tier", tier });
  else {
    const essen = [0, 1].filter(b => s.begl[b].wer < 0 && s.begl[b].laden === p.pos && futterBei(s, b) < 0);
    const alle = KARTEN.map((_, i) => i), ware = mische(alle.filter(i => !KARTEN[i].selten)).slice(0, 3 - essen.length);
    if (Math.random() < KAESECHANCE) ware[zufall(ware.length)] = alle.find(i => KARTEN[i].selten);
    setze({ phase: "laden", essen, ware });
  }
};
const fuettere = ja => {
  if (s.phase !== "tier") return;
  clearTimeout(schluss);
  const sp = structuredClone(s.sp), begl = structuredClone(s.begl), t = s.tier, wer = s.lauf.wer, p = sp[wer];
  if (!ja) return nachLaden(sp);
  if (!p.futter[t]) return;
  p.futter[t] = false; begl[t].wer = wer;
  setze({ phase: "gefuettert", begl, sp });
};
const nachLaden = sp => {   // nach dem Einkauf die restlichen Schritte laufen
  const { wer, art, rest, rempler } = s.lauf, alt = sp.map(p => p.pos);
  if (!rest) return angekommen(sp);
  const lauf = schritt(sp, wer, rest, art, rempler);
  setze({ phase: "lauf", alt, sp, lauf });
};
const angekommen = (neu = s.sp) => {   // Feldwirkung, wenn man nach einer Kategorie-Frage ankommt
  const sp = structuredClone(neu), p = sp[s.dran], artF = feldArt(p.pos);
  if (sp.some(p => p.pos >= ZIEL) || s.lauf.art === "duell") return weiter(sp);
  if (s.lauf.art === "karte") return p.pos >= TOR ? weiter(sp) : setze({ phase: "wahl", sp });   // die schwere Frage kommt erst im nächsten Zug
  const treffen = aktiv(sp).filter(i => sp[i].pos === p.pos && sp[i].muenzen > 0);   // Münzduell, sobald mindestens zwei auf dem Feld Münzen haben
  if (p.pos && treffen.length > 1 && treffen.includes(s.dran)) return setze({ phase: "karte", ev: MUENZDUELL, mit: treffen, einsatz: sp.map((p, i) => treffen.includes(i) ? Math.min(EINSATZ, p.muenzen) : 0), schaetz: null, sp });
  if (artF === "gruen") { const stapel = EREIGNISSE.flatMap((e, i) => !e.geht || aktiv(sp).every(w => e.geht(sp[w], andere(sp, w).map(i => sp[i]))) ? Array(e.gew).fill(i) : []); return setze({ phase: "karte", mit: aktiv(sp), ev: stapel[zufall(stapel.length)], sp, ...(schaetzDran() ? zieheSchaetz() : { schaetz: null }) }); }
  if (artF === "blau") return weiter(sp);   // die Münzen gab es schon in muenzfeld
  const delta = -Math.min(ROT, p.muenzen);
  p.muenzen += delta; setze({ phase: "feld", art: artF, delta, sp });
};
const kaeseLauf = () => {   // Handkäse: feste Schritte statt eines Wurfs
  const sp = structuredClone(s.sp), alt = sp.map(p => p.pos);
  setze({ phase: "lauf", alt, sp, lauf: schritt(sp, s.dran, KAESE, "frage"), buff: {} });
};
const durchsTor = () => {
  const sp = structuredClone(s.sp), alt = sp.map(p => p.pos);
  sp[s.dran].pos = ZIEL;
  setze({ phase: "lauf", alt, sp, lauf: { wer: s.dran, art: "tor", rest: 0, halt: false } });
};
const kaufe = k => {   // k = null: nichts kaufen
  if (s.phase !== "laden") return;
  clearTimeout(schluss);
  const sp = structuredClone(s.sp), p = sp[s.lauf.wer];
  if (k === null) return nachLaden(sp);
  if (typeof k === "string") {   // "f0", "f1": Futter für einen Begleiter
    const b = +k[1], f = BEGLEITER[b].futter;
    if (!s.essen.includes(b) || p.muenzen < f.preis) return;
    p.muenzen -= f.preis; p.futter[b] = true; piep(880, 1175);
    return nachLaden(sp);
  }
  if (p.muenzen < KARTEN[k].preis || p.karten.length >= MAXKARTEN) return;
  p.muenzen -= KARTEN[k].preis; p.karten.push(k); piep(880, 1175);
  nachLaden(sp);
};
// Gegner, bei denen die Karte gerade etwas bewirkt, der vorderste zuerst
const opferFuer = (z, k) => andere(z.sp, z.dran).filter(i => !KARTEN[k].geht || KARTEN[k].geht(z.sp[z.dran], z.sp[i])).sort((a, b) => z.sp[b].pos - z.sp[a].pos);
const nutzbar = (z, platz) => { const k = z.sp[z.dran].karten[platz]; return k !== undefined && opferFuer(z, k).length > 0; };
const benutze = (platz, opfer) => {
  if (s.phase !== "wahl" || s.genutzt || !nutzbar(s, platz)) return;
  clearTimeout(schluss);
  const sp = structuredClone(s.sp), alt = sp.map(p => p.pos), buff = { ...s.buff }, [k] = sp[s.dran].karten.splice(platz, 1);
  if (k === undefined) return;
  if (KARTEN[k].wen && !sp[opfer]) opfer = opferFuer(s, k)[0];
  KARTEN[k].tu(sp[s.dran], sp[opfer], buff);
  setze({ phase: "aktion", karte: k, opfer: KARTEN[k].wen ? opfer : -1, lauf: KARTEN[k].lauf ? schritt(sp, s.dran, KARTEN[k].lauf, "karte") : null, sp, alt, buff, genutzt: true });
};
const weiter = (sp = s.sp) => {
  const w = sp.findIndex(p => p.pos >= ZIEL);
  if (w >= 0) setze({ phase: "ende", sieger: w, sp });
  // Die Schätzrunde kommt zwischen zwei Zügen, danach ist der nächste Spieler ganz normal dran
  else if (!s.zwischen && schaetzDran()) setze({ phase: "karte", ev: SCHAETZRUNDE, mit: aktiv(sp), dran: naechster(sp, s.dran), zwischen: true, buff: {}, genutzt: false, sp, ...zieheSchaetz() });
  else setze({ phase: "wahl", dran: s.zwischen && aktiv(sp).includes(s.dran) ? s.dran : naechster(sp, s.dran), zwischen: false, schaetz: null, kat: angebot(), buff: {}, genutzt: false, sp });
};

// ---------- Duell auf grünen Feldern: alle antworten gleichzeitig ----------
// Jeder misst seine eigene Antwortzeit ab Erscheinen der Frage. Wer am Zug ist, wertet aus.
// z.mit = wer mitmacht. Beim Münzduell sind das nur die Spieler auf demselben Feld, sonst alle.
let duell = null, antworten = [], duellUhren = [];
const duellAus = () => { duellUhren.forEach(clearTimeout); duellUhren = []; duell = null; };
const duellSpaeter = (f, ms) => { const d = duell; duellUhren.push(setTimeout(() => d && d === duell && s === d.z && f(), ms)); };
const darf = i => sitz.modus === "lokal" || (sitz.modus === "bot" ? i === 0 : i === sitz.ich);
const alleFertig = () => duell.z.mit.every(i => duell.a[i] || fehlt(i));
const duellTipp = (i, tipp, ms) => {
  if (!duell || !duell.offen || duell.a[i]) return;
  duell.a[i] = { tipp, ms: ms ?? performance.now() - duell.t0 };
  const feld = document.querySelector(`.seite[data-i="${i}"]`);
  if (feld && darf(i)) { feld.querySelectorAll("[data-a]").forEach(b => { b.disabled = true; if (+b.dataset.a === tipp) b.classList.add(tipp ? "no" : "ok"); }); feld.querySelector(".stand").textContent = tipp ? "Falsch, 0 Punkte" : "Richtig!"; tipp ? piep(300, 220) : piep(660, 880); }
  if (darf(i)) { const alt = lies(sessionStorage, "qp-tipps"); merke(sessionStorage, "qp-tipps", { n: duell.z.n, a: { ...(alt?.n === duell.z.n ? alt.a : {}), [i]: duell.a[i] } }); }   // bleibt auch nach dem Neuladen gültig
  if (sitz.modus === "online" && i === sitz.ich && Netz) Netz.antwort({ n: duell.z.n, tipp, ms: duell.a[i].ms });
  else if (sitz.modus === "online" && i === sitz.ich) { const doc = db.doc(`duelle/${sitz.id}/antworten/p${i}`), d = { n: duell.z.n, tipp, ms: duell.a[i].ms }; doc.set(d).catch(() => setTimeout(() => doc.set(d).catch(() => {}), 500)); }
  if (!steuere(duell.z)) return;
  if (alleFertig()) werte();
  else if (tipp === 0) sitz.modus === "online" ? duellSpaeter(werte, 1300) : werte();   // online kurz warten, falls der andere schneller war
};
const pruefeGegner = () => {   // eingetroffene Antworten der anderen übernehmen
  for (const i of duell ? andere(duell.z.sp, sitz.ich) : []) {
    const g = antworten[i];
    if (!duell || !duell.z.mit.includes(i) || duell.a[i] || !g || g.n !== duell.z.n || !Number.isInteger(g.tipp) || !Number.isFinite(g.ms)) continue;
    if (duell.schaetz) { if (g.tipp >= -1 && g.tipp < 1e9) schaetzTipp(i, g.tipp, g.ms); }
    else if (duell.offen && g.tipp >= 0 && g.tipp < 4) duellTipp(i, g.tipp, g.ms);
  }
};
// Wer nach dem Duell laufen darf, würfelt. An der Barriere geht das nicht, dort gibt es stattdessen Münzen.
const duellWurf = (z, w) => w >= 0 && !!EREIGNISSE[z.ev].wurf && z.sp[w].pos < TOR;
const duellLohn = (z, w, sp) => {
  const e = EREIGNISSE[z.ev];
  if (duellWurf(z, w)) return "darf würfeln";
  if (e.wurf) { sp[w].muenzen += TROST; return `steht an der Barriere und bekommt ${TROST} Münzen`; }
  const l = z.mit.filter(i => i !== w && !sp[i].raus && !gegangen[i]);
  if (!l.length) return "gewinnt";
  let info = e.tu(sp[w], l.map(i => sp[i]), l.map(i => z.einsatz[i]));
  // Nach einem Platztausch kann der Begleiter hinter einem liegen. Dann gibt es das Geld für sein Futter zurück.
  sp.forEach(p => p.futter.forEach((hat, b) => { if (hat && p.pos >= z.begl[b].feld) { p.futter[b] = false; p.muenzen += BEGLEITER[b].futter.preis; info += ` und bekommt ${BEGLEITER[b].futter.preis} Münzen für das Futter zurück`; } }));
  return info;
};
const werte = () => {
  const a = duell.a, z = duell.z, richtig = z.mit.filter(i => a[i]?.tipp === 0).sort((x, y) => a[x].ms - a[y].ms);
  const w = richtig[0] ?? -1, sp = structuredClone(z.sp), alt = sp.map(p => p.pos);
  const info = w < 0 ? "" : duellLohn(z, w, sp);
  duellAus();
  setze({ phase: "duellende", sieger: w, info, alt, sp });
};

// ---------- Schätzfragen: alle geben eine Zahl ein, wer am nächsten dran ist, gewinnt ----------
const SCHAETZZEIT = 30;
const zahlText = (n, q) => `${q.einheit === "Jahr" ? n : n.toLocaleString("de-DE")}${q.einheit === "Jahr" ? "" : " " + q.einheit}`;
const schaetzTipp = (i, tipp, ms) => {   // tipp -1: nichts eingegeben
  if (!duell?.schaetz || duell.a[i]) return;
  duell.a[i] = { tipp, ms: ms ?? performance.now() - duell.t0 };
  if (sitz.modus === "online" && i === sitz.ich) {
    const d = { n: duell.z.n, tipp, ms: duell.a[i].ms };
    if (Netz) Netz.antwort(d); else db.doc(`duelle/${sitz.id}/antworten/p${i}`).set(d).catch(() => {});
  }
  if (darf(i)) { piep(660, 880); duell.pad = null; clearTimeout(duell.uhr); }
  if (steuere(duell.z) && alleFertig()) return werteSchaetz();
  if (!darf(i)) return;
  if (sitz.modus === "lokal") bereit(1 - i);
  else modal(`<h2>${esc(SCHAETZFRAGEN[duell.z.schaetz].f)}</h2><p class="big">Deine Schätzung: ${tipp < 0 ? "keine" : zahlText(tipp, SCHAETZFRAGEN[duell.z.schaetz])}</p><p class="warte">${duell.z.mit.length > 2 ? "Die anderen schätzen noch" : `${esc(duell.z.sp[duell.z.mit.find(k => k !== i)].name)} schätzt noch`}</p>`, "win");
};
const werteSchaetz = () => {
  const { z, a } = duell, wahr = SCHAETZFRAGEN[z.schaetz].zahl, tipps = z.sp.map((_, i) => a[i]?.tipp ?? -1), weit = i => Math.abs(tipps[i] - wahr);
  const w = z.mit.filter(i => tipps[i] >= 0).sort((x, y) => weit(x) - weit(y) || a[x].ms - a[y].ms)[0] ?? -1, sp = structuredClone(z.sp), alt = sp.map(p => p.pos);
  const info = w < 0 ? "" : duellLohn(z, w, sp);
  duellAus();
  setze({ phase: "duellende", sieger: w, info, alt, sp, tipps });
};
// Am selben Gerät schätzen beide nacheinander, damit niemand abguckt
const bereit = i => {
  const d = duell, z = d.z;
  modal(`<p class="big">${esc(z.sp[i].name)} schätzt</p><p>${esc(z.sp[1 - i].name)}, bitte kurz wegschauen.</p><button type="button" class="go" id="bereit">Ich bin bereit</button>`, "win");
  $("bereit").onclick = () => d === duell && ziffern(i); $("bereit").focus({ preventScroll: true });
};
const ziffern = i => {
  const d = duell, z = d.z, q = SCHAETZFRAGEN[z.schaetz];
  let wert = "";
  const zeig = () => { $("wert").textContent = wert ? zahlText(+wert, q) : q.einheit === "Jahr" ? "Jahr eingeben" : `… ${q.einheit}`; $("wert").classList.toggle("leer", !wert); $("schaetzOk").disabled = !wert; };
  const m = modal(`<div class="qhead" style="--c:${FARBEN[i]};--k:#1f7a4d"><span class="tag">Schätzfrage</span><span class="who">${esc(z.sp[i].name)}</span></div><h2>${esc(q.f)}</h2><output id="wert"></output>
    <div class="pad">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => `<button type="button" data-z="${n}">${n}</button>`).join("")}<button type="button" data-z="weg" aria-label="Letzte Ziffer löschen">←</button><button type="button" data-z="0">0</button><button type="button" class="go" id="schaetzOk">OK</button></div><div class="time" aria-hidden="true"><i id="balken"></i></div>`, "schaetz");
  const druck = t => { if (d !== duell || d.a[i]) return; if (t === "ok") { if (wert) schaetzTipp(i, +wert); return; } wert = t === "weg" ? wert.slice(0, -1) : wert.length < 7 ? String(+(wert + t)) : wert; if (wert === "0" && t === "weg") wert = ""; zeig(); };
  m.querySelectorAll("[data-z]").forEach(b => b.onclick = () => druck(b.dataset.z)); $("schaetzOk").onclick = () => druck("ok");
  $("balken").animate([{ transform: "scaleX(1)" }, { transform: "scaleX(0)" }], { duration: SCHAETZZEIT * 1000, fill: "forwards" });
  d.pad = druck; d.t0 = performance.now(); zeig();
  d.uhr = setTimeout(() => d === duell && !d.a[i] && schaetzTipp(i, wert ? +wert : -1), SCHAETZZEIT * 1000); duellUhren.push(d.uhr);
};
const zeigeSchaetz = z => {
  duellAus(); duell = { z, a: z.sp.map(() => null), offen: false, t0: 0, schaetz: true };
  if (sitz.modus === "lokal") return bereit(z.dran);
  const ich = sitz.modus === "bot" ? 0 : sitz.ich, q = SCHAETZFRAGEN[z.schaetz];
  ziffern(ich);
  if (sitz.modus === "bot") duellSpaeter(() => { const streu = Math.random() + Math.random() + Math.random() - 1.5; schaetzTipp(1, Math.max(0, Math.round(q.einheit === "Jahr" ? q.zahl + streu * 60 : q.zahl * Math.exp(streu * .7))), 9000); }, 4000 + zufall(6000));
  else { if (steuere(z)) duellSpaeter(werteSchaetz, SCHAETZZEIT * 1000 + 2500); pruefeGegner(); }
};
addEventListener("keydown", e => {
  if (!duell?.pad || e.ctrlKey || e.metaKey) return;
  const t = /^\d$/.test(e.key) ? e.key : { Backspace: "weg", Enter: "ok" }[e.key];
  if (t) { e.preventDefault(); duell.pad(t); }
});
const TASTEN = [["q", "w", "a", "s"], ["o", "p", "k", "l"]];
addEventListener("keydown", e => {
  if (!duell?.offen || sitz.modus !== "lokal" || e.repeat || e.ctrlKey || e.metaKey) return;
  TASTEN.forEach((t, i) => { const n = t.indexOf(e.key.toLowerCase()); if (n >= 0) duellTipp(i, duell.z.ord[n]); });
});
const seite = (z, i) => {
  const q = kategorie(z.f[0]).fragen[z.f[1]];
  return `<section class="seite" data-i="${i}" style="--c:${FARBEN[i]}"><div class="qhead"><b class="who">${esc(z.sp[i].name)}</b><span class="stand" role="status"></span></div><h2>${esc(q.f)}</h2>
    <div class="ans">${z.ord.map((o, n) => `<button type="button" data-a="${o}">${sitz.modus === "lokal" ? `<kbd>${TASTEN[i][n].toUpperCase()}</kbd>` : ""}${esc(q.a[o])}</button>`).join("")}</div></section>`;
};
// Beim Münzduell sehen die Unbeteiligten zu
const zuschauer = (z, paar) => { const q = kategorie(z.f[0]).fragen[z.f[1]]; return `<div class="qhead"><b class="who">${paar}</b><span>Du siehst zu</span></div><h2>${esc(q.f)}</h2><div class="ans">${z.ord.map(o => `<button type="button" disabled>${esc(q.a[o])}</button>`).join("")}</div>`; };
const zeigeDuell = z => {
  duellAus(); duell = { z, a: z.sp.map(() => null), offen: false, t0: 0 };
  const wer = z.mit.filter(darf), e = EREIGNISSE[z.ev], paar = z.mit.map(i => esc(z.sp[i].name)).join(" gegen ");
  const zahl = n => { modal(`<p class="big">${e.name}</p><p class="count">${n}</p><p>${wer.length > 1 ? "Beide antworten gleichzeitig!" : !wer.length ? paar : z.mit.length > 2 ? "Sei schneller als die anderen!" : viele(z) ? `Sei schneller als ${esc(z.sp[z.mit.find(i => i !== wer[0])].name)}!` : "Sei schneller als dein Gegner!"}</p>`, "win"); piep(440); };
  zahl(3); duellSpaeter(() => zahl(2), 1000); duellSpaeter(() => zahl(1), 2000);
  duellSpaeter(() => {
    piep(880);
    const m = modal(`${wer.length ? wer.map(i => seite(z, i)).join("") : zuschauer(z, paar)}<div class="time" aria-hidden="true"><i id="balken"></i></div>`, wer.length > 1 ? "duo" : "");
    $("modal").classList.toggle("voll", wer.length > 1);
    $("balken").animate([{ transform: "scaleX(1)" }, { transform: "scaleX(0)" }], { duration: ZEIT * 1000, fill: "forwards" });
    m.querySelectorAll(".seite").forEach(f => f.querySelectorAll("[data-a]").forEach(b => b.onpointerdown = b.onclick = () => duellTipp(+f.dataset.i, +b.dataset.a)));
    duell.offen = true; duell.t0 = performance.now();
    if (sitz.modus === "bot") duellSpaeter(() => duellTipp(1, Math.random() < .55 ? 0 : 1 + zufall(3)), 3500 + zufall(6000));
    if (steuere(z)) duellSpaeter(werte, ZEIT * 1000 + (sitz.modus === "online" ? 1800 : 0));
    const alt = lies(sessionStorage, "qp-tipps"); if (alt?.n === z.n) wer.forEach(i => alt.a[i] && duellTipp(i, alt.a[i].tipp, alt.a[i].ms));
    pruefeGegner();
  }, 3000);
};

// ---------- Anzeige ----------
let toastUhr;
const toast = t => { $("toast").textContent = t; $("toast").classList.add("show"); clearTimeout(toastUhr); toastUhr = setTimeout(() => $("toast").classList.remove("show"), 2600); };
const hud = (z, alt) => {
  $("hud").classList.toggle("viele", viele(z));
  $("hud").innerHTML = z.sp.map((p, i) => { if (p.raus || gegangen[i]) return ""; const rest = ZIEL - (alt ? alt[i] : p.pos); return `<div class="pl ${akteur(z) === i && z.phase !== "ende" ? "on" : ""} ${fort[i] ? "fern" : ""}" style="--c:${FARBEN[i]}">${Brett.portrait(p.fig, i)}<div><b>${esc(p.name)}</b><span>${MUENZE}<strong>${p.muenzen}</strong> ${fort[i] ? `<span class="weg">offline</span>` : rest ? `noch ${rest}<span class="lang"> Felder</span>` : "im Ziel"}</span>${p.karten.length || p.bremse || p.futter.some(Boolean) || z.begl.some(b => b.wer === i) ? `<div class="minis">${BEGLEITER.map((b, n) => (z.begl[n].wer === i ? `<i class="tier" title="${b.wer} folgt ${esc(p.name)}">${Brett.tierBild[n]}</i>` : "") + (p.futter[n] ? `<i style="--k:${b.futter.farbe}" title="${b.futter.name}">${bild(b.futter.bild)}</i>` : "")).join("")}${p.karten.map(k => `<i style="--k:${KARTEN[k].farbe}" title="${KARTEN[k].name}">${bild(KARTEN[k].bild)}</i>`).join("")}${p.bremse ? "<em>klebt fest</em>" : ""}</div>` : ""}</div></div>`; }).join("");
};
const wuerfelBild = n => { const p = { 1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] }[n]; return `<svg viewBox="0 0 100 100" role="img" aria-label="Würfel zeigt ${n}"><defs><linearGradient id="wf" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fffaf0"/><stop offset="1" stop-color="#d9caa4"/></linearGradient></defs><rect x="5" y="8" width="90" height="90" rx="20" fill="#7d6a42"/><rect x="5" y="3" width="90" height="90" rx="20" fill="url(#wf)"/>${p.map(i => `<circle cx="${26 + (i % 3) * 24}" cy="${24 + Math.floor(i / 3) * 24}" r="8.5" fill="${n === 1 ? "#b9252f" : "#12303c"}"/>`).join("")}</svg>`; };
const karteHtml = (k, extra = "") => `<div class="karte ${k.selten ? "selten" : ""}" style="--k:${k.farbe || "#1f5a43"}">${k.kunst || bild(k.bild)}<b>${k.name}</b><p>${k.text}</p>${extra}</div>`;
const modal = (html, klasse = "") => { const m = $("modal"); m.classList.remove("voll"); m.hidden = !html; m.innerHTML = html ? `<div class="card ${klasse}" role="dialog" aria-modal="true">${html}</div>` : ""; return m; };
const genitiv = z => esc(z.sp[z.dran].name);

// Auf Schätzfragen passt „zuerst richtig“ nicht
const ereignisText = z => { const e = EREIGNISSE[z.ev], v = viele(z), t = (v && e.viele || e.text) + (e.wurf && aktiv(z.sp).some(i => z.sp[i].pos >= TOR) ? ` Wer an der Barriere steht, bekommt stattdessen ${TROST} Münzen.` : ""); return z.schaetz === null ? t : t.replace("Wer zuerst richtig antwortet", v ? "Alle schätzen. Wer am nächsten dran ist" : "Beide schätzen. Wer näher dran ist").replace("Antwortet der Hintere zuerst richtig", "Beide schätzen. Liegt der Hintere näher dran"); };
const schaetzHtml = z => {
  const q = SCHAETZFRAGEN[z.schaetz];
  return `<div class="qhead" style="--k:#1f7a4d"><span class="tag">Schätzfrage</span><span class="who">${EREIGNISSE[z.ev].name}</span></div><h2>${esc(q.f)}</h2><p class="wahr">${zahlText(q.zahl, q)}</p>
    <div class="tipps">${z.mit.map(i => [z.sp[i], i]).map(([p, i]) => `<div class="${z.sieger === i ? "sieg" : ""}" style="--c:${FARBEN[i]}"><b>${esc(p.name)}</b><strong>${z.tipps[i] < 0 ? "keine Schätzung" : zahlText(z.tipps[i], q)}</strong><span>${z.tipps[i] < 0 ? "" : z.tipps[i] === q.zahl ? "genau richtig!" : `${zahlText(Math.abs(z.tipps[i] - q.zahl), q.einheit === "Jahr" ? { einheit: "Jahre" } : q)} daneben`}</span></div>`).join("")}</div>
    <p class="res">${z.sieger < 0 ? "Niemand hat geschätzt" : `${esc(z.sp[z.sieger].name)} liegt ${z.mit.length > 2 ? "am nächsten" : "näher"} dran und ${esc(z.info)}`}</p>`;
};
const frageHtml = z => {
  const k = kategorie(z.f[0]), q = k.fragen[z.f[1]], fertig = z.phase !== "frage";
  return `<div class="qhead" style="--c:${FARBEN[z.dran]};--k:${k.farbe}"><span class="tag">${esc(k.name)}</span><span class="who">${z.phase === "duellende" ? EREIGNISSE[z.ev].name : z.zweite ? "Zweite Chance!" : `${genitiv(z)} antwortet`}</span></div>
  <h2 id="frageText">${esc(q.f)}</h2>
  ${fertig ? `<p class="big res" style="color:var(--${(z.phase === "duellende" ? z.sieger >= 0 : z.tipp === 0) ? "ok" : "bad"})">${z.phase === "duellende" ? (z.sieger < 0 ? "Niemand hatte recht" : `${esc(z.sp[z.sieger].name)} ${esc(z.info.slice(0, 110))}`) : z.tipp === 0 ? (z.f[0] === KATEGORIEN.length ? "Richtig! Der Weg ins Ziel ist frei" : z.buff.kaese ? `Richtig! ${KAESE} Felder vor` : "Richtig! Du darfst würfeln") : z.tipp < 0 ? "Zeit abgelaufen" : "Leider falsch"}</p>`
    : `<div class="time" aria-hidden="true"><i id="balken"></i></div>`}
  <div class="ans">${z.ord.map(i => `<button type="button" data-a="${i}" class="${fertig ? (i === 0 ? "ok" : z.phase === "ergebnis" && i === z.tipp ? "no" : "") : ""}" ${fertig || !binIch(z) || z.zu.includes(i) ? "disabled" : ""} ${!fertig && z.zu.includes(i) ? `style="visibility:hidden"` : ""}>${esc(q.a[i])}</button>`).join("")}</div>`;
};

let gezeigt = 0;   // n des Stands, den dieser Browser selbst weiterführt
const zeige = async (z, g) => {
  clearTimeout(schluss); duellAus(); gezeigt = steuere(z) ? z.n : 0;
  const ich = binIch(z), name = esc(z.sp[["wurf", "lauf"].includes(z.phase) ? z.lauf.wer : akteur(z)].name), bewegt = ["wurf", "lauf", "duellende", "aktion"].includes(z.phase), alt = bewegt ? z.alt : z.sp.map(p => p.pos);
  const bot = sitz.modus === "bot" && !ich, vertritt = sitz.modus === "online" && !ich && steuere(z), spaeter = (f, ms) => { schluss = setTimeout(() => g === gen && s === z && f(), ms); };
  const laufeAlle = async () => {   // Figuren von der alten zur neuen Position bewegen
    for (const i of z.sp.map((_, i) => i).sort((a, b) => (b === z.lauf?.wer) - (a === z.lauf?.wer) || a - b)) if (z.alt[i] !== z.sp[i].pos) { Brett.setFokus(i); await pause(450); if (g !== gen) return; await Brett.laufe(i, z.sp[i].pos, () => piep(700)); if (g !== gen) return; }
    if (z.lauf?.beute && ["wurf", "lauf", "aktion"].includes(z.phase)) { Brett.ruf(z.lauf.wer, `Benny klaut ${z.lauf.beute}`, "#8a5c17"); piep(523, 392, 784); await pause(900); if (g !== gen) return; }
    if (z.lauf?.erwischt?.length && ["wurf", "lauf"].includes(z.phase)) { z.lauf.erwischt.forEach(i => z.sp[i] && Brett.ruf(i, "Rums! −2", "#a8242f")); piep(300, 180); await pause(900); if (g !== gen) return; }
    hud(z);
  };
  $("hud").hidden = $("dock").hidden = $("btnMenu").hidden = false;
  Brett.setOrte(alt, z.sp.map((p, i) => p.raus || !!gegangen[i])); Brett.setTiere(z.begl.map((b, i) => ({ ...b, weg: futterBei(z, i) >= 0 }))); Brett.setTor(z.lauf?.art === "tor" || z.phase === "ende");
  hud(z, alt);
  if (z.phase === "wahl") {
    const amTor = z.sp[z.dran].pos >= TOR;
    modal(""); Brett.setFokus(z.dran);
    $("dock").innerHTML = `<p class="big">${sitz.modus === "lokal" || !ich ? amTor ? `${name} steht vor der Barriere. Richtig heißt Sieg!` : `${name} wählt eine Kategorie` : amTor ? "Du stehst vor der Barriere. Richtig heißt Sieg!" : "Wähle deine Kategorie"}</p><div class="cats ${amTor ? "eins" : ""}">${amTor ? `<button type="button" class="cat" data-k="${KATEGORIEN.length}" style="--k:${BARRIERE.farbe}" ${ich ? "" : "disabled"}>${bild("M5 10h14v10H5zM8 10V7a4 4 0 0 1 8 0v3M12 14v3")}<span>Schwere Frage beantworten</span></button>` : z.kat.map(k => `<button type="button" class="cat" data-k="${k}" style="--k:${KATEGORIEN[k].farbe}" ${ich ? "" : "disabled"}>${icon(KATEGORIEN[k])}<span>${esc(KATEGORIEN[k].name)}</span></button>`).join("")}</div>${z.sp[z.dran].karten.length && !z.genutzt ? `<div class="hand"><span>Karte vorher einsetzen:</span>${z.sp[z.dran].karten.map((k, i) => `<button type="button" data-h="${i}" style="--k:${KARTEN[k].farbe}" ${ich ? "" : "disabled"}>${bild(KARTEN[k].bild)}${KARTEN[k].name}</button>`).join("")}</div>` : ""}`;
    $("dock").querySelectorAll("[data-h]").forEach(b => b.onclick = () => {
      if (!ich || s !== z) return;
      const k = KARTEN[z.sp[z.dran].karten[+b.dataset.h]], geht = nutzbar(z, +b.dataset.h), wahl = k.wen ? opferFuer(z, KARTEN.indexOf(k)) : [];
      const m = modal(`${karteHtml(k)}${geht ? "" : `<p>${k.sonst}</p>`}${wahl.length > 1 ? `<p>Wen soll es treffen?</p>` : ""}<div class="acts">${wahl.length > 1 ? wahl.map((i, n) => `<button type="button" class="go" ${n ? "" : `id="einsetzen"`} data-o="${i}" style="background:${FARBEN[i]};color:#fff">${esc(z.sp[i].name)}</button>`).join("") : `<button type="button" class="go" id="einsetzen" data-o="${wahl[0] ?? -1}" ${geht ? "" : "disabled"}>Einsetzen</button>`}<button type="button" class="alt" id="doch">Aufheben</button></div>`, "win");
      m.querySelectorAll("[data-o]").forEach(o => o.onclick = () => s === z && benutze(+b.dataset.h, +o.dataset.o)); m.querySelector("#doch").onclick = () => modal("");
    });
    $("dock").querySelectorAll(".cat").forEach(b => b.onclick = () => ich && s === z && waehle(+b.dataset.k));
    const karten = z.sp[z.dran].karten.map((_, i) => i).filter(i => nutzbar(z, i));
    if (bot) spaeter(() => karten.length && !z.genutzt && Math.random() < .7 ? benutze(karten[0]) : waehle(amTor ? KATEGORIEN.length : z.kat[zufall(3)]), 1500);
    if (vertritt) { $("dock").querySelector(".big").innerHTML = `${name} ist nicht da, der Zug wird übersprungen`; spaeter(weiter, 2000); }
  } else if (z.phase === "frage") {
    $("dock").innerHTML = `<p class="big">${z.f[0] === KATEGORIEN.length ? "Richtig öffnet die Barriere zum Ziel" : z.buff.kaese ? `Richtig heißt ${KAESE} Felder vor` : z.buff.rempler ? "Richtig heißt würfeln und rempeln" : z.buff.doppel ? "Bei richtiger Antwort zählt dein Wurf doppelt" : "Richtige Antwort heißt würfeln"}</p>`;
    const m = modal(frageHtml(z));
    $("balken").animate([{ transform: "scaleX(1)" }, { transform: "scaleX(0)" }], { duration: ZEIT * 1000, fill: "forwards" });
    m.querySelectorAll("[data-a]").forEach(b => b.onclick = () => ich && s === z && antworte(+b.dataset.a));
    if (bot) spaeter(() => { const falsch = [1, 2, 3].filter(i => !z.zu.includes(i)); antworte(Math.random() < (z.f[0] === KATEGORIEN.length ? .45 : .62) + z.zu.length * .1 ? 0 : falsch[zufall(falsch.length)]); }, 2500 + zufall(6500));
    else if (steuere(z)) spaeter(() => antworte(-1), vertritt ? 2000 : ZEIT * 1000);
  } else if (z.phase === "ergebnis") {
    modal(frageHtml(z)); z.tipp === 0 ? piep(523, 659, 784) : piep(300, 220);
    $("dock").innerHTML = `<p class="big">${z.f[0] === KATEGORIEN.length ? (z.tipp === 0 ? "Die Barriere öffnet sich!" : "Die Barriere bleibt zu") : z.tipp === 0 && z.buff.kaese ? `Der Handkäse wirkt: ${name} läuft ${KAESE} Felder vor` : z.tipp === 0 ? `${name} darf würfeln` : `${name} bleibt stehen`}</p>`;
    await pause(z.tipp === 0 ? 1400 : 2800); if (g !== gen) return;
    modal("");
    if (steuere(z) && s === z) z.tipp === 0 && z.f[0] === KATEGORIEN.length ? durchsTor() : z.tipp === 0 && z.buff.kaese ? kaeseLauf() : z.tipp === 0 ? setze({ phase: "wuerfeln", lauf: { wer: z.dran, art: "frage", rest: 0, halt: false } }) : weiter();
  } else if (z.phase === "wuerfeln") {
    const e = z.lauf.art === "duell" && EREIGNISSE[z.ev];
    Brett.setFokus(z.lauf.wer);
    $("dock").innerHTML = `<p class="big">${name} ist mit Würfeln dran</p>`;
    modal(`${e ? `<p class="big">${e.name}</p><p>${ereignisText(z)}</p>` : z.buff.doppel ? "<p>Doppelschritt: Der Wurf zählt doppelt!</p>" : ""}<div class="wurfreihe"><div class="wuerfel">${wuerfelBild(6)}</div>${z.begl[0].wer === z.lauf.wer ? `<div class="muh">${Brett.tierBild[0]}<b>50 % für +${KUHPLUS}</b></div>` : ""}${z.begl[1].wer === z.lauf.wer ? `<div class="muh">${Brett.tierBild[1]}<b>50 % für ${BENNYFUND} Münzen</b></div>` : ""}</div><button type="button" class="go" id="wurf" ${ich ? "" : "disabled"}>${ich ? (sitz.modus === "lokal" ? `${name}, würfeln!` : "Würfeln") : `${name} würfelt …`}</button>`, "win");
    $("wurf").onclick = () => ich && s === z && wuerfle(); if (ich) $("wurf").focus({ preventScroll: true });
    if (bot) spaeter(wuerfle, 1200); else if (steuere(z)) spaeter(wuerfle, vertritt ? 1500 : 15000);
  } else if (z.phase === "wurf") {
    $("dock").innerHTML = `<p class="big">${name} würfelt</p>`;
    modal(`<div class="wurfreihe"><div class="wuerfel rollt">${wuerfelBild(1 + zufall(6))}</div>${z.begl[0].wer === z.lauf.wer ? `<div class="muh" id="muh">${Brett.tierBild[0]}<b>…</b></div>` : ""}${z.begl[1].wer === z.lauf.wer ? `<div class="muh" id="wuff">${Brett.tierBild[1]}<b>…</b></div>` : ""}</div><p class="big" id="wurfText">&nbsp;</p>`, "win");
    for (let i = 0; i < 9; i++) { await pause(95); if (g !== gen) return; const w = document.querySelector(".wuerfel"); if (w) w.innerHTML = wuerfelBild(i === 8 ? z.zahl : 1 + (z.zahl + i * 2 + zufall(2)) % 6); piep(260 + i * 25); }
    document.querySelector(".wuerfel")?.classList.remove("rollt"); piep(784, 1047);
    if ($("wurfText")) $("wurfText").textContent = z.info.slice(0, 160);
    if ($("wuff")) { $("wuff").querySelector("b").textContent = z.fund ? `+${BENNYFUND} Münzen` : "diesmal nichts"; $("wuff").classList.toggle("ja", !!z.fund); }
    if ($("muh")) { $("muh").querySelector("b").textContent = z.muh ? "+" + KUHPLUS : "diesmal nichts"; $("muh").classList.toggle("ja", !!z.muh); }
    await pause(1500); if (g !== gen) return;
    modal(""); await laufeAlle(); if (g !== gen) return;
    if (steuere(z) && s === z) nachLauf();
  } else if (z.phase === "lauf") {
    modal(""); $("dock").innerHTML = `<p class="big">${z.lauf.art === "tor" ? `${name} läuft ins Ziel!` : `${name} läuft weiter`}</p>`;
    await laufeAlle(); if (g !== gen) return;
    if (steuere(z) && s === z) nachLauf();
  } else if (z.phase === "feld") {
    const n = Math.abs(z.delta), rot = z.art === "rot";
    modal(""); Brett.setFokus(z.dran); Brett.ruf(z.dran, (rot ? "−" : "+") + n, rot ? "#a8242f" : "#1f5fae"); rot ? piep(330, 247) : piep(988, 1319);
    $("dock").innerHTML = `<p class="big">${rot ? (n ? `Rotes Feld: ${name} verliert ${n} Münzen` : `Rotes Feld, aber ${name} hat keine Münzen`) : `Blaues Feld: ${name} bekommt ${n} Münzen`}</p>`;
    await pause(1500); if (g === gen && steuere(z) && s === z) nachFeld();
  } else if (z.phase === "laden") {
    const p = z.sp[z.lauf.wer], voll = p.karten.length >= MAXKARTEN, arm = !z.essen.some(b => BEGLEITER[b].futter.preis <= p.muenzen) && !voll && z.ware.every(k => KARTEN[k].preis > p.muenzen);
    Brett.setFokus(z.lauf.wer);
    piep(784, 988);
    $("dock").innerHTML = `<p class="big">${name} ist im Kartenladen</p>`;
    const m = modal(`<div class="qhead"><h2>Kartenladen</h2><span class="geld">${MUENZE}${p.muenzen}</span></div><p>${!ich ? `${name} sieht sich um.` : voll ? `Du hast schon ${MAXKARTEN} Karten, mehr passen nicht auf die Hand.${z.essen.length ? " Futter kannst du trotzdem kaufen." : ""}` : arm ? `Dafür reichen deine Münzen gerade nicht.${p.pos < LAEDEN.at(-1)[0] ? " Komm beim nächsten Laden wieder." : ""}` : "Kauf eine Karte. Einsetzen kannst du sie, wenn du wieder dran bist."}${BEGLEITER.map((b, i) => z.begl[i].wer < 0 && z.begl[i].laden === p.pos && futterBei(z, i) >= 0 ? ` Der ${b.futter.name} ist ausverkauft.` : "").join("")}</p>
      <div class="ware">${z.essen.map(b => [b, BEGLEITER[b].futter]).map(([b, f]) => karteHtml(f, `<button type="button" data-w="f${b}" ${!ich || p.muenzen < f.preis ? "disabled" : ""}>${MUENZE}${f.preis}</button>`)).join("")}${z.ware.map(k => karteHtml(KARTEN[k], `<button type="button" data-w="${k}" ${!ich || voll || p.muenzen < KARTEN[k].preis ? "disabled" : ""}>${MUENZE}${KARTEN[k].preis}</button>`)).join("")}</div>
      <button type="button" class="alt" id="nix" ${ich ? "" : "disabled"}>${ich ? (z.lauf.rest ? "Weiterlaufen, ohne zu kaufen" : "Schließen, ohne zu kaufen") : `${name} überlegt …`}</button>`, "shop");
    m.querySelectorAll("[data-w]").forEach(b => b.onclick = () => ich && s === z && kaufe(b.dataset.w[0] === "f" ? b.dataset.w : +b.dataset.w));
    $("nix").onclick = () => ich && s === z && kaufe(null);
    if (bot) spaeter(() => { const f = z.essen.find(b => p.muenzen >= BEGLEITER[b].futter.preis); if (f !== undefined) return kaufe("f" + f); const k = voll ? [] : z.ware.filter(k => KARTEN[k].preis <= p.muenzen).sort((a, b) => KARTEN[b].preis - KARTEN[a].preis); kaufe(k[0] ?? null); }, 2600);
    if (vertritt) spaeter(() => kaufe(null), 1500);
  } else if (z.phase === "tier") {
    const p = z.sp[z.lauf.wer], b = BEGLEITER[z.tier], hat = p.futter[z.tier]; Brett.setFokus(z.lauf.wer); piep(...b.ton);
    $("dock").innerHTML = `<p class="big">${name} trifft ${b.wen}</p>`;
    modal(`<div class="grosstier">${Brett.tierBild[z.tier]}</div><h2>${b.spruch}</h2><p>${hat ? `Fütterst du ${b.wen}, folgt ${z.tier ? "er" : "sie"} dir und ${b.kann}.` : futterBei(z, z.tier) >= 0 ? `Den einzigen ${b.futter.name} hat schon ${esc(z.sp[futterBei(z, z.tier)].name)} gekauft.` : `Dafür brauchst du einen ${b.futter.name}. Den gab es im ${1 + LAEDEN.findIndex(l => l[0] === z.begl[z.tier].laden)}. Laden für ${b.futter.preis} Münzen. Auf der Karte hängt dort ein Schild mit dem Futter.`}</p>
      <div class="acts">${hat ? `<button type="button" class="go" id="fuettern" ${ich ? "" : "disabled"}>${b.futter.name} füttern</button>` : ""}<button type="button" class="alt" id="nix" ${ich ? "" : "disabled"}>${ich ? (z.lauf.rest ? "Weiterlaufen" : "Schließen") : `${name} überlegt …`}</button></div>`, "win");
    if ($("fuettern")) $("fuettern").onclick = () => ich && s === z && fuettere(true);
    $("nix").onclick = () => ich && s === z && fuettere(false);
    if (bot || vertritt) spaeter(() => fuettere(hat), 2200);
  } else if (z.phase === "gefuettert") {
    modal(""); Brett.setFokus(z.lauf.wer); Brett.ruf(z.lauf.wer, BEGLEITER[z.tier].ruf, "#6f4326"); piep(...BEGLEITER[z.tier].ton);
    $("dock").innerHTML = `<p class="big">${BEGLEITER[z.tier].wer} folgt jetzt ${name}</p>`;
    await pause(1900); if (g === gen && steuere(z) && s === z) nachLaden(structuredClone(z.sp));
  } else if (z.phase === "karte") {
    piep(523, 698, 880);
    $("dock").innerHTML = `<p class="big">${z.zwischen ? `Jede ${SCHAETZ_ALLE}. Frage ist eine Schätzfrage für alle` : z.ev === MUENZDUELL ? z.mit.map(i => `${esc(z.sp[i].name)} setzt ${z.einsatz[i]}`).join(", ") : `Grünes Feld: ${name} zieht eine Ereigniskarte`}</p>`;
    modal(karteHtml({ ...EREIGNISSE[z.ev], text: ereignisText(z) }), "win zug");
    await pause(3800); if (g === gen && steuere(z) && s === z) setze({ phase: "duell", ...(z.schaetz === null ? ziehe(zufall(KATEGORIEN.length)) : {}) });
  } else if (z.phase === "duell") {
    $("dock").innerHTML = `<p class="big">${z.schaetz === null ? "Wer zuerst richtig antwortet, gewinnt" : z.mit.length > 2 ? "Wer am nächsten dran ist, gewinnt" : "Wer näher dran ist, gewinnt"}</p>`;
    z.schaetz === null ? zeigeDuell(z) : zeigeSchaetz(z);
  } else if (z.phase === "duellende") {
    modal(z.schaetz === null ? frageHtml(z) : schaetzHtml(z)); z.sieger >= 0 ? piep(523, 659, 784) : piep(300, 220);
    $("dock").innerHTML = `<p class="big">${z.sieger < 0 ? z.ev === MUENZDUELL ? `${z.mit.length > 2 ? "Alle" : "Beide"} behalten ihren Einsatz` : "Niemand gewinnt diese Runde" : `${esc(z.sp[z.sieger].name)} gewinnt das Duell`}</p>`;
    await pause(z.schaetz === null ? 3000 : 5000); if (g !== gen) return;
    modal(""); await laufeAlle(); await pause(300); if (g !== gen) return;
    if (steuere(z) && s === z) duellWurf(z, z.sieger) ? setze({ phase: "wuerfeln", lauf: { wer: z.sieger, art: "duell", rest: 0, halt: false } }) : weiter();
  } else if (z.phase === "aktion") {
    piep(659, 880, 1047);
    $("dock").innerHTML = `<p class="big">${name} setzt eine Karte ${z.sp[z.opfer] && viele(z) ? `gegen ${esc(z.sp[z.opfer].name)} ` : ""}ein</p>`;
    modal(karteHtml(KARTEN[z.karte]), "win zug");
    await pause(1900); if (g !== gen) return;
    modal(""); await laufeAlle(); if (g !== gen) return;
    if (steuere(z) && s === z) z.lauf ? nachLauf() : setze({ phase: "wahl" });
  } else {
    const w = z.sieger, raus = z.sp.filter(p => p.raus), stand = z.sp.map((_, i) => i).sort((a, b) => (b === w) - (a === w) || z.sp[a].raus - z.sp[b].raus || z.sp[b].pos - z.sp[a].pos).map(i => z.sp[i]);
    piep(523, 659, 784, 1047);
    $("dock").innerHTML = `<p class="big">Partie beendet</p>`;
    const m = modal(`<div style="--c:${FARBEN[w]}">${Brett.portrait(z.sp[w].fig, w)}</div><h2>${esc(z.sp[w].name)} gewinnt!</h2>
      ${z.raus ? `<p>${z.sp.length === 2 ? `${esc(z.sp[1 - w].name)} hat das Spiel verlassen.` : raus.length >= z.sp.length - 1 ? "Alle anderen haben das Spiel verlassen." : `${esc(z.sp[0].name)} hat die Partie für alle beendet. ${esc(z.sp[w].name)} lag vorne.`}</p>` : `<p>${stand.map(p => `${esc(p.name)}: ${p.raus ? "ausgestiegen, " : ""}${p.ok} von ${p.alle} richtig, ${p.muenzen} Münzen, Feld ${p.pos}`).join("<br>")}</p>`}
      <div class="acts">${z.raus || aktiv(z.sp).length < 2 || (Netz && sitz.modus === "online" && !Netz.verbunden()) ? "" : `<button type="button" class="go" id="nochmal">Revanche</button>`}<button type="button" class="alt" id="zuMenue">Zum Menü</button></div>`, "win");
    m.insertAdjacentHTML("afterbegin", Array.from({ length: 36 }, (_, i) => `<i class="conf" style="left:${i * 2.8}%;background:${["#e3b75a", "#f6dc93", "#b98427"][i % 3]};animation-delay:-${(i * .73) % 3.4}s"></i>`).join(""));
    // Bei der Revanche fängt der Letzte an
    if ($("nochmal")) $("nochmal").onclick = () => { if (s !== z) return; const hinten = andere(z.sp, w).sort((a, b) => z.sp[a].pos - z.sp[b].pos)[0], neu = neuesSpiel(z.sp, hinten, z.seq); if (sitz.modus === "online") sende(neu); empfange(neu); };
    $("zuMenue").onclick = zumMenue;
  }
};

// Online: Wer die Verbindung verliert, wird nach der Frist vertreten. Wer zwar da ist, aber lange nichts tut, dessen Zug darf man beenden.
setInterval(() => {
  if (s && Netz && sitz?.modus === "online" && s.phase !== "ende" && !laeuft && steuere(s) && gezeigt !== s.n) return empfange(s);
  if (s && Netz && sitz?.modus === "online" && !Netz.verbunden()) return;   // ohne den Gastgeber ruht die Partie
  if (!s || sitz?.modus !== "online" || s.phase === "ende" || steuere(s) || Date.now() - still < 45000 || $("skip")) return;
  modal(`<h2>${esc(s.sp[akteur(s)].name)} reagiert nicht</h2><p>Du kannst weiter warten oder den Zug überspringen.</p><button type="button" class="go" id="skip">Zug überspringen</button>`);
  $("skip").onclick = () => { if (!steuere(s)) { modal(""); weiter(); } };
}, 2000);

// ---------- Start, Menü ----------
const beginne = (platz, z) => {
  gen++; laeuft = false; wartend = null; sitz = platz;
  Brett.setTiere([]); Brett.setFiguren(z.sp.map(p => p.fig)); Brett.setAktiv(true);
  $("btnMap").hidden = !Brett.hochkant(); $("btnMap").textContent = "Ganze Karte";
  if (platz.modus === "online" && !Netz) {
    horche(platz.id); antwortAbo?.(); antworten = [];
    antwortAbo = db.doc(`duelle/${platz.id}/antworten/p${1 - platz.ich}`).onSnapshot(snap => { antworten[1 - platz.ich] = snap.exists ? snap.data() : null; pruefeGegner(); }, () => {});
  }
  empfange(z);
};
const horche = id => {
  abo?.();
  abo = db.doc("duelle/" + id).onSnapshot(snap => {
    if (sitz?.id !== id || !snap.exists) return;
    const roh = snap.data().s; if (!roh) return;
    const z = pruefe(structuredClone(roh)); if (!z) return;
    if (sitz.wartet) return beginne({ modus: "online", ich: 0, id }, z);
    if (z.seq > s.seq || (z.seq === s.seq && z.n !== s.n && !snap.metadata.hasPendingWrites)) {
      if (z.sp.some((p, i) => p.fig !== s.sp[i].fig)) Brett.setFiguren(z.sp.map(p => p.fig));
      empfange(z);
    }
  }, () => toast("Die Verbindung zum Online-Duell ist abgebrochen."));
};
const zumMenue = () => {
  const laufend = sitz?.modus === "online" && !sitz.wartet && s && s.phase !== "ende";
  // Die Partie liegt beim Gastgeber. Geht er, ist sie für alle vorbei. Geht ein Gast, spielen die anderen weiter.
  if (laufend && (!Netz || sitz.ich === 0)) {
    const z = structuredClone(s), sieger = andere(z.sp, sitz.ich).sort((a, b) => z.sp[b].pos - z.sp[a].pos)[0] ?? sitz.ich;
    z.sp[sitz.ich].raus = true; sende({ ...z, seq: s.seq + 1, n: Math.random(), phase: "ende", sieger, raus: true });
  }
  if (Netz) { if (sitz?.modus === "online") Netz.geh(); else Netz.verlasse(); adresse(null); }
  else if (sitz?.modus === "online" && sitz.wartet) db.doc("duelle/" + sitz.id).delete().catch(() => {});
  gegangen = []; fort = []; antworten = [];
  gen++; laeuft = false; wartend = null; clearTimeout(schluss); duellAus(); abo?.(); abo = null; antwortAbo?.(); antwortAbo = null; s = null; sitz = null; merke(sessionStorage, "qp-spiel", null);
  Brett.setAktiv(false); Brett.setTiere([]); Brett.setOrte([0, 0]);
  $("hud").hidden = $("dock").hidden = $("btnMenu").hidden = $("btnMap").hidden = true;
  zeigeMenue();
};
$("btnMenu").onclick = () => {
  if ($("wirklich")) return $("wirklich").remove();
  const b = document.createElement("button"); b.id = "wirklich"; b.type = "button"; b.textContent = s && viele(s) && Netz && sitz?.modus === "online" ? sitz.ich === 0 ? "Partie für alle beenden" : "Partie wirklich verlassen" : "Partie wirklich beenden"; b.onclick = () => { b.remove(); zumMenue(); };
  $("btnMenu").after(b); setTimeout(() => b.remove(), 4000);
};
$("btnMap").onclick = () => $("btnMap").textContent = Brett.karteUm() ? "Näher ran" : "Ganze Karte";
addEventListener("resize", () => { $("btnMap").hidden = !s || !Brett.hochkant(); });

const MODI = [["lokal", "Zu zweit am Gerät"], ["bot", "Gegen Computer"], ["online", Netz ? "Freunde einladen" : "Online-Duell"]];
const spieler = i => ({ name: (menue.namen[i] || "").trim().slice(0, 16) || `Spieler ${i + 1}`, fig: menue.figs[i] });
const regeln = () => `<details id="regeln"><summary>Spielregeln und Felder</summary><ul>
      <li>Wähle eine Kategorie. Bei einer richtigen Antwort würfelst du und läufst so viele Felder vor. Bei einer falschen bleibst du stehen.</li>
      <li><i style="background:#1f5fae">+${BLAU}</i>Blau: Du bekommst ${BLAU} Münzen, immer bevor dort etwas anderes passiert.</li>
      <li><i style="background:#a8242f">−${ROT}</i>Rot: Du verlierst ${ROT} Münzen.</li>
      <li><i style="background:#1f7a4d">!</i>Grün: Ereigniskarte. Alle bekommen dieselbe Frage, die schnellste richtige Antwort gewinnt.</li>
      <li><i style="background:#7d3f98">L</i>Läden am Wegrand: Läufst du vorbei, kannst du mit deinen Münzen eine Karte kaufen und sie später einsetzen.</li>
      <li>Schätzfragen: Jede ${SCHAETZ_ALLE}. Frage schätzen alle eine Zahl. Wer am nächsten dran ist, gewinnt. Bei Gleichstand zählt die schnellere Antwort.</li>
      <li>Heiliger Hessischer Handkäse: liegt selten im Laden und bringt dich bei einer richtigen Antwort ${KAESE} Felder vor.</li>
      <li>Begleiter: Die Kuh und der Hund Benny stehen in jeder Partie auf anderen Feldern. Maiskolben und Hunderiegel gibt es in einem Laden davor, dort hängt ein Schild mit dem Futter. Jedes Futter gibt es nur einmal pro Partie. Wer einen Begleiter füttert, dem folgt er. ${BEGLEITER.map(b => `${b.wer} ${b.kann}.`).join(" ")}</li>
      <li>Münzduell: Landest du nach deinem Wurf auf dem Feld eines Gegners, setzt jeder dort ${EINSATZ} Münzen. Wer weniger hat, setzt alles. Die schnellste richtige Antwort bekommt die Einsätze der anderen. Wer keine Münzen hat, macht nicht mit.</li>
      <li>Zu dritt oder zu viert: Karten wie Langfinger und Klebefalle setzt du gegen einen Mitspieler deiner Wahl ein. Der Rempler und Benny treffen jeden, den du überholst.</li>
      <li>Barriere: Kurz vor dem Ziel bleibt jeder stehen. Ab dem nächsten Zug bekommst du dort eine schwere Frage. Richtig heißt Sieg, falsch heißt warten bis zum nächsten Zug.</li>
      <li>Felder wirken nur nach einer Kategorie-Frage, nicht wenn dich eine Karte oder ein Duell bewegt. Läden öffnen immer.</li></ul></details>`;
let listenAbo = null, antwortAbo = null;
// Dosen-Auswahl unter dem Namen. besetzt() = Figur des Mitspielers am selben Gerät, die gesperrt ist
const figurWahl = (i, besetzt, neu) => {
  $("fig" + i).innerHTML = Brett.portrait(menue.figs[i]);
  $("dosen" + i).innerHTML = Brett.FIGUREN.map((f, n) => `<button type="button" data-n="${n}" aria-pressed="${n === menue.figs[i]}" aria-label="${f.name}" title="${f.name}" ${besetzt().includes(n) ? "disabled" : ""}>${Brett.portrait(n)}</button>`).join("");
  $("dosen" + i).querySelectorAll("button").forEach(b => b.onclick = () => { menue.figs[i] = +b.dataset.n; piep(600); neu(); figurWahl(i, besetzt, neu); });
};
const zeigeMenue = () => {
  if (menue.figs[0] === menue.figs[1]) menue.figs[1] = (menue.figs[0] + 1) % Brett.FIGUREN.length;
  listenAbo?.(); listenAbo = null;
  const zeile = i => `<div class="row" style="--c:${FARBEN[i]}"><div class="fig" id="fig${i}"></div><label for="name${i}">${menue.modus === "lokal" ? `Spieler ${i + 1}` : "Dein Name"}<input id="name${i}" maxlength="16" autocomplete="off" value="${esc(menue.namen[i])}"></label></div><div class="dosen" id="dosen${i}" style="--c:${FARBEN[i]}"></div>`;
  modal(`<h1>Quizparty</h1><p>Richtig antworten, Münzen sammeln und als Erster ins Ziel kommen.</p>
    <div class="modes">${MODI.map(([m, t]) => `<button type="button" data-m="${m}" aria-pressed="${m === menue.modus}">${t}</button>`).join("")}</div>
    ${zeile(0)}${menue.modus === "lokal" ? zeile(1) : ""}
    ${regeln()}
    ${menue.modus === "online" ? `<div id="online"></div>` : `<button type="button" class="go" id="los">Los geht’s</button>`}`, "menu");
  const sichern = () => merke(localStorage, "qp-menue", menue);
  $("modal").querySelectorAll("[data-m]").forEach(b => b.onclick = () => { menue.modus = b.dataset.m; sichern(); zeigeMenue(); });
  [0, 1].forEach(i => {
    if (!$("name" + i)) return;
    $("name" + i).oninput = e => { menue.namen[i] = e.target.value; sichern(); };
    figurWahl(i, () => menue.modus === "lokal" ? [menue.figs[1 - i]] : [], () => { sichern(); Brett.setFiguren(menue.figs); if (menue.modus === "lokal") $("dosen" + (1 - i)).querySelectorAll("button").forEach(b => b.disabled = +b.dataset.n === menue.figs[i]); });
  });
  Brett.setFiguren(menue.figs);
  if ($("los")) $("los").onclick = () => {
    const a = spieler(0), b = menue.modus === "bot" ? { name: "Robo", fig: (a.fig + 1 + zufall(Brett.FIGUREN.length - 1)) % Brett.FIGUREN.length } : spieler(1);
    beginne({ modus: menue.modus, ich: 0 }, neuesSpiel([a, b], menue.modus === "bot" ? 0 : zufall(2)));
  };
  if (menue.modus === "online") zeigeOnline();
};

// ---------- Lobby mit Einladungslink ----------
const adresse = code => { try { history.replaceState(null, "", location.pathname + (code ? "?lobby=" + code : "")); } catch {} };
const verteilt = figs => figs.reduce((a, f) => { while (a.includes(f)) f = (f + 1) % Brett.FIGUREN.length; return [...a, f]; }, []);
const uebernimmSitze = l => { gegangen = l.map(p => !!p?.weg); fort = l.map((p, i) => !p || p.da || p.weg ? 0 : fort[i] || Date.now()); };
const VOLL = `Es spielen bereits ${Netz?.PLAETZE ?? 2} Leute. Eröffne einfach eine eigene Lobby.`;
const besetzt = m => hinweis(m.laeuft ? "Diese Partie läuft schon" : "Diese Lobby ist schon voll", m.laeuft ? "Ihr könnt nach dieser Partie zusammen eine neue Lobby eröffnen." : VOLL);
const hoerer = code => ({
  tuer: m => m.voll ? besetzt(m) : einladung(code, m.sitze.filter(Boolean)),   // noch kein Platz: Einladung zeigen
  voll: besetzt,
  raum: m => {
    uebernimmSitze(m.sitze);
    if (sitz?.id !== code) sitz = { modus: "online", wartet: true, ich: m.ich, id: code };
    sitz.ich = m.ich; antworten = m.antworten ?? [];
    const z = m.s && pruefe(m.s);
    if (sitz.wartet) return z ? beginne({ modus: "online", ich: m.ich, id: code }, z) : warteraum(code, m.sitze);
    // Nach einem Verbindungsabbruch: der neuere Stand gilt
    if (z && (z.seq > s.seq || (z.seq === s.seq && z.n !== s.n))) empfange(z); else if (!z || s.seq > z.seq) Netz.zug(s);
    if (s) hud(s); if (duell?.offen && duell.a[m.ich]) Netz.antwort({ n: duell.z.n, ...duell.a[m.ich] });
    pruefeGegner();
  },
  sitze: m => {
    const warFort = fort, warWeg = gegangen; uebernimmSitze(m.sitze);
    if (sitz?.wartet) return zeigeRunde(m.sitze);
    if (!s || !sitz) return;
    s.sp.forEach((p, i) => {
      if (i === sitz.ich || p.raus) return;
      if (gegangen[i] && !warWeg[i]) toast(`${p.name} hat das Spiel verlassen`);
      else if (!fort[i] !== !warFort[i] && s.phase !== "ende") toast(fort[i] ? `${p.name} hat gerade keine Verbindung` : `${p.name} ist wieder da`);
    });
    if (s.phase === "ende") { if (aktiv(s.sp).length < 2) $("nochmal")?.remove(); return; }
    if (sitz.ich === 0 && aktiv(s.sp).length < 2) return setze({ phase: "ende", sieger: aktiv(s.sp)[0] ?? 0, raus: true });
    hud(s); Brett.versteckt(gegangen);
    if (duell && steuere(duell.z) && (duell.offen || duell.schaetz) && alleFertig()) duell.schaetz ? werteSchaetz() : werte();
  },
  zug: m => {
    const z = pruefe(m.s); if (!z || !sitz) return;
    if (sitz.wartet) return beginne({ modus: "online", ich: sitz.ich, id: code }, z);
    if (z.seq > s.seq || (z.seq === s.seq && z.n !== s.n)) empfange(z);
  },
  antwort: m => { antworten[m.i] = m.d; pruefeGegner(); },
  verbunden: (ja, n) => {
    if (ja) return;
    if (sitz && !sitz.wartet) {
      if (sitz.ich > 0 && s) { fort[0] ||= Date.now(); if (s.phase !== "ende") { hud(s); if (n === 1) toast("Verbindung verloren, wird neu aufgebaut …"); } }
      return;
    }
    const w = document.querySelector(".warte"); if (!w) return;
    w.textContent = sitz ? "Verbindung wird aufgebaut" : "Warte auf den Gastgeber";
    if (n >= 3 && !$("mueh")) w.insertAdjacentHTML("afterend", `<p class="note" id="mueh">${sitz?.ich === 0 ? "Das dauert länger als sonst. Prüfe deine Internetverbindung." : "Wer die Lobby eröffnet hat, muss das Spiel geöffnet haben. Klappt es trotzdem nicht, ladet beide die Seite neu und schaltet VPN und Werbeblocker kurz aus."}</p>`);
  },
  bereit: () => { if (sitz?.wartet && sitz.ich === 0) { $("mueh")?.remove(); document.querySelector(".warte")?.replaceChildren("Warte auf deine Freunde"); zeigeRunde(runde); } },
  ende: grund => {
    if (grund === "weg" && s) { $("nochmal")?.remove(); if (s.phase === "ende") return; }   // der Gastgeber ist gegangen, das Ergebnis bleibt stehen
    const w = grund === "ersetzt"; sitz = null; s = null; zumMenue(); hinweis(w ? "In einem anderen Fenster geöffnet" : "Diese Lobby gibt es nicht mehr", w ? "Dein Spiel läuft jetzt in einem anderen Tab oder Fenster weiter." : "Eröffne einfach eine neue.");
  },
});
const hinweis = (titel, text) => { modal(`<h2>${esc(titel)}</h2><p>${esc(text)}</p><button type="button" class="go" id="okay">Zum Menü</button>`, "win"); $("okay").onclick = zumMenue; };
// Wer schon im Warteraum ist. Der Gastgeber startet, sobald mindestens zwei da sind.
let runde = [];
const zeigeRunde = sitze => {
  const vorher = runde.filter(Boolean).length; runde = sitze; if (!$("runde")) return;
  const figs = verteilt(sitze.filter(Boolean).map(p => p.fig)); let n = 0;
  $("runde").innerHTML = Array.from({ length: Netz.PLAETZE }, (_, i) => sitze[i]).map((p, i) => p ? `<div class="${p.da ? "" : "fern"}" style="--c:${FARBEN[i]}">${Brett.portrait(figs[n++], i)}<b>${esc(p.name)}</b>${i === sitz.ich ? "<span>du</span>" : p.da ? "" : "<span>offline</span>"}</div>` : `<div class="frei"><b>frei</b></div>`).join("");
  const da = sitze.filter(p => p?.da).length;
  if (sitze.filter(Boolean).length > vorher && vorher) piep(660, 880);
  if (sitz.ich === 0) {
    $("start").hidden = da < 2; $("start").textContent = `Zu ${["zweit", "dritt", "viert"][da - 2]} starten`; $("teilen")?.classList.replace(da < 2 ? "alt" : "go", da < 2 ? "go" : "alt");
    if (!$("mueh")) document.querySelector(".warte").textContent = da < 2 ? "Warte auf deine Freunde" : da < Netz.PLAETZE ? "Es können noch mehr mitspielen" : "Alle Plätze sind besetzt";
  } else { $("mueh")?.remove(); document.querySelector(".warte").textContent = sitze[0]?.da ? `Gleich geht es los. ${sitze[0].name} startet die Partie` : "Verbindung wird aufgebaut"; }
};
const warteraum = (code, sitze) => {
  const link = Netz.link(code), wirt = sitz.ich === 0; runde = [];
  modal(`<h2>${wirt ? "Lade deine Freunde ein" : "Du bist dabei"}</h2>${wirt ? `<p>Schick ihnen diesen Link. Ihr könnt zu zweit, zu dritt oder zu viert spielen, ohne Anmeldung.</p>
    <div class="link"><input id="linkfeld" readonly value="${esc(link)}" aria-label="Einladungslink"><button type="button" class="alt" id="kopieren">Kopieren</button></div>
    ${navigator.share ? `<button type="button" class="go" id="teilen">Link teilen</button>` : ""}` : ""}
    <div class="runde" id="runde"></div>
    <p class="warte" role="status">Lobby wird geöffnet</p>${wirt ? `<button type="button" class="go" id="start" hidden></button><p class="note">Lass das Spiel geöffnet, bis ihr fertig seid, denn die Partie läuft über dein Gerät. Wenn du kurz in eine andere App wechselst, komm danach hierher zurück.</p>` : ""}<button type="button" class="alt" id="abbruch">Abbrechen</button>`, "win");
  $("abbruch").onclick = zumMenue;
  if (wirt) {
    $("linkfeld").onclick = e => e.target.select();
    $("kopieren").onclick = async () => { try { await navigator.clipboard.writeText(link); } catch { $("linkfeld").select(); document.execCommand("copy"); } $("kopieren").textContent = "Kopiert"; };
    if ($("teilen")) $("teilen").onclick = () => navigator.share({ title: "Quizparty", text: "Spiel mit mir Quizparty!", url: link }).catch(() => {});
    $("start").onclick = () => Netz.los(sitze => {
      const figs = verteilt(sitze.map(p => p.fig)), namen = sitze.map((p, i) => { const n = sitze.slice(0, i).filter(v => v.name === p.name).length; return n ? `${p.name.slice(0, 14)} ${n + 1}` : p.name; });
      return neuesSpiel(sitze.map((_, i) => ({ name: namen[i], fig: figs[i] })), zufall(sitze.length));
    }) || toast("Gerade ist sonst niemand verbunden.");
  }
  // Die Meldung „Lobby wird geöffnet“ bleibt beim Gastgeber stehen, bis der Link wirklich erreichbar ist
  if (wirt && sitze.filter(Boolean).length < 2) { const w = document.querySelector(".warte").textContent; zeigeRunde(sitze); document.querySelector(".warte").textContent = w; } else zeigeRunde(sitze);
};
const einladung = (code, dabei) => {
  listenAbo?.(); sitz = null;
  const belegt = dabei.map(p => p.fig), frei = Brett.FIGUREN.map((_, n) => n).filter(n => !belegt.includes(n));
  if (belegt.includes(menue.figs[0])) menue.figs[0] = frei[0];
  modal(`<h1>Quizparty</h1><p>${dabei.length ? `${esc(dabei[0].name)} fordert dich heraus!` : "Du bist eingeladen!"}${dabei.length > 1 ? ` Schon dabei: ${dabei.slice(1).map(p => esc(p.name)).join(", ")}.` : ""} Kein Konto nötig.</p>
    <div class="row" style="--c:${FARBEN[1]}"><div class="fig" id="fig0"></div><label for="name0">Dein Name<input id="name0" maxlength="16" autocomplete="off" value="${esc(menue.namen[0] === "Spieler 1" ? "" : menue.namen[0])}" placeholder="Wie heißt du?"></label></div><div class="dosen" id="dosen0" style="--c:${FARBEN[1]}"></div>
    ${regeln()}<button type="button" class="go" id="mit">Mitspielen</button>`, "menu");
  const sichern = () => merke(localStorage, "qp-menue", menue);
  $("name0").oninput = e => { menue.namen[0] = e.target.value; sichern(); };
  $("name0").onkeydown = e => { if (e.key === "Enter") $("mit").click(); };
  figurWahl(0, () => belegt, sichern);
  $("mit").onclick = () => { $("mit").disabled = true; Netz.setzeDich({ name: (menue.namen[0] || "").trim() === "Spieler 1" ? "Gast" : (menue.namen[0] || "").trim() || "Gast", fig: menue.figs[0] }); };
};
const zeigeNetz = o => {
  o.innerHTML = `<div class="menu" style="display:grid;gap:12px"><button type="button" class="go" id="oeffnen">Einladungslink erstellen</button><p class="note">Ihr könnt zu zweit, zu dritt oder zu viert spielen. Deine Freunde brauchen kein Konto, sie öffnen nur den Link, auch am Handy.</p></div>`;
  $("oeffnen").onclick = async () => {
    $("oeffnen").disabled = true;
    try {
      const code = Netz.eroeffne(), p = spieler(0);
      adresse(code); await Netz.betrete(code, hoerer(code)); Netz.setzeDich(p);
    } catch { if ($("oeffnen")) $("oeffnen").disabled = false; toast("Die Lobby konnte nicht eröffnet werden. Versuch es noch einmal."); }
  };
};

// ---------- Online-Lobby innerhalb von Claude ----------
const zeigeOnline = () => {
  const o = $("online"); if (!o) return;
  if (Netz) return zeigeNetz(o);
  if (dbStand === "laden") return void (o.innerHTML = `<p class="note">Verbindung wird aufgebaut …</p>`);
  if (dbStand !== "da") return void (o.innerHTML = `<p class="note">${dbStand === "lesen" ? "Du kannst hier zuschauen, aber noch nicht mitspielen. Bitte den Besitzer, dich als Bearbeiter einzuladen." : "Online-Duelle sind hier nicht verfügbar. Melde dich bei Claude an und öffne den Link erneut."}</p>`);
  o.innerHTML = `<div class="menu" style="display:grid;gap:12px"><button type="button" class="go" id="oeffnen">Neues Duell eröffnen</button><p class="note" id="lage">Offene Duelle werden gesucht …</p><div class="open" id="liste"></div></div>`;
  $("oeffnen").onclick = async () => {
    $("oeffnen").disabled = true;
    const p = spieler(0), ref = db.collection("duelle").doc();
    try { await ref.set({ status: "offen", at: Date.now(), name: p.name, fig: p.fig }); } catch { $("oeffnen").disabled = false; return toast("Das Duell konnte nicht eröffnet werden."); }
    listenAbo?.(); listenAbo = null;
    sitz = { modus: "online", wartet: true, ich: 0, id: ref.id };
    const m = modal(`<div style="--c:${FARBEN[0]}">${Brett.portrait(p.fig)}</div><h2>Warte auf einen Gegner</h2><p>Dein Duell steht jetzt unter „Online-Duell“ in der Liste. Lass diese Seite offen.</p><button type="button" class="alt" id="abbruch">Abbrechen</button>`, "win");
    m.querySelector("#abbruch").onclick = zumMenue;
    horche(ref.id);
  };
  let geputzt = false;
  listenAbo = db.collection("duelle").onSnapshot(q => {
    if (!$("liste")) return;
    const jetzt = Date.now(), alle = q.docs.map(d => ({ id: d.id, ...d.data() }));
    if (!geputzt && !q.metadata.fromCache) { geputzt = true; alle.filter(d => !(jetzt - d.at < 864e5)).slice(0, 20).forEach(d => ["", "/antworten/p0", "/antworten/p1"].forEach(x => db.doc("duelle/" + d.id + x).delete().catch(() => {}))); }
    const offen = alle.filter(d => d.status === "offen" && jetzt - d.at < 9e5).sort((a, b) => b.at - a.at).slice(0, 20);
    $("lage").textContent = offen.length ? "Oder tritt einem offenen Duell bei:" : "Gerade wartet niemand. Eröffne ein Duell und schick deinem Gegner den Link.";
    $("liste").innerHTML = offen.map((d, i) => `<button type="button" data-i="${i}"><span>${esc(String(d.name).slice(0, 16))}</span><span>Beitreten</span></button>`).join("");
    $("liste").querySelectorAll("button").forEach(b => b.onclick = () => tritBei(offen[+b.dataset.i], b));
  }, () => { if ($("lage")) $("lage").textContent = "Die Liste konnte nicht geladen werden."; });
};
const tritBei = async (d, knopf) => {
  knopf.disabled = true;
  const ref = db.doc("duelle/" + d.id);
  try {
    // Kurze Sperre, damit nicht zwei Leute gleichzeitig demselben Duell beitreten
    const sperre = await ref.acquire({ holder: Math.random().toString(36).slice(2), ttlMs: 8000 });
    const snap = sperre.acquired && await ref.get();
    if (!snap || !snap.exists || snap.data().status !== "offen") return toast("Dieses Duell ist schon vergeben.");
    const wirt = snap.data(), fig = Number.isInteger(wirt.fig) && wirt.fig >= 0 && wirt.fig < Brett.FIGUREN.length ? wirt.fig : 0, ich = spieler(0);
    if (ich.fig === fig) ich.fig = (fig + 1) % Brett.FIGUREN.length;
    const z = neuesSpiel([{ name: String(wirt.name).slice(0, 16), fig }, ich], zufall(2));
    await ref.set({ status: "voll", at: Date.now(), s: z });
    listenAbo?.(); listenAbo = null;
    beginne({ modus: "online", ich: 1, id: d.id }, z);
  } catch { knopf.disabled = false; toast("Beitreten hat nicht geklappt. Versuch es noch einmal."); }
};

// Nach einem Neuladen geht die laufende Partie weiter
const alt = sitz; sitz = null;
const lobby = Netz && new URLSearchParams(location.search).get("lobby")?.toUpperCase();
const altOk = !lobby && !(Netz && alt?.modus === "online") && alt && !alt.wartet && pruefe(alt.s);
if (altOk && alt.modus !== "online") beginne(alt, alt.s); else zeigeMenue();
if (lobby) {
  if (!/^[A-Z0-9]{8}$/.test(lobby)) { adresse(null); hinweis("Der Link ist unvollständig", "Bitte deine Freunde, dir den Link noch einmal zu schicken."); }
  else { modal(`<p class="warte">Lobby wird geöffnet</p>`, "win"); Netz.betrete(lobby, hoerer(lobby)).then(da => da && Netz.setzeDich({ name: spieler(0).name, fig: menue.figs[0] })); }
}
if (!Netz) (async () => {
  try { db = await window.claude?.use("db") ?? null; const u = db && await window.claude.use("user"); dbStand = !db ? "weg" : (u && await u.can("data.write")) === false ? "lesen" : "da"; } catch { dbStand = "weg"; }
  if (db && altOk && alt.modus === "online" && !sitz) beginne(alt, alt.s);
  else if (!sitz && menue.modus === "online") zeigeOnline();
})();
}
