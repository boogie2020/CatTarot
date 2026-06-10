# DESIGN.md

## Product Name

Cat Tarot MVP

## Product Summary

Create a playful, responsive tarot fortune teller web app with a humorous cat theme.

The app requires no login. A user visits the site, sees a short funny cat intro animation, then enters a tarot reading flow where they focus on a question, shuffle the deck, pick 3 cards, and reveal meanings for Past, Present, and Future.

The experience should feel:

* Magical
* Funny
* Lighthearted
* Cat-themed
* Mobile-friendly
* Simple enough for MVP

This is for entertainment only, not serious spiritual, medical, financial, or legal advice.

---

# Target Devices

The design must work well on:

* Mobile phones
* Tablets
* Desktop browsers

Design priority:

1. Mobile
2. Tablet
3. Desktop

---

# Overall Visual Direction

Theme:

* Mystic tarot table
* Funny cats
* Cozy magical fortune teller mood
* Slightly absurd comedy

Suggested style:

* Dark purple / midnight blue background
* Warm candlelight accents
* Gold line art
* Cat paw details
* Slightly vintage tarot aesthetic
* Soft animation
* Playful microcopy

Avoid:

* Horror style
* Overly serious occult style
* Cluttered UI
* Tiny text
* Complex menus

---

# Core User Flow

## Step 1: Intro Screen

When the user enters the site:

* Show a short hilarious cat clip or animation for a few seconds.
* Example:

  * A cat wearing a wizard hat
  * A cat knocking tarot cards off the table
  * A mystical cat staring into a crystal ball
  * A cat paw slapping the screen

Duration:

* 3–5 seconds

After intro:

* Automatically transition to the main tarot table.

User should also be able to skip intro.

Elements:

* Full-screen animation area
* App logo/title
* Skip button
* Loading/transition effect

Example text:

* “The Cat Oracle is waking up...”
* “Please wait while the cat judges your destiny.”

---

## Step 2: Main Tarot Table

The main page shows:

* A table surface
* A deck/spread of 78 tarot cards
* All card backs use a funny cat image
* A “Press & Hold” button
* Clear instruction text

Main instruction:
“Press and hold for 5 seconds. Think of your question.”

Layout:

* Mobile: card deck appears as a compact stacked/spread layout
* Tablet: wider spread
* Desktop: larger table with more visible cards

---

## Step 3: Focus / Question Session

User presses and holds a button for 5 seconds.

While holding:

* Show progress ring or progress bar
* Show popup/modal/text:

  * “Think of your question...”
  * “The cat is pretending to listen...”
  * “Do not ask if the cat already knows.”

If user releases too early:

* Reset the timer
* Show playful message:

  * “The cat lost concentration. Try again.”

After 5 seconds:

* Enable the Shuffle button.

---

## Step 4: Shuffle

User presses Shuffle.

Animation:

* Cards shake, rotate, scatter slightly, or swirl
* Cat paw animation can swipe through the deck
* Keep animation short and smooth

After shuffle:

* Show instruction:
  “Pick 3 cards: Past, Present, Future.”

Cards become selectable.

---

## Step 5: Pick 3 Cards

User selects 3 cards from the deck.

Selection states:

* Hover / tap highlight
* Selected cards move to reading area
* Selected positions are labeled:

  1. Past
  2. Present
  3. Future

Rules:

* User cannot select more than 3 cards.
* After 3 cards are selected, remaining deck becomes inactive.
* Selected cards remain face down until clicked.

---

## Step 6: Reveal Card

User clicks/taps each selected card.

On reveal:

* Card flips from back to front
* Show card name
* Show upright or reversed state if included in MVP
* Show meaning text

Card meaning display:

* Card image or styled tarot card front
* Card name
* Position: Past / Present / Future
* Short meaning
* Cat-themed humorous interpretation

Example:
Card: The Fool
Position: Present
Meaning:
“You are stepping into something new. The cat says this is brave, or possibly just poorly planned.”

---

## Step 7: End State

After all 3 cards are revealed:

Show a summary section:

* Past summary
* Present summary
* Future summary
* Final cat oracle message

Actions:

* Share result, optional MVP
* Come back tomorrow
* Restart disabled if already played today

---

# Once Per Day Rule

The app allows one complete reading per browser per day.

If user already played today:

* Show previous result if stored
* Or show locked message

Example:
“The Cat Oracle is sleeping. Come back tomorrow.”

Use browser metadata/local storage for MVP.

No login required.

---

# Screens Required

## 1. Intro Screen

Components:

* Cat animation/video area
* App name
* Skip intro button
* Loading/progress text

---

## 2. Main Tarot Table Screen

Components:

* Tarot table background
* 78 card backs
* Press and hold button
* Instruction text
* Focus popup
* Shuffle button, disabled until focus session is complete

---

## 3. Card Selection State

Components:

* Shuffled deck
* Selectable cards
* Reading slots:

  * Past
  * Present
  * Future
* Selected card count

---

## 4. Reading Result State

Components:

* 3 selected cards
* Flip/reveal interaction
* Card meaning panel
* Final summary panel

---

## 5. Daily Locked State

Components:

* Cat oracle sleeping illustration
* Message explaining one reading per day
* Optional previous reading summary
* Countdown or “come back tomorrow” text

---

# UX Rules

## Rule 1

The app must be understandable without instructions longer than one sentence.

---

## Rule 2

All primary actions must be large enough for mobile tapping.

---

## Rule 3

Use playful copy, but keep the reading clear.

---

## Rule 4

Animations should enhance the experience but not block usability.

---

## Rule 5

The user should always know what to do next.

---

# Suggested Components

* IntroAnimation
* TarotTable
* CardDeck
* TarotCardBack
* TarotCardFront
* PressHoldButton
* FocusModal
* ShuffleButton
* ReadingSlots
* CardMeaningPanel
* DailyLimitMessage

---

# Suggested Microcopy

Intro:

* “The Cat Oracle is waking up...”
* “Shuffling destiny. Also knocking things off the table.”

Focus:

* “Hold and think of your question.”
* “The cat is listening. Probably.”
* “Focus your mind. Ignore the meow.”

Shuffle:

* “Shuffle the deck.”
* “Let chaos decide.”

Pick:

* “Pick 3 cards.”
* “Past. Present. Future. Cat judgment.”

Locked:

* “The Cat Oracle has spoken today.”
* “Come back tomorrow. The cat needs a nap.”

---

# Accessibility Requirements

* Text must have good contrast.
* All buttons must be keyboard accessible.
* Card reveal must work with click, tap, and keyboard.
* Do not rely on animation alone to communicate state.
* Provide skip intro button.
* Avoid flashing animations.

---

# MVP Exclusions

Do not include in MVP:

* Login
* User accounts
* Payment
* Real AI reading generation
* Social feed
* Admin portal
* Multi-language support
* Backend database
* Real-time features
* Native mobile app

---

# Design Deliverable Expected

Create responsive UI mockups for:

1. Intro screen
2. Main tarot table before focus
3. Focus hold state
4. Shuffled deck / pick 3 cards
5. Revealed 3-card reading
6. Daily locked state

Use a playful cat tarot visual identity.
