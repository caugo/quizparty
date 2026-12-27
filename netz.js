// Direkte Verbindung zweier Browser über den Einladungslink (WebRTC mit PeerJS).
// Der Browser des Gastgebers hält die Lobby: zwei Plätze, den Spielstand und die letzten Duellantworten.
// Innerhalb von Claude sind solche Verbindungen gesperrt, dort bleibt Netz leer.
const Netz = window.claude || !window.RTCPeerConnection ? null : (() => {
  const ALPHABET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789", TAG = 864e5;
  const lies = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
  const merke = (k, v) => { try { v === null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); } catch {} };
  const raumKey = c => "qp-raum-" + c, tokenKey = c => "qp-lobby-" + c;
  try { for (const k of Object.keys(localStorage)) if (/^qp-(raum|lobby)-/.test(k) && !(Date.now() - lies(k)?.at < TAG)) localStorage.removeItem(k); } catch {}

  let code = null, auf = {}, raum = null, wer = null, peer = null, leitung = null, zuletzt = 0, versuch = 0, uhr = 0, lauf = 0, drin = false, schloss = null, fertig = null;
  const bibliothek = () => fertig ??= new Promise((ja, nein) => { const s = document.createElement("script"); s.src = "peerjs.min.js"; s.onload = ja; s.onerror = () => { fertig = null; nein(new Error("PeerJS")); }; document.head.append(s); });
  const sende = (l, m) => { try { if (l?.open) l.send(JSON.stringify(m)); } catch {} };
  const melde = m => { const a = auf; setTimeout(() => a === auf && a[m.t]?.(m), 0); };
  const spaeter = (f, ms) => { const l = lauf; clearTimeout(uhr); uhr = setTimeout(() => l === lauf && f(), ms); };

  // ---------- Gastgeber: verwaltet die Lobby ----------
  const sichere = () => merke(raumKey(code), { ...raum, at: Date.now() });
  const gastDa = () => !!leitung?.open && leitung.platz === 1;
  const sitze = () => raum.sitze.map((p, i) => p && { name: p.name, fig: p.fig, da: i === 0 || gastDa() });
  const an = (i, m) => i === 0 ? melde(m) : gastDa() && sende(leitung, m);
  const zustand = i => ({ t: "raum", ich: i, sitze: sitze(), s: raum.s, antwort: raum.antworten[1 - i] });
  const verarbeite = (i, m) => {
    if (m.t === "zug" && m.s && Number.isSafeInteger(m.s.seq)) {
      // Der erste Zug mit einer neuen Nummer gilt; wer zu spät kommt, bekommt den gültigen Stand zurück
      if (raum.s && m.s.seq <= raum.s.seq) { if (m.s.n !== raum.s.n) an(i, { t: "zug", s: raum.s }); return; }
      raum.s = m.s; sichere(); an(1 - i, { t: "zug", s: m.s });
    } else if (m.t === "antwort" && m.d) { raum.antworten[i] = m.d; sichere(); an(1 - i, { t: "antwort", d: m.d }); }
  };
  const empfangeGast = l => {
    l.on("open", () => sende(l, { t: "tuer", sitze: sitze(), voll: raum.sitze.every(Boolean) }));
    l.on("data", roh => {
      if (typeof roh !== "string" || roh.length > 32000 || !raum) return;
      let m; try { m = JSON.parse(roh); } catch { return; }
      l.zuletzt = Date.now();
      if (m?.t === "ping") return sende(l, { t: "pong" });
      if (m?.t === "hallo" && typeof m.token === "string") {
        const platz = raum.sitze[1];
        if (platz && platz.token !== m.token) return sende(l, { t: "voll" });
        if (!platz) raum.sitze[1] = { token: m.token, name: String(m.name ?? "").trim().slice(0, 16) || "Gast", fig: Number.isInteger(m.fig) && m.fig >= 0 && m.fig < Brett.FIGUREN.length ? m.fig : 0 };
        const alt = leitung; leitung = l; l.platz = 1; sichere();
        if (alt && alt !== l) { sende(alt, { t: "ersetzt" }); setTimeout(() => alt.close(), 500); }
        sende(l, zustand(1)); return melde({ t: "sitze", sitze: sitze() });
      }
      if (l === leitung && m && typeof m === "object") verarbeite(1, m);
    });
    const weg = () => { if (l === leitung) { leitung = null; if (raum) melde({ t: "sitze", sitze: sitze() }); } };
    l.on("close", weg); l.on("error", weg);
  };

  // ---------- Gast: verbindet sich mit dem Gastgeber ----------
  const rufeAn = () => {
    if (!peer?.open || leitung?.open) return;
    leitung?.close();
    const l = leitung = peer.connect("quizparty-" + code, { reliable: true, serialization: "json" });
    zuletzt = Date.now(); spaeter(nochmal, 12000);
    l.on("open", () => { if (l !== leitung) return; clearTimeout(uhr); versuch = 0; zuletzt = Date.now(); auf.verbunden?.(true); if (wer) hallo(); });
    l.on("data", roh => {
      if (l !== leitung) return;
      zuletzt = Date.now(); let m; try { m = JSON.parse(roh); } catch { return; }
      if (m.t === "pong") return;
      if (m.t === "ersetzt") return beende("ersetzt");
      if (m.t === "tuer" && wer) return;
      if (m.t === "raum") drin = true;
      auf[m.t]?.(m);
    });
    l.on("close", () => l === leitung && nochmal()); l.on("error", () => l === leitung && nochmal());
  };
  const nochmal = () => {
    const alt = leitung; leitung = null; drin = false; alt?.close(); versuch++;
    auf.verbunden?.(false, versuch); spaeter(() => peer?.open ? rufeAn() : starte(), Math.min(5000, 800 * versuch));
  };
  const hallo = () => sende(leitung, { t: "hallo", ...wer });
  const beende = grund => { const a = auf; api.verlasse(true); a.ende?.(grund); };

  // ---------- Vermittlung ----------
  const starte = async () => {
    const l = lauf;
    try { await bibliothek(); } catch { if (l === lauf) { auf.verbunden?.(false, ++versuch); spaeter(starte, 3000); } return; }
    if (l !== lauf) return;
    const alt = peer; peer = null; alt?.destroy();
    const p = peer = raum ? new Peer("quizparty-" + code, { debug: 0 }) : new Peer({ debug: 0 });
    p.on("open", () => { if (p !== peer) return; if (raum) { versuch = 0; auf.bereit?.(); } else rufeAn(); });
    p.on("connection", c => { if (p === peer && raum) empfangeGast(c); });
    p.on("disconnected", () => p === peer && !p.destroyed && spaeter(() => p === peer && !p.destroyed && p.disconnected && p.reconnect(), 1500));
    p.on("error", e => {
      if (p !== peer) return;
      if (e.type === "peer-unavailable") return nochmal();   // Gastgeber gerade nicht erreichbar
      if (leitung?.open) return;                             // Die direkte Leitung lebt auch ohne Vermittlung weiter
      if (["unavailable-id", "network", "server-error", "socket-error", "socket-closed", "ssl-unavailable"].includes(e.type)) { auf.verbunden?.(false, ++versuch); spaeter(starte, Math.min(8000, 1200 * versuch)); }
    });
  };
  const pruefe = () => {
    if (!code || !peer) return;
    if (peer.disconnected && !peer.destroyed) try { peer.reconnect(); } catch {}
    if (raum) { if (leitung && Date.now() - (leitung.zuletzt || 0) > 14000) leitung.close(); return; }
    if (!leitung?.open) return;
    if (Date.now() - zuletzt > 14000) nochmal(); else sende(leitung, { t: "ping" });
  };
  setInterval(pruefe, 4000);
  // Nach dem Entsperren des Handys sofort nachsehen, aber dem Gegenüber erst Zeit für ein Lebenszeichen geben
  document.addEventListener("visibilitychange", () => { if (document.hidden) return; zuletzt = Math.max(zuletzt, Date.now() - 8000); if (leitung?.zuletzt) leitung.zuletzt = Math.max(leitung.zuletzt, Date.now() - 8000); pruefe(); });

  // Nur ein Fenster darf Gastgeber einer Lobby sein; ein zweites im selben Browser spielt als Gast mit
  const sperre = name => !navigator.locks ? Promise.resolve(() => {}) : new Promise(ja => navigator.locks.request(name, { ifAvailable: true }, l => l ? new Promise(frei => ja(frei)) : void ja(null)).catch(() => ja(() => {})));

  const api = {
    eroeffne() {
      const c = Array.from(crypto.getRandomValues(new Uint32Array(8)), n => ALPHABET[n % ALPHABET.length]).join("");
      merke(raumKey(c), { sitze: [null, null], s: null, antworten: [null, null], at: Date.now() });
      return c;
    },
    // Liefert true, wenn dieser Browser in der Lobby schon einen Platz hat
    async betrete(c, hoerer) {
      api.verlasse(true); code = c; auf = hoerer; const l = lauf, r = lies(raumKey(c));
      const frei = r?.sitze && await sperre(raumKey(c));
      if (l !== lauf) { frei?.(); return false; }
      if (frei) { schloss = frei; raum = r; } else if (r) auf.selberBrowser?.();
      starte();
      return frei ? !!raum.sitze[0] : !!lies(tokenKey(c));
    },
    setzeDich(p) {
      if (raum) { raum.sitze[0] ??= { token: "wirt", ...p }; sichere(); return melde(zustand(0)); }
      const token = lies(tokenKey(code))?.token || Array.from(crypto.getRandomValues(new Uint32Array(4)), n => n.toString(36)).join("-");
      merke(tokenKey(code), { token, at: Date.now() }); wer = { token, ...p }; hallo();
    },
    zug: s => raum ? verarbeite(0, { t: "zug", s: structuredClone(s) }) : drin && sende(leitung, { t: "zug", s }),
    antwort: d => raum ? verarbeite(0, { t: "antwort", d }) : drin && sende(leitung, { t: "antwort", d }),
    verlasse(behalten) {
      lauf++; clearTimeout(uhr); if (code && !behalten) { if (raum) merke(raumKey(code), null); merke(tokenKey(code), null); }
      const p = peer; peer = leitung = raum = wer = code = null; auf = {}; drin = false; versuch = 0; p?.destroy(); schloss?.(); schloss = null;
    },
    link: c => `${location.origin}${location.pathname}?lobby=${c}`,
  };
  return api;
})();
