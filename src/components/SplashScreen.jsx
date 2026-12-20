import { useEffect, useState } from "react";
import NexoraLogo from "../assets/logos/Nexora.svg";

/**
 * SplashScreen
 * Shown once on first app load, then fades out smoothly.
 * Phases:
 *   0 → visible : fully visible
 *   1 → fading  : fade-out begins (0.65 s)
 *   2 → gone    : element removed from DOM & hero entry triggered
 */
export default function SplashScreen({ onDone }) {
  const [phase, setPhase] = useState(0); // 0 = in, 1 = fading, 2 = gone

  useEffect(() => {
    const html = document.documentElement;
    const body = document.body;

    const prevHtmlOverflow = html.style.overflow;
    const prevBodyOverflow = body.style.overflow;

    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    html.style.overflow = "hidden";
    body.style.overflow = "hidden";

    window.__NEXORA_SPLASH_DONE__ = false;

    // start fade-out after 2.4 s
    const fadeTimer = setTimeout(() => setPhase(1), 2400);

    // remove from DOM after fade ends, unlock scroll, notify listeners, then call onDone
    const doneTimer = setTimeout(() => {
      html.style.overflow = prevHtmlOverflow;
      body.style.overflow = prevBodyOverflow;

      setPhase(2);
      window.__NEXORA_SPLASH_DONE__ = true;

      requestAnimationFrame(() => {
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
        window.dispatchEvent(new CustomEvent("nexora:splash-done"));
        onDone?.();
      });
    }, 3100);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(doneTimer);
      html.style.overflow = prevHtmlOverflow;
      body.style.overflow = prevBodyOverflow;
    };
  }, [onDone]);

  if (phase === 2) return null;

  return (
    <div
      aria-hidden="true"
      className="nx-splash"
      style={{
        opacity: phase === 1 ? 0 : 1,
        transition: phase === 1 ? "opacity 0.65s cubic-bezier(0.4,0,0.2,1)" : "none",
      }}
    >
      {/* gradient background */}
      <div className="nx-splash__bg" />

      {/* decorative rings */}
      <span className="nx-splash__ring nx-splash__ring--1" />
      <span className="nx-splash__ring nx-splash__ring--2" />
      <span className="nx-splash__ring nx-splash__ring--3" />

      {/* floating particles */}
      {PARTICLES.map((p) => (
        <span key={p.id} className="nx-splash__particle" style={p.style} />
      ))}

      {/* center content */}
      <div className="nx-splash__center">
        {/* logo */}
        <div className="nx-splash__logo-wrap">
          <img
            src={NexoraLogo}
            alt="Nexora"
            className="nx-splash__logo"
            draggable={false}
          />
        </div>

        {/* tagline */}
        <p className="nx-splash__tagline">Learn Beyond Limits</p>

        {/* loading bar */}
        <div className="nx-splash__bar-track" aria-label="Loading">
          <span className="nx-splash__bar-fill" />
        </div>
      </div>

      <style>{STYLES}</style>
    </div>
  );
}

/* ─────────────────────────────────────────────
   Particle data
───────────────────────────────────────────── */
const PARTICLES = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  style: {
    "--px-x": `${Math.random() * 100}%`,
    "--px-y": `${Math.random() * 100}%`,
    "--px-s": `${4 + Math.random() * 10}px`,
    "--px-d": `${1.5 + Math.random() * 4}s`,
    "--px-delay": `${Math.random() * 2}s`,
    "--px-opacity": `${0.15 + Math.random() * 0.4}`,
  },
}));

/* ─────────────────────────────────────────────
   Styles (inlined CSS-in-JS to isolate splash)
───────────────────────────────────────────── */
const STYLES = `
/* ── Shell ── */
.nx-splash {
  position: fixed;
  inset: 0;
  z-index: 9999;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  touch-action: none;
  font-family: "Tajawal", sans-serif;
}

/* ── خلفية متدرجة ── */
.nx-splash__bg {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(ellipse 80% 60% at 20% -10%, rgba(0,67,254,0.55) 0%, transparent 65%),
    radial-gradient(ellipse 60% 50% at 90% 110%, rgba(16,42,86,0.7) 0%, transparent 60%),
    linear-gradient(145deg, #061636 0%, #0d2654 42%, #0a1f4e 100%);
}

/* ── دوائر نابضة ── */
.nx-splash__ring {
  position: absolute;
  border-radius: 50%;
  border: 1px solid rgba(0,67,254,0.25);
  animation: nx-sp-pulse 3.5s ease-in-out infinite;
}
.nx-splash__ring--1 {
  width: 420px; height: 420px;
  animation-delay: 0s;
}
.nx-splash__ring--2 {
  width: 640px; height: 640px;
  animation-delay: 0.6s;
  border-color: rgba(0,67,254,0.15);
}
.nx-splash__ring--3 {
  width: 880px; height: 880px;
  animation-delay: 1.2s;
  border-color: rgba(0,67,254,0.08);
}

@keyframes nx-sp-pulse {
  0%, 100% { transform: scale(0.95); opacity: 0.6; }
  50%       { transform: scale(1.05); opacity: 1; }
}

/* ── جزيئات ── */
.nx-splash__particle {
  position: absolute;
  left: var(--px-x);
  top:  var(--px-y);
  width:  var(--px-s);
  height: var(--px-s);
  border-radius: 50%;
  background: rgba(56,152,255, var(--px-opacity));
  animation: nx-sp-float var(--px-d) ease-in-out var(--px-delay) infinite;
}

@keyframes nx-sp-float {
  0%, 100% { transform: translateY(0) scale(1); }
  50%       { transform: translateY(-18px) scale(1.15); }
}

/* ── المركز ── */
.nx-splash__center {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.25rem;
  animation: nx-sp-enter 0.9s cubic-bezier(0.22,1,0.36,1) both;
}

@keyframes nx-sp-enter {
  from { opacity: 0; transform: translateY(28px) scale(0.92); }
  to   { opacity: 1; transform: translateY(0)   scale(1); }
}

/* ── اللوغو ── */
.nx-splash__logo-wrap {
  padding: 1.5rem 2rem;
  background: rgba(255,255,255,0.06);
  border: 1px solid rgba(255,255,255,0.12);
  border-radius: 2rem;
  backdrop-filter: blur(16px);
  box-shadow:
    0 0 0 1px rgba(0,67,254,0.3),
    0 20px 60px -15px rgba(0,67,254,0.5),
    inset 0 1px 0 rgba(255,255,255,0.15);
  animation: nx-sp-logo-glow 2.5s ease-in-out 0.3s infinite alternate;
}

@keyframes nx-sp-logo-glow {
  from { box-shadow: 0 0 0 1px rgba(0,67,254,0.3), 0 20px 60px -15px rgba(0,67,254,0.4), inset 0 1px 0 rgba(255,255,255,0.15); }
  to   { box-shadow: 0 0 0 1px rgba(0,67,254,0.6), 0 24px 72px -12px rgba(0,67,254,0.75), inset 0 1px 0 rgba(255,255,255,0.2); }
}

.nx-splash__logo {
  display: block;
  height: 56px;
  width: auto;
  /* اللوغو داكن اللون، نجعله يظهر على الخلفية الداكنة */
  filter: brightness(0) invert(1);
  user-select: none;
  animation: nx-sp-logo-float 3.5s ease-in-out 0.5s infinite;
}

@keyframes nx-sp-logo-float {
  0%, 100% { transform: translateY(0); }
  50%       { transform: translateY(-6px); }
}

/* ── شعار النص ── */
.nx-splash__tagline {
  font-size: 1.05rem;
  font-weight: 500;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: rgba(255,255,255,0.55);
  animation: nx-sp-enter 0.9s cubic-bezier(0.22,1,0.36,1) 0.25s both;
}

/* ── شريط التحميل ── */
.nx-splash__bar-track {
  width: 200px;
  height: 3px;
  border-radius: 999px;
  background: rgba(255,255,255,0.1);
  overflow: hidden;
  animation: nx-sp-enter 0.9s cubic-bezier(0.22,1,0.36,1) 0.4s both;
}

.nx-splash__bar-fill {
  display: block;
  height: 100%;
  border-radius: 999px;
  background: linear-gradient(90deg, #0043FE, #3898FF, #0043FE);
  background-size: 200% 100%;
  animation:
    nx-sp-bar  2.4s cubic-bezier(0.4,0,0.2,1) 0.5s forwards,
    nx-sp-shimmer 1.6s linear 0.5s infinite;
}

@keyframes nx-sp-bar {
  from { width: 0%; }
  to   { width: 100%; }
}

@keyframes nx-sp-shimmer {
  0%   { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}

/* ── إيقاف الحركة عند prefers-reduced-motion ── */
@media (prefers-reduced-motion: reduce) {
  .nx-splash__ring,
  .nx-splash__particle,
  .nx-splash__center,
  .nx-splash__logo-wrap,
  .nx-splash__logo,
  .nx-splash__tagline,
  .nx-splash__bar-track,
  .nx-splash__bar-fill {
    animation: none !important;
    opacity: 1 !important;
    transform: none !important;
  }
  .nx-splash__bar-fill { width: 100%; }
}
`;