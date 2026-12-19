import { useState, useRef, useEffect } from 'react';

const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII'];
const SLIP_TILTS = [-1.1, 0.8, -0.5, 1.2, -0.9, 0.6, -1.3, 0.9, -0.4, 1.1, -0.8, 0.5, -0.7];

export default function Writing({ wishes, onAdd, onRemove, onLock }) {
  const [draft, setDraft] = useState('');
  const [confirming, setConfirming] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    if (!confirming) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setConfirming(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [confirming]);

  const count = wishes.length;
  const full = count >= 13;

  const add = () => {
    const t = draft.trim();
    if (!t || full) return;
    onAdd(t);
    setDraft('');
    inputRef.current?.focus();
  };

  return (
    <section className="stage-enter w-full max-w-2xl mx-auto">
      {/* Quiet editorial lead */}
      <p className="text-center text-[var(--ivory-soft)] text-lg sm:text-[1.28rem] leading-relaxed max-w-md mx-auto mb-8 font-light">
        Write thirteen wishes, one at a time. Once sealed, they stay folded in quiet secrecy—even from you.
      </p>

      {/* Delicate 13-star progress constellation */}
      <div className="flex flex-col items-center gap-3 mb-8" aria-label={`${count} of 13 wishes written`}>
        <div className="flex items-center gap-2 sm:gap-2.5">
          {[...Array(13)].map((_, i) => {
            const filled = i < count;
            const active = i === count && !full;
            return (
              <span
                key={i}
                className="relative flex items-center justify-center transition-all duration-500"
                style={{ width: active ? 10 : 7, height: active ? 10 : 7 }}
              >
                <span
                  className="block rounded-full transition-all duration-500"
                  style={{
                    width: filled ? 5 : active ? 6 : 3.5,
                    height: filled ? 5 : active ? 6 : 3.5,
                    background: filled
                      ? 'var(--gold-bright)'
                      : active
                        ? 'rgba(229, 203, 148, 0.85)'
                        : 'rgba(142, 150, 166, 0.28)',
                    boxShadow: filled
                      ? '0 0 10px rgba(229, 203, 148, 0.55)'
                      : active
                        ? '0 0 0 3px rgba(201, 169, 110, 0.2)'
                        : 'none',
                    transform: filled ? 'scale(1.1)' : 'scale(1)',
                  }}
                />
              </span>
            );
          })}
        </div>
        <span className="eyebrow" style={{ color: 'var(--muted)' }}>
          {full ? 'All XIII gathered' : `${count} of 13 written`}
        </span>
      </div>

      {/* Active midnight vellum sheet OR sealing tableau */}
      {!full ? (
        <div className="writing-sheet vellum-dark px-6 py-7 sm:px-10 sm:py-9 mx-auto max-w-xl">
          {/* Corner editorial ticks */}
          <div className="flex items-center justify-between mb-5">
            <span
              className="font-ui uppercase tracking-[0.22em] text-[0.65rem]"
              style={{ color: 'rgba(214, 189, 138, 0.88)' }}
            >
              Letter {ROMAN[count]}
            </span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{ opacity: 0.68 }}>
              <path
                d="M12 2L14.1 9.9L22 12L14.1 14.1L12 22L9.9 14.1L2 12L9.9 9.9L12 2Z"
                fill="#D6BD8A"
              />
            </svg>
          </div>

          <textarea
            ref={inputRef}
            rows="4"
            maxLength="600"
            value={draft}
            aria-label={`Write wish ${count + 1} of 13`}
            placeholder="Write what your heart hopes for the coming year…"
            className="wish-input min-h-[120px]"
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) add();
            }}
          />

          {/* Subtle hairline footer inside sheet */}
          <div
            className="mt-5 pt-4 flex flex-wrap items-center justify-between gap-3"
            style={{ borderTop: '1px solid rgba(214, 189, 138, 0.16)' }}
          >
            <div
              className="font-ui text-[0.7rem] tracking-[0.08em] flex items-center gap-3"
              style={{ color: 'var(--muted)' }}
            >
              <span>{draft.length} / 600</span>
              <span className="hidden sm:inline opacity-70">Ctrl / ⌘ + Enter</span>
            </div>

            <button
              className="btn-gold"
              disabled={!draft.trim()}
              onClick={add}
            >
              Fold wish {ROMAN[count]}
            </button>
          </div>
        </div>
      ) : (
        <div className="stage-enter relative mx-auto max-w-lg py-10 px-6 text-center">
          {/* Layered stack of 13 folded dark vellum letters */}
          <div className="relative mx-auto mb-9" style={{ width: 170, height: 118 }} aria-hidden="true">
            {[
              { r: -10, x: -16, y: 12, op: 0.45 },
              { r: 8, x: 18, y: 10, op: 0.5 },
              { r: -5, x: -9, y: 6, op: 0.68 },
              { r: 4, x: 9, y: 4, op: 0.8 },
              { r: -1.5, x: 0, y: 0, op: 1 },
            ].map((card, idx) => (
              <div
                key={idx}
                className="vellum-dark absolute inset-x-3 top-2 bottom-2 rounded-[2px]"
                style={{
                  transform: `translate(${card.x}px, ${card.y}px) rotate(${card.r}deg)`,
                  opacity: card.op,
                  border: '1px solid rgba(201, 169, 110, 0.22)',
                  boxShadow:
                    '0 14px 32px rgba(0, 0, 0, 0.68), inset 0 1px 0 rgba(229, 203, 148, 0.14)',
                }}
              >
                {idx === 4 && (
                  <>
                    {/* Envelope flap crease */}
                    <div
                      className="absolute inset-x-0 top-0 h-[55%]"
                      style={{
                        background:
                          'linear-gradient(180deg, rgba(46, 60, 92, 0.42) 0%, rgba(16, 22, 34, 0.55) 100%)',
                        clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                        borderBottom: '1px solid rgba(201, 169, 110, 0.22)',
                      }}
                    />
                    <svg viewBox="0 0 100 60" preserveAspectRatio="none" className="absolute inset-x-0 top-0 h-[55%] w-full">
                      <polyline
                        points="0,0 50,59 100,0"
                        fill="none"
                        stroke="#c9a96e"
                        strokeOpacity="0.32"
                        strokeWidth="1"
                      />
                    </svg>
                    {/* Fine antique gold twine band */}
                    <div
                      className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-[1.5px]"
                      style={{ background: 'rgba(201, 169, 110, 0.48)' }}
                    />
                    {/* Quiet wax seal */}
                    <div
                      className="absolute left-1/2 top-[52%] -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full flex items-center justify-center"
                      style={{
                        background:
                          'radial-gradient(circle at 35% 30%, #e6cb91 0%, #ad8442 62%, #6d5024 100%)',
                        boxShadow:
                          '0 4px 14px rgba(0, 0, 0, 0.65), 0 0 18px rgba(201, 169, 110, 0.25), inset 0 1px 2px rgba(255, 242, 210, 0.68)',
                      }}
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                        <path
                          d="M14.8 3.6A8.5 8.5 0 1 0 20.4 15.2 6.8 6.8 0 0 1 14.8 3.6Z"
                          fill="#22170a"
                          fillOpacity="0.72"
                        />
                      </svg>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>

          <h2 className="text-3xl sm:text-[2.2rem] font-normal tracking-wide text-[var(--ivory)] mb-3">
            Thirteen letters await the dark
          </h2>
          <p className="text-[var(--muted)] italic text-lg max-w-sm mx-auto mb-8 leading-relaxed">
            Once sealed, the papers are shuffled into silence. Twelve will be given to the flame; one will return to you.
          </p>

          <button className="btn-gold px-9 py-3.5" onClick={() => setConfirming(true)}>
            Seal the wishes &amp; begin
          </button>
        </div>
      )}

      {/* Quiet confirmation modal for the irreversible sealing step */}
      {confirming && (
        <div
          className="dialog-backdrop fixed inset-0 z-50 flex items-center justify-center p-5"
          style={{ background: 'rgba(5, 7, 13, 0.78)', backdropFilter: 'blur(8px)' }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="seal-title"
          onClick={() => setConfirming(false)}
        >
          <div
            className="dialog-card relative max-w-md w-full px-7 py-8 sm:px-9 sm:py-10 text-center rounded-[3px]"
            style={{
              background: 'linear-gradient(180deg, rgba(32, 43, 64, 0.96) 0%, rgba(11, 18, 34, 0.98) 100%)',
              border: '1px solid rgba(214, 189, 138, 0.28)',
              boxShadow: '0 32px 80px rgba(4, 7, 15, 0.78), 0 0 60px rgba(169, 154, 191, 0.08)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <span className="eyebrow block mb-4">Before you seal</span>
            <h3 id="seal-title" className="text-3xl font-normal text-[var(--ivory)] mb-3">
              Seal all thirteen wishes?
            </h3>
            <p className="text-[var(--muted)] text-lg leading-relaxed mb-8">
              From this moment on, your wishes will be shuffled and hidden—even from you. You cannot read or edit them again until the final night.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button
                className="btn-gold"
                onClick={() => {
                  setConfirming(false);
                  onLock();
                }}
              >
                Yes, seal them
              </button>
              <button className="btn-ghost" onClick={() => setConfirming(false)}>
                Not yet
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Written wishes list or poetic empty state */}
      {count === 0 ? (
        <div className="text-center mt-12 mb-4 px-4">
          <div
            className="w-12 h-px mx-auto mb-5"
            style={{ background: 'linear-gradient(90deg, transparent, rgba(201, 169, 110, 0.45), transparent)' }}
          />
          <p className="text-[var(--muted)] italic text-[1.08rem]">
            Your gathered letters will rest here as you write them.
          </p>
        </div>
      ) : (
        <div className="mt-12">
          <div className="flex items-center gap-4 mb-5">
            <span className="h-px flex-1" style={{ background: 'rgba(201, 169, 110, 0.16)' }} />
            <span className="eyebrow" style={{ color: 'var(--muted)' }}>
              Gathered letters ({count})
            </span>
            <span className="h-px flex-1" style={{ background: 'rgba(201, 169, 110, 0.16)' }} />
          </div>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {wishes.map((w, i) => (
              <li
                key={w.id}
                className="note-slip vellum-dark group px-5 py-4 flex flex-col justify-between min-h-[88px]"
                style={{
                  transform: `rotate(${SLIP_TILTS[i % SLIP_TILTS.length]}deg)`,
                  animationDelay: `${Math.min(i * 0.03, 0.18)}s`,
                }}
              >
                <div className="flex items-start justify-between gap-3 mb-1.5">
                  <span
                    className="font-ui text-[0.6rem] uppercase tracking-[0.22em]"
                    style={{ color: 'rgba(201, 169, 110, 0.68)' }}
                  >
                    {ROMAN[i]}
                  </span>
                  <button
                    className="font-ui text-[0.62rem] uppercase tracking-[0.14em] transition-all duration-200 opacity-55 sm:opacity-35 group-hover:opacity-100 focus:opacity-100 text-[var(--muted)] hover:text-[var(--gold-bright)] cursor-pointer bg-transparent border-0 p-0"
                    aria-label={`Remove wish ${i + 1}`}
                    onClick={() => onRemove(w.id)}
                  >
                    Remove
                  </button>
                </div>
                <p
                  className="text-[1.12rem] leading-snug break-words"
                  style={{ color: 'var(--ivory-soft)' }}
                >
                  {w.text}
                </p>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
