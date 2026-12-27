# Quizparty

Quizduell als Brettspiel für zwei Spieler, im Browser und am Handy.
**Spielen:** https://caugo.github.io/quizparty/

| Datei | Inhalt |
| --- | --- |
| `fragen.js` | Fragenkatalog, Schätzfragen und schwere Fragen für die Barriere, eine Zeile pro Frage |
| `karten.js` | Felder, Karten und Ereignisse samt Preisen und Häufigkeiten |
| `brett.js` | Spielfeld, Figuren und Kamera |
| `spiel.js` | Spielablauf und Oberfläche |
| `netz.js` | Direkte Verbindung zwischen zwei Browsern über den Einladungslink |

Das Spiel braucht keinen eigenen Server. Die beiden Browser finden sich über den öffentlichen Vermittlungsdienst von [PeerJS](https://peerjs.com) und tauschen die Züge dann per WebRTC aus. Der Spielstand liegt im Browser des Gastgebers.

`peerjs.min.js` ist PeerJS 1.5.5 (MIT-Lizenz), `outfit.woff2` ist die Schrift Outfit (SIL Open Font License 1.1).
