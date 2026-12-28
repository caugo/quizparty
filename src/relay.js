// Fallback when two browsers cannot connect directly (VPN, firewall, some mobile networks).
// The messages then travel encrypted through a public MQTT broker. The key is derived from the lobby code,
// which only people with the invitation link know. Every line behaves like a PeerJS connection: open, send, close, on.
const Relay = !window.WebSocket || !window.crypto?.subtle ? null : (() => {
  const BROKERS = ["wss://broker.emqx.io:8084/mqtt", "wss://broker.hivemq.com:8884/mqtt"];
  const raw = new TextEncoder(), text = new TextDecoder(), randomId = () => Array.from(crypto.getRandomValues(new Uint8Array(9)), n => n.toString(36).padStart(2, "0")).join("");

  // The channel name and the key are derived from the lobby code
  const deriveSecrets = async code => {
    const k = await crypto.subtle.importKey("raw", raw.encode(code), "PBKDF2", false, ["deriveBits"]);
    const b = new Uint8Array(await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: raw.encode("quizparty2"), iterations: 200000 }, k, 384));
    return { channel: "quizparty2/" + Array.from(b.slice(0, 16), n => n.toString(16).padStart(2, "0")).join(""), key: await crypto.subtle.importKey("raw", b.slice(16), "AES-GCM", false, ["encrypt", "decrypt"]) };
  };
  const encrypt = async (key, m) => { const iv = crypto.getRandomValues(new Uint8Array(12)), c = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, raw.encode(JSON.stringify(m)))), out = new Uint8Array(12 + c.length); out.set(iv); out.set(c, 12); return out; };
  const decrypt = async (key, b) => JSON.parse(text.decode(await crypto.subtle.decrypt({ name: "AES-GCM", iv: b.slice(0, 12) }, key, b.slice(12))));

  // ---------- The bare minimum of MQTT 3.1.1: connect, subscribe to one channel, publish, stay awake ----------
  const stringField = s => { const b = raw.encode(s); return [b.length >> 8, b.length & 255, ...b]; };
  const packet = (header, body) => { const length = []; let n = body.length; do { length.push(n % 128 | (n > 127 ? 128 : 0)); n = Math.floor(n / 128); } while (n); return Uint8Array.from([header, ...length, ...body]); };
  const connect = (url, { key, channel }, callbacks) => {   // callbacks.ready(), callbacks.message(m), callbacks.closed()
    const ws = new WebSocket(url, "mqtt"); ws.binaryType = "arraybuffer";
    let buffer = new Uint8Array(0), end = false, incoming = Promise.resolve(), outgoing = Promise.resolve();
    const shutdown = () => { if (end) return; end = true; clearInterval(keepAlive); clearTimeout(deadline); try { ws.close(); } catch {} callbacks.closed(); };
    const keepAlive = setInterval(() => ws.readyState === 1 && ws.send(Uint8Array.of(0xc0, 0)), 25000), deadline = setTimeout(shutdown, 10000);
    ws.onopen = () => ws.send(packet(0x10, [...stringField("MQTT"), 4, 2, 0, 60, ...stringField("qp" + randomId())]));
    ws.onclose = ws.onerror = shutdown;
    ws.onmessage = e => {
      const next = new Uint8Array(buffer.length + e.data.byteLength); next.set(buffer); next.set(new Uint8Array(e.data), buffer.length); buffer = next;
      for (;;) {
        let n = 0, i = 1, multiplier = 1;
        do { if (i >= buffer.length) return; n += (buffer[i] & 127) * multiplier; multiplier *= 128; } while (buffer[i++] & 128);
        if (buffer.length < i + n) return;
        const kind = buffer[0] >> 4, b = buffer.slice(i, i + n); buffer = buffer.slice(i + n);
        if (kind === 2) { if (b[1]) return shutdown(); ws.send(packet(0x82, [0, 1, ...stringField(channel), 0])); }
        else if (kind === 9) { if (b[2] === 128) return shutdown(); clearTimeout(deadline); callbacks.ready(); }
        else if (kind === 3) { const payload = b.slice(2 + (b[0] << 8 | b[1])); incoming = incoming.then(async () => { let m; try { m = await decrypt(key, payload); } catch { return; } if (!end) callbacks.message(m); }); }
      }
    };
    return { publish: (topic, m) => { outgoing = outgoing.then(async () => { const c = await encrypt(key, m); if (!end && ws.readyState === 1) ws.send(packet(0x30, [...stringField(topic), ...c])); }); return outgoing; }, shutdown: () => outgoing.then(shutdown) };
  };

  // ---------- Line between guest and host. If a message is missing, the line is closed and built up again ----------
  const line = (outgoing, onClose) => {
    const h = {}, emit = (n, x) => h[n]?.forEach(f => f(x)); let sent = 0, received = 0, closed = false;
    const l = {
      open: false,
      on: (n, f) => { (h[n] ??= []).push(f); },
      send: d => l.open && outgoing({ a: "d", n: sent++, d }),
      close: () => end(true),
      markOpen: () => { if (l.open || closed) return; l.open = true; emit("open"); },
      accept: m => { if (m.a === "close") return end(false); if (m.a !== "d" || !l.open) return; if (m.n !== received++) return end(true); emit("data", m.d); },
      dropped: () => end(false),
    };
    const end = notify => { if (closed) return; closed = true; l.open = false; if (notify) outgoing({ a: "close" }); onClose(); emit("close"); };
    return l;
  };

  return {
    // The host listens at every broker
    host(code, next) {
      let out = false; const brokers = new Set();
      deriveSecrets(code).then(g => BROKERS.forEach(url => {
        const start = () => {
          if (out) return;
          const guests = new Map(), broker = connect(url, { ...g, channel: g.channel + "/host" }, {
            ready() {},
            message(m) {
              if (typeof m?.sender !== "string") return;
              const reply = x => broker.publish(`${g.channel}/${m.sender}`, x); let l = guests.get(m.sender);
              if (m.a === "open") { reply({ a: "opened" }); if (!l) { l = line(reply, () => guests.delete(m.sender)); guests.set(m.sender, l); next(l); l.markOpen(); } }
              else if (l) l.accept(m); else if (m.a === "d") reply({ a: "close" });
            },
            closed() { brokers.delete(broker); [...guests.values()].forEach(l => l.dropped()); setTimeout(start, 5000); },
          });
          brokers.add(broker);
        };
        start();
      })).catch(() => {});
      return () => { out = true; brokers.forEach(n => n.shutdown()); };
    },
    // The guest tries all brokers at once, the first open line wins
    guest(code) {
      const secrets = deriveSecrets(code);
      return BROKERS.map(url => {
        const from = randomId(); let broker = null, knocking = 0, done = false;
        const l = line(m => broker?.publish(broker.topic, { ...m, sender: from }), () => { done = true; clearInterval(knocking); broker?.shutdown(); });
        secrets.then(g => {
          if (done) return;
          const knock = () => broker.publish(broker.topic, { a: "open", sender: from });
          broker = connect(url, { ...g, channel: `${g.channel}/${from}` }, {
            ready() { knock(); knocking = setInterval(knock, 2000); },
            message(m) { if (m?.a === "opened") { clearInterval(knocking); l.markOpen(); } else if (m) l.accept(m); },
            closed: () => l.dropped(),
          });
          broker.topic = g.channel + "/host";
        }).catch(() => l.dropped());
        return l;
      });
    },
  };
})();
