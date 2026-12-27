// Felder, Karten und Ereignisse. Preise, Texte und Häufigkeiten lassen sich hier direkt ändern.
const ZIEL = 50, SCHRITTE = 4, STARTMUENZEN = 5, BLAU = 3, ROT = 5, MAXKARTEN = 3;
const ROTE = [10, 19, 28, 38, 47], PINKE = [8, 17, 26, 36, 45], GRUENE = [5, 12, 21, 32, 40, 48];
const feldArt = i => ROTE.includes(i) ? "rot" : PINKE.includes(i) ? "pink" : GRUENE.includes(i) ? "gruen" : "blau";
const vor = (p, n) => { p.pos = Math.max(0, Math.min(ZIEL, p.pos + n)); };
const klau = (von, zu, n) => { const m = Math.min(n, von.muenzen); von.muenzen -= m; zu.muenzen += m; return m; };

// Karten aus dem pinken Laden. tu(ich, gegner, buff) verändert den Spielstand beim Einsetzen.
const KARTEN = [
  { name: "Doppelschritt", preis: 8, farbe: "#c2410c", text: "Ist deine nächste Antwort richtig, läufst du 8 statt 4 Felder.", bild: "M4 6l6 6-6 6M12 6l6 6-6 6", tu: (i, g, b) => { b.doppel = true; } },
  { name: "Sprungfeder", preis: 10, farbe: "#15803d", text: "Du springst sofort 5 Felder nach vorne.", bild: "M6 21h12M7 18l10-3L7 12l10-3M12 7V2M9 5l3-3 3 3", tu: i => vor(i, 5) },
  { name: "Halbe-halbe", preis: 4, farbe: "#0369a1", text: "Bei deiner nächsten Frage verschwinden zwei falsche Antworten.", bild: "M12 3v18M4 7h5M4 12h5M4 17h5M15 8l5 8M20 8l-5 8", tu: (i, g, b) => { b.halb = true; } },
  { name: "Zweite Chance", preis: 5, farbe: "#7a3fd0", text: "Liegst du bei deiner nächsten Frage falsch, darfst du noch einmal.", bild: "M4 12a8 8 0 1 0 3-6M4 4v5h5", tu: (i, g, b) => { b.chance = true; } },
  { name: "Langfinger", preis: 5, farbe: "#334155", text: "Du klaust deinem Gegner bis zu 8 Münzen.", bild: "M7 12V6a1.5 1.5 0 0 1 3 0v5V4a1.5 1.5 0 0 1 3 0v7V6a1.5 1.5 0 0 1 3 0v9q0 6-5 6-4 0-6-4l-2-4q1-2 4-1", tu: (i, g) => { klau(g, i, 8); } },
  { name: "Klebefalle", preis: 6, farbe: "#be185d", text: "Die nächste richtige Antwort deines Gegners bringt nur halb so viele Felder.", bild: "M4 18q-1-5 4-5 0-6 5-6 6 0 5 6 4 1 2 5zM9 18v3M15 18v2", tu: (i, g) => { g.bremse = true; } },
];

// Ereigniskarten auf grünen Feldern. Wer die Duellfrage zuerst richtig beantwortet, gewinnt.
// tu(sieger, verlierer) verändert den Spielstand und gibt zurück, was passiert ist. gew = Häufigkeit im Stapel.
const EREIGNISSE = [
  { name: "Blitzduell", gew: 4, text: "Wer zuerst richtig antwortet, läuft 4 Felder vor.", bild: "M13 2 5 13h6l-1 9 9-12h-7z", tu: s => { vor(s, 4); return "läuft 4 Felder vor"; } },
  { name: "Raketenstart", gew: 1, text: "Wer zuerst richtig antwortet, fliegt 6 Felder vor.", bild: "M12 2q6 5 4 13H8Q6 7 12 2M8 12l-4 5 4-1M16 12l4 5-4-1M10 18l2 4 2-4M12 8h.01", tu: s => { vor(s, 6); return "fliegt 6 Felder vor"; } },
  { name: "Münzregen", gew: 2, text: "Wer zuerst richtig antwortet, sammelt 10 Münzen ein.", bild: "M8 3a3 3 0 1 0 0 6 3 3 0 0 0 0-6M17 6a3 3 0 1 0 0 6 3 3 0 0 0 0-6M10 14a4 4 0 1 0 0 8 4 4 0 0 0 0-8", tu: s => { s.muenzen += 10; return "bekommt 10 Münzen"; } },
  { name: "Piratenbeute", gew: 1, text: "Wer zuerst richtig antwortet, nimmt dem Gegner die Hälfte seiner Münzen ab.", bild: "M12 3c-9 0-9 10-5 12v4h10v-4c4-2 4-12-5-12M9 10h.01M15 10h.01M10 19v-2M14 19v-2", tu: (s, v) => `erbeutet ${klau(v, s, Math.ceil(v.muenzen / 2))} Münzen` },
  { name: "Riesenwelle", gew: 1, text: "Wer zuerst richtig antwortet, spült den Gegner 4 Felder zurück.", bild: "M2 18C4 6 14 2 20 8c-5-1-8 2-6 6q2 4 8 4M2 21h20", tu: (s, v) => { vor(v, -4); return "schickt die Welle los: 4 Felder zurück für den Gegner"; } },
  { name: "Schatztruhe", gew: 1, text: "Wer zuerst richtig antwortet, bekommt eine Karte aus dem Laden geschenkt.", bild: "M3 11h18v9H3zM3 11q0-6 5-6h8q5 0 5 6M12 10v4", tu: s => { if (s.karten.length >= MAXKARTEN) { s.muenzen += 8; return "hat keinen Platz für eine Karte und bekommt 8 Münzen"; } const k = Math.floor(Math.random() * KARTEN.length); s.karten.push(k); return `bekommt die Karte „${KARTEN[k].name}“`; } },
  { name: "Platztausch", gew: 1, text: "Antwortet der Hintere zuerst richtig, tauscht ihr die Plätze. Gewinnt der Vordere, läuft er 2 Felder vor.", bild: "M4 8h15M15 4l4 4-4 4M20 16H5M9 12l-4 4 4 4", tu: (s, v) => { if (s.pos < v.pos) { [s.pos, v.pos] = [v.pos, s.pos]; return "tauscht die Plätze"; } vor(s, 2); return "läuft 2 Felder vor"; } },
];
