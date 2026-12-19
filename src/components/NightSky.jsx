import { useMemo } from 'react';

// Deterministic pseudo-random generator so stars never jump on re-render
function seededRandom(seed) {
  let s = seed % 2147483647;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

export default function NightSky({ stage, burning, resting }) {
  const stars = useMemo(() => {
    const rand = seededRandom(13122026);
    return Array.from({ length: 58 }, (_, i) => {
      const size = rand() < 0.72 ? 1.15 : rand() < 0.9 ? 1.75 : 2.3;
      const warm = rand() < 0.34;
      return {
        id: i,
        left: `${(rand() * 100).toFixed(2)}%`,
        top: `${(rand() * 88).toFixed(2)}%`,
        size,
        color: warm ? '#EBDCC0' : rand() < 0.2 ? '#CEC4DC' : '#DCE4F2',
        minOp: (0.14 + rand() * 0.24).toFixed(2),
        maxOp: (0.46 + rand() * 0.42).toFixed(2),
        dur: `${(4.5 + rand() * 6.5).toFixed(1)}s`,
        delay: `${(-rand() * 8).toFixed(1)}s`,
      };
    });
  }, []);

  const candleGlowOpacity =
    stage === 'ritual'
      ? burning
        ? 0.95
        : resting
          ? 0.34
          : 0.62
      : stage === 'final'
        ? 0.52
        : 0.52;

  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden"
      style={{ zIndex: 0 }}
      aria-hidden="true"
    >
      {/* Base deep midnight blue gradient */}
      <div
        className="absolute inset-0 transition-opacity duration-1000"
        style={{
          background:
            'radial-gradient(ellipse 115% 82% at 50% 0%, #202B40 0%, #10182B 44%, #0B1222 76%, #070C18 100%)',
        }}
      />

      {/* Restrained moonlit slate + faint dusty lavender atmospheric depth */}
      <div
        className="absolute inset-0 nebula-drift"
        style={{
          background:
            'radial-gradient(ellipse 64% 40% at 20% 24%, rgba(169, 154, 191, 0.1) 0%, transparent 68%), radial-gradient(ellipse 62% 38% at 80% 18%, rgba(32, 43, 64, 0.36) 0%, transparent 72%)',
        }}
      />

      {/* Subtle curved celestial mist bands echoing winter horizon */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.24]"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="sky-ribbon" x1="0" y1="0" x2="1" y2="0.4">
            <stop offset="0%" stopColor="#202B40" stopOpacity="0" />
            <stop offset="34%" stopColor="#2F3F5E" stopOpacity="0.46" />
            <stop offset="64%" stopColor="#A99ABF" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#202B40" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M-120,620 C240,480 560,720 960,540 C1220,420 1380,460 1560,340"
          fill="none"
          stroke="url(#sky-ribbon)"
          strokeWidth="68"
          style={{ filter: 'blur(26px)' }}
        />
        <path
          d="M-80,320 C320,460 660,210 1120,380 C1300,445 1420,390 1540,320"
          fill="none"
          stroke="url(#sky-ribbon)"
          strokeWidth="44"
          style={{ filter: 'blur(22px)' }}
        />
      </svg>

      {/* Subtle armillary / orbital hairlines shifting calmly per stage */}
      <div
        className="absolute left-1/2 transition-all duration-[1400ms] ease-out"
        style={{
          top: stage === 'final' ? '44%' : stage === 'ritual' ? '34%' : '22%',
          width: stage === 'final' ? '760px' : '860px',
          height: stage === 'final' ? '760px' : '860px',
          transform: `translate(-50%, -50%) scale(${stage === 'final' ? 0.96 : 1})`,
          opacity: stage === 'final' ? 0.42 : stage === 'ritual' ? 0.16 : 0.24,
        }}
      >
        <svg viewBox="0 0 600 600" className="w-full h-full">
          <g className="celestial-spin-slow" style={{ transformOrigin: '300px 300px' }}>
            <circle
              cx="300"
              cy="300"
              r="248"
              fill="none"
              stroke="#D6BD8A"
              strokeWidth="0.6"
              strokeOpacity="0.4"
              strokeDasharray="2 7"
            />
            <ellipse
              cx="300"
              cy="300"
              rx="248"
              ry="108"
              fill="none"
              stroke="#D6BD8A"
              strokeWidth="0.5"
              strokeOpacity="0.34"
              transform="rotate(-24 300 300)"
            />
            <circle cx="88" cy="172" r="2.2" fill="#E6D3AB" opacity="0.65" />
            <circle cx="514" cy="428" r="1.8" fill="#E6D3AB" opacity="0.55" />
          </g>
          <g className="celestial-spin-reverse" style={{ transformOrigin: '300px 300px' }}>
            <circle
              cx="300"
              cy="300"
              r="186"
              fill="none"
              stroke="#A99ABF"
              strokeWidth="0.45"
              strokeOpacity="0.24"
            />
            <ellipse
              cx="300"
              cy="300"
              rx="186"
              ry="72"
              fill="none"
              stroke="#D6BD8A"
              strokeWidth="0.45"
              strokeOpacity="0.24"
              transform="rotate(38 300 300)"
            />
            <circle cx="300" cy="114" r="1.6" fill="#F0E8D9" opacity="0.55" />
          </g>
        </svg>
      </div>

      {/* Deterministic twinkling starfield */}
      <div className="absolute inset-0">
        {stars.map((st) => (
          <span
            key={st.id}
            className="star-dot absolute rounded-full"
            style={{
              left: st.left,
              top: st.top,
              width: st.size,
              height: st.size,
              backgroundColor: st.color,
              boxShadow: st.size > 2 ? `0 0 8px ${st.color}66` : 'none',
              '--star-min': st.minOp,
              '--star-max': st.maxOp,
              '--star-dur': st.dur,
              '--star-delay': st.delay,
            }}
          />
        ))}
      </div>

      {/* Stage-reactive warm amber / champagne contrasting depth */}
      <div
        className="absolute inset-0 transition-opacity duration-1000 pointer-events-none"
        style={{
          opacity: stage === 'writing' ? 1 : 0,
          background:
            'radial-gradient(ellipse 56% 44% at 50% 48%, rgba(224, 152, 74, 0.14) 0%, rgba(168, 98, 52, 0.06) 44%, transparent 74%), radial-gradient(ellipse 46% 36% at 84% 72%, rgba(214, 168, 102, 0.11) 0%, transparent 70%)',
        }}
      />

      <div
        className="absolute inset-x-0 bottom-0 h-[72vh] transition-opacity duration-1000"
        style={{
          opacity: candleGlowOpacity,
          background:
            stage === 'final'
              ? 'radial-gradient(ellipse 68% 60% at 50% 42%, rgba(214, 189, 138, 0.22) 0%, rgba(169, 154, 191, 0.08) 42%, transparent 74%)'
              : stage === 'writing'
                ? 'radial-gradient(ellipse 78% 64% at 50% 102%, rgba(222, 138, 62, 0.34) 0%, rgba(154, 82, 42, 0.16) 38%, transparent 72%)'
                : 'radial-gradient(ellipse 72% 58% at 50% 96%, rgba(229, 163, 83, 0.3) 0%, rgba(214, 189, 138, 0.12) 38%, transparent 72%)',
        }}
      />

      {/* Quiet vignette grounding edges */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 92% 92% at 50% 45%, transparent 45%, rgba(6, 10, 20, 0.68) 100%)',
        }}
      />

      {/* Fine velvety grain */}
      <div className="absolute inset-0 grain-overlay" />
    </div>
  );
}
