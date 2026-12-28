// Ersatzweg, wenn zwei Browser keine direkte Verbindung hinbekommen (VPN, Firewall, manche Mobilfunknetze).
// Die Nachrichten laufen dann verschlüsselt über einen öffentlichen MQTT-Vermittler. Der Schlüssel entsteht aus dem Lobby-Code,
// den nur kennt, wer den Einladungslink hat. Jede Leitung verhält sich wie eine PeerJS-Verbindung: open, send, close, on.
const Umweg = window.claude || !window.WebSocket || !window.crypto?.subtle ? null : (() => {
  const VERMITTLER = ["wss://broker.emqx.io:8084/mqtt", "wss://broker.hivemq.com:8884/mqtt"];
  const roh = new TextEncoder(), text = new TextDecoder(), kennung = () => Array.from(crypto.getRandomValues(new Uint8Array(9)), n => n.toString(36).padStart(2, "0")).join("");

  // Aus dem Lobby-Code werden der Name des Kanals und der Schlüssel abgeleitet
  const geheim = async code => {
    const k = await crypto.subtle.importKey("raw", roh.encode(code), "PBKDF2", false, ["deriveBits"]);
    const b = new Uint8Array(await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: roh.encode("quizparty"), iterations: 200000 }, k, 384));
    return { kanal: "quizparty/" + Array.from(b.slice(0, 16), n => n.toString(16).padStart(2, "0")).join(""), key: await crypto.subtle.importKey("raw", b.slice(16), "AES-GCM", false, ["encrypt", "decrypt"]) };
  };
  const zu = async (key, m) => { const iv = crypto.getRandomValues(new Uint8Array(12)), c = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, roh.encode(JSON.stringify(m)))), aus = new Uint8Array(12 + c.length); aus.set(iv); aus.set(c, 12); return aus; };
  const auf = async (key, b) => JSON.parse(text.decode(await crypto.subtle.decrypt({ name: "AES-GCM", iv: b.slice(0, 12) }, key, b.slice(12))));

  // ---------- Das Nötigste von MQTT 3.1.1: anmelden, einen Kanal abonnieren, senden, wach bleiben ----------
  const wort = s => { const b = roh.encode(s); return [b.length >> 8, b.length & 255, ...b]; };
  const paket = (kopf, teile) => { const laenge = []; let n = teile.length; do { laenge.push(n % 128 | (n > 127 ? 128 : 0)); n = Math.floor(n / 128); } while (n); return Uint8Array.from([kopf, ...laenge, ...teile]); };
  const verbinde = (url, { key, kanal }, hin) => {   // hin.bereit(), hin.nachricht(m), hin.aus()
    const ws = new WebSocket(url, "mqtt"); ws.binaryType = "arraybuffer";
    let puffer = new Uint8Array(0), ende = false, rein = Promise.resolve(), raus = Promise.resolve();
    const schluss = () => { if (ende) return; ende = true; clearInterval(wach); clearTimeout(frist); try { ws.close(); } catch {} hin.aus(); };
    const wach = setInterval(() => ws.readyState === 1 && ws.send(Uint8Array.of(0xc0, 0)), 25000), frist = setTimeout(schluss, 10000);
    ws.onopen = () => ws.send(paket(0x10, [...wort("MQTT"), 4, 2, 0, 60, ...wort("qp" + kennung())]));
    ws.onclose = ws.onerror = schluss;
    ws.onmessage = e => {
      const neu = new Uint8Array(puffer.length + e.data.byteLength); neu.set(puffer); neu.set(new Uint8Array(e.data), puffer.length); puffer = neu;
      for (;;) {
        let n = 0, i = 1, mal = 1;
        do { if (i >= puffer.length) return; n += (puffer[i] & 127) * mal; mal *= 128; } while (puffer[i++] & 128);
        if (puffer.length < i + n) return;
        const art = puffer[0] >> 4, b = puffer.slice(i, i + n); puffer = puffer.slice(i + n);
        if (art === 2) { if (b[1]) return schluss(); ws.send(paket(0x82, [0, 1, ...wort(kanal), 0])); }
        else if (art === 9) { if (b[2] === 128) return schluss(); clearTimeout(frist); hin.bereit(); }
        else if (art === 3) { const inhalt = b.slice(2 + (b[0] << 8 | b[1])); rein = rein.then(async () => { let m; try { m = await auf(key, inhalt); } catch { return; } if (!ende) hin.nachricht(m); }); }
      }
    };
    return { sende: (ziel, m) => { raus = raus.then(async () => { const c = await zu(key, m); if (!ende && ws.readyState === 1) ws.send(paket(0x30, [...wort(ziel), ...c])); }); return raus; }, schliesse: () => raus.then(schluss) };
  };

  // ---------- Leitung zwischen Gast und Gastgeber. Fehlt eine Nachricht, wird sie geschlossen und neu aufgebaut ----------
  const leitung = (raus, weg) => {
    const h = {}, melde = (n, x) => h[n]?.forEach(f => f(x)); let hin = 0, her = 0, zu = false;
    const l = {
      open: false,
      on: (n, f) => { (h[n] ??= []).push(f); },
      send: d => l.open && raus({ a: "d", n: hin++, d }),
      close: () => ende(true),
      oeffne: () => { if (l.open || zu) return; l.open = true; melde("open"); },
      nimm: m => { if (m.a === "zu") return ende(false); if (m.a !== "d" || !l.open) return; if (m.n !== her++) return ende(true); melde("data", m.d); },
      abgerissen: () => ende(false),
    };
    const ende = sagen => { if (zu) return; zu = true; l.open = false; if (sagen) raus({ a: "zu" }); weg(); melde("close"); };
    return l;
  };

  return {
    // Der Gastgeber lauscht bei allen Vermittlern
    wirt(code, neu) {
      let aus = false; const netze = new Set();
      geheim(code).then(g => VERMITTLER.forEach(url => {
        const start = () => {
          if (aus) return;
          const gaeste = new Map(), netz = verbinde(url, { ...g, kanal: g.kanal + "/wirt" }, {
            bereit() {},
            nachricht(m) {
              if (typeof m?.von !== "string") return;
              const antworte = x => netz.sende(`${g.kanal}/${m.von}`, x); let l = gaeste.get(m.von);
              if (m.a === "auf") { antworte({ a: "offen" }); if (!l) { l = leitung(antworte, () => gaeste.delete(m.von)); gaeste.set(m.von, l); neu(l); l.oeffne(); } }
              else if (l) l.nimm(m); else if (m.a === "d") antworte({ a: "zu" });
            },
            aus() { netze.delete(netz); [...gaeste.values()].forEach(l => l.abgerissen()); setTimeout(start, 5000); },
          });
          netze.add(netz);
        };
        start();
      })).catch(() => {});
      return () => { aus = true; netze.forEach(n => n.schliesse()); };
    },
    // Der Gast probiert alle Vermittler gleichzeitig, die erste offene Leitung gewinnt
    gast(code) {
      const schluessel = geheim(code);
      return VERMITTLER.map(url => {
        const von = kennung(); let netz = null, klopf = 0, fertig = false;
        const l = leitung(m => netz?.sende(netz.ziel, { ...m, von }), () => { fertig = true; clearInterval(klopf); netz?.schliesse(); });
        schluessel.then(g => {
          if (fertig) return;
          const klopfe = () => netz.sende(netz.ziel, { a: "auf", von });
          netz = verbinde(url, { ...g, kanal: `${g.kanal}/${von}` }, {
            bereit() { klopfe(); klopf = setInterval(klopfe, 2000); },
            nachricht(m) { if (m?.a === "offen") { clearInterval(klopf); l.oeffne(); } else if (m) l.nimm(m); },
            aus: () => l.abgerissen(),
          });
          netz.ziel = g.kanal + "/wirt";
        }).catch(() => l.abgerissen());
        return l;
      });
    },
  };
})();
