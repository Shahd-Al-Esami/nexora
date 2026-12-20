import Button from "../../common/Button";
import { MailIcon } from "../../../icons/index";

/* ─── Envelope SVG Illustration ─── */
function EnvelopeScene() {
  return (
    <div className="nxenv-scene" aria-hidden="true">
      <style>{`
        /* ── scene wrapper ── */
        .nxenv-scene {
          position: relative;
          width: 100%;
          max-width: 480px;
          margin: 0 auto;
          height: 420px;
        }

        /* ── floating root ── */
        .nxenv-root {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 260px;
          height: 200px;
          animation: nxenv-float 5s ease-in-out infinite;
        }
        @keyframes nxenv-float {
          0%, 100% { transform: translate(-50%, -50%) translateY(0px); }
          50%       { transform: translate(-50%, -50%) translateY(-14px); }
        }

        /* ── envelope body ── */
        .nxenv-body {
          position: absolute;
          inset: 0;
          border-radius: 10px;
          background: linear-gradient(145deg, #0d1f4e, #061636);
          border: 1.5px solid rgba(0, 67, 254, 0.45);
          box-shadow:
            0 0 0 1px rgba(0,67,254,0.15),
            0 0 50px rgba(0,67,254,0.35),
            inset 0 0 40px rgba(0,67,254,0.08);
          overflow: hidden;
        }

        /* envelope flap (open state) */
        .nxenv-flap {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 50%;
          transform-origin: top center;
          animation: nxenv-flap-open 4s ease-in-out infinite;
        }
        @keyframes nxenv-flap-open {
          0%, 100% { transform: rotateX(0deg); }
          30%, 70% { transform: rotateX(-140deg); }
        }
        .nxenv-flap-svg {
          width: 100%;
          height: 100%;
        }

        /* envelope left fold line */
        .nxenv-fold-left {
          position: absolute;
          bottom: 0;
          left: 0;
          width: 0;
          height: 0;
          border-style: solid;
          border-width: 0 0 100px 130px;
          border-color: transparent transparent rgba(0,67,254,0.18) transparent;
        }
        .nxenv-fold-right {
          position: absolute;
          bottom: 0;
          right: 0;
          width: 0;
          height: 0;
          border-style: solid;
          border-width: 0 130px 100px 0;
          border-color: transparent rgba(0,67,254,0.18) transparent transparent;
        }

        /* ── @ symbol flying out ── */
        .nxenv-at {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          font-size: 56px;
          font-weight: 900;
          color: transparent;
          background: linear-gradient(135deg, #60a5fa, #0043FE);
          -webkit-background-clip: text;
          background-clip: text;
          filter: drop-shadow(0 0 18px rgba(0,67,254,0.9));
          animation: nxenv-at-fly 4s ease-in-out infinite;
          line-height: 1;
          font-family: monospace;
          z-index: 10;
        }
        @keyframes nxenv-at-fly {
          0%, 100% { transform: translate(-50%, -50%) scale(0.6) translateY(30px); opacity: 0; }
          20%       { opacity: 0; }
          35%, 65%  { transform: translate(-50%, -130%) scale(1.2) translateY(0px); opacity: 1; }
          80%       { opacity: 0; }
        }

        /* ── floating communication icons ── */
        .nxenv-icon {
          position: absolute;
          display: grid;
          place-items: center;
          border-radius: 50%;
          backdrop-filter: blur(12px);
          border: 1px solid rgba(0,67,254,0.3);
          background: rgba(0,67,254,0.12);
        }

        /* chat bubble — top right */
        .nxenv-icon--chat {
          width: 52px; height: 52px;
          top: 6%;
          right: 8%;
          animation: nxenv-icon-1 4.5s ease-in-out 0.3s infinite;
        }
        /* phone — bottom left */
        .nxenv-icon--phone {
          width: 44px; height: 44px;
          bottom: 10%;
          left: 6%;
          animation: nxenv-icon-2 5s ease-in-out 0.9s infinite;
        }
        /* email dot — mid left */
        .nxenv-icon--dot {
          width: 36px; height: 36px;
          top: 42%;
          left: 2%;
          background: rgba(0,67,254,0.2);
          animation: nxenv-icon-2 3.8s ease-in-out 1.6s infinite;
        }
        /* star — bottom right */
        .nxenv-icon--star {
          width: 40px; height: 40px;
          bottom: 8%;
          right: 4%;
          animation: nxenv-icon-1 4.2s ease-in-out 0.6s infinite;
        }

        @keyframes nxenv-icon-1 {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50%       { transform: translateY(-10px) rotate(8deg); }
        }
        @keyframes nxenv-icon-2 {
          0%, 100% { transform: translateY(0) scale(1); }
          50%       { transform: translateY(-8px) scale(1.08); }
        }

        /* ── glowing pulse rings ── */
        .nxenv-ring {
          position: absolute;
          top: 50%; left: 50%;
          border-radius: 50%;
          border: 1px solid rgba(0,67,254,0.2);
          pointer-events: none;
        }
        .nxenv-ring--a {
          width: 340px; height: 340px;
          transform: translate(-50%, -50%);
          animation: nxenv-pulse 3.6s ease-in-out infinite;
        }
        .nxenv-ring--b {
          width: 460px; height: 460px;
          transform: translate(-50%, -50%);
          border-color: rgba(0,67,254,0.1);
          animation: nxenv-pulse 4.4s ease-in-out 0.8s infinite;
        }
        @keyframes nxenv-pulse {
          0%, 100% { opacity: 0.4; transform: translate(-50%,-50%) scale(0.96); }
          50%       { opacity: 0.9; transform: translate(-50%,-50%) scale(1.03); }
        }

        /* ── orbs ── */
        .nxenv-orb {
          position: absolute;
          border-radius: 50%;
        }
        .nxenv-orb--1 {
          width: 40px; height: 40px;
          top: 8%; left: 20%;
          background: radial-gradient(circle at 35% 35%, #60a5fa, #0043FE);
          box-shadow: 0 0 20px rgba(0,67,254,0.6);
          filter: blur(2px);
          animation: nxenv-orb 4s ease-in-out infinite;
        }
        .nxenv-orb--2 {
          width: 24px; height: 24px;
          bottom: 14%; right: 18%;
          background: radial-gradient(circle at 35% 35%, #93c5fd, #1d4ed8);
          box-shadow: 0 0 14px rgba(29,78,216,0.5);
          filter: blur(1px);
          animation: nxenv-orb 5s ease-in-out 1s infinite;
        }
        @keyframes nxenv-orb {
          0%, 100% { transform: translateY(0); }
          50%       { transform: translateY(-10px); }
        }

        /* ── floating badge ── */
        .nxenv-badge {
          position: absolute;
          top: 4%;
          left: 2%;
          display: flex;
          align-items: center;
          gap: 6px;
          background: rgba(255,255,255,0.08);
          border: 1px solid rgba(255,255,255,0.14);
          backdrop-filter: blur(12px);
          border-radius: 999px;
          padding: 6px 12px 6px 8px;
          animation: nxenv-badge 5s ease-in-out 0.4s infinite;
        }
        @keyframes nxenv-badge {
          0%, 100% { transform: translateY(0); }
          50%       { transform: translateY(-8px); }
        }
        .nxenv-badge-icon {
          width: 24px; height: 24px;
          border-radius: 50%;
          background: #0043FE;
          display: grid;
          place-items: center;
          font-size: 12px;
        }
        .nxenv-badge-text {
          font-size: 10px;
          font-weight: 700;
          color: rgba(255,255,255,0.85);
          white-space: nowrap;
        }

        /* ── reply card ── */
        .nxenv-reply {
          position: absolute;
          bottom: 4%;
          right: 0%;
          display: flex;
          align-items: center;
          gap: 7px;
          background: rgba(0,67,254,0.18);
          border: 1px solid rgba(0,67,254,0.35);
          backdrop-filter: blur(12px);
          border-radius: 14px;
          padding: 8px 14px;
          animation: nxenv-reply 4.5s ease-in-out 1s infinite;
        }
        @keyframes nxenv-reply {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50%       { transform: translateY(-10px) rotate(1deg); }
        }
        .nxenv-reply-dot {
          width: 8px; height: 8px;
          border-radius: 50%;
          background: #60a5fa;
          box-shadow: 0 0 8px #60a5fa;
          animation: nxenv-blink 1.8s ease-in-out infinite;
        }
        @keyframes nxenv-blink {
          0%, 100% { opacity: 0.65; }
          50%       { opacity: 1; }
        }
        .nxenv-reply-label {
          font-size: 10px;
          font-weight: 700;
          color: #93c5fd;
          white-space: nowrap;
        }

        @media (prefers-reduced-motion: reduce) {
          .nxenv-root, .nxenv-flap, .nxenv-at,
          .nxenv-icon--chat, .nxenv-icon--phone, .nxenv-icon--dot, .nxenv-icon--star,
          .nxenv-ring--a, .nxenv-ring--b,
          .nxenv-orb--1, .nxenv-orb--2,
          .nxenv-badge, .nxenv-reply, .nxenv-reply-dot {
            animation: none !important;
          }
        }
      `}</style>

      {/* rings */}
      <div className="nxenv-ring nxenv-ring--a" />
      <div className="nxenv-ring nxenv-ring--b" />

      {/* orbs */}
      <div className="nxenv-orb nxenv-orb--1" />
      <div className="nxenv-orb nxenv-orb--2" />

      {/* floating badge */}
      <div className="nxenv-badge">
        <div className="nxenv-badge-icon">✉️</div>
        <span className="nxenv-badge-text">We reply within 24h</span>
      </div>

      {/* reply card */}
      <div className="nxenv-reply">
        <div className="nxenv-reply-dot" />
        <span className="nxenv-reply-label">Message received ✦</span>
      </div>

      {/* communication icons */}
      <div className="nxenv-icon nxenv-icon--chat">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M21 15C21 15.5304 20.7893 16.0391 20.4142 16.4142C20.0391 16.7893 19.5304 17 19 17H7L3 21V5C3 4.46957 3.21071 3.96086 3.58579 3.58579C3.96086 3.21071 4.46957 3 5 3H19C19.5304 3 20.0391 3.21071 20.4142 3.58579C20.7893 3.96086 21 4.46957 21 5V15Z" stroke="#60a5fa" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
      <div className="nxenv-icon nxenv-icon--phone">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.5a19.79 19.79 0 01-3-8.63A2 2 0 012.03 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" stroke="#60a5fa" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
      <div className="nxenv-icon nxenv-icon--dot">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="12" cy="12" r="4" stroke="#60a5fa" strokeWidth="2"/>
          <path d="M12 8c0-2.21 1.79-4 4-4s4 1.79 4 4v1c0 1.1-.9 2-2 2s-2-.9-2-2V8" stroke="#60a5fa" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      </div>
      <div className="nxenv-icon nxenv-icon--star">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" stroke="#f5a623" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="rgba(245,166,35,0.15)"/>
        </svg>
      </div>

      {/* envelope */}
      <div className="nxenv-root">
        <div className="nxenv-body">
          {/* envelope V-flap */}
          <div className="nxenv-flap" style={{ perspective: "400px" }}>
            <svg className="nxenv-flap-svg" viewBox="0 0 260 100" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ transformOrigin: "top center" }}>
              <path d="M0 0 L130 85 L260 0 Z" fill="rgba(0,67,254,0.25)" stroke="rgba(0,67,254,0.5)" strokeWidth="1.5"/>
            </svg>
          </div>
          {/* fold lines */}
          <div className="nxenv-fold-left" />
          <div className="nxenv-fold-right" />
          {/* @ flying out */}
          <div className="nxenv-at">@</div>
        </div>
      </div>
    </div>
  );
}

export default function ContactHero() {
  return (
    <section
      aria-labelledby="contact-hero-heading"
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
        className="pointer-events-none absolute top-1/2 left-[10%] h-[700px] w-[700px] -translate-y-1/2 rounded-full border border-[#0043FE]/07"
        style={{ animation: "nx-pulse-ring 4.2s ease-in-out 0.6s infinite" }}
      />

      <div className="relative mx-auto max-w-6xl">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* ── text column ── */}
          <div className="animate-nx-hero pb-12 text-center md:pb-16 lg:text-start">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#0043FE]/35 bg-[#0043FE]/10 px-4 py-1.5 text-xs font-bold text-[#93b4ff] sm:text-sm">
              <MailIcon size={15} />
              Nexora · Get in Touch
            </span>

            <h1
              id="contact-hero-heading"
              className="mt-6 text-[clamp(32px,4.8vw,58px)] leading-[1.2] font-extrabold tracking-tight text-white"
            >
              We'd love to{" "}
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage:
                    "linear-gradient(135deg,#60a5fa 0%,#3b82f6 35%,#0043FE 70%,#2563eb 100%)",
                }}
              >
                hear from you
              </span>
            </h1>

            <p className="mx-auto mt-5 max-w-xl text-base leading-[2] text-white/65 sm:text-lg lg:mx-0">
              Whether you have a question about our courses, need technical
              support, or want to explore a partnership — our team is ready to
              help you every step of the way.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              <Button
                href="#contact-form"
                variant="primary"
                size="lg"
                className="group relative w-[220px] justify-center overflow-hidden rounded-full shadow-[0_14px_32px_-10px_rgba(0,67,254,0.75)]"
              >
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                  style={{ animation: "nx-shine 3s ease-in-out infinite" }}
                />
                <span className="relative">Send a Message</span>
              </Button>

              <Button
                to="/courses"
                variant="outline"
                size="lg"
                className="w-[220px] justify-center rounded-full border-white/15 bg-white/8 text-white/85 backdrop-blur-sm hover:border-white/30 hover:bg-white/12"
              >
                Browse Courses
              </Button>
            </div>
          </div>

          {/* ── illustration column (hidden below 1024px) ── */}
          <div
            className="animate-nx-hero hidden items-center justify-center pb-8 md:pb-16 lg:flex"
            style={{ animationDelay: "180ms" }}
          >
            <EnvelopeScene />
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
          <path d="M0 56L1440 56L1440 28C1200 56 960 0 720 28C480 56 240 0 0 28L0 56Z" fill="#F4F6FA" />
        </svg>
      </div>

      <style>{`
        @keyframes nx-shine {
          0%  { transform: translateX(-120%); }
          60%, 100% { transform: translateX(120%); }
        }
      `}</style>
    </section>
  );
}