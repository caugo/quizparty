// Direct connection between browsers through the invitation link (WebRTC with PeerJS).
// The host's browser keeps the lobby: up to four seats, the game state and the latest duel answers.
const Net = !window.RTCPeerConnection ? null : (() => {
  const ALPHABET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789", DAY = 864e5, SEATS = 4;
  const readStore = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
  const writeStore = (k, v) => { try { v === null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); } catch {} };
  const roomKey = c => "qp-room-" + c, tokenKey = c => "qp-seat-" + c;
  try { for (const k of Object.keys(localStorage)) if (/^qp-(raum|lobby)-/.test(k) && !(Date.now() - readStore(k)?.at < DAY)) localStorage.removeItem(k); } catch {}

  let code = null, handlers = {}, room = null, myself = null, peer = null, line = null, lines = [], calls = [], relayCalls = [], relayTimer = 0, relayFirst = false, stopHosting = null, lastSeen = 0, attempt = 0, retryTimer = 0, run = 0, joined = false, releaseLock = null, libraryReady = null;
  const loadLibrary = () => libraryReady ??= new Promise((resolve, reject) => { const s = document.createElement("script"); s.src = "peerjs.min.js"; s.onload = resolve; s.onerror = () => { libraryReady = null; reject(new Error("PeerJS")); }; document.head.append(s); });
  const post = (l, m) => { try { if (l?.open) l.send(JSON.stringify(m)); } catch {} };
  const emit = m => { const a = handlers; setTimeout(() => a === handlers && a[m.t]?.(m), 0); };
  const later = (f, ms) => { const l = run; clearTimeout(retryTimer); retryTimer = setTimeout(() => l === run && f(), ms); };

  // ---------- Host: runs the lobby ----------
  // Seat 0 is the host, every guest has a line of its own. Everything goes through the host, who passes it on to the others.
  const persist = () => writeStore(roomKey(code), { ...room, at: Date.now() });
  const isOnline = i => i === 0 || !!lines[i]?.open;
  const seats = () => room.seats.map((p, i) => p && { name: p.name, fig: p.fig, online: isOnline(i), gone: !!p.gone });
  const sendTo = (i, m) => i === 0 ? emit(m) : post(lines[i], m);
  const sendAll = (m, except = -1) => room.seats.forEach((p, i) => p && i !== except && sendTo(i, m));
  const snapshot = i => ({ t: "room", me: i, seats: seats(), s: room.s, answers: room.answers });
  const updateSeats = (except = -1) => { persist(); sendAll({ t: "seats", seats: seats() }, except); };
  // Before the game starts, a guest without a connection gives up the seat
  const freeSeat = () => { if (room.s) return -1; const i = [1, 2, 3].slice(0, SEATS - 1); return i.find(k => !room.seats[k]) ?? i.find(k => !isOnline(k)) ?? -1; };
  const handle = (i, m) => {
    if (m.t === "state" && m.s && Number.isSafeInteger(m.s.seq)) {
      // The first move with a new number counts; whoever is late gets the valid state back
      if (!room.s && i > 0) return;
      if (room.s && m.s.seq <= room.s.seq) { if (m.s.n !== room.s.n) sendTo(i, { t: "state", s: room.s }); return; }
      room.s = m.s; persist(); sendAll({ t: "state", s: m.s }, i);
    } else if (m.t === "answer" && m.d) { room.answers[i] = m.d; persist(); sendAll({ t: "answer", i, d: m.d }, i); }
    else if (m.t === "gone" && i > 0) {   // whoever leaves on purpose does not come back
      if (room.s) room.seats[i].gone = true; else room.seats[i] = null;
      lines[i] = null; updateSeats();
    }
  };
  const acceptGuest = l => {
    const seatOf = () => lines.indexOf(l);
    l.on("open", () => post(l, { t: "door", seats: seats(), full: freeSeat() < 0, running: !!room.s }));
    l.on("data", raw => {
      if (typeof raw !== "string" || raw.length > 32000 || !room) return;
      let m; try { m = JSON.parse(raw); } catch { return; }
      l.lastSeen = Date.now();
      if (m?.t === "ping") return post(l, { t: "pong" });
      if (m?.t === "hello" && typeof m.token === "string") {
        let i = room.seats.findIndex((p, k) => k > 0 && p && !p.gone && p.token === m.token);
        if (i < 0) {
          i = freeSeat(); if (i < 0) return post(l, { t: "full", running: !!room.s });
          room.seats[i] = { token: m.token, name: String(m.name ?? "").trim().slice(0, 16) || "Gast", fig: Number.isInteger(m.fig) && m.fig >= 0 && m.fig < Board.FIGURES.length ? m.fig : 0 };
        }
        const before = lines[i]; lines[i] = l;
        if (before && before !== l) { post(before, { t: "replaced" }); setTimeout(() => before.close(), 500); }
        post(l, snapshot(i)); return updateSeats(i);
      }
      if (seatOf() > 0 && m && typeof m === "object") handle(seatOf(), m);
    });
    const onGone = () => { const i = seatOf(); if (i > 0) { lines[i] = null; if (room) updateSeats(); } };
    l.on("close", onGone); l.on("error", onGone);
  };

  // ---------- Guest: connects to the host ----------
  // Try a direct call first. If that does not work soon, the relay joins in. The first open line wins.
  const listen = l => {
    calls.push(l);
    l.on("open", () => {
      if (line?.open || !calls.includes(l)) return l.close();
      line = l; relayFirst = relayCalls.includes(l); clearTimeout(retryTimer); clearTimeout(relayTimer);
      const rest = calls.filter(x => x !== l); calls = [l]; rest.forEach(x => x.close());
      attempt = 0; lastSeen = Date.now(); handlers.connected?.(true); if (myself) hello();
    });
    l.on("data", raw => {
      if (l !== line) return;
      lastSeen = Date.now(); let m; try { m = JSON.parse(raw); } catch { return; }
      if (m.t === "pong") return;
      if (m.t === "replaced") return finish("replaced");
      if (m.t === "closed") return finish("gone");
      if (m.t === "door" && myself) return;
      if (m.t === "room") joined = true;
      handlers[m.t]?.(m);
    });
    const onGone = () => { if (l === line) return retry(); if (!calls.includes(l)) return; calls = calls.filter(x => x !== l); if (!relayCalls.includes(l)) useRelay(); };
    l.on("close", onGone); l.on("error", onGone);
  };
  const useRelay = () => { clearTimeout(relayTimer); if (!Relay || room || !code || line?.open || relayCalls.length) return; relayCalls = Relay.guest(code); relayCalls.forEach(listen); };
  const planRelay = () => { clearTimeout(relayTimer); if (!room) relayTimer = setTimeout(useRelay, relayFirst ? 0 : 5000); };
  const hangUp = () => { clearTimeout(relayTimer); const before = [...calls, line]; calls = []; relayCalls = []; line = null; before.forEach(l => l?.close()); };
  const callHost = () => {
    if (!peer?.open || line?.open) return;
    lastSeen = Date.now(); later(retry, 16000);
    listen(peer.connect("quizparty2-" + code, { reliable: true, serialization: "json" }));
  };
  const retry = () => {
    hangUp(); joined = false; attempt++;
    handlers.connected?.(false, attempt); planRelay(); later(() => peer?.open ? callHost() : start(), Math.min(5000, 800 * attempt));
  };
  const hello = () => post(line, { t: "hello", ...myself });
  const finish = reason => { const a = handlers; api.abandon(true); a.end?.(reason); };

  // ---------- Signaling ----------
  // Own list, because the TURN servers from the PeerJS defaults no longer answer. The relay covers difficult networks instead.
  const PEER = { debug: 0, config: { iceServers: [{ urls: "stun:stun.l.google.com:19302" }, { urls: "stun:stun.cloudflare.com:3478" }] } };
  const start = async () => {
    const l = run;
    try { await loadLibrary(); } catch { if (l === run && !line?.open) { handlers.connected?.(false, ++attempt); later(start, 3000); } return; }
    if (l !== run) return;
    const before = peer; peer = null; before?.destroy();
    const p = peer = room ? new Peer("quizparty2-" + code, PEER) : new Peer(PEER);
    p.on("open", () => { if (p !== peer) return; if (room) { attempt = 0; handlers.ready?.(); } else callHost(); });
    p.on("connection", c => { if (p === peer && room) acceptGuest(c); });
    p.on("disconnected", () => p === peer && !p.destroyed && later(() => p === peer && !p.destroyed && p.disconnected && p.reconnect(), 1500));
    p.on("error", e => {
      if (p !== peer) return;
      if (e.type === "peer-unavailable") { if (line?.open) return; useRelay(); handlers.connected?.(false, attempt + 1); return later(retry, 7000); }   // host cannot be reached right now
      if (line?.open) return;                             // the direct line works without signaling
      if (["unavailable-id", "network", "server-error", "socket-error", "socket-closed", "ssl-unavailable"].includes(e.type)) { handlers.connected?.(false, ++attempt); later(start, Math.min(8000, 1200 * attempt)); }
    });
  };
  const checkHealth = () => {
    if (!code) return;
    if (peer?.disconnected && !peer.destroyed) try { peer.reconnect(); } catch {}
    if (room) { lines.forEach(l => l && Date.now() - (l.lastSeen || 0) > 14000 && l.close()); return; }
    if (!line?.open) return;
    if (Date.now() - lastSeen > 14000) retry(); else post(line, { t: "ping" });
  };
  setInterval(checkHealth, 4000);
  // Check right after the phone is unlocked, but give the other side time for a sign of life first
  document.addEventListener("visibilitychange", () => { if (document.hidden) return; lastSeen = Math.max(lastSeen, Date.now() - 8000); lines.forEach(l => { if (l) l.lastSeen = Math.max(l.lastSeen || 0, Date.now() - 8000); }); checkHealth(); });

  // Only one window can host a lobby; a second one in the same browser plays as a guest
  const lock = name => !navigator.locks ? Promise.resolve(() => {}) : new Promise(resolve => navigator.locks.request(name, { ifAvailable: true }, l => l ? new Promise(free => resolve(free)) : void resolve(null)).catch(() => resolve(() => {})));

  const api = {
    create() {
      const c = Array.from(crypto.getRandomValues(new Uint32Array(8)), n => ALPHABET[n % ALPHABET.length]).join("");
      writeStore(roomKey(c), { seats: Array(SEATS).fill(null), s: null, answers: [], at: Date.now() });
      return c;
    },
    // Returns true if this browser already has a seat in the lobby
    async enter(c, lobbyHandlers) {
      api.abandon(true); code = c; handlers = lobbyHandlers; const l = run, r = readStore(roomKey(c));
      const free = r?.seats && await lock(roomKey(c));
      if (l !== run) { free?.(); return false; }
      if (free) { releaseLock = free; room = r; } else if (r) handlers.sameBrowser?.();
      if (room) stopHosting = Relay?.host(code, acceptGuest); else planRelay();
      start();
      return free ? !!room.seats[0] : !!readStore(tokenKey(c));
    },
    takeSeat(p) {
      if (room) { room.seats[0] ??= { token: "host", ...p }; persist(); return emit(snapshot(0)); }
      const token = readStore(tokenKey(code))?.token || Array.from(crypto.getRandomValues(new Uint32Array(4)), n => n.toString(36)).join("-");
      writeStore(tokenKey(code), { token, at: Date.now() }); myself = { token, ...p }; hello();
    },
    // Host only: starts with everybody who is connected right now. build(seats) returns the first game state.
    begin(build) {
      const present = room ? room.seats.map((_, i) => i).filter(i => room.seats[i] && isOnline(i)) : [];
      if (present.length < 2) return false;
      lines.forEach((l, i) => l && !present.includes(i) && l.close());
      room.seats = present.map(i => room.seats[i]); lines = present.map(i => lines[i] ?? null); room.answers = []; room.s = build(seats()); persist();
      room.seats.forEach((_, i) => sendTo(i, snapshot(i)));
      return true;
    },
    // Leave on purpose: tell the others and wait a moment until the message is out
    leave() {
      if (room) room.seats.forEach((p, i) => p && i > 0 && sendTo(i, { t: "closed" })); else if (joined) post(line, { t: "gone" });
      handlers = {}; const l = run; setTimeout(() => l === run && api.abandon(), 400);
    },
    SEATS,
    connected: () => !!room || joined,
    state: s => room ? handle(0, { t: "state", s: structuredClone(s) }) : joined && post(line, { t: "state", s }),
    answer: d => room ? handle(0, { t: "answer", d }) : joined && post(line, { t: "answer", d }),
    abandon(keep) {
      run++; clearTimeout(retryTimer); if (code && !keep) { if (room) writeStore(roomKey(code), null); writeStore(tokenKey(code), null); }
      hangUp(); stopHosting?.(); stopHosting = null; relayFirst = false;
      const p = peer; peer = line = room = myself = code = null; lines = []; handlers = {}; joined = false; attempt = 0; p?.destroy(); releaseLock?.(); releaseLock = null;
    },
    link: c => `${location.origin}${location.pathname}?lobby=${c}`,
  };
  return api;
})();
