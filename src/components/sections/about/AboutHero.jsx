import { Link } from "react-router-dom";
import Button from "../../common/Button";
import { ArrowLeftIcon, GraduationCapIcon } from "../../../icons/index";

const STATS = [
  { value: "50+", label: "Training Courses" },
  { value: "10K+", label: "Active Learners" },
  { value: "4.8★", label: "Average Rating" },
];

/* ─── 3-D Education Scene (pure SVG + CSS) ─── */
function Scene3D() {
  return (
    <div className="nx3d-scene" aria-hidden="true">
      <style>{`
        /* ── wrapper ── */
        .nx3d-scene {
          position: relative;
          width: 100%;
          max-width: 520px;
          margin: 0 auto;
          perspective: 900px;
        }

        /* ── floating root container ── */
        .nx3d-root {
          position: relative;
          width: 100%;
          padding-top: 92%;
          transform-style: preserve-3d;
          animation: nx3d-float 5s ease-in-out infinite;
        }
        @keyframes nx3d-float {
          0%,100% { transform: rotateX(6deg) rotateY(-8deg) translateY(0px); }
          50%      { transform: rotateX(6deg) rotateY(-8deg) translateY(-14px); }
        }

        /* ── laptop base ── */
        .nx3d-laptop {
          position: absolute;
          inset: 0;
          transform-style: preserve-3d;
        }

        /* screen face */
        .nx3d-screen {
          position: absolute;
          top: 2%;
          left: 8%;
          width: 84%;
          height: 70%;
          border-radius: 10px 10px 0 0;
          background: linear-gradient(145deg,#0d1f4e,#061636);
          box-shadow:
            0 0 0 2px #1a3a7a,
            0 0 40px rgba(0,67,254,0.45),
            inset 0 0 60px rgba(0,67,254,0.15);
          transform: rotateX(-2deg);
          overflow: hidden;
        }

        /* screen inner content */
        .nx3d-screen-inner {
          position: absolute;
          inset: 6px;
          border-radius: 6px;
          background: #040e28;
          overflow: hidden;
        }

        /* code lines */
        .nx3d-code {
          position: absolute;
          top: 10px;
          left: 10px;
          right: 10px;
          display: flex;
          flex-direction: column;
          gap: 5px;
        }
        .nx3d-line {
          height: 4px;
          border-radius: 4px;
          opacity: 0.75;
          animation: nx3d-blink 2.4s ease-in-out infinite;
        }
        .nx3d-line:nth-child(1){ width:72%; background:#0043FE; animation-delay:0s; }
        .nx3d-line:nth-child(2){ width:55%; background:#3b82f6; animation-delay:.18s; }
        .nx3d-line:nth-child(3){ width:88%; background:#60a5fa; animation-delay:.36s; }
        .nx3d-line:nth-child(4){ width:40%; background:#0043FE; animation-delay:.54s; }
        .nx3d-line:nth-child(5){ width:65%; background:#1d4ed8; animation-delay:.72s; }
        .nx3d-line:nth-child(6){ width:50%; background:#3b82f6; animation-delay:.90s; }
        .nx3d-line:nth-child(7){ width:78%; background:#60a5fa; animation-delay:1.08s; }
        .nx3d-line:nth-child(8){ width:35%; background:#0043FE; animation-delay:1.26s; }
        @keyframes nx3d-blink {
          0%,100%{ opacity:.65; }
          50%    { opacity:1; }
        }

        /* chart bars inside screen */
        .nx3d-chart {
          position: absolute;
          bottom: 10px;
          left: 10px;
          right: 10px;
          height: 36%;
          display: flex;
          align-items: flex-end;
          gap: 5px;
        }
        .nx3d-bar {
          flex: 1;
          border-radius: 3px 3px 0 0;
          animation: nx3d-grow 2.8s ease-in-out infinite;
        }
        .nx3d-bar:nth-child(1){ height:45%; background:#0043FE; animation-delay:0s; }
        .nx3d-bar:nth-child(2){ height:70%; background:#1d4ed8; animation-delay:.2s; }
        .nx3d-bar:nth-child(3){ height:55%; background:#3b82f6; animation-delay:.4s; }
        .nx3d-bar:nth-child(4){ height:85%; background:#0043FE; animation-delay:.6s; }
        .nx3d-bar:nth-child(5){ height:60%; background:#60a5fa; animation-delay:.8s; }
        .nx3d-bar:nth-child(6){ height:40%; background:#1d4ed8; animation-delay:1s; }
        @keyframes nx3d-grow {
          0%,100%{ opacity:.8; transform:scaleY(1); }
          50%    { opacity:1; transform:scaleY(1.08); }
        }

        /* glowing cursor */
        .nx3d-cursor {
          position: absolute;
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #60a5fa;
          box-shadow: 0 0 8px #60a5fa, 0 0 16px #0043FE;
          animation: nx3d-cursor-move 3s ease-in-out infinite;
        }
        @keyframes nx3d-cursor-move {
          0%  { top:28%; left:20%; }
          25% { top:52%; left:60%; }
          50% { top:35%; left:75%; }
          75% { top:60%; left:30%; }
          100%{ top:28%; left:20%; }
        }

        /* keyboard / base */
        .nx3d-base {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 14%;
          background: linear-gradient(180deg,#0d1f4e 0%,#071128 100%);
          border-radius: 0 0 10px 10px;
          border-top: 1px solid #1a3a7a;
          transform: rotateX(70deg) translateZ(-2px);
          transform-origin: top center;
        }
        .nx3d-trackpad {
          position: absolute;
          bottom: 20%;
          left: 50%;
          transform: translateX(-50%);
          width: 28%;
          height: 45%;
          border-radius: 4px;
          border: 1px solid #1a3a7a;
          background: linear-gradient(135deg,#0d1f4e,#0a1840);
        }

        /* ── floating orbs ── */
        .nx3d-orb {
          position: absolute;
          border-radius: 50%;
          filter: blur(2px);
        }
        .nx3d-orb--1 {
          width: 48px; height: 48px;
          top: -12%; right: 8%;
          background: radial-gradient(circle at 35% 35%,#60a5fa,#0043FE);
          box-shadow: 0 0 20px rgba(0,67,254,0.6);
          animation: nx3d-orb1 4s ease-in-out infinite;
        }
        .nx3d-orb--2 {
          width: 30px; height: 30px;
          top: 15%; right: -6%;
          background: radial-gradient(circle at 35% 35%,#93c5fd,#1d4ed8);
          box-shadow: 0 0 14px rgba(29,78,216,0.5);
          animation: nx3d-orb2 5s ease-in-out 0.6s infinite;
        }
        .nx3d-orb--3 {
          width: 22px; height: 22px;
          bottom: 20%; left: -4%;
          background: radial-gradient(circle at 35% 35%,#3b82f6,#102A56);
          box-shadow: 0 0 12px rgba(0,67,254,0.4);
          animation: nx3d-orb2 3.8s ease-in-out 1.2s infinite;
        }
        @keyframes nx3d-orb1 {
          0%,100%{ transform:translateY(0) rotate(0deg); }
          50%    { transform:translateY(-12px) rotate(15deg); }
        }
        @keyframes nx3d-orb2 {
          0%,100%{ transform:translateY(0) scale(1); }
          50%    { transform:translateY(-8px) scale(1.1); }
        }

        /* ── floating badge: graduation cap ── */
        .nx3d-badge {
          position: absolute;
          top: -6%;
          left: 2%;
          display: flex;
          align-items: center;
          gap: 6px;
          background: rgba(255,255,255,0.08);
          border: 1px solid rgba(255,255,255,0.14);
          backdrop-filter: blur(12px);
          border-radius: 999px;
          padding: 6px 12px 6px 8px;
          animation: nx3d-badge 5s ease-in-out 0.4s infinite;
        }
        @keyframes nx3d-badge {
          0%,100%{ transform:translateY(0); }
          50%    { transform:translateY(-8px); }
        }
        .nx3d-badge-icon {
          width: 26px; height: 26px;
          border-radius: 50%;
          background: #0043FE;
          display: grid;
          place-items: center;
          font-size: 13px;
        }
        .nx3d-badge-text { font-size: 10px; font-weight: 700; color: rgba(255,255,255,0.85); white-space: nowrap; }

        /* ── floating badge: certificate ── */
        .nx3d-cert {
          position: absolute;
          bottom: 8%;
          right: -4%;
          display: flex;
          align-items: center;
          gap: 7px;
          background: rgba(0,67,254,0.18);
          border: 1px solid rgba(0,67,254,0.35);
          backdrop-filter: blur(12px);
          border-radius: 14px;
          padding: 8px 12px;
          animation: nx3d-cert 4.5s ease-in-out 1s infinite;
        }
        @keyframes nx3d-cert {
          0%,100%{ transform:translateY(0) rotate(0deg); }
          50%    { transform:translateY(-10px) rotate(1deg); }
        }
        .nx3d-cert-dot {
          width: 8px; height: 8px;
          border-radius: 50%;
          background: #60a5fa;
          box-shadow: 0 0 8px #60a5fa;
          animation: nx3d-blink 1.8s ease-in-out infinite;
        }
        .nx3d-cert-label { font-size: 10px; font-weight: 700; color: #93c5fd; white-space: nowrap; }

        /* ── ring grid overlay ── */
        .nx3d-grid {
          position: absolute;
          inset: -10%;
          background-image:
            linear-gradient(rgba(0,67,254,0.07) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,67,254,0.07) 1px, transparent 1px);
          background-size: 28px 28px;
          border-radius: 50%;
          mask-image: radial-gradient(ellipse at center, black 20%, transparent 72%);
          pointer-events: none;
        }

        /* ── spinning ring ── */
        .nx3d-ring {
          position: absolute;
          top: 50%; left: 50%;
          border-radius: 50%;
          border: 1px solid rgba(0,67,254,0.2);
          pointer-events: none;
        }
        .nx3d-ring--a {
          width: 110%; height: 110%;
          transform: translate(-50%,-50%) rotateX(70deg);
          animation: nx3d-spin-a 18s linear infinite;
        }
        .nx3d-ring--b {
          width: 130%; height: 130%;
          transform: translate(-50%,-50%) rotateX(70deg) rotateZ(40deg);
          animation: nx3d-spin-a 28s linear reverse infinite;
          border-color: rgba(0,67,254,0.12);
        }
        @keyframes nx3d-spin-a {
          from{ transform: translate(-50%,-50%) rotateX(70deg) rotateZ(0deg); }
          to  { transform: translate(-50%,-50%) rotateX(70deg) rotateZ(360deg); }
        }

        @media (prefers-reduced-motion: reduce) {
          .nx3d-root,
          .nx3d-orb--1,.nx3d-orb--2,.nx3d-orb--3,
          .nx3d-badge,.nx3d-cert,
          .nx3d-ring--a,.nx3d-ring--b,
          .nx3d-line,.nx3d-bar,.nx3d-cursor {
            animation: none !important;
          }
        }
      `}</style>

      {/* spinning rings (behind) */}
      <div className="nx3d-ring nx3d-ring--a" />
      <div className="nx3d-ring nx3d-ring--b" />

      {/* grid overlay */}
      <div className="nx3d-grid" />

      {/* orbs */}
      <div className="nx3d-orb nx3d-orb--1" />
      <div className="nx3d-orb nx3d-orb--2" />
      <div className="nx3d-orb nx3d-orb--3" />

      {/* graduation cap badge */}
      <div className="nx3d-badge">
        <div className="nx3d-badge-icon">🎓</div>
        <span className="nx3d-badge-text">Learn Beyond Limits</span>
      </div>

      {/* certificate badge */}
      <div className="nx3d-cert">
        <div className="nx3d-cert-dot" />
        <span className="nx3d-cert-label">Certificate Earned ✦</span>
      </div>

      {/* laptop */}
      <div className="nx3d-root">
        <div className="nx3d-laptop">
          {/* screen */}
          <div className="nx3d-screen">
            <div className="nx3d-screen-inner">
              {/* code lines */}
              <div className="nx3d-code">
                {[...Array(8)].map((_, i) => (
                  <div key={i} className="nx3d-line" />
                ))}
              </div>
              {/* chart */}
              <div className="nx3d-chart">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="nx3d-bar" />
                ))}
              </div>
              {/* glowing cursor */}
              <div className="nx3d-cursor" />
            </div>
          </div>
          {/* base */}
          <div className="nx3d-base">
            <div className="nx3d-trackpad" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AboutHero() {
  return (
    <section
      aria-labelledby="about-hero-heading"
      className="relative overflow-hidden bg-[#061636] px-4 pt-20 pb-0 sm:px-6 md:pt-28"
    >
      {/* gradient background */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 55% at 15% -5%, rgba(0,67,254,0.45) 0%, transparent 60%)," +
            "radial-gradient(ellipse 50% 45% at 90% 100%, rgba(16,42,86,0.9) 0%, transparent 55%)",
        }}
      />

      {/* pulsing rings */}
      <span
        aria-hidden
        className="animate-nx-pulse-ring pointer-events-none absolute top-1/2 left-[10%] h-[480px] w-[480px] -translate-y-1/2 rounded-full border border-[#0043FE]/12"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute top-1/2 left-[10%] h-[700px] w-[700px] -translate-y-1/2 rounded-full border border-[#0043FE]/07 [animation:nx-pulse-ring_4.2s_ease-in-out_0.6s_infinite]"
      />

      <div className="relative mx-auto max-w-6xl">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* ── text column ── */}
          <div className="animate-nx-hero pb-8 text-center md:pb-16 lg:text-start">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#0043FE]/35 bg-[#0043FE]/10 px-4 py-1.5 text-xs font-bold text-[#93b4ff] sm:text-sm">
              <GraduationCapIcon size={15} />
              Nexora · Digital Learning Platform
            </span>

            <h1
              id="about-hero-heading"
              className="mt-6 text-[clamp(32px,4.8vw,58px)] font-extrabold leading-[1.2] tracking-tight text-white"
            >
              Building a future that{" "}
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage:
                    "linear-gradient(135deg,#60a5fa 0%,#3b82f6 35%,#0043FE 70%,#2563eb 100%)",
                }}
              >
                learns beyond limits
              </span>
            </h1>

            <p className="mx-auto mt-5 max-w-xl text-base leading-[2] text-white/65 sm:text-lg lg:mx-0">
              Nexora is a digital learning platform built to close the gap
              between theoretical education and real-world job requirements —
              with practical content delivered by genuine industry experts.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              <Button
                to="/courses"
                variant="primary"
                size="lg"
                className="w-[220px] group relative overflow-hidden rounded-full shadow-[0_14px_32px_-10px_rgba(0,67,254,0.75)]"
                icon={
                  <span className="grid size-6 place-items-center rounded-full bg-white/20 transition-transform duration-300 group-hover:translate-x-1">
                    <ArrowLeftIcon size={15} />
                  </span>
                }
              >
                Explore Courses
              </Button>

              <Button
                as={Link}
                to="/about#who-we-are"
                variant="outline"
                size="lg"
                className="w-[220px] rounded-full border-white/15 bg-white/8 text-white/85 backdrop-blur-sm hover:border-white/30 hover:bg-white/12"
              >
                Learn About Us
              </Button>
            </div>

            {/* stats */}
            <div className="mt-10 flex flex-wrap justify-center gap-6 border-t border-white/10 pt-8 lg:justify-start">
              {STATS.map((s) => (
                <div key={s.label} className="text-center lg:text-start">
                  <p className="text-2xl font-extrabold text-white">{s.value}</p>
                  <p className="mt-0.5 text-xs text-white/50">{s.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* ── 3-D scene column (hidden at <= 1024px) ── */}
          <div
            className="animate-nx-hero hidden items-center justify-center pb-8 md:pb-16 lg:flex"
            style={{ animationDelay: "180ms" }}
          >
            <Scene3D />
          </div>
        </div>
      </div>

      {/* wave divider */}
      <div aria-hidden className="pointer-events-none mt-0">
        <svg
          viewBox="0 0 1440 56"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="block w-full"
          preserveAspectRatio="none"
          style={{ display: "block", marginBottom: -2 }}
        >
          <path
            d="M0 56L1440 56L1440 28C1200 56 960 0 720 28C480 56 240 0 0 28L0 56Z"
            fill="#F4F6FA"
          />
        </svg>
      </div>
    </section>
  );
}