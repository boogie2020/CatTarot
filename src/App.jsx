/* ============================================================
   CAT TAROT — App shell, state machine, daily lock, tweaks
   ============================================================ */
import { useState, useRef } from "react";
import { TAROT_DECK } from "./data.js";
import { IntroScreen, TableScreen, ReadingScreen, LockedScreen } from "./screens.jsx";
import {
  useTweaks, TweaksPanel, TweakSection,
  TweakColor, TweakRadio, TweakSlider, TweakButton,
} from "./tweaks/TweaksPanel.jsx";

const DECK_COUNT = 78;
const STORE_KEY = "catTarot.play.v1";

function todayKey() {
  const d = new Date();
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
}
function loadSaved() {
  try {
    const raw = JSON.parse(localStorage.getItem(STORE_KEY) || "null");
    if (raw && raw.day === todayKey()) return raw.reading;
  } catch (e) {}
  return null;
}
function drawThree() {
  const idx = [];
  while (idx.length < 3) {
    const r = Math.floor(Math.random() * TAROT_DECK.length);
    if (!idx.includes(r)) idx.push(r);
  }
  return idx.map((i) => ({ card: TAROT_DECK[i], reversed: Math.random() < 0.32 }));
}

const TWEAK_DEFAULTS = {
  accent: "oklch(0.82 0.12 84)",
  backMotif: "oracle",
  anim: 1,
};

export default function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const saved = useRef(loadSaved()).current;
  const [phase, setPhase] = useState(saved ? "locked" : "intro");
  const [drawn, setDrawn] = useState(null);
  const [savedReading, setSavedReading] = useState(saved);

  const startReading = () => { setDrawn(drawThree()); setPhase("reading"); };

  const commitReading = (cards) => {
    const reading = cards.map((d) => ({ name: d.card.name, glyph: d.card.glyph, reversed: d.reversed }));
    try { localStorage.setItem(STORE_KEY, JSON.stringify({ day: todayKey(), reading })); } catch (e) {}
    setSavedReading(reading);
  };

  const devReset = () => {
    try { localStorage.removeItem(STORE_KEY); } catch (e) {}
    setSavedReading(null); setDrawn(null); setPhase("intro");
  };

  const stageStyle = { "--accent": t.accent, "--anim": String(t.anim) };

  return (
    <div className="stage" style={stageStyle}>
      {phase === "intro" && (
        <IntroScreen onDone={() => setPhase("table")} onSkip={() => setPhase("table")} />
      )}

      {phase === "table" && (
        <TableScreen deckCount={DECK_COUNT} backMotif={t.backMotif} onShuffled={startReading} />
      )}

      {phase === "reading" && drawn && (
        <ReadingScreen
          deckCount={DECK_COUNT}
          drawn={drawn}
          backMotif={t.backMotif}
          onComplete={commitReading}
          onRestart={() => setPhase("locked")}
        />
      )}

      {phase === "locked" && (
        <LockedScreen saved={savedReading} onDevReset={devReset} />
      )}

      <div className="pad-disclaimer">For entertainment only. The cat is not a licensed advisor of any kind.</div>

      <TweaksPanel>
        <TweakSection label="Atmosphere" />
        <TweakColor
          label="Candlelight"
          value={t.accent}
          options={[
            "oklch(0.82 0.12 84)",
            "oklch(0.78 0.12 24)",
            "oklch(0.80 0.11 155)",
            "oklch(0.74 0.12 300)",
            "oklch(0.80 0.10 230)",
          ]}
          onChange={(v) => setTweak("accent", v)}
        />
        <TweakRadio
          label="Card back"
          value={t.backMotif}
          options={["oracle", "🐾", "🌙"]}
          onChange={(v) => setTweak("backMotif", v)}
        />
        <TweakSlider
          label="Animation"
          value={t.anim}
          min={0.4} max={1.6} step={0.1}
          onChange={(v) => setTweak("anim", v)}
        />
        <TweakButton label="Reset daily reading" onClick={devReset} />
      </TweaksPanel>
    </div>
  );
}
