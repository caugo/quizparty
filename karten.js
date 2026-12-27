// Felder, Karten und Ereignisse. Preise, Texte und Häufigkeiten lassen sich hier direkt ändern.
const ZIEL = 50, STARTMUENZEN = 5, BLAU = 3, ROT = 5, MAXKARTEN = 3;
const ROTE = [10, 19, 28, 37, 47], GRUENE = [4, 8, 13, 17, 22, 26, 30, 34, 39, 43, 45];
// Läden stehen neben diesen Feldern am Wegrand (Feld, Seite). Wer daran vorbeiläuft oder dort landet, kann einkaufen.
const LAEDEN = [[7, 1], [16, 1], [24, -1], [33, -1], [41, 1]];
// Der zweite Laden verkauft den Maiskolben. Wer damit als Erster an der Kuh vorbeikommt, kann sie füttern; dann folgt sie ihm.
const KUHPLUS = 2;   // so viel gibt die Kuh mit 50 % Chance auf den Wurf dazu
const KUH = 20, MAISLADEN = LAEDEN[1][0], MAIS = { name: "Maiskolben", preis: 7, farbe: "#a16207", text: "Füttere damit die Kuh vor der Brücke, dann folgt sie dir und hilft beim Würfeln.", bild: "M12 2q5 4 4 11-1 5-4 6-3-1-4-6Q7 6 12 2M9 7h6M8.5 11h7M9 15h6M12 3v15M12 22q-8-2-8-10 4 1 5 5M12 22q8-2 8-10-4 1-5 5" };
// Vor der Barriere bleibt jeder stehen. Nur eine richtige Antwort auf eine schwere Frage bringt einen von dort ins Ziel.
const TOR = 48;
const SCHAETZ_ALLE = 5;   // jede 5. Frage der Partie ist eine Schätzfrage für beide
const feldArt = i => ROTE.includes(i) ? "rot" : GRUENE.includes(i) ? "gruen" : "blau";
const klau = (von, zu, n) => { const m = Math.min(n, von.muenzen); von.muenzen -= m; zu.muenzen += m; return m; };

// Karten aus dem Laden. tu(ich, gegner, buff) verändert den Spielstand beim Einsetzen, lauf = so viele Felder sofort vor.
// geht(ich, gegner) sagt, ob die Karte gerade etwas bringt; sonst zeigt das Spiel den Text aus sonst und behält die Karte.
const KARTEN = [
  { name: "Doppelschritt", preis: 8, farbe: "#c2410c", text: "Ist deine nächste Antwort richtig, zählt dein Wurf doppelt.", bild: "M4 6l6 6-6 6M12 6l6 6-6 6", tu: (i, g, b) => { b.doppel = true; }, geht: i => i.pos < TOR, sonst: "An der Barriere wird nicht gewürfelt." },
  { name: "Sprungfeder", preis: 10, farbe: "#15803d", text: "Du springst sofort 5 Felder nach vorne.", bild: "M6 21h12M7 18l10-3L7 12l10-3M12 7V2M9 5l3-3 3 3", lauf: 5, geht: i => i.pos < TOR, sonst: "An der Barriere kommst du nur mit der schweren Frage vorbei.", tu() {} },
  { name: "Halbe-halbe", preis: 4, farbe: "#0369a1", text: "Bei deiner nächsten Frage verschwinden zwei falsche Antworten.", bild: "M12 3v18M4 7h5M4 12h5M4 17h5M15 8l5 8M20 8l-5 8", tu: (i, g, b) => { b.halb = true; } },
  { name: "Zweite Chance", preis: 5, farbe: "#7a3fd0", text: "Liegst du bei deiner nächsten Frage falsch, darfst du noch einmal.", bild: "M4 12a8 8 0 1 0 3-6M4 4v5h5", tu: (i, g, b) => { b.chance = true; } },
  { name: "Langfinger", preis: 5, farbe: "#334155", text: "Du klaust deinem Gegner bis zu 8 Münzen.", bild: "M7 12V6a1.5 1.5 0 0 1 3 0v5V4a1.5 1.5 0 0 1 3 0v7V6a1.5 1.5 0 0 1 3 0v9q0 6-5 6-4 0-6-4l-2-4q1-2 4-1", tu: (i, g) => { klau(g, i, 8); } },
  { name: "Klebefalle", preis: 6, farbe: "#be185d", text: "Der nächste Wurf deines Gegners zählt nur halb.", bild: "M4 18q-1-5 4-5 0-6 5-6 6 0 5 6 4 1 2 5zM9 18v3M15 18v2", tu: (i, g) => { g.bremse = true; } },
  { name: "Kartenklau", preis: 8, farbe: "#0f766e", text: "Du klaust deinem Mitspieler eine zufällige Karte.", bild: "M3 8h9v12H3zM12 6l7 2-3 11-4-1M14 2h7v5M21 2l-6 6", geht: (i, g) => g.karten.length > 0, sonst: "Dein Mitspieler hat gerade keine Karte.", tu: (i, g) => { i.karten.push(...g.karten.splice(Math.floor(Math.random() * g.karten.length), 1)); } },
  { name: "Rempler", preis: 4, farbe: "#b45309", text: "Triffst oder überholst du deinen Gegner bei deinem nächsten Wurf, fliegt er 2 Felder zurück.", bild: "M3 12h9M8 8l4 4-4 4M16 5l1 3 3-1-1 3 3 2-3 2 1 3-3-1-1 3-1-3", geht: (i, g) => i.pos < g.pos, sonst: "Dafür musst du hinter deinem Gegner sein.", tu: (i, g, b) => { b.rempler = true; } },
  { name: "Zwang", preis: 6, farbe: "#991b1b", text: "Dein Gegner muss eine Frage aus deiner Wunschkategorie beantworten. Liegt er falsch, zahlt er dir bis zu 10 Münzen.", bild: "M5 10h14v10H5zM8 10V7a4 4 0 0 1 8 0v3M12 14v3", zwang: true, geht: (i, g) => g.muenzen > 0, sonst: "Dein Gegner hat keine Münzen, bei ihm ist nichts zu holen.", tu() {} },
];

// Ereigniskarten auf grünen Feldern. Wer die Duellfrage zuerst richtig beantwortet, gewinnt. gew = Häufigkeit im Stapel.
// tu(sieger, verlierer) wirkt sofort und gibt zurück, was passiert ist.
// wurf = der Sieger würfelt: "vor" läuft so weit (mal = Faktor), "zurueck" schickt den Gegner zurück, "muenzen" zahlt je Auge.
const EREIGNISSE = [
  { name: "Blitzduell", gew: 5, text: "Wer zuerst richtig antwortet, würfelt und läuft so viele Felder vor.", bild: "M13 2 5 13h6l-1 9 9-12h-7z", wurf: "vor", mal: 1 },
  { name: "Raketenstart", gew: 2, text: "Wer zuerst richtig antwortet, würfelt und fliegt doppelt so weit.", bild: "M12 2q6 5 4 13H8Q6 7 12 2M8 12l-4 5 4-1M16 12l4 5-4-1M10 18l2 4 2-4M12 8h.01", wurf: "vor", mal: 2 },
  { name: "Riesenwelle", gew: 2, text: "Wer zuerst richtig antwortet, würfelt. So viele Felder spült es den Gegner zurück.", bild: "M2 18C4 6 14 2 20 8c-5-1-8 2-6 6q2 4 8 4M2 21h20", wurf: "zurueck", mal: 1 },
  { name: "Goldader", gew: 2, text: "Wer zuerst richtig antwortet, würfelt und bekommt 3 Münzen pro Auge.", bild: "M4 14l5-8h6l5 8-8 7zM4 14h16M9 6l3 15 3-15", wurf: "muenzen", mal: 3 },
  { name: "Münzregen", gew: 1, text: "Wer zuerst richtig antwortet, sammelt 10 Münzen ein.", bild: "M8 3a3 3 0 1 0 0 6 3 3 0 0 0 0-6M17 6a3 3 0 1 0 0 6 3 3 0 0 0 0-6M10 14a4 4 0 1 0 0 8 4 4 0 0 0 0-8", tu: s => { s.muenzen += 10; return "bekommt 10 Münzen"; } },
  { name: "Piratenbeute", gew: 1, text: "Wer zuerst richtig antwortet, nimmt dem Gegner die Hälfte seiner Münzen ab.", bild: "M12 3c-9 0-9 10-5 12v4h10v-4c4-2 4-12-5-12M9 10h.01M15 10h.01M10 19v-2M14 19v-2", tu: (s, v) => `erbeutet ${klau(v, s, Math.ceil(v.muenzen / 2))} Münzen` },
  { name: "Schatztruhe", gew: 1, text: "Wer zuerst richtig antwortet, bekommt eine Karte aus dem Laden geschenkt.", bild: "M3 11h18v9H3zM3 11q0-6 5-6h8q5 0 5 6M12 10v4", tu: s => { if (s.karten.length >= MAXKARTEN) { s.muenzen += 8; return "hat keinen Platz für eine Karte und bekommt 8 Münzen"; } const k = Math.floor(Math.random() * KARTEN.length); s.karten.push(k); return `bekommt die Karte „${KARTEN[k].name}“`; } },
  { name: "Platztausch", gew: 1, text: "Antwortet der Hintere zuerst richtig, tauscht ihr die Plätze. Gewinnt der Vordere, bekommt er 8 Münzen.", bild: "M4 8h15M15 4l4 4-4 4M20 16H5M9 12l-4 4 4 4", tu: (s, v) => { if (s.pos < v.pos) { [s.pos, v.pos] = [v.pos, s.pos]; return "tauscht die Plätze"; } s.muenzen += 8; return "bekommt 8 Münzen"; } },
  { name: "Kartendieb", gew: 1, text: "Wer zuerst richtig antwortet, klaut dem Gegner eine Karte. Hat er keine, gibt es 5 Münzen von ihm.", bild: "M4 7h9v13H4zM9 7V4h10v13h-6M7 13h3", tu: (s, v) => { if (v.karten.length && s.karten.length < MAXKARTEN) { const [k] = v.karten.splice(Math.floor(Math.random() * v.karten.length), 1); s.karten.push(k); return `klaut die Karte „${KARTEN[k].name}“`; } return `nimmt sich ${klau(v, s, 5)} Münzen`; } },
  // Die nächsten beiden kommen nicht als Karte vor: Schätzrunde zwischen zwei Zügen und Duell auf demselben Feld
  { name: "Münzduell", gew: 0, text: "Ihr steht auf demselben Feld. Wer zuerst richtig antwortet, bekommt den Einsatz des anderen.", bild: "M3 5l12 12M21 5 9 17M5 15l4 4M19 15l-4 4M4 20l2-2M20 20l-2-2", tu: (s, v, einsatz) => { const n = klau(v, s, einsatz); return `gewinnt ${n} ${n === 1 ? "Münze" : "Münzen"}`; } },
  { name: "Schätzrunde", gew: 0, text: "Wer zuerst richtig antwortet, würfelt und läuft so viele Felder vor.", bild: "M4 20h16M7 20V10M12 20V4M17 20v-7M5 6l2-2 2 2", wurf: "vor", mal: 1 },
];

const SCHAETZRUNDE = EREIGNISSE.findIndex(e => e.name === "Schätzrunde"), MUENZDUELL = EREIGNISSE.findIndex(e => e.name === "Münzduell"), MAXEINSATZ = 10;
