import Reveal from "../../common/Reveal";

/* ══════════════════════════════════════════
   SVG illustrations — one per value
══════════════════════════════════════════ */

/* Ambition — rocket launching upward */
function RocketSVG() {
  return (
    <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      {/* exhaust flame */}
      <ellipse cx="40" cy="66" rx="7" ry="10" fill="url(#flame)" opacity="0.9">
        <animate attributeName="ry" values="10;13;10" dur="1.1s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.9;1;0.9" dur="1.1s" repeatCount="indefinite" />
      </ellipse>
      <defs>
        <radialGradient id="flame" cx="50%" cy="30%" r="60%">
          <stop offset="0%" stopColor="#fbbf24" />
          <stop offset="60%" stopColor="#f97316" />
          <stop offset="100%" stopColor="#ef4444" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="rocketBody" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#93c5fd" />
          <stop offset="100%" stopColor="#0043FE" />
        </linearGradient>
      </defs>
      {/* body */}
      <path d="M40 10 C30 10 24 24 24 40 L24 56 L40 62 L56 56 L56 40 C56 24 50 10 40 10Z"
        fill="url(#rocketBody)" />
      {/* nose */}
      <path d="M40 10 C35 10 30 18 30 24 L50 24 C50 18 45 10 40 10Z" fill="#bfdbfe" />
      {/* window */}
      <circle cx="40" cy="34" r="7" fill="#1e3a8a" stroke="#93c5fd" strokeWidth="2" />
      <circle cx="40" cy="34" r="4" fill="#0043FE" />
      <circle cx="38" cy="32" r="1.5" fill="white" opacity="0.6" />
      {/* fins */}
      <path d="M24 50 L14 60 L24 56Z" fill="#1d4ed8" />
      <path d="M56 50 L66 60 L56 56Z" fill="#1d4ed8" />
      {/* stars */}
      <circle cx="16" cy="20" r="1.5" fill="white" opacity="0.8">
        <animate attributeName="opacity" values="0.8;0.2;0.8" dur="2s" repeatCount="indefinite" />
      </circle>
      <circle cx="62" cy="30" r="1" fill="white" opacity="0.6">
        <animate attributeName="opacity" values="0.6;0.1;0.6" dur="1.7s" repeatCount="indefinite" />
      </circle>
      <circle cx="20" cy="45" r="1" fill="white" opacity="0.5">
        <animate attributeName="opacity" values="0.5;0.1;0.5" dur="2.3s" repeatCount="indefinite" />
      </circle>
    </svg>
  );
}

/* Innovation — glowing lightbulb */
function BulbSVG() {
  return (
    <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <defs>
        <radialGradient id="bulbGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#fbbf24" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="bulbBody" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fef9c3" />
          <stop offset="100%" stopColor="#fbbf24" />
        </linearGradient>
      </defs>
      {/* glow */}
      <circle cx="40" cy="34" r="22" fill="url(#bulbGlow)">
        <animate attributeName="r" values="22;26;22" dur="2s" repeatCount="indefinite" />
      </circle>
      {/* bulb shape */}
      <path d="M28 34 C28 24 33 16 40 16 C47 16 52 24 52 34 C52 40 48 44 46 48 L34 48 C32 44 28 40 28 34Z"
        fill="url(#bulbBody)" />
      {/* base */}
      <rect x="34" y="48" width="12" height="4" rx="2" fill="#f59e0b" />
      <rect x="35" y="52" width="10" height="4" rx="2" fill="#d97706" />
      <rect x="36" y="56" width="8" height="3" rx="1.5" fill="#b45309" />
      {/* filament */}
      <path d="M37 44 L37 36 L40 32 L43 36 L43 44" stroke="#1e3a8a" strokeWidth="1.5" strokeLinecap="round" fill="none" />
      {/* rays */}
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg, i) => (
        <line
          key={deg}
          x1={40 + 14 * Math.cos((deg * Math.PI) / 180)}
          y1={34 + 14 * Math.sin((deg * Math.PI) / 180)}
          x2={40 + 20 * Math.cos((deg * Math.PI) / 180)}
          y2={34 + 20 * Math.sin((deg * Math.PI) / 180)}
          stroke="#fbbf24"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.7"
        >
          <animate attributeName="opacity" values="0.7;0.2;0.7" dur={`${1.5 + i * 0.1}s`} repeatCount="indefinite" />
        </line>
      ))}
    </svg>
  );
}

/* Reliability — two hands shaking */
function HandshakeSVG() {
  return (
    <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <defs>
        <linearGradient id="handL" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#60a5fa" />
          <stop offset="100%" stopColor="#0043FE" />
        </linearGradient>
        <linearGradient id="handR" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#93c5fd" />
          <stop offset="100%" stopColor="#1d4ed8" />
        </linearGradient>
      </defs>
      {/* left arm */}
      <path d="M4 52 L20 44 L28 46 L36 42 L44 44 L40 50 L32 48 L24 52Z" fill="url(#handL)" />
      {/* left fingers */}
      <path d="M36 42 L38 36 L41 36 L40 42Z" fill="#93c5fd" />
      <path d="M39 41 L42 35 L45 35.5 L43 42Z" fill="#93c5fd" />
      <path d="M42 42 L46 36 L49 37 L46 43Z" fill="#bfdbfe" />
      {/* right arm */}
      <path d="M76 52 L60 44 L52 46 L44 44 L40 50 L48 52 L56 48 L64 52Z" fill="url(#handR)" />
      {/* right fingers */}
      <path d="M44 44 L42 36 L39 36 L40 42Z" fill="#bfdbfe" />
      <path d="M41 41 L38 35 L35 35.5 L37 42Z" fill="#bfdbfe" />
      {/* shake glow */}
      <circle cx="40" cy="47" r="8" fill="#0043FE" opacity="0.2">
        <animate attributeName="r" values="8;12;8" dur="1.8s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.2;0.1;0.2" dur="1.8s" repeatCount="indefinite" />
      </circle>
      <circle cx="40" cy="47" r="4" fill="#60a5fa" opacity="0.6" />
      {/* sparkles */}
      <path d="M34 36 L35 33 L36 36 L39 37 L36 38 L35 41 L34 38 L31 37Z" fill="#fbbf24" opacity="0.9">
        <animate attributeName="opacity" values="0.9;0.3;0.9" dur="1.5s" repeatCount="indefinite" />
      </path>
      <path d="M44 32 L45 30 L46 32 L48 33 L46 34 L45 36 L44 34 L42 33Z" fill="#fbbf24" opacity="0.7">
        <animate attributeName="opacity" values="0.7;0.2;0.7" dur="2s" repeatCount="indefinite" />
      </path>
    </svg>
  );
}

/* Inspiration — seedling growing */
function SeedlingSVG() {
  return (
    <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <defs>
        <linearGradient id="stem" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#15803d" />
          <stop offset="100%" stopColor="#4ade80" />
        </linearGradient>
        <linearGradient id="leaf1" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#86efac" />
          <stop offset="100%" stopColor="#16a34a" />
        </linearGradient>
        <linearGradient id="leaf2" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4ade80" />
          <stop offset="100%" stopColor="#15803d" />
        </linearGradient>
        <linearGradient id="soil" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#78350f" />
          <stop offset="100%" stopColor="#451a03" />
        </linearGradient>
      </defs>
      {/* soil */}
      <ellipse cx="40" cy="66" rx="22" ry="6" fill="url(#soil)" />
      {/* roots */}
      <path d="M40 64 C36 68 30 70 26 68" stroke="#78350f" strokeWidth="1.5" strokeLinecap="round" fill="none" />
      <path d="M40 64 C44 68 50 70 54 68" stroke="#78350f" strokeWidth="1.5" strokeLinecap="round" fill="none" />
      {/* stem */}
      <path d="M40 64 C40 50 40 42 40 30" stroke="url(#stem)" strokeWidth="3" strokeLinecap="round" fill="none">
        <animate attributeName="d" values="M40 64 C40 64 40 64 40 64;M40 64 C40 50 40 42 40 30" dur="1.2s" fill="freeze" />
      </path>
      {/* left leaf */}
      <path d="M40 44 C32 38 20 40 18 32 C26 28 38 32 40 44Z" fill="url(#leaf1)">
        <animateTransform attributeName="transform" type="rotate" values="0 40 44;3 40 44;0 40 44;-3 40 44;0 40 44" dur="3s" repeatCount="indefinite" />
      </path>
      <path d="M40 44 C32 38 20 40 18 32" stroke="#15803d" strokeWidth="1" fill="none" />
      {/* right leaf */}
      <path d="M40 36 C48 30 60 32 62 24 C54 20 42 24 40 36Z" fill="url(#leaf2)">
        <animateTransform attributeName="transform" type="rotate" values="0 40 36;-3 40 36;0 40 36;3 40 36;0 40 36" dur="2.5s" repeatCount="indefinite" />
      </path>
      <path d="M40 36 C48 30 60 32 62 24" stroke="#15803d" strokeWidth="1" fill="none" />
      {/* top bud */}
      <circle cx="40" cy="27" r="5" fill="#86efac">
        <animate attributeName="r" values="5;6;5" dur="2s" repeatCount="indefinite" />
      </circle>
      <circle cx="40" cy="27" r="3" fill="#4ade80" />
      {/* sparkles */}
      <circle cx="22" cy="30" r="1.5" fill="#bbf7d0" opacity="0.8">
        <animate attributeName="opacity" values="0.8;0.2;0.8" dur="1.8s" repeatCount="indefinite" />
      </circle>
      <circle cx="58" cy="22" r="1" fill="#bbf7d0" opacity="0.6">
        <animate attributeName="opacity" values="0.6;0.1;0.6" dur="2.2s" repeatCount="indefinite" />
      </circle>
    </svg>
  );
}

const VALUES = [
  {
    title: "Ambition",
    description:
      "We constantly push the bar on content quality and learning experience, supporting every learner toward their goals — one step at a time.",
    Illustration: RocketSVG,
    ring: "rgba(96,165,250,0.35)",
    glow: "rgba(0,67,254,0.55)",
    label: "01",
  },
  {
    title: "Innovation",
    description:
      "We craft presentation methods that make concepts clearer and more engaging, while keeping pace with the latest advances in technology and education.",
    Illustration: BulbSVG,
    ring: "rgba(251,191,36,0.35)",
    glow: "rgba(245,158,11,0.5)",
    label: "02",
  },
  {
    title: "Reliability",
    description:
      "We commit to accuracy and transparency in everything we deliver, keeping the platform a trusted reference at every stage of a learner's journey.",
    Illustration: HandshakeSVG,
    ring: "rgba(147,197,253,0.35)",
    glow: "rgba(29,78,216,0.55)",
    label: "03",
  },
  {
    title: "Inspiration",
    description:
      "We spark curiosity and a love of exploration to give every learner a renewed drive to create and make a positive impact in their field.",
    Illustration: SeedlingSVG,
    ring: "rgba(134,239,172,0.35)",
    glow: "rgba(21,128,61,0.45)",
    label: "04",
  },
];

/* ── Starfield (pure CSS animated dots) ── */
const STARS = Array.from({ length: 55 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  r: 0.8 + Math.random() * 1.8,
  dur: 1.8 + Math.random() * 3.5,
  delay: Math.random() * 4,
  opacity: 0.25 + Math.random() * 0.65,
}));

export default function OurValues() {
  return (
    <section
      aria-labelledby="our-values-heading"
      className="relative overflow-hidden py-20 md:py-28"
      style={{ background: "linear-gradient(160deg,#0a1f4e 0%,#061636 45%,#0d2a6e 100%)" }}
    >
      {/* ── starfield ── */}
      <svg
        aria-hidden
        className="pointer-events-none absolute inset-0 h-full w-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        {STARS.map((s) => (
          <circle key={s.id} cx={`${s.x}%`} cy={`${s.y}%`} r={s.r} fill="white">
            <animate
              attributeName="opacity"
              values={`${s.opacity};${s.opacity * 0.15};${s.opacity}`}
              dur={`${s.dur}s`}
              begin={`${s.delay}s`}
              repeatCount="indefinite"
            />
          </circle>
        ))}

        {/* a few bigger glowing blue stars */}
        {[
          { x: 8,  y: 15, r: 3, dur: 2.4 },
          { x: 92, y: 10, r: 2.5, dur: 3 },
          { x: 55, y: 88, r: 3.5, dur: 2 },
          { x: 20, y: 78, r: 2.5, dur: 3.2 },
          { x: 78, y: 55, r: 3, dur: 2.8 },
          { x: 40, y: 5,  r: 2, dur: 3.5 },
        ].map((s, i) => (
          <circle key={`big-${i}`} cx={`${s.x}%`} cy={`${s.y}%`} r={s.r} fill="#60a5fa">
            <animate
              attributeName="opacity"
              values="0.9;0.2;0.9"
              dur={`${s.dur}s`}
              begin={`${i * 0.4}s`}
              repeatCount="indefinite"
            />
            <animate
              attributeName="r"
              values={`${s.r};${s.r * 1.6};${s.r}`}
              dur={`${s.dur}s`}
              begin={`${i * 0.4}s`}
              repeatCount="indefinite"
            />
          </circle>
        ))}
      </svg>

      {/* ── subtle radial glows ── */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 -left-32 h-[500px] w-[500px] rounded-full blur-3xl opacity-25"
        style={{ background: "radial-gradient(circle,#0043FE,transparent 70%)" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-32 -right-32 h-[400px] w-[400px] rounded-full blur-3xl opacity-20"
        style={{ background: "radial-gradient(circle,#1d4ed8,transparent 70%)" }}
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">

        {/* ── header ── */}
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-block rounded-full border border-white/15 bg-white/08 px-4 py-1 text-xs font-extrabold uppercase tracking-widest text-[#93c5fd] sm:text-sm">
              Our Core Values
            </span>
            <h2
              id="our-values-heading"
              className="mt-4 text-[clamp(26px,3.6vw,44px)] font-extrabold leading-[1.25] text-white"
            >
              The principles that define{" "}
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage: "linear-gradient(135deg,#60a5fa 0%,#93c5fd 50%,#bfdbfe 100%)",
                }}
              >
                Nexora's identity
              </span>
            </h2>
            <p className="mt-3 text-sm leading-[1.9] text-white/55 sm:text-base">
              Four foundational pillars that govern the design of every course and every learning experience on the platform.
            </p>
          </div>
        </Reveal>

        {/* ── value circles ── */}
        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((v, idx) => (
            <Reveal key={v.title} delay={idx * 110}>
              <article className="group flex flex-col items-center text-center">

                {/* outer ring */}
                <div
                  className="nx-val-outer relative flex items-center justify-center transition-transform duration-500 group-hover:-translate-y-2"
                  style={{
                    width: 170,
                    height: 170,
                    borderRadius: "50%",
                    border: `1.5px solid ${v.ring}`,
                    boxShadow: `0 0 0 8px ${v.ring.replace("0.35", "0.08")}`,
                  }}
                >
                  {/* spinning orbit ring */}
                  <div
                    className="nx-val-orbit absolute inset-[-10px] rounded-full"
                    style={{
                      border: `1px dashed ${v.ring}`,
                      animation: `nx-val-spin ${18 + idx * 4}s linear infinite`,
                    }}
                  />

                  {/* glow on hover */}
                  <div
                    className="absolute inset-0 rounded-full opacity-0 transition-opacity duration-500 group-hover:opacity-100 blur-xl"
                    style={{ background: `radial-gradient(circle,${v.glow},transparent 70%)` }}
                  />

                  {/* inner frosted circle */}
                  <div
                    className="relative flex items-center justify-center rounded-full transition-all duration-500 group-hover:scale-105"
                    style={{
                      width: 138,
                      height: 138,
                      background: "rgba(255,255,255,0.055)",
                      border: "1px solid rgba(255,255,255,0.12)",
                      backdropFilter: "blur(8px)",
                      boxShadow: `inset 0 0 24px rgba(255,255,255,0.04), 0 8px 32px rgba(0,0,0,0.3)`,
                    }}
                  >
                    {/* illustration */}
                    <div className="w-20 h-20 transition-transform duration-500 group-hover:scale-110">
                      <v.Illustration />
                    </div>
                  </div>

                  {/* label badge */}
                  <div
                    className="absolute -top-3 -right-3 flex size-8 items-center justify-center rounded-full text-[11px] font-black text-white shadow-lg"
                    style={{ background: "linear-gradient(135deg,#0043FE,#1e40af)" }}
                  >
                    {v.label}
                  </div>
                </div>

                {/* text */}
                <h3 className="mt-5 text-lg font-extrabold text-white transition-colors duration-300 group-hover:text-[#93c5fd]">
                  {v.title}
                </h3>
                <p className="mt-2 max-w-[200px] text-sm leading-[1.85] text-white/50">
                  {v.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes nx-val-spin {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
        @media (prefers-reduced-motion: reduce) {
          .nx-val-orbit { animation: none !important; }
        }
      `}</style>
    </section>
  );
}
