import { useRef } from "react";
import {
  ArrowRight,
  BarChart3,
  Clapperboard,
  Code2,
  Layers,
  Palette,
  TrendingUp,
} from "lucide-react";
import Button from "../../common/Button";
import useScrollReveal from "../../../hooks/useScrollReveal";

function cn(...parts) {
  return parts.filter(Boolean).join(" ");
}

/** كل ورقة معلّقة على المنشر: كلمة، لون المشبك، ميلها، وارتفاعها ليطابق انحناء الحبل */
const PAPERS = [
  {
    word: "Design",
    Icon: Palette,
    detail: "24 lessons",
    peg: "bg-[#0043FE]",
    rotate: -6,
    mt: "mt-[2px] sm:mt-[2px]",
    delay: 0,
  },
  {
    word: "Code",
    Icon: Code2,
    detail: "18 lessons",
    peg: "bg-[#f2d084]",
    rotate: 4,
    mt: "mt-[34px] sm:mt-[25px]",
    delay: 900,
  },
  {
    word: "Data",
    Icon: BarChart3,
    detail: "12 lessons",
    peg: "bg-[#102A56]",
    rotate: -3,
    mt: "mt-[34px] sm:mt-[37px]",
    delay: 300,
  },
  {
    word: "Growth",
    Icon: TrendingUp,
    detail: "16 lessons",
    peg: "bg-[#0043FE]",
    rotate: 5,
    mt: "mt-[2px] sm:mt-[37px]",
    delay: 1500,
  },
  {
    word: "Product",
    Icon: Layers,
    detail: "20 lessons",
    peg: "bg-[#f2d084]",
    rotate: -5,
    mt: "sm:mt-[25px]",
    delay: 600,
  },
  {
    word: "Video",
    Icon: Clapperboard,
    detail: "10 lessons",
    peg: "bg-[#102A56]",
    rotate: 3,
    mt: "sm:mt-[2px]",
    delay: 1200,
  },
];

export default function ClotheslineCta() {
  const root = useRef(null);
  useScrollReveal(root);

  return (
    <section
      ref={root}
      className="relative overflow-hidden bg-gradient-to-b from-[#f8fbff] via-white to-[#eef3fb] pb-16 pt-6 md:pb-24 md:pt-8"
    >
      {/* هالات خفيفة متناسقة مع باقي أقسام Nexora الفاتحة */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 start-1/4 size-72 rounded-full bg-[#0043FE]/[0.05] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 end-1/5 h-64 w-80 rounded-full bg-[#f2d084]/[0.16] blur-3xl"
      />

      <div className="container-page relative z-10">
        {/* المنشر: حبل منحني وأوراق معلّقة عليه بمشابك ملوّنة */}
        <div data-reveal className="relative mx-auto max-w-4xl">
          <svg
            aria-hidden="true"
            viewBox="0 0 1000 90"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-x-0 top-0 h-[4.75rem] w-full overflow-visible"
          >
            <path
              d="M 6 10 Q 500 78 994 10"
              fill="none"
              stroke="rgba(16,42,86,0.24)"
              strokeWidth="2"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
            <circle cx="6" cy="10" r="4.5" fill="#f2d084" />
            <circle cx="994" cy="10" r="4.5" fill="#f2d084" />
          </svg>

          <div className="relative flex items-start justify-between gap-2 px-1 sm:gap-3">
            {PAPERS.map(({ word, Icon, detail, peg, rotate, mt, delay }, i) => (
              <div
                key={word}
                className={cn("relative", mt, i > 3 && "hidden sm:block")}
                style={{ transform: `rotate(${rotate}deg)` }}
              >
                <div
                  className="animate-sway origin-top"
                  style={{
                    animationDelay: `${delay}ms`,
                    animationDuration: "6.5s",
                  }}
                >
                  <div className="group relative flex aspect-[4/5] w-[4.15rem] flex-col items-center justify-center gap-1.5 rounded-[0.65rem] border border-[#102A56]/12 bg-white px-1.5 text-center shadow-[0_18px_34px_-18px_rgba(16,42,86,0.45)] transition-all duration-300 hover:-translate-y-1 hover:border-[#f2d084] hover:shadow-[0_22px_38px_-16px_rgba(0,67,254,0.24)] sm:w-20 lg:w-24">
                    {/* المشبك */}
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute -top-2.5 left-1/2 h-4 w-2.5 -translate-x-1/2 rounded-[3px] ring-1 ring-black/10 shadow-[0_3px_6px_rgba(16,42,86,0.28)]",
                        peg
                      )}
                    />
                    <span className="grid h-6 w-6 place-items-center rounded-full bg-[#0043FE]/10 text-[#0043FE] transition-colors duration-300 group-hover:bg-[#102A56] group-hover:text-[#f2d084] sm:h-7 sm:w-7">
                      <Icon size={13} strokeWidth={2.2} aria-hidden="true" />
                    </span>
                    <span className="text-[0.58rem] font-extrabold uppercase leading-tight tracking-[0.08em] text-[#102A56] sm:text-[0.68rem] lg:text-[0.75rem]">
                      {word}
                    </span>
                    <span className="h-px w-5 bg-[#102A56]/15" aria-hidden="true" />
                    <span className="text-[0.5rem] font-semibold leading-none text-slate-600 sm:text-[0.55rem] lg:text-[0.6rem]">
                      {detail}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* النص والزر */}
        <div data-reveal className="mx-auto mt-14 max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#f2d084]/50 bg-[#f2d084]/15 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#102A56]">
            Curated Tracks
          </span>

          <h2 className="mt-4 text-balance text-[1.9rem] font-extrabold leading-[1.15] tracking-[-0.02em] text-[#102A56] sm:text-[2.4rem]">
            Ready to{" "}
            <span className="bg-gradient-to-r from-[#0043FE] to-[#102A56] bg-clip-text text-transparent">
              start learning
            </span>{" "}
            with Nexora?
          </h2>

          <p className="mx-auto mt-4 max-w-lg text-[1rem] leading-relaxed text-slate-600">
            Join thousands of learners building practical skills through guided tracks, real
            projects and feedback from working mentors.
          </p>

          <div className="mt-7 flex justify-center">
            <Button
              to="/courses"
              variant="primary"
              size="lg"
              icon={<ArrowRight size={16} className="rtl:-scale-x-100" aria-hidden="true" />}
            >
              Start learning
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}