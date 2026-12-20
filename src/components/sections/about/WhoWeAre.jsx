import { useEffect, useRef, useState } from "react";
import Reveal from "../../common/Reveal";

/* ── Timeline data ── */
const TIMELINE = [
  {
    year: "2020",
    title: "The Idea",
    text: "We noticed a clear gap between what universities teach and the practical digital skills companies actually need.",
    icon: "💡",
    accent: "#0043FE",
    light: "#E6F0FF",
  },
  {
    year: "2021",
    title: "The Launch",
    text: "We launched Nexora with our first training courses, delivered by specialists actively working in their fields.",
    icon: "🚀",
    accent: "#1d4ed8",
    light: "#dbeafe",
  },
  {
    year: "2022",
    title: "Expansion",
    text: "We added programming, design, and digital marketing tracks, evolving our content with hands-on real-world projects.",
    icon: "📈",
    accent: "#1e40af",
    light: "#dbeafe",
  },
  {
    year: "2024",
    title: "Today",
    text: "A full-featured platform serving over 10,000 learners across disciplines, growing with every new enrollee.",
    icon: "🏆",
    accent: "#102A56",
    light: "#E6F0FF",
  },
];

/* ── Animated timeline node ── */
function TimelineNode({ step, index, isLast }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  const [lineVisible, setLineVisible] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      setLineVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setVisible(true), index * 160);
          setTimeout(() => setLineVisible(true), index * 160 + 300);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [index]);

  return (
    <div ref={ref} className="relative flex flex-col items-center">

      {/* connector line above (except first) */}
      {index > 0 && (
        <div className="w-px flex-none" style={{ height: 48 }}>
          <div
            className="w-full transition-all duration-700 ease-out"
            style={{
              height: lineVisible ? "100%" : "0%",
              background: `linear-gradient(to bottom, ${TIMELINE[index - 1].accent}, ${step.accent})`,
            }}
          />
        </div>
      )}

      {/* node card */}
      <div
        className="nx-tl-card group w-full"
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0) scale(1)" : "translateY(20px) scale(0.96)",
          transition: "opacity 0.6s cubic-bezier(0.22,1,0.36,1), transform 0.6s cubic-bezier(0.22,1,0.36,1)",
        }}
      >
        {/* year pill */}
        <div
          className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-10 rounded-full px-4 py-0.5 text-[11px] font-black text-white shadow-md"
          style={{ background: step.accent }}
        >
          {step.year}
        </div>

        {/* icon bubble */}
        <div
          className="mx-auto mb-3 flex size-14 items-center justify-center rounded-2xl text-2xl shadow-md transition-transform duration-300 group-hover:scale-110"
          style={{
            background: `linear-gradient(135deg, ${step.light}, white)`,
            border: `1.5px solid ${step.accent}30`,
          }}
        >
          {step.icon}
        </div>

        <h3
          className="text-center text-base font-extrabold transition-colors duration-300 group-hover:text-[#0043FE]"
          style={{ color: step.accent }}
        >
          {step.title}
        </h3>
        <p className="mt-2 text-center text-sm leading-[1.85] text-[#102A56]/65">
          {step.text}
        </p>

        {/* bottom accent line */}
        <span
          className="mt-4 block h-0.5 w-0 rounded-full transition-all duration-500 group-hover:w-full mx-auto"
          style={{ background: `linear-gradient(to right, ${step.accent}, transparent)` }}
        />
      </div>

      {/* connector line below (except last) */}
      {!isLast && (
        <div className="w-px flex-none" style={{ height: 48 }}>
          <div
            className="w-full transition-all duration-700 ease-out"
            style={{
              height: lineVisible ? "100%" : "0%",
              background: `linear-gradient(to bottom, ${step.accent}, ${TIMELINE[index + 1].accent})`,
              transitionDelay: "200ms",
            }}
          />
        </div>
      )}
    </div>
  );
}

export default function WhoWeAre() {
  return (
    <section
      id="who-we-are"
      aria-labelledby="who-we-are-heading"
      className="relative overflow-hidden bg-[#F4F6FA] px-4 py-16 sm:px-6 md:py-24"
    >
      {/* subtle blob */}
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full blur-3xl opacity-20"
        style={{ background: "radial-gradient(circle,#0043FE,transparent 70%)" }}
      />

      <div className="relative mx-auto max-w-6xl">

        {/* ── header ── */}
        <Reveal>
          <div className="flex items-center gap-3 mb-2">
            <span className="h-px w-10 bg-[#0043FE]" />
            <span className="text-xs font-extrabold tracking-wide text-[#0043FE] uppercase sm:text-sm">
              Who We Are
            </span>
          </div>
          <h2
            id="who-we-are-heading"
            className="text-[clamp(26px,3.6vw,42px)] font-extrabold leading-[1.3] text-[#102A56] max-w-2xl"
          >
            A story that started with one simple question:{" "}
            <span
              className="bg-clip-text text-transparent"
              style={{ backgroundImage: "linear-gradient(135deg,#0043FE,#102A56)" }}
            >
              why is real learning so hard?
            </span>
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-[1.95] text-[#102A56]/60 sm:text-base">
            From a simple observation to a full platform — here's how Nexora came to be.
          </p>
        </Reveal>

        <div className="mt-14 grid items-start gap-16 lg:grid-cols-[1.15fr_1fr]">

          {/* ════════════════════════════════════
              VERTICAL TIMELINE (desktop left col)
              ════════════════════════════════════ */}
          <div className="hidden lg:block">
            <div className="relative">
              {/* background track */}
              <div className="absolute left-[26px] top-0 bottom-0 w-px bg-gradient-to-b from-[#0043FE]/20 via-[#1d4ed8]/15 to-[#102A56]/10" />

              <div className="space-y-0">
                {TIMELINE.map((step, i) => (
                  <VerticalNode key={step.year} step={step} index={i} isLast={i === TIMELINE.length - 1} />
                ))}
              </div>
            </div>
          </div>

          {/* ════════════════════════════════════
              HORIZONTAL TIMELINE (mobile only)
              ════════════════════════════════════ */}
          <div className="lg:hidden">
            <div className="flex flex-col items-center">
              {TIMELINE.map((step, i) => (
                <TimelineNode
                  key={step.year}
                  step={step}
                  index={i}
                  isLast={i === TIMELINE.length - 1}
                />
              ))}
            </div>
          </div>

          {/* ── right col: quote + image ── */}
          <Reveal delay={120}>
            <div className="sticky top-28 space-y-6">
              {/* image */}
              <div className="relative overflow-hidden rounded-[28px] shadow-[0_24px_55px_-28px_rgba(16,42,86,0.28)]">
                <img
                  src="https://images.unsplash.com/photo-1531482615713-2afd69097998?w=760&q=80&auto=format&fit=crop"
                  alt="Team collaborating"
                  className="w-full object-cover"
                  style={{ maxHeight: 290 }}
                />
                <div className="absolute top-4 left-4 rounded-xl border border-white/20 bg-[#061636]/70 px-3 py-1.5 text-xs font-bold text-white backdrop-blur-sm">
                  CourseHub · Nexora
                </div>
                <div
                  aria-hidden
                  className="absolute inset-0 rounded-[28px]"
                  style={{ background: "linear-gradient(to bottom,transparent 50%,rgba(6,22,54,0.5) 100%)" }}
                />
              </div>

              {/* quote */}
              <div className="rounded-[24px] border border-[#0043FE]/20 bg-white p-6 shadow-[0_8px_24px_-16px_rgba(0,67,254,0.2)]">
                <div className="inline-flex items-center gap-2 rounded-full bg-[#E6F0FF] px-3 py-1 text-xs font-extrabold text-[#0043FE] mb-4">
                  Our Learning Philosophy
                </div>
                <blockquote className="border-l-4 border-[#0043FE] pl-4 text-base leading-[1.8] font-bold text-[#102A56]">
                  "Real education isn't measured by how much information you absorb — it's measured by your ability to apply it and turn it into tangible value."
                </blockquote>
                <p className="mt-4 text-xs font-bold text-[#102A56]/50">— The Nexora Team</p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      {/* card styles */}
      <style>{`
        .nx-tl-card {
          position: relative;
          background: white;
          border: 1px solid rgba(16,42,86,0.08);
          border-radius: 20px;
          padding: 2rem 1.5rem 1.5rem;
          transition: border-color 0.3s, box-shadow 0.3s, transform 0.3s;
        }
        .nx-tl-card:hover {
          border-color: rgba(0,67,254,0.25);
          box-shadow: 0 14px 36px -18px rgba(0,67,254,0.3);
          transform: translateY(-2px);
        }
      `}</style>
    </section>
  );
}

/* ── Desktop vertical timeline node ── */
function VerticalNode({ step, index, isLast }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setVisible(true), index * 150);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [index]);

  return (
    <div
      ref={ref}
      className="relative flex gap-6"
      style={{ paddingBottom: isLast ? 0 : "2.5rem" }}
    >
      {/* dot + line */}
      <div className="relative flex flex-col items-center" style={{ width: 52, flexShrink: 0 }}>
        {/* dot */}
        <div
          className="relative z-10 flex size-[52px] shrink-0 items-center justify-center rounded-2xl text-xl shadow-lg transition-transform duration-300"
          style={{
            background: `linear-gradient(135deg, ${step.light}, white)`,
            border: `2px solid ${step.accent}40`,
            opacity: visible ? 1 : 0,
            transform: visible ? "scale(1)" : "scale(0.6)",
            transition: "opacity 0.5s ease, transform 0.5s cubic-bezier(0.34,1.56,0.64,1)",
          }}
        >
          {step.icon}
        </div>

        {/* line segment */}
        {!isLast && (
          <div
            className="mt-1 flex-1 w-px transition-all duration-700 ease-out"
            style={{
              background: `linear-gradient(to bottom, ${step.accent}60, ${TIMELINE[index + 1]?.accent}40)`,
              minHeight: "calc(100% - 52px)",
              opacity: visible ? 1 : 0,
              transitionDelay: "250ms",
            }}
          />
        )}
      </div>

      {/* content */}
      <div
        className="group flex-1 pb-1"
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? "translateX(0)" : "translateX(16px)",
          transition: "opacity 0.6s ease, transform 0.6s cubic-bezier(0.22,1,0.36,1)",
          transitionDelay: `${index * 150 + 80}ms`,
        }}
      >
        {/* year badge */}
        <div className="mb-2 flex items-center gap-2.5">
          <span
            className="rounded-full px-3 py-0.5 text-[11px] font-black text-white"
            style={{ background: step.accent }}
          >
            {step.year}
          </span>
          <div className="h-px flex-1 bg-gradient-to-r from-current to-transparent opacity-10" style={{ color: step.accent }} />
        </div>

        {/* card */}
        <div
          className="rounded-2xl border border-[#102A56]/08 bg-white p-5 transition-all duration-300 hover:border-[#0043FE]/25 hover:shadow-[0_12px_30px_-18px_rgba(0,67,254,0.28)] hover:-translate-y-0.5 cursor-default"
        >
          <h3
            className="text-base font-extrabold text-[#102A56] transition-colors duration-300 group-hover:text-[#0043FE]"
          >
            {step.title}
          </h3>
          <p className="mt-1.5 text-sm leading-[1.85] text-[#102A56]/65">{step.text}</p>

          {/* progress indicator */}
          <div className="mt-3 h-0.5 w-full overflow-hidden rounded-full bg-[#102A56]/08">
            <div
              className="h-full rounded-full transition-all duration-1000 ease-out"
              style={{
                background: `linear-gradient(to right, ${step.accent}, ${step.accent}80)`,
                width: visible ? `${25 + index * 25}%` : "0%",
                transitionDelay: `${index * 150 + 400}ms`,
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
