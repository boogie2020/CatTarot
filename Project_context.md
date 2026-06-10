# PROJECT_CONTEXT.md

## Project Summary

This is an MVP responsive web app for a funny cat-themed tarot fortune teller.

The app allows a user to:

1. Enter the site
2. Watch a short funny cat intro animation
3. Think of a question by pressing and holding a button for 5 seconds
4. Shuffle a 78-card tarot deck
5. Pick 3 cards
6. Reveal meanings for:

   * Past
   * Present
   * Future
7. Play only once per day per browser

No login is required.

This is an entertainment app only.

---

# Product Rules

## Rule 1: No Login

Do not add authentication.

Users are anonymous.

---

## Rule 2: Browser-Based Daily Limit

Each user can complete only one reading per day.

Use browser storage for MVP:

* localStorage is acceptable
* Store last completed reading date
* Store selected card result if useful

Do not build a backend daily limit in MVP.

---

## Rule 3: 78 Tarot Cards

The deck must contain 78 cards.

Use a local TypeScript data file for tarot card definitions.

Each card should include:

* id
* name
* arcana
* meaningPast
* meaningPresent
* meaningFuture
* optional funnyCatMeaning

---

## Rule 4: 3-Card Spread

The reading must always use exactly 3 selected cards:

1. Past
2. Present
3. Future

Do not support other spreads in MVP.

---

## Rule 5: Press and Hold Before Shuffle

The user must press and hold a button for 5 seconds before shuffle becomes available.

If the user releases early:

* Reset progress
* Keep shuffle disabled

---

## Rule 6: Shuffle Before Selection

Users cannot pick cards before shuffling.

Flow must be:

Intro
→ Main table
→ Press and hold
→ Shuffle
→ Pick 3 cards
→ Reveal cards

---

## Rule 7: Selected Cards Cannot Duplicate

A card can be selected only once.

The same card must not appear twice in the same reading.

---

## Rule 8: No Real AI in MVP

Do not integrate OpenAI, Claude, or any AI API.

Card meanings are static data.

---

# Technical Stack

Recommended stack:

* React
* TypeScript
* Vite
* CSS Modules or plain CSS
* No backend
* No database
* No authentication

Storage:

* localStorage

Hosting:

* Any static hosting provider
* Vercel, Netlify, Firebase Hosting, or GitHub Pages are acceptable

---

# Suggested Folder Structure

src/
main.tsx
App.tsx

components/
IntroScreen.tsx
TarotTable.tsx
CardDeck.tsx
TarotCard.tsx
PressHoldButton.tsx
ShuffleButton.tsx
ReadingSlots.tsx
CardMeaningPanel.tsx
DailyLimitScreen.tsx

data/
tarotCards.ts

hooks/
useDailyLimit.ts
usePressHold.ts

utils/
shuffle.ts
date.ts
storage.ts

styles/
global.css

---

# Application State

The app should manage these states:

* intro
* ready
* focusing
* focusComplete
* shuffled
* selecting
* reading
* locked

Example:

type AppPhase =
| "intro"
| "ready"
| "focusing"
| "focusComplete"
| "shuffled"
| "selecting"
| "reading"
| "locked";

---

# Data Model

## TarotCard

type TarotCard = {
id: string;
name: string;
arcana: "major" | "minor";
suit?: "cups" | "pentacles" | "swords" | "wands";
number?: string;
meaningPast: string;
meaningPresent: string;
meaningFuture: string;
funnyCatMeaning?: string;
};

---

## ReadingResult

type ReadingResult = {
date: string;
cards: {
position: "past" | "present" | "future";
cardId: string;
}[];
};

---

# Daily Limit Logic

Use localStorage key:

catTarot:lastReading

Stored value:

{
"date": "YYYY-MM-DD",
"cards": [
{ "position": "past", "cardId": "the-fool" },
{ "position": "present", "cardId": "the-moon" },
{ "position": "future", "cardId": "the-star" }
]
}

When app loads:

1. Read localStorage
2. Compare stored date with current local date
3. If same date, show locked state
4. If different date, allow reading

---

# Interaction Details

## Intro

* Show for 3–5 seconds
* User can skip
* After intro, go to ready state

---

## Press Hold

* User presses and holds button for 5 seconds
* Show visible progress
* On complete, enable shuffle
* If released early, reset

---

## Shuffle

* Shuffle the deck using Fisher-Yates algorithm
* Animate deck shuffle
* After shuffle, allow card selection

---

## Card Selection

* User selects 3 cards
* First selected card = Past
* Second selected card = Present
* Third selected card = Future
* Move selected cards into reading slots
* After third card, disable remaining deck

---

## Card Reveal

* Each selected card starts face down
* User clicks/taps card to reveal
* Revealed card shows:

  * Card name
  * Position
  * Meaning for that position
  * Funny cat interpretation if available

---

# UI Requirements

* Responsive design
* Mobile-first layout
* Large tappable buttons
* Smooth card animations
* Funny cat card backs
* Clear instructions at every step

---

# Accessibility Requirements

* Buttons must be keyboard accessible
* Cards must be selectable by keyboard
* Add aria labels for cards and buttons
* Provide skip intro button
* Avoid flashing effects
* Do not rely only on color to show state

---

# Development Rules for AI Coding Agent

Before coding:

1. Read this file.
2. Identify impacted files.
3. Explain the implementation plan.
4. Keep changes small.
5. Do not add unnecessary libraries.

Do not:

* Add login
* Add backend
* Add payment
* Add AI API
* Add React Router unless explicitly requested
* Add admin portal
* Change the 3-card spread
* Remove daily limit

Prefer:

* Simple React components
* Type-safe data
* Local storage utilities
* Small reusable hooks
* Plain CSS or CSS Modules
* Deterministic app state

---

# Suggested MVP Build Order

1. Create tarot card data model
2. Create static 78-card data file
3. Build app phase/state flow
4. Build intro screen
5. Build press-and-hold button
6. Build shuffle logic
7. Build card deck UI
8. Build 3-card selection logic
9. Build reveal card logic
10. Add daily localStorage limit
11. Add responsive styling
12. Add accessibility polish

---

# Acceptance Criteria

The MVP is complete when:

* User can open the app without login
* Intro cat animation appears and can be skipped
* Main table shows tarot deck
* User must press and hold for 5 seconds
* Shuffle becomes available only after hold completes
* User can shuffle the deck
* User can select exactly 3 cards
* Cards map to Past, Present, Future
* User can reveal each card
* Each card shows a meaning
* User cannot play again on the same local date
* App works on mobile, tablet, and desktop
