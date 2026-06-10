/* ============================================================
   CAT TAROT — Screens
   ============================================================ */
import { useState, useEffect, useRef } from "react";
import { Card, DeckFan, DeckStack, HoldButton, SleepingCat } from "./components.jsx";

const FOCUS_MSGS = [
  "Think of your question…",
  "The cat is pretending to listen.",
  "Focus your mind. Ignore the meow.",
  "Do not ask if the cat already knows.",
  "The cat is judging your aura. Politely.",
];

const FINAL_MSGS = [
  "The cat has spoken. Mostly nonsense, but spoken with confidence.",
  "Your destiny is set. The cat will deny all involvement.",
  "Trust the path ahead. Or don't. The cat is already napping.",
  "The threads of fate are tangled, much like the yarn under your couch.",
];

export const POS = [
  { label: "Past", icon: "☾" },
  { label: "Present", icon: "✦" },
  { label: "Future", icon: "☉" },
];

/* ---------------- INTRO ---------------- */
export function IntroScreen({ onDone, onSkip }) {
  const [msg, setMsg] = useState(0);
  const lines = ["The Cat Oracle is waking up", "Please wait while the cat judges your destiny", "Shuffling destiny. Also knocking things off the table"];
  useEffect(() => {
    const t = setInterval(() => setMsg((m) => (m + 1) % lines.length), 1400);
    const done = setTimeout(onDone, 4200);
    return () => { clearInterval(t); clearTimeout(done); };
  }, []);
  return (
    <div className="screen intro" data-screen-label="Intro">
      <button className="btn btn--ghost skip" onClick={onSkip}>Skip intro →</button>
      <div className="crystal">
        <span className="cat-orb">🔮</span>
        <span className="orb-base" />
      </div>
      <div className="center-col">
        <p className="eyebrow">A Fortune Most Feline</p>
        <h1 className="title">Mystic&nbsp;Cat&nbsp;Tarot</h1>
        <p className="instruct">
          {lines[msg]}<span className="loading-dots"><span>.</span><span>.</span><span>.</span></span>
        </p>
      </div>
    </div>
  );
}

/* ---------------- TABLE + FOCUS + SHUFFLE ---------------- */
export function TableScreen({ deckCount, backMotif, onShuffled }) {
  const [holding, setHolding] = useState(false);
  const [pct, setPct] = useState(0);
  const [focusDone, setFocusDone] = useState(false);
  const [msgIdx, setMsgIdx] = useState(0);
  const [aborted, setAborted] = useState(false);
  const [shuffling, setShuffling] = useState(false);
  const [showPaw, setShowPaw] = useState(false);

  useEffect(() => {
    if (!holding) return;
    setAborted(false);
    setMsgIdx(0);
    const t = setInterval(() => setMsgIdx((m) => (m + 1) % FOCUS_MSGS.length), 1300);
    return () => clearInterval(t);
  }, [holding]);

  const handleAbort = (isHolding) => {
    setHolding(isHolding);
    if (!isHolding && !focusDone && pct > 0.02 && pct < 1) {
      setAborted(true);
    }
  };

  const doShuffle = () => {
    setShuffling(true);
    setShowPaw(true);
    setTimeout(() => setShowPaw(false), 700);
    setTimeout(() => onShuffled(), 760);
  };

  return (
    <div className="screen" data-screen-label="Tarot Table">
      <div className="topbar">
        <p className="eyebrow">{focusDone ? "Step Two" : "Step One"}</p>
        <h2 className="subtitle">
          {focusDone ? "The cat is ready. Shuffle the deck." : "Press & hold for 5 seconds. Think of your question."}
        </h2>
      </div>

      <div className="table-area">
        <DeckStack count={deckCount} backMotif={backMotif} shuffling={shuffling} paw={showPaw} />
      </div>

      {!focusDone ? (
        <div className="hold-wrap">
          <HoldButton
            duration={5000}
            onComplete={() => { setFocusDone(true); setHolding(false); }}
            onHoldingChange={handleAbort}
            onProgress={setPct}
          />
          <p className="hold-msg">
            {holding ? FOCUS_MSGS[msgIdx]
              : aborted ? "😾 The cat lost concentration. Try again."
              : "Hold the orb and focus on your question."}
          </p>
          {holding && <p className="hold-pct">{Math.round(pct * 100)}%</p>}
        </div>
      ) : (
        <div className="hold-wrap" style={{ flex: "none", paddingBottom: "8px" }}>
          <button className="btn btn--primary" onClick={doShuffle} disabled={shuffling}>
            🐾 {shuffling ? "Shuffling…" : "Shuffle the deck"}
          </button>
          <p className="instruct">Let chaos decide.</p>
        </div>
      )}
    </div>
  );
}

/* ---------------- READING (pick → reveal → summary) ---------------- */
export function ReadingScreen({ deckCount, drawn, backMotif, onComplete, onRestart }) {
  // phase: 'pick' | 'reveal' | 'summary'
  const [phase, setPhase] = useState("pick");
  const [picks, setPicks] = useState([]);        // fan indices chosen, in order
  const [revealed, setRevealed] = useState([false, false, false]);
  const finalMsg = useRef(FINAL_MSGS[Math.floor(Math.random() * FINAL_MSGS.length)]).current;

  const SPREAD = 13;
  const deck = Array.from({ length: SPREAD });

  const pick = (i) => {
    if (picks.includes(i) || picks.length >= 3) return;
    const next = [...picks, i];
    setPicks(next);
    if (next.length === 3) setTimeout(() => setPhase("reveal"), 650);
  };

  const reveal = (slot) => {
    if (revealed[slot]) return;
    const next = [...revealed];
    next[slot] = true;
    setRevealed(next);
    if (next.every(Boolean)) {
      setTimeout(() => { setPhase("summary"); onComplete(drawn); }, 1000);
    }
  };

  const instruction =
    phase === "pick"
      ? `Pick 3 cards — Past, Present, Future. (${picks.length}/3)`
      : phase === "reveal"
      ? "Tap each card to reveal your fortune."
      : "Your reading is complete.";

  return (
    <div className="screen" data-screen-label="Reading">
      <div className="topbar">
        <p className="eyebrow">{phase === "summary" ? "The Verdict" : phase === "reveal" ? "Step Four" : "Step Three"}</p>
        <h2 className="subtitle">{instruction}</h2>
      </div>

      {phase !== "summary" && (
        <div className="slots" aria-label="Your three card positions">
          {POS.map((p, s) => {
            const filled = picks.length > s;
            return (
              <div className="slot" key={s}>
                <div className={"slot-frame" + (filled ? " filled" : "")}>
                  {filled ? (
                    <Card
                      card={drawn[s].card}
                      reversed={drawn[s].reversed}
                      faceUp={revealed[s]}
                      backMotif={backMotif}
                      onActivate={phase === "reveal" ? () => reveal(s) : undefined}
                      ariaLabel={revealed[s] ? `${drawn[s].card.name}${drawn[s].reversed ? ", reversed" : ""}` : `${p.label} — tap to reveal`}
                    />
                  ) : (
                    <span className="slot-num">{s + 1}</span>
                  )}
                  {phase === "reveal" && filled && !revealed[s] && <span className="tap-hint">tap ✦</span>}
                </div>
                <span className="slot-label"><span className="pos-icon">{p.icon}</span> {p.label}</span>
              </div>
            );
          })}
        </div>
      )}

      {phase === "pick" && (
        <div className="table-area">
          <DeckFan
            cards={deck}
            selectable
            selectedIndices={picks}
            onPick={pick}
            backMotif={backMotif}
          />
        </div>
      )}

      {phase === "reveal" && (
        <p className="instruct" style={{ marginTop: "auto", marginBottom: "auto" }}>
          {revealed.filter(Boolean).length}/3 revealed — the cat awaits your tap.
        </p>
      )}

      {phase === "summary" && (
        <div className="reading-scroll">
          {drawn.map((d, s) => (
            <div className="read-card" key={s}>
              <Card card={d.card} reversed={d.reversed} faceUp backMotif={backMotif} />
              <div>
                <div className="rc-pos"><span className="pos-icon" style={{ color: "var(--accent)" }}>{POS[s].icon}</span><span className="eyebrow">{POS[s].label}</span></div>
                <h3 className="rc-name">{d.card.name}</h3>
                <div className={"rc-orient" + (d.reversed ? " rev" : "")}>{d.reversed ? "⟲ Reversed" : "Upright"}</div>
                <p className="rc-meaning">{d.reversed ? d.card.rev : d.card.up}</p>
              </div>
            </div>
          ))}

          <div className="oracle-final">
            <div className="of-cat">😺</div>
            <h3 className="of-title">The Cat Oracle's Final Word</h3>
            <p className="of-text">{finalMsg}</p>
          </div>

          <div className="row gap-md" style={{ marginTop: "20px" }}>
            <button className="btn btn--primary" onClick={() => {
              const txt = drawn.map((d, s) => `${POS[s].label}: ${d.card.name}${d.reversed ? " (Reversed)" : ""}`).join(" · ");
              navigator.clipboard?.writeText(`🔮 My Mystic Cat Tarot reading — ${txt}`);
            }}>📋 Share my fate</button>
            <button className="btn btn--ghost" onClick={onRestart}>Come back tomorrow</button>
          </div>
          <p className="instruct" style={{ margin: "16px auto 0", color: "var(--ink-dim)" }}>
            The Cat Oracle grants one reading per day.
          </p>
        </div>
      )}
    </div>
  );
}

/* ---------------- DAILY LOCKED ---------------- */
export function LockedScreen({ saved, onDevReset }) {
  const [countdown, setCountdown] = useState("");
  useEffect(() => {
    const tick = () => {
      const now = new Date();
      const midnight = new Date(now); midnight.setHours(24, 0, 0, 0);
      const ms = midnight - now;
      const h = String(Math.floor(ms / 3.6e6)).padStart(2, "0");
      const m = String(Math.floor((ms % 3.6e6) / 6e4)).padStart(2, "0");
      const s = String(Math.floor((ms % 6e4) / 1000)).padStart(2, "0");
      setCountdown(`${h}:${m}:${s}`);
    };
    tick(); const t = setInterval(tick, 1000); return () => clearInterval(t);
  }, []);

  return (
    <div className="screen locked" data-screen-label="Daily Locked">
      <div className="col">
        <div className="sleeping-cat"><SleepingCat /></div>
        <div className="zzz"><span>z</span><span>z</span><span>Z</span></div>
      </div>
      <div className="center-col">
        <p className="eyebrow">The Oracle Rests</p>
        <h2 className="title" style={{ fontSize: "clamp(28px,8vw,48px)" }}>Come back tomorrow.</h2>
        <p className="instruct">The Cat Oracle has spoken today and is now napping. The cat needs a nap.</p>
        <div className="countdown">{countdown}</div>
      </div>

      {saved && (
        <div className="prev-reading">
          <p className="pr-title">Today's reading</p>
          <div className="prev-row">
            {saved.map((d, s) => (
              <div className="mini" key={s}>
                <div style={{ fontSize: "26px" }}>{d.glyph}</div>
                <div className="mini-pos">{POS[s].label}</div>
                <div className="mini-name">{d.name}{d.reversed ? " ⟲" : ""}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      <button className="link-btn" onClick={onDevReset}>↺ Reset for demo</button>
    </div>
  );
}
