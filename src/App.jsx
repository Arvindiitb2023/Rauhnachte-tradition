import { useState, useEffect, useRef } from 'react';
import { INIT, load, save, dayStr, shuffle } from './storage.js';
import NightSky from './components/NightSky.jsx';
import Writing from './components/Writing.jsx';
import Ritual from './components/Ritual.jsx';
import FinalWish from './components/FinalWish.jsx';

export default function App() {
  const [s, setS] = useState(load);
  const [today, setToday] = useState(() => dayStr());
  const [burning, setBurning] = useState(null);
  const [sealing, setSealing] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const burnTimerRef = useRef(null);
  const sealTimerRef = useRef(null);

  useEffect(() => {
    save(s);
  }, [s]);

  // Refresh the local calendar day if the tab stays open overnight or wakes up next day
  useEffect(() => {
    const syncDay = () => {
      const current = dayStr();
      setToday((prev) => (prev === current ? prev : current));
    };
    const timer = setInterval(syncDay, 60_000);
    window.addEventListener('focus', syncDay);
    document.addEventListener('visibilitychange', syncDay);
    return () => {
      clearInterval(timer);
      window.removeEventListener('focus', syncDay);
      document.removeEventListener('visibilitychange', syncDay);
    };
  }, []);

  useEffect(() => {
    return () => {
      if (burnTimerRef.current) clearTimeout(burnTimerRef.current);
      if (sealTimerRef.current) clearTimeout(sealTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!confirmReset) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setConfirmReset(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [confirmReset]);

  const remaining = s.wishes.filter((w) => !s.burned.includes(w.id));
  const burnedToday = s.lastBurn === today;
  const canBurn = s.locked && remaining.length > 1 && !burnedToday && !burning;
  const canReveal = s.locked && remaining.length === 1 && !burnedToday && !s.final;
  const night = Math.min(s.burned.length + (burnedToday ? 0 : 1), 12);

  const stage = s.final ? 'final' : s.locked ? 'ritual' : 'writing';

  const addWish = (text) =>
    setS((p) => ({ ...p, wishes: [...p.wishes, { id: Date.now() + '' + Math.random(), text }] }));

  const removeWish = (id) =>
    setS((p) => ({ ...p, wishes: p.wishes.filter((w) => w.id !== id) }));

  // scatter the papers on the altar (15 jittered cells, 13 used)
  const lock = () => {
    setSealing(true);
    sealTimerRef.current = setTimeout(() => {
      const cells = shuffle([...Array(15).keys()]).slice(0, 13);
      setS((p) => {
        const wishes = p.wishes.map((w, i) => ({
          ...w,
          x: (cells[i] % 5) * 18 + 6 + Math.random() * 6,
          y: Math.floor(cells[i] / 5) * 30 + 6 + Math.random() * 10,
          r: Math.round(Math.random() * 60 - 30),
        }));
        return { ...p, wishes: shuffle(wishes), locked: true };
      });
      setSealing(false);
    }, 1150);
  };

  const pick = (w) => {
    if (canBurn) {
      setBurning(w.id);
      burnTimerRef.current = setTimeout(() => {
        const burnDay = dayStr();
        setToday(burnDay);
        setS((p) => ({ ...p, burned: [...p.burned, w.id], lastBurn: burnDay }));
        setBurning(null);
      }, 4300);
    } else if (canReveal) {
      setS((p) => ({ ...p, final: true }));
    }
  };

  const resetAll = () => {
    if (burnTimerRef.current) clearTimeout(burnTimerRef.current);
    if (sealTimerRef.current) clearTimeout(sealTimerRef.current);
    setBurning(null);
    setSealing(false);
    setConfirmReset(false);
    setS(INIT);
  };

  return (
    <>
      <NightSky stage={stage} burning={!!burning} resting={burnedToday && !burning && stage === 'ritual'} />

      <div className="relative z-10 min-h-[100dvh] flex flex-col justify-between px-4 sm:px-6 py-8 sm:py-12">
        <div className="w-full max-w-3xl mx-auto flex-1 flex flex-col">
          {/* Editorial Masthead */}
          <header className="text-center mb-8 sm:mb-10">
            <div className="flex items-center justify-center gap-3 mb-2.5" aria-hidden="true">
              <span
                className="h-px w-7 sm:w-10"
                style={{ background: 'linear-gradient(90deg, transparent, rgba(201, 169, 110, 0.45))' }}
              />
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path
                  d="M15.2 3.2A8.8 8.8 0 1 0 20.8 15.6 7 7 0 0 1 15.2 3.2Z"
                  fill="#c9a96e"
                  fillOpacity="0.88"
                />
                <circle cx="17.5" cy="6.5" r="1.1" fill="#e5cb94" />
              </svg>
              <span
                className="h-px w-7 sm:w-10"
                style={{ background: 'linear-gradient(90deg, rgba(201, 169, 110, 0.45), transparent)' }}
              />
            </div>

            <h1 className="text-[2.65rem] sm:text-[3.5rem] font-normal leading-none tracking-[0.04em] text-[var(--ivory)]">
              Rauhnächte
            </h1>
            <p className="text-[var(--muted)] italic text-[1.05rem] sm:text-[1.18rem] mt-2 font-light">
              Twelve nights to let go. One wish to carry.
            </p>
          </header>

          {/* Main stage */}
          <main className="flex-1 flex flex-col justify-center">
            {!s.locked && (
              <Writing wishes={s.wishes} onAdd={addWish} onRemove={removeWish} onLock={lock} />
            )}

            {s.locked && !s.final && (
              <Ritual
                s={s}
                remaining={remaining}
                burning={burning}
                canBurn={canBurn}
                canReveal={canReveal}
                burnedToday={burnedToday}
                night={night}
                onPick={pick}
              />
            )}

            {s.final && remaining[0] && <FinalWish wish={remaining[0]} />}
          </main>
        </div>

        {/* Discreet, calm ritual footer */}
        <footer className="relative z-10 w-full max-w-2xl mx-auto mt-12 pt-5 text-center">
          <div
            className="w-24 h-px mx-auto mb-4"
            style={{ background: 'linear-gradient(90deg, transparent, rgba(201, 169, 110, 0.2), transparent)' }}
            aria-hidden="true"
          />
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <span className="font-ui text-[0.65rem] tracking-[0.16em] uppercase text-[var(--muted-dim)]">
              Stored privately on this device
            </span>

            <button
              type="button"
              className="link-quiet"
              onClick={() => setConfirmReset(true)}
            >
              Start over
            </button>
          </div>
        </footer>
      </div>

      {/* Sealing ceremony veil when transitioning from Writing to Ritual */}
      {sealing && (
        <div
          className="sealing-veil fixed inset-0 z-50 flex flex-col items-center justify-center"
          style={{
            background:
              'radial-gradient(circle at 50% 50%, rgba(32, 43, 64, 0.94) 0%, rgba(11, 18, 34, 0.98) 70%)',
          }}
          aria-live="polite"
        >
          <div className="relative flex items-center justify-center mb-6" style={{ width: 92, height: 92 }}>
            <span
              className="seal-ring-expand absolute inset-0 rounded-full"
              style={{ border: '1px solid rgba(229, 203, 148, 0.7)' }}
            />
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M12 2L14.3 9.7L22 12L14.3 14.3L12 22L9.7 14.3L2 12L9.7 9.7L12 2Z"
                fill="#e5cb94"
              />
            </svg>
          </div>
          <p className="text-2xl sm:text-3xl italic font-light text-[var(--ivory)] tracking-wide">
            Folding into silence…
          </p>
        </div>
      )}

      {/* Reset confirmation modal */}
      {confirmReset && (
        <div
          className="dialog-backdrop fixed inset-0 z-50 flex items-center justify-center p-5"
          style={{ background: 'rgba(5, 7, 13, 0.78)', backdropFilter: 'blur(8px)' }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="reset-title"
          onClick={() => setConfirmReset(false)}
        >
          <div
            className="dialog-card max-w-sm w-full px-7 py-8 text-center rounded-[3px]"
            style={{
              background: 'linear-gradient(180deg, rgba(32, 43, 64, 0.96) 0%, rgba(11, 18, 34, 0.98) 100%)',
              border: '1px solid rgba(214, 189, 138, 0.26)',
              boxShadow: '0 32px 80px rgba(4, 7, 15, 0.78), 0 0 54px rgba(169, 154, 191, 0.06)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <span className="eyebrow block mb-3">Reset ritual</span>
            <h2 id="reset-title" className="text-2xl sm:text-3xl font-normal text-[var(--ivory)] mb-3">
              Erase everything?
            </h2>
            <p className="text-[var(--muted)] text-[1.05rem] leading-relaxed mb-7">
              All saved wishes and nightly progress stored in this browser will be permanently removed.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button type="button" className="btn-gold" onClick={resetAll}>
                Yes, reset
              </button>
              <button type="button" className="btn-ghost" onClick={() => setConfirmReset(false)}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
