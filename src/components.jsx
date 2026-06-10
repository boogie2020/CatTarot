/* ============================================================
   CAT TAROT — Shared components
   ============================================================ */
import { useState, useEffect, useRef, useCallback } from "react";

/* ============================================================
   Vector scenes for Minor Arcana cards without sheet artwork
   (Swords 2–10 and the court cards). Drawn to match the sheet's
   muted flat-panel style: pip cards show the classic N-symbol
   arrangement; courts show a cute round-eyed cat in rank headgear.
   ============================================================ */
const SUIT_THEME = {
  wands:     { panel: "#ead8b2", line: "#b08d52" },
  cups:      { panel: "#cfdfe6", line: "#7d9aa8" },
  swords:    { panel: "#d8dde5", line: "#8a93a3" },
  pentacles: { panel: "#dde6c6", line: "#94a06a" },
};

function SuitSymbol({ suit }) {
  if (suit === "swords") return (
    <g>
      <polygon points="0,-14 3,-10 3,6 -3,6 -3,-10" fill="#bfc8d2" stroke="#5a6470" strokeWidth="0.8" strokeLinejoin="round" />
      <polygon points="0,-14 0,6 3,6 3,-10" fill="#9aa6b2" opacity="0.55" />
      <rect x="-7" y="6" width="14" height="2.6" rx="1.3" fill="#caa24a" stroke="#8a6a25" strokeWidth="0.6" />
      <rect x="-1.8" y="8.6" width="3.6" height="5.4" rx="1.2" fill="#7a4a2a" />
      <circle cx="0" cy="15.4" r="2" fill="#caa24a" stroke="#8a6a25" strokeWidth="0.6" />
    </g>
  );
  if (suit === "wands") return (
    <g>
      <rect x="-2" y="-13" width="4" height="27" rx="2" fill="#9a6a3a" stroke="#6b4423" strokeWidth="0.7" />
      <ellipse cx="-4.5" cy="-9" rx="3.2" ry="1.8" fill="#7f9c54" transform="rotate(-35 -4.5 -9)" />
      <ellipse cx="4.5" cy="-5" rx="3.2" ry="1.8" fill="#7f9c54" transform="rotate(35 4.5 -5)" />
    </g>
  );
  if (suit === "cups") return (
    <g>
      <path d="M-8,-8 L8,-8 Q8,3 0,4 Q-8,3 -8,-8 Z" fill="#dcb55f" stroke="#8a6a25" strokeWidth="0.8" />
      <rect x="-1.6" y="4" width="3.2" height="6" fill="#dcb55f" stroke="#8a6a25" strokeWidth="0.6" />
      <ellipse cx="0" cy="11.5" rx="6.5" ry="2.2" fill="#dcb55f" stroke="#8a6a25" strokeWidth="0.7" />
      <ellipse cx="0" cy="-8" rx="8" ry="1.8" fill="#f0d9a0" stroke="#8a6a25" strokeWidth="0.6" />
    </g>
  );
  /* pentacles */
  return (
    <g>
      <circle r="11" fill="#e7c768" stroke="#8a6a25" strokeWidth="1" />
      <circle r="8.6" fill="none" stroke="#8a6a25" strokeWidth="0.5" />
      <path d="M0,-8.2 L4.82,6.63 L-7.8,-2.53 L7.8,-2.53 L-4.82,6.63 Z"
            fill="none" stroke="#8a6a25" strokeWidth="0.9" strokeLinejoin="round" />
    </g>
  );
}

/* Classic pip arrangements for ranks 2–10 (viewBox 100×130) */
const PIP_POS = {
  2:  [[50, 38], [50, 92]],
  3:  [[50, 27], [50, 65], [50, 103]],
  4:  [[33, 38], [67, 38], [33, 92], [67, 92]],
  5:  [[33, 38], [67, 38], [50, 65], [33, 92], [67, 92]],
  6:  [[33, 31], [67, 31], [33, 65], [67, 65], [33, 99], [67, 99]],
  7:  [[33, 31], [67, 31], [50, 48], [33, 65], [67, 65], [33, 99], [67, 99]],
  8:  [[33, 26], [67, 26], [33, 52], [67, 52], [33, 78], [67, 78], [33, 104], [67, 104]],
  9:  [[33, 26], [67, 26], [33, 52], [67, 52], [50, 65], [33, 78], [67, 78], [33, 104], [67, 104]],
  10: [[33, 26], [67, 26], [50, 39], [33, 52], [67, 52], [33, 78], [67, 78], [50, 91], [33, 104], [67, 104]],
};

function CourtHeadgear({ rank }) {
  if (rank === 11) return ( /* Page — jaunty cap with feather */
    <g>
      <ellipse cx="3" cy="-13.5" rx="8.5" ry="3.6" fill="#5f8a8b" stroke="#3e6263" strokeWidth="0.8" transform="rotate(-8 3 -13.5)" />
      <circle cx="3.5" cy="-16.5" r="1.4" fill="#3e6263" />
      <path d="M9,-15 Q14,-20 12.5,-24" stroke="#c25b4e" strokeWidth="1.3" fill="none" strokeLinecap="round" />
    </g>
  );
  if (rank === 12) return ( /* Knight — helm with plume */
    <g>
      <path d="M-9,-11 A9,7.5 0 0 1 9,-11 L9,-13.5 A9,7.5 0 0 0 -9,-13.5 Z" fill="#aab4bf" stroke="#5a6470" strokeWidth="0.8" />
      <path d="M-9,-12.5 A9,7.5 0 0 1 9,-12.5" fill="none" stroke="#5a6470" strokeWidth="0.8" />
      <path d="M0,-19 Q6,-26 2,-30 Q-3,-26 -4,-20" fill="#c25b4e" stroke="#8f3a30" strokeWidth="0.7" />
      <rect x="-9.5" y="-12.8" width="19" height="2.4" rx="1.2" fill="#8b95a1" stroke="#5a6470" strokeWidth="0.6" />
    </g>
  );
  if (rank === 13) return ( /* Queen — three-point crown */
    <g>
      <polygon points="-7.5,-12.5 -7.5,-19.5 -3.5,-15 0,-21 3.5,-15 7.5,-19.5 7.5,-12.5"
               fill="#e7c768" stroke="#8a6a25" strokeWidth="0.9" strokeLinejoin="round" />
      <circle cx="0" cy="-21" r="1.2" fill="#c25b4e" />
      <rect x="-7.5" y="-13.6" width="15" height="2" rx="1" fill="#caa24a" stroke="#8a6a25" strokeWidth="0.6" />
    </g>
  );
  /* King — five-point crown with gems */
  return (
    <g>
      <polygon points="-9,-12.5 -9,-21 -4.8,-15.5 0,-23 4.8,-15.5 9,-21 9,-12.5"
               fill="#e7c768" stroke="#8a6a25" strokeWidth="0.9" strokeLinejoin="round" />
      <circle cx="0" cy="-23" r="1.4" fill="#c25b4e" />
      <circle cx="-6.8" cy="-20" r="1" fill="#5f8a8b" />
      <circle cx="6.8" cy="-20" r="1" fill="#5f8a8b" />
      <rect x="-9" y="-13.8" width="18" height="2.2" rx="1.1" fill="#caa24a" stroke="#8a6a25" strokeWidth="0.6" />
    </g>
  );
}

function CourtCat({ rank }) {
  return (
    <g>
      {/* ears */}
      <polygon points="-13,-8 -9,-19 -3,-11" fill="#f3e7d3" stroke="#6b5b4a" strokeWidth="1" strokeLinejoin="round" />
      <polygon points="13,-8 9,-19 3,-11" fill="#f3e7d3" stroke="#6b5b4a" strokeWidth="1" strokeLinejoin="round" />
      <polygon points="-10.5,-10.5 -8.7,-16 -5.5,-11.5" fill="#e8b3a0" />
      <polygon points="10.5,-10.5 8.7,-16 5.5,-11.5" fill="#e8b3a0" />
      {/* head */}
      <ellipse cx="0" cy="0" rx="14" ry="13" fill="#f3e7d3" stroke="#6b5b4a" strokeWidth="1.1" />
      {/* forehead stripes */}
      <path d="M-3,-11.5 L-2.2,-8.7 M0,-12.2 L0,-8.9 M3,-11.5 L2.2,-8.7" stroke="#c9b294" strokeWidth="1.1" strokeLinecap="round" fill="none" />
      {/* big round eyes */}
      <circle cx="-5.2" cy="-1" r="2.7" fill="#3c3530" />
      <circle cx="5.2" cy="-1" r="2.7" fill="#3c3530" />
      <circle cx="-4.4" cy="-1.9" r="1" fill="#fff" />
      <circle cx="6" cy="-1.9" r="1" fill="#fff" />
      {/* rosy cheeks */}
      <ellipse cx="-8.5" cy="3.5" rx="2.4" ry="1.5" fill="#f0b9a8" opacity="0.7" />
      <ellipse cx="8.5" cy="3.5" rx="2.4" ry="1.5" fill="#f0b9a8" opacity="0.7" />
      {/* nose + smile */}
      <polygon points="-1.4,2.6 1.4,2.6 0,4.4" fill="#d98a7a" />
      <path d="M0,4.4 Q0,6.2 -2.2,6.6 M0,4.4 Q0,6.2 2.2,6.6" stroke="#6b5b4a" strokeWidth="0.9" fill="none" strokeLinecap="round" />
      {/* whiskers */}
      <path d="M-13,1 L-20,0 M-13,3.5 L-19.6,4.4 M13,1 L20,0 M13,3.5 L19.6,4.4" stroke="#6b5b4a" strokeWidth="0.7" strokeLinecap="round" />
      <CourtHeadgear rank={rank} />
    </g>
  );
}

export function MinorScene({ suit, rank }) {
  const theme = SUIT_THEME[suit] || SUIT_THEME.wands;
  const isCourt = rank >= 11;
  const pips = PIP_POS[rank] || [[50, 65]];
  const pipScale = rank >= 8 ? 0.85 : 0.95;
  return (
    <svg className="scene-svg" viewBox="0 0 100 130" aria-hidden="true">
      <rect x="6" y="3" width="88" height="124" rx="5" fill={theme.panel} stroke={theme.line} strokeWidth="1" />
      <rect x="9.5" y="6.5" width="81" height="117" rx="3" fill="none" stroke={theme.line} strokeWidth="0.6" opacity="0.5" />
      {isCourt ? (
        <>
          <g transform="translate(50,48) scale(1.35)"><CourtCat rank={rank} /></g>
          <g transform="translate(50,103) scale(1.1)"><SuitSymbol suit={suit} /></g>
        </>
      ) : (
        pips.map(([x, y], i) => (
          <g key={i} transform={`translate(${x},${y}) scale(${pipScale})`}><SuitSymbol suit={suit} /></g>
        ))
      )}
    </svg>
  );
}

/* ---- The sleeping Cat Oracle (daily-locked screen) ---- */
export function SleepingCat() {
  return (
    <svg className="sleep-svg" viewBox="0 0 200 132" role="img" aria-label="The Cat Oracle, fast asleep">
      {/* body loaf */}
      <ellipse cx="105" cy="90" rx="58" ry="30" fill="#f3e7d3" stroke="#6b5b4a" strokeWidth="2.2" />
      {/* body stripes */}
      <path d="M126,64 Q129,72 127,78 M140,68 Q143,75 141,81 M152,75 Q155,81 153,86"
            stroke="#c9b294" strokeWidth="3" fill="none" strokeLinecap="round" />
      {/* curled tail */}
      <path d="M160,100 Q186,104 188,84 Q189,68 172,72" fill="none" stroke="#6b5b4a" strokeWidth="14" strokeLinecap="round" />
      <path d="M160,100 Q186,104 188,84 Q189,68 172,72" fill="none" stroke="#f3e7d3" strokeWidth="10" strokeLinecap="round" />
      <path d="M176,69 L180,78 M183,73 L186,81" stroke="#c9b294" strokeWidth="2.5" strokeLinecap="round" />
      {/* tucked front paws */}
      <ellipse cx="86" cy="116" rx="10" ry="5.5" fill="#f3e7d3" stroke="#6b5b4a" strokeWidth="1.8" />
      <ellipse cx="108" cy="118" rx="10" ry="5.5" fill="#f3e7d3" stroke="#6b5b4a" strokeWidth="1.8" />
      <path d="M83,113 L83,118 M89,113.5 L89,118.5 M105,115 L105,120 M111,115.5 L111,120.5"
            stroke="#6b5b4a" strokeWidth="1" strokeLinecap="round" opacity="0.6" />
      {/* ears */}
      <polygon points="40,50 45,28 60,40" fill="#f3e7d3" stroke="#6b5b4a" strokeWidth="2" strokeLinejoin="round" />
      <polygon points="70,39 82,24 90,46" fill="#f3e7d3" stroke="#6b5b4a" strokeWidth="2" strokeLinejoin="round" />
      <polygon points="45,45 47.5,33 55,40" fill="#e8b3a0" />
      <polygon points="74,38 81,30 84,42" fill="#e8b3a0" />
      {/* head */}
      <ellipse cx="62" cy="66" rx="31" ry="27" fill="#f3e7d3" stroke="#6b5b4a" strokeWidth="2.2" />
      {/* forehead stripes */}
      <path d="M56,42 L57.5,48 M63,40.5 L63,47 M70,42 L68.5,48" stroke="#c9b294" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      {/* closed eyes — content little arcs */}
      <path d="M46,64 Q52,69 58,64 M72,64 Q78,69 84,64" stroke="#4a4038" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      {/* rosy cheeks */}
      <ellipse cx="44" cy="74" rx="5" ry="3" fill="#f0b9a8" opacity="0.7" />
      <ellipse cx="86" cy="74" rx="5" ry="3" fill="#f0b9a8" opacity="0.7" />
      {/* nose + sleepy smile */}
      <polygon points="62.5,71 67.5,71 65,74" fill="#d98a7a" />
      <path d="M65,74 Q65,77 61.5,77.5 M65,74 Q65,77 68.5,77.5" stroke="#6b5b4a" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      {/* whiskers */}
      <path d="M34,68 L20,66 M34,73 L21,77 M90,68 L103,66 M90,73 L102,77"
            stroke="#6b5b4a" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

/* ---- A single tarot card (flippable) ---- */
export function Card({ card, faceUp = false, reversed = false, backMotif = "oracle", simple = false, onActivate, ariaLabel }) {
  const cls = ["card"];
  if (faceUp) cls.push("flipped");
  if (reversed) cls.push("reversed");
  const interactive = !!onActivate;
  const handleKey = (e) => {
    if (interactive && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); onActivate(); }
  };
  const renderMotif = () => {
    if (simple) return null;
    if (backMotif === "oracle") return <img className="back-img" src="/assets/card-back.png" alt="" draggable="false" />;
    return <span className="back-motif">{backMotif}</span>;
  };
  return (
    <div
      className={cls.join(" ")}
      onClick={interactive ? onActivate : undefined}
      onKeyDown={interactive ? handleKey : undefined}
      role={interactive ? "button" : "img"}
      tabIndex={interactive ? 0 : undefined}
      aria-label={ariaLabel || (faceUp && card ? `${card.name}${reversed ? ", reversed" : ""}` : "Face-down tarot card — the Cat Oracle")}
      style={{ containerType: "inline-size" }}
    >
      <div className="card-inner">
        {/* BACK */}
        <div className="face face--back" aria-hidden={faceUp}>
          {backMotif === "oracle" ? null : <div className="back-frame" />}
          {renderMotif()}
        </div>
        {/* FRONT */}
        <div className="face face--front" aria-hidden={!faceUp}>
          {card && card.img
            ? <img className="front-img" src={card.img} alt={card.name} draggable="false" />
            : (
              <>
                <div className="front-frame" />
                <span className="num">{card ? card.n : ""}</span>
                <div className="scene">
                  {card && card.suit
                    ? <MinorScene suit={card.suit} rank={card.rank} />
                    : <span className="glyph">{card ? card.glyph : "🐈"}</span>}
                </div>
                <p className="cname">{card ? card.name : ""}</p>
              </>
            )}
        </div>
      </div>
    </div>
  );
}

/* Measure an element's width, reactively */
function useWidth() {
  const ref = useRef(null);
  const [w, setW] = useState(0);
  useEffect(() => {
    if (!ref.current) return;
    const ro = new ResizeObserver((e) => setW(e[0].contentRect.width));
    ro.observe(ref.current);
    setW(ref.current.getBoundingClientRect().width);
    return () => ro.disconnect();
  }, []);
  return [ref, w];
}

/* Elegant fan layout: explicit horizontal offset + tilt + parabolic arc. */
function fanTransforms(n, containerW) {
  const cardW = Math.max(72, Math.min(116, containerW * 0.2));
  const usable = Math.max(0, containerW - cardW - 6);
  const step = n > 1 ? Math.min(usable / (n - 1), cardW * 0.92) : 0;
  const spreadDeg = n <= 15 ? 54 : 40;   // total tilt across the fan
  const arcLift = 60;                    // px — how far the edge cards drop
  const out = [];
  for (let i = 0; i < n; i++) {
    const t = n > 1 ? i / (n - 1) - 0.5 : 0;   // -0.5 … 0.5
    const x = t * step * (n - 1);
    const rot = t * spreadDeg;
    const y = Math.pow(t * 2, 2) * arcLift;
    out.push({ x, rot, y, cardW });
  }
  return out;
}

/* ---- A stacked deck (the full 78 as a handsome pile) ---- */
export function DeckStack({ count = 78, backMotif = "🐾", shuffling = false, paw = false }) {
  const layers = Array.from({ length: Math.min(count, 60) });
  return (
    <div className={"deck-stack" + (shuffling ? " shuffling" : "")}
         role="img" aria-label={`A deck of ${count} tarot cards, face down`}>
      {layers.map((_, i) => (
        <div className="stack-card" key={i}
             style={{ transform: `translate(${(i - layers.length / 2) * 0.5}px, ${-i * 0.7}px) rotate(${(i % 2 ? 1 : -1) * (0.3 + i * 0.02)}deg)`, zIndex: i }}>
          <Card backMotif={backMotif} />
        </div>
      ))}
      <div className="deck-count">78 cards</div>
      {paw && <span className="paw-swipe">🐾</span>}
    </div>
  );
}

/* ---- The fanned deck (selectable spread) ---- */
export function DeckFan({
  cards, selectable = false, selectedIndices = [], onPick,
  shuffling = false, backMotif = "🐾", paw = false,
}) {
  const n = cards.length;
  const [ref, w] = useWidth();
  const layout = fanTransforms(n, w || 360);

  const fanCls = ["fan"];
  if (selectable) fanCls.push("selectable");
  if (shuffling) fanCls.push("shuffling");

  return (
    <div className={fanCls.join(" ")} ref={ref} role={selectable ? "group" : undefined}
         aria-label={selectable ? "Tarot deck — choose three cards" : "Tarot deck of seventy-eight cards"}>
      {cards.map((card, i) => {
        const L = layout[i] || { x: 0, rot: 0, y: 0, cardW: 80 };
        const picked = selectedIndices.includes(i);
        const blocked = selectable && selectedIndices.length >= 3 && !picked;
        const cc = ["fan-card"];
        if (picked) cc.push("lifted");
        if (blocked) cc.push("disabled");
        const style = {
          width: `${L.cardW}px`,
          transform: `translateX(-50%) translate(${L.x}px, ${L.y}px) rotate(${L.rot}deg)`,
          zIndex: i,
        };
        const Tag = selectable ? "button" : "div";
        const extra = selectable
          ? {
              onClick: () => !picked && selectedIndices.length < 3 && onPick && onPick(i),
              "aria-label": picked ? "Card selected" : `Pick card ${i + 1}`,
              "aria-disabled": blocked || picked,
              disabled: blocked,
              style: { ...style, border: "none", background: "none", padding: 0, cursor: picked ? "default" : "pointer" },
            }
          : { style };
        return (
          <Tag className={cc.join(" ")} key={i} {...extra}>
            <Card backMotif={backMotif} />
          </Tag>
        );
      })}
      {paw && <span className="paw-swipe">🐾</span>}
    </div>
  );
}

/* ---- Press & hold focus button with progress ring ---- */
export function HoldButton({ duration = 5000, onComplete, onHoldingChange, onProgress }) {
  const [holding, setHolding] = useState(false);
  const [progress, setProgress] = useState(0);
  const raf = useRef(0);
  const startT = useRef(0);
  const doneRef = useRef(false);

  const R = 46;
  const C = 2 * Math.PI * R;

  const stop = useCallback(() => {
    cancelAnimationFrame(raf.current);
  }, []);

  const reset = useCallback((report = true) => {
    stop();
    setHolding(false);
    setProgress(0);
    onProgress && onProgress(0);
    if (report) onHoldingChange && onHoldingChange(false);
  }, [stop, onProgress, onHoldingChange]);

  const tick = useCallback((now) => {
    const p = Math.min(1, (now - startT.current) / duration);
    setProgress(p);
    onProgress && onProgress(p);
    if (p >= 1) {
      if (!doneRef.current) {
        doneRef.current = true;
        setHolding(false);
        onHoldingChange && onHoldingChange(false);
        onComplete && onComplete();
      }
      return;
    }
    raf.current = requestAnimationFrame(tick);
  }, [duration, onComplete, onHoldingChange, onProgress]);

  const begin = useCallback(() => {
    if (doneRef.current || holding) return;
    setHolding(true);
    onHoldingChange && onHoldingChange(true);
    startT.current = performance.now();
    raf.current = requestAnimationFrame(tick);
  }, [holding, tick, onHoldingChange]);

  const end = useCallback(() => {
    if (doneRef.current) return;
    if (holding && progress < 1) reset(true);
  }, [holding, progress, reset]);

  useEffect(() => () => stop(), [stop]);

  const onKeyDown = (e) => { if ((e.key === " " || e.key === "Enter") && !e.repeat) { e.preventDefault(); begin(); } };
  const onKeyUp = (e) => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); end(); } };

  const offset = C * (1 - progress);

  return (
    <button
      className="hold-btn"
      data-holding={holding}
      onPointerDown={(e) => { e.currentTarget.setPointerCapture?.(e.pointerId); begin(); }}
      onPointerUp={end}
      onPointerLeave={end}
      onPointerCancel={end}
      onKeyDown={onKeyDown}
      onKeyUp={onKeyUp}
      aria-label="Press and hold for five seconds to focus on your question"
    >
      <svg className="ring-svg" viewBox="0 0 100 100" aria-hidden="true">
        <circle className="ring-bg" cx="50" cy="50" r={R} />
        <circle className="ring-fg" cx="50" cy="50" r={R}
                strokeDasharray={C} strokeDashoffset={offset} />
      </svg>
      <div className="ring-core">
        <span className="core-cat">{holding ? "🙀" : "😼"}</span>
        <span className="core-label">{holding ? "focus…" : "hold"}</span>
      </div>
    </button>
  );
}
