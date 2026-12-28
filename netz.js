// Direkte Verbindung zweier Browser über den Einladungslink (WebRTC mit PeerJS).
// Der Browser des Gastgebers hält die Lobby: bis zu vier Plätze, den Spielstand und die letzten Duellantworten.
// Innerhalb von Claude sind solche Verbindungen gesperrt, dort bleibt Netz leer.
const Netz = window.claude || !window.RTCPeerConnection ? null : (() => {
  const ALPHABET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789", TAG = 864e5, PLAETZE = 4;
  const lies = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
  const merke = (k, v) => { try { v === null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); } catch {} };
  const raumKey = c => "qp-raum-" + c, tokenKey = c => "qp-lobby-" + c;
  try { for (const k of Object.keys(localStorage)) if (/^qp-(raum|lobby)-/.test(k) && !(Date.now() - lies(k)?.at < TAG)) localStorage.removeItem(k); } catch {}

  let code = null, auf = {}, raum = null, wer = null, peer = null, leitung = null, leitungen = [], anrufe = [], umwege = [], umwegUhr = 0, umwegZuerst = false, lausche = null, zuletzt = 0, versuch = 0, uhr = 0, lauf = 0, drin = false, schloss = null, fertig = null;
  const bibliothek = () => fertig ??= new Promise((ja, nein) => { const s = document.createElement("script"); s.src = "peerjs.min.js"; s.onload = ja; s.onerror = () => { fertig = null; nein(new Error("PeerJS")); }; document.head.append(s); });
  const sende = (l, m) => { try { if (l?.open) l.send(JSON.stringify(m)); } catch {} };
  const melde = m => { const a = auf; setTimeout(() => a === auf && a[m.t]?.(m), 0); };
  const spaeter = (f, ms) => { const l = lauf; clearTimeout(uhr); uhr = setTimeout(() => l === lauf && f(), ms); };

  // ---------- Gastgeber: verwaltet die Lobby ----------
  // Platz 0 ist der Gastgeber selbst, jeder Gast hat eine eigene Leitung. Alles läuft über den Gastgeber, er reicht es an die übrigen weiter.
  const sichere = () => merke(raumKey(code), { ...raum, at: Date.now() });
  const da = i => i === 0 || !!leitungen[i]?.open;
  const sitze = () => raum.sitze.map((p, i) => p && { name: p.name, fig: p.fig, da: da(i), weg: !!p.weg });
  const an = (i, m) => i === 0 ? melde(m) : sende(leitungen[i], m);
  const anAlle = (m, ausser = -1) => raum.sitze.forEach((p, i) => p && i !== ausser && an(i, m));
  const zustand = i => ({ t: "raum", ich: i, sitze: sitze(), s: raum.s, antworten: raum.antworten });
  const sitzeNeu = (ausser = -1) => { sichere(); anAlle({ t: "sitze", sitze: sitze() }, ausser); };
  // Solange die Partie nicht läuft, gibt auch ein Gast ohne Verbindung seinen Platz frei
  const freierPlatz = () => { if (raum.s) return -1; const i = [1, 2, 3].slice(0, PLAETZE - 1); return i.find(k => !raum.sitze[k]) ?? i.find(k => !da(k)) ?? -1; };
  const verarbeite = (i, m) => {
    if (m.t === "zug" && m.s && Number.isSafeInteger(m.s.seq)) {
      // Der erste Zug mit einer neuen Nummer gilt; wer zu spät kommt, bekommt den gültigen Stand zurück
      if (!raum.s && i > 0) return;
      if (raum.s && m.s.seq <= raum.s.seq) { if (m.s.n !== raum.s.n) an(i, { t: "zug", s: raum.s }); return; }
      raum.s = m.s; sichere(); anAlle({ t: "zug", s: m.s }, i);
    } else if (m.t === "antwort" && m.d) { raum.antworten[i] = m.d; sichere(); anAlle({ t: "antwort", i, d: m.d }, i); }
    else if (m.t === "weg" && i > 0) {   // wer absichtlich geht, kommt nicht zurück
      if (raum.s) raum.sitze[i].weg = true; else raum.sitze[i] = null;
      leitungen[i] = null; sitzeNeu();
    }
  };
  const empfangeGast = l => {
    const platz = () => leitungen.indexOf(l);
    l.on("open", () => sende(l, { t: "tuer", sitze: sitze(), voll: freierPlatz() < 0, laeuft: !!raum.s }));
    l.on("data", roh => {
      if (typeof roh !== "string" || roh.length > 32000 || !raum) return;
      let m; try { m = JSON.parse(roh); } catch { return; }
      l.zuletzt = Date.now();
      if (m?.t === "ping") return sende(l, { t: "pong" });
      if (m?.t === "hallo" && typeof m.token === "string") {
        let i = raum.sitze.findIndex((p, k) => k > 0 && p && !p.weg && p.token === m.token);
        if (i < 0) {
          i = freierPlatz(); if (i < 0) return sende(l, { t: "voll", laeuft: !!raum.s });
          raum.sitze[i] = { token: m.token, name: String(m.name ?? "").trim().slice(0, 16) || "Gast", fig: Number.isInteger(m.fig) && m.fig >= 0 && m.fig < Brett.FIGUREN.length ? m.fig : 0 };
        }
        const alt = leitungen[i]; leitungen[i] = l;
        if (alt && alt !== l) { sende(alt, { t: "ersetzt" }); setTimeout(() => alt.close(), 500); }
        sende(l, zustand(i)); return sitzeNeu(i);
      }
      if (platz() > 0 && m && typeof m === "object") verarbeite(platz(), m);
    });
    const weg = () => { const i = platz(); if (i > 0) { leitungen[i] = null; if (raum) sitzeNeu(); } };
    l.on("close", weg); l.on("error", weg);
  };

  // ---------- Gast: verbindet sich mit dem Gastgeber ----------
  // Zuerst wird direkt angerufen. Klappt das nicht bald, kommt der Umweg über einen Vermittler dazu. Die erste offene Leitung gewinnt.
  const hoere = l => {
    anrufe.push(l);
    l.on("open", () => {
      if (leitung?.open || !anrufe.includes(l)) return l.close();
      leitung = l; umwegZuerst = umwege.includes(l); clearTimeout(uhr); clearTimeout(umwegUhr);
      const rest = anrufe.filter(x => x !== l); anrufe = [l]; rest.forEach(x => x.close());
      versuch = 0; zuletzt = Date.now(); auf.verbunden?.(true); if (wer) hallo();
    });
    l.on("data", roh => {
      if (l !== leitung) return;
      zuletzt = Date.now(); let m; try { m = JSON.parse(roh); } catch { return; }
      if (m.t === "pong") return;
      if (m.t === "ersetzt") return beende("ersetzt");
      if (m.t === "schluss") return beende("weg");
      if (m.t === "tuer" && wer) return;
      if (m.t === "raum") drin = true;
      auf[m.t]?.(m);
    });
    const weg = () => { if (l === leitung) return nochmal(); if (!anrufe.includes(l)) return; anrufe = anrufe.filter(x => x !== l); if (!umwege.includes(l)) nimmUmweg(); };
    l.on("close", weg); l.on("error", weg);
  };
  const nimmUmweg = () => { clearTimeout(umwegUhr); if (!Umweg || raum || !code || leitung?.open || umwege.length) return; umwege = Umweg.gast(code); umwege.forEach(hoere); };
  const planeUmweg = () => { clearTimeout(umwegUhr); if (!raum) umwegUhr = setTimeout(nimmUmweg, umwegZuerst ? 0 : 5000); };
  const legeAuf = () => { clearTimeout(umwegUhr); const alt = [...anrufe, leitung]; anrufe = []; umwege = []; leitung = null; alt.forEach(l => l?.close()); };
  const rufeAn = () => {
    if (!peer?.open || leitung?.open) return;
    zuletzt = Date.now(); spaeter(nochmal, 16000);
    hoere(peer.connect("quizparty-" + code, { reliable: true, serialization: "json" }));
  };
  const nochmal = () => {
    legeAuf(); drin = false; versuch++;
    auf.verbunden?.(false, versuch); planeUmweg(); spaeter(() => peer?.open ? rufeAn() : starte(), Math.min(5000, 800 * versuch));
  };
  const hallo = () => sende(leitung, { t: "hallo", ...wer });
  const beende = grund => { const a = auf; api.verlasse(true); a.ende?.(grund); };

  // ---------- Vermittlung ----------
  // Eigene Liste, weil die TURN-Server aus der PeerJS-Vorgabe nicht mehr antworten. Für schwierige Netze gibt es stattdessen den Umweg.
  const PEER = { debug: 0, config: { iceServers: [{ urls: "stun:stun.l.google.com:19302" }, { urls: "stun:stun.cloudflare.com:3478" }] } };
  const starte = async () => {
    const l = lauf;
    try { await bibliothek(); } catch { if (l === lauf && !leitung?.open) { auf.verbunden?.(false, ++versuch); spaeter(starte, 3000); } return; }
    if (l !== lauf) return;
    const alt = peer; peer = null; alt?.destroy();
    const p = peer = raum ? new Peer("quizparty-" + code, PEER) : new Peer(PEER);
    p.on("open", () => { if (p !== peer) return; if (raum) { versuch = 0; auf.bereit?.(); } else rufeAn(); });
    p.on("connection", c => { if (p === peer && raum) empfangeGast(c); });
    p.on("disconnected", () => p === peer && !p.destroyed && spaeter(() => p === peer && !p.destroyed && p.disconnected && p.reconnect(), 1500));
    p.on("error", e => {
      if (p !== peer) return;
      if (e.type === "peer-unavailable") { if (leitung?.open) return; nimmUmweg(); auf.verbunden?.(false, versuch + 1); return spaeter(nochmal, 7000); }   // Gastgeber gerade nicht erreichbar
      if (leitung?.open) return;                             // Die direkte Leitung lebt auch ohne Vermittlung weiter
      if (["unavailable-id", "network", "server-error", "socket-error", "socket-closed", "ssl-unavailable"].includes(e.type)) { auf.verbunden?.(false, ++versuch); spaeter(starte, Math.min(8000, 1200 * versuch)); }
    });
  };
  const pruefe = () => {
    if (!code) return;
    if (peer?.disconnected && !peer.destroyed) try { peer.reconnect(); } catch {}
    if (raum) { leitungen.forEach(l => l && Date.now() - (l.zuletzt || 0) > 14000 && l.close()); return; }
    if (!leitung?.open) return;
    if (Date.now() - zuletzt > 14000) nochmal(); else sende(leitung, { t: "ping" });
  };
  setInterval(pruefe, 4000);
  // Nach dem Entsperren des Handys sofort nachsehen, aber dem Gegenüber erst Zeit für ein Lebenszeichen geben
  document.addEventListener("visibilitychange", () => { if (document.hidden) return; zuletzt = Math.max(zuletzt, Date.now() - 8000); leitungen.forEach(l => { if (l) l.zuletzt = Math.max(l.zuletzt || 0, Date.now() - 8000); }); pruefe(); });

  // Nur ein Fenster darf Gastgeber einer Lobby sein; ein zweites im selben Browser spielt als Gast mit
  const sperre = name => !navigator.locks ? Promise.resolve(() => {}) : new Promise(ja => navigator.locks.request(name, { ifAvailable: true }, l => l ? new Promise(frei => ja(frei)) : void ja(null)).catch(() => ja(() => {})));

  const api = {
    eroeffne() {
      const c = Array.from(crypto.getRandomValues(new Uint32Array(8)), n => ALPHABET[n % ALPHABET.length]).join("");
      merke(raumKey(c), { sitze: Array(PLAETZE).fill(null), s: null, antworten: [], at: Date.now() });
      return c;
    },
    // Liefert true, wenn dieser Browser in der Lobby schon einen Platz hat
    async betrete(c, hoerer) {
      api.verlasse(true); code = c; auf = hoerer; const l = lauf, r = lies(raumKey(c));
      const frei = r?.sitze && await sperre(raumKey(c));
      if (l !== lauf) { frei?.(); return false; }
      if (frei) { schloss = frei; raum = r; } else if (r) auf.selberBrowser?.();
      if (raum) lausche = Umweg?.wirt(code, empfangeGast); else planeUmweg();
      starte();
      return frei ? !!raum.sitze[0] : !!lies(tokenKey(c));
    },
    setzeDich(p) {
      if (raum) { raum.sitze[0] ??= { token: "wirt", ...p }; sichere(); return melde(zustand(0)); }
      const token = lies(tokenKey(code))?.token || Array.from(crypto.getRandomValues(new Uint32Array(4)), n => n.toString(36)).join("-");
      merke(tokenKey(code), { token, at: Date.now() }); wer = { token, ...p }; hallo();
    },
    // Nur der Gastgeber: startet mit allen, die gerade verbunden sind. bau(plaetze) liefert den ersten Spielstand.
    los(bau) {
      const dabei = raum ? raum.sitze.map((_, i) => i).filter(i => raum.sitze[i] && da(i)) : [];
      if (dabei.length < 2) return false;
      leitungen.forEach((l, i) => l && !dabei.includes(i) && l.close());
      raum.sitze = dabei.map(i => raum.sitze[i]); leitungen = dabei.map(i => leitungen[i] ?? null); raum.antworten = []; raum.s = bau(sitze()); sichere();
      raum.sitze.forEach((_, i) => an(i, zustand(i)));
      return true;
    },
    // Absichtlich gehen: den anderen Bescheid geben und kurz warten, bis die Nachricht raus ist
    geh() {
      if (raum) raum.sitze.forEach((p, i) => p && i > 0 && an(i, { t: "schluss" })); else if (drin) sende(leitung, { t: "weg" });
      auf = {}; const l = lauf; setTimeout(() => l === lauf && api.verlasse(), 400);
    },
    PLAETZE,
    verbunden: () => !!raum || drin,
    zug: s => raum ? verarbeite(0, { t: "zug", s: structuredClone(s) }) : drin && sende(leitung, { t: "zug", s }),
    antwort: d => raum ? verarbeite(0, { t: "antwort", d }) : drin && sende(leitung, { t: "antwort", d }),
    verlasse(behalten) {
      lauf++; clearTimeout(uhr); if (code && !behalten) { if (raum) merke(raumKey(code), null); merke(tokenKey(code), null); }
      legeAuf(); lausche?.(); lausche = null; umwegZuerst = false;
      const p = peer; peer = leitung = raum = wer = code = null; leitungen = []; auf = {}; drin = false; versuch = 0; p?.destroy(); schloss?.(); schloss = null;
    },
    link: c => `${location.origin}${location.pathname}?lobby=${c}`,
  };
  return api;
})();
