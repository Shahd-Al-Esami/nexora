import { useRef } from "react";
import Button from "../../common/Button";
import TwinklingStarss from "../../common/TwinklingStarss";
import CountUp from "../../ui/CountUp";
import FeatureCard from "../../ui/FeatureCard";
import SectionTitle from "../../common/SectionTitle";
import { ArrowRightIcon, CheckCircleIcon } from "../../../icons/index";
import { STATS, VALUES } from "../../../data/about";
import useScrollReveal from "../../../hooks/useScrollReveal";

const HIGHLIGHTS = [
  "Practical lessons built on real projects",
  "Instructors who work in the field every day",
  "Learn at your own pace, on any device",
];

export default function WhyNexora() {
  const root = useRef(null);
  useScrollReveal(root);

  return (
    <section
      ref={root}
      className="section relative overflow-x-clip bg-gradient-to-b from-[#f8fbff] via-white to-[#f4f7fc] py-16 sm:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -end-28 size-80 rounded-full bg-[#0043FE]/[0.05] blur-3xl sm:size-96"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 -start-32 size-72 rounded-full bg-[#f2d084]/[0.16] blur-3xl sm:size-80"
      />

      <div className="container-page relative z-10">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* العمود التعريفي */}
    {/* العمود التعريفي */}
          <div
            data-reveal
            className="min-w-0 text-center lg:col-span-5 lg:text-start"
          >
            <SectionTitle
              align="start"
              eyebrow="Why Nexora"
              title="A smarter way to learn, built around you"
              highlight="built around you"
              subtitle="Nexora combines high-quality content, expert instructors, and a flexible experience, so you can learn faster and apply what you learn."
              className="max-lg:text-center max-lg:[&_*]:mx-auto lg:[&_p]:mx-0"
            />

            <ul className="mx-auto mt-7 max-w-xl space-y-3 text-center lg:mx-0 lg:mt-8 lg:text-start">
              {HIGHLIGHTS.map((text) => (
                <li
                  key={text}
                  className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-line/70 bg-white px-4 py-3 text-sm font-semibold text-navy shadow-[0_8px_24px_-16px_rgba(16,42,86,0.22)] transition-all duration-300 hover:border-[#0043FE]/35 hover:shadow-[0_12px_28px_-16px_rgba(0,67,254,0.28)] sm:flex-row sm:gap-3.5 sm:text-[15px] lg:justify-start"
                >
                  <span className="grid size-7 shrink-0 place-items-center rounded-full bg-[#0043FE]/10 text-[#0043FE]">
                    <CheckCircleIcon size={17} />
                  </span>
                  <span>{text}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4 lg:mt-9 lg:justify-start">
              <Button
                to="/about"
                variant="primary"
                size="lg"
                icon={<ArrowRightIcon size={16} className="rtl:-scale-x-100" />}
              >
                Learn About Us
              </Button>
            </div>
          </div>
          {/* شبكة المزايا */}
          <div className="grid min-w-0 gap-4 sm:grid-cols-2 sm:gap-5 lg:col-span-7">
            {VALUES.slice(0, 4).map(({ Icon, title, text }, i) => (
              <div
                key={title}
                data-reveal
                className={`min-w-0 ${i % 2 ? "sm:mt-8" : ""}`}
              >
                <div className="group relative h-full rounded-[1.75rem] p-[1px] transition-all duration-300 hover:-translate-y-1.5 hover:bg-gradient-to-br hover:from-[#f2d084]/80 hover:via-[#0043FE]/30 hover:to-transparent">
                  <div className="relative h-full overflow-hidden rounded-[1.7rem] bg-white">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-5 end-5 z-10 font-mono text-xs font-extrabold tracking-widest text-navy/25 transition-colors duration-300 group-hover:text-[#0043FE]"
                    >
                      0{i + 1}
                    </span>
                    <FeatureCard
                      Icon={Icon}
                      title={title}
                      description={text}
                      className="h-full border-line/70 bg-white/95 shadow-card transition-shadow duration-300 group-hover:shadow-card-hover"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* شريط الإحصائيات */}
        <dl
          data-reveal
          className="relative isolate mt-14 grid grid-cols-2 gap-y-7 overflow-hidden rounded-[1.75rem] border border-[#f2d084]/30 bg-gradient-to-r from-[#070d1f] via-[#102A56] to-[#070d1f] px-3 py-7 text-white shadow-[0_24px_70px_-24px_rgba(7,13,31,0.85)] sm:mt-20 sm:rounded-[2rem] sm:px-6 sm:py-9 md:p-12 lg:mt-24 lg:grid-cols-4 lg:gap-y-8"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#f2d084]/85 to-transparent"
          />
          <TwinklingStarss className="-z-10 opacity-75" />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 start-1/4 -z-10 size-64 rounded-full bg-[#0043FE]/30 blur-3xl"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 end-1/4 -z-10 size-64 rounded-full bg-[#f2d084]/20 blur-3xl"
          />

          {STATS.map(({ end, decimals, suffix, label }, i) => (
            <div
              key={label}
              className={`relative flex flex-col-reverse items-center justify-center px-3 text-center sm:px-4 ${
                i % 2 === 1 ? "border-s border-white/15 lg:border-s-0" : ""
              } ${i > 0 ? "lg:border-s lg:border-white/15" : ""}`}
            >
              <dt className="mt-1.5 text-[11px] font-semibold tracking-wide text-sky-100/80 uppercase sm:mt-2 sm:text-sm md:text-base">
                {label}
              </dt>
              <dd className="bg-gradient-to-r from-[#fde6a8] via-[#f2d084] to-[#d9ab5a] bg-clip-text text-2xl font-extrabold text-transparent sm:text-3xl md:text-5xl">
                <CountUp end={end} decimals={decimals} suffix={suffix} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}