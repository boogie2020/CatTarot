# Mystic Cat Tarot

A playful, mobile-first daily tarot reading with a humorous cat theme. No login, no
backend — one reading per browser per day. **For entertainment only.**

This is a real **Vite + React** implementation of the design handed off from Claude
Design (the original HTML/CSS/JS prototype lives in [`tarot-cat-mvp/`](tarot-cat-mvp/)
for reference).

## Run it

```bash
npm install
npm run dev      # http://localhost:5191
npm run build    # production bundle in dist/
npm run preview  # serve the production build
```

## The flow

Intro (auto-advances ~4s, skippable) → Tarot table (78-card pile + press-and-hold focus
orb, 5s) → Shuffle (paw swipe) → Pick 3 cards from a fan → Tap to reveal Past / Present /
Future → Reading summary with cat-humor meanings (upright **and** reversed) → Daily lock
(sleeping cat + countdown to midnight). Replaying the same day shows the locked screen
with the saved reading.

Each reading draws from the **full 78-card deck** — 22 Major Arcana plus all 56 Minor
Arcana (Ace–King across Wands, Cups, Swords, Pentacles), each with its own cat-humor
upright and reversed reading.

## Structure

| Path | Purpose |
| --- | --- |
| `index.html`, `src/main.jsx` | Entry point |
| `src/App.jsx` | App shell — phase state machine, daily lock (localStorage), tweaks |
| `src/screens.jsx` | Intro / Table+Focus+Shuffle / Reading (pick→reveal→summary) / Locked |
| `src/components.jsx` | `Card` (flippable), `DeckStack`, `DeckFan`, `HoldButton` |
| `src/data.js` | Full 78-card deck (Major + Minor Arcana) with cat-humor meanings |
| `src/tweaks/TweaksPanel.jsx` | Floating settings panel (candlelight color, card back, animation) |
| `src/styles/styles.css` | Design system (tokens, card, buttons) |
| `src/styles/screens.css` | Per-screen layouts and animations |
| `public/assets/` | `card-back.png` + 53 sliced card faces (`cards/m00..m21`, `w/c/s/p` suits) |

## Notes on the port

- The prototype loaded React + Babel from CDNs and wired modules through `window`
  globals; this version uses real ES modules and JSX compiled by Vite.
- The Tweaks panel's design-host `postMessage` protocol (which only worked inside the
  Claude Design environment) was replaced with a visible floating toggle button so the
  panel works as a standalone app feature.
- The unused `image-slot.js` web-component placeholder from the bundle was dropped.
- Card art is the user's supplied artwork: the Cat Oracle `card-back.png` on every
  face-down card, and the illustrations sliced from `Tarot_Cat.png` on reveal. That sheet
  draws 53 of the 78 cards (Major Arcana, the four Aces, and Wands/Cups/Pentacles 2–10);
  the remaining 25 (Swords 2–10 and the 16 court cards) get **vector scenes drawn in-app**
  (`MinorScene` in `src/components.jsx`) matching the sheet's muted flat-panel style —
  classic pip arrangements for number cards, and a round-eyed cat wearing rank headgear
  (page's cap / knight's helm / queen's & king's crowns) for courts. Swap in sliced PNGs
  via each card's `img` field if fuller artwork becomes available.
- Emoji glyphs stick to Emoji ≤12 so they render on Windows 10's Segoe UI Emoji
  (e.g. 💰 not 🪙, ✨ not 🪄, 🏺 not 🫖 — Emoji 13+ characters show as empty boxes there).
- Fully keyboard-accessible (the hold orb and card reveal respond to Enter/Space) and
  respects `prefers-reduced-motion`.
