import { useLayoutEffect, useRef } from "react";
import { gsap } from "../../../lib/gsap";
import Button from "../../common/Button";
import { ArrowRightIcon, StarIcon } from "../../../icons/index";

/** أفاتارات المتعلمين (زخرفية) */
const AVATARS = ["AS", "LM", "KH", "NR"];

/** نجوم فضائية بتوزيع وعمق مختلف */
const STARS = [
  { top: "9%", left: "12%", size: 3, driftX: -28, driftY: -18, dur: 2.2 },
  { top: "16%", left: "82%", size: 3.5, driftX: 32, driftY: -20, dur: 2.6 },
  { top: "24%", left: "26%", size: 2.2, driftX: -18, driftY: -12, dur: 1.9 },
  { top: "32%", left: "89%", size: 2.8, driftX: 36, driftY: -8, dur: 2.4 },
  { top: "45%", left: "8%", size: 2.4, driftX: -34, driftY: 6, dur: 2.1 },
  { top: "56%", left: "92%", size: 3.2, driftX: 34, driftY: 14, dur: 2.7 },
  { top: "68%", left: "16%", size: 2.8, driftX: -26, driftY: 22, dur: 2.3 },
  { top: "77%", left: "78%", size: 2.4, driftX: 28, driftY: 24, dur: 2.0 },
  { top: "13%", left: "50%", size: 2.2, driftX: 4, driftY: -26, dur: 2.5 },
  { top: "84%", left: "48%", size: 2.8, driftX: -4, driftY: 28, dur: 2.2 },
  { top: "38%", left: "66%", size: 2, driftX: 18, driftY: -10, dur: 1.8 },
  { top: "63%", left: "34%", size: 2.2, driftX: -16, driftY: 14, dur: 2.4 },
  { top: "22%", left: "61%", size: 2.6, driftX: 14, driftY: -22, dur: 2.6 },
  { top: "73%", left: "58%", size: 2.2, driftX: 12, driftY: 20, dur: 2.1 },
  { top: "29%", left: "41%", size: 2, driftX: -12, driftY: -16, dur: 2.3 },
  { top: "82%", left: "28%", size: 2.5, driftX: -20, driftY: 18, dur: 2.5 },
];

/** شهب متتابعة */
const SHOOTING_STARS = [
  { top: "16%", left: "68%", angle: -32, delay: 2.2 },
  { top: "28%", left: "86%", angle: -28, delay: 5.1 },
  { top: "12%", left: "40%", angle: -35, delay: 8.4 },
];

function OrbitBadge({ children, label, className = "", wide = false }) {
  return (
    <div
      title={label}
      className={`flex items-center justify-center rounded-full border border-white/20 bg-[#0b1326]/90 text-white shadow-[0_8px_24px_rgba(0,0,0,0.65),inset_0_1px_1px_rgba(255,255,255,0.2)] backdrop-blur-md ${
        wide ? "h-11 px-3 sm:h-12 sm:px-3.5" : "size-10 sm:size-12"
      } ${className}`}
    >
      {children}
    </div>
  );
}

/** رمز كومبيوتر برمجي يعرض <Hello world /> */
function CodeOrbitIcon({text}) {
  return (
    <div className="flex items-center gap-1.5" dir="ltr">
      <span className="grid size-5 place-items-center rounded-md border border-sky-300/40 bg-sky-400/15 text-sky-300 sm:size-6">
        <svg
          viewBox="0 0 24 24"
          className="size-3.5 sm:size-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="2" y="3" width="20" height="14" rx="2" />
          <path d="M8 21h8" />
          <path d="M12 17v4" />
        </svg>
      </span>
      <span className="font-mono text-[10px] font-bold tracking-tight text-sky-200 sm:text-xs">
        &lt;{text}&gt;
      </span>
    </div>
  );
}

/** رمز التصميم (Pen Tool + Bezier · Grid) */
function DesignOrbitIcon() {
  return (
    <div className="flex items-center gap-1.5" dir="ltr">
      <span className="grid size-5 place-items-center rounded-md border border-[#f2d084]/40 bg-[#f2d084]/15 text-[#f2d084] sm:size-6">
        <svg
          viewBox="0 0 24 24"
          className="size-3.5 sm:size-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 19l7-7 3 3-7 7-3-3z" />
          <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
          <circle cx="11" cy="11" r="2" />
        </svg>
      </span>
      <span className="font-mono text-[10px] font-bold tracking-tight text-[#f6dc9c] sm:text-xs">
        Bezier · Grid
      </span>
    </div>
  );
}

/** رمز التسويق (مخطط نمو + Growth · ROI) */
function MarketingOrbitIcon() {
  return (
    <div className="flex items-center gap-1.5" dir="ltr">
      <span className="grid size-5 place-items-center rounded-md border border-emerald-300/40 bg-emerald-400/15 text-emerald-300 sm:size-6">
        <svg
          viewBox="0 0 24 24"
          className="size-3.5 sm:size-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
          <polyline points="16 7 22 7 22 13" />
        </svg>
      </span>
      <span className="font-mono text-[10px] font-bold tracking-tight text-emerald-200 sm:text-xs">
        Growth · ROI
      </span>
    </div>
  );
}

function FutureSpaceInterior() {
  return (
    <div
      data-portal-depth
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden bg-[radial-gradient(circle_at_50%_42%,rgba(59,130,246,0.24)_0%,rgba(15,23,42,0.92)_52%,rgba(3,6,14,0.99)_100%)]"
    >
      {/* حلقات اندفاع كونية تتوسع عند الدخول */}
      <div
        data-warp-ring
        className="pointer-events-none absolute left-1/2 top-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#f2d084]/45 shadow-[0_0_50px_rgba(242,208,132,0.22)] sm:h-72 sm:w-72"
      />
      <div
        data-warp-ring
        className="pointer-events-none absolute left-1/2 top-1/2 h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#0043FE]/55 shadow-[0_0_60px_rgba(0,67,254,0.3)] sm:h-52 sm:w-52"
      />

      {/* سديم كوني متحرك */}
      <div
        data-nebula-1
        className="absolute -start-24 top-6 h-96 w-96 rounded-full bg-primary/25 blur-[125px]"
      />
      <div
        data-nebula-2
        className="absolute -end-24 bottom-4 h-96 w-96 rounded-full bg-[#d9ab5a]/20 blur-[135px]"
      />

      {/* مدار خارجي يدور 360° ويحمل الكوكب الذهبي + جميع رموز التخصصات الثلاثة */}
      <div
        data-orbit-outer
        className="absolute left-1/2 top-1/2 h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-sky-300/20 sm:h-[42rem] sm:w-[42rem] lg:h-[50rem] lg:w-[50rem]"
      >
        <div
          data-counter-spin-gold
          className="absolute -top-7 left-1/2 -translate-x-1/2 sm:-top-9"
        >
          <div className="relative flex items-center justify-center">
            <div className="absolute h-6 w-24 -rotate-[24deg] rounded-full border-2 border-[#f2d084]/60 sm:h-8 sm:w-32" />
            <div className="size-12 rounded-full bg-gradient-to-br from-[#fde6a8] via-[#c8943f] to-[#172554] shadow-[0_0_38px_rgba(242,208,132,0.45),inset_-6px_-6px_14px_rgba(5,9,20,0.88)] sm:size-16" />
          </div>
        </div>

<div
          data-counter-spin-gold
          className="absolute right-6 top-14 sm:right-12 sm:top-20"
        >
          <OrbitBadge text="console.log('Ship it!')" label="Programming" wide>
            <CodeOrbitIcon text="console.log('Ship it!')"/>
          </OrbitBadge>
        </div>

        <div
          data-counter-spin-gold
          className="absolute bottom-14 left-6 sm:bottom-20 sm:left-12"
        >
          <OrbitBadge label="Programming" wide>
            <CodeOrbitIcon  text="Hello World /"/>
          </OrbitBadge>
        </div>

        <div
          data-counter-spin-gold
          className="absolute bottom-14 right-6 sm:bottom-20 sm:right-12"
        >
          <OrbitBadge label="Design" wide>
            <DesignOrbitIcon />
          </OrbitBadge>
        </div>

        <div
          data-counter-spin-gold
          className="absolute -left-6 top-1/2 -translate-y-1/2 sm:-left-10"
        >
          <OrbitBadge label="Marketing" wide>
            <MarketingOrbitIcon />
          </OrbitBadge>
        </div>

        
      </div>

      <div
        data-orbit-middle
        className="absolute left-1/2 top-1/2 h-[20rem] w-[20rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#f2d084]/25 sm:h-[30rem] sm:w-[30rem] lg:h-[36rem] lg:w-[36rem]"
      >
        <div
          data-counter-spin-blue
          className="absolute -bottom-5 left-1/2 -translate-x-1/2 sm:-bottom-6"
        >
          <div className="size-9 rounded-full bg-gradient-to-br from-sky-200 via-primary to-slate-950 shadow-[0_0_30px_rgba(56,189,248,0.5),inset_-4px_-4px_10px_rgba(0,0,0,0.85)] sm:size-12" />
        </div>
      </div>

      <div
        data-orbit-inner
        className="absolute left-1/2 top-1/2 h-[14rem] w-[14rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-indigo-300/15 sm:h-[20rem] sm:w-[20rem]"
      >
        <div className="absolute -right-2.5 top-1/2 size-5 -translate-y-1/2 rounded-full bg-gradient-to-br from-indigo-300 via-indigo-500 to-slate-950 shadow-[0_0_18px_rgba(129,140,248,0.55)] sm:size-6" />
      </div>

      {SHOOTING_STARS.map((meteor, idx) => (
        <div
          key={idx}
          data-meteor
          data-delay={meteor.delay}
          style={{
            top: meteor.top,
            left: meteor.left,
            transform: `rotate(${meteor.angle}deg)`,
          }}
          className="absolute h-[2px] w-28 origin-right rounded-full bg-gradient-to-l from-white via-sky-200/80 to-transparent opacity-0 shadow-[0_0_12px_rgba(255,255,255,0.85)] sm:w-40"
        />
      ))}

      {STARS.map((star, idx) => (
        <span
          key={idx}
          data-star
          data-drift-x={star.driftX}
          data-drift-y={star.driftY}
          data-dur={star.dur}
          style={{
            top: star.top,
            left: star.left,
            width: `${star.size}px`,
            height: `${star.size}px`,
          }}
          className="absolute rounded-full bg-white shadow-[0_0_10px_rgba(255,255,255,0.9)]"
        />
      ))}
    </div>
  );
}

export default function HeroSection() {
  const root = useRef(null);

  useLayoutEffect(() => {
    const scope = root.current;
    if (!scope) return;
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.set("[data-portal-depth]", { scale: 0.62, opacity: 0.15 });
      gsap.set("[data-warp-ring]", { scale: 0.35, opacity: 0.95 });
      gsap.set("[data-hero-reveal]", { opacity: 0, y: 34, scale: 0.94 });

      let hasPlayed = false;
      let tl = null;

      const playEntryAnimation = () => {
        if (hasPlayed) return;
        hasPlayed = true;

        window.scrollTo({ top: 0, left: 0, behavior: "instant" });

        tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        tl.to("[data-portal-depth]", {
          scale: 1.05,
          opacity: 1,
          duration: 1.75,
          ease: "expo.out",
        })
          .to(
            "[data-warp-ring]",
            {
              scale: 3.4,
              opacity: 0,
              duration: 1.35,
              stagger: 0.16,
              ease: "power2.out",
            },
            0.05
          )
          .to(
            "[data-hero-reveal]",
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.95,
              stagger: 0.18,
              ease: "power3.out",
            },
            "-=1.05"
          );
      };

      const onSplashDone = () => playEntryAnimation();
      window.addEventListener("nexora:splash-done", onSplashDone);

      const fallbackTimer = window.setTimeout(() => {
        if (window.__NEXORA_SPLASH_DONE__ || !document.querySelector(".nx-splash")) {
          playEntryAnimation();
        }
      }, 150);

      const safetyTimer = window.setTimeout(playEntryAnimation, 4500);

      gsap.to("[data-orbit-outer]", {
        rotation: 360,
        duration: 46,
        repeat: -1,
        ease: "none",
      });
      gsap.to("[data-counter-spin-gold]", {
        rotation: -360,
        duration: 46,
        repeat: -1,
        ease: "none",
      });

      gsap.to("[data-orbit-middle]", {
        rotation: -360,
        duration: 32,
        repeat: -1,
        ease: "none",
      });
      gsap.to("[data-counter-spin-blue]", {
        rotation: 360,
        duration: 32,
        repeat: -1,
        ease: "none",
      });

      gsap.to("[data-orbit-inner]", {
        rotation: 360,
        duration: 20,
        repeat: -1,
        ease: "none",
      });

      // حركة السديم
      gsap.to("[data-nebula-1]", {
        x: 28,
        y: -16,
        scale: 1.12,
        duration: 7,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
      gsap.to("[data-nebula-2]", {
        x: -28,
        y: 16,
        scale: 1.1,
        duration: 8,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.utils.toArray("[data-meteor]", scope).forEach((meteor) => {
        const delay = parseFloat(meteor.dataset.delay || 2);
        gsap
          .timeline({ repeat: -1, repeatDelay: 4.5, delay })
          .fromTo(
            meteor,
            { x: 0, y: 0, opacity: 0, scaleX: 0.4 },
            { x: -340, y: 210, opacity: 1, scaleX: 1, duration: 0.9, ease: "power1.in" }
          )
          .to(meteor, { opacity: 0, duration: 0.25 }, "-=0.25");
      });

      gsap.utils.toArray("[data-star]", scope).forEach((star, i) => {
        const dx = parseFloat(star.dataset.driftX || 0);
        const dy = parseFloat(star.dataset.driftY || 0);
        const dur = parseFloat(star.dataset.dur || 2.2);

        gsap.to(star, {
          x: dx,
          y: dy,
          opacity: 0.25,
          scale: 0.65,
          duration: dur,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: (i % 6) * 0.18,
        });
      });

      return () => {
        window.removeEventListener("nexora:splash-done", onSplashDone);
        window.clearTimeout(fallbackTimer);
        window.clearTimeout(safetyTimer);
        tl?.kill();
      };
    });

    mm.add("(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)", () => {
      const spaceEl = scope.querySelector("[data-portal-depth]");
      if (!spaceEl) return;
      const moveX = gsap.quickTo(spaceEl, "x", { duration: 1.1, ease: "power2.out" });
      const moveY = gsap.quickTo(spaceEl, "y", { duration: 1.1, ease: "power2.out" });

      const onMove = (e) => {
        const rect = scope.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        moveX(-nx * 28);
        moveY(-ny * 20);
      };

      scope.addEventListener("mousemove", onMove);
      return () => scope.removeEventListener("mousemove", onMove);
    });

    mm.add("(prefers-reduced-motion: reduce)", () => {
      gsap.set("[data-warp-ring]", { opacity: 0 });
      gsap.set("[data-portal-depth]", { scale: 1, opacity: 1 });
      gsap.set("[data-hero-reveal]", { opacity: 1, y: 0, scale: 1 });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={root}
      className="relative isolate flex min-h-[44rem] w-full items-center justify-center overflow-hidden bg-[#04070e] lg:min-h-[52rem]"
    >
      <div className="relative flex min-h-[44rem] w-full items-center justify-center overflow-hidden bg-[#060a14] lg:min-h-[52rem]">
        <FutureSpaceInterior />

]        <div className="relative z-10 flex max-w-3xl flex-col items-center px-6 py-16 text-center sm:px-12">
          <span
            data-hero-reveal
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-bold tracking-wide text-[#f2d084] backdrop-blur-md sm:text-sm"
          >
            <span aria-hidden="true" className="size-2 animate-pulse rounded-full bg-[#f2d084]" />
            Learn Beyond Limits
          </span>

          <h1
            data-hero-reveal
            className="mt-6 text-4xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            Learn{" "}
            <span className="bg-gradient-to-r from-[#f6dc9c] via-[#d9ab5a] to-primary-light bg-clip-text text-transparent">
              beyond limits.
            </span>
          </h1>

          <p
            data-hero-reveal
            className="mt-2 text-2xl font-bold tracking-tight text-sky-100 sm:text-3xl lg:text-4xl"
          >
            Build the career you deserve.
          </p>

          <p
            data-hero-reveal
            className="mt-5 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg sm:leading-8"
          >
            Expert-led courses in programming, design, and marketing, with flexible learning, real projects, and certificates that count.
          </p>

          <div data-hero-reveal className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Button to="/courses" size="lg" icon={<ArrowRightIcon size={16} />}>
              Explore Courses
            </Button>
        
          </div>

        </div>
      </div>
    </section>
  );
}