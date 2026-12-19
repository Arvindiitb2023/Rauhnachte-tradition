import { useState, useMemo } from 'react';
import Flame from './Flame.jsx';

// Deterministic fold variant & tint derived strictly from id (never from wish text)
function idHash(id) {
  let h = 0;
  const s = String(id);
  for (let i = 0; i < s.length; i++) {
    h = (h * 31 + s.charCodeAt(i)) | 0;
  }
  return Math.abs(h);
}

const PAPER_TINTS = [
  'linear-gradient(158deg, #f6efe2 0%, #e7dac2 58%, #d4c09e 100%)',
  'linear-gradient(164deg, #f2eadb 0%, #e2d3b8 55%, #ceb894 100%)',
  'linear-gradient(152deg, #f8f1e4 0%, #e9ddc5 60%, #d8c5a3 100%)',
  'linear-gradient(168deg, #f1e8d6 0%, #dfd0b4 55%, #cab38d 100%)',
];

// Jagged organic contour shared by both the cut mask and the glowing ember edge
const JAG_EDGE =
  'M -12 152 L -2 146 L 10 153 L 22 142 L 34 149 L 47 139 L 60 147 L 72 138 L 85 148 L 98 140 L 111 149 L 122 144 L 134 152';

const CUT_POLYGON = `${JAG_EDGE} L 134 380 L -12 380 Z`;

function FoldedPaper({ w, live, isFinal, onSelect, zIndex }) {
  const [hovered, setHovered] = useState(false);
  const hash = useMemo(() => idHash(w.id), [w.id]);
  const variant = hash % 4;
  const tint = PAPER_TINTS[hash % PAPER_TINTS.length];

  // Safely map legacy saved coordinates [6..84, 6..76] into padded center anchors
  const leftPct = 13 + ((Math.min(Math.max(w.x ?? 50, 0), 90) / 90) * 74);
  const topPct = 17 + ((Math.min(Math.max(w.y ?? 50, 0), 82) / 82) * 65);
  const rot = w.r ?? 0;

  const restingTransform = isFinal
    ? undefined
    : hovered && live
      ? `translate(-50%, calc(-50% - 10px)) rotate(${(rot * 0.12).toFixed(1)}deg) scale(1.06)`
      : `translate(-50%, -50%) rotate(${rot}deg)`;

  return (
    <button
      type="button"
      aria-label={isFinal ? 'The final folded wish — unfold it' : 'A folded wish paper'}
      disabled={!live}
      className={`folded-paper ${live ? 'is-live' : 'is-resting'} ${isFinal ? 'is-final final-float' : ''}`}
      style={{
        left: isFinal ? '50%' : `${leftPct}%`,
        top: isFinal ? '52%' : `${topPct}%`,
        width: isFinal ? 'clamp(88px, 22vw, 114px)' : 'clamp(48px, 11.8vw, 68px)',
        height: isFinal ? 'clamp(114px, 28vw, 146px)' : 'clamp(62px, 15.2vw, 88px)',
        zIndex: isFinal ? 20 : zIndex,
        transform: restingTransform,
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      onClick={() => onSelect(w, leftPct, topPct, rot)}
    >
      <span className="folded-paper-body block" style={{ background: tint }}>
        {/* Variant 0: classic envelope flap */}
        {variant === 0 && (
          <>
            <span
              className="absolute inset-x-0 top-0 h-[48%]"
              style={{
                background: 'linear-gradient(180deg, rgba(255,253,246,0.58) 0%, rgba(168,140,98,0.2) 100%)',
                clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
              }}
            />
            <span
              className="absolute inset-x-0 top-0 h-[48%]"
              style={{
                background: 'transparent',
                clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                boxShadow: 'inset 0 -1px 0 rgba(92, 70, 42, 0.3)',
              }}
            />
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 w-full h-full opacity-35">
              <polyline points="0,0 50,48 100,0" fill="none" stroke="#6f5737" strokeWidth="1.2" />
            </svg>
          </>
        )}

        {/* Variant 1: diagonal folded sheet */}
        {variant === 1 && (
          <>
            <span
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(132deg, rgba(255,252,245,0.32) 0%, rgba(255,252,245,0.08) 48%, rgba(112,88,56,0.18) 50%, transparent 56%)',
              }}
            />
            <svg viewBox="0 0 100 120" preserveAspectRatio="none" className="absolute inset-0 w-full h-full opacity-28">
              <line x1="0" y1="58" x2="100" y2="58" stroke="#755c3c" strokeWidth="1" />
              <line x1="0" y1="60" x2="100" y2="60" stroke="#fffaf0" strokeWidth="1" />
            </svg>
          </>
        )}

        {/* Variant 2: trifold pocket note */}
        {variant === 2 && (
          <svg viewBox="0 0 100 120" preserveAspectRatio="none" className="absolute inset-0 w-full h-full">
            <rect x="0" y="0" width="100" height="40" fill="rgba(255,252,244,0.36)" />
            <rect x="0" y="80" width="100" height="40" fill="rgba(128,102,68,0.12)" />
            <line x1="0" y1="40" x2="100" y2="40" stroke="#6f5737" strokeOpacity="0.28" strokeWidth="1.2" />
            <line x1="0" y1="80" x2="100" y2="80" stroke="#6f5737" strokeOpacity="0.2" strokeWidth="1" />
          </svg>
        )}

        {/* Variant 3: cross-folded letter with tiny crease shadow */}
        {variant === 3 && (
          <svg viewBox="0 0 100 120" preserveAspectRatio="none" className="absolute inset-0 w-full h-full">
            <rect x="50" y="0" width="50" height="60" fill="rgba(126,100,66,0.08)" />
            <rect x="0" y="60" width="50" height="60" fill="rgba(126,100,66,0.1)" />
            <line x1="0" y1="60" x2="100" y2="60" stroke="#6f5737" strokeOpacity="0.26" strokeWidth="1.1" />
            <line x1="50" y1="0" x2="50" y2="120" stroke="#6f5737" strokeOpacity="0.2" strokeWidth="1" />
          </svg>
        )}

        {/* Subtle antique wax seal hint on the final waiting letter */}
        {isFinal && (
          <span
            className="absolute left-1/2 top-[48%] -translate-x-1/2 -translate-y-1/2 w-6 h-6 sm:w-7 sm:h-7 rounded-full flex items-center justify-center"
            style={{
              background: 'radial-gradient(circle at 35% 30%, #e4c68b 0%, #ad8442 62%, #6e5022 100%)',
              boxShadow: '0 3px 10px rgba(0,0,0,0.42), inset 0 1px 1.5px rgba(255,244,218,0.7)',
            }}
          >
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z" fill="#2c1e0c" fillOpacity="0.72" />
            </svg>
          </span>
        )}
      </span>
    </button>
  );
}

function BurningPaper({ origin }) {
  const sparks = useMemo(
    () => [
      { left: '22%', bottom: '28px', size: 2.5, dx: '-28px', dy: '-140px', dur: '2.4s', delay: '1.0s', color: '#ffd984' },
      { left: '38%', bottom: '20px', size: 3.2, dx: '18px', dy: '-165px', dur: '2.6s', delay: '1.15s', color: '#ffaa44' },
      { left: '54%', bottom: '26px', size: 2.2, dx: '-16px', dy: '-180px', dur: '2.3s', delay: '1.35s', color: '#ffe8a8' },
      { left: '68%', bottom: '18px', size: 3, dx: '34px', dy: '-150px', dur: '2.5s', delay: '1.5s', color: '#ff8a2b' },
      { left: '30%', bottom: '52px', size: 2.6, dx: '-38px', dy: '-155px', dur: '2.4s', delay: '1.75s', color: '#ffc266' },
      { left: '62%', bottom: '48px', size: 2.8, dx: '24px', dy: '-172px', dur: '2.5s', delay: '1.95s', color: '#ffe09e' },
      { left: '46%', bottom: '74px', size: 3.4, dx: '10px', dy: '-168px', dur: '2.2s', delay: '2.2s', color: '#ff9a38' },
      { left: '24%', bottom: '86px', size: 2, dx: '-22px', dy: '-145px', dur: '2.1s', delay: '2.45s', color: '#fff0be' },
      { left: '72%', bottom: '92px', size: 2.4, dx: '28px', dy: '-150px', dur: '2.1s', delay: '2.65s', color: '#ffb84d' },
      { left: '48%', bottom: '110px', size: 2.8, dx: '-12px', dy: '-160px', dur: '1.9s', delay: '2.9s', color: '#ff9c3b' },
      { left: '35%', bottom: '118px', size: 2, dx: '20px', dy: '-142px', dur: '1.8s', delay: '3.1s', color: '#ffe49c' },
      { left: '58%', bottom: '124px', size: 2.2, dx: '-18px', dy: '-140px', dur: '1.7s', delay: '3.25s', color: '#ffbf5e' },
    ],
    []
  );

  const wisps = useMemo(
    () => [
      { left: '34%', bottom: '50px', size: 58, dx1: '-14px', dx2: '16px', dur: '3.0s', delay: '1.05s' },
      { left: '48%', bottom: '70px', size: 70, dx1: '18px', dx2: '-12px', dur: '3.1s', delay: '1.55s' },
      { left: '28%', bottom: '95px', size: 52, dx1: '-20px', dx2: '8px', dur: '2.9s', delay: '2.1s' },
      { left: '56%', bottom: '115px', size: 64, dx1: '12px', dx2: '-18px', dur: '2.8s', delay: '2.65s' },
    ],
    []
  );

  return (
    <>
      {/* Subtle amber flash radiating onto the candle & sky during release */}
      <div
        className="burn-ambient-flash pointer-events-none absolute left-1/2 bottom-[70px] rounded-full"
        style={{
          width: 380,
          height: 320,
          background:
            'radial-gradient(circle, rgba(255, 166, 68, 0.34) 0%, rgba(224, 108, 32, 0.12) 42%, transparent 72%)',
        }}
        aria-hidden="true"
      />

      <div
        className="burn-stage"
        style={{
          '--burn-dx': `${origin.dx}px`,
          '--burn-dy': `${origin.dy}px`,
          '--burn-r': `${origin.r}deg`,
        }}
        aria-hidden="true"
      >
        {/* Curling translucent smoke wisps */}
        {wisps.map((sm, i) => (
          <span
            key={i}
            className="smoke-wisp"
            style={{
              left: sm.left,
              bottom: sm.bottom,
              width: sm.size,
              height: sm.size,
              '--smoke-dx1': sm.dx1,
              '--smoke-dx2': sm.dx2,
              '--smoke-dur': sm.dur,
              '--smoke-delay': sm.delay,
            }}
          />
        ))}

        {/* The physical paper lifting from the table & burning smoothly upward */}
        <div className="burn-paper-lift">
          <svg
            viewBox="0 0 120 156"
            className="w-full h-full overflow-visible burn-paper-fade"
            style={{ filter: 'drop-shadow(0 16px 26px rgba(0, 0, 0, 0.6))' }}
          >
            <defs>
              <linearGradient id="burn-paper-grad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#f5edde" />
                <stop offset="56%" stopColor="#e5d5b9" />
                <stop offset="100%" stopColor="#cbb48e" />
              </linearGradient>

              <clipPath id="paper-bounds">
                <rect x="0" y="0" width="120" height="156" rx="2.5" />
              </clipPath>

              {/* Mask hides everything below the jagged rising cut line */}
              <mask id="burn-progress-mask">
                <rect x="-20" y="-20" width="160" height="220" fill="#ffffff" />
                <g className="burn-travel">
                  <path d={CUT_POLYGON} fill="#000000" />
                </g>
              </mask>

              <filter id="ember-blur" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="4.5" />
              </filter>
            </defs>

            {/* Unburned paper body clipped strictly by the advancing mask */}
            <g mask="url(#burn-progress-mask)">
              <rect x="0" y="0" width="120" height="156" rx="2.5" fill="url(#burn-paper-grad)" />
              {/* Subtle envelope crease lines */}
              <polyline
                points="0,0 60,72 120,0"
                fill="none"
                stroke="#6e5435"
                strokeOpacity="0.22"
                strokeWidth="1.2"
              />
              <line x1="0" y1="88" x2="120" y2="88" stroke="#6e5435" strokeOpacity="0.14" strokeWidth="1" />
            </g>

            {/* Synchronized char + glowing ember lip clipped inside paper bounds */}
            <g clipPath="url(#paper-bounds)">
              <g className="burn-travel burn-ember-glow">
                {/* Dark charred rim creeping just above the ember */}
                <path
                  d={JAG_EDGE}
                  fill="none"
                  stroke="#1f1108"
                  strokeWidth="13"
                  strokeLinejoin="round"
                  transform="translate(0, -6)"
                />
                {/* Scorched amber band */}
                <path
                  d={JAG_EDGE}
                  fill="none"
                  stroke="#8c360b"
                  strokeWidth="7"
                  strokeLinejoin="round"
                  transform="translate(0, -3)"
                />
                {/* Soft radiant fire halo */}
                <path
                  d={JAG_EDGE}
                  fill="none"
                  stroke="#ff7b24"
                  strokeWidth="10"
                  strokeLinejoin="round"
                  filter="url(#ember-blur)"
                />
                {/* Crisp glowing ember core */}
                <path
                  d={JAG_EDGE}
                  fill="none"
                  stroke="#ffebad"
                  strokeWidth="2.8"
                  strokeLinejoin="round"
                />
              </g>
            </g>
          </svg>
        </div>

        {/* Fine floating ember sparks */}
        {sparks.map((sp, i) => (
          <span
            key={i}
            className="ember-spark"
            style={{
              left: sp.left,
              bottom: sp.bottom,
              width: sp.size,
              height: sp.size,
              backgroundColor: sp.color,
              boxShadow: `0 0 9px ${sp.color}`,
              '--sp-dx': sp.dx,
              '--sp-dy': sp.dy,
              '--sp-dur': sp.dur,
              '--sp-delay': sp.delay,
            }}
          />
        ))}
      </div>
    </>
  );
}

export default function Ritual({ s, remaining, burning, canBurn, canReveal, burnedToday, night, onPick }) {
  const [burnOrigin, setBurnOrigin] = useState({ dx: 0, dy: -180, r: 0 });
  const live = canBurn || canReveal;
  const isResting = burnedToday && !burning;
  const isFinalWaiting = remaining.length === 1;

  const handleSelect = (w, leftPct, topPct, rot) => {
    if (canBurn) {
      // Translate clicked altar paper location into rough vector toward the flame
      const dx = Math.round((leftPct - 50) * 3.1);
      const dy = Math.round(-280 + topPct * 2.1);
      setBurnOrigin({ dx, dy, r: rot });
    }
    onPick(w);
  };

  const promptKey = burning
    ? 'burning'
    : canReveal
      ? 'reveal'
      : burnedToday
        ? isFinalWaiting
          ? 'done-final'
          : 'done-day'
        : `night-${night}`;

  return (
    <section className="stage-enter w-full max-w-2xl mx-auto">
      {/* Delicate 12-night celestial progression arc + 13th kept star */}
      <div className="flex flex-col items-center mb-5" aria-label={`Night ${s.burned.length} of 12 completed`}>
        <div className="flex items-center gap-2 sm:gap-2.5">
          {[...Array(12)].map((_, i) => {
            const done = i < s.burned.length;
            const current = !burnedToday && !isFinalWaiting && i === s.burned.length;
            return (
              <span
                key={i}
                className="relative flex items-center justify-center"
                style={{ width: 12, height: 12 }}
              >
                {current && (
                  <span
                    className="night-pulse absolute inset-0 rounded-full"
                    style={{ border: '1px solid rgba(229, 203, 148, 0.7)' }}
                  />
                )}
                <span
                  className="block rounded-full transition-all duration-700"
                  style={{
                    width: done ? 5.5 : current ? 6 : 3.5,
                    height: done ? 5.5 : current ? 6 : 3.5,
                    background: done
                      ? 'var(--amber)'
                      : current
                        ? 'var(--gold-bright)'
                        : 'rgba(142, 150, 166, 0.25)',
                    boxShadow: done
                      ? '0 0 10px rgba(232, 156, 66, 0.7)'
                      : current
                        ? '0 0 8px rgba(229, 203, 148, 0.7)'
                        : 'none',
                  }}
                />
              </span>
            );
          })}

          {/* Quiet hairline separator before the 13th star */}
          <span
            className="h-px w-4 mx-0.5"
            style={{ background: 'rgba(201, 169, 110, 0.35)' }}
            aria-hidden="true"
          />

          {/* The 13th wish — the one that stays */}
          <span
            title="The final wish"
            className="flex items-center justify-center"
            style={{ width: 16, height: 16 }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
              <path
                d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z"
                fill={isFinalWaiting ? '#e5cb94' : 'transparent'}
                stroke="#c9a96e"
                strokeWidth="1.6"
                style={{
                  filter: isFinalWaiting ? 'drop-shadow(0 0 6px rgba(229, 203, 148, 0.85))' : 'none',
                }}
              />
            </svg>
          </span>
        </div>

        <span className="eyebrow mt-3" style={{ color: 'var(--muted)' }}>
          {canReveal
            ? 'The Final Night'
            : burnedToday && isFinalWaiting
              ? 'Twelve Released · One Remains'
              : `Night ${night} of 12`}
        </span>
      </div>

      {/* Serene editorial guidance prompt */}
      <div
        key={promptKey}
        className="prompt-fade text-center max-w-md mx-auto px-2 min-h-[3.8rem] flex flex-col justify-center mb-3"
      >
        {burning && (
          <p className="text-[1.25rem] sm:text-[1.35rem] italic text-[var(--gold-bright)] font-light">
            Releasing tonight’s wish into the dark…
          </p>
        )}
        {canBurn && !burning && (
          <p className="text-[1.2rem] sm:text-[1.32rem] text-[var(--ivory-soft)] font-light leading-relaxed">
            Choose a folded paper without overthinking it, and let the flame carry it away.
          </p>
        )}
        {isResting && !isFinalWaiting && (
          <p className="text-[1.18rem] sm:text-[1.28rem] text-[var(--muted)] font-light leading-relaxed">
            Tonight’s wish is released.{' '}
            <span className="text-[var(--ivory-soft)]">{remaining.length} papers</span> still wait in silence. Return tomorrow.
          </p>
        )}
        {isResting && isFinalWaiting && (
          <p className="text-[1.18rem] sm:text-[1.28rem] text-[var(--ivory-soft)] font-light leading-relaxed">
            Twelve wishes have turned to smoke. One paper waits in stillness—return tomorrow to unfold it.
          </p>
        )}
        {canReveal && (
          <p className="text-[1.22rem] sm:text-[1.35rem] text-[var(--gold-bright)] font-light leading-relaxed">
            Only one letter remains. Touch it to unfold the wish you will carry.
          </p>
        )}
      </div>

      {/* Open nocturnal altar (no boxy container borders!) */}
      <div
        className="relative w-full mx-auto"
        style={{ height: 'clamp(285px, 46vw, 335px)' }}
      >
        {/* Soft vignette cloth/pool of starlight & candle warmth grounding the scattered papers */}
        <div
          className="pointer-events-none absolute inset-x-0 inset-y-2 rounded-full transition-opacity duration-1000"
          style={{
            background: isFinalWaiting
              ? 'radial-gradient(ellipse 46% 62% at 50% 52%, rgba(214, 189, 138, 0.14) 0%, rgba(32, 43, 64, 0.28) 55%, transparent 78%)'
              : 'radial-gradient(ellipse 58% 64% at 50% 58%, rgba(229, 163, 83, 0.08) 0%, rgba(32, 43, 64, 0.36) 52%, transparent 80%)',
          }}
          aria-hidden="true"
        />

        {/* Delicate rotating celestial halo when only the final letter remains */}
        {isFinalWaiting && !burning && (
          <div
            className="pointer-events-none absolute left-1/2 top-[52%] -translate-x-1/2 -translate-y-1/2"
            style={{ width: 220, height: 220 }}
            aria-hidden="true"
          >
            <svg viewBox="0 0 220 220" className="w-full h-full final-halo-ring opacity-60">
              <circle
                cx="110"
                cy="110"
                r="92"
                fill="none"
                stroke="#c9a96e"
                strokeWidth="0.7"
                strokeDasharray="2 6"
              />
              <circle
                cx="110"
                cy="110"
                r="74"
                fill="none"
                stroke="#e5cb94"
                strokeWidth="0.5"
                strokeOpacity="0.45"
              />
              <circle cx="110" cy="18" r="2.2" fill="#e5cb94" />
              <circle cx="110" cy="202" r="1.6" fill="#c9a96e" />
            </svg>
          </div>
        )}

        {/* Scattered folded papers */}
        {s.wishes.map((w, idx) => {
          if (s.burned.includes(w.id) || burning === w.id) return null;
          return (
            <FoldedPaper
              key={w.id}
              w={w}
              live={live}
              isFinal={isFinalWaiting}
              zIndex={idx + 1}
              onSelect={handleSelect}
            />
          );
        })}
      </div>

      {/* Candle sanctuary & synchronized burn animation */}
      <div className="relative flex flex-col items-center justify-end -mt-2" style={{ height: 205 }}>
        <Flame big={!!burning} resting={isResting} />
        {burning && <BurningPaper origin={burnOrigin} />}
      </div>

      {/* Quiet evening reflection line after burning */}
      {isResting && !isFinalWaiting && (
        <p className="prompt-fade text-center font-ui text-[0.68rem] uppercase tracking-[0.2em] text-[var(--muted-dim)] mt-2">
          Rest well tonight · {s.burned.length} of 12 released
        </p>
      )}
    </section>
  );
}
