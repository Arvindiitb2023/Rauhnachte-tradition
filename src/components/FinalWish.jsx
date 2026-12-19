export default function FinalWish({ wish }) {
  const isLong = wish.text.length > 180;
  const year = new Date().getFullYear();

  return (
    <section className="relative text-center py-6 sm:py-10 max-w-2xl mx-auto">
      {/* Quiet golden celestial glow radiating behind the unfolded letter */}
      <div
        className="final-glow-aura pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          width: 'min(540px, 95vw)',
          height: 'min(420px, 75vw)',
          background:
            'radial-gradient(ellipse, rgba(229, 195, 118, 0.22) 0%, rgba(196, 148, 72, 0.08) 45%, transparent 72%)',
        }}
        aria-hidden="true"
      />

      <span className="eyebrow block mb-3 prompt-fade">The Thirteenth Wish</span>
      <p className="text-[var(--ivory-soft)] italic text-xl sm:text-2xl font-light mb-8 prompt-fade">
        This one stays with you.
      </p>

      {/* The unfolded cotton letter */}
      <div className="final-letter-wrap relative mx-auto max-w-lg">
        <article className="final-letter paper-texture px-7 py-10 sm:px-12 sm:py-14 overflow-hidden">
          {/* Inset fine antique frame */}
          <div
            className="pointer-events-none absolute inset-3 sm:inset-4 rounded-[1px]"
            style={{ border: '1px solid rgba(138, 111, 70, 0.24)' }}
            aria-hidden="true"
          />

          {/* Subtle fold creases from 12 nights folded in silence */}
          <div
            className="letter-crease-h pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 h-3"
            aria-hidden="true"
          />
          <div
            className="letter-crease-v pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-3"
            aria-hidden="true"
          />

          {/* Top embossed celestial emblem */}
          <div className="relative z-10 flex flex-col items-center mb-7">
            <div
              className="w-9 h-9 rounded-full flex items-center justify-center mb-3"
              style={{
                background:
                  'radial-gradient(circle at 35% 30%, #e4c78d 0%, #b38945 64%, #755625 100%)',
                boxShadow:
                  '0 4px 12px rgba(68, 48, 22, 0.28), inset 0 1px 1.5px rgba(255, 245, 220, 0.72)',
              }}
              aria-hidden="true"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 2L14.3 9.7L22 12L14.3 14.3L12 22L9.7 14.3L2 12L9.7 9.7L12 2Z"
                  fill="#2d1f0d"
                  fillOpacity="0.72"
                />
              </svg>
            </div>
            <span
              className="font-ui text-[0.6rem] uppercase tracking-[0.26em]"
              style={{ color: 'rgba(95, 83, 69, 0.75)' }}
            >
              XIII · Kept
            </span>
          </div>

          {/* Wish text */}
          <p
            className={`relative z-10 font-serif font-normal break-words whitespace-pre-wrap ${
              isLong
                ? 'text-[1.45rem] sm:text-[1.65rem] leading-[1.55] text-left'
                : 'text-[1.85rem] sm:text-[2.25rem] leading-[1.35] text-center'
            }`}
            style={{ color: 'var(--paper-ink)' }}
          >
            {wish.text}
          </p>

          {/* Bottom hairline & year mark */}
          <div className="relative z-10 mt-9 flex items-center justify-center gap-4">
            <span className="h-px w-10" style={{ background: 'rgba(138, 111, 70, 0.3)' }} />
            <span
              className="font-ui text-[0.62rem] tracking-[0.22em] uppercase"
              style={{ color: 'rgba(95, 83, 69, 0.68)' }}
            >
              {year}
            </span>
            <span className="h-px w-10" style={{ background: 'rgba(138, 111, 70, 0.3)' }} />
          </div>
        </article>
      </div>

      {/* Serene closing thought */}
      <p className="relative z-10 mt-10 text-xl sm:text-[1.35rem] font-light text-[var(--ivory-soft)] max-w-md mx-auto leading-relaxed prompt-fade">
        Twelve wishes released into the dark.
        <br />
        <span className="text-[var(--gold-bright)] italic">
          This one is yours to carry through the year.
        </span>
      </p>
    </section>
  );
}
