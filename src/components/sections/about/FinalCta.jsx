import Button from "../../common/Button";
import Reveal from "../../common/Reveal";

export default function FinalCta() {
  return (
    <section
      aria-labelledby="final-cta-heading"
      className="relative overflow-hidden py-20 sm:py-24 md:py-32"
    >
      <style>{`
        @keyframes nx-cta-shine {
          0%,70%,100%{ transform:skewX(-20deg) translateX(-150%); }
          40%        { transform:skewX(-20deg) translateX(400%); }
        }
        @keyframes nx-cta-breathe {
          0%,100%{ opacity:0.7; transform:translate(-50%,-50%) scale(0.96); }
          50%    { opacity:1;   transform:translate(-50%,-50%) scale(1.04); }
        }
      `}</style>

      {/* subtle centre glow */}
      {[
        { size: 260, opacity: "0.12", delay: "0s" },
        { size: 500, opacity: "0.07", delay: "1s" },
        { size: 760, opacity: "0.04", delay: "2s" },
      ].map(({ size, opacity, delay }) => (
        <div
          key={size}
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-1/2"
          style={{
            width: size,
            height: size,
            marginLeft: -size / 2,
            marginTop: -size / 2,
            borderRadius: "50%",
            background: `radial-gradient(circle, rgba(0,67,254,${opacity}) 0%, transparent 70%)`,
            animation: `nx-cta-breathe 4s ease-in-out ${delay} infinite`,
          }}
        />
      ))}

      {/* content */}
      <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6">
        <Reveal>
          {/* eyebrow */}
          <div className="mb-6 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#0043FE]" />
            <span className="text-xs font-black tracking-widest text-[#0043FE] uppercase">
              Nexora · Start Your Journey
            </span>
            <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#0043FE]" />
          </div>

          {/* headline */}
          <h2
            id="final-cta-heading"
            className="text-[clamp(32px,5.5vw,66px)] leading-[1.1] font-black tracking-tight text-[#102A56]"
          >
            Your path to mastery
            <br />
            <span
              className="bg-clip-text text-transparent"
              style={{
                backgroundImage:
                  "linear-gradient(135deg,#0043FE 0%,#1d4ed8 50%,#102A56 100%)",
              }}
            >
              starts right now
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-base leading-[1.95] text-[#102A56]/55 sm:text-lg">
            Browse available courses, pick your track, and start learning with
            practical content that makes a real difference in your professional
            future.
          </p>

          {/* buttons */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Button
              to="/courses"
              variant="primary"
              size="lg"
              className="group relative w-[220px] justify-center overflow-hidden rounded-full px-6 py-4 shadow-[0_14px_40px_-10px_rgba(0,67,254,0.6)] hover:-translate-y-1 hover:shadow-[0_20px_50px_-10px_rgba(0,67,254,0.75)]"
              icon={
                <span className="grid size-7 place-items-center rounded-full bg-white/20 text-white transition-transform duration-300 group-hover:translate-x-1">
                  <svg viewBox="0 0 16 16" fill="none" width="13" height="13">
                    <path
                      d="M3 8h10M9 4l4 4-4 4"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              }
            >
              <span
                aria-hidden
                className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                style={{ animation: "nx-cta-shine 4s ease-in-out infinite" }}
              />
              <span className="relative">Browse Courses</span>
            </Button>

            <Button
              to="/about"
              variant="outline"
              size="lg"
              className="w-[220px] justify-center rounded-full border-2 border-[#0043FE]/25 bg-white px-6 py-4 text-[#0043FE] shadow-[0_4px_16px_rgba(0,67,254,0.1)] hover:-translate-y-1 hover:border-[#0043FE]/60 hover:bg-[#E6F0FF]"
              icon={
                <svg viewBox="0 0 16 16" fill="none" width="13" height="13">
                  <path
                    d="M3 8h10M9 4l4 4-4 4"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              }
            >
              Learn About Us
            </Button>
          </div>

          {/* trust strip */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-6 border-t border-[#0043FE]/10 pt-10">
            {[
              { dot: "#0043FE", text: "100% Practical Content" },
              { dot: "#1d4ed8", text: "Certified Instructors" },
              { dot: "#1e40af", text: "Flexible Schedule" },
              { dot: "#f59e0b", text: "Verified Certificates" },
            ].map((t) => (
              <div key={t.text} className="flex items-center gap-2">
                <span
                  className="size-2 rounded-full"
                  style={{
                    background: t.dot,
                    boxShadow: `0 0 6px ${t.dot}80`,
                  }}
                />
                <span className="text-xs font-bold text-[#102A56]/50">
                  {t.text}
                </span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}