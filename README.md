# Quizparty

A quiz board game for 2 to 4 players, played in the browser on a computer or phone. The game itself is in German.
**Play:** https://caugo.github.io/quizparty/

## Working on it

Edit the files in `src/`, never the generated ones in the root folder. Then:

```
npm install        # once
npm test           # rules, questions, whole simulated games
npm run build      # writes index.html, questions.js and scenery.js
```

GitHub Pages serves the root folder of `main`, so a push is live after about a minute.

| File | Content |
| --- | --- |
| `src/questions.js` | Questions, estimates and barrier questions, one line each |
| `src/cards.js` | Fields, cards, events, pets, with prices and odds |
| `src/figures.js` | Drawings of the figures and pets |
| `src/board.js` | Board, camera and movement |
| `src/game.js` | Course of the game and user interface |
| `src/network.js` | Direct connection between browsers through the invite link |
| `src/relay.js` | Encrypted detour for when no direct connection is possible |
| `src/style.css`, `src/index.html` | Look and page template |
| `tools/scenery.mjs` | Draws the landscape, once, during the build |
| `tools/build.mjs` | Bundles and minifies everything |

## How it stays fast

- The landscape and all field positions are worked out during the build, not on every visit.
- `index.html` holds the complete menu and game. Questions and landscape load in the background, PeerJS only for online games.
- Camera and figures move through browser animations, without redrawing the board.
- Board animations rest while a window covers the board.

## Online games

There is no server of our own. The browsers find each other through the public service of [PeerJS](https://peerjs.com) and talk directly over WebRTC. The game lives in the host's browser. If no direct connection comes up, messages travel through public MQTT brokers, encrypted with a key derived from the invite code.

## Licences of others

`peerjs.min.js` is PeerJS 1.5.5 (MIT). `outfit.woff2` is a subset of the typeface Outfit (SIL Open Font License 1.1).
