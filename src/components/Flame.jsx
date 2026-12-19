export default function Flame({ big, resting }) {
  const glowStyle = big
    ? 'rgba(255, 168, 72, 0.42)'
    : resting
      ? 'rgba(232, 152, 62, 0.18)'
      : 'rgba(238, 160, 68, 0.28)';

  return (
    <div
      className={`relative mx-auto select-none flex flex-col items-center justify-end ${big ? 'candle-surge' : ''
        }`}
      style={{ width: 120, height: 170 }}
      aria-hidden="true"
    >
      {/* Ambient living light bloom around the flame */}
      <div
        className={`pointer-events-none absolute rounded-full transition-all duration-700 ${big ? 'candle-glow-surge' : 'candle-glow-breathe'
          }`}
        style={{
          left: '50%',
          top: '36%',
          width: big ? 340 : resting ? 210 : 270,
          height: big ? 340 : resting ? 210 : 270,
          background: `radial-gradient(circle, ${glowStyle} 0%, rgba(212, 116, 36, 0.11) 38%, transparent 72%)`,
          transform: 'translate(-50%, -50%)',
        }}
      />

      {/* Subtle warm dust motes drifting upward */}
      <div className="pointer-events-none absolute inset-0">
        {[
          { left: '28%', bottom: '46%', size: 2, dx: '-10px', dur: '7.5s', delay: '0s' },
          { left: '70%', bottom: '50%', size: 1.8, dx: '12px', dur: '9s', delay: '-2.5s' },
          { left: '42%', bottom: '62%', size: 1.5, dx: '8px', dur: '8.2s', delay: '-4.2s' },
          { left: '62%', bottom: '38%', size: 2.2, dx: '-8px', dur: '10s', delay: '-1.2s' },
        ].map((m, i) => (
          <span
            key={i}
            className="dust-mote"
            style={{
              left: m.left,
              bottom: m.bottom,
              width: m.size,
              height: m.size,
              '--m-dx': m.dx,
              '--m-dur': m.dur,
              '--m-delay': m.delay,
              opacity: resting ? 0.25 : 0.65,
            }}
          />
        ))}
      </div>

      {/* Handcrafted taper candle & antique brass dish */}
      <svg
        viewBox="0 0 120 170"
        width="120"
        height="170"
        className="relative z-10 overflow-visible"
      >
        <defs>
          <radialGradient id="flame-halo" cx="50%" cy="68%" r="55%">
            <stop offset="0%" stopColor="#ffdfa0" stopOpacity="0.6" />
            <stop offset="45%" stopColor="#e88c2c" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#d95f18" stopOpacity="0" />
          </radialGradient>

          <linearGradient id="flame-outer-grad" x1="0.5" y1="0" x2="0.5" y2="1">
            <stop offset="0%" stopColor="#fff4c4" />
            <stop offset="32%" stopColor="#f9be56" />
            <stop offset="76%" stopColor="#df6f1e" />
            <stop offset="100%" stopColor="#8c320d" stopOpacity="0.85" />
          </linearGradient>

          <linearGradient id="flame-inner-grad" x1="0.5" y1="0" x2="0.5" y2="1">
            <stop offset="0%" stopColor="#fffef5" />
            <stop offset="65%" stopColor="#ffe79e" />
            <stop offset="100%" stopColor="#7098c9" stopOpacity="0.55" />
          </linearGradient>

          <linearGradient id="wax-body" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#8f7e63" />
            <stop offset="22%" stopColor="#cfc0a2" />
            <stop offset="50%" stopColor="#ece1c9" />
            <stop offset="78%" stopColor="#c7b595" />
            <stop offset="100%" stopColor="#6f604b" />
          </linearGradient>

          <radialGradient id="wax-pool" cx="50%" cy="45%" r="58%">
            <stop offset="0%" stopColor="#ffecd0" stopOpacity="0.95" />
            <stop offset="60%" stopColor="#d9be92" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#8f7553" />
          </radialGradient>

          <linearGradient id="brass-rim" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#4f3e24" />
            <stop offset="26%" stopColor="#c9a76a" />
            <stop offset="48%" stopColor="#f0d9a3" />
            <stop offset="74%" stopColor="#9f7e44" />
            <stop offset="100%" stopColor="#3e2f1a" />
          </linearGradient>

          <linearGradient id="brass-base" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#261e12" />
            <stop offset="35%" stopColor="#6d5630" />
            <stop offset="55%" stopColor="#8e7040" />
            <stop offset="100%" stopColor="#1e170e" />
          </linearGradient>

          <radialGradient id="dish-shadow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#000000" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Ground contact shadow */}
        <ellipse cx="60" cy="158" rx="48" ry="8" fill="url(#dish-shadow)" />

        {/* Flame soft immediate aura */}
        <circle cx="60" cy="48" r="28" fill="url(#flame-halo)" />

        {/* Animated teardrop flame */}
        <g
          className="flame-outer"
          style={{
            opacity: resting ? 0.86 : 1,
            transformOrigin: '60px 67px',
          }}
        >
          <path
            d="M60 14 C67 30 74 44 72 56 C71 64 65 69 60 69 C55 69 49 64 48 56 C46 44 53 30 60 14 Z"
            fill="url(#flame-outer-grad)"
          />
          <g className="flame-inner" style={{ transformOrigin: '60px 66px' }}>
            <path
              d="M60 34 C63.8 44 66.2 52 65.2 59 C64.4 63.8 62.2 66.5 60 66.5 C57.8 66.5 55.6 63.8 54.8 59 C53.8 52 56.2 44 60 34 Z"
              fill="url(#flame-inner-grad)"
            />
          </g>
        </g>

        {/* Charred dark wick */}
        <path
          d="M60 65 Q61 71 59.5 76"
          stroke="#21160e"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
        />
        <circle cx="60" cy="65.5" r="1.4" fill="#ffbe68" />

        {/* Beeswax pillar body */}
        <path
          d="M45 77 L75 77 L76 141 C76 144 69 147 60 147 C51 147 44 144 44 141 Z"
          fill="url(#wax-body)"
        />

        {/* Warm translucent glow permeating upper wax */}
        <ellipse
          cx="60"
          cy="86"
          rx="14"
          ry="16"
          fill="#ffba5a"
          opacity={big ? 0.34 : resting ? 0.16 : 0.24}
        />

        {/* Organic melted wax rim & drips */}
        <path
          d="M45 77 C48 81 52 80 54 88 C55 92 56 97 56.5 97 C57.2 97 57.5 91 58.2 84 C61 82 65 82 68 80 C69 83 70 86 70.5 91 C71 94 72 94 72.5 90 C73 85 74 80 75 77 Z"
          fill="#e7d9bf"
          opacity="0.72"
        />
        <ellipse cx="60" cy="77" rx="15" ry="3.8" fill="url(#wax-pool)" />

        {/* Minimal antique brass candle dish */}
        <ellipse cx="60" cy="147" rx="34" ry="8" fill="url(#brass-base)" />
        <path
          d="M26 144 C26 151 41 156 60 156 C79 156 94 151 94 144 L91 141 C91 147 77 151 60 151 C43 151 29 147 29 141 Z"
          fill="url(#brass-rim)"
        />
        <ellipse
          cx="60"
          cy="141.5"
          rx="31"
          ry="6"
          fill="#1b150e"
          stroke="url(#brass-rim)"
          strokeWidth="1.2"
        />
        <ellipse cx="60" cy="142.5" rx="17" ry="4" fill="url(#wax-pool)" opacity="0.28" />
        {/* Brass collar */}
        <ellipse
          cx="60"
          cy="142.5"
          rx="18"
          ry="4.2"
          fill="none"
          stroke="url(#brass-rim)"
          strokeWidth="2.5"
        />
      </svg>
    </div>
  );
}
